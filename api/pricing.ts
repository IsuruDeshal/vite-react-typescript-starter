import fs from 'fs/promises';
import path from 'path';
import { VercelRequest, VercelResponse } from '@vercel/node';

type Price = {
  id: string;
  name: string;
  price: number;
  currency: string;
  description?: string;
  features?: string[];
  deliveryTime?: string;
  category?: string;
  highlighted?: boolean;
  active: boolean;
};

type Offer = {
  id: string;
  title: string;
  details: string;
  active: boolean;
  expiresAt?: string | null;
};

type Store = {
  prices: Price[];
  offers: Offer[];
  updatedAt: string;
};

const STORE_KEY = 'pricing-store';

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
const KV_URL = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Basic CORS to allow the frontend to call the API.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,PATCH,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-token, authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    if (req.method === 'GET') {
      const store = await getStore();
      return res.status(200).json(store);
    }

    if (req.method === 'PUT' || req.method === 'PATCH') {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const incoming = typeof req.body === 'object' && req.body ? req.body : JSON.parse(req.body || '{}');
      const next = await mergeStore(incoming);

      await saveStore(next);
      return res.status(200).json(next);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('API error', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

function isAuthorized(req: VercelRequest) {
  if (!ADMIN_TOKEN) return false;

  const headerToken = req.headers['x-admin-token'] || req.headers.authorization;
  if (!headerToken) return false;

  if (typeof headerToken === 'string') {
    return headerToken.replace('Bearer ', '') === ADMIN_TOKEN;
  }

  return headerToken.includes(ADMIN_TOKEN);
}

async function getStore(): Promise<Store> {
  const kvResult = await readFromKv();
  if (kvResult) return kvResult;

  return readFromFile();
}

async function saveStore(store: Store) {
  const saved = await writeToKv(store);
  if (saved) return;

  await writeToFile(store);
}

async function mergeStore(payload: Partial<Store>): Promise<Store> {
  const current = await getStore();

  const prices = validatePrices(payload.prices ?? current.prices);
  const offers = validateOffers(payload.offers ?? current.offers);

  return {
    prices,
    offers,
    updatedAt: new Date().toISOString(),
  };
}

function validatePrices(prices: unknown): Price[] {
  if (!Array.isArray(prices)) {
    throw new Error('prices must be an array');
  }

  return prices.map((item) => {
    const price = item as Partial<Price>;
    if (!price.id || !price.name || typeof price.price !== 'number' || !price.currency) {
      throw new Error('price items require id, name, price, currency');
    }

    return {
      category: price.category ?? 'default',
      deliveryTime: price.deliveryTime,
      description: price.description,
      features: Array.isArray(price.features) ? price.features : [],
      highlighted: Boolean(price.highlighted),
      active: price.active ?? true,
      id: price.id,
      name: price.name,
      price: price.price,
      currency: price.currency,
    };
  });
}

function validateOffers(offers: unknown): Offer[] {
  if (!Array.isArray(offers)) {
    throw new Error('offers must be an array');
  }

  return offers.map((item) => {
    const offer = item as Partial<Offer>;
    if (!offer.id || !offer.title || !offer.details) {
      throw new Error('offers require id, title, details');
    }

    return {
      id: offer.id,
      title: offer.title,
      details: offer.details,
      active: offer.active ?? true,
      expiresAt: offer.expiresAt ?? null,
    };
  });
}

async function readFromKv(): Promise<Store | null> {
  if (!KV_URL || !KV_TOKEN) return null;

  try {
    const response = await fetch(`${KV_URL}/get/${STORE_KEY}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.warn('KV get failed', await response.text());
      return null;
    }

    const data = (await response.json()) as { result?: string };
    if (!data.result) return null;

    return JSON.parse(data.result) as Store;
  } catch (error) {
    console.warn('KV read error', error);
    return null;
  }
}

async function writeToKv(store: Store): Promise<boolean> {
  if (!KV_URL || !KV_TOKEN) return false;

  try {
    const response = await fetch(`${KV_URL}/set/${STORE_KEY}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ value: JSON.stringify(store) }),
    });

    if (!response.ok) {
      console.warn('KV set failed', await response.text());
      return false;
    }

    return true;
  } catch (error) {
    console.warn('KV write error', error);
    return false;
  }
}

async function readFromFile(): Promise<Store> {
  const filePath = getStorePath();

  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as Store;
  } catch (error) {
    console.warn('File read error, falling back to defaults', error);
    return {
      prices: [],
      offers: [],
      updatedAt: new Date().toISOString(),
    };
  }
}

async function writeToFile(store: Store) {
  const filePath = getStorePath();

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(store, null, 2));
}

function getStorePath() {
  return path.join(process.cwd(), 'data', 'pricing.json');
}


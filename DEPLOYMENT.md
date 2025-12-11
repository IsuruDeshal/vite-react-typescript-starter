# Deployment Instructions

## Prices/Offers API (Vercel-friendly)

The repo now includes a serverless API at `/api/pricing` to list and update prices/offers.

1) Env vars (Project Settings → Environment Variables):
   - `ADMIN_TOKEN`: shared secret for edits (sent as `x-admin-token` or `Authorization: Bearer ...`).
   - Optional (for persistence on Vercel): `KV_REST_API_URL`, `KV_REST_API_TOKEN` (from Vercel KV). Without KV, writes on Vercel are not persistent and only the local `data/pricing.json` is used for testing.

2) Endpoints:
   - `GET /api/pricing` → returns `{ prices, offers, updatedAt }`.
   - `PUT /api/pricing` → replace prices/offers (requires admin token). Body shape:
     ```json
     {
       "prices": [{ "id": "basic", "name": "...", "price": 1000, "currency": "USD", "active": true }],
       "offers": [{ "id": "spring", "title": "Spring Sale", "details": "10% off", "active": true }]
     }
     ```

3) Quick test (replace TOKEN):
   ```bash
   curl -X PUT https://YOUR-APP.vercel.app/api/pricing \
     -H "Content-Type: application/json" \
     -H "x-admin-token: TOKEN" \
     -d '{"prices":[{"id":"basic","name":"Basic","price":999,"currency":"USD","active":true}],"offers":[]}'
   ```

4) Deploy to Vercel:
   ```bash
   npm install -g vercel
   vercel login
   vercel --prod
   ```

---

## Automatic Deployment to Digital Ocean (No FileZilla!)

This project is now configured for **automatic deployment** to Digital Ocean using GitHub Actions.

### Setup Steps:

1. **Create a GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Add Digital Ocean Secrets to GitHub**
   
   Go to your GitHub repository → Settings → Secrets and variables → Actions → New repository secret
   
   Add these secrets:
   
   - `DO_HOST`: Your Digital Ocean droplet IP address (e.g., `123.45.67.89`)
   - `DO_USERNAME`: SSH username (usually `root` or your user)
   - `DO_SSH_KEY`: Your private SSH key (the entire content of your .pem or private key file)
   - `DO_TARGET_PATH`: Target path on server (e.g., `/var/www/html` or `/home/user/public_html`)
   - `DO_PORT`: SSH port (optional, defaults to 22)

3. **Get Your SSH Key**
   
   If you don't have an SSH key for your Digital Ocean droplet:
   ```bash
   # Generate new SSH key (run locally)
   ssh-keygen -t rsa -b 4096 -C "deploy@yourdomain.com"
   
   # Copy public key to Digital Ocean droplet
   ssh-copy-id -i ~/.ssh/id_rsa.pub root@YOUR_DROPLET_IP
   
   # Copy private key content for GitHub secret
   cat ~/.ssh/id_rsa
   ```

4. **Deploy Automatically**
   
   Once configured, every time you push to `main` branch:
   ```bash
   git add .
   git commit -m "Update website"
   git push
   ```
   
   GitHub Actions will automatically:
   - Build your project
   - Upload the `dist/` folder to your Digital Ocean server
   - Your site is live!

### Manual One-Time Deploy (if needed)

If you want to deploy RIGHT NOW without GitHub:

**Using SCP (secure copy):**
```bash
scp -r dist/* root@YOUR_DROPLET_IP:/var/www/html/
```

**Using rsync:**
```bash
rsync -avz --delete dist/ root@YOUR_DROPLET_IP:/var/www/html/
```

### Verify Deployment

After deployment, your files should be in your web root directory on Digital Ocean.

Check your site at: `http://YOUR_DROPLET_IP` or your domain name.

---

## Alternative: Use Vercel (Even Easier!)

If you don't want to manage Digital Ocean, use **Vercel** (free, automatic HTTPS):

```bash
npm install -g vercel
vercel login
vercel --prod
```

That's it! Your site is deployed with a free domain like `yourproject.vercel.app`

---

## Alternative: Use Netlify (Also Easy!)

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

Free hosting with custom domain support!

---

## Need Help?

- For GitHub Actions errors, check: Repository → Actions tab
- For SSH issues, verify your secrets are correct
- Make sure your Digital Ocean droplet has nginx/apache configured


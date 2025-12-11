import { useState, useEffect } from 'react';
import { Check, Zap, ShoppingCart, GraduationCap, Building2, Sparkles, Briefcase, Home, School } from 'lucide-react';
import { CodenexisLogo } from './CodenexisLogo';
import { Footer } from './Footer';
import { Navigation } from './Navigation';
import { HeroSection } from './HeroSection';
import { WhyChooseSection } from './WhyChooseSection';
import { AboutSection } from './AboutSection';
import { FAQSection } from './FAQSection';
import { PoweredBySection } from './PoweredBySection';

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
};

type PricingPlan = {
  name: string;
  emoji: string;
  price: string;
  deliveryTime: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  position: 'left' | 'center' | 'right';
};

const categories: Category[] = [
  { id: 'corporate-website', name: 'Corporate Website', icon: <Building2 className="w-4 h-4" /> },
  { id: 'online-store', name: 'Online Store', icon: <ShoppingCart className="w-4 h-4" /> },
  { id: 'lms-platform', name: 'LMS Platform', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'portfolio-website', name: 'Portfolio Website', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'salon-restaurant', name: 'Salon / Restaurant', icon: <Home className="w-4 h-4" /> },
  { id: 'tourism-website', name: 'Tourism Website', icon: <School className="w-4 h-4" /> },
];

// Real pricing data from CSV
const pricingData: Record<string, PricingPlan[]> = {
  'corporate-website': [
    {
      name: 'Basic Plan',
      emoji: '🥇',
      price: 'LKR 62,500',
      deliveryTime: '5 Days',
      description: 'Perfect to get started',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 10 Rounds of Revision',
        'Up to 5 Custom Pages',
        'Modern Dark Theme Setup, Clean UI',
        'Basic Contact Forms',
        'Foundational SEO Setup',
        'Free SSL Certificate'
      ],
      position: 'left',
    },
    {
      name: 'Advance Plan',
      emoji: '🥈',
      price: 'LKR 125,000',
      deliveryTime: '10-12 Days',
      description: 'Growth Engine for your business',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 20 Rounds of Revision',
        '✔ FREE Premium Hosting (1 Yr)',
        'Up to 10 Pages',
        'Layered Glassmorphism UI',
        'E-commerce Ready (WooCommerce)',
        'Core Web Vitals Optimization',
        'WAF (Firewall) Setup'
      ],
      position: 'center',
    },
    {
      name: 'Premium Plan',
      emoji: '🥉',
      price: 'LKR 250,000',
      deliveryTime: '15-25 Days',
      description: 'Supiri Experience - Ultimate Package',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ Unlimited Design Revisions',
        '✔ FREE Premium Hosting (1 Yr)',
        'Unlimited Custom Pages',
        'Full Bespoke Animated Design',
        'Custom 3D & Advanced Animations (GSAP/Lottie)',
        'Advanced Schema Markup & PWA Ready',
        'WAF Setup, WCAG Basic Compliance'
      ],
      highlighted: true,
      position: 'right',
    },
  ],
  'online-store': [
    {
      name: 'Basic Plan',
      emoji: '🥇',
      price: 'LKR 87,500',
      deliveryTime: '5 Days',
      description: 'Launch your online store',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 10 Rounds of Revision',
        'Up to 5 Custom Pages',
        'Modern Dark Theme Setup',
        'Basic Contact Forms',
        'Foundational SEO Setup',
        'Free SSL Certificate'
      ],
      position: 'left',
    },
    {
      name: 'Advance Plan',
      emoji: '🥈',
      price: 'LKR 175,000',
      deliveryTime: '10-12 Days',
      description: 'Scale your e-commerce',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 20 Rounds of Revision',
        '✔ FREE Premium Hosting (1 Yr)',
        'Up to 10 Pages',
        'Layered Glassmorphism UI',
        'E-commerce Ready (WooCommerce)',
        'Core Web Vitals Optimization',
        'WAF (Firewall) Setup'
      ],
      position: 'center',
    },
    {
      name: 'Premium Plan',
      emoji: '🥉',
      price: 'LKR 325,000',
      deliveryTime: '15-25 Days',
      description: 'Supiri Experience - Full Stack E-commerce',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ Unlimited Design Revisions',
        '✔ FREE Premium Hosting (1 Yr)',
        'Unlimited Custom Pages',
        'Full Bespoke Animated Design',
        'Custom 3D & Advanced Animations (GSAP/Lottie)',
        'Advanced Schema Markup & PWA Ready',
        'WAF Setup, WCAG Basic Compliance'
      ],
      highlighted: true,
      position: 'right',
    },
  ],
  'lms-platform': [
    {
      name: 'Basic Plan',
      emoji: '🥇',
      price: 'LKR 100,000',
      deliveryTime: '5 Days',
      description: 'Start teaching online',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 10 Rounds of Revision',
        'Up to 5 Custom Pages',
        'Modern Dark Theme Setup',
        'Basic Contact Forms',
        'Foundational SEO Setup',
        'Free SSL Certificate'
      ],
      position: 'left',
    },
    {
      name: 'Advance Plan',
      emoji: '🥈',
      price: 'LKR 200,000',
      deliveryTime: '10-12 Days',
      description: 'Professional learning platform',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 20 Rounds of Revision',
        '✔ FREE Premium Hosting (1 Yr)',
        'Up to 10 Pages',
        'Layered Glassmorphism UI',
        'Core Web Vitals Optimization',
        'WAF (Firewall) Setup'
      ],
      position: 'center',
    },
    {
      name: 'Premium Plan',
      emoji: '🥉',
      price: 'LKR 375,000',
      deliveryTime: '15-25 Days',
      description: 'Enterprise Learning Management System',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ Unlimited Design Revisions',
        '✔ FREE Premium Hosting (1 Yr)',
        'Unlimited Custom Pages',
        'Full Bespoke Animated Design',
        'Custom 3D & Advanced Animations (GSAP/Lottie)',
        'Advanced Schema Markup & PWA Ready',
        'WAF Setup, WCAG Basic Compliance'
      ],
      highlighted: true,
      position: 'right',
    },
  ],
  'portfolio-website': [
    {
      name: 'Basic Plan',
      emoji: '🥇',
      price: 'LKR 62,500',
      deliveryTime: '5 Days',
      description: 'Showcase your work',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 10 Rounds of Revision',
        'Up to 5 Custom Pages',
        'Modern Dark Theme Setup',
        'Foundational SEO Setup',
        'Free SSL Certificate'
      ],
      position: 'left',
    },
    {
      name: 'Advance Plan',
      emoji: '🥈',
      price: 'LKR 125,000',
      deliveryTime: '10-12 Days',
      description: 'Professional portfolio',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 20 Rounds of Revision',
        '✔ FREE Premium Hosting (1 Yr)',
        'Up to 10 Pages',
        'Layered Glassmorphism UI',
        'Core Web Vitals Optimization'
      ],
      position: 'center',
    },
    {
      name: 'Premium Plan',
      emoji: '🥉',
      price: 'LKR 250,000',
      deliveryTime: '15-25 Days',
      description: 'Award-winning portfolio',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ Unlimited Design Revisions',
        '✔ FREE Premium Hosting (1 Yr)',
        'Unlimited Custom Pages',
        'Full Bespoke Animated Design',
        'Custom 3D & Advanced Animations (GSAP/Lottie)',
        'Advanced Schema Markup & PWA Ready'
      ],
      highlighted: true,
      position: 'right',
    },
  ],
  'salon-restaurant': [
    {
      name: 'Basic Plan',
      emoji: '🥇',
      price: 'LKR 70,000',
      deliveryTime: '5 Days',
      description: 'Get online quickly',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 10 Rounds of Revision',
        'Up to 5 Custom Pages',
        'Modern Dark Theme Setup',
        'Foundational SEO Setup',
        'Free SSL Certificate'
      ],
      position: 'left',
    },
    {
      name: 'Advance Plan',
      emoji: '🥈',
      price: 'LKR 137,500',
      deliveryTime: '10-12 Days',
      description: 'Engage your customers',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 20 Rounds of Revision',
        '✔ FREE Premium Hosting (1 Yr)',
        'Up to 10 Pages',
        'Layered Glassmorphism UI',
        'Core Web Vitals Optimization'
      ],
      position: 'center',
    },
    {
      name: 'Premium Plan',
      emoji: '🥉',
      price: 'LKR 275,000',
      deliveryTime: '15-25 Days',
      description: 'Premium dining experience',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ Unlimited Design Revisions',
        '✔ FREE Premium Hosting (1 Yr)',
        'Unlimited Custom Pages',
        'Full Bespoke Animated Design',
        'Custom 3D & Advanced Animations (GSAP/Lottie)',
        'Advanced Schema Markup & PWA Ready'
      ],
      highlighted: true,
      position: 'right',
    },
  ],
  'tourism-website': [
    {
      name: 'Basic Plan',
      emoji: '🥇',
      price: 'LKR 75,000',
      deliveryTime: '5 Days',
      description: 'Start your tourism site',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 10 Rounds of Revision',
        'Up to 5 Custom Pages',
        'Modern Dark Theme Setup',
        'Foundational SEO Setup',
        'Free SSL Certificate'
      ],
      position: 'left',
    },
    {
      name: 'Advance Plan',
      emoji: '🥈',
      price: 'LKR 150,000',
      deliveryTime: '10-12 Days',
      description: 'Attract more visitors',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ 20 Rounds of Revision',
        '✔ FREE Premium Hosting (1 Yr)',
        'Up to 10 Pages',
        'Layered Glassmorphism UI',
        'Core Web Vitals Optimization'
      ],
      position: 'center',
    },
    {
      name: 'Premium Plan',
      emoji: '🥉',
      price: 'LKR 300,000',
      deliveryTime: '15-25 Days',
      description: 'World-class tourism platform',
      features: [
        '✔ 1 Year FREE Maintenance',
        '✔ 24/7 Technical Support',
        '✔ Unlimited Design Revisions',
        '✔ FREE Premium Hosting (1 Yr)',
        'Unlimited Custom Pages',
        'Full Bespoke Animated Design',
        'Custom 3D & Advanced Animations (GSAP/Lottie)',
        'Advanced Schema Markup & PWA Ready'
      ],
      highlighted: true,
      position: 'right',
    },
  ],
};


export function PricingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('online-store');
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [centerIndex, setCenterIndex] = useState<number>(1); // Start with middle card (Advance) in center
  const plans = pricingData[selectedCategory];

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === selectedCategory) return;

    setIsAnimating(true);
    setSelectedCategory(categoryId);
    setCenterIndex(1); // Reset to center card when category changes

    // Reset animation states
    setTimeout(() => {
      setIsAnimating(false);
    }, 1200);
  };

  // Arrow handlers to rotate the carousel
  const handleRotateLeft = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCenterIndex((prev) => (prev - 1 + plans.length) % plans.length);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const handleRotateRight = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCenterIndex((prev) => (prev + 1) % plans.length);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <>
      {/* Fixed Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Why Choose Us Section */}
      <WhyChooseSection />

      {/* About Us Section */}
      <AboutSection />


      {/* Pricing Section */}
      <section id="pricing" className="min-h-screen bg-black relative overflow-hidden">
        {/* Absolute Deep Velvet Black Void with Ultra-Subtle Indigo Ambient Light */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Single ultra-subtle, slow-moving indigo glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/[0.03] rounded-full blur-[200px] animate-slow-pulse" />
        </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.1] backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-400 font-medium uppercase tracking-wider">Pricing Plans</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Transparent Pricing
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose your category and explore our competitive rates
          </p>
        </div>

        {/* VALUE BAR - Prominent horizontal display of key guarantees */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-8 px-12 py-5 rounded-2xl backdrop-blur-xl bg-white/[0.04] border border-white/[0.12] shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <span className="text-white font-semibold text-lg">1 Year FREE Maintenance</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <span className="text-white font-semibold text-lg">24/7 Technical Support</span>
            </div>
          </div>
        </div>

        {/* Frosted Glass Category Selector - Clean with neon only on selected */}
        <div className="flex justify-center mb-20">
          <div className="inline-flex items-center gap-3 p-2 rounded-2xl backdrop-blur-2xl bg-white/[0.04] border border-white/[0.12] shadow-2xl">
            {categories.map((category) => {
              const isSelected = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`
                    relative px-6 py-4 rounded-xl font-medium transition-all duration-500
                    flex items-center gap-3 group
                    ${isSelected
                      ? 'text-white scale-105'
                      : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.02]'
                    }
                  `}
                >
                  {/* Selected state glow - NEON COLORS */}
                  {isSelected && (
                    <>
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/60 to-cyan-600/60" />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 opacity-40 blur-md" />
                      <div className="absolute -inset-2 rounded-xl bg-gradient-to-r from-purple-600/30 to-cyan-600/30 blur-lg" />
                    </>
                  )}

                  <span className="relative z-10 flex items-center gap-3 text-sm">
                    <span className={isSelected ? 'text-white' : ''}>{category.icon}</span>
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Rotating Pricing Carousel with Interactive Arrows */}
        <div className="relative perspective-[2000px]" style={{ minHeight: '700px' }}>
          {/* LEFT NAVIGATION ARROW - Rotates Carousel Left */}
          <button
            onClick={handleRotateLeft}
            disabled={isAnimating}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-50 group disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Rotate carousel left"
          >
            <div className="relative">
              {/* Pulsating glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full blur-xl opacity-60 animate-pulse" style={{ animationDuration: '2s' }} />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-r from-purple-600/80 to-cyan-600/80 backdrop-blur-xl border-2 border-white/20 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
            </div>
          </button>

          {/* RIGHT NAVIGATION ARROW - Rotates Carousel Right */}
          <button
            onClick={handleRotateRight}
            disabled={isAnimating}
            className="absolute right-8 top-1/2 -translate-y-1/2 z-50 group disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Rotate carousel right"
          >
            <div className="relative">
              {/* Pulsating glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur-xl opacity-60 animate-pulse" style={{ animationDuration: '2s' }} />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600/80 to-purple-600/80 backdrop-blur-xl border-2 border-white/20 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </button>

          <div className={`
            relative flex items-center justify-center gap-6 transition-all duration-1000
            ${isAnimating ? 'carousel-rotating' : ''}
          `}
          style={{ transformStyle: 'preserve-3d' }}>
            {plans.map((plan, index) => {
              // Calculate relative position based on centerIndex
              const relativePosition = (index - centerIndex + plans.length) % plans.length;
              const isCenter = relativePosition === 0;
              const isLeft = relativePosition === plans.length - 1; // Last item wraps to left
              const isRight = relativePosition === 1;

              // 3D transformation with STRONGER rotation and scaling for depth
              const baseTransform = isCenter
                ? 'translateZ(100px) scale(1.1)'
                : isLeft
                ? 'translateZ(-50px) rotateY(18deg) translateX(40px) scale(0.75)'
                : 'translateZ(-50px) rotateY(-18deg) translateX(-40px) scale(0.75)';

              // Animation state transforms
              const animatingTransform = isAnimating
                ? isCenter
                  ? 'translateZ(100px) rotateY(360deg) scale(1.1)'
                  : isLeft
                  ? 'translateZ(-50px) rotateY(378deg) translateX(40px) scale(0.75)'
                  : 'translateZ(-50px) rotateY(342deg) translateX(-40px) scale(0.75)'
                : baseTransform;

              return (
                <div
                  key={`${plan.name}-${selectedCategory}-${index}`}
                  className={`
                    relative w-[340px] transition-all duration-1000 ease-out
                    ${isCenter ? 'z-40' : 'z-10 opacity-80'}
                    ${isAnimating ? 'motion-blur' : ''}
                    ${!isCenter ? 'blur-[0.5px]' : ''}
                  `}
                  style={{
                    transform: animatingTransform,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Light Trails - ONLY during animation */}
                  {isAnimating && (
                    <>
                      <div className="absolute -inset-8 rounded-3xl bg-gradient-to-r from-purple-500/20 via-transparent to-cyan-500/20 blur-2xl light-trail-left" />
                      <div className="absolute -inset-8 rounded-3xl bg-gradient-to-l from-purple-500/20 via-transparent to-cyan-500/20 blur-2xl light-trail-right" />
                      {isCenter && (
                        <div className="absolute -inset-12 rounded-3xl bg-gradient-to-r from-cyan-400/30 to-purple-400/30 blur-3xl light-trail-center" />
                      )}
                    </>
                  )}

                  {/* Subtle glow for center panel - NEON EDGES ONLY */}
                  {isCenter && !isAnimating && (
                    <div className="absolute -inset-2 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-3xl blur-2xl" />
                  )}

                  {/* Glass Panel - Clean frosted glass with neon edges ONLY on center */}
                  <div
                    className={`
                      relative backdrop-blur-2xl rounded-3xl overflow-hidden
                      border-2 transition-all duration-700
                      ${isCenter
                        ? 'bg-white/[0.08] border-purple-500/70 shadow-2xl'
                        : 'bg-white/[0.04] border-white/[0.12] hover:border-white/[0.2]'
                      }
                      ${isAnimating && isCenter ? 'border-cyan-400/80' : ''}
                    `}
                    style={isCenter ? {
                      boxShadow: '0 0 40px rgba(139, 92, 246, 0.3), 0 0 80px rgba(34, 211, 238, 0.2)'
                    } : {}}
                  >
                    {/* Premium badge with neon glow - ONLY on center */}
                    {isCenter && (
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
                        <div className={`
                          bg-gradient-to-r from-purple-600 via-cyan-400 to-purple-600 
                          px-8 py-2.5 rounded-full text-white text-xs font-bold shadow-2xl 
                          flex items-center gap-2 border border-cyan-300/30
                          ${isAnimating ? 'animate-pulse' : ''}
                        `}
                        style={{
                          boxShadow: '0 0 30px rgba(34, 211, 238, 0.5), 0 0 60px rgba(139, 92, 246, 0.3)'
                        }}>
                          <Zap className="w-4 h-4 text-cyan-200" />
                          SUPIRI EXPERIENCE
                        </div>
                      </div>
                    )}

                    <div className="p-8 pt-10">
                      {/* Plan Name with Emoji */}
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl">{plan.emoji}</span>
                        <h3 className={`text-2xl font-bold ${isCenter ? 'text-transparent bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text' : 'text-white'}`}>
                          {plan.name}
                        </h3>
                      </div>

                      <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                      {/* FREE HOSTING BADGE - Prominent for Advance and Premium */}
                      {(plan.name.includes('Advance') || plan.name.includes('Premium')) && plan.features.some(f => f.includes('FREE Premium Hosting')) && (
                        <div className="mb-4 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500/20 to-emerald-400/20 border-2 border-emerald-400/40 backdrop-blur-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/50">
                              <Check className="w-3 h-3 text-white" strokeWidth={3} />
                            </div>
                            <span className="text-white font-bold text-sm">FREE Premium Hosting (1 Year)</span>
                          </div>
                        </div>
                      )}

                      {/* Price - Sharp, highly readable */}
                      <div className="mb-6">
                        <div className="flex items-baseline gap-2">
                          <span className={`text-5xl font-bold tracking-tight ${
                            isCenter 
                              ? 'text-transparent bg-gradient-to-r from-purple-300 via-cyan-200 to-purple-300 bg-clip-text' 
                              : 'text-white'
                          }`}>
                            {plan.price}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm mt-2 font-medium">Delivery: {plan.deliveryTime}</p>
                      </div>

                      {/* CTA Button - neon only on center */}
                      <button
                        className={`
                          w-full py-4 rounded-xl font-semibold mb-8 transition-all duration-300
                          relative overflow-hidden group
                          ${isCenter
                            ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg hover:shadow-2xl hover:scale-105 border border-cyan-400/30'
                            : 'bg-white/[0.06] text-white hover:bg-white/[0.1] border border-white/20'
                          }
                        `}
                        style={isCenter ? {
                          boxShadow: '0 0 20px rgba(139, 92, 246, 0.4), 0 0 40px rgba(34, 211, 238, 0.2)'
                        } : {}}
                      >
                        {isCenter && (
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-white/20 to-cyan-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        )}
                        <a
                          href="https://wa.me/94767794217?text=Hi!%20I'm%20interested%20in%20the%20${plan.name}%20package"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative z-10 block w-full text-center"
                        >
                          Get Started Now
                        </a>
                      </button>

                      {/* Features - Sharp white text, highly readable */}
                      <div className="space-y-3.5">
                        {plan.features.map((feature, i) => {
                          // Skip FREE hosting if already shown in badge
                          if (feature.includes('FREE Premium Hosting') && (plan.name.includes('Advance') || plan.name.includes('Premium'))) {
                            return null;
                          }

                          return (
                            <div key={i} className="flex items-start gap-3">
                              <div className={`
                                mt-0.5 rounded-full p-1 flex-shrink-0
                                ${isCenter 
                                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500' 
                                  : 'bg-white/15'
                                }
                              `}>
                                <Check className="w-3 h-3 text-white" />
                              </div>
                              <span className={`text-sm leading-relaxed font-medium ${isCenter ? 'text-white' : 'text-gray-300'}`}>
                                {feature}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bottom neon accent line */}
                    <div className={`
                      h-1 w-full
                      ${isCenter 
                        ? 'bg-gradient-to-r from-purple-600 via-cyan-400 to-purple-600' 
                        : 'bg-white/[0.05]'
                      }
                    `} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Info - Clean and minimal */}
        <div className="text-center mt-32 mb-20">
          <p className="text-gray-500 mb-4 text-sm">Trusted by businesses across Sri Lanka</p>
          <div className="flex items-center justify-center gap-8 text-xs text-gray-600">
            <span>✓ Local Support</span>
            <span>✓ Fast Delivery</span>
            <span>✓ Modern Stack</span>
          </div>
        </div>
      </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Powered By Section */}
      <PoweredBySection />

      {/* Footer Section */}
      <Footer />
    </>
  );
}


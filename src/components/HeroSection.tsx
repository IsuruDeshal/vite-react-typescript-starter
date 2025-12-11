import { Sparkles, TrendingUp, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

// Particle component for floating animation
function Particle({ delay, duration, size }: { delay: number; duration: number; size: number }) {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;

  return (
    <div
      className="absolute rounded-full opacity-30"
      style={{
        left: `${randomX}%`,
        top: `${randomY}%`,
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${
          Math.random() > 0.5 ? 'rgba(139, 92, 246, 0.6)' : 'rgba(34, 211, 238, 0.6)'
        }, transparent)`,
        animation: `float-particle ${duration}s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}

// Typing animation component
function TypingText() {
  const phrases = [
    'Transforming Ideas Into Digital Reality',
    'Crafting Stunning Websites',
    'Captivating Audiences and Driving Results',
    'Innovative Designs with Seamless Performance'
  ];

  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2000); // Pause for 2 seconds after completing
      return () => clearTimeout(pauseTimer);
    }

    const typingSpeed = isDeleting ? 30 : 80; // Faster deletion, slower typing

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        if (displayedText.length < currentPhrase.length) {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        } else {
          setIsPaused(true);
        }
      } else {
        // Deleting backward
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentPhraseIndex, isPaused, phrases]);

  return (
    <div className="min-h-[120px] md:min-h-[140px] flex items-center justify-center">
      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text">
        {displayedText}
        <span className="animate-pulse">|</span>
      </h3>
    </div>
  );
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Moving gradient orbs */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-600/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-600/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <Particle
            key={i}
            delay={i * 0.3}
            duration={10 + Math.random() * 10}
            size={2 + Math.random() * 4}
          />
        ))}

        {/* Animated grid overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px',
          animation: 'grid-move 20s linear infinite'
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Animated Typing Text - Above main headline */}
          <div
            className={`mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <TypingText />
          </div>

          {/* Main Headline - "The Future of Web" */}
          <div className="mb-4">
            <h1
              className={`text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight text-white transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              The Future of Web
            </h1>
          </div>

          {/* "is Motion" - Large, Animated Gradient Text */}
          <h2
            className={`text-7xl md:text-8xl lg:text-9xl font-black mb-8 leading-tight tracking-tight transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <span className="bg-gradient-to-r from-purple-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent animate-gradient-x" style={{
              backgroundSize: '200% 200%'
            }}>
              is Motion
            </span>
          </h2>

          {/* Subheadline with stagger animation */}
          <p
            className={`text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            We craft lightning-fast, visually stunning websites that captivate your audience and drive real business results.
          </p>

          {/* CTA Buttons with enhanced hover effects */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 transition-all duration-1000 delay-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href="https://wa.me/94767794217?text=Hi!%20I%20want%20to%20start%20a%20project%20with%20codenexis.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold text-lg overflow-hidden w-full sm:w-auto transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 inline-block text-center"
            >
              {/* Animated gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Shimmer effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Start Your Project
                <Sparkles className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              </span>
            </a>

            <a
              href="https://isuru.codes/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 rounded-xl bg-white/[0.05] text-white font-semibold text-lg border-2 border-white/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:bg-white/[0.1] w-full sm:w-auto overflow-hidden inline-block text-center"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Portfolio
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>
          </div>

          {/* Trust Metrics Bar with stagger fade-in */}
          <div
            className={`relative transition-all duration-1000 delay-1200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Neon glow background */}
            <div className="absolute -inset-2 bg-gradient-to-r from-purple-600/20 via-cyan-400/20 to-purple-600/20 rounded-2xl blur-xl opacity-50" />

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 p-8 rounded-2xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.1]">
              {/* Metric 1 */}
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/20 to-purple-600/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:rotate-12">
                  <TrendingUp className="w-6 h-6 text-purple-400 group-hover:text-purple-300 transition-colors" />
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform">150+</div>
                  <div className="text-sm text-gray-400">Projects Completed</div>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden md:block absolute left-1/3 top-1/2 -translate-y-1/2 h-20 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

              {/* Metric 2 */}
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-600/20 to-cyan-600/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:rotate-12">
                  <Sparkles className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors animate-pulse" />
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform">98%</div>
                  <div className="text-sm text-gray-400">Client Satisfaction</div>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden md:block absolute left-2/3 top-1/2 -translate-y-1/2 h-20 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

              {/* Metric 3 */}
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600/20 to-emerald-600/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:rotate-12">
                  <Clock className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform">24/7</div>
                  <div className="text-sm text-gray-400">Support Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator with pulse animation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}


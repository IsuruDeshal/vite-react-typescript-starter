import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-black tracking-tight select-none cursor-pointer"
                style={{
                  background: 'linear-gradient(90deg, #a78bfa 0%, #8b5cf6 25%, #22d3ee 50%, #8b5cf6 75%, #a78bfa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              codenexis.dev
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#hero" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium">
              Home
            </a>
            <a href="#why-choose" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium">
              Why Choose Us
            </a>
            <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium">
              About
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium">
              Pricing
            </a>
            <a href="#contact" className="text-gray-300 hover:text-purple-400 transition-colors duration-200 text-sm font-medium">
              Contact
            </a>
            <a
              href="https://wa.me/94767794217?text=Hi!%20I%20want%20to%20get%20started%20with%20codenexis.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 inline-block"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/[0.08]">
            <div className="flex flex-col gap-4">
              <a href="#hero" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium py-2">
                Home
              </a>
              <a href="#why-choose" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium py-2">
                Why Choose Us
              </a>
              <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium py-2">
                About
              </a>
              <a href="#pricing" className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 text-sm font-medium py-2">
                Pricing
              </a>
              <a href="#contact" className="text-gray-300 hover:text-purple-400 transition-colors duration-200 text-sm font-medium py-2">
                Contact
              </a>
              <a
                href="https://wa.me/94767794217?text=Hi!%20I%20want%20to%20get%20started%20with%20codenexis.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-sm font-semibold mt-2 inline-block text-center"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}


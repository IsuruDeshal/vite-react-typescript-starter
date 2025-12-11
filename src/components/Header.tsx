import { Code2, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <nav className="max-w-7xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="w-8 h-8 text-cyan-400" strokeWidth={2.5} />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              codenexis.dev
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Home
            </a>
            <a href="#services" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Services
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Pricing
            </a>
            <a href="#portfolio" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Portfolio
            </a>
            <button className="px-6 py-2.5 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-sm">
              Contact Us
            </button>
          </div>

          <button
            className="md:hidden text-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-6 pt-6 border-t border-white/10 flex flex-col gap-4">
            <a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Home
            </a>
            <a href="#services" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Services
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Pricing
            </a>
            <a href="#portfolio" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm font-medium">
              Portfolio
            </a>
            <button className="px-6 py-2.5 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full text-white font-medium text-sm">
              Contact Us
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

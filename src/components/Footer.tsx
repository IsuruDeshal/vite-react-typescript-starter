import { Twitter, Linkedin, Instagram, Mail, ExternalLink, Facebook, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/[0.08]">
      {/* Main Footer Content - Three Columns */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Column 1: Brand & Contact */}
          <div className="space-y-4">
            {/* Logo */}
            <div className="mb-2">
              <h2 className="text-2xl font-black tracking-tight select-none"
                  style={{
                    background: 'linear-gradient(90deg, #a78bfa 0%, #8b5cf6 25%, #22d3ee 50%, #8b5cf6 75%, #a78bfa 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                codenexis.dev
              </h2>
            </div>

            {/* Mission Statement */}
            <p className="text-white text-xs font-medium">
              Crafting Digital Excellence
            </p>

            {/* Contact Info */}
            <div className="space-y-2 pt-2">
              <a href="mailto:inboxtoisuru@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-xs">
                <Mail className="w-3 h-3" />
                <span>inboxtoisuru@gmail.com</span>
              </a>
              <a href="tel:+94767794217" className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-xs">
                <Phone className="w-3 h-3" />
                <span>+94 76 779 4217</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/isuru.deshal"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-1.5 rounded-lg transition-all duration-300 hover:bg-white/[0.05]"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-blue-400/10 blur-sm" />
              </a>

              <a
                href="https://wa.me/94767794217"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-1.5 rounded-lg transition-all duration-300 hover:bg-white/[0.05]"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4 text-gray-400 group-hover:text-green-400 transition-colors duration-300" />
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-green-400/10 blur-sm" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-1.5 rounded-lg transition-all duration-300 hover:bg-white/[0.05]"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-gray-400 group-hover:text-purple-400 transition-colors duration-300" />
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-purple-400/10 blur-sm" />
              </a>

              <a
                href="mailto:inboxtoisuru@gmail.com"
                className="group relative p-1.5 rounded-lg transition-all duration-300 hover:bg-white/[0.05]"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 text-gray-400 group-hover:text-purple-400 transition-colors duration-300" />
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-purple-400/10 blur-sm" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links / Navigation */}
          <div className="space-y-5">
            {/* Services Section */}
            <div>
              <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
                Services
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#web-development"
                    className="text-gray-400 text-xs hover:text-cyan-400 transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span>Web Development</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
                <li>
                  <a
                    href="#ui-ux-design"
                    className="text-gray-400 text-xs hover:text-cyan-400 transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span>UI/UX Design</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
                <li>
                  <a
                    href="#seo-services"
                    className="text-gray-400 text-xs hover:text-cyan-400 transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span>SEO Services</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
                <li>
                  <a
                    href="#maintenance"
                    className="text-gray-400 text-xs hover:text-cyan-400 transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span>Maintenance Plans</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Frosted Glass Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />

            {/* Company Section */}
            <div>
              <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
                Company
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-gray-400 text-xs hover:text-purple-400 transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span>About Us</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://isuru.codes/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 text-xs hover:text-purple-400 transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span>Portfolio</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
                <li>
                  <a
                    href="#careers"
                    className="text-gray-400 text-xs hover:text-purple-400 transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span>Careers</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Legal & Certification */}
          <div className="space-y-5">
            {/* Legal Section */}
            <div>
              <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
                Legal
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#privacy"
                    className="text-gray-400 text-xs hover:text-cyan-400 transition-colors duration-200"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#terms"
                    className="text-gray-400 text-xs hover:text-cyan-400 transition-colors duration-200"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#refund"
                    className="text-gray-400 text-xs hover:text-cyan-400 transition-colors duration-200"
                  >
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Certification/Partner Logos */}
            <div>
              <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-3">
                Powered By
              </h3>
              <div className="flex items-center gap-3">
                {/* WordPress Badge */}
                <div className="group relative px-2 py-1.5 rounded-lg border border-white/[0.1] hover:border-purple-400/50 transition-all duration-300">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                      <span className="text-[7px] font-bold text-white">W</span>
                    </div>
                    <span className="text-[9px] text-gray-400 group-hover:text-purple-400 transition-colors duration-300 font-medium">
                      WordPress
                    </span>
                  </div>
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-purple-400/5 blur-sm" />
                </div>

                {/* React Badge */}
                <div className="group relative px-2 py-1.5 rounded-lg border border-white/[0.1] hover:border-cyan-400/50 transition-all duration-300">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
                      <span className="text-[7px] font-bold text-white">⚛</span>
                    </div>
                    <span className="text-[9px] text-gray-400 group-hover:text-cyan-400 transition-colors duration-300 font-medium">
                      React
                    </span>
                  </div>
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cyan-400/5 blur-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Neon Divider Line */}
      <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      {/* Bottom Bar - Copyright */}
      <div className="bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-gray-500 text-[10px]">
              © 2025 codenexis.dev. All rights reserved.
            </p>
            <p className="text-gray-600 text-[10px]">
              Crafted with <span className="text-purple-400">♥</span> in Sri Lanka
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


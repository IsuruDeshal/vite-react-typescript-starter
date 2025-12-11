import { Zap, Globe, Sparkles, TrendingUp, Gauge, Palette, Smartphone, Code2, Search, Shield } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-7 h-7" />,
    title: 'Smart Integrations',
    description: 'Seamless connection of your website data with essential business tools like CRM, ERP, and marketing platforms. Automates lead flow, syncs inventory, and centralizes customer data, saving time and money.',
    color: 'from-yellow-500 to-orange-500',
    bgGlow: 'bg-orange-500/10',
    benefit: 'Business Automation'
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: 'Accessibility Ready',
    description: 'Built according to WCAG standards to ensure optimal readability and usability for all visitors, including those with disabilities. Future-proofs the site against legal issues and expands your potential audience.',
    color: 'from-blue-500 to-cyan-500',
    bgGlow: 'bg-cyan-500/10',
    benefit: 'Ethics & Legal Compliance'
  },
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: 'Fluid Animation',
    description: 'Custom, engaging scroll-triggered animations and 3D effects that create a memorable, captivating user experience. Elevates the brand and significantly increases visitor engagement and time on site.',
    color: 'from-purple-500 to-pink-500',
    bgGlow: 'bg-purple-500/10',
    benefit: 'Motion & Interactivity'
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: 'Conversion Optimized',
    description: 'Pages are strategically built with clear calls-to-action (CTAs) and funnel analysis to maximize lead generation and sales. Ensures your investment directly translates into measurable business growth and customer orders.',
    color: 'from-green-500 to-emerald-500',
    bgGlow: 'bg-emerald-500/10',
    benefit: 'ROI Guarantee'
  },
  {
    icon: <Gauge className="w-7 h-7" />,
    title: 'Lightning Fast',
    description: 'Optimized performance ensures your website loads in milliseconds, keeping visitors engaged.',
    color: 'from-red-500 to-orange-500',
    bgGlow: 'bg-red-500/10',
    benefit: 'Performance'
  },
  {
    icon: <Palette className="w-7 h-7" />,
    title: 'Stunning Design',
    description: 'Beautiful, modern interfaces that captivate users and elevate your brand identity.',
    color: 'from-pink-500 to-rose-500',
    bgGlow: 'bg-pink-500/10',
    benefit: 'Aesthetics'
  },
  {
    icon: <Smartphone className="w-7 h-7" />,
    title: 'Fully Responsive',
    description: 'Perfect experience across all devices - desktop, tablet, and mobile screens.',
    color: 'from-cyan-500 to-blue-500',
    bgGlow: 'bg-cyan-500/10',
    benefit: 'Compatibility'
  },
  {
    icon: <Code2 className="w-7 h-7" />,
    title: 'Clean Code',
    description: 'Well-structured, maintainable code following industry best practices and standards.',
    color: 'from-emerald-500 to-green-500',
    bgGlow: 'bg-emerald-500/10',
    benefit: 'Development Standards'
  },
  {
    icon: <Search className="w-7 h-7" />,
    title: 'SEO Optimized',
    description: 'Built-in SEO best practices to help your website rank higher in search results.',
    color: 'from-indigo-500 to-purple-500',
    bgGlow: 'bg-indigo-500/10',
    benefit: 'Searchability'
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security measures to protect your data and user information.',
    color: 'from-violet-500 to-purple-500',
    bgGlow: 'bg-violet-500/10',
    benefit: 'Trust & Security'
  }
];

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="relative bg-black pt-8 pb-16 overflow-hidden">
      {/* Background subtle glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-purple-900/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-900/[0.03] rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.1] backdrop-blur-sm mb-6">
            <span className="text-sm text-cyan-400 font-medium uppercase tracking-wider">Our Strengths</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              codenexis.dev
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We combine cutting-edge technology with creative excellence to deliver exceptional digital experiences
          </p>
        </div>

        {/* Feature Cards Grid - 10 features in responsive grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Animated gradient border effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-40 blur-md transition duration-500`} />

              {/* Enhanced glow behind card */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-5 rounded-2xl blur-xl`} />

              {/* Card content with enhanced frosted glass and lighter background */}
              <div className="relative h-full p-8 rounded-2xl backdrop-blur-2xl bg-gradient-to-br from-white/[0.08] via-white/[0.05] to-indigo-900/[0.08] border border-white/[0.15] hover:border-white/[0.25] hover:bg-gradient-to-br hover:from-white/[0.12] hover:via-white/[0.08] hover:to-indigo-900/[0.12] transition-all duration-300 shadow-xl shadow-black/50">
                {/* Inner glow for depth */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent opacity-50" />

                {/* Benefit Badge */}
                <div className="mb-4 relative z-10">
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${feature.color} bg-opacity-20 text-white border border-white/10`}>
                    {feature.benefit}
                  </span>
                </div>

                {/* Icon with gradient background */}
                <div className="mb-6 relative z-10">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.color} opacity-25 group-hover:opacity-40 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                    <div className="relative">
                      {/* Icon with proper color */}
                      <div className="text-white">
                        {feature.icon}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 relative z-10 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-200 group-hover:bg-clip-text transition-all duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed text-sm relative z-10">
                  {feature.description}
                </p>

                {/* Decorative corner accent */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-15 blur-2xl rounded-full transition-opacity duration-500`} />

                {/* Bottom shimmer line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-500 text-sm mb-6">Ready to transform your digital presence?</p>
          <a
            href="https://wa.me/94767794217?text=Hi!%20I%20want%20to%20get%20started%20with%20codenexis.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}




import { Zap, Palette, Smartphone, Code, Globe, Lock } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for speed and performance.',
  },
  {
    icon: Palette,
    title: 'Stunning Design',
    description: 'Beautiful, modern interfaces.',
  },
  {
    icon: Smartphone,
    title: 'Fully Responsive',
    description: 'Flawless on all devices.',
  },
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Industry best practices.',
  },
  {
    icon: Globe,
    title: 'SEO Optimized',
    description: 'Search engine ready.',
  },
  {
    icon: Lock,
    title: 'Secure & Reliable',
    description: '99.9% uptime guarantee.',
  },
];

export function Features() {
  return (
    <section id="services" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative backdrop-blur-lg bg-white/4 border border-white/10 rounded-2xl p-7 hover:bg-white/6 transition-all duration-300 hover:border-purple-500/30"
            >
              <div className="w-12 h-12 bg-white/5 border border-purple-500/30 rounded-lg flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-cyan-400" strokeWidth={1.5} />
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>

              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

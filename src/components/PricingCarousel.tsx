import { Check } from 'lucide-react';
import { useState } from 'react';

const plans = [
  {
    name: 'Basic',
    price: '$999',
    features: [
      'Responsive Design',
      'Up to 5 Pages',
      'Basic SEO',
      'Contact Form',
      '2 Weeks Delivery',
      '1 Month Support',
    ],
  },
  {
    name: 'Advance',
    price: '$2,499',
    features: [
      'Everything in Basic',
      'Up to 15 Pages',
      'Advanced SEO & Analytics',
      'CMS Integration',
      'E-commerce Ready',
      '3 Weeks Delivery',
      '3 Months Support',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '$4,999',
    features: [
      'Everything in Advance',
      'Unlimited Pages',
      'Custom Animations & 3D',
      'Advanced Integrations',
      'Performance Optimization',
      '4 Weeks Delivery',
      '6 Months Support',
    ],
  },
];

export function PricingCarousel() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section id="pricing" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Choose Your Plan
            </span>
          </h2>
        </div>

        <div className="relative flex items-center justify-center gap-8 perspective-1000 h-[500px]">
          {plans.map((plan, index) => {
            const isActive = index === activeIndex;
            const offset = index - activeIndex;
            const distance = Math.abs(offset);

            return (
              <div
                key={index}
                className={`absolute transition-all duration-700 cursor-pointer ${
                  isActive
                    ? 'scale-100 z-30 opacity-100'
                    : distance === 1
                      ? 'scale-75 opacity-50'
                      : 'scale-60 opacity-30'
                }`}
                style={{
                  transform: `
                    translateX(${offset * 140}px)
                    rotateY(${offset * -25}deg)
                    translateZ(${isActive ? '100px' : offset * -80 + 'px'})
                  `,
                  transformStyle: 'preserve-3d',
                }}
                onClick={() => setActiveIndex(index)}
              >
                <div className="relative w-96 backdrop-blur-2xl bg-white/6 border border-purple-500/20 rounded-3xl p-10 overflow-hidden shadow-2xl hover:border-cyan-500/30 transition-colors duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 rounded-3xl" />

                  {plan.popular && (
                    <div className="absolute top-6 right-6 text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}

                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-white mb-2">{plan.name}</h3>

                    <div className="mb-10 pt-4">
                      <span className="text-6xl font-bold text-white">
                        {plan.price}
                      </span>
                      <span className="text-gray-400 text-sm ml-2">one-time</span>
                    </div>

                    <ul className="space-y-3 mb-10">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center mt-0.5">
                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                          </div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={`https://wa.me/94767794217?text=Hi!%20I'm%20interested%20in%20the%20${plan.name}%20package`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3 rounded-lg text-white font-semibold transition-all duration-300 inline-block text-center ${
                        plan.popular
                          ? 'bg-gradient-to-r from-purple-500 to-cyan-500 hover:shadow-lg hover:shadow-purple-500/40'
                          : 'bg-white/8 border border-white/15 hover:bg-white/12'
                      }`}
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-3 mt-24">
          {plans.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 w-8'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { Award, Users, Target, Sparkles } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="relative bg-black py-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-1/3 w-[800px] h-[800px] bg-indigo-900/[0.04] rounded-full blur-[200px] animate-slow-pulse" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left Column - Text Content */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.1] backdrop-blur-sm mb-8">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-gray-400 font-medium uppercase tracking-wider">About Us</span>
              </div>

              {/* Title */}
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Crafting Digital
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Excellence since 2020
                </span>
              </h2>

              {/* Mission Paragraph */}
              <p className="text-xl text-gray-400 leading-relaxed mb-8">
                At codenexis.dev, we are passionate about transforming innovative ideas into powerful digital experiences. Our team of expert developers and designers combines technical excellence with creative vision to deliver websites that don't just look stunning—they perform exceptionally.
              </p>

              <p className="text-lg text-gray-400 leading-relaxed mb-8">
                Based in Sri Lanka, we serve clients globally, bringing cutting-edge web solutions that drive real business results. From elegant corporate websites to complex e-commerce platforms, we build digital products that your users will love and your business will thrive on.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                  <div className="text-3xl font-bold text-white mb-2">5+</div>
                  <div className="text-sm text-gray-400">Years of Excellence</div>
                </div>
                <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                  <div className="text-3xl font-bold text-white mb-2">150+</div>
                  <div className="text-sm text-gray-400">Projects Delivered</div>
                </div>
                <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                  <div className="text-3xl font-bold text-white mb-2">50+</div>
                  <div className="text-sm text-gray-400">Happy Clients</div>
                </div>
                <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                  <div className="text-3xl font-bold text-white mb-2">98%</div>
                  <div className="text-sm text-gray-400">Satisfaction Rate</div>
                </div>
              </div>
            </div>

            {/* Right Column - Image/Visual */}
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-cyan-600/20 to-purple-600/20 rounded-3xl blur-3xl opacity-50" />

              {/* Main image container */}
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.1] backdrop-blur-xl bg-white/[0.03] p-12">
                {/* Professional team illustration/placeholder */}
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20 flex items-center justify-center relative overflow-hidden">
                  {/* Geometric pattern overlay */}
                  <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-full h-full"
                         style={{
                           backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.1) 1px, transparent 0)',
                           backgroundSize: '32px 32px'
                         }}
                    />
                  </div>

                  {/* Central graphic elements */}
                  <div className="relative z-10 flex flex-col items-center gap-8">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                        <Award className="w-10 h-10 text-white" />
                      </div>
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-600 to-cyan-400 flex items-center justify-center shadow-2xl shadow-cyan-500/50">
                        <Users className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-600 via-cyan-500 to-purple-600 flex items-center justify-center shadow-2xl">
                      <Target className="w-12 h-12 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-white mb-2">Expert Team</h3>
                      <p className="text-gray-400 text-sm">Dedicated professionals committed to your success</p>
                    </div>
                  </div>

                  {/* Animated rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 rounded-full border border-purple-500/20 animate-ping" style={{ animationDuration: '3s' }} />
                    <div className="absolute w-80 h-80 rounded-full border border-cyan-500/20 animate-ping" style={{ animationDuration: '4s' }} />
                  </div>
                </div>

                {/* Trust indicators */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <div className="text-sm font-semibold text-white mb-1">Award Winning</div>
                    <div className="text-xs text-gray-500">Design Excellence</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <div className="text-sm font-semibold text-white mb-1">Certified</div>
                    <div className="text-xs text-gray-500">Developers</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <div className="text-sm font-semibold text-white mb-1">Global Reach</div>
                    <div className="text-xs text-gray-500">Trusted Worldwide</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}


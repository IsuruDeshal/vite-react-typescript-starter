import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 px-6">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight tracking-tight">
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            The Future of Web
          </span>
          <br />
          <span className="text-white">is Motion</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Transform your vision into stunning, high-performance web experiences that captivate and convert.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-500 flex items-center gap-2">
            Start Your Project
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button className="px-8 py-4 backdrop-blur-xl bg-white/5 border border-white/15 rounded-xl text-white font-semibold hover:bg-white/8 transition-all duration-300">
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}

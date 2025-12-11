export function PoweredBySection() {
  const technologies = [
    {
      name: 'WordPress',
      icon: '📝',
      color: 'from-blue-600 to-indigo-700',
      bgGlow: 'bg-blue-500/10',
      hoverGlow: 'hover:shadow-blue-500/30'
    },
    {
      name: 'React',
      icon: '⚛️',
      color: 'from-cyan-400 to-blue-500',
      bgGlow: 'bg-cyan-500/10',
      hoverGlow: 'hover:shadow-cyan-500/30'
    },
    {
      name: 'HTML5',
      icon: '🌐',
      color: 'from-orange-500 to-red-600',
      bgGlow: 'bg-orange-500/10',
      hoverGlow: 'hover:shadow-orange-500/30'
    },
    {
      name: 'CSS3',
      icon: '🎨',
      color: 'from-blue-500 to-cyan-500',
      bgGlow: 'bg-blue-500/10',
      hoverGlow: 'hover:shadow-blue-500/30'
    },
    {
      name: 'Node.js',
      icon: '🟢',
      color: 'from-green-500 to-emerald-600',
      bgGlow: 'bg-green-500/10',
      hoverGlow: 'hover:shadow-green-500/30'
    },
    {
      name: 'MongoDB',
      icon: '🍃',
      color: 'from-green-600 to-green-500',
      bgGlow: 'bg-green-600/10',
      hoverGlow: 'hover:shadow-green-600/30'
    },
    {
      name: 'Firebase',
      icon: '🔥',
      color: 'from-yellow-500 to-orange-500',
      bgGlow: 'bg-yellow-500/10',
      hoverGlow: 'hover:shadow-yellow-500/30'
    },
    {
      name: 'Tailwind CSS',
      icon: '💨',
      color: 'from-cyan-400 to-blue-400',
      bgGlow: 'bg-cyan-400/10',
      hoverGlow: 'hover:shadow-cyan-400/30'
    },
    {
      name: 'MySQL',
      icon: '🐬',
      color: 'from-blue-600 to-cyan-600',
      bgGlow: 'bg-blue-600/10',
      hoverGlow: 'hover:shadow-blue-600/30'
    },
    {
      name: 'JavaScript',
      icon: '⚡',
      color: 'from-yellow-400 to-yellow-500',
      bgGlow: 'bg-yellow-400/10',
      hoverGlow: 'hover:shadow-yellow-400/30'
    }
  ];

  return (
    <section className="relative bg-black py-12 overflow-hidden border-t border-white/[0.05]">
      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/[0.02] rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-400 uppercase tracking-wider mb-6">
            Powered By
          </h3>
        </div>

        {/* Technology Badges Grid */}
        <div className="flex flex-wrap justify-center items-center gap-4 max-w-5xl mx-auto">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${tech.color} rounded-xl opacity-0 group-hover:opacity-30 blur-md transition duration-300`} />

              {/* Badge */}
              <div className={`relative px-5 py-3 rounded-xl backdrop-blur-sm bg-white/[0.03] border border-white/[0.1] group-hover:border-white/[0.2] transition-all duration-300 group-hover:scale-105 ${tech.hoverGlow} hover:shadow-lg`}>
                <div className="flex items-center gap-2.5">
                  {/* Icon */}
                  <div className={`text-2xl flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br ${tech.color} bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                    {tech.icon}
                  </div>

                  {/* Technology Name */}
                  <span className="text-base font-semibold text-white whitespace-nowrap group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                    {tech.name}
                  </span>
                </div>

                {/* Inner glow */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Built with industry-leading technologies
          </p>
        </div>
      </div>
    </section>
  );
}


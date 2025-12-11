export function TechStackSection() {
  const technologies = [
    {
      name: 'HTML5',
      icon: '🌐',
      color: 'from-orange-500 to-red-500',
      category: 'Frontend'
    },
    {
      name: 'CSS3',
      icon: '🎨',
      color: 'from-blue-500 to-cyan-500',
      category: 'Frontend'
    },
    {
      name: 'React',
      icon: '⚛️',
      color: 'from-cyan-400 to-blue-500',
      category: 'Frontend'
    },
    {
      name: 'Node.js',
      icon: '🟢',
      color: 'from-green-500 to-emerald-600',
      category: 'Backend'
    },
    {
      name: 'MongoDB',
      icon: '🍃',
      color: 'from-green-600 to-green-500',
      category: 'Database'
    },
    {
      name: 'Firebase',
      icon: '🔥',
      color: 'from-yellow-500 to-orange-500',
      category: 'Backend'
    },
    {
      name: 'WordPress',
      icon: '📝',
      color: 'from-blue-600 to-indigo-600',
      category: 'CMS'
    }
  ];

  return (
    <section id="technologies" className="relative bg-black py-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-purple-900/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-900/[0.03] rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.1] backdrop-blur-sm mb-4">
            <span className="text-sm text-purple-400 font-medium uppercase tracking-wider">Tech Stack</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technologies I{' '}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Work With
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Building modern web solutions with cutting-edge technologies and industry-standard tools
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Animated gradient border effect */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${tech.color} rounded-2xl opacity-0 group-hover:opacity-30 blur transition duration-500`} />

              {/* Card content */}
              <div className="relative h-full p-6 rounded-2xl backdrop-blur-xl bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-300 hover:scale-105">
                {/* Icon */}
                <div className="mb-4 flex justify-center">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tech.color} opacity-20 flex items-center justify-center text-4xl group-hover:opacity-30 group-hover:scale-110 transition-all duration-300`}>
                    {tech.icon}
                  </div>
                </div>

                {/* Tech Name */}
                <h3 className="text-xl font-bold text-white text-center mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                  {tech.name}
                </h3>

                {/* Category */}
                <p className="text-xs text-gray-500 text-center uppercase tracking-wider">
                  {tech.category}
                </p>

                {/* Glow effect on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


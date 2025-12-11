export function CodenexisLogo({ className = "w-72 h-auto" }: { className?: string }) {
  return (
    <div className="relative inline-block group">
      {/* Subtle glow background effect */}
      <div className="absolute inset-0 blur-3xl opacity-30 bg-gradient-to-r from-purple-600 via-cyan-400 to-purple-600 group-hover:opacity-40 transition-opacity duration-300" />

      {/* Sharp, clear text using CSS */}
      <div className={`relative ${className} flex items-center justify-center`}>
        <h1 className="text-5xl font-black tracking-tight select-none"
            style={{
              background: 'linear-gradient(90deg, #a78bfa 0%, #8b5cf6 25%, #22d3ee 50%, #8b5cf6 75%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(139, 92, 246, 0.5), 0 0 80px rgba(34, 211, 238, 0.3)',
              fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              letterSpacing: '-0.02em',
              textRendering: 'optimizeLegibility',
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale'
            }}>
          codenexis
        </h1>

        {/* Animated dot for the 'i' - positioned absolutely */}
        <div className="absolute top-[4px] left-[calc(50%+67px)]">
          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 animate-pulse"
               style={{
                 boxShadow: '0 0 10px rgba(34, 211, 238, 0.8), 0 0 20px rgba(34, 211, 238, 0.5)',
                 animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
               }} />
        </div>
      </div>
    </div>
  );
}


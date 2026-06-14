export default function AnimatedBackground() {
  return (
    <>
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-20 bg-background overflow-hidden">
        {/* Blue-Purple gradient orb - top left */}
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-600/30 to-purple-600/20 rounded-full blur-3xl animate-float opacity-60"></div>
        
        {/* Purple-Pink gradient orb - top right */}
        <div className="absolute -top-20 -right-40 w-96 h-96 bg-gradient-to-br from-purple-600/30 to-pink-600/20 rounded-full blur-3xl opacity-40" style={{ animation: 'float 8s ease-in-out infinite 1s' }}></div>
        
        {/* Blue gradient orb - bottom center */}
        <div className="absolute -bottom-40 left-1/3 w-80 h-80 bg-gradient-to-t from-blue-600/20 to-indigo-600/10 rounded-full blur-3xl animate-float opacity-50" style={{ animation: 'float 10s ease-in-out infinite 2s' }}></div>

        {/* Grid background overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[length:40px_40px] opacity-50"></div>
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          ></div>
        ))}
      </div>
    </>
  )
}

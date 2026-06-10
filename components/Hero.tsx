'use client';

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated gradient orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-96 h-96">
          {/* Outer orbiting circles */}
          <div
            className="absolute inset-0 border border-accent/30 rounded-full"
            style={{
              animation: 'orbit 20s linear infinite',
            }}
          />
          <div
            className="absolute inset-0 border border-accent/20 rounded-full"
            style={{
              animation: 'orbit-reverse 25s linear infinite',
              width: '110%',
              height: '110%',
              top: '-5%',
              left: '-5%',
            }}
          />

          {/* Center gradient sphere */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent via-accent/70 to-primary/50 blur-3xl opacity-60" />

          {/* Brighter center core */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/80 to-primary/40 blur-2xl opacity-40" />

          {/* Animated particles around orb */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-accent rounded-full"
                style={{
                  animation: `orbit ${15 + i * 3}s linear infinite`,
                  top: '50%',
                  left: '50%',
                  transformOrigin: `${75 + i * 10}px 0px`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
          Shruti Chitkulwar
        </h1>
        <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6">
          Full Stack Developer & AI Enthusiast
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground">
          Building innovative solutions with MERN stack, Python, and cloud technologies.
          <br />
          Crafting digital experiences that matter.
        </p>

        <div className="mt-10 flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => {
              const element = document.getElementById('projects');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-colors font-semibold"
          >
            View My Work
          </button>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 border border-accent text-accent rounded-full hover:bg-accent/10 transition-colors font-semibold"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  );
}

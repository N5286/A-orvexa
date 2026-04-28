'use client';

export function OrvexaHero() {
  return (
    <section className="relative w-full h-screen bg-background flex items-center justify-center overflow-hidden">
      {/* Fullscreen background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/luxury-penthouse.jpg)',
        }}
      >
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-primary mb-6 tracking-tight text-balance">
          Designing Spaces That Feel Like You Belong
        </h1>
        <p className="text-lg sm:text-xl text-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Residential & Commercial Interior Design | 3D Visualization | Space Planning
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/254716940297"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-primary text-primary-foreground rounded text-lg font-medium hover:opacity-90 transition-opacity"
          >
            Start Your Project
          </a>
          <a
            href="#portfolio"
            className="px-8 py-3 border border-primary text-primary rounded text-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            View Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}

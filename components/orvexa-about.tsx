'use client';

export function OrvexaAbout() {
  return (
    <section id="about" className="w-full py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
              About Orvexa Interiors
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At Orvexa Interiors, we believe that exceptional design transcends aesthetics. 
              Our team of seasoned interior designers is dedicated to creating spaces that 
              tell stories, inspire creativity, and enhance the quality of life.
            </p>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              With years of experience in residential and commercial design, we combine 
              timeless elegance with contemporary innovation. Every project is an opportunity 
              to deliver excellence and create environments that exceed expectations.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Hosted by Pinnacle, we&apos;re committed to bringing your vision to life with 
              precision, creativity, and unwavering attention to detail.
            </p>
          </div>

          <div className="space-y-8">
            <div className="p-8 bg-card rounded border border-border">
              <h3 className="text-2xl font-serif font-bold text-primary mb-3">
                Our Philosophy
              </h3>
              <p className="text-muted-foreground">
                Design is not just about making spaces beautiful; it&apos;s about creating 
                experiences that resonate with the people who inhabit them.
              </p>
            </div>

            <div className="p-8 bg-card rounded border border-border">
              <h3 className="text-2xl font-serif font-bold text-primary mb-3">
                Get in Touch
              </h3>
              <p className="text-muted-foreground mb-4">
                Ready to transform your space? Contact us today via WhatsApp to discuss 
                your project and explore how Orvexa Interiors can bring your vision to life.
              </p>
              <a
                href="https://wa.me/254716940297"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

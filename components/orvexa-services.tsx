'use client';

import { Sofa, Building2, Palette, Lightbulb } from 'lucide-react';

const services = [
  {
    id: 1,
    icon: Sofa,
    title: 'Residential Design',
    description: 'Create your dream home with personalized interior solutions that reflect your lifestyle and aesthetic preferences.',
  },
  {
    id: 2,
    icon: Building2,
    title: 'Commercial Spaces',
    description: 'Transform commercial environments into inspiring workspaces that enhance productivity and brand identity.',
  },
  {
    id: 3,
    icon: Palette,
    title: 'Space Planning',
    description: 'Optimize your spaces with strategic layouts and functional designs that maximize comfort and style.',
  },
  {
    id: 4,
    icon: Lightbulb,
    title: 'Concept Development',
    description: 'Collaborate with our experts to develop unique design concepts tailored to your vision and requirements.',
  },
];

export function OrvexaServices() {
  return (
    <section id="services" className="w-full py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive interior design services tailored to your needs and vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group p-8 bg-card rounded border border-border hover:border-primary transition-colors duration-300"
              >
                <Icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

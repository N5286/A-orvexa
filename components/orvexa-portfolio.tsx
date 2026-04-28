'use client';

import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: 'Modern Penthouse',
    category: 'Residential',
    image: '/images/luxury-penthouse.jpg',
  },
  {
    id: 2,
    title: 'Contemporary Living Room',
    category: 'Residential',
    image: '/images/contemporary-living.jpg',
  },
  {
    id: 3,
    title: 'Executive Office Space',
    category: 'Commercial',
    image: '/images/executive-office.jpg',
  },
  {
    id: 4,
    title: 'Luxury Bedroom Suite',
    category: 'Residential',
    image: '/images/luxury-bedroom.jpg',
  },
  {
    id: 5,
    title: 'Corporate Headquarters',
    category: 'Commercial',
    image: '/images/corporate-hq.jpg',
  },
  {
    id: 6,
    title: 'Boutique Hotel Lobby',
    category: 'Commercial',
    image: '/images/hotel-lobby.jpg',
  },
];

export function OrvexaPortfolio() {
  return (
    <section id="portfolio" className="w-full py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            Our Portfolio
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our collection of refined interior design projects that showcase elegance, innovation, and attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded cursor-pointer"
            >
              <div className="relative h-96 bg-secondary overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/80">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

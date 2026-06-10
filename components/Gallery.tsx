'use client';

import { useState } from 'react';

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryItems = [
    {
      category: 'development',
      title: 'Full Stack Architecture',
      description: 'MERN Stack application design and implementation',
      icon: '⚙️',
    },
    {
      category: 'ai',
      title: 'AI Integration',
      description: 'Machine learning models and AI-powered features',
      icon: '🤖',
    },
    {
      category: 'iot',
      title: 'IoT Systems',
      description: 'Smart devices and sensor integration',
      icon: '📡',
    },
    {
      category: 'development',
      title: 'Responsive Design',
      description: 'Mobile-first web development',
      icon: '📱',
    },
    {
      category: 'cloud',
      title: 'Cloud Solutions',
      description: 'AWS and cloud deployment strategies',
      icon: '☁️',
    },
    {
      category: 'ai',
      title: 'Data Analytics',
      description: 'Data-driven insights and visualization',
      icon: '📊',
    },
  ];

  const categories = ['all', 'development', 'ai', 'iot', 'cloud'];

  const filteredItems =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="gallery"
      className="relative z-10 py-20 md:py-32 px-6 max-w-6xl mx-auto"
    >
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Gallery
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          A showcase of my expertise across different technology domains.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full font-semibold transition-colors capitalize ${
              selectedCategory === category
                ? 'bg-accent text-accent-foreground'
                : 'bg-card border border-border/50 text-foreground hover:border-accent/50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <div
            key={index}
            className="group p-8 bg-card border border-border/50 rounded-lg hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 cursor-pointer"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
              {item.title}
            </h3>
            <p className="text-muted-foreground text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

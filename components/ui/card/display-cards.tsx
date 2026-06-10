'use client';

import { useState } from 'react';

const DisplayCards = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cards = [
    { title: 'Web Development', description: 'Building responsive, accessible websites with modern technologies', icon: '💻' },
    { title: '3D Graphics', description: 'Creating immersive 3D experiences with WebGL and Three.js', icon: '🔷' },
    { title: 'Motion Design', description: 'Crafting fluid animations and transitions for digital products', icon: '🎬' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="relative group cursor-pointer"
          onMouseEnter={() => setHoveredCard(index)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {/* Skewed Card Background */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl"
            style={{
              transform: 'skewY(-8deg)',
              transformOrigin: 'top left',
              transition: 'all 0.7s ease'
            }}
          />

          {/* Content Container */}
          <div
            className="relative z-10 p-6 h-full flex flex-col justify-center transform skew-y-8"
            style={{
              transition: 'all 0.7s ease',
              transitionDelay: hoveredCard === index ? '0.2s' : '0s'
            }}
          >
            {/* Icon */}
            <div className="text-4xl mb-4">{card.icon}</div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-white mb-3">{card.title}</h3>

            {/* Description */}
            <p className="text-white/70 mb-4">{card.description}</p>

            {/* Hover Effect - Gradient Halo */}
            <div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/20 to-blue-500/20 opacity-0"
              style={{
                transform: 'skewY(-8deg)',
                transformOrigin: 'top left',
                transition: 'all 0.7s ease',
                zIndex: -1
              }}
            />

            {/* Hover Effect - Grayscale to Color */}
            <div
              className="absolute inset-2 rounded-xl bg-gradient-to-r from-cyan-400/10 to-blue-500/10 opacity-0"
              style={{
                transform: 'skewY(-8deg)',
                transformOrigin: 'top left',
                transition: 'all 0.7s ease',
                zIndex: -1,
                backgroundColor: hoveredCard === index ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                filter: hoveredCard === index ? 'grayscale(0)' : 'grayscale(100%)',
                transition: 'all 0.7s ease'
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default DisplayCards;
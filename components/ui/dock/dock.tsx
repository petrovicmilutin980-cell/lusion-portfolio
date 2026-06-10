'use client';

import { useState } from 'react';

const Dock = () => {
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  const icons = [
    { name: 'Home', icon: '🏠', target: '/' },
    { name: 'Portfolio', icon: '💼', target: '/portfolio' },
    { name: 'Contact', icon: '📧', target: '/contact' },
    { name: 'About', icon: '👨‍💻', target: '/about' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center space-x-6">
      {icons.map((icon, index) => (
        <div
          key={index}
          className="flex flex-col items-center cursor-pointer relative group"
          onMouseEnter={() => setHoveredIcon(index)}
          onMouseLeave={() => setHoveredIcon(null)}
        >
          {/* Edge Glows */}
          <div
            className="absolute -top-1 -left-1 w-full h-1 bg-gradient-to-r from-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
          />
          <div
            className="absolute -top-1 -right-1 w-full h-1 bg-gradient-to-l from-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
          />
          <div
            className="absolute -bottom-1 -left-1 w-full h-1 bg-gradient-to-r from-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
          />
          <div
            className="absolute -bottom-1 -right-1 w-full h-1 bg-gradient-to-l from-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
          />

          {/* Icon Container */}
          <div
            className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-2xl"
            style={{
              boxShadow: '0 0 10px rgba(59, 130, 246, 0.2)',
              transition: 'all 0.3s ease'
            }}
          >
            {icon.icon}
          </div>

          {/* Tooltip */}
          {hoveredIcon === index && (
            <div className="absolute bottom-16 text-xs text-white px-3 py-1 rounded-full bg-black/80 backdrop-blur-sm whitespace-nowrap">
              {icon.name}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Dock;
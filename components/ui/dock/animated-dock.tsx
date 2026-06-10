'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useState } from 'react';

const AnimatedDock = () => {
  const mouseX = useMotionValue(Infinity);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  const icons = [
    { name: 'Home', icon: '🏠', target: '/' },
    { name: 'Portfolio', icon: '💼', target: '/portfolio' },
    { name: 'Contact', icon: '📧', target: '/contact' },
    { name: 'About', icon: '👨‍💻', target: '/about' },
  ];

  const springConfig = {
    mass: 0.1,
    stiffness: 150,
    damping: 12
  };

  const handleMouseMove = (event: MouseEvent) => {
    mouseX.set(event.clientX);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center space-x-6">
      {icons.map((icon, index) => {
        const distance = useTransform(
          mouseX,
          (mouseX) => Math.abs(mouseX - (window.innerWidth / 2 - (icons.length - 1 - index) * 80))
        );

        const width = useSpring(
          useTransform(distance, [0, 200], [80, 40]),
          springConfig
        );

        const iconScale = useSpring(
          useTransform(distance, [0, 200], [1.5, 1]),
          springConfig
        );

        return (
          <motion.div
            key={icon.name}
            className="flex flex-col items-center cursor-pointer"
            style={{
              width: width,
              height: '80px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={() => setHoveredIcon(index)}
            onMouseLeave={() => setHoveredIcon(null)}
          >
            <motion.div
              style={{
                transform: `scale(${iconScale})`,
                transition: 'transform 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67)'
              }}
              className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-2xl"
            >
              {icon.icon}
            </motion.div>

            {hoveredIcon === index && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-16 text-xs text-white px-3 py-1 rounded-full bg-black/80 backdrop-blur-sm whitespace-nowrap"
              >
                {icon.name}
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

export default AnimatedDock;
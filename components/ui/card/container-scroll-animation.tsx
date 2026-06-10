'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';

const ContainerScrollAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 0.9]);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        // Apply mobile-specific styles
        const container = containerRef.current;
        if (container) {
          container.style.transform = 'translateY(0)';
        }
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-4xl mx-auto p-8 bg-black/50 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl"
      style={{
        transform: `perspective(1000px) rotateX(${rotateX.get()}deg) scale(${scale.get()})`,
        transition: 'transform 0.1s cubic-bezier(0.17, 0.67, 0.83, 0.67)',
        boxShadow: '0 0 9px rgba(255, 255, 255, 0.1), 0 9px 37px 0 rgba(0, 0, 0, 0.4), 0 84px 149px 0 rgba(0, 0, 0, 0.2), 0 233px 325px 0 rgba(0, 0, 0, 0.1)'
      }}
    >
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Immersive Experience</h2>
        <p className="text-white/70 text-lg">
          As you scroll, this card transforms with cinematic depth and perspective.
        </p>
      </div>
    </div>
  );
};

export default ContainerScrollAnimation;
'use client';

import { useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';

const ThreeDHeroSectionBoxes = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroContentRef.current && containerRef.current) {
        const scrollY = window.pageYOffset;
        const heroContent = heroContentRef.current;

        // Parallax effect for hero content
        if (scrollY > 0 && scrollY < 400) {
          const opacity = 1 - (scrollY / 400);
          heroContent.style.opacity = opacity.toString();
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Spline 3D Scene */}
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/dJqTIQ-tE3ULUPMi/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50 pointer-events-none" />

      {/* Sticky Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-10 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-white font-bold text-lg">YOUR NAME</div>
          <button className="bg-cyan-400 text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-cyan-300 transition-colors">
            Let's Talk
          </button>
        </div>
      </nav>

      {/* Screenshot Section with Parallax */}
      <div
        ref={heroContentRef}
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center z-20"
        style={{
          transform: 'translateX(-50%) translateY(0)',
          transition: 'transform 0.1s linear'
        }}
      >
        <h1 className="text-8xl md:text-9xl font-light text-white mb-4" style={{
          textShadow: '0 0 10px rgba(255, 255, 255, 0.3)'
        }}>
          INNOVATION
        </h1>
        <p className="text-xl md:text-2xl text-white/80">
          Where creative ideas become immersive experiences
        </p>
      </div>
    </div>
  );
};

export { HeroSection as ThreeDHeroSectionBoxes };
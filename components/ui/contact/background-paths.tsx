'use client';

import { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const BackgroundPaths = () => {
  const [paths, setPaths] = useState<Array<{id: number, path: string}>>([]);
  const controls = useAnimation();

  useEffect(() => {
    // Generate 36 cubic-bezier paths
    const newPaths = Array.from({ length: 36 }, (_, i) => {
      const startPointX = Math.random() * 100;
      const startPointY = Math.random() * 100;
      const controlPoint1X = Math.random() * 100;
      const controlPoint1Y = Math.random() * 100;
      const controlPoint2X = Math.random() * 100;
      const controlPoint2Y = Math.random() * 100;
      const endPointX = Math.random() * 100;
      const endPointY = Math.random() * 100;

      const path = `M${startPointX},${startPointY} C${controlPoint1X},${controlPoint1Y} ${controlPoint2X},${controlPoint2Y} ${endPointX},${endPointY}`;

      return { id: i, path };
    });

    setPaths(newPaths);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* SVG Background with Animated Paths */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.path}
            fill="none"
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="0.2"
            initial={{ strokeDasharray: 1, strokeDashoffset: -650 }}
            animate={{ strokeDasharray: 650, strokeDashoffset: 650 }}
            transition={{
              duration: 25 + Math.random() * 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
          />
        ))}
      </svg>

      {/* Title Text with Reveal Animation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center max-w-4xl mx-auto p-8">
          <h2 className="text-6xl md:text-8xl font-light text-white mb-8" style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.3)' }}>
            Let's Create<br />Something Amazing
          </h2>

          <p className="text-white/70 text-xl md:text-2xl mb-12">
            Together, we can bring your big ideas to life with immersive digital experiences.
          </p>

          {/* Button */}
          <div className="inline-block">
            <div className="relative">
              <button className="relative px-8 py-3 bg-transparent border-2 border-cyan-400 text-cyan-400 font-bold rounded-full hover:bg-cyan-400 hover:text-black transition-colors">
                Let's Talk
              </button>

              {/* Ghost Button */}
              <button className="absolute inset-0 bg-cyan-400 border-2 border-cyan-400 text-transparent hover:text-black transition-colors opacity-0 hover:opacity-100">
                Let's Talk
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackgroundPaths;
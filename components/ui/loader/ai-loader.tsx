'use client';

import { useEffect, useState } from 'react';

const AILoader = () => {
  const [chars, setChars] = useState<string[]>([]);
  const text = "GENERATING";

  useEffect(() => {
    setChars(text.split(''));
  }, []);

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Loading Circle Background */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-4 border-cyan-400 rounded-full border-t-transparent animate-loaderCircle" />

        {/* Text with staggered animation */}
        <div className="relative mt-8">
          {chars.map((char, index) => (
            <span
              key={index}
              className="inline-block mx-1 text-white text-6xl font-bold"
              style={{
                animation: 'loaderLetter 3s ease-in-out infinite',
                animationDelay: `${index * 0.1}s`
              }}
            >
              {char}
            </span>
          ))}
        </div>

        {/* Subtext */}
        <div className="mt-8 text-cyan-400 text-lg animate-pulse">
          Creating your immersive 3D experience
        </div>
      </div>
    </div>
  );
};

export default AILoader;
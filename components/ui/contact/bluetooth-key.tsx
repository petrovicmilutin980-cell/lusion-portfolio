'use client';

import { useState } from 'react';

const BluetoothKey = () => {
  const [isPowered, setIsPowered] = useState(true);

  const handleButtonClick = () => {
    setIsPowered(!isPowered);
  };

  return (
    <div className="flex justify-center items-center p-8">
      <div className="relative">
        {/* Circuit Noise Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="noise" x="-50%" y="-50%" width="200%" height="200%">
                <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="4" stitchTiles="stitch" />
                <feComposite in="SourceGraphic" />
              </filter>
            </defs>
            <rect width="100%" height="100%" filter="url(#noise)" opacity="0.2" />
          </svg>
        </div>

        {/* Bluetooth Key SVG */}
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          className="cursor-pointer"
          onClick={handleButtonClick}
        >
          {/* Main Bluetooth Symbol */}
          <path
            d="M50 70 L80 40 L120 40 L150 70 L120 100 L80 100 Z"
            fill="none"
            stroke="white"
            strokeWidth="2"
            className="text-white"
            style={{
              filter: 'drop-shadow(0 0 4px rgba(59, 130, 246, 0.5))'
            }}
          />

          {/* LED Indicator */}
          <circle
            cx="100"
            cy="50"
            r="8"
            fill={isPowered ? '#ffdf4e' : 'black'}
            style={{
              filter: isPowered ? 'drop-shadow(0 0 8px rgba(255, 223, 78, 0.8))' : 'none',
              transition: 'all 0.5s ease'
            }}
          />

          {/* Circuit Lines */}
          <line x1="100" y1="60" x2="100" y2="80" stroke="white" strokeWidth="1" opacity="0.7" />
          <line x1="95" y1="90" x2="105" y2="90" stroke="white" strokeWidth="1" opacity="0.7" />
          <line x1="90" y1="100" x2="110" y2="100" stroke="white" strokeWidth="1" opacity="0.5" />

          {/* Inset Shadow Effect */}
          <path
            d="M50 70 L80 40 L120 40 L150 70 L120 100 L80 100 Z"
            fill="none"
            stroke="white"
            strokeWidth="1"
            opacity="0.1"
            style={{
              filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.3))'
            }}
          />

          {/* Symbol Path Animation */}
          <path
            d="M50 70 L80 40 L120 40 L150 70 L120 100 L80 100 Z"
            fill="none"
            stroke="cyan"
            strokeWidth="1"
            strokeDasharray="650"
            strokeDashoffset={isPowered ? "-650" : "650"}
            style={{
              animation: isPowered ? 'symbolPath 4s linear infinite' : 'none',
              opacity: isPowered ? 0.8 : 0.3
            }}
          />

          {/* Symbol Circle Animation */}
          <circle
            cx="100"
            cy="130"
            r="5"
            fill="none"
            stroke="cyan"
            strokeWidth="2"
            opacity={isPowered ? 0.8 : 0.2}
            style={{
              animation: isPowered ? 'symbolCircle 2s linear infinite' : 'none',
              transition: 'all 0.5s ease'
            }}
          />

          {/* LED Power-down Animation */}
          <circle
            cx="100"
            cy="50"
            r="12"
            fill="none"
            stroke="white"
            strokeWidth="1"
            opacity={isPowered ? 0.2 : 0}
            style={{
              animation: isPowered ? 'none' : 'ledTurnOff 1.5s linear forwards',
              transition: 'all 0.5s ease'
            }}
          />
        </svg>

        {/* Label */}
        <div className="text-center mt-4 text-white/70 text-sm">
          {isPowered ? 'BLUETOOTH: ON' : 'BLUETOOTH: OFF'}
        </div>
      </div>
    </div>
  );
};

export default BluetoothKey;
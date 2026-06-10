'use client';

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './globals.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize Lenis
    const lenis = new Lenis({
      lerp: 0.1,
      smooth: true,
      smoothTouch: false,
      duration: 1.2,
    });

    // Sync Lenis with GSAP ScrollTrigger
    function raf(time: number) {
      lenis.raf(time * 1000);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }

    lenis.on('scroll', ScrollTrigger.update);
    requestAnimationFrame(raf);

    // Disable native scrolling
    document.body.style.overflow = 'hidden';

    // Cleanup
    return () => {
      lenis.destroy();
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <html lang="en">
      <body className="bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
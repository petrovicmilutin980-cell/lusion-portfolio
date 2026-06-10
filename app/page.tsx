'use client';

import { useEffect } from 'react';
import Link from 'next/link';

// Components (aligned with Knowledge Base)
import { Component as HorizonHeroSection } from '@/components/ui/horizon-hero-section';
import { HeroSection as ThreeDHeroSectionBoxes } from '@/components/ui/3d-hero-section-boxes';
import RadialOrbitalTimeline from '@/components/ui/radial-orbital-timeline';
import { AnimatedDock } from '@/components/ui/animated-dock';
import ContainerScrollAnimation from '@/components/ui/card/container-scroll-animation';
import DisplayCards from '@/components/ui/card/display-cards';
import BackgroundPaths from '@/components/ui/contact/background-paths';
import MorphingCardStack from '@/components/ui/card/morphing-card-stack';
import ScannerCardStream from '@/components/ui/scanner/scanner-card-stream';
import AccordionSpace from '@/components/ui/accordion/accordion-space';
import BluetoothKey from '@/components/ui/contact/bluetooth-key';
import AIPrimePlayground from '@/components/ui/ai-playground/ai-playground';
import ContactSection from '@/components/ui/contact/contact';
import Footer from '@/components/ui/footer/footer';

// Global styles
import '@/app/globals.css';

export default function Home() {
  useEffect(() => {
    // Add custom cursor
    document.body.classList.add('cursor-custom');

    // Add interactive cursor class to all clickable elements
    const interactiveElements = document.querySelectorAll('button, a, .cursor-interactive');
    interactiveElements.forEach((el) => {
      el.classList.add('cursor-interactive');
    });

    return () => {
      document.body.classList.remove('cursor-custom');
    };
  }, []);

  return (
    <div className="relative overflow-x-hidden">
      {/* Global Background - Fluid Simulation (z-index 0) */}
      <div className="fixed inset-0 pointer-events-none">
        {/* This would be the three-fluid-fk component */}
        <div className="w-full h-full bg-black/50" style={{
          backgroundImage: 'radial-gradient(circle at center, #0a0a0a 0%, #000 100%)'
        }} />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-white font-bold text-lg">YOUR NAME</Link>
          <button className="bg-cyan-400 text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-cyan-300 transition-colors">
            Let's Talk
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <HorizonHeroSection />
      </section>

      {/* Manifesto Block */}
      <section className="relative py-32 bg-black/80 backdrop-blur-lg text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-8xl md:text-9xl font-light text-white mb-6" style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.3)' }}>
            Bold Ideas,
          </h2>
          <h2 className="text-8xl md:text-9xl font-light text-white mb-8" style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.3)' }}>
            Brought to Life
          </h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto">
            Where creative ideas become immersive experiences
          </p>
          <div className="mt-12">
            <Link href="/portfolio" className="inline-block bg-cyan-400 text-black px-8 py-3 rounded-full font-bold hover:bg-cyan-300 transition-colors">
              Explore Work
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work - Scanner Card Stream */}
      <section className="relative py-32">
        <ScannerCardStream />
      </section>

      {/* Experience / Journey - Radial Orbital Timeline */}
      <section className="relative py-32">
        <RadialOrbitalTimeline />
      </section>

      {/* Services / Features - Display Cards */}
      <section className="relative py-32 bg-black/50">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-light text-white text-center mb-16">Services</h2>

          <DisplayCards />

          <div className="flex justify-center mt-16">
            <Link href="/services" className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Morphing Card Stack - Service Picker */}
      <section className="relative py-32">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-light text-white text-center mb-16">How We Work</h2>
          <MorphingCardStack />
        </div>
      </section>

      {/* AI 3D Playground */}
      <section className="relative py-32 bg-black/50">
        <div className="container mx-auto px-6">
          <AIPrimePlayground />
        </div>
      </section>

      {/* About / Contact - Background Paths & Butterfly Swarm */}
      <section className="relative py-32">
        <BackgroundPaths />
      </section>

      {/* Contact Section - Includes Butterfly Swarm and Form */}
      <section className="relative py-32">
        <ContactSection />
      </section>

      {/* FAQ / Process - Accordion Space */}
      <section className="relative py-32 bg-black/50">
        <AccordionSpace />
      </section>

      {/* Easter Egg - Bluetooth Key */}
      <div className="relative py-12">
        <div className="container mx-auto px-6">
          <BluetoothKey />
        </div>
      </div>

      {/* Bottom Dock */}
      <AnimatedDock />

      {/* Footer */}
      <Footer />
    </div>
  );
}
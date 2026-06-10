'use client';

import { useEffect, useRef, useState } from 'react';
import { useGLTF, useAnimations, useFBX } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/web';

// Butterfly particle system component
const ButterflyParticles = () => {
  const particlesRef = useRef<THREE.Group>(null);
  const [particles, setParticles] = useState<THREE.Vector3[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationTime = useRef(0);

  // Initialize particles
  useEffect(() => {
    const count = 150;
    const newParticles = [];

    for (let i = 0; i < count; i++) {
      newParticles.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        )
      );
    }

    setParticles(newParticles);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animate particles
  useFrame((state, delta) => {
    animationTime.current += delta;

    if (particlesRef.current) {
      const particles = particlesRef.current.children;

      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i] as THREE.Mesh;

        // Calculate distance from mouse
        const dx = mouseRef.current.x - (particle.position.x / 5);
        const dy = mouseRef.current.y - (particle.position.y / 5);
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Apply gentle attraction to mouse position
        if (distance < 3) {
          particle.position.x += dx * 0.01;
          particle.position.y += dy * 0.01;
        }

        // Add fluttering motion
        particle.position.z += Math.sin(animationTime.current * 5 + i) * 0.01;
        particle.position.x += Math.sin(animationTime.current * 2 + i * 0.1) * 0.003;
        particle.position.y += Math.cos(animationTime.current * 2.3 + i * 0.1) * 0.003;

        // Reset particle if it drifts too far
        if (Math.abs(particle.position.x) > 5 || Math.abs(particle.position.y) > 5 || Math.abs(particle.position.z) > 5) {
          particle.position.set(
            (Math.random() - 0.5) * 2,
            (Math.random() - 0.5) * 2,
            (Math.random() - 0.5) * 2
          );
        }
      }
    }
  });

  // Create butterfly particles
  const createButterfly = (index: number) => {
    return (
      <mesh
        key={index}
        position={particles[index]}
        scale={0.5}
        rotation={[0, 0, 0]}
      >
        <torusKnotGeometry args={[0.2, 0.05, 128, 32]} />
        <meshStandardMaterial
          color="pink"
          emissive="pink"
          emissiveIntensity={0.5}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
    );
  };

  return (
    <group ref={particlesRef}>
      {particles.map((_, index) => createButterfly(index))}
    </group>
  );
};

// Contact form component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white font-medium mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-cyan-400 focus:outline-none"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-white font-medium mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-cyan-400 focus:outline-none"
            placeholder="your.email@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-white font-medium mb-2">Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          required
          rows={5}
          className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-cyan-400 focus:outline-none resize-none"
          placeholder="Tell me about your project..."
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-8 py-3 bg-cyan-400 text-black font-bold rounded-full hover:bg-cyan-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>

      {submitStatus === 'success' && (
        <div className="text-green-400 font-medium text-center">
          Thank you! Your message has been sent.
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="text-red-400 font-medium text-center">
          Oops! Something went wrong. Please try again.
        </div>
      )}
    </form>
  );
};

const ContactSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Paths from background-paths.tsx */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          {[...Array(36)].map((_, i) => (
            <path
              key={i}
              d={`M${Math.random() * 100},${Math.random() * 100} C${Math.random() * 100},${Math.random() * 100} ${Math.random() * 100},${Math.random() * 100} ${Math.random() * 100},${Math.random() * 100}`}
              fill="none"
              stroke="rgba(59, 130, 246, 0.2)"
              strokeWidth="0.2"
              className="animate-[symbol-path_25s_linear_infinite]"
              style={{
                animationDelay: `${Math.random() * 10}s`
              }}
            />
          ))}
        </svg>
      </div>

      {/* Butterfly Particle System */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Canvas>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={0.7} />
          <directionalLight position={[-5, -5, -5]} intensity={0.3} />

          <ButterflyParticles />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col lg:flex-row h-full items-center justify-between">
        <div className="w-full lg:w-1/2 mb-10 lg:mb-0">
          <h2 className="text-6xl md:text-8xl font-light text-white mb-6" style={{ textShadow: '0 0 20px rgba(59, 130, 246, 0.3)' }}>
            Let's Talk
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-8">
            Have a project in mind? I'd love to hear about it.
            Let's create something amazing together.
          </p>

          {/* Contact Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-cyan-400 font-medium">Email</h3>
              <p className="text-white">hello@example.com</p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-medium">Location</h3>
              <p className="text-white">San Francisco, CA</p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-medium">Availability</h3>
              <p className="text-white">Open for new projects</p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <div className="bg-black/50 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
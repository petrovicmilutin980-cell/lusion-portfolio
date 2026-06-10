'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const RadialOrbitalTimeline = () => {
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [isRotating, setIsRotating] = useState(true);
  const [rotation, setRotation] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.3) % 360);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const nodes = [
    { title: 'Frontend Developer', period: '2019-2021', company: 'TechCorp', energy: 0.8, connected: [1, 3] },
    { title: 'UX Designer', period: '2021-2022', company: 'DesignLab', energy: 0.9, connected: [0, 2] },
    { title: '3D Artist', period: '2022-2023', company: 'CreativeStudio', energy: 0.7, connected: [1, 3] },
    { title: 'WebGL Developer', period: '2023-Present', company: 'InnovationInc', energy: 1.0, connected: [0, 2] }
  ];

  const handleNodeClick = (index: number) => {
    setSelectedNode(selectedNode === index ? null : index);
    setIsRotating(!isRotating);
    setRotation(0);
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />

      {/* Orbital Circle with Nodes */}
      <div
        className="absolute w-96 h-96"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isRotating ? 'transform 0.5s linear' : 'none'
        }}
      >
        {nodes.map((node, index) => {
          const angle = (index / nodes.length) * Math.PI * 2;
          const x = Math.cos(angle) * 200;
          const y = Math.sin(angle) * 200;
          const isSelected = selectedNode === index;
          const scale = isSelected ? 1.3 : 1;
          const opacity = isSelected ? 1 : 0.5;

          return (
            <motion.div
              key={index}
              className="absolute cursor-pointer"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
                scale: scale,
                opacity: opacity,
                transition: 'all 0.3s ease'
              }}
              onClick={() => handleNodeClick(index)}
            >
              {/* Node Circle with Pulse Effect */}
              <div
                className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle at center, ${
                    node.energy > 0.8 ? '#00ffff' : node.energy > 0.6 ? '#00bfff' : '#008fff'
                  } 0%, transparent 70%)`,
                  boxShadow: '0 0 10px rgba(22, 163, 205, 0.5)'
                }}
              >
                <div
                  className="w-6 h-6 rounded-full bg-white"
                  style={{
                    boxShadow: 'inset 0 0 6px rgba(255, 255, 255, 0.5)'
                  }}
                />
              </div>

              {/* Connected Lines */}
              {node.connected.map((connIndex) => (
                <motion.div
                  key={`${index}-${connIndex}`}
                  className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </motion.div>
          );
        })}
      </div>

      {/* Selected Node Card */}
      {selectedNode !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="absolute bg-black/80 backdrop-blur-lg border border-white/10 rounded-2xl p-6 w-80 shadow-2xl"
          style={{
            transform: 'translate(-50%, -50%)',
            top: '50%',
            left: '50%',
            zIndex: 10
          }}
        >
          <h3 className="text-xl font-bold text-white mb-2">{nodes[selectedNode].title}</h3>
          <p className="text-cyan-400 mb-4">{nodes[selectedNode].company}</p>
          <p className="text-white/70 mb-4">{nodes[selectedNode].period}</p>

          {/* Energy Bar */}
          <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              style={{ width: `${nodes[selectedNode].energy * 100}%` }}
            />
          </div>

          {/* Status Badge */}
          <div className="flex space-x-2 mb-4">
            <span className="px-2 py-1 text-xs rounded-full bg-cyan-500 text-black font-bold">
              {selectedNode === 3 ? 'In-Progress' : 'Completed'}
            </span>
          </div>

          {/* Connected Nodes */}
          <div className="border-t border-white/10 pt-4">
            <h4 className="text-white/70 text-sm mb-2">Connected Experience</h4>
            <div className="flex space-x-2">
              {nodes[selectedNode].connected.map((connIndex) => (
                <div
                  key={connIndex}
                  className="px-2 py-1 text-xs rounded-full bg-gray-700 text-white/70"
                >
                  {nodes[connIndex].title.split(' ')[0]}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.5, 1.5, 0.5]
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default RadialOrbitalTimeline;
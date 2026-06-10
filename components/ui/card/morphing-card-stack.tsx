'use client';

import { useState } from 'react';
import { motion, LayoutGroup, AnimatePresence } from 'framer-motion';
import { Grid3x3Icon, LayoutListIcon, LayersIcon } from 'lucide-react';

const MorphingCardStack = () => {
  const [layout, setLayout] = useState<'stack' | 'grid' | 'list'>('stack');
  const [draggedCard, setDraggedCard] = useState<number | null>(null);

  const cards = [
    { id: 1, title: 'Web Development', description: 'Building modern, responsive websites' },
    { id: 2, title: '3D Graphics', description: 'Creating immersive 3D experiences' },
    { id: 3, title: 'Motion Design', description: 'Crafting fluid animations' },
    { id: 4, title: 'UI/UX Design', description: 'Designing intuitive interfaces' },
    { id: 5, title: 'AI Integration', description: 'Implementing intelligent features' },
  ];

  const SWIPE_THRESHOLD = 50;
  const VELOCITY_THRESHOLD = 1000;

  return (
    <div className="p-8">
      {/* Layout Toggle */}
      <div className="flex justify-center mb-8 space-x-4">
        <button
          onClick={() => setLayout('stack')}
          className={`p-3 rounded-full border ${
            layout === 'stack' ? 'bg-cyan-400 text-black' : 'bg-white/10 text-white/70'
          }`}
        >
          <LayersIcon size={20} />
        </button>
        <button
          onClick={() => setLayout('grid')}
          className={`p-3 rounded-full border ${
            layout === 'grid' ? 'bg-cyan-400 text-black' : 'bg-white/10 text-white/70'
          }`}
        >
          <Grid3x3Icon size={20} />
        </button>
        <button
          onClick={() => setLayout('list')}
          className={`p-3 rounded-full border ${
            layout === 'list' ? 'bg-cyan-400 text-black' : 'bg-white/10 text-white/70'
          }`}
        >
          <LayoutListIcon size={20} />
        </button>
      </div>

      {/* Card Stack with Layout Group */}
      <LayoutGroup>
        <AnimatePresence>
          <div className="flex flex-col items-center space-y-4">
            {cards.map((card, index) => {
              const stackPosition = layout === 'stack' ? index : 0;
              const isDraggable = layout === 'stack' && index === cards.length - 1;

              return (
                <motion.div
                  key={card.id}
                  layout
                  initial={layout === 'stack' ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                  animate={layout === 'stack' ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`relative ${
                    layout === 'stack'
                      ? 'w-full max-w-md'
                      : layout === 'grid'
                      ? 'w-full md:w-1/2 lg:w-1/3'
                      : 'w-full max-w-md'
                  }`}
                  style={{
                    transform: layout === 'stack' ? `translateY(${stackPosition * 8}px)` : 'none',
                    rotation: layout === 'stack' ? `${(stackPosition - 1) * 2}deg` : 'none',
                    zIndex: layout === 'stack' ? cards.length - index : 'auto'
                  }}
                  whileTap={{ scale: 0.95 }}
                  drag={isDraggable ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.7}
                  onDragEnd={(e, info) => {
                    if (info.offset.x > SWIPE_THRESHOLD && info.velocity.x > VELOCITY_THRESHOLD) {
                      // Swipe right - remove card
                      console.log('Swiped right');
                    } else if (info.offset.x < -SWIPE_THRESHOLD && info.velocity.x < -VELOCITY_THRESHOLD) {
                      // Swipe left - remove card
                      console.log('Swiped left');
                    }
                  }}
                >
                  <motion.div
                    className="bg-black/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6 h-48 flex flex-col justify-between"
                    whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(59, 130, 246, 0.2)' }}
                    style={{
                      background: layout === 'list' ? 'none' : 'linear-gradient(to bottom right, #1a1a2e, #16213e)'
                    }}
                  >
                    <h3 className="text-xl font-bold text-white">{card.title}</h3>
                    <p className="text-white/70">{card.description}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      </LayoutGroup>
    </div>
  );
};

export default MorphingCardStack;
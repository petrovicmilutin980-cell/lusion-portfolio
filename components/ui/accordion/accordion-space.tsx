'use client';

import { useState } from 'react';
import {
  Accordion as RadixAccordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@radix-ui/react-accordion';
import { Collapsible } from '@radix-ui/react-collapsible';

const AccordionSpace = () => {
  const [openItems, setOpenItems] = useState<string[]>(['item-1']);

  const items = [
    {
      id: 'item-1',
      title: 'Development Process',
      subtitle: 'How we bring ideas to life',
      content: 'Our development process starts with deep discovery sessions to understand your vision, goals, and constraints. We then move into rapid prototyping, followed by iterative development with continuous feedback loops. Our team uses modern tools and techniques to ensure high-quality deliverables that exceed expectations.',
      icon: '🔧'
    },
    {
      id: 'item-2',
      title: 'Technology Stack',
      subtitle: 'Modern tools for exceptional results',
      content: 'We specialize in cutting-edge technologies including Next.js, React, Three.js, and WebGL for immersive web experiences. Our stack includes TypeScript for type safety, Tailwind CSS for styling, and GSAP for animations. We carefully select each technology based on project requirements to ensure optimal performance and maintainability.',
      icon: '💻'
    },
    {
      id: 'item-3',
      title: 'Design Philosophy',
      subtitle: 'Thoughtful, user-centered design',
      content: 'Our design approach is centered on creating intuitive, accessible experiences that delight users. We focus on clarity, consistency, and emotional connection. Every detail is considered, from typography and color to motion and interaction. We believe in designing for the human experience, not just the interface.',
      icon: '🎨'
    },
    {
      id: 'item-4',
      title: 'Client Collaboration',
      subtitle: 'Working together for success',
      content: 'We believe in partnership, not just service. Our clients are integrated into every stage of the project, from initial concept to final delivery. We provide transparent communication, regular updates, and accessible feedback channels. This collaborative approach ensures that the final product truly reflects your vision and goals.',
      icon: '🤝'
    }
  ];

  const nestedItems = [
    {
      id: 'nested-1',
      title: 'Discovery Phase',
      content: 'We begin with comprehensive discovery sessions to understand your business, target audience, and project goals. This includes stakeholder interviews, user research, competitive analysis, and technical evaluation.'
    },
    {
      id: 'nested-2',
      title: 'Planning Phase',
      content: 'Based on the discovery findings, we create detailed project plans including wireframes, sitemaps, user flows, and technical specifications. We establish clear milestones and success metrics.'
    },
    {
      id: 'nested-3',
      title: 'Execution Phase',
      content: 'Our development team implements the project using agile methodologies with regular sprints and feedback cycles. We maintain transparent communication throughout and provide regular progress updates.'
    }
  ];

  return (
    <div className="p-8">
      <h2 className="text-4xl font-light text-white mb-12 text-center">Our Approach</h2>

      <RadixAccordion
        type="multiple"
        value={openItems}
        onValueChange={setOpenItems}
        className="max-w-4xl mx-auto"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="mb-4 border-b border-white/10 last:border-0"
          >
            <AccordionTrigger className="flex items-center justify-between p-6 group focus:outline-none">
              <div className="flex items-center space-x-4">
                <span className="text-2xl">{item.icon}</span>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-cyan-400 text-sm">{item.subtitle}</p>
                </div>
              </div>

              <div className="group-data-[state=open]:rotate-180 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </AccordionTrigger>

            <AccordionContent className="px-6 pb-6 pt-0 overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <p className="text-white/70 mb-6">{item.content}</p>

              {/* Nested Collapsible Section */}
              <Collapsible open>
                <div className="border-t border-white/10 mt-6 pt-6">
                  <div className="flex items-center justify-between cursor-pointer group">
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">➤</span>
                      <h4 className="text-lg font-medium text-white">Project Phases</h4>
                    </div>
                    <div className="group-data-[state=open]:rotate-180 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  <div className="mt-4 space-y-4">
                    {nestedItems.map((nestedItem) => (
                      <div key={nestedItem.id} className="bg-black/20 rounded-lg p-4">
                        <h5 className="text-white font-medium mb-2">{nestedItem.title}</h5>
                        <p className="text-white/70 text-sm">{nestedItem.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Collapsible>
            </AccordionContent>
          </AccordionItem>
        ))}
      </RadixAccordion>
    </div>
  );
};

export default AccordionSpace;
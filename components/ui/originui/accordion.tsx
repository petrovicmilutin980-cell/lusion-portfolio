'use client';

import { useState } from 'react';
import {
  Accordion as RadixAccordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@radix-ui/react-accordion';
import { Collapsible } from '@radix-ui/react-collapsible';

const Accordion = ({ items }) => {
  const [openItems, setOpenItems] = useState<string[]>(['item-1']);

  return (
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

            {item.nestedItems && (
              <Collapsible open>
                <div className="border-t border-white/10 mt-6 pt-6">
                  {item.nestedItems.map((nestedItem) => (
                    <div key={nestedItem.id} className="bg-black/20 rounded-lg p-4 mt-4">
                      <h5 className="text-white font-medium mb-2">{nestedItem.title}</h5>
                      <p className="text-white/70 text-sm">{nestedItem.content}</p>
                    </div>
                  ))}
                </div>
              </Collapsible>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </RadixAccordion>
  );
};

export default Accordion;
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface AccordionEntry {
  id?: string | number;
  category?: string;
  question: string;
  answer: string;
}

export const FaqAccordion: React.FC<{
  items: AccordionEntry[];
  dark?: boolean;
}> = ({ items, dark = false }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div
      className={`divide-y border-t border-b ${
        dark ? 'divide-white/12 border-white/12' : 'divide-[#032249]/12 border-[#032249]/12'
      }`}
    >
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <motion.div
            key={item.id ?? idx}
            initial={{ opacity: 0.96, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
            className="group"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left transition-colors"
            >
              <div className="space-y-1.5 pr-2 sm:pr-4">
                {item.category && (
                  <span
                    className={`inline-block font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                      dark ? 'text-[#F29619]' : 'text-[#0679CE]'
                    }`}
                  >
                    {item.category}
                  </span>
                )}
                <h3
                  className={`font-display text-[16.5px] sm:text-lg md:text-[20px] font-semibold leading-snug tracking-tight ${
                    dark
                      ? 'text-white group-hover:text-[#5EB4F5]'
                      : 'text-[#032249] group-hover:text-[#0679CE]'
                  } transition-colors`}
                >
                  {item.question}
                </h3>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={`mt-1 shrink-0 w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                  isOpen
                    ? 'border-[#F29619] bg-[#F29619] text-white'
                    : dark
                    ? 'border-white/20 text-white/75 group-hover:border-[#F29619] group-hover:text-[#F29619]'
                    : 'border-[#032249]/20 text-[#032249] group-hover:border-[#0679CE] group-hover:text-[#0679CE]'
                }`}
              >
                <Plus className="w-4 h-4" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={`pb-6 max-w-3xl text-[15px] leading-relaxed ${
                      dark ? 'text-white/75' : 'text-[#334B6B]'
                    }`}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};

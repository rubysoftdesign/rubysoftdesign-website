import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TextReveal } from '../../components/shared/TextReveal';
import { FAQS } from '../../constants/faq';

export const FaqSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative z-10 w-full py-24 sm:py-32 px-5 sm:px-12 lg:px-20 border-t border-[#242124]/10"
    >
      <div className="max-w-[820px] mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124] mb-4">
            <TextReveal text="Common questions." />
          </h2>
          <motion.p
            initial={{ opacity: 0, filter: 'blur(6px)', y: 10 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#5D575D] leading-relaxed"
          >
            Everything you need to know about our pricing, process, and delivery.
          </motion.p>
        </div>

        <div className="divide-y divide-[#242124]/12 border-y border-[#242124]/12">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <span className="text-lg sm:text-xl font-medium tracking-heading text-[#242124] group-hover:text-[#DB0F27] transition-colors">
                    {faq.q}
                  </span>
                  <span className="font-mono text-lg text-[#DB0F27] shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm sm:text-base text-[#5D575D] leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TextReveal } from '../../components/shared/TextReveal';
import { LedHardwareBoard } from '../../components/shared/LedHardwareBoard';

export const WhyChooseMeSection: React.FC<{ onOpenInquiry?: () => void }> = ({
  onOpenInquiry,
}) => {
  const [approved, setApproved] = useState(true);

  return (
    <>
      {/* 1. Interactive 3-Card Bento Grid (Why Choose Me) */}
      <section
        id="why-rubysoft"
        className="relative z-10 w-full py-24 sm:py-32 px-5 sm:px-12 lg:px-20 border-t border-[#242124]/10"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="max-w-[720px] mx-auto text-center mb-14">
            <div className="flex justify-center mb-4">
              <LedHardwareBoard pattern="heading-trust" size="sm" frameless />
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124] mb-4">
              <TextReveal text="Why choose" highlightText="RubySoft" />
            </h2>
            <p className="text-base sm:text-lg text-[#5D575D] leading-relaxed">
              <TextReveal
                text="Direct developer access, fast turnaround, and zero upfront risk."
                delay={0.65}
                charDelay={0.012}
              />
            </p>
          </div>

          {/* 4-Card Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Direct Founder Access */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#242124]/12 p-7 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] flex flex-col justify-between gap-6 group hover:border-[#DB0F27]/40 transition-colors duration-300">
              <div className="rounded-2xl bg-[#FAF8F9] border border-[#242124]/10 p-5 space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D]">
                  <span>DIRECT CHANNEL // 1-ON-1</span>
                  <span className="text-[#16A34A] font-semibold">● ONLINE</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-[#242124]/12 font-mono text-[11px] font-semibold text-[#242124]">
                    You
                  </span>
                  <motion.span
                    animate={{ x: [0, 4, 0, -4, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="font-mono text-xs text-[#DB0F27] font-bold"
                  >
                    ↔
                  </motion.span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#242124] font-mono text-[11px] font-semibold text-white">
                    Developer
                  </span>
                </div>
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="rounded-xl bg-white border border-[#242124]/10 px-3.5 py-2 font-mono text-xs text-[#242124]"
                >
                  &ldquo;Updated the hero &amp; deployed live preview link.&rdquo;
                </motion.div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-heading text-[#242124] mb-1.5">
                  Direct Founder Access (No Middlemen)
                </h3>
                <p className="text-sm sm:text-base text-[#5D575D]">
                  Talk directly with the developer building your product. Zero account managers, zero telephone game.
                </p>
              </div>
            </div>

            {/* Card 2: Fast 7-Day Turnaround */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#242124]/12 p-7 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] flex flex-col justify-between gap-6 group hover:border-[#DB0F27]/40 transition-colors duration-300">
              <div className="rounded-2xl bg-[#FAF8F9] border border-[#242124]/10 p-5 space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D]">
                  <span>DAY 1</span>
                  <span className="text-[#DB0F27] font-semibold">LIVE LAUNCH</span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#242124]/10 overflow-hidden">
                  <motion.div
                    animate={{ width: ['12%', '100%', '100%'] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full rounded-full bg-[#DB0F27]"
                  />
                </div>
                <div className="font-mono text-[11px] text-[#242124] text-right">
                  7 Days Avg. Delivery
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-heading text-[#242124] mb-1.5">
                  Fast 7-Day Turnaround
                </h3>
                <p className="text-sm sm:text-base text-[#5D575D]">
                  Go from idea to a live, working website or web app in days—not months.
                </p>
              </div>
            </div>

            {/* Card 3: Pay Only After Satisfaction */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#242124]/12 p-7 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] flex flex-col justify-between gap-6 group hover:border-[#DB0F27]/40 transition-colors duration-300">
              <div className="rounded-2xl bg-[#FAF8F9] border border-[#242124]/10 p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] text-[#5D575D] mb-1">
                    CLIENT SIGN-OFF
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#242124]">
                    {approved ? 'Preview Approved ✓' : 'Reviewing Preview...'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setApproved((a) => !a)}
                  aria-label="Toggle Preview Approved"
                  className={`relative w-14 h-8 rounded-full p-1 transition-colors duration-300 ${
                    approved ? 'bg-[#16A34A]' : 'bg-[#242124]/25'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`block w-6 h-6 rounded-full bg-white shadow-sm ${
                      approved ? 'ml-auto' : 'mr-auto'
                    }`}
                  />
                </button>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-heading text-[#242124] mb-1.5">
                  Pay Only After Satisfaction
                </h3>
                <p className="text-sm sm:text-base text-[#5D575D]">
                  Test your live preview first. You only pay once you&rsquo;re 100% happy with the final result.
                </p>
              </div>
            </div>

            {/* Card 4: Clean, Production Code Quality */}
            <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#242124]/12 p-7 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] flex flex-col justify-between gap-6 group hover:border-[#DB0F27]/40 transition-colors duration-300">
              <div className="rounded-2xl bg-[#FAF8F9] border border-[#242124]/10 p-5 space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D]">
                  <span>CODE QUALITY CHECK</span>
                  <motion.span
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="text-[#16A34A] font-semibold"
                  >
                    ✓ 99+ LIGHTHOUSE
                  </motion.span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-white border border-[#242124]/12 text-[#242124]">
                    TypeScript
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-[#242124]/12 text-[#242124]">
                    Clean Architecture
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#DB0F27]/10 text-[#DB0F27] font-semibold">
                    Zero Bloat
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-heading text-[#242124] mb-1.5">
                  Clean, Production Code Quality
                </h3>
                <p className="text-sm sm:text-base text-[#5D575D]">
                  Fast, maintainable, and scalable code—never slow, bloated templates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

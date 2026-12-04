import React from 'react';
import { motion } from 'framer-motion';
import { TextReveal } from '../../components/shared/TextReveal';
import { LedHardwareBoard } from '../../components/shared/LedHardwareBoard';

const PROCESS_STEPS = [
  {
    step: '01',
    tag: 'DISCUSSION',
    title: 'Discuss',
    short: 'Tell us your idea.',
  },
  {
    step: '02',
    tag: 'ANALYSIS',
    title: 'Analyse',
    short: 'We study your requirements.',
  },
  {
    step: '03',
    tag: 'BUDGET CHECK',
    title: 'Check',
    short: 'Can we build it under ₹10,000?',
  },
  {
    step: '04',
    tag: 'DEVELOPMENT',
    title: 'Build',
    short: 'If feasible, we start development.',
  },
  {
    step: '05',
    tag: 'DELIVERY',
    title: 'Deliver',
    short: 'Review, approve and launch.',
  },
];

export const HowItWorksSection: React.FC<{ onOpenInquiry?: () => void }> = ({
  onOpenInquiry,
}) => {
  return (
    <section
      id="how-it-works"
      className="relative z-10 w-full py-24 sm:py-32 px-5 sm:px-12 lg:px-20 border-t border-[#242124]/10"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Section Header */}
        <div className="max-w-[740px] mx-auto text-center mb-14">
          <div className="flex justify-center mb-4">
            <LedHardwareBoard pattern="heading-process" size="sm" frameless />
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124] mb-4">
            <TextReveal text="From Your Idea to" highlightText="Reality." />
          </h2>
          <p className="text-base sm:text-lg text-[#5D575D] leading-relaxed">
            <TextReveal
              text="A simple, transparent process from your idea to launch."
              delay={0.85}
              charDelay={0.012}
            />
          </p>
        </div>

        {/* 5-Step Process Cards with Animated Micro-Infographics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-12">
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="group rounded-3xl bg-white/90 backdrop-blur-md border border-[#242124]/12 p-5 sm:p-6 shadow-[0_16px_40px_rgba(36,33,36,0.04)] hover:border-[#DB0F27]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm font-bold text-[#DB0F27]">
                  {item.step}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#FAF8F9] border border-[#242124]/10 text-[#5D575D] group-hover:text-[#DB0F27] group-hover:border-[#DB0F27]/30 transition-colors">
                  {item.tag}
                </span>
              </div>

              {/* Mini Animated Infographic per Step */}
              <div className="rounded-xl bg-[#FAF8F9] border border-[#242124]/10 p-3 mb-4 h-16 flex items-center justify-center overflow-hidden">
                {idx === 0 && (
                  <div className="flex items-center gap-1.5">
                    {[12, 22, 16, 26, 14].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{ height: [8, h, 8] }}
                        transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.15 }}
                        className="w-1.5 rounded-full bg-[#DB0F27]"
                      />
                    ))}
                  </div>
                )}
                {idx === 1 && (
                  <div className="relative w-full space-y-1.5">
                    <div className="h-1.5 w-full rounded-full bg-[#242124]/15" />
                    <div className="h-1.5 w-3/4 rounded-full bg-[#242124]/15" />
                    <motion.div
                      animate={{ x: ['-20%', '110%'] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-y-0 w-4 bg-gradient-to-r from-transparent via-[#DB0F27]/40 to-transparent"
                    />
                  </div>
                )}
                {idx === 2 && (
                  <motion.div
                    animate={{ scale: [0.96, 1.04, 0.96] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="px-2.5 py-1 rounded-full bg-[#16A34A]/15 border border-[#16A34A]/30 font-mono text-[10px] font-semibold text-[#16A34A]"
                  >
                    ✓ &lt; ₹10,000
                  </motion.div>
                )}
                {idx === 3 && (
                  <div className="w-full space-y-1.5">
                    <div className="flex justify-between font-mono text-[9px] text-[#5D575D]">
                      <span>&lt;/&gt;</span>
                      <span className="text-[#DB0F27]">BUILDING</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#242124]/10 overflow-hidden">
                      <motion.div
                        animate={{ width: ['15%', '100%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="h-full rounded-full bg-[#DB0F27]"
                      />
                    </div>
                  </div>
                )}
                {idx === 4 && (
                  <motion.div
                    animate={{ y: [2, -2, 2] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#242124]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-ping" />
                    <span>LIVE ↗</span>
                  </motion.div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-medium tracking-heading text-[#242124] mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5D575D] leading-relaxed">
                  {item.short}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Tagline & Feasibility Callout */}
        <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#242124]/12 p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-[0_20px_50px_rgba(36,33,36,0.06)]">
          <div className="space-y-2 max-w-[680px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-[#242124]">
                First, We Check. Then, We Build.
              </span>
            </div>
            <p className="text-lg sm:text-xl font-medium tracking-heading text-[#242124]">
              &ldquo;Not Every Idea Needs a Big Budget. Let&rsquo;s Find Out What&rsquo;s Possible.&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn-halftone-cta shrink-0 rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-7 py-3.5 text-sm font-medium tracking-sub inline-flex items-center gap-2 shadow-[0_12px_28px_rgba(219,15,39,0.28)] transition-colors duration-300"
          >
            <span>Discuss Your Idea ↗</span>
          </button>
        </div>
      </div>
    </section>
  );
};

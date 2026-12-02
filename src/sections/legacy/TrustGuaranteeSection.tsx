import React from 'react';
import { motion } from 'framer-motion';

export const TrustGuaranteeSection: React.FC<{ onOpenInquiry: () => void }> = ({
  onOpenInquiry,
}) => {
  return (
    <section className="relative z-10 w-full py-24 sm:py-32 px-5 sm:px-12 lg:px-20">
      <div className="max-w-[1100px] mx-auto rounded-[32px] bg-white/90 backdrop-blur-md border border-[#242124]/12 p-8 sm:p-14 lg:p-16 shadow-[0_30px_80px_-20px_rgba(36,33,36,0.12)]">
        {/* Top Centered Eyebrow & Headline */}
        <div className="max-w-[720px] mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#DB0F27]/10 border border-[#DB0F27]/20 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#DB0F27] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27] animate-pulse" />
            <span>06 // ZERO-RISK GUARANTEE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124] mb-4">
            Pay only after you&rsquo;re{' '}
            <span className="text-[#DB0F27]">100% satisfied</span> with the project.
          </h2>

          <p className="text-base sm:text-lg text-[#5D575D] leading-relaxed">
            No upfront lock-in or blind deposits. Test your live website or web app on a real preview link, request refinements, and pay only when it&rsquo;s ready to launch.
          </p>
        </div>

        {/* Centerpiece: Animated Handshake UI Infographic Card */}
        <div className="max-w-[460px] mx-auto mb-12">
          <div className="hardware-bezel relative rounded-[20px] p-4 sm:p-5 select-none group">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="font-mono text-[11px] sm:text-xs text-[#242124] font-medium tracking-tight">
                Zero-Risk Handshake
              </span>
              <span className="font-mono text-[10px] text-[#16A34A] font-semibold">
                ● ESCROW-FREE
              </span>
            </div>

            <div className="relative rounded-xl bg-[#FAF8F9] border border-[#242124]/10 p-6 overflow-hidden shadow-inner flex flex-col justify-between gap-5 min-h-[210px]">
              {/* Animated 3-Step Approval Flow Infographic */}
              <div className="relative flex items-center justify-between w-full pt-3">
                {/* Connecting Track */}
                <div className="absolute top-[26px] left-8 right-8 h-[2px] bg-[#242124]/10 overflow-hidden">
                  <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#DB0F27] to-transparent"
                  />
                </div>

                {[
                  { num: '01', label: 'Build Live', icon: '⚡' },
                  { num: '02', label: 'You Approve', icon: '✓' },
                  { num: '03', label: 'Pay After', icon: '₹' },
                ].map((step, i) => (
                  <motion.div
                    key={step.num}
                    animate={{
                      y: [0, -4, 0],
                      borderColor: ['rgba(36,33,36,0.12)', '#DB0F27', 'rgba(36,33,36,0.12)'],
                    }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: i * 0.65,
                    }}
                    className="relative z-10 flex flex-col items-center gap-2"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white border border-[#242124]/12 shadow-sm flex items-center justify-center font-mono text-sm font-bold text-[#DB0F27]">
                      {step.icon}
                    </div>
                    <span className="font-mono text-[10px] font-medium text-[#242124]">
                      {step.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Animated Sign-off Bar */}
              <motion.div
                animate={{ opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full rounded-lg bg-white border border-[#242124]/10 px-3.5 py-2.5 flex items-center justify-between font-mono text-[11px]"
              >
                <span className="text-[#5D575D]">100% Risk-Free Sign-off</span>
                <span className="text-[#16A34A] font-semibold">✓ Pay ₹0 Upfront</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 3 Horizontal Editorial Trust Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {[
            {
              step: '01',
              title: 'Live Preview First',
              desc: 'Click through your working site or app before paying a single rupee.',
            },
            {
              step: '02',
              title: 'Unlimited Refinements',
              desc: 'We iterate on design, speed, and flows until you sign off.',
            },
            {
              step: '03',
              title: '100% IP Ownership',
              desc: 'Full source code, deployment, and assets handed over cleanly.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#FAF8F9] border border-[#242124]/10 p-5 sm:p-6 text-left hover:border-[#DB0F27]/40 transition-colors duration-300"
            >
              <span className="font-mono text-xs text-[#DB0F27] font-semibold block mb-2">
                {item.step} //
              </span>
              <h3 className="text-lg font-medium tracking-heading text-[#242124] mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-[#5D575D] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Centered CTA */}
        <div className="text-center">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn-halftone-cta group rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-8 py-4 text-sm sm:text-base font-medium tracking-sub inline-flex items-center gap-2 shadow-[0_14px_34px_rgba(219,15,39,0.28)] transition-colors duration-300"
          >
            <span>Start Your Risk-Free Project ↗</span>
          </button>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { TextReveal } from '../../shared/TextReveal';

interface FooterProps {
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInquiry }) => {
  return (
    <footer className="relative z-10 w-full pt-12 pb-12 px-5 sm:px-12 lg:px-20">
      <div className="max-w-[1100px] mx-auto">
        {/* Bold Closing CTA Card */}
        <div className="rounded-[32px] bg-white/90 backdrop-blur-md border border-[#242124]/12 p-8 sm:p-14 text-center shadow-[0_30px_80px_-20px_rgba(36,33,36,0.12)] mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/25 px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3EE08A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]" />
            </span>
            <span className="font-mono text-xs font-medium text-[#16A34A]">
              Available for Projects
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-display text-[#242124] mb-4">
            <TextReveal text="Ready to launch your project?" />
          </h2>
          <motion.p
            initial={{ opacity: 0, filter: 'blur(6px)', y: 10 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#5D575D] max-w-[540px] mx-auto mb-8"
          >
            Start with zero upfront risk. Get a live preview in days and never pay more than ₹10,000.
          </motion.p>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn-halftone-cta group rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-8 py-4 text-sm sm:text-base font-medium tracking-sub inline-flex items-center gap-2 shadow-[0_14px_34px_rgba(219,15,39,0.28)] transition-colors duration-300"
          >
            <span>Start Your Project ↗</span>
          </button>
        </div>

        {/* Clean 1-Row Footer */}
        <div className="pt-6 border-t border-[#242124]/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#5D575D]">
          <div className="flex items-center gap-3">
            <div className="px-2 py-1 rounded bg-white border border-[#242124]/10 flex items-center">
              <img
                src="/rubysoft.png"
                alt="RubySoft"
                className="h-4 w-auto object-contain"
              />
            </div>
            <span>© 2026 RubySoft</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hover:text-[#DB0F27] transition-colors"
            >
              ruby.softdesign@gmail.com
            </button>
            <a href="#hero" className="hover:text-[#242124] transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

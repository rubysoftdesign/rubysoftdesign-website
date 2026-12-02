import React from 'react';
import { motion } from 'framer-motion';
import { LedHardwareBoard } from '../../components/shared/LedHardwareBoard';
import { TextReveal } from '../../components/shared/TextReveal';

export const PriceCapSection: React.FC<{ onOpenInquiry: () => void }> = ({
  onOpenInquiry,
}) => {
  return (
    <section
      id="price-cap"
      className="relative z-10 w-full py-24 sm:py-36 px-5 sm:px-12 lg:px-20 text-center"
    >
      <div className="max-w-[920px] mx-auto flex flex-col items-center">
        <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-display text-[#242124] max-w-[780px] mb-10">
          <TextReveal
            text="Your Project Will"
            highlightText="Never Cost More Than"
          />
        </h2>

        {/* Tilted LED Hardware Card (₹10,000) */}
        <div className="w-[260px] sm:w-[300px] mb-10">
          <LedHardwareBoard
            pattern="10000"
            size="sm"
            tilt="left"
          />
        </div>

        <p className="text-base sm:text-xl text-[#5D575D] leading-relaxed max-w-[580px] mb-9">
          <TextReveal
            text="Crystal-clear pricing with zero hidden fees, zero scope-creep surprises, and full delivery before you pay."
            delay={0.15}
            charDelay={0.006}
          />
        </p>

        <button
          type="button"
          onClick={onOpenInquiry}
          className="btn-halftone-cta group rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-8 py-4 text-sm sm:text-base font-medium tracking-sub inline-flex items-center gap-2 shadow-[0_14px_34px_rgba(219,15,39,0.28)] transition-colors duration-300"
        >
          <span>Lock In Your Project ↗</span>
        </button>
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LedHardwareBoard } from '../../components/shared/LedHardwareBoard';
import { ServiceInfographicCard, InfographicType } from '../../components/shared/ServiceInfographicCard';
import { InteractiveDotCanvas } from '../../components/shared/InteractiveDotCanvas';
import { TextReveal } from '../../components/shared/TextReveal';
import { DotMatrixArrow } from '../../components/shared/DotMatrixArrow';

gsap.registerPlugin(ScrollTrigger);

const HERO_WORDS = [
  { text: 'AI-Powered', highlight: false },
  { text: 'Software', highlight: false },
  { text: 'Development', highlight: true },
];

const TUNNEL_STATEMENTS: {
  title: string;
  description: string;
  type: InfographicType;
  code: string;
}[] = [
  {
    title: 'Business Websites',
    description:
      'Professional websites, landing pages, portfolios and company websites.',
    type: 'website',
    code: 'RBY-WEB // 01',
  },
  {
    title: 'Web Applications',
    description:
      'Interactive platforms, portals, booking systems and custom web apps.',
    type: 'webapp',
    code: 'RBY-APP // 02',
  },
  {
    title: 'Online Stores',
    description:
      'Online stores, product catalogs, shopping carts and order management.',
    type: 'ecommerce',
    code: 'RBY-COM // 03',
  },
  {
    title: 'CRM & Management Systems',
    description:
      'Customer management, employee management, inventory and business dashboards.',
    type: 'crm',
    code: 'RBY-CRM // 04',
  },
];

export const HeroSection: React.FC<{ onOpenInquiry?: () => void }> = ({
  onOpenInquiry,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const statementsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.hero-tunnel-statement');
      items.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0.12,
            y: 52,
            scale: 0.96,
            filter: 'blur(4px)',
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              end: 'top 48%',
              scrub: 0.65,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full dot-matrix-light text-[#242124] overflow-hidden"
    >
      {/* Interactive Cursor-Reactive Dot Matrix Canvas Backdrop */}
      <InteractiveDotCanvas mode="light" className="opacity-85" />

      {/* Main Hero Stage (Fits cleanly in 100vh above the fold) */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-12 lg:px-20 flex flex-col items-center text-center">
        <div className="min-h-[calc(100vh-96px)] w-full flex flex-col items-center justify-center pt-2 pb-12">
        {/* Centered LED Pour-In Ruby R + Gem Matrix Mark */}
        <div className="mb-4 sm:mb-5 scale-90 sm:scale-95">
          <LedHardwareBoard pattern="ruby-r" size="hero" />
        </div>

        {/* Letter-by-Letter Blur Reveal H1 Typography */}
        <h1 className="max-w-[960px] text-[42px] sm:text-[58px] lg:text-[72px] font-medium leading-[1.04] tracking-display text-[#242124] flex flex-col items-center justify-center">
          <TextReveal
            text="AI Powered"
            delay={0.35}
          />
          <TextReveal
            text=""
            highlightText="Software Development"
            delay={0.55}
          />
        </h1>

        {/* Subheadline */}
        <p className="mt-3 max-w-[640px] text-sm sm:text-lg text-[#5D575D] leading-relaxed">
          <TextReveal
            text="From stunning websites to powerful web applications, we build digital solutions that help your business move forward."
            delay={0.95}
            charDelay={0.005}
          />
        </p>

        {/* Capability Pills & Actions */}
        <div className="mt-6 w-full max-w-[780px] flex flex-col items-center justify-center">
          {/* Service Capability Pills + Hero Action Button */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {['Websites', 'Web Apps'].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/90 border border-[#242124]/12 px-4 py-1.5 font-mono text-xs text-[#242124] shadow-2xs"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn-halftone-cta group rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-7 py-3.5 text-sm sm:text-base font-medium tracking-sub flex items-center gap-2 shadow-[0_14px_34px_rgba(219,15,39,0.28)] transition-colors duration-300"
              >
                <span>Start Your Project</span>
                <DotMatrixArrow
                  activeColor="currentColor"
                  dimColor="rgba(255,255,255,0.28)"
                />
              </button>
            </div>
          </motion.div>
        </div>
        </div>

        {/* 5 Scroll-Driven Service Offerings Paired with LED Infographic Cards */}
        <div
          id="services"
          ref={statementsRef}
          className="mt-16 sm:mt-24 w-full max-w-[1040px] flex flex-col gap-20 sm:gap-28 pb-16 text-left"
        >
          {TUNNEL_STATEMENTS.map((item, i) => {
            const isEven = i % 2 === 1;
            return (
              <div
                key={item.code}
                className="hero-tunnel-statement grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                <motion.div
                  initial={{ opacity: 0, filter: 'blur(8px)', y: -18 }}
                  whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`md:col-span-7 flex flex-col ${
                    isEven ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.1] tracking-heading text-[#242124] mb-3">
                    <TextReveal text={item.title} className="!justify-start" />
                  </h2>
                  <p className="text-base sm:text-xl text-[#5D575D] leading-relaxed max-w-[520px]">
                    {item.description}
                  </p>
                </motion.div>

                <div
                  className={`md:col-span-5 ${
                    isEven ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <ServiceInfographicCard
                    type={item.type}
                    title={item.title}
                    tilt={isEven ? 'left' : 'right'}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Soft Light Section Divider */}
      <div className="relative z-10 h-20 sm:h-28 w-full tunnel-dark-to-light pointer-events-none" />
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LedHardwareBoard } from './LedHardwareBoard';
import { ServiceInfographicCard, InfographicType } from './ServiceInfographicCard';
import { InteractiveDotCanvas } from './InteractiveDotCanvas';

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
    title: 'CRM & Management Systems',
    description:
      'Customer management, employee management, inventory and business dashboards.',
    type: 'crm',
    code: 'RBY-CRM // 03',
  },
  {
    title: 'Custom Software',
    description:
      'Unique software solutions built around your business requirements.',
    type: 'software',
    code: 'RBY-SYS // 04',
  },
  {
    title: 'E-commerce Websites',
    description:
      'Online stores, product catalogs, shopping carts and order management.',
    type: 'ecommerce',
    code: 'RBY-COM // 05',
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
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-12 lg:px-20 pt-6 sm:pt-8 pb-8 min-h-[calc(100vh-73px)] flex flex-col items-center justify-center text-center">
        {/* Centered LED Pour-In Ruby R + Gem Matrix Mark */}
        <div className="mb-4 sm:mb-5 scale-90 sm:scale-95">
          <LedHardwareBoard pattern="ruby-r" size="hero" />
        </div>

        {/* Masked Word-Drop H1 Typography */}
        <h1 className="max-w-[820px] text-[34px] sm:text-[46px] lg:text-[54px] font-medium leading-[1.06] tracking-display text-[#242124] flex flex-wrap justify-center gap-x-[0.26em] gap-y-0.5">
          {HERO_WORDS.map((word, idx) => (
            <React.Fragment key={word.text + idx}>
              {idx === 2 && <span className="basis-full h-0" aria-hidden="true" />}
              <span className="inline-block overflow-hidden pb-1.5 -mb-1.5">
                <span
                  className={`animate-word-drop ${
                    word.highlight ? 'text-[#DB0F27]' : 'text-[#242124]'
                  }`}
                  style={{
                    animationDelay: `${0.32 + idx * 0.055}s`,
                  }}
                >
                  {word.text}
                </span>
              </span>
            </React.Fragment>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          className="mt-3 max-w-[640px] text-sm sm:text-lg text-[#5D575D] leading-relaxed"
          style={{
            animation: 'word-drop 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.72s backwards',
          }}
        >
          From stunning websites to powerful web applications, we build digital solutions that help your business move forward.
        </p>

        {/* Left Hardware LED Pricing Board + Right Capability Pills & Actions */}
        <div
          className="mt-6 w-full max-w-[780px] flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10"
          style={{
            animation: 'word-drop 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.85s backwards',
          }}
        >
          {/* Left: Tilted ₹10,000 Hardware LED Board */}
          <div className="w-[240px] sm:w-[270px] shrink-0">
            <LedHardwareBoard
              pattern="10000"
              size="sm"
              caption="Not more than"
              tilt="left"
            />
          </div>

          {/* Right: Service Capability Pills + Hero Action Button */}
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {['Websites', 'Web Apps', 'Custom Software'].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/90 border border-[#242124]/12 px-4 py-1.5 font-mono text-xs text-[#242124] shadow-2xs"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn-halftone-cta group rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-7 py-3.5 text-sm sm:text-base font-medium tracking-sub flex items-center gap-2 shadow-[0_14px_34px_rgba(219,15,39,0.28)] transition-colors duration-300"
              >
                <span>Start Your Project ↗</span>
              </button>
            </div>
          </div>
        </div>

        {/* Animated Mouse Scroll Indicator */}
        <a
          href="#services"
          className="mt-6 inline-flex flex-col items-center gap-1.5 group cursor-pointer"
          style={{
            animation: 'word-drop 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.05s backwards',
          }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-[#242124]/25 group-hover:border-[#DB0F27] flex justify-center pt-2 transition-colors duration-300">
            <span className="w-1 h-2 rounded-full bg-[#DB0F27] animate-bounce" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#5D575D] group-hover:text-[#DB0F27] transition-colors">
            Explore more
          </span>
        </a>

        {/* 5 Scroll-Driven Service Offerings Paired with LED Infographic Cards */}
        <div
          id="services"
          ref={statementsRef}
          className="mt-28 sm:mt-36 w-full max-w-[1040px] flex flex-col gap-20 sm:gap-28 pb-16 text-left"
        >
          {TUNNEL_STATEMENTS.map((item, i) => {
            const isEven = i % 2 === 1;
            return (
              <div
                key={item.code}
                className="hero-tunnel-statement grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                <div
                  className={`md:col-span-7 flex flex-col ${
                    isEven ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.1] tracking-heading text-[#242124] mb-3">
                    {item.title}
                  </h2>
                  <p className="text-base sm:text-xl text-[#5D575D] leading-relaxed max-w-[520px]">
                    {item.description}
                  </p>
                </div>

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

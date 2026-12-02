import React from 'react';
import { LedHardwareBoard, MatrixPatternId } from '../../components/shared/LedHardwareBoard';
import { DotMatrixArrow } from '../../components/shared/DotMatrixArrow';
import { InteractiveDotCanvas } from '../../components/shared/InteractiveDotCanvas';

const PROTOCOL_PILLARS: {
  letter: string;
  pattern: MatrixPatternId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
}[] = [
  {
    letter: 'R',
    pattern: 'letter-r',
    code: 'RBY-01 // RADICAL PROTOTYPING',
    title: 'Replace debates with executable code.',
    subtitle: 'If you can’t click it by Friday, the process is broken.',
    description:
      'We eliminate multi-month specification documents. Within 7 days, your stakeholders are interacting with a live, deployed application backed by real LLM pipelines and domain data.',
  },
  {
    letter: 'B',
    pattern: 'letter-b',
    code: 'RBY-02 // BREAK THE BOTTLENECK',
    title: 'Collapse design and engineering into one loop.',
    subtitle: 'No Figma-to-Jira translation tax.',
    description:
      'Our principal product designers write production React, shaders, and motion choreography directly alongside systems architects. What you approve is already shippable.',
  },
  {
    letter: 'Y',
    pattern: 'letter-y',
    code: 'RBY-03 // YIELD VELOCITY',
    title: 'Architect for compounding enterprise leverage.',
    subtitle: 'Full IP ownership. Zero vendor lock-in.',
    description:
      'Every sprint ships with automated evaluation harnesses, telemetry dashboards, and clean modular TypeScript/Python repositories your internal engineers love maintaining.',
  },
];

export const StrategyAndFooterSection: React.FC<{ onOpenInquiry: () => void }> = ({
  onOpenInquiry,
}) => {
  return (
    <>
      {/* 1. Strategy & Founders ("Code name RBY" — Light Editorial Theme with R, B, Y LED Boards) */}
      <section
        id="protocol"
        className="relative w-full dot-matrix-dark text-[#242124] border-t border-[#242124]/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-12 lg:px-20 py-20 sm:py-32">
          <div className="max-w-[780px] mb-20">
            <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] block mb-3">
              06 // OPERATING DOCTRINE
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-heading text-[#242124]">
              Kill the 6-month discovery deck.{' '}
              <span className="text-[#5D575D]">Code name RBY.</span>
            </h2>
          </div>

          {/* 3 Stacked Editorial Rows paired with Tilted R, B, Y Hardware LED Boards */}
          <div className="flex flex-col gap-20 sm:gap-28">
            {PROTOCOL_PILLARS.map((pillar, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={pillar.code}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-t border-[#242124]/10 pt-12"
                >
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <LedHardwareBoard
                      pattern={pillar.pattern}
                      modelCode={pillar.code}
                      caption={`Protocol // ${pillar.letter}`}
                      tilt={isEven ? 'right' : 'left'}
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#DB0F27] block mb-3">
                      {pillar.code}
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-medium leading-[1.12] tracking-heading text-[#242124] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-lg sm:text-xl font-medium text-[#5D575D] mb-4">
                      {pillar.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[#5D575D] leading-relaxed max-w-[560px]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Founders Block with Hairline Left Border */}
          <div className="mt-28 pt-12 border-t border-[#242124]/10">
            <div className="border-l-2 border-[#DB0F27] pl-6 sm:pl-8 max-w-[780px]">
              <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] block mb-2">
                PRINCIPAL LEADERSHIP
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-heading text-[#242124] mb-3">
                Architects who ship code every day — not agency middlemen.
              </h3>
              <p className="text-sm sm:text-base text-[#5D575D] leading-relaxed mb-6">
                Every RubySoft engagement is led hands-on by principal systems architects and design engineers who have scaled category-defining software products from seed to IPO.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                {/* Overlapping Circular Portraits */}
                <div className="flex items-center -space-x-3">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-[#242124]/15 flex items-center justify-center font-mono text-xs font-semibold text-[#242124] shadow-sm">
                    AK
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#DB0F27] border-2 border-white flex items-center justify-center font-mono text-xs font-semibold text-white shadow-sm">
                    SR
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#F4F1F3] border-2 border-[#242124]/15 flex items-center justify-center font-mono text-xs font-semibold text-[#DB0F27] shadow-sm">
                    ML
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-[#242124]">
                    Arjun Kapoor · Sofia Richter · Marcus Lindqvist
                  </div>
                  <div className="font-mono text-xs text-[#5D575D]">
                    Managing Partners &amp; Principal Systems Architects
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Side-by-Side 52 vs 52 LED Hardware Comparison Counter (Light Theme) */}
      <section className="relative w-full dot-matrix-light text-[#242124] py-24 sm:py-36 px-5 sm:px-12 lg:px-20 border-t border-[#242124]/10">
        <div className="max-w-[1100px] mx-auto text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] block mb-3">
            07 // THE VELOCITY DELTA
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-medium leading-[1.08] tracking-heading text-[#242124] max-w-[780px] mx-auto mb-16">
            Your next big initiative doesn&rsquo;t need another planning phase.{' '}
            <span className="text-[#5D575D]">It needs execution.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left: Muted Grey 52 LED Board */}
            <div className="flex flex-col items-center">
              <div className="w-full max-w-[440px]">
                <LedHardwareBoard
                  pattern="52-muted"
                  modelCode="LEGACY-PROC // 52D"
                  caption="52 Days in steering committees"
                  tilt="left"
                  muted
                />
              </div>
              <p className="mt-6 text-lg font-medium text-[#5D575D]">
                Days in another planning phase
              </p>
              <span className="font-mono text-xs text-[#5D575D]/70 mt-1">
                0 lines of production code · 140 slide decks
              </span>
            </div>

            {/* Right: Glowing Ruby Red 52 LED Board */}
            <div className="flex flex-col items-center">
              <div className="w-full max-w-[440px]">
                <LedHardwareBoard
                  pattern="52-ruby"
                  modelCode="RBY-SPRINT // 52D"
                  caption="52 Days to live enterprise product"
                  tilt="right"
                />
              </div>
              <p className="mt-6 text-lg font-medium text-[#242124]">
                Days to a live product in customers&rsquo; hands
              </p>
              <span className="font-mono text-xs text-[#DB0F27] font-semibold mt-1">
                ● PRODUCTION DEPLOYED · FULL TELEMETRY
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pre-Footer & Light Editorial Footer */}
      <footer className="relative w-full dot-matrix-dark text-[#242124] overflow-hidden pb-28 border-t border-[#242124]/10">
        <InteractiveDotCanvas mode="light" className="opacity-70" />

        {/* Pre-Footer Bold Centered Statements */}
        <div className="relative z-10 max-w-[960px] mx-auto px-5 sm:px-12 py-20 sm:py-28 text-center flex flex-col items-center gap-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27]">
            08 // INITIATE SPRINT
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[58px] font-medium leading-[1.06] tracking-display">
            <span className="block text-[#242124]">
              Bring us the hardest problem.
            </span>
            <span className="block text-[#5D575D] mt-2">
              We bring the principal engineering squad.
            </span>
            <span className="block text-[#DB0F27] mt-2">
              Your working prototype is 7 days away.
            </span>
          </h2>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn-halftone-cta group mt-4 rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-8 py-4 text-base font-medium tracking-sub flex items-center gap-3 shadow-[0_20px_50px_rgba(219,15,39,0.28)] transition-colors duration-300"
          >
            <span>Start Your 7-Day Prototype Sprint</span>
            <DotMatrixArrow size={18} activeColor="currentColor" />
          </button>
        </div>

        {/* Featured Resource Card + 4-Column Sitemap Directory */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-12 lg:px-20 pt-12">
          {/* Featured SDK / Playbook Card */}
          <div className="rounded-3xl bg-white border border-[#242124]/12 p-6 sm:p-10 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_20px_50px_rgba(36,33,36,0.06)]">
            <div className="lg:col-span-4">
              <LedHardwareBoard
                pattern="terminal-sdk"
                modelCode="RBY-SDK // v4.2"
                caption="AI-Native Playbook"
                tilt="none"
              />
            </div>
            <div className="lg:col-span-8 flex flex-col justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] mb-2">
                FEATURED ARCHITECTURE BLUEPRINT
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-heading text-[#242124] mb-3">
                The RubySoft AI-Native Engineering Playbook (2026 Edition)
              </h3>
              <p className="text-sm sm:text-base text-[#5D575D] leading-relaxed mb-6 max-w-[620px]">
                How our principal squads combine deterministic state machines, sub-50ms edge inference, and automated eval harnesses to ship enterprise software 4× faster.
              </p>
              <div>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#242124] hover:text-[#DB0F27] transition-colors"
                >
                  <span className="editorial-underline">
                    Request Engineering Playbook &amp; Architecture Review
                  </span>
                  <DotMatrixArrow activeColor="#DB0F27" />
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Sitemap Directory */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 pb-16 border-b border-[#242124]/10 text-sm">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#242124]/50 mb-4">
                All Services
              </div>
              <ul className="space-y-2.5 text-[#5D575D]">
                <li>
                  <a href="#services" className="hover:text-[#242124] transition-colors">
                    AI-Native Product Engineering
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#242124] transition-colors">
                    7-Day Working Prototype Sprint
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#242124] transition-colors">
                    Zero-to-One Platform Build
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#242124] transition-colors">
                    Embedded Principal Squads
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#242124]/50 mb-4">
                Capabilities
              </div>
              <ul className="space-y-2.5 text-[#5D575D]">
                <li>
                  <a href="#sprint-timeline" className="hover:text-[#242124] transition-colors">
                    Multi-Agent LLM Orchestration
                  </a>
                </li>
                <li>
                  <a href="#sprint-timeline" className="hover:text-[#242124] transition-colors">
                    Distributed Cloud Architecture
                  </a>
                </li>
                <li>
                  <a href="#sprint-timeline" className="hover:text-[#242124] transition-colors">
                    Design Systems &amp; Motion UI
                  </a>
                </li>
                <li>
                  <a href="#sprint-timeline" className="hover:text-[#242124] transition-colors">
                    Real-Time Telemetry &amp; Evals
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#242124]/50 mb-4">
                Case Studies
              </div>
              <ul className="space-y-2.5 text-[#5D575D]">
                <li>
                  <a href="#case-studies" className="hover:text-[#242124] transition-colors">
                    Vanguard AI — Autonomous Treasury
                  </a>
                </li>
                <li>
                  <a href="#case-studies" className="hover:text-[#242124] transition-colors">
                    Aether Health — Clinical Co-Pilot
                  </a>
                </li>
                <li>
                  <a href="#case-studies" className="hover:text-[#242124] transition-colors">
                    Novus Legal — M&amp;A Matrix
                  </a>
                </li>
                <li>
                  <a href="#case-studies" className="hover:text-[#242124] transition-colors">
                    OmniGrid — Neural Grid Dispatch
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#242124]/50 mb-4">
                Studio
              </div>
              <ul className="space-y-2.5 text-[#5D575D]">
                <li>
                  <a href="#protocol" className="hover:text-[#242124] transition-colors">
                    Code Name RBY Protocol
                  </a>
                </li>
                <li>
                  <a href="#protocol" className="hover:text-[#242124] transition-colors">
                    Principal Architects
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="hover:text-[#DB0F27] transition-colors text-left"
                  >
                    Book Discovery Call →
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar with RubySoft Logo & Legal Links */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5D575D] font-mono">
            <div className="flex items-center gap-3">
              <div className="px-2 py-1 rounded bg-white border border-[#242124]/10 flex items-center">
                <img
                  src="/rubysoft.png"
                  alt="RubySoft"
                  className="h-4 w-auto object-contain"
                />
              </div>
              <span>© 2026 RubySoft Studio · Berlin · San Francisco · Bengaluru</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#hero" className="hover:text-[#242124] transition-colors">
                Imprint
              </a>
              <a href="#hero" className="hover:text-[#242124] transition-colors">
                Privacy Policy
              </a>
              <a href="#hero" className="hover:text-[#242124] transition-colors">
                Security &amp; SOC2
              </a>
              <a href="#hero" className="hover:text-[#DB0F27] transition-colors">
                GitHub / X
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

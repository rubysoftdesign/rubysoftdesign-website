import React from 'react';
import { DotMatrixArrow } from '../../components/shared/DotMatrixArrow';

export const CaseStudiesBentoSection: React.FC<{ onOpenInquiry: () => void }> = ({
  onOpenInquiry,
}) => {
  return (
    <section
      id="case-studies"
      className="relative w-full dot-matrix-light text-[#242124] py-24 sm:py-36 px-5 sm:px-12 lg:px-20"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Section Editorial Headline */}
        <div className="max-w-[820px] mb-16 sm:mb-20">
          <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] block mb-3">
            05 // SELECTED CASE STUDIES
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-medium leading-[1.08] tracking-heading text-[#242124]">
            The difference between 90 days and 18 months?{' '}
            <span className="text-[#5D575D]">The engineering partner.</span>
          </h2>
        </div>

        {/* 2-Column Staggered Bento Grid with Interactive Mini-UI Artifacts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* CASE 1: Vanguard AI — Growth Curve + Floating Tooltip Lift */}
            <article
              onClick={onOpenInquiry}
              className="group cursor-pointer rounded-3xl bg-white border border-[#242124]/10 hover:border-[#DB0F27]/40 p-6 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] hover:shadow-[0_30px_70px_rgba(219,15,39,0.1)] transition-all duration-500"
            >
              {/* Interactive Mini-UI Artifact: Ruby Growth Curve & Lifting Tooltip */}
              <div className="relative rounded-2xl bg-[#F7F5F6] border border-[#242124]/[0.08] p-6 mb-7 overflow-hidden h-64 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#5D575D]">
                    AUTONOMOUS TREASURY ENGINE
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#DB0F27] bg-[#DB0F27]/10 px-2.5 py-0.5 rounded-full">
                    +310% LIQUIDITY VELOCITY
                  </span>
                </div>

                {/* Floating Light Tooltip that lifts -8px on Card Hover */}
                <div className="relative z-10 self-end mr-4 mt-2 rounded-xl bg-white border border-[#242124]/15 text-[#242124] px-4 py-2.5 shadow-lg transition-transform duration-500 ease-bonanza-out group-hover:-translate-y-2.5 group-hover:scale-[1.03]">
                  <div className="font-mono text-[10px] text-[#5D575D]">
                    IN 90 DAYS
                  </div>
                  <div className="text-sm font-medium text-[#242124] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#DB0F27]" />
                    <span>4 AI products live in production</span>
                  </div>
                </div>

                {/* SVG Growth Curve + Scaling Pin */}
                <svg
                  viewBox="0 0 400 100"
                  className="w-full h-24 overflow-visible"
                >
                  <defs>
                    <linearGradient id="rubyCurveGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#DB0F27" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#DB0F27" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 88 Q 90 82, 160 60 T 300 28 T 390 10 L 390 100 L 0 100 Z"
                    fill="url(#rubyCurveGrad)"
                  />
                  <path
                    d="M 0 88 Q 90 82, 160 60 T 300 28 T 390 10"
                    fill="none"
                    stroke="#DB0F27"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="300"
                    cy="28"
                    r="6"
                    className="fill-[#DB0F27] stroke-white stroke-2 origin-center transition-transform duration-500 group-hover:scale-150"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#5D575D] mb-2">
                <span>VANGUARD AI · FINTECH</span>
                <span>BERLIN / ZÜRICH</span>
              </div>
              <h3 className="text-2xl sm:text-[28px] font-medium leading-[1.18] tracking-heading text-[#242124] mb-3">
                <span className="editorial-underline">
                  Replacing manual institutional underwriting with real-time neural risk scoring.
                </span>
              </h3>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#DB0F27] font-medium">
                <span>Read case study</span>
                <DotMatrixArrow activeColor="#DB0F27" />
              </div>
            </article>

            {/* INLINE EDITORIAL QUOTE BLOCK 1 */}
            <blockquote className="border-l-2 border-[#DB0F27] pl-6 py-2 my-2">
              <p className="text-xl sm:text-2xl font-normal italic font-serif text-[#242124] leading-relaxed mb-3">
                &ldquo;RubySoft shipped a working multi-agent underwriting engine in 7 days that our internal team spent 11 months scoping on paper.&rdquo;
              </p>
              <footer className="font-mono text-xs text-[#5D575D]">
                MARCUS VANCE · CTO &amp; CO-FOUNDER, VANGUARD AI
              </footer>
            </blockquote>

            {/* CASE 2: Novus Legal — Expanding Pipeline Cells on Hover */}
            <article
              onClick={onOpenInquiry}
              className="group cursor-pointer rounded-3xl bg-white border border-[#242124]/10 hover:border-[#DB0F27]/40 p-6 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] transition-all duration-500"
            >
              {/* Interactive Mini-UI Artifact: Expanding Pipeline Grid Cells (Light Edition) */}
              <div className="rounded-2xl bg-[#F7F5F6] border border-[#242124]/[0.08] text-[#242124] p-6 mb-7 h-60 flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D]">
                  <span>CLAUSE EXTRACTION MATRIX</span>
                  <span className="text-[#147944] font-semibold">● 14,200 DOCS / MIN</span>
                </div>

                <div className="grid grid-cols-3 gap-2 group-hover:gap-3.5 transition-all duration-500 my-auto">
                  {[
                    { label: 'Indemnity', score: '99.8%', active: true },
                    { label: 'Governing Law', score: '100%', active: false },
                    { label: 'Liability Cap', score: '98.4%', active: true },
                    { label: 'IP Assignment', score: '99.1%', active: false },
                    { label: 'Termination', score: '97.9%', active: false },
                    { label: 'GDPR Annex', score: '100%', active: true },
                  ].map((cell) => (
                    <div
                      key={cell.label}
                      className={`rounded-lg p-2.5 border transition-all duration-500 ${
                        cell.active
                          ? 'bg-[#DB0F27]/10 border-[#DB0F27] text-[#242124] group-hover:-translate-y-1 shadow-2xs'
                          : 'bg-white border-[#242124]/10 text-[#5D575D]'
                      }`}
                    >
                      <div className="font-mono text-[10px] opacity-80 truncate">
                        {cell.label}
                      </div>
                      <div className="font-mono text-sm font-semibold mt-0.5 text-[#242124]">
                        {cell.score}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D]">
                  <span>ZERO HALLUCINATION GUARDRAILS</span>
                  <span>LATENCY: 28ms</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#5D575D] mb-2">
                <span>NOVUS LEGAL · ENTERPRISE AI</span>
                <span>LONDON</span>
              </div>
              <h3 className="text-2xl sm:text-[28px] font-medium leading-[1.18] tracking-heading text-[#242124] mb-3">
                <span className="editorial-underline">
                  Automating cross-border M&amp;A diligence across 40+ jurisdictions.
                </span>
              </h3>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#DB0F27] font-medium">
                <span>Read case study</span>
                <DotMatrixArrow activeColor="#DB0F27" />
              </div>
            </article>
          </div>

          {/* RIGHT COLUMN (6 cols, staggered top offset on desktop) */}
          <div className="lg:col-span-6 flex flex-col gap-8 lg:mt-16">
            {/* CASE 3: Aether Health — Tilted UI Cards that Straighten & Lift on Hover */}
            <article
              onClick={onOpenInquiry}
              className="group cursor-pointer rounded-3xl bg-white border border-[#242124]/10 hover:border-[#DB0F27]/40 p-6 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] transition-all duration-500"
            >
              {/* Interactive Mini-UI Artifact: Checklist + Tilted KPI Tile that straightens to 0deg */}
              <div className="rounded-2xl bg-[#F7F5F6] border border-[#242124]/[0.08] p-6 mb-7 h-64 flex flex-col justify-between overflow-hidden relative">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D]">
                  <span>CLINICAL TRIAL CO-PILOT</span>
                  <span className="text-[#242124] font-semibold">HIPAA // FDA 21 CFR</span>
                </div>

                <div className="grid grid-cols-12 gap-3 items-center my-auto">
                  {/* Checklist rows that nudge +4px right on hover */}
                  <div className="col-span-7 space-y-2">
                    {[
                      'Biomarker cohort matching',
                      'Adverse event synthesis',
                      'Protocol deviation alert',
                    ].map((row, idx) => (
                      <div
                        key={row}
                        style={{ transitionDelay: `${idx * 45}ms` }}
                        className="flex items-center gap-2.5 rounded-lg bg-white p-2.5 border border-[#242124]/10 text-xs font-medium text-[#242124] transition-transform duration-300 group-hover:translate-x-1.5 shadow-2xs"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#DB0F27] text-white flex items-center justify-center font-mono text-[10px]">
                          ✓
                        </span>
                        <span className="truncate">{row}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tilted Light Ruby KPI Card that straightens to 0deg and lifts -8px */}
                  <div className="col-span-5 rounded-xl bg-white border-2 border-[#DB0F27] text-[#242124] p-4 shadow-lg transform rotate-6 group-hover:rotate-0 group-hover:-translate-y-2 transition-all duration-500 ease-bonanza-out">
                    <span className="font-mono text-[9px] text-[#DB0F27] font-semibold uppercase">
                      COHORT SPEED
                    </span>
                    <div className="text-2xl font-semibold mt-1 text-[#242124]">8.4×</div>
                    <div className="text-[11px] text-[#5D575D] mt-1">
                      Faster patient recruitment
                    </div>
                  </div>
                </div>

                <div className="font-mono text-[10px] text-[#5D575D]">
                  DEPLOYED ACROSS 180+ RESEARCH HOSPITALS
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#5D575D] mb-2">
                <span>AETHER HEALTH · BIOTECH AI</span>
                <span>BOSTON / BASEL</span>
              </div>
              <h3 className="text-2xl sm:text-[28px] font-medium leading-[1.18] tracking-heading text-[#242124] mb-3">
                <span className="editorial-underline">
                  Accelerating Phase-III oncology trial synthesis from months to minutes.
                </span>
              </h3>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#DB0F27] font-medium">
                <span>Read case study</span>
                <DotMatrixArrow activeColor="#DB0F27" />
              </div>
            </article>

            {/* CASE 4: OmniGrid Energy — Real-Time Radial Telemetry Gauge */}
            <article
              onClick={onOpenInquiry}
              className="group cursor-pointer rounded-3xl bg-white border border-[#242124]/10 hover:border-[#DB0F27]/40 p-6 sm:p-8 shadow-[0_20px_50px_rgba(36,33,36,0.05)] transition-all duration-500"
            >
              <div className="rounded-2xl bg-[#F7F5F6] border border-[#242124]/[0.08] p-6 mb-7 h-60 flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D]">
                  <span>AUTONOMOUS GRID BALANCING</span>
                  <span className="text-[#DB0F27] font-semibold">LIVE TELEMETRY</span>
                </div>

                <div className="flex items-center justify-around my-auto">
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="rgba(36,33,36,0.1)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#DB0F27"
                        strokeWidth="8"
                        strokeDasharray="251"
                        strokeDashoffset="42"
                        strokeLinecap="round"
                        className="transition-all duration-700"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-mono text-lg font-bold text-[#242124]">
                        94.8%
                      </span>
                      <span className="font-mono text-[9px] text-[#5D575D]">
                        GRID LOAD
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="rounded-lg bg-white px-3.5 py-2 border border-[#242124]/10 transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="font-mono text-[10px] text-[#5D575D]">
                        PEAK SHAVING SAVINGS
                      </div>
                      <div className="text-base font-semibold text-[#242124]">
                        €18.4M / year
                      </div>
                    </div>
                    <div className="rounded-lg bg-white px-3.5 py-2 border border-[#242124]/10 transition-transform duration-300 delay-75 group-hover:-translate-y-1">
                      <div className="font-mono text-[10px] text-[#5D575D]">
                        PREDICTION HORIZON
                      </div>
                      <div className="text-base font-semibold text-[#DB0F27]">
                        72-hour neural forecast
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#5D575D] mb-2">
                <span>OMNIGRID · CLIMATE INFRASTRUCTURE</span>
                <span>MUNICH / AMSTERDAM</span>
              </div>
              <h3 className="text-2xl sm:text-[28px] font-medium leading-[1.18] tracking-heading text-[#242124] mb-3">
                <span className="editorial-underline">
                  Orchestrating 45,000 distributed battery nodes with sub-second AI dispatch.
                </span>
              </h3>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#DB0F27] font-medium">
                <span>Read case study</span>
                <DotMatrixArrow activeColor="#DB0F27" />
              </div>
            </article>

            {/* INLINE EDITORIAL QUOTE BLOCK 2 */}
            <blockquote className="border-l-2 border-[#242124] pl-6 py-2 my-2">
              <p className="text-xl sm:text-2xl font-normal italic font-serif text-[#242124] leading-relaxed mb-3">
                &ldquo;Zero bloat. No junior handoffs. RubySoft operates like an elite founding engineering team on steroids.&rdquo;
              </p>
              <footer className="font-mono text-xs text-[#5D575D]">
                DR.-ING. ELENA ROSTOVA · VP ENGINEERING, OMNIGRID
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

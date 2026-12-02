import React, { useState } from 'react';
import { LedHardwareBoard, MatrixPatternId } from '../../components/shared/LedHardwareBoard';
import { DotMatrixArrow } from '../../components/shared/DotMatrixArrow';

const PARTNERS = [
  { name: 'Vanguard AI', tag: 'FINTECH' },
  { name: 'Kinetix Cloud', tag: 'INFRA' },
  { name: 'Aether Health', tag: 'BIOTECH' },
  { name: 'Meridian Pay', tag: 'BANKING' },
  { name: 'Velox Mobility', tag: 'AUTONOMOUS' },
  { name: 'Stratos Robotics', tag: 'HARDWARE' },
  { name: 'Chronos ERP', tag: 'LOGISTICS' },
  { name: 'Helios Energy', tag: 'CLIMATE' },
  { name: 'Novus Legal', tag: 'LEGALTECH' },
  { name: 'Synthetix Lab', tag: 'GENOMICS' },
  { name: 'OmniGrid', tag: 'ENERGY' },
  { name: 'Vertex Capital', tag: 'QUANT' },
  { name: 'Aura Commerce', tag: 'RETAIL' },
  { name: 'Hyperion Sec', tag: 'CYBER' },
  { name: 'Pulse Diagnostics', tag: 'MEDTECH' },
];

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  pattern: MatrixPatternId;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'ai-systems',
    code: 'RBY-LM 48×48 // AI-CORE',
    title: 'AI-Native Product Engineering',
    tagline: 'Autonomous workflows & multi-agent systems that execute, not just chat.',
    description:
      'We architect production LLM pipelines, domain-specific RAG engines, and deterministic tool-calling agents deeply integrated into your enterprise data layer.',
    deliverables: [
      'Working AI prototype in 7 days',
      'Sub-50ms streaming inference UI',
      'Automated eval & guardrail suite',
    ],
    pattern: 'service-ai',
  },
  {
    id: 'platform-arch',
    code: 'RBY-LM 48×48 // SYS-ARCH',
    title: 'Zero-to-One Venture & Platform Build',
    tagline: 'From blank repository to category-defining SaaS in 6 weeks.',
    description:
      'Full-stack distributed architecture, high-craft design systems, real-time multiplayer state, and enterprise security engineered by principal builders.',
    deliverables: [
      'Design system + Figma-to-Code parity',
      'High-concurrency API & edge database',
      'SOC2-ready auth & observability',
    ],
    pattern: 'service-arch',
  },
  {
    id: 'design-velocity',
    code: 'RBY-LM 48×48 // UX-VEL',
    title: 'Embedded Principal Product Squad',
    tagline: 'Elastic senior engineering & design velocity for high-growth teams.',
    description:
      'Skip 9 months of technical recruiting. Embed a cohesive RubySoft triad (Principal Engineer, AI Architect, Staff Product Designer) directly into your sprint cycle.',
    deliverables: [
      'Weekly production releases',
      'Legacy monolith modernization',
      'Direct Slack & GitHub pairing',
    ],
    pattern: 'service-velocity',
  },
];

export const ShippedAndServicesSection: React.FC<{ onOpenInquiry: () => void }> = ({
  onOpenInquiry,
}) => {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const currentService = SERVICES[activeServiceIdx];

  return (
    <>
      {/* 1. Products Shipped Counter (Light Section with Tilted 60+ LED Hardware Board) */}
      <section className="relative w-full dot-matrix-dark text-[#242124] border-y border-[#242124]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-12 lg:px-20 py-24 sm:py-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Tilted 60+ Hardware LED Display Board */}
            <div className="lg:col-span-5">
              <LedHardwareBoard
                pattern="60-plus"
                modelCode="RBY-LM 48×48"
                caption="Products shipped"
                tilt="left"
              />
            </div>

            {/* Right: 2-Tone Editorial Headline + Supporting Copy */}
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] block mb-4">
                02 // TRACK RECORD
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-medium leading-[1.08] tracking-heading mb-6">
                <span className="text-[#242124] block">
                  Code first. Prototype first.
                </span>
                <span className="text-[#5D575D] block mt-1">
                  Results, not slide decks.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#5D575D] leading-relaxed max-w-[560px] mb-8">
                Traditional consultancies bill hundreds of hours debating wireframes in abstract PDFs. At RubySoft, our first deliverable is executable software running in your browser within 7 days.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#242124]/10 max-w-[540px]">
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#242124]">
                    7 days
                  </div>
                  <div className="text-xs text-[#5D575D] mt-1">
                    To working prototype
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#DB0F27]">
                    4.2×
                  </div>
                  <div className="text-xs text-[#5D575D] mt-1">
                    Faster release velocity
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#242124]">
                    $1.4B+
                  </div>
                  <div className="text-xs text-[#5D575D] mt-1">
                    Partner enterprise value
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Partners Grid (4fr / 7fr Asymmetric Layout on Light Mist) */}
      <section className="relative w-full dot-matrix-light text-[#242124] py-20 sm:py-32 px-5 sm:px-12 lg:px-20 border-b border-[#242124]/10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-11 gap-12 items-start">
          {/* 4fr Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] block mb-3">
              03 // ECOSYSTEM
            </span>
            <h2 className="text-3xl sm:text-[42px] font-medium leading-[1.1] tracking-heading text-[#242124] mb-4">
              Partners that trust in us.
            </h2>
            <p className="text-sm sm:text-base text-[#5D575D] leading-relaxed">
              From hyper-growth AI challengers in San Francisco and Berlin to regulated global market leaders modernizing core infrastructure.
            </p>
          </div>

          {/* 7fr Right Column: 3-Column Monochrome Interactive Logo Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {PARTNERS.map((partner, idx) => (
              <div
                key={partner.name}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                }}
                className="group relative rounded-xl bg-white/70 hover:bg-white border border-[#242124]/[0.08] hover:border-[#DB0F27]/40 p-5 flex flex-col justify-between h-28 opacity-65 hover:opacity-100 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#5D575D] group-hover:text-[#DB0F27] transition-colors">
                    0{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  <span className="font-mono text-[9px] tracking-widest uppercase px-1.5 py-0.5 rounded bg-[#242124]/[0.05] text-[#5D575D]">
                    {partner.tag}
                  </span>
                </div>
                <div className="text-base sm:text-lg font-medium tracking-heading text-[#242124] flex items-center justify-between">
                  <span>{partner.name}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Showcase (Interactive 2-Column with 48x48 LED Matrix Scanline Wipe) */}
      <section
        id="services"
        className="relative w-full dot-matrix-light text-[#242124] py-24 sm:py-36 px-5 sm:px-12 lg:px-20 border-b border-[#242124]/10"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] block mb-3">
              04 // CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124]">
              How we can help you.{' '}
              <span className="text-[#5D575D]">Built for speed and scale.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Vertical Pill Indicators + Active Service Details */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row gap-6 sm:gap-8">
              {/* Vertical Selector Pills */}
              <div className="flex sm:flex-col gap-2.5 shrink-0">
                {SERVICES.map((srv, i) => {
                  const active = i === activeServiceIdx;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setActiveServiceIdx(i)}
                      className={`px-4 py-2.5 rounded-xl font-mono text-xs text-left transition-all duration-300 border flex items-center gap-2.5 ${
                        active
                          ? 'bg-[#242124] text-white border-[#242124] shadow-md'
                          : 'bg-white/80 text-[#5D575D] border-[#242124]/10 hover:border-[#242124]/30 hover:text-[#242124]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          active ? 'bg-[#DB0F27]' : 'bg-[#242124]/25'
                        }`}
                      />
                      <span>0{i + 1}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Service Content Card */}
              <div className="flex-1 rounded-2xl bg-white border border-[#242124]/10 p-7 sm:p-9 shadow-[0_20px_50px_rgba(36,33,36,0.06)]">
                <div className="font-mono text-xs text-[#DB0F27] mb-2">
                  {currentService.code}
                </div>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-heading text-[#242124] mb-2">
                  {currentService.title}
                </h3>
                <p className="text-base font-medium text-[#242124]/80 mb-4">
                  {currentService.tagline}
                </p>
                <p className="text-sm sm:text-base text-[#5D575D] leading-relaxed mb-6">
                  {currentService.description}
                </p>

                <ul className="space-y-2.5 mb-8 border-t border-[#242124]/10 pt-5">
                  {currentService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#242124]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#DB0F27] font-semibold"
                >
                  <span className="editorial-underline">
                    Explore {currentService.title}
                  </span>
                  <DotMatrixArrow activeColor="#DB0F27" />
                </button>
              </div>
            </div>

            {/* Right: Interactive RBY-LM 48x48 LED Hardware Display Card */}
            <div className="lg:col-span-5">
              <LedHardwareBoard
                pattern={currentService.pattern}
                modelCode="RBY-LM 48×48"
                caption={currentService.title}
                tilt="right"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

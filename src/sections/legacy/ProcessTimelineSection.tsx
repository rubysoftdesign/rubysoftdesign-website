import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DotMatrixArrow } from '../../components/shared/DotMatrixArrow';

gsap.registerPlugin(ScrollTrigger);

interface StageInfo {
  week: string;
  tag: string;
  title: string;
  subtitle: string;
}

const STAGES: StageInfo[] = [
  {
    week: 'Week 0',
    tag: 'INITIATION // DAY 01',
    title: 'Direct architectural intake. No account managers.',
    subtitle: 'Drop your specification, dataset, or core bottleneck directly into our engineering channel.',
  },
  {
    week: 'Week 1',
    tag: 'PROTOTYPE // DAY 07',
    title: 'Interactive system skeleton deployed on live URL.',
    subtitle: 'Core user flows, LLM agent routing, and live database schemas wired before slide decks exist.',
  },
  {
    week: 'Week 3',
    tag: 'TELEMETRY // DAY 21',
    title: 'Full domain logic, real-time analytics & stress tests.',
    subtitle: 'Production telemetry, RBAC auth, automated eval suites, and sub-50ms edge inference online.',
  },
  {
    week: 'Week 6',
    tag: 'SHIPPED // DAY 42',
    title: 'Enterprise-hardened release ready for scale.',
    subtitle: 'Full source ownership, CI/CD pipelines, and observability handed over or scaled with our squad.',
  },
];

export const ProcessTimelineSection: React.FC<{ onOpenInquiry: () => void }> = ({
  onOpenInquiry,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const idx = Math.min(3, Math.floor(p * 4));
          setActiveStage(idx);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const jumpToStage = (index: number) => {
    setActiveStage(index);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = absoluteTop + (index / 3.5) * scrollable;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      id="sprint-timeline"
      ref={containerRef}
      className="relative w-full h-[360vh] dot-matrix-light text-[#242124]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 min-h-screen w-full flex flex-col justify-between py-10 sm:py-14 px-5 sm:px-12 lg:px-20 overflow-hidden">
        <div className="max-w-[1200px] w-full mx-auto">
          {/* Section Editorial Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#DB0F27] mb-2">
                <span>01 // RAPID EXECUTION PROTOCOL</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124]">
                From raw concept to production.{' '}
                <span className="text-[#5D575D] block sm:inline">
                  In 6 disciplined weeks.
                </span>
              </h2>
            </div>

            {/* Interactive Stage Pill Selector + Dotted Progress Rail */}
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md p-1.5 rounded-full border border-[#242124]/10 shadow-sm">
              {STAGES.map((st, idx) => {
                const isActive = idx === activeStage;
                const isPassed = idx < activeStage;
                return (
                  <button
                    key={st.week}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`relative px-4 py-1.5 rounded-full font-mono text-xs transition-all duration-300 ${
                      isActive
                        ? 'bg-[#DB0F27] text-white font-semibold shadow-sm'
                        : isPassed
                        ? 'bg-[#242124]/10 text-[#242124]'
                        : 'text-[#5D575D] hover:text-[#242124]'
                    }`}
                  >
                    {st.week}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Dotted Timeline Track with Smooth Progress Fill */}
          <div className="relative w-full h-7 flex items-center mb-6">
            <div
              className="w-full h-[3px] rounded-full"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(36,33,36,0.28) 1.5px, transparent 1.5px)',
                backgroundSize: '10px 3px',
              }}
            />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[3px] bg-[#DB0F27] rounded-full transition-all duration-150"
              style={{ width: `${Math.max(6, progress * 100)}%` }}
            />
            {STAGES.map((st, idx) => {
              const leftPct = (idx / 3) * 100;
              const reached = idx <= activeStage;
              return (
                <div
                  key={st.week}
                  style={{ left: `${leftPct}%` }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                      reached
                        ? 'bg-[#DB0F27] border-white shadow-[0_0_10px_rgba(219,15,39,0.6)] scale-110'
                        : 'bg-[#EFECEE] border-[#242124]/30'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Center Morphing Showcase Stage (4 Bespoke Interactive UI States) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Stage Narrative & Telemetry */}
            <div className="lg:col-span-4 flex flex-col justify-between bg-white/85 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-[#242124]/10 shadow-[0_16px_40px_rgba(36,33,36,0.05)]">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[#DB0F27] mb-3">
                  <span>{STAGES[activeStage].tag}</span>
                  <span>0{activeStage + 1} / 04</span>
                </div>
                <h3 className="text-2xl sm:text-[28px] font-medium leading-[1.15] tracking-heading text-[#242124] mb-3">
                  {STAGES[activeStage].title}
                </h3>
                <p className="text-sm sm:text-base text-[#5D575D] leading-relaxed">
                  {STAGES[activeStage].subtitle}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#242124]/10 flex items-center justify-between font-mono text-xs text-[#5D575D]">
                <span>SCROLL OR CLICK WEEK PILLS</span>
                <span className="text-[#242124] font-semibold">
                  {Math.round(progress * 100)}% COMPLETE
                </span>
              </div>
            </div>

            {/* Right Column: Morphing UI Artifact Window */}
            <div className="lg:col-span-8">
              <div className="relative rounded-2xl bg-white border border-[#242124]/12 shadow-[0_30px_80px_-20px_rgba(36,33,36,0.14)] overflow-hidden min-h-[380px] sm:min-h-[430px] flex flex-col justify-between">
                {/* Top Window Bar */}
                <div className="px-5 py-3.5 bg-[#F7F5F6] border-b border-[#242124]/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DB0F27]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#242124]/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#242124]/20" />
                  </div>
                  <div className="px-3.5 py-1 rounded-md bg-white border border-[#242124]/10 font-mono text-[11px] text-[#242124]/70 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3EE08A]" />
                    <span>
                      {activeStage === 0 && 'intake.rubysoft.studio // message-composer'}
                      {activeStage === 1 && 'staging-v1.rubysoft.app // skeleton-build'}
                      {activeStage === 2 && 'telemetry.rubysoft.app // domain-engine'}
                      {activeStage === 3 && 'nexus.yourcompany.app // production-v1.0'}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#DB0F27] font-medium">
                    {STAGES[activeStage].week}
                  </span>
                </div>

                {/* Stage 0: Week 0 Message Composer UI */}
                {activeStage === 0 && (
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div className="max-w-xl mx-auto w-full my-auto rounded-xl bg-[#F7F5F6] border border-[#242124]/10 p-5 shadow-inner">
                      <div className="flex items-center justify-between text-xs font-mono text-[#5D575D] mb-3">
                        <span>TO: PRINCIPAL SQUAD // RUBYSOFT</span>
                        <span className="text-[#DB0F27]">● ENCRYPTED</span>
                      </div>
                      <div className="bg-white rounded-lg p-4 border border-[#242124]/10 text-sm sm:text-base text-[#242124] font-normal leading-relaxed">
                        &ldquo;Hi RubySoft team — we need an AI-native underwriting &amp; telemetry cockpit integrated with our core ERP in 6 weeks...&rdquo;
                        <span className="inline-block w-0.5 h-4 bg-[#DB0F27] ml-1 animate-pulse align-middle" />
                      </div>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-white border border-[#242124]/10 px-2.5 py-1 font-mono text-xs text-[#242124]">
                            <span className="w-2 h-2 rounded-xs bg-[#DB0F27]" />
                            architecture-brief.pdf
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-white border border-[#242124]/10 px-2.5 py-1 font-mono text-xs text-[#5D575D]">
                            schema.sql
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => jumpToStage(1)}
                          className="rounded-full bg-[#DB0F27] text-white px-4 py-1.5 text-xs font-mono uppercase tracking-wider flex items-center gap-2 hover:bg-[#242124] transition-colors"
                        >
                          <span>Transmit Brief</span>
                          <DotMatrixArrow size={12} activeColor="#FFFFFF" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage 1: Week 1 Toast + Wireframe Skeleton Dashboard */}
                {activeStage === 1 && (
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div className="inline-flex items-center gap-2.5 self-start rounded-full bg-[#FAF8F9] border border-[#242124]/15 text-[#242124] px-4 py-1.5 text-xs font-mono mb-5 shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-[#3EE08A]" />
                      <span>Brief received · Repo initialized · Prototype deployed</span>
                    </div>

                    <div className="grid grid-cols-12 gap-4 flex-1">
                      <div className="col-span-4 rounded-xl border border-dashed border-[#242124]/20 p-4 flex flex-col gap-3 bg-[#F7F5F6]/60">
                        <div className="h-3 w-24 rounded skeleton-shimmer" />
                        <div className="h-7 w-32 rounded skeleton-shimmer" />
                        <div className="mt-auto space-y-2">
                          <div className="h-2.5 w-full rounded skeleton-shimmer" />
                          <div className="h-2.5 w-4/5 rounded skeleton-shimmer" />
                        </div>
                      </div>
                      <div className="col-span-8 rounded-xl border border-dashed border-[#242124]/20 p-4 flex flex-col justify-between bg-[#F7F5F6]/60">
                        <div className="flex items-center justify-between">
                          <div className="h-3 w-36 rounded skeleton-shimmer" />
                          <span className="font-mono text-[10px] text-[#DB0F27] bg-[#DB0F27]/10 px-2 py-0.5 rounded">
                            WIREFRAME_SYNC // 100%
                          </span>
                        </div>
                        <div className="grid grid-cols-6 gap-2 items-end h-28 pt-4">
                          {[38, 62, 48, 82, 70, 95].map((h, i) => (
                            <div
                              key={i}
                              style={{ height: `${h}%` }}
                              className="rounded-t-md skeleton-shimmer border-t-2 border-[#DB0F27]/40"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage 2: Week 3 Populated Light Wireframe SaaS Analytics */}
                {activeStage === 2 && (
                  <div className="p-6 sm:p-8 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#F7F5F6]/40">
                    <div className="sm:col-span-5 rounded-xl bg-white border border-[#242124]/12 text-[#242124] p-5 flex flex-col justify-between shadow-xs">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#5D575D]">
                          AUTONOMOUS THROUGHPUT
                        </span>
                        <div className="text-3xl font-medium tracking-display mt-1 flex items-baseline gap-2">
                          <span>$4.82M</span>
                          <span className="font-mono text-xs text-[#147944] font-semibold">+38.4%</span>
                        </div>
                      </div>
                      <div className="mt-6 space-y-2.5">
                        <div>
                          <div className="flex justify-between font-mono text-[11px] text-[#5D575D] mb-1">
                            <span>LLM Agent Accuracy</span>
                            <span className="text-[#242124] font-semibold">99.4%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[#242124]/10 overflow-hidden">
                            <div className="h-full w-[96%] bg-[#DB0F27]" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between font-mono text-[11px] text-[#5D575D] mb-1">
                            <span>P99 Edge Latency</span>
                            <span className="text-[#242124] font-semibold">34ms</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[#242124]/10 overflow-hidden">
                            <div className="h-full w-[88%] bg-[#2FD6FF]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-7 grid grid-cols-2 gap-4">
                      <div className="rounded-xl bg-white border border-[#242124]/10 p-4 flex flex-col justify-between">
                        <span className="font-mono text-[10px] text-[#5D575D]">
                          ACTIVE PIPELINES
                        </span>
                        <div className="text-2xl font-medium text-[#242124]">
                          142 nodes
                        </div>
                        <span className="font-mono text-[10px] text-[#DB0F27]">
                          ● ZERO REGRESSIONS
                        </span>
                      </div>
                      <div className="rounded-xl bg-white border border-[#242124]/10 p-4 flex flex-col justify-between">
                        <span className="font-mono text-[10px] text-[#5D575D]">
                          REVENUE MIX
                        </span>
                        <div className="text-2xl font-medium text-[#242124]">
                          Enterprise AI
                        </div>
                        <span className="font-mono text-[10px] text-[#5D575D]">
                          SOC2 + ISO27001 READY
                        </span>
                      </div>
                      <div className="col-span-2 rounded-xl bg-white border border-[#242124]/10 p-4 flex items-center justify-between">
                        <div>
                          <span className="font-mono text-[10px] text-[#5D575D] block">
                            AUTOMATED EVAL SUITE
                          </span>
                          <span className="text-sm font-medium text-[#242124]">
                            1,480 integration checks passed in 11.2s
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded bg-[#3EE08A]/15 text-[#147944] font-mono text-xs font-semibold">
                          VERIFIED
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage 3: Week 6 Live Browser-Framed Interactive Production App (Light Edition) */}
                {activeStage === 3 && (
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-gradient-to-br from-[#FAF8F9] via-white to-[#F4EFF2] text-[#242124]">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242124]/10 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded-full bg-[#DB0F27] font-mono text-[10px] uppercase tracking-widest text-white">
                          LIVE PRODUCTION
                        </span>
                        <span className="font-mono text-xs text-[#5D575D]">
                          nexus.yourcompany.app — v1.0.0-release
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#147944] font-semibold">
                        ● 99.99% UPTIME SLA
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4">
                      <div className="rounded-xl bg-white border border-[#242124]/10 p-4 shadow-2xs">
                        <span className="font-mono text-[10px] text-[#5D575D]">
                          CYCLE TIME SAVED
                        </span>
                        <div className="text-2xl font-medium text-[#242124] mt-1">
                          16.5 Months
                        </div>
                        <span className="font-mono text-[10px] text-[#DB0F27]">
                          VS. TRADITIONAL AGENCY
                        </span>
                      </div>
                      <div className="rounded-xl bg-white border border-[#242124]/10 p-4 shadow-2xs">
                        <span className="font-mono text-[10px] text-[#5D575D]">
                          USER ADOPTION
                        </span>
                        <div className="text-2xl font-medium text-[#242124] mt-1">
                          94.2% Day-1
                        </div>
                        <span className="font-mono text-[10px] text-[#147944] font-semibold">
                          +4.8x ROI VELOCITY
                        </span>
                      </div>
                      <div className="rounded-xl bg-white border border-[#242124]/10 p-4 shadow-2xs">
                        <span className="font-mono text-[10px] text-[#5D575D]">
                          CODE OWNERSHIP
                        </span>
                        <div className="text-2xl font-medium text-[#242124] mt-1">
                          100% Yours
                        </div>
                        <span className="font-mono text-[10px] text-[#5D575D]">
                          FULL IP + CI/CD HANDOVER
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-sm text-[#242124] font-medium">
                        Sprint shipped. Ready to launch yours?
                      </span>
                      <button
                        type="button"
                        onClick={onOpenInquiry}
                        className="group rounded-full bg-[#DB0F27] hover:bg-[#242124] text-white px-5 py-2 text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all duration-300"
                      >
                        <span>Start Week 0 Now</span>
                        <DotMatrixArrow size={13} activeColor="currentColor" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

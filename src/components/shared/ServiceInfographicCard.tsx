import React from 'react';
import { motion } from 'framer-motion';

export type InfographicType =
  | 'website'
  | 'webapp'
  | 'crm'
  | 'software'
  | 'ecommerce';

interface ServiceInfographicCardProps {
  type: InfographicType;
  title: string;
  tilt?: 'left' | 'right' | 'none';
}

export const ServiceInfographicCard: React.FC<ServiceInfographicCardProps> = ({
  type,
  title,
  tilt = 'none',
}) => {
  const tiltTransform =
    tilt === 'left'
      ? 'perspective(1100px) rotateY(10deg) rotateX(4deg) rotateZ(-1.5deg)'
      : tilt === 'right'
      ? 'perspective(1100px) rotateY(-10deg) rotateX(4deg) rotateZ(1.5deg)'
      : 'none';

  return (
    <div
      className="hardware-bezel relative rounded-[20px] p-4 sm:p-5 select-none group"
      style={{ transform: tiltTransform }}
    >
      {/* Clean Top Caption */}
      <div className="flex items-center mb-2.5 px-1">
        <span className="font-mono text-[11px] sm:text-xs text-[#242124] font-medium tracking-tight">
          {title}
        </span>
      </div>

      {/* Recessed Light Ceramic Screen with Real Animated UI Infographics */}
      <div className="relative rounded-xl bg-[#FAF8F9] border border-[#242124]/10 p-4 overflow-hidden shadow-inner h-[210px] sm:h-[230px] flex flex-col justify-between">
        {type === 'website' && <WebsiteBuilderInfographic />}
        {type === 'webapp' && <WebAppInfographic />}
        {type === 'crm' && <CrmDashboardInfographic />}
        {type === 'software' && <CustomSoftwareInfographic />}
        {type === 'ecommerce' && <EcommerceInfographic />}
      </div>

      {/* Soft Ruby Under-Glow Reflection Beneath Bezel */}
      <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-[#DB0F27]/20 blur-xl rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
};

/* 1. Business Websites: Animated Mouse Moving & Building Website Blocks */
const WebsiteBuilderInfographic: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col gap-2.5">
      {/* Browser Top Bar */}
      <div className="flex items-center justify-between bg-white border border-[#242124]/10 rounded-lg px-2.5 py-1.5">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#242124]/20" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#242124]/20" />
        </div>
        <div className="h-2 w-24 rounded-full bg-[#242124]/10" />
        <div className="h-2 w-6 rounded-full bg-[#DB0F27]/30" />
      </div>

      {/* Animated Hero Block Being Built */}
      <motion.div
        animate={{ opacity: [0.35, 1, 1, 0.35], scale: [0.96, 1, 1, 0.96] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-lg bg-white border border-[#242124]/10 p-2.5 flex items-center justify-between gap-3"
      >
        <div className="space-y-1.5 flex-1">
          <div className="h-2.5 w-3/4 rounded bg-[#242124]/80" />
          <div className="h-2 w-1/2 rounded bg-[#242124]/20" />
          <motion.div
            animate={{ width: ['30%', '55%', '55%', '30%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-4 rounded-full bg-[#DB0F27] mt-1"
          />
        </div>
        <motion.div
          animate={{ opacity: [0.2, 1, 1, 0.2], y: [4, 0, 0, 4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="w-14 h-12 rounded-md bg-gradient-to-br from-[#DB0F27]/15 to-[#242124]/10 border border-[#DB0F27]/25 shrink-0"
        />
      </motion.div>

      {/* Bottom 3-Column Feature Cards Dropping In */}
      <div className="grid grid-cols-3 gap-2 flex-1">
        {[0, 1, 2].map((idx) => (
          <motion.div
            key={idx}
            animate={{
              opacity: [0.25, 1, 1, 0.25],
              y: [6, 0, 0, 6],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.4 + idx * 0.25,
            }}
            className="rounded-lg bg-white border border-[#242124]/10 p-2 flex flex-col justify-between"
          >
            <div className="w-3 h-3 rounded-full bg-[#DB0F27]/20 border border-[#DB0F27]/40" />
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-[#242124]/25" />
              <div className="h-1.5 w-2/3 rounded bg-[#242124]/15" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Animated Mouse Cursor Moving Across & Clicking to Build */}
      <motion.div
        animate={{
          x: [20, 130, 185, 75, 20],
          y: [18, 52, 115, 130, 18],
          scale: [1, 0.85, 1, 0.85, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-0 left-0 z-20 drop-shadow-md"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 2L20 11L12.5 13.5L10 21L4 2Z"
            fill="#242124"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
};

/* 2. Web Applications: Interactive Portal & Booking Slots */
const WebAppInfographic: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between gap-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-[#5D575D]">PORTAL // LIVE</span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#16A34A] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
          ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 flex-1">
        {[
          { label: '09:30 AM', active: false },
          { label: '11:00 AM', active: true },
          { label: '02:15 PM', active: false },
          { label: '04:45 PM', active: false },
        ].map((slot, i) => (
          <motion.div
            key={slot.label}
            animate={
              slot.active
                ? {
                    borderColor: ['rgba(36,33,36,0.1)', '#DB0F27', '#DB0F27', 'rgba(36,33,36,0.1)'],
                    backgroundColor: ['#FFFFFF', 'rgba(219,15,39,0.08)', 'rgba(219,15,39,0.08)', '#FFFFFF'],
                  }
                : undefined
            }
            transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.2 }}
            className="rounded-lg bg-white border border-[#242124]/10 p-2.5 flex flex-col justify-between"
          >
            <span className="font-mono text-[10px] text-[#5D575D]">SLOT 0{i + 1}</span>
            <span className="font-mono text-xs font-semibold text-[#242124]">{slot.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="rounded-lg bg-[#242124] text-white px-3 py-2 flex items-center justify-between font-mono text-[10px]"
      >
        <span>Booking Confirmed</span>
        <span className="text-[#3EE08A]">✓ SYNCED · 200 OK</span>
      </motion.div>

      {/* Animated Cursor Selecting Slots */}
      <motion.div
        animate={{ x: [24, 140, 140, 24], y: [36, 36, 90, 36], scale: [1, 0.85, 1, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-0 left-0 z-20 drop-shadow-sm"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M4 2L20 11L12.5 13.5L10 21L4 2Z" fill="#242124" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </div>
  );
};

/* 3. CRM & Management Systems: Animated Dashboard Bars */
const CrmDashboardInfographic: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between gap-2.5">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[9px] text-[#5D575D]">ACTIVE PIPELINE</div>
          <div className="font-mono text-sm font-bold text-[#242124]">₹14.8L</div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#16A34A]/15 text-[#16A34A] font-mono text-[10px] font-semibold">
          +28.4%
        </span>
      </div>

      <div className="flex items-end justify-between gap-2 h-24 bg-white rounded-lg border border-[#242124]/10 p-3">
        {[42, 68, 55, 86, 72, 95].map((h, i) => (
          <motion.div
            key={i}
            animate={{ height: [`${h * 0.55}%`, `${h}%`, `${h * 0.7}%`, `${h}%`] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.15,
            }}
            className={`w-full rounded-t-sm ${
              i === 5 ? 'bg-[#DB0F27]' : 'bg-[#242124]/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/* 4. Custom Software: Modular API & Data Flow */
const CustomSoftwareInfographic: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between gap-2">
      <div className="rounded-lg bg-white border border-[#242124]/10 p-2.5 font-mono text-[10px] text-[#242124] space-y-1">
        <div className="flex items-center gap-1.5 text-[#DB0F27]">
          <span>&gt;</span>
          <span>deploy --target=production</span>
        </div>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="text-[#5D575D]"
        >
          Compiling custom modules...
        </motion.div>
      </div>

      <div className="relative flex items-center justify-between gap-2 my-auto">
        {['API', 'CORE', 'DB'].map((node, i) => (
          <React.Fragment key={node}>
            <motion.div
              animate={{
                borderColor: ['rgba(36,33,36,0.12)', '#DB0F27', 'rgba(36,33,36,0.12)'],
                y: [0, -2, 0],
              }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}
              className="flex-1 rounded-lg bg-white border border-[#242124]/12 py-3 text-center font-mono text-[11px] font-semibold text-[#242124] shadow-2xs"
            >
              {node}
            </motion.div>
            {i < 2 && (
              <motion.span
                animate={{ opacity: [0.2, 1, 0.2], x: [-2, 2, -2] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.4 }}
                className="font-mono text-xs text-[#DB0F27] font-bold"
              >
                →
              </motion.span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[#5D575D] bg-white border border-[#242124]/10 rounded-lg px-3 py-1.5">
        <span>BUILD STATUS</span>
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="text-[#16A34A] font-semibold"
        >
          ✓ COMPILED
        </motion.span>
      </div>
    </div>
  );
};

/* 5. E-commerce Websites: Product Grid & Cart Pulse */
const EcommerceInfographic: React.FC = () => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between gap-2.5">
      <div className="flex items-center justify-between bg-white border border-[#242124]/10 rounded-lg px-3 py-1.5">
        <span className="font-mono text-[10px] font-semibold text-[#242124]">STOREFRONT</span>
        <motion.span
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="px-2 py-0.5 rounded-full bg-[#DB0F27] text-white font-mono text-[10px]"
        >
          CART (3)
        </motion.span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 flex-1">
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="rounded-lg bg-white border border-[#242124]/10 p-2 flex flex-col justify-between"
          >
            <div className="h-12 rounded bg-[#F4F1F3] border border-[#242124]/[0.06]" />
            <div className="flex items-center justify-between mt-1.5">
              <div className="h-2 w-10 rounded bg-[#242124]/25" />
              <motion.div
                animate={{ backgroundColor: ['#242124', '#DB0F27', '#242124'] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.8 }}
                className="w-4 h-4 rounded-full text-white flex items-center justify-center font-mono text-[10px]"
              >
                +
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

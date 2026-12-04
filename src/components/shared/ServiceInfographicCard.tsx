import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export type InfographicType =
  | 'website'
  | 'wordpress'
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
        {type === 'wordpress' && <WordPressInfographic />}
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

/* 1. Website Development: 4-in-1 Animated Showcase */
const WEBSITE_SCENES = ['Responsive', 'Code → UI', 'Speed 99', 'Layers'] as const;

const WebsiteBuilderInfographic: React.FC = () => {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % WEBSITE_SCENES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between gap-2">
      {/* Main Animated Scene Stage */}
      <div className="relative flex-1 overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <motion.div
              key="responsive"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex items-center justify-center"
            >
              <motion.div
                animate={{ width: ['100%', '66%', '40%', '100%'] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full rounded-lg bg-white border border-[#242124]/12 p-2 flex flex-col gap-1.5 shadow-2xs overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-[#242124]/8 pb-1">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#242124]/20" />
                  </div>
                  <div className="h-1.5 w-10 rounded-full bg-[#242124]/12" />
                </div>
                <div className="h-7 rounded bg-[#DB0F27]/10 border border-[#DB0F27]/20 flex items-center px-2">
                  <div className="h-1.5 w-1/2 rounded bg-[#242124]/60" />
                </div>
                <div className="grid grid-cols-3 gap-1 flex-1">
                  <div className="rounded bg-[#242124]/6" />
                  <div className="rounded bg-[#242124]/6" />
                  <div className="rounded bg-[#DB0F27]/12" />
                </div>
              </motion.div>
            </motion.div>
          )}

          {scene === 1 && (
            <motion.div
              key="code-ui"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full grid grid-cols-2 gap-2"
            >
              {/* Left Terminal */}
              <div className="rounded-lg bg-[#242124] p-2.5 flex flex-col justify-between font-mono text-[9px] text-white/85">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27]" />
                  <span className="text-white/40">app.tsx</span>
                </div>
                <div className="space-y-1">
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="text-[#2FD6FF]"
                  >
                    {'<Hero />'}
                  </motion.div>
                  <div className="text-white/60">api.fetch()</div>
                  <div className="text-[#3EE08A]">✓ deploy</div>
                </div>
              </div>
              {/* Right Live UI */}
              <div className="rounded-lg bg-white border border-[#242124]/12 p-2 flex flex-col gap-1.5">
                <div className="h-2 w-1/2 rounded bg-[#242124]/70" />
                <motion.div
                  animate={{ scaleX: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ originX: 0 }}
                  className="h-5 rounded bg-[#DB0F27]/15 border border-[#DB0F27]/30"
                />
                <div className="grid grid-cols-2 gap-1 flex-1">
                  <div className="rounded bg-[#242124]/8" />
                  <div className="rounded bg-[#242124]/8" />
                </div>
              </div>
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key="speed"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex items-center justify-between gap-3 px-2"
            >
              {/* Circular Gauge */}
              <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="rgba(36,33,36,0.1)"
                    strokeWidth="5"
                  />
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="163"
                    initial={{ strokeDashoffset: 163 }}
                    animate={{ strokeDashoffset: 6 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-base font-bold text-[#242124]">99</span>
                  <span className="font-mono text-[8px] text-[#16A34A]">SPEED</span>
                </div>
              </div>
              {/* Status Bars */}
              <div className="flex-1 space-y-2 font-mono text-[9px]">
                {[
                  { label: 'First Paint', val: '0.4s', color: 'bg-[#16A34A]' },
                  { label: 'SEO Score', val: '100%', color: 'bg-[#2FD6FF]' },
                  { label: 'Mobile UI', val: 'Ready', color: 'bg-[#DB0F27]' },
                ].map((stat) => (
                  <div key={stat.label} className="space-y-0.5">
                    <div className="flex justify-between text-[#5D575D]">
                      <span>{stat.label}</span>
                      <span className="font-semibold text-[#242124]">{stat.val}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#242124]/8 overflow-hidden">
                      <motion.div
                        initial={{ width: '20%' }}
                        animate={{ width: '95%' }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className={`h-full rounded-full ${stat.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {scene === 3 && (
            <motion.div
              key="layers"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-4"
            >
              {[
                { label: 'UI Design', accent: 'border-[#DB0F27]/40 bg-white' },
                { label: 'React / Next.js', accent: 'border-[#242124]/20 bg-white/95' },
                { label: 'API & CMS', accent: 'border-[#242124]/15 bg-[#242124] text-white' },
              ].map((layer, idx) => (
                <motion.div
                  key={layer.label}
                  animate={{ y: [0, -2, 0] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: idx * 0.25,
                    ease: 'easeInOut',
                  }}
                  className={`w-full rounded-lg border px-3 py-2 flex items-center justify-between font-mono text-[10px] shadow-xs ${layer.accent}`}
                >
                  <span>{layer.label}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27]" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Mini Scene Tabs */}
      <div className="flex items-center justify-center gap-1 pt-1 border-t border-[#242124]/8">
        {WEBSITE_SCENES.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setScene(idx)}
            className={`px-2 py-0.5 rounded-full font-mono text-[9px] transition-colors ${
              scene === idx
                ? 'bg-[#DB0F27] text-white'
                : 'text-[#5D575D] hover:text-[#242124]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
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

/* 5. E-Commerce Website: 4-in-1 Animated Showcase */
const ECOMMERCE_SCENES = ['Storefront', 'Checkout', 'Shipping', 'Analytics'] as const;

const EcommerceInfographic: React.FC = () => {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % ECOMMERCE_SCENES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between gap-2">
      {/* Main Animated Scene Stage */}
      <div className="relative flex-1 overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <motion.div
              key="storefront"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between bg-white border border-[#242124]/10 rounded-lg px-2.5 py-1.5">
                <span className="font-mono text-[10px] font-semibold text-[#242124]">
                  STOREFRONT
                </span>
                <motion.span
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="px-2 py-0.5 rounded-full bg-[#DB0F27] text-white font-mono text-[9px]"
                >
                  CART (3)
                </motion.span>
              </div>
              <div className="grid grid-cols-2 gap-2 flex-1">
                {['₹1,499', '₹2,299'].map((price, idx) => (
                  <div
                    key={price}
                    className="rounded-lg bg-white border border-[#242124]/10 p-2 flex flex-col justify-between"
                  >
                    <div className="h-10 rounded bg-[#F4F1F3] border border-[#242124]/[0.06]" />
                    <div className="flex items-center justify-between mt-1">
                      <span className="font-mono text-[10px] font-semibold text-[#242124]">
                        {price}
                      </span>
                      <motion.div
                        animate={{ backgroundColor: ['#242124', '#DB0F27', '#242124'] }}
                        transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.7 }}
                        className="w-4 h-4 rounded-full text-white flex items-center justify-center font-mono text-[10px]"
                      >
                        +
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {scene === 1 && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col justify-between gap-2"
            >
              <div className="rounded-lg bg-white border border-[#242124]/12 p-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#5D575D]">TOTAL PAYABLE</span>
                <span className="font-mono text-sm font-bold text-[#242124]">₹3,798</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {['Razorpay', 'PhonePe', 'PayU'].map((gw, idx) => (
                  <motion.div
                    key={gw}
                    animate={{
                      borderColor: [
                        'rgba(36,33,36,0.12)',
                        'rgba(219,15,39,0.55)',
                        'rgba(36,33,36,0.12)',
                      ],
                    }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.6 }}
                    className="rounded-lg bg-white border py-2 text-center font-mono text-[9px] font-medium text-[#242124]"
                  >
                    {gw}
                  </motion.div>
                ))}
              </div>
              <div className="rounded-lg bg-[#16A34A]/10 border border-[#16A34A]/25 px-3 py-1.5 flex items-center justify-between font-mono text-[10px] text-[#16A34A]">
                <span>✓ Payment Confirmed</span>
                <span>UPI / Card</span>
              </div>
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key="shipping"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-[#5D575D]">ORDER #RBY-408</span>
                <span className="px-2 py-0.5 rounded-full bg-[#16A34A]/12 text-[#16A34A]">
                  GST Invoice ✓
                </span>
              </div>
              <div className="rounded-lg bg-white border border-[#242124]/12 p-3 flex flex-col gap-2.5">
                <div className="relative h-1.5 w-full rounded-full bg-[#242124]/10 overflow-hidden">
                  <motion.div
                    animate={{ width: ['25%', '75%', '100%', '25%'] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full rounded-full bg-[#DB0F27]"
                  />
                </div>
                <div className="flex justify-between font-mono text-[9px] text-[#5D575D]">
                  <span className="text-[#242124] font-semibold">Placed</span>
                  <span className="text-[#242124] font-semibold">Packed</span>
                  <span className="text-[#DB0F27] font-semibold">Shipped</span>
                  <span>Delivered</span>
                </div>
              </div>
              <div className="rounded-lg bg-[#FAF8F9] border border-[#242124]/10 px-2.5 py-1.5 font-mono text-[9px] text-[#5D575D] flex justify-between">
                <span>Courier Sync: Active</span>
                <span className="text-[#242124]">ETA: 2 Days</span>
              </div>
            </motion.div>
          )}

          {scene === 3 && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col justify-between gap-2"
            >
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white border border-[#242124]/10 p-2">
                  <div className="font-mono text-[9px] text-[#5D575D]">IN STOCK</div>
                  <div className="font-mono text-sm font-bold text-[#242124]">42 Units</div>
                </div>
                <div className="rounded-lg bg-white border border-[#DB0F27]/30 p-2">
                  <div className="font-mono text-[9px] text-[#DB0F27]">COUPON</div>
                  <div className="font-mono text-sm font-bold text-[#242124]">FLAT20 ✓</div>
                </div>
              </div>
              <div className="flex-1 rounded-lg bg-white border border-[#242124]/10 p-2 flex items-end gap-1.5">
                {[35, 52, 46, 68, 60, 85, 96].map((h, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ height: '20%' }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.7, delay: idx * 0.08, ease: 'easeOut' }}
                    className={`flex-1 rounded-t ${
                      idx === 6 ? 'bg-[#DB0F27]' : 'bg-[#242124]/20'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Mini Scene Tabs */}
      <div className="flex items-center justify-center gap-1 pt-1 border-t border-[#242124]/8">
        {ECOMMERCE_SCENES.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setScene(idx)}
            className={`px-2 py-0.5 rounded-full font-mono text-[9px] transition-colors ${
              scene === idx
                ? 'bg-[#DB0F27] text-white'
                : 'text-[#5D575D] hover:text-[#242124]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

/* 6. WordPress Development: 4-in-1 Animated Showcase */
const WORDPRESS_SCENES = ['Editor', 'Publish', 'Plugins', 'Security'] as const;

const WordPressInfographic: React.FC = () => {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % WORDPRESS_SCENES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-between gap-2">
      {/* Main Animated Scene Stage */}
      <div className="relative flex-1 overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <motion.div
              key="wp-editor"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col justify-between gap-1.5"
            >
              <div className="flex items-center justify-between bg-white border border-[#242124]/10 rounded-lg px-2.5 py-1">
                <span className="font-mono text-[9px] text-[#5D575D]">GUTENBERG // BLOCKS</span>
                <span className="font-mono text-[9px] text-[#DB0F27]">+ Add Block</span>
              </div>
              {['Heading Block', 'Image Gallery', 'CTA Button'].map((block, idx) => (
                <motion.div
                  key={block}
                  animate={{
                    borderColor: [
                      'rgba(36,33,36,0.12)',
                      'rgba(219,15,39,0.55)',
                      'rgba(36,33,36,0.12)',
                    ],
                  }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.6 }}
                  className="rounded-lg bg-white border px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px] text-[#242124]"
                >
                  <span>⋮⋮ {block}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DB0F27]" />
                </motion.div>
              ))}
            </motion.div>
          )}

          {scene === 1 && (
            <motion.div
              key="wp-publish"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col justify-between gap-2"
            >
              <div className="rounded-lg bg-white border border-[#242124]/12 p-2.5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-[#5D575D]">NEW BLOG POST</span>
                  <motion.span
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="px-2 py-0.5 rounded-full bg-[#DB0F27] text-white font-mono text-[9px]"
                  >
                    Publish ↗
                  </motion.span>
                </div>
                <div className="h-2.5 w-3/4 rounded bg-[#242124]/75" />
                <div className="h-2 w-1/2 rounded bg-[#242124]/20" />
              </div>
              <div className="rounded-lg bg-[#16A34A]/10 border border-[#16A34A]/25 px-3 py-1.5 flex items-center justify-between font-mono text-[10px] text-[#16A34A]">
                <span>✓ Published Live</span>
                <span>SEO Ready</span>
              </div>
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key="wp-plugins"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full grid grid-cols-2 gap-2"
            >
              {['WooCommerce', 'Elementor', 'Yoast SEO', 'WP Cache'].map((plugin, idx) => (
                <div
                  key={plugin}
                  className="rounded-lg bg-white border border-[#242124]/10 p-2 flex items-center justify-between font-mono text-[9px] text-[#242124]"
                >
                  <span>{plugin}</span>
                  <motion.span
                    animate={{ backgroundColor: ['#D4CED4', '#16A34A', '#16A34A'] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.4 }}
                    className="w-2 h-2 rounded-full"
                  />
                </div>
              ))}
            </motion.div>
          )}

          {scene === 3 && (
            <motion.div
              key="wp-security"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex flex-col justify-between gap-2"
            >
              {[
                { label: 'SSL Certificate', status: 'Active ✓' },
                { label: 'Firewall Guard', status: 'Protected' },
                { label: 'Auto Backup', status: 'Today ✓' },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.15 }}
                  className="rounded-lg bg-white border border-[#242124]/10 px-3 py-1.5 flex items-center justify-between font-mono text-[9px]"
                >
                  <span className="text-[#5D575D]">{item.label}</span>
                  <span className="text-[#16A34A] font-semibold">{item.status}</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Mini Scene Tabs */}
      <div className="flex items-center justify-center gap-1 pt-1 border-t border-[#242124]/8">
        {WORDPRESS_SCENES.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setScene(idx)}
            className={`px-2 py-0.5 rounded-full font-mono text-[9px] transition-colors ${
              scene === idx
                ? 'bg-[#DB0F27] text-white'
                : 'text-[#5D575D] hover:text-[#242124]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

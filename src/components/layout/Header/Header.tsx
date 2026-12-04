import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DotMatrixArrow } from '../../shared/DotMatrixArrow';
import { NAV_LINKS } from '../../../constants/navigation';

interface HeaderProps {
  onOpenInquiry?: () => void;
  onNavigate?: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenInquiry, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'DE'>('EN');

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const navLinks = NAV_LINKS;

  return (
    <>
      {/* Top Editorial Utility Bar with Integrated Navigation (Fixed Top) */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full px-5 sm:px-12 lg:px-20 py-4 flex items-center justify-between gap-4 text-[#242124] bg-[#FAF8F9]/90 backdrop-blur-md border-b border-[#242124]/[0.07]">
        {/* Left: RubySoft Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('/');
            }
          }}
          className="group flex items-center gap-3.5 focus:outline-none shrink-0"
        >
          <div className="relative h-10 px-2.5 rounded-lg bg-white border border-[#242124]/10 flex items-center justify-center overflow-hidden shadow-xs group-hover:border-[#DB0F27] transition-all duration-300">
            <img
              src="/rubysoft.png"
              alt="RubySoft"
              className="h-6 w-auto object-contain"
            />
          </div>
        </a>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/90 border border-[#242124]/10 shadow-2xs"
        >
          {navLinks.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (onNavigate && window.location.pathname !== '/') {
                  e.preventDefault();
                  onNavigate('/');
                  setTimeout(() => {
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className="px-4 py-1.5 rounded-full text-xs font-medium text-[#5D575D] hover:text-[#242124] hover:bg-[#242124]/[0.06] transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Contact Us Button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            onMouseMove={handleMouseMove}
            className="btn-halftone-cta group flex items-center gap-2 rounded-full bg-[#DB0F27] text-white hover:text-[#242124] px-5 py-2.5 text-xs sm:text-sm font-medium tracking-sub transition-colors duration-300"
          >
            <span>Contact Us</span>
            <DotMatrixArrow
              activeColor="currentColor"
              dimColor="rgba(255,255,255,0.28)"
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Staggered Light Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 50% 92%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 50% 92%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 50% 92%)' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 dot-matrix-light flex flex-col justify-between px-6 sm:px-16 lg:px-28 py-12 text-[#242124]"
          >
            <div className="flex items-center justify-between border-b border-[#242124]/10 pb-6">
              <div className="flex items-center gap-3">
                <img
                  src="/rubysoft.png"
                  alt="RubySoft"
                  className="h-7 w-auto object-contain"
                />
                <span className="font-mono text-xs text-[#5D575D]">
                  NAVIGATION // RBY-OS v4.2
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs text-[#5D575D] hover:text-[#242124] border border-[#242124]/15 bg-white rounded-full px-4 py-1.5"
              >
                ESC / CLOSE ×
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 my-auto py-8">
              <div className="lg:col-span-7 flex flex-col gap-3">
                {navLinks.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + idx * 0.06,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-baseline gap-5 py-2 text-4xl sm:text-6xl font-medium tracking-display text-[#242124]/80 hover:text-[#242124] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#DB0F27] opacity-80 group-hover:opacity-100">
                      /{item.badge}
                    </span>
                    <span className="editorial-underline">{item.label}</span>
                    <DotMatrixArrow
                      size={22}
                      activeColor="#DB0F27"
                      className="opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                    />
                  </motion.a>
                ))}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-end border-t lg:border-t-0 lg:border-l border-[#242124]/10 pt-8 lg:pt-0 lg:pl-12">
                <div className="rounded-2xl bg-white border border-[#242124]/10 p-6 mb-6 shadow-md">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-[#3EE08A] animate-pulse" />
                    <span className="font-mono text-xs text-[#5D575D]">
                      SPRINT AVAILABILITY // Q4
                    </span>
                  </div>
                  <p className="text-xl font-medium tracking-heading text-[#242124] mb-2">
                    Your working AI-native product prototype is 7 days away.
                  </p>
                  <p className="text-sm text-[#5D575D] mb-5">
                    Skip the 6-month discovery deck. Pair directly with principal RubySoft product engineers.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenInquiry?.();
                    }}
                    className="w-full rounded-full bg-[#DB0F27] hover:bg-[#FF2A44] text-white font-medium text-sm py-3 px-6 flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Book a 7-Day Prototype Sprint</span>
                    <DotMatrixArrow activeColor="#FFFFFF" />
                  </button>
                </div>

                <div className="flex items-center justify-between font-mono text-xs text-[#5D575D]">
                  <span>INFO@RUBYSOFT.IN</span>
                  <span>BERLIN · SAN FRANCISCO · BENGALURU</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#242124]/10 pt-4 flex items-center justify-between text-xs text-[#5D575D] font-mono">
              <span>© 2026 RUBYSOFT ENGINEERING STUDIO</span>
              <span>COLOR PROFILE: #DB0F27 // #242124</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

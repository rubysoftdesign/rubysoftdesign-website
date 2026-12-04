import React from 'react';
import { InteractiveDotCanvas } from '../../shared/InteractiveDotCanvas';
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
  onNavigate?: (path: string) => void;
  hideFooterCta?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  onNavigate,
  hideFooterCta = false,
}) => {
  return (
    <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden dot-matrix-light text-[#242124] selection:bg-[#DB0F27] selection:text-white">
      {/* Unified Interactive Dot-Matrix Canvas Across All Sections */}
      <InteractiveDotCanvas mode="light" className="!fixed inset-0 z-0 opacity-85" />

      {/* Top Utility Bar + Integrated Navigation */}
      <Header
        onNavigate={onNavigate}
        onOpenInquiry={onNavigate ? () => onNavigate('/contact') : undefined}
      />

      {/* Main Editorial Content Flow */}
      <main className="relative z-10 pt-[73px]">{children}</main>

      {/* Global Closing CTA + Footer */}
      <Footer
        hideCta={hideFooterCta}
        onOpenInquiry={onNavigate ? () => onNavigate('/contact') : undefined}
      />
    </div>
  );
};

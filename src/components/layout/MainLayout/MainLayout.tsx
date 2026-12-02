import React from 'react';
import { InteractiveDotCanvas } from '../../shared/InteractiveDotCanvas';
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden dot-matrix-light text-[#242124] selection:bg-[#DB0F27] selection:text-white">
      {/* Unified Interactive Dot-Matrix Canvas Across All Sections */}
      <InteractiveDotCanvas mode="light" className="!fixed inset-0 z-0 opacity-85" />

      {/* Top Utility Bar + Integrated Navigation */}
      <Header />

      {/* Main Editorial Content Flow */}
      <main className="relative z-10 pt-[73px]">{children}</main>

      {/* Global Closing CTA + Footer */}
      <Footer />
    </div>
  );
};

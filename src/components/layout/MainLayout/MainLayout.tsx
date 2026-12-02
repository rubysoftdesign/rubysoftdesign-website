import React from 'react';
import { InteractiveDotCanvas } from '../../shared/InteractiveDotCanvas';
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';
import { InquiryModal } from '../../modals/InquiryModal';

interface MainLayoutProps {
  children: React.ReactNode;
  inquiryOpen: boolean;
  onOpenInquiry: () => void;
  onCloseInquiry: () => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  inquiryOpen,
  onOpenInquiry,
  onCloseInquiry,
}) => {
  return (
    <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden dot-matrix-light text-[#242124] selection:bg-[#DB0F27] selection:text-white">
      {/* Unified Interactive Dot-Matrix Canvas Across All Sections */}
      <InteractiveDotCanvas mode="light" className="!fixed inset-0 z-0 opacity-85" />

      {/* Top Utility Bar + Integrated Navigation */}
      <Header onOpenInquiry={onOpenInquiry} />

      {/* Main Editorial Content Flow */}
      <main className="relative z-10 pt-[73px]">{children}</main>

      {/* Global Closing CTA + Footer */}
      <Footer onOpenInquiry={onOpenInquiry} />

      {/* Interactive Sprint Inquiry Modal */}
      <InquiryModal isOpen={inquiryOpen} onClose={onCloseInquiry} />
    </div>
  );
};

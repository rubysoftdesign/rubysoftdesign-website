import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { PriceCapSection } from './components/PriceCapSection';
import { WhyChooseMeSection } from './components/WhyChooseMeSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ClosingSections } from './components/ClosingSections';
import { InquiryModal } from './components/InquiryModal';
import { InteractiveDotCanvas } from './components/InteractiveDotCanvas';

export function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden dot-matrix-light text-[#242124] selection:bg-[#DB0F27] selection:text-white">
      {/* Unified Hero Interactive Dot-Matrix Canvas Across All Sections */}
      <InteractiveDotCanvas mode="light" className="!fixed inset-0 z-0 opacity-85" />

      {/* Top Utility Bar + Integrated Navigation */}
      <Navigation onOpenInquiry={() => setInquiryOpen(true)} />

      {/* Main Editorial Content Flow */}
      <main className="relative z-10 pt-[73px]">
        {/* Hero Stage + 5 Service Infographic Sections */}
        <HeroSection onOpenInquiry={() => setInquiryOpen(true)} />

        {/* Transparent ₹10,000 Price Cap LED Section */}
        <PriceCapSection onOpenInquiry={() => setInquiryOpen(true)} />

        {/* Why Choose Me: 3-Card Bento Grid */}
        <WhyChooseMeSection onOpenInquiry={() => setInquiryOpen(true)} />

        {/* Our Working Process: 5-Step Flow */}
        <HowItWorksSection onOpenInquiry={() => setInquiryOpen(true)} />

        {/* Tech Stack, FAQ & Final CTA + Footer */}
        <ClosingSections onOpenInquiry={() => setInquiryOpen(true)} />
      </main>

      {/* Interactive Sprint Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}

export default App;

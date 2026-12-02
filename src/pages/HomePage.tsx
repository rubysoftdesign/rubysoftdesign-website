import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout/MainLayout';
import { HeroSection } from '../sections/home/HeroSection';
import { PriceCapSection } from '../sections/home/PriceCapSection';
import { WhyChooseMeSection } from '../sections/home/WhyChooseMeSection';
import { HowItWorksSection } from '../sections/home/HowItWorksSection';
import { FaqSection } from '../sections/home/FaqSection';

export const HomePage: React.FC = () => {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const openInquiry = () => setInquiryOpen(true);
  const closeInquiry = () => setInquiryOpen(false);

  return (
    <MainLayout
      inquiryOpen={inquiryOpen}
      onOpenInquiry={openInquiry}
      onCloseInquiry={closeInquiry}
    >
      {/* Hero Stage + 5 Service Infographic Sections */}
      <HeroSection onOpenInquiry={openInquiry} />

      {/* Transparent ₹10,000 Price Cap LED Section */}
      <PriceCapSection onOpenInquiry={openInquiry} />

      {/* Why Choose Me: 3-Card Bento Grid */}
      <WhyChooseMeSection onOpenInquiry={openInquiry} />

      {/* Our Working Process: 5-Step Flow */}
      <HowItWorksSection onOpenInquiry={openInquiry} />

      {/* Interactive FAQ Accordion */}
      <FaqSection />
    </MainLayout>
  );
};

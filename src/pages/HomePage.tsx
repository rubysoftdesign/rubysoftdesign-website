import React from 'react';
import { MainLayout } from '../components/layout/MainLayout/MainLayout';
import { HeroSection } from '../sections/home/HeroSection';
import { PriceCapSection } from '../sections/home/PriceCapSection';
import { WhyChooseMeSection } from '../sections/home/WhyChooseMeSection';
import { HowItWorksSection } from '../sections/home/HowItWorksSection';
import { FaqSection } from '../sections/home/FaqSection';

export const HomePage: React.FC = () => {
  return (
    <MainLayout>
      {/* Hero Stage + Service Infographic Sections */}
      <HeroSection />

      {/* Transparent ₹10,000 Price Cap LED Section */}
      <PriceCapSection />

      {/* Why Choose Me: Bento Grid */}
      <WhyChooseMeSection />

      {/* Our Working Process: 5-Step Flow */}
      <HowItWorksSection />

      {/* Interactive FAQ Accordion */}
      <FaqSection />
    </MainLayout>
  );
};

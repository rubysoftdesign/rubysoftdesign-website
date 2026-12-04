import React from 'react';
import { MainLayout } from '../components/layout/MainLayout/MainLayout';
import { HeroSection } from '../sections/home/HeroSection';
import { PriceCapSection } from '../sections/home/PriceCapSection';
import { WhyChooseMeSection } from '../sections/home/WhyChooseMeSection';
import { HowItWorksSection } from '../sections/home/HowItWorksSection';
import { FaqSection } from '../sections/home/FaqSection';

interface HomePageProps {
  onNavigate?: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const goToContact = onNavigate ? () => onNavigate('/contact') : undefined;

  return (
    <MainLayout onNavigate={onNavigate}>
      {/* Hero Stage + Service Infographic Sections */}
      <HeroSection onOpenInquiry={goToContact} />

      {/* Transparent ₹10,000 Price Cap LED Section */}
      <PriceCapSection onOpenInquiry={goToContact} />

      {/* Why Choose Me: Bento Grid */}
      <WhyChooseMeSection onOpenInquiry={goToContact} />

      {/* Our Working Process: 5-Step Flow */}
      <HowItWorksSection onOpenInquiry={goToContact} />

      {/* Interactive FAQ Accordion */}
      <FaqSection />
    </MainLayout>
  );
};

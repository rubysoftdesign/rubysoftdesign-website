import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { LedHardwareBoard } from '../../components/shared/LedHardwareBoard';
import { TextReveal } from '../../components/shared/TextReveal';
import { DotMatrixArrow } from '../../components/shared/DotMatrixArrow';

interface PricingTier {
  id: string;
  tag: string;
  title: string;
  price: number;
  carePrice: string;
  description: string;
  features: string[];
  featured?: boolean;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'business-website',
    tag: '01 // STARTER',
    title: 'Business Website',
    price: 4999,
    carePrice: '₹299/mo',
    description:
      'High-converting company websites, landing pages, and brand portfolios.',
    features: [
      'Custom responsive design',
      'Fast SEO-ready performance',
      'WhatsApp & lead integration',
      'Full source code ownership',
    ],
  },
  {
    id: 'ecommerce-store',
    tag: '02 // POPULAR',
    title: 'E-commerce Store',
    price: 7999,
    carePrice: '₹599/mo',
    description:
      'Complete online stores with product catalogs, cart, and order management.',
    features: [
      'Product catalog & categories',
      'Shopping cart & checkout flow',
      'Order & inventory dashboard',
      'Mobile-first storefront UI',
    ],
  },
  {
    id: 'web-applications',
    tag: '03 // FULL-STACK',
    title: 'Web Applications',
    price: 9999,
    carePrice: '₹799/mo',
    description:
      'Custom dashboards, SaaS tools, CRMs, and business workflow platforms.',
    features: [
      'Authentication & user roles',
      'Database & API architecture',
      'Admin & analytics dashboard',
      'Scalable cloud deployment',
    ],
  },
];

export const PriceCapSection: React.FC<{ onOpenInquiry?: () => void }> = ({
  onOpenInquiry,
}) => {
  return (
    <section
      id="price-cap"
      className="relative z-10 w-full py-24 sm:py-32 px-5 sm:px-12 lg:px-20 border-t border-[#242124]/10"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Section Heading */}
        <div className="max-w-[720px] mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124] mb-4">
            <TextReveal text="Simple, Transparent" highlightText="Pricing." />
          </h2>
          <p className="text-base sm:text-lg text-[#5D575D] leading-relaxed">
            <TextReveal
              text="Crystal-clear pricing with zero hidden fees, live preview before payment, and full code ownership."
              delay={0.65}
              charDelay={0.012}
            />
          </p>
        </div>

        {/* 3 Pricing Cards with LED Hardware Price Displays */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: -18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative rounded-[28px] bg-white/90 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                tier.featured
                  ? 'border-2 border-[#DB0F27]/45 shadow-[0_24px_60px_-18px_rgba(219,15,39,0.18)]'
                  : 'border border-[#242124]/12 shadow-[0_20px_50px_-20px_rgba(36,33,36,0.1)] hover:border-[#242124]/25'
              }`}
            >
              <div>
                {/* Top Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#5D575D]">
                    {tier.tag}
                  </span>
                  {tier.featured && (
                    <span className="rounded-full bg-[#DB0F27]/10 text-[#DB0F27] font-mono text-[10px] font-medium px-2.5 py-0.5 uppercase tracking-wider">
                      Most Popular
                    </span>
                  )}
                </div>

                {/* Plan Title */}
                <h3 className="text-2xl font-medium tracking-heading text-[#242124] mb-2">
                  {tier.title}
                </h3>
                <p className="text-sm text-[#5D575D] leading-relaxed mb-6">
                  {tier.description}
                </p>

                {/* LED Lights Price Display Inside Card */}
                <div className="mb-3">
                  <LedHardwareBoard
                    pattern="10000"
                    customPrice={tier.price}
                    size="sm"
                    tilt="none"
                  />
                </div>

                {/* Optional Care & Hosting Charge */}
                <div className="mb-6 flex items-center justify-between rounded-xl bg-[#FAF8F9] border border-[#242124]/10 px-3.5 py-2 font-mono text-xs">
                  <span className="text-[#5D575D]">Optional Care &amp; Hosting</span>
                  <span className="font-medium text-[#242124]">{tier.carePrice}</span>
                </div>

                {/* Feature List */}
                <ul className="space-y-2.5 mb-8">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#242124]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16A34A]/12 text-[#16A34A]">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card CTA */}
              <button
                type="button"
                onClick={onOpenInquiry}
                className={`btn-halftone-cta group w-full rounded-full px-6 py-3.5 text-sm font-medium tracking-sub inline-flex items-center justify-center gap-2 transition-colors duration-300 ${
                  tier.featured
                    ? 'bg-[#DB0F27] text-white hover:text-[#242124] shadow-[0_12px_28px_rgba(219,15,39,0.25)]'
                    : 'bg-[#242124] text-white hover:text-white'
                }`}
              >
                <span>Get Started</span>
                <DotMatrixArrow
                  activeColor="currentColor"
                  dimColor="rgba(255,255,255,0.28)"
                />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

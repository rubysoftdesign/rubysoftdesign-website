import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { LedHardwareBoard } from '../../components/shared/LedHardwareBoard';
import { TextReveal } from '../../components/shared/TextReveal';
import { DotMatrixArrow } from '../../components/shared/DotMatrixArrow';
import {
  PRICING_CATEGORIES,
  PRICING_INCLUDED,
  PRICING_ADDITIONAL_CHARGES,
} from '../../constants/pricing';

export const PriceCapSection: React.FC<{ onOpenInquiry?: () => void }> = ({
  onOpenInquiry,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<'website' | 'ecommerce'>('website');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({
    'wordpress-website': 'theme',
  });
  const activeCategory =
    PRICING_CATEGORIES.find((c) => c.id === activeCategoryId) ?? PRICING_CATEGORIES[0];

  return (
    <section
      id="price-cap"
      className="relative z-10 w-full py-24 sm:py-32 px-5 sm:px-12 lg:px-20 border-t border-[#242124]/10"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Section Heading */}
        <div className="max-w-[740px] mx-auto text-center mb-10">
          <div className="flex justify-center mb-4">
            <LedHardwareBoard pattern="heading-price" size="sm" frameless />
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-heading text-[#242124] mb-4">
            <TextReveal text="RubySoft" highlightText="Pricing Plans." />
          </h2>
          <p className="text-base sm:text-lg text-[#5D575D] leading-relaxed">
            <TextReveal
              text={activeCategory.subtitle}
              delay={0.55}
              charDelay={0.012}
            />
          </p>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center p-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#242124]/12 shadow-xs">
            {PRICING_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`relative px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-sub transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#DB0F27] text-white shadow-[0_8px_20px_rgba(219,15,39,0.25)]'
                      : 'text-[#5D575D] hover:text-[#242124]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12"
          >
            {activeCategory.plans.map((plan) => {
              const activeVariant = plan.variants?.find(
                (v) => v.id === (selectedVariants[plan.id] ?? plan.variants?.[0]?.id)
              );
              const displayPrice = activeVariant?.price ?? plan.price;
              const displayDescription = activeVariant?.description ?? plan.description;
              const displayFeatures = activeVariant?.features ?? plan.features;

              return (
              <div
                key={plan.id}
                className={`relative rounded-[28px] bg-white/90 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'border-2 border-[#DB0F27]/50 shadow-[0_24px_60px_-18px_rgba(219,15,39,0.18)]'
                    : 'border border-[#242124]/12 shadow-[0_20px_50px_-20px_rgba(36,33,36,0.08)] hover:border-[#242124]/25'
                }`}
              >
                <div>
                  {/* Top Badge + Optional Variant Switcher */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        plan.popular
                          ? 'bg-[#DB0F27]/10 text-[#DB0F27] font-semibold'
                          : 'bg-[#242124]/6 text-[#5D575D]'
                      }`}
                    >
                      {plan.badge ?? 'Standard'}
                    </span>
                    {plan.variants ? (
                      <div className="inline-flex items-center p-0.5 rounded-full bg-[#242124]/6 border border-[#242124]/10">
                        {plan.variants.map((variant) => {
                          const isSelected = activeVariant?.id === variant.id;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({
                                  ...prev,
                                  [plan.id]: variant.id,
                                }))
                              }
                              className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] transition-colors ${
                                isSelected
                                  ? 'bg-[#DB0F27] text-white'
                                  : 'text-[#5D575D] hover:text-[#242124]'
                              }`}
                            >
                              {variant.label}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      plan.priceSuffix && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#5D575D]">
                          Starting Price
                        </span>
                      )
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-medium tracking-heading text-[#242124] mb-2">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-[#5D575D] leading-relaxed mb-5">
                    {displayDescription}
                  </p>

                  {/* LED Hardware Price Board */}
                  <div className="mb-6">
                    <LedHardwareBoard
                      pattern="10000"
                      customPrice={displayPrice}
                      caption={plan.priceSuffix ? 'Starting from' : 'Fixed package'}
                      size="sm"
                      tilt="none"
                    />
                  </div>

                  {/* Feature List */}
                  <ul className="space-y-2 mb-8">
                    {displayFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#242124]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16A34A]/12 text-[#16A34A]">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA */}
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className={`btn-halftone-cta group w-full rounded-full px-6 py-3.5 text-sm font-medium tracking-sub inline-flex items-center justify-center gap-2 transition-colors duration-300 ${
                    plan.popular
                      ? 'bg-[#DB0F27] text-white hover:text-[#242124] shadow-[0_12px_28px_rgba(219,15,39,0.25)]'
                      : 'bg-[#242124] text-white hover:text-white'
                  }`}
                >
                  <span>Get a Quote</span>
                  <DotMatrixArrow
                    activeColor="currentColor"
                    dimColor="rgba(255,255,255,0.28)"
                  />
                </button>
              </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Additional Information & Payment Terms */}
        <div className="rounded-[24px] bg-white/85 backdrop-blur-md border border-[#242124]/12 p-6 sm:p-8 shadow-[0_18px_45px_-20px_rgba(36,33,36,0.08)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-6 border-b border-[#242124]/10">
            {/* Included with eligible plans */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#242124] font-semibold mb-3.5">
                Included with eligible plans
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PRICING_INCLUDED.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-[#5D575D]"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16A34A]/12 text-[#16A34A]">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Additional charges */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#242124] font-semibold mb-3.5">
                Additional charges
              </h4>
              <ul className="space-y-1.5">
                {PRICING_ADDITIONAL_CHARGES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#5D575D]"
                  >
                    <Info className="h-3.5 w-3.5 mt-1 shrink-0 text-[#DB0F27]/75" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Terms Bar */}
          <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#DB0F27] font-semibold">
              Payment Terms
            </span>
            <p className="text-sm text-[#242124] font-medium">
              40% advance · 30% after design approval · 30% before launch
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

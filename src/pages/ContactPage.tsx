import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Clock, ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout/MainLayout';
import { DotMatrixArrow } from '../components/shared/DotMatrixArrow';

const PROJECT_TYPES = [
  'Business Website',
  'Web Application',
  'Online Store',
  'CRM & Management System',
  'Other / Custom',
];

interface ContactPageProps {
  onNavigate?: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          projectType,
          message: message.trim(),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(result?.error || 'Something went wrong. Please try again.');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/');
    }
  };

  return (
    <MainLayout onNavigate={onNavigate} hideFooterCta>
      <section className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-12 lg:px-20 pt-10 pb-24">
        {/* Back to Home link */}
        <div className="mb-8">
          <a
            href="/"
            onClick={handleBackHome}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#5D575D] hover:text-[#242124] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO HOME</span>
          </a>
        </div>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[720px] mb-12"
        >
          <span className="inline-block rounded-full bg-white/90 border border-[#242124]/12 px-3.5 py-1 font-mono text-xs text-[#DB0F27] mb-4">
            CONTACT // RBY-INQ
          </span>
          <h1 className="text-[36px] sm:text-[52px] font-medium leading-[1.06] tracking-display text-[#242124]">
            Let&apos;s Build Your{' '}
            <span className="text-[#DB0F27]">Next Project</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5D575D] leading-relaxed">
            Tell us about your idea, timeline, and goals. We&apos;ll get back to
            you with a clear plan and transparent pricing.
          </p>
        </motion.div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Contact Info & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="rounded-2xl bg-white/90 border border-[#242124]/10 p-6 shadow-2xs">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#DB0F27]/10 text-[#DB0F27] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#5D575D] uppercase">
                    Email Us
                  </p>
                  <a
                    href="mailto:info@rubysoft.in"
                    className="mt-1 block text-base font-medium text-[#242124] hover:text-[#DB0F27] transition-colors"
                  >
                    info@rubysoft.in
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 border border-[#242124]/10 p-6 shadow-2xs">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#DB0F27]/10 text-[#DB0F27] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#5D575D] uppercase">
                    Response Time
                  </p>
                  <p className="mt-1 text-base font-medium text-[#242124]">
                    Within 24 Hours
                  </p>
                  <p className="mt-1 text-sm text-[#5D575D]">
                    Direct communication with our engineering team—no sales
                    middlemen.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 border border-[#242124]/10 p-6 shadow-2xs">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#DB0F27]/10 text-[#DB0F27] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#5D575D] uppercase">
                    Transparent Pricing
                  </p>
                  <p className="mt-1 text-base font-medium text-[#242124]">
                    ₹10,000 Price Cap
                  </p>
                  <p className="mt-1 text-sm text-[#5D575D]">
                    Clear scope, zero hidden fees, and fast AI-powered delivery.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl bg-white border border-[#242124]/10 p-6 sm:p-8 shadow-xs"
          >
            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-[#DB0F27]/10 text-[#DB0F27] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-medium text-[#242124]">
                  Message Received
                </h2>
                <p className="mt-2 max-w-md text-sm sm:text-base text-[#5D575D]">
                  Thanks, <span className="font-medium text-[#242124]">{name}</span>!
                  We&apos;ve received your inquiry for{' '}
                  <span className="font-medium text-[#242124]">{projectType}</span>{' '}
                  and will reply to <span className="font-medium text-[#242124]">{email}</span>{' '}
                  within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-8 rounded-full border border-[#242124]/15 px-5 py-2 text-xs font-mono text-[#242124] hover:border-[#DB0F27] hover:text-[#DB0F27] transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-[#5D575D] uppercase mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-[#242124]/15 bg-[#FAF8F9] px-4 py-3 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:border-[#DB0F27] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-[#5D575D] uppercase mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@company.com"
                      className="w-full rounded-xl border border-[#242124]/15 bg-[#FAF8F9] px-4 py-3 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:border-[#DB0F27] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-xs text-[#5D575D] uppercase mb-2"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-[#242124]/15 bg-[#FAF8F9] px-4 py-3 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:border-[#DB0F27] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <span className="block font-mono text-xs text-[#5D575D] uppercase mb-2">
                    What are you looking to build?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-all ${
                            active
                              ? 'bg-[#DB0F27] text-white border-[#DB0F27]'
                              : 'bg-[#FAF8F9] text-[#5D575D] border-[#242124]/12 hover:border-[#242124]/30 hover:text-[#242124]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-[#5D575D] uppercase mb-2"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project, key features, or any reference websites..."
                    className="w-full rounded-xl border border-[#242124]/15 bg-[#FAF8F9] px-4 py-3 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:border-[#DB0F27] focus:bg-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-[#DB0F27]/30 bg-[#DB0F27]/5 px-4 py-3 text-xs sm:text-sm text-[#DB0F27]">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-halftone-cta group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#DB0F27] text-white hover:text-[#242124] disabled:opacity-60 disabled:cursor-not-allowed px-7 py-3.5 text-sm font-medium tracking-sub transition-colors duration-300"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <DotMatrixArrow
                      activeColor="currentColor"
                      dimColor="rgba(255,255,255,0.28)"
                    />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

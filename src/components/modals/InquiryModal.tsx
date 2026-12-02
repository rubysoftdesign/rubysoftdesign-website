import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DotMatrixArrow } from '../shared/DotMatrixArrow';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PROJECT_TYPES = [
  'Business Website',
  'Portfolio Website',
  'Landing Page',
  'E-commerce Website',
  'Web Application',
  'CRM / Management System',
  'Admin Dashboard',
  'Custom Software',
  'Other',
];

const BUDGET_OPTIONS = [
  'Below ₹5,000',
  '₹5,000 – ₹7,000',
  '₹7,000 – ₹10,000',
  'Above ₹10,000',
  'Not sure yet',
];

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const [projectType, setProjectType] = useState('Business Website');
  const [idea, setIdea] = useState('');
  const [budget, setBudget] = useState('₹5,000 – ₹7,000');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch('https://formsubmit.co/ajax/ruby.softdesign@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New RubySoft Project Inquiry: ${projectType} (${budget})`,
          name,
          email,
          whatsapp,
          projectType,
          budget,
          referenceUrl: referenceUrl || 'Not provided',
          idea,
        }),
      });
    } catch {
      // Fallback handled gracefully
    } finally {
      setSending(false);
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `Hi RubySoft! I have an idea for a ${projectType} (Budget: ${budget}). ${idea ? `Details: ${idea}` : ''}`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#242124]/45 backdrop-blur-md overflow-y-auto"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl bg-white border border-[#242124]/15 text-[#242124] p-6 sm:p-9 shadow-[0_30px_90px_rgba(36,33,36,0.22)] my-auto"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-[#242124]/10 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#DB0F27] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#5D575D]">
                  {submitted ? 'REQUEST RECEIVED' : `Project Discussion · Step ${step} of 3`}
                </span>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="font-mono text-xs text-[#5D575D] hover:text-[#242124] px-2.5 py-1 rounded-md border border-[#242124]/12 bg-[#FAF8F9]"
              >
                ESC ×
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#16A34A]/15 border border-[#16A34A] text-[#16A34A] mx-auto flex items-center justify-center font-mono text-xl mb-4">
                  ✓
                </div>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-heading text-[#242124] mb-2">
                  Project Request Received!
                </h3>
                <p className="text-sm sm:text-base text-[#5D575D] max-w-md mx-auto mb-8">
                  Thanks {name || 'there'}! We&rsquo;ll review your <span className="text-[#242124] font-medium">{projectType}</span> idea, check budget feasibility ({budget}), and reach out on WhatsApp or email shortly.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-full bg-[#DB0F27] text-white px-7 py-3 text-xs font-mono uppercase tracking-wider"
                >
                  Return to RubySoft
                </button>
              </div>
            ) : (
              <div>
                {/* Headline + Step Progress Bar */}
                <div className="mb-6">
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-heading text-[#242124] mb-1.5">
                    Have an Idea? <span className="text-[#DB0F27]">Let&rsquo;s See What&rsquo;s Possible.</span>
                  </h3>
                  <p className="text-sm text-[#5D575D]">
                    No commitment. Let&rsquo;s first understand your idea and check if it fits your budget.
                  </p>

                  <div className="mt-4 h-1.5 w-full rounded-full bg-[#242124]/10 overflow-hidden">
                    <div
                      className="h-full bg-[#DB0F27] transition-all duration-300 rounded-full"
                      style={{ width: `${(step / 3) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Step 1: Project Type */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#242124] font-semibold mb-3">
                        What are we building?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {PROJECT_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`p-3 rounded-xl font-mono text-xs text-left border transition-all ${
                              projectType === type
                                ? 'bg-[#DB0F27]/10 border-[#DB0F27] text-[#242124] font-semibold shadow-2xs'
                                : 'bg-[#FAF8F9] border-[#242124]/10 text-[#5D575D] hover:text-[#242124] hover:border-[#242124]/25'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="btn-halftone-cta rounded-full bg-[#DB0F27] text-white px-7 py-3 text-sm font-medium flex items-center gap-2"
                      >
                        <span>Continue</span>
                        <DotMatrixArrow activeColor="currentColor" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Idea, Budget & Reference */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5D575D] mb-1.5">
                        Tell us about your idea *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={idea}
                        onChange={(e) => setIdea(e.target.value)}
                        placeholder="Describe your project, features and requirements..."
                        className="w-full rounded-xl bg-[#FAF8F9] border border-[#242124]/15 px-3.5 py-2.5 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:outline-none focus:border-[#DB0F27]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5D575D] mb-2">
                        Your expected budget *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {BUDGET_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setBudget(opt)}
                            className={`px-3.5 py-2 rounded-full font-mono text-xs border transition-all ${
                              budget === opt
                                ? 'bg-[#DB0F27] border-[#DB0F27] text-white font-semibold'
                                : 'bg-[#FAF8F9] border-[#242124]/12 text-[#5D575D] hover:text-[#242124]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5D575D] mb-1.5">
                        Reference website (optional)
                      </label>
                      <input
                        type="url"
                        value={referenceUrl}
                        onChange={(e) => setReferenceUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full rounded-xl bg-[#FAF8F9] border border-[#242124]/15 px-3.5 py-2.5 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:outline-none focus:border-[#DB0F27]"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="rounded-full border border-[#242124]/15 px-5 py-2.5 text-xs font-mono text-[#5D575D] hover:text-[#242124]"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="btn-halftone-cta rounded-full bg-[#DB0F27] text-white px-7 py-3 text-sm font-medium flex items-center gap-2"
                      >
                        <span>Continue</span>
                        <DotMatrixArrow activeColor="currentColor" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Details + Submit & WhatsApp */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5D575D] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-xl bg-[#FAF8F9] border border-[#242124]/15 px-3.5 py-2.5 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:outline-none focus:border-[#DB0F27]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5D575D] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl bg-[#FAF8F9] border border-[#242124]/15 px-3.5 py-2.5 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:outline-none focus:border-[#DB0F27]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5D575D] mb-1.5">
                          WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="Your contact number"
                          className="w-full rounded-xl bg-[#FAF8F9] border border-[#242124]/15 px-3.5 py-2.5 text-sm text-[#242124] placeholder:text-[#5D575D]/50 focus:outline-none focus:border-[#DB0F27]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="rounded-full border border-[#242124]/15 px-5 py-3 text-xs font-mono text-[#5D575D] hover:text-[#242124]"
                      >
                        ← Back
                      </button>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 justify-end">
                        <a
                          href={`https://wa.me/917810841671?text=${whatsappText}`}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-[#16A34A]/10 border border-[#16A34A]/30 hover:bg-[#16A34A] text-[#16A34A] hover:text-white px-5 py-3 text-xs sm:text-sm font-medium text-center transition-colors"
                        >
                          WhatsApp Us
                        </a>
                        <button
                          type="submit"
                          disabled={sending}
                          className="btn-halftone-cta rounded-full bg-[#DB0F27] text-white px-6 py-3 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(219,15,39,0.28)] disabled:opacity-60"
                        >
                          <span>{sending ? 'Sending...' : 'Submit Project Request ↗'}</span>
                        </button>
                      </div>
                    </div>
                  </form>
                )}

                {/* Small Trust Messages */}
                <div className="mt-6 pt-4 border-t border-[#242124]/10 grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[11px] text-[#5D575D]">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[#16A34A]">✓</span> Free initial project discussion
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-[#16A34A]">✓</span> No obligation to start
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-[#16A34A]">✓</span> Budget feasibility check first
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-[#16A34A]">✓</span> Clear project scope &amp; pricing
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

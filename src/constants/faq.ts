export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'Is ₹10,000 really the maximum price?',
    a: 'Yes. Every accepted project—whether a business website, web app, CRM, or e-commerce store—is capped at ₹10,000 (typically ₹5,000–₹9,999) with zero hidden fees.',
  },
  {
    q: 'Do I have to pay anything upfront?',
    a: 'No. You review the completed website or web app on a live preview link, request any refinements, and pay only after you are 100% satisfied.',
  },
  {
    q: 'Do I own the source code and domain?',
    a: 'Yes, 100%. Once approved, you receive full ownership of the clean source code, repository, hosting setup, and all project assets.',
  },
  {
    q: 'How fast can you deliver?',
    a: 'Most business websites and web applications are delivered in 5 to 7 days, with a live preview ready within the first few days.',
  },
];

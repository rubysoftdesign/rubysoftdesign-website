export interface NavLinkItem {
  label: string;
  href: string;
  badge: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#hero', badge: '01' },
  { label: 'Services', href: '#services', badge: '02' },
  { label: 'Price Cap', href: '#price-cap', badge: '03' },
  { label: 'Why RubySoft', href: '#why-rubysoft', badge: '04' },
  { label: 'Process', href: '#how-it-works', badge: '05' },
  { label: 'FAQ', href: '#faq', badge: '06' },
];

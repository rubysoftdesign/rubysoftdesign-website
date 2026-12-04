export interface PricingPlanVariant {
  id: string;
  label: string;
  price: number;
  description: string;
  features: string[];
}

export interface PricingPlan {
  id: string;
  title: string;
  badge?: string;
  popular?: boolean;
  price: number;
  priceSuffix?: string;
  description: string;
  features: string[];
  variants?: PricingPlanVariant[];
}

export interface PricingCategory {
  id: 'website' | 'ecommerce';
  label: string;
  subtitle: string;
  plans: PricingPlan[];
}

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: 'website',
    label: 'Website Development',
    subtitle: 'Choose the right website solution for your business.',
    plans: [
      {
        id: 'wordpress-website',
        title: 'WordPress Website',
        badge: 'Theme / Custom',
        price: 9999,
        description:
          'Perfect for small businesses looking for an affordable website.',
        features: [
          'WordPress installation and setup',
          'Ready-made theme installation',
          'Up to 5 pages',
          'Basic theme customisation',
          'Mobile responsive design',
          'Contact form',
          'WhatsApp integration',
          'Basic SEO setup',
          'SSL certificate',
          '30 days technical support',
        ],
        variants: [
          {
            id: 'theme',
            label: 'Theme',
            price: 9999,
            description:
              'Perfect for small businesses looking for an affordable website.',
            features: [
              'WordPress installation and setup',
              'Ready-made theme installation',
              'Up to 5 pages',
              'Basic theme customisation',
              'Mobile responsive design',
              'Contact form',
              'WhatsApp integration',
              'Basic SEO setup',
              'SSL certificate',
              '30 days technical support',
            ],
          },
          {
            id: 'custom',
            label: 'Custom',
            price: 14999,
            description:
              'A bespoke WordPress design tailored to your brand and layout needs.',
            features: [
              'Custom WordPress theme design',
              'Elementor / Gutenberg custom blocks',
              'Up to 8 pages',
              'Tailored layouts and sections',
              'Mobile responsive design',
              'Contact form & WhatsApp integration',
              'On-page SEO optimisation',
              'SSL certificate & security setup',
              '45 days technical support',
            ],
          },
        ],
      },
      {
        id: 'professional-website',
        title: 'Professional Website',
        badge: 'Popular',
        popular: true,
        price: 15999,
        description:
          'For businesses that need a unique, professional online presence.',
        features: [
          'Customised website design',
          'WordPress or modern web technologies',
          'Up to 8 pages',
          'Custom layouts and sections',
          'Advanced theme customisation',
          'Responsive design',
          'Animations and interactions',
          'Contact forms and WhatsApp',
          'Basic SEO optimisation',
          'Google Analytics setup',
          '1-year free domain',
          '3-year free hosting',
          '60 days technical support',
        ],
      },
      {
        id: 'advanced-website',
        title: 'Advanced Website',
        badge: 'Custom',
        price: 29999,
        priceSuffix: '+',
        description:
          'For businesses requiring advanced features and custom functionality.',
        features: [
          'Fully custom website development',
          'React / Next.js / Laravel / PHP',
          'Dynamic pages and content management',
          'Custom functionality',
          'Admin dashboard, where required',
          'Database integration',
          'API integration',
          'Advanced animations',
          'Performance optimisation',
          'Advanced SEO structure',
          'SSL certificate',
          '90 days technical support',
        ],
      },
    ],
  },
  {
    id: 'ecommerce',
    label: 'E-commerce Development',
    subtitle: 'Choose the right platform to start and grow your online store.',
    plans: [
      {
        id: 'woocommerce-store',
        title: 'WooCommerce Store',
        badge: 'WordPress-based',
        price: 14999,
        description: 'An affordable online store powered by WordPress.',
        features: [
          'WordPress and WooCommerce setup',
          'Ready-made e-commerce theme',
          'Up to 20 products added',
          'Product categories',
          'Shopping cart and checkout',
          'Payment gateway integration',
          'Basic shipping configuration',
          'Inventory and order management',
          'Mobile responsive design',
          'Basic SEO setup',
          '30 days technical support',
        ],
      },
      {
        id: 'shopify-store',
        title: 'Shopify Store',
        badge: 'Popular',
        popular: true,
        price: 24999,
        description: 'A professional online store powered by Shopify.',
        features: [
          'Shopify store setup',
          'Premium or selected theme setup',
          'Customised storefront',
          'Up to 100 products added',
          'Product variations and collections',
          'Payment gateway integration',
          'Cart and checkout configuration',
          'Shipping configuration',
          'Discount and coupon setup',
          'Inventory and order management',
          'Mobile responsive design',
          'Basic SEO setup',
          '60 days technical support',
        ],
      },
      {
        id: 'custom-ecommerce',
        title: 'Custom E-commerce',
        badge: 'Enterprise',
        price: 44999,
        priceSuffix: '+',
        description:
          'For businesses that need a completely customised e-commerce solution.',
        features: [
          'Custom storefront design',
          'React / Next.js / Laravel / PHP',
          'Custom backend development',
          'Admin dashboard',
          'Product and inventory management',
          'Custom cart and checkout',
          'Payment gateway integration',
          'Order management system',
          'Shipping API integration',
          'Advanced product filters',
          'Custom reports and analytics',
          'Third-party API integration',
          'Performance optimisation',
          '90 days technical support',
        ],
      },
    ],
  },
];

export const PRICING_INCLUDED = [
  'Free domain for 1 year',
  'Free hosting for 3 years',
  'SSL certificate',
  'Responsive design',
];

export const PRICING_ADDITIONAL_CHARGES = [
  'Shopify subscription and paid apps',
  'Premium theme and plugin licences unless specified',
  'Payment gateway transaction fees',
  'Additional features outside the package',
  'Domain and hosting renewals after the included period',
];

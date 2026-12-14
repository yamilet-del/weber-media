import type { Dictionary } from './types';

/**
 * Copy in English — the site's default language.
 * The hero headline and subtitle are the client's original wording and must
 * not be edited. Package names are product names and stay in English in both
 * language versions.
 */
export const en: Dictionary = {
  meta: {
    locale: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    siteName: 'Weber Media',
    title: 'Weber Media — Trader Acquisition & FTD Growth for LatAm',
    description:
      'Weber Media helps global Forex brokers and Prop Trading firms acquire depositing traders in Mexico, Colombia and Spanish-speaking LatAm through vetted financial creators, localized communities and AI WhatsApp funnels.',
  },

  nav: {
    services: 'Services',
    methodology: 'Methodology',
    packages: 'Growth Packages',
    contact: 'Contact',
    cta: 'Book a Strategy Call',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    langGroupLabel: 'Language',
    skipToContent: 'Skip to main content',
    logoAlt: 'Weber Media',
  },

  hero: {
    eyebrow: 'Forex & Prop Trading · LatAm',
    titleBefore: 'Institutional Trader Acquisition & ',
    titleAccent: 'FTD Growth Engine',
    titleAfter: ' for LatAm.',
    subtitle:
      'We help global Forex brokers and Prop Trading firms scale depositing traders across Mexico, Colombia, and Spanish-speaking LatAm through vetted financial creators, localized FOMO communities, and AI conversion funnels.',
    ctaPrimary: 'Book a Strategy Call',
    ctaSecondary: 'Message us on WhatsApp',
    visualAlt:
      'Outline map of Latin America with Mexico and Colombia highlighted as priority markets.',
    panel: {
      label: 'The path to a deposit',
      caption: 'Every stage is measured per source.',
      stages: ['Reach', 'Community', 'FTD'],
    },
  },

  scope: {
    srTitle: 'Where and how we operate',
    items: [
      { label: 'Markets', value: 'Mexico · Colombia · Spanish-speaking LatAm' },
      { label: 'Creator channels', value: 'YouTube · TikTok · Instagram' },
      { label: 'Communities', value: 'Discord · Telegram' },
      { label: 'Paid & follow-up', value: 'Meta · Google · TikTok Ads · WhatsApp' },
    ],
  },

  services: {
    eyebrow: 'Core Services',
    title: 'Three growth pillars, run as one engine',
    intro:
      'Each pillar works on its own. Together they take a trader from first view to first deposit.',
    link: 'See the growth packages',
    items: [
      {
        num: '01',
        glyph: 'creators',
        title: 'Vetted Financial Creators',
        text: 'Direct access to verified financial creators on YouTube, TikTok and Instagram, with custom promo codes and transparent tracking.',
      },
      {
        num: '02',
        glyph: 'community',
        title: 'Localized Community & FOMO Engine',
        text: 'Creation and 24/7 management of active Discord and Telegram communities in native Spanish, built to turn prospects into active traders.',
      },
      {
        num: '03',
        glyph: 'funnels',
        title: 'Paid Media & AI WhatsApp Funnels',
        text: 'High-performance campaigns on Meta, Google and TikTok, connected to instant Spanish-language WhatsApp follow-up funnels.',
      },
    ],
  },

  why: {
    eyebrow: 'Why Weber Media',
    title: 'Built for brokers who count deposits, not clicks',
    intro:
      'Four reasons international brokers and prop firms hand us their LatAm acquisition.',
    items: [
      {
        title: '100% turnkey execution',
        text: 'From creator sourcing to community management, paid media and WhatsApp follow-up, the engine runs end to end.',
      },
      {
        title: 'Local payment methods and financial culture',
        text: 'We work with how traders in Mexico and Colombia actually pay and talk about money, not a generic regional playbook.',
      },
      {
        title: 'Real FTDs and retention',
        text: 'Campaigns are built around depositing traders and retention, not traffic volume.',
      },
      {
        title: 'LatAm specialization',
        text: 'Spanish-speaking Latin America is our focus market: Mexico, Colombia and the wider region.',
      },
    ],
  },

  methodology: {
    eyebrow: 'Methodology',
    title: 'How the engine is built',
    intro:
      'Five stages that map one to one onto the services and deliverables in every package.',
    steps: [
      {
        title: 'Market & offer mapping',
        text: 'Country by country: local trader profile, payment methods and financial culture across Mexico, Colombia and the wider Spanish-speaking region, applied to your offer.',
      },
      {
        title: 'Creator vetting & activation',
        text: 'Verified financial creators on YouTube, TikTok and Instagram, activated with custom promo codes and transparent tracking per source.',
      },
      {
        title: 'Community & FOMO engine',
        text: 'Native Spanish Discord and Telegram communities, set up and managed daily, with 24/7 coverage on the top tiers.',
      },
      {
        title: 'Paid media & AI WhatsApp follow-up',
        text: 'Meta, Google and TikTok campaigns connected to an AI-driven Spanish WhatsApp funnel that answers instantly.',
      },
      {
        title: 'Reporting & optimization',
        text: 'Monthly performance reporting, weekly optimization with a dedicated strategist, and VIP retention management as you scale across regions.',
      },
    ],
  },

  tiers: {
    eyebrow: 'B2B Growth Tiers',
    title: 'Four ways to run the engine',
    intro:
      'Every tier includes the one before it. The first three are scoped per broker; Enterprise and the add-on modules carry a published entry price.',
    badge: 'Most Popular',
    cta: 'Book a Strategy Call',
    note: 'Scope and investment are defined during the strategy call.',
    items: [
      {
        rank: 'Tier 1',
        name: 'Viral Scale',
        kicker: 'Creator & Community Launch',
        features: [
          'Vetted LatAm financial influencers (YouTube/TikTok/IG)',
          'Custom promo codes & tracking',
          'Native Spanish Discord/Telegram setup & daily management',
          'Monthly performance reporting',
        ],
      },
      {
        rank: 'Tier 2',
        name: 'Conversion Booster',
        kicker: 'Full Acquisition Engine',
        featured: true,
        features: [
          'Everything in Viral Scale',
          'High-converting Paid Media (Meta, Google & TikTok Ads)',
          'AI-driven Spanish WhatsApp instant follow-up funnel',
          'Dedicated account strategist & weekly optimization',
        ],
      },
      {
        rank: 'Tier 3',
        name: 'Full Ecosystem Dominance',
        kicker: 'Enterprise / Multi-Region',
        features: [
          'Everything in Conversion Booster',
          'Tier-1 flagship creator partnerships',
          'Custom localized landing pages & video creative production',
          '24/7 VIP community & retention management',
          'Priority scaling across Mexico, Colombia & wider LatAm',
        ],
      },
    ],

    enterprise: {
      rank: 'Tier 4',
      name: 'Enterprise Custom Engine',
      audience: 'Public Companies & Global Brokers',
      kicker:
        'High-volume FTD acquisition, strict regulatory compliance, and full CRM integration across LatAm.',
      features: [
        'High-volume localized UGC & video production (60-80 variations/month) in Spanish & Portuguese',
        '15-20 vetted, compliance-approved financial creators across key LatAm markets',
        'Dedicated AI Conversion Pod + 3-4 native LatAm retention & FTD specialists',
        'Full CRM/API integration with custom performance-based scale tiers',
      ],
      price: 'Starting at $22,500 / month',
      priceNote: '+ Custom Onboarding & FTD Performance Tiers',
      cta: 'Book Enterprise Consultation',
    },
  },

  addons: {
    eyebrow: 'Optional Add-Ons',
    title: '24/7 LatAm Support & Conversion Desk',
    intro: 'Support and conversion coverage that bolts onto any tier.',
    items: [
      {
        rank: 'Tier 1',
        name: 'LatAm AI Support Desk',
        price: '$1,500 USD / mo',
        setup: '+ $750 one-time setup',
        features: [
          'Official local WhatsApp Business line (+52) & Live Chat integrated into your website and CRM',
          '24/7 bilingual AI agent custom-trained on your broker or prop firm rules',
          'Smart routing of complex tickets to your internal team',
        ],
      },
      {
        rank: 'Tier 2',
        name: 'Full AI + Dedicated Human Agent',
        price: '$3,200 USD / mo',
        setup: '+ $1,200 one-time setup',
        features: [
          'Everything in Tier 1',
          '1 dedicated native Spanish agent (8 hrs/day LatAm shift) resolving every complex ticket the AI escalates',
          'Hands-on FTD onboarding, account support & active moderation across Discord/Telegram',
        ],
      },
    ],
    scalingHead: 'On-Demand Scaling',
    scaling: [
      {
        name: 'Additional Human Agent',
        price: '+$1,850 USD / mo per extra dedicated agent',
        note: '+$350 one-time onboarding, for 16 hrs or 24/7 coverage',
      },
      {
        name: 'Full Desk Bundle (3+ Agents)',
        price: '+$1,650 USD / mo per agent',
        note: 'Full 24/7 coverage with quality supervision',
      },
    ],
    cta: 'Book a Strategy Call',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Book a strategy call',
    intro:
      'Tell us your target markets and your monthly FTD goal, and we will come back with a proposal scoped to your brokerage.',
    emailLabel: 'Email',
    whatsappLabel: 'WhatsApp',
    whatsappValue: '+52 55 9990 7845',
    form: {
      legend: 'Strategy call request',
      required: 'required',
      name: {
        label: 'Full Name',
        placeholder: 'Jane Doe',
        error: 'Please enter your full name.',
      },
      company: {
        label: 'Company or Broker',
        placeholder: 'Company or broker name',
        error: 'Please enter your company or broker.',
      },
      email: {
        label: 'Corporate Email',
        placeholder: 'name@company.com',
        error: 'Please enter a valid email address.',
      },
      phone: {
        label: 'Phone or WhatsApp',
        placeholder: '+52 55 0000 0000',
        error: 'Please enter a phone or WhatsApp number.',
      },
      goal: {
        label: 'Monthly FTD Goal',
        error: 'Please select a monthly FTD goal.',
        options: [
          { value: '', label: 'Select a range' },
          { value: 'under-100', label: 'Under 100 FTDs / month' },
          { value: '100-250', label: '100 – 250 FTDs / month' },
          { value: '250-500', label: '250 – 500 FTDs / month' },
          { value: '500-1000', label: '500 – 1,000 FTDs / month' },
          { value: '1000-plus', label: '1,000+ FTDs / month' },
          { value: 'undefined', label: 'Not defined yet' },
        ],
      },
      trapLabel: 'Leave this field empty',
      submit: 'Book a Strategy Call',
      submitting: 'Sending…',
      note: 'Your details are used only to respond to this request.',
      status: {
        success:
          'Thank you. Your request was sent to contact@webermedia.io and we will get back to you.',
        error:
          'Your request could not be sent. Please write to contact@webermedia.io or reach us on WhatsApp.',
        unconfigured:
          'Lead delivery is not connected in this environment, so nothing was sent. Please use contact@webermedia.io or WhatsApp while the integration is completed.',
      },
    },
  },

  footer: {
    tagline:
      'B2B trader acquisition for Forex brokers and Prop Trading firms across Spanish-speaking Latin America.',
    navHead: 'Navigate',
    legalHead: 'Legal',
    contactHead: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    copyright: '© 2026 Weber Media. All rights reserved.',
    disclaimer:
      'Weber Media provides B2B marketing and acquisition services to financial brands. We do not offer investment advice, brokerage or trading services.',
  },

  whatsapp: {
    label: 'Chat with Weber Media on WhatsApp',
    float: 'Chat with us',
    message: 'Hi Weber Media, I would like to talk about trader acquisition for my brokerage.',
  },

  thankYou: {
    metaTitle: 'Thank you — Weber Media',
    eyebrow: 'Request received',
    heading: 'Thank you. Your strategy call request is in.',
    body: 'We have received your details and a copy is already with our team at contact@webermedia.io. Expect a reply within one business day.',
    nextHead: 'What happens next',
    next: [
      'We review your brokerage, your target markets and your monthly FTD goal.',
      'A strategist contacts you to agree a time for the call.',
      'You receive a proposal scoped to your operation, with no public pricing attached.',
    ],
    whatsappCta: 'Talk to us now on WhatsApp',
    back: 'Back to home',
  },

  legalPage: {
    updated: 'Last updated: December 2026',
    back: 'Back to home',

    privacy: {
      title: 'Privacy Policy',
      summary:
        'How Weber Media collects, uses and protects the corporate contact details submitted through webermedia.io.',
      sections: [
        {
          heading: 'Information We Collect',
          body: 'Weber Media ("we," "our," or "us") operates webermedia.io and provides B2B digital marketing, creator management, and trader acquisition services to financial brokers and prop trading firms. When you submit a strategy call request or contact us, we collect your name, company name, corporate email address, phone/WhatsApp number, and target acquisition goals.',
        },
        {
          heading: 'How We Use Your Information',
          body: 'We use the information strictly to respond to your inquiry, prepare tailored marketing proposals, schedule strategy consultations, and communicate regarding potential B2B partnerships. We do not sell, rent, or trade your corporate contact details to third parties.',
        },
        {
          heading: 'Data Security & Third-Party Tools',
          body: 'We use industry-standard encrypted communication and email infrastructure (including Microsoft 365 and Resend) to process inquiries securely.',
        },
        {
          heading: 'Your Rights & Contact',
          body: 'You may request access to, correction of, or deletion of your business contact records at any time by emailing contact@webermedia.io.',
        },
      ],
    },

    terms: {
      title: 'Terms of Service',
      summary:
        'The terms that govern Weber Media B2B marketing, community and trader acquisition services.',
      sections: [
        {
          heading: 'Scope of Services',
          body: 'Weber Media provides B2B marketing, influencer network management, community operations, and conversion funnel services exclusively to corporate entities (Forex brokers, Prop Trading firms, and Fintech companies).',
        },
        {
          heading: 'No Financial or Brokerage Services',
          body: 'Weber Media is strictly a marketing and growth agency. We do not operate as a regulated broker, financial institution, prop trading firm, or investment advisor, and we do not accept retail client deposits or provide investment advice.',
        },
        {
          heading: 'Intellectual Property & Proposals',
          body: 'All methodologies, funnel architectures, branding, and content on webermedia.io are the property of Weber Media. Any pricing, deliverables, and timelines discussed during strategy calls are subject to a formal written Master Services Agreement (MSA).',
        },
        {
          heading: 'Contact',
          body: 'For legal or service inquiries, contact contact@webermedia.io.',
        },
      ],
    },
  },
};

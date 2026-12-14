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
    title: 'Three ways to run the engine',
    intro:
      'Every tier includes the one before it. Scope is defined per broker, so there is no public pricing.',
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
    pendingTag: 'pending',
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
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms of Service',
    heading: 'Document in preparation',
    body: 'This document has not been provided yet and is pending publication. For any question about how we handle your information, write to contact@webermedia.io.',
    back: 'Back to home',
  },
};

export interface Dictionary {
  meta: {
    locale: 'en' | 'es';
    htmlLang: string;
    ogLocale: string;
    title: string;
    description: string;
    siteName: string;
  };
  nav: {
    services: string;
    methodology: string;
    packages: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    langGroupLabel: string;
    skipToContent: string;
    logoAlt: string;
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    visualAlt: string;
    panel: {
      label: string;
      caption: string;
      stages: [string, string, string];
    };
  };
  scope: {
    srTitle: string;
    items: { label: string; value: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { num: string; title: string; text: string; glyph: 'creators' | 'community' | 'funnels' }[];
    link: string;
  };
  why: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; text: string }[];
  };
  methodology: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: { title: string; text: string }[];
  };
  tiers: {
    eyebrow: string;
    title: string;
    intro: string;
    badge: string;
    note: string;
    items: {
      rank: string;
      name: string;
      kicker: string;
      featured?: boolean;
      features: string[];
    }[];
    cta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappValue: string;
    form: {
      legend: string;
      name: { label: string; placeholder: string; error: string };
      company: { label: string; placeholder: string; error: string };
      email: { label: string; placeholder: string; error: string };
      phone: { label: string; placeholder: string; error: string };
      goal: { label: string; error: string; options: { value: string; label: string }[] };
      trapLabel: string;
      submit: string;
      submitting: string;
      note: string;
      required: string;
      status: {
        success: string;
        error: string;
        unconfigured: string;
      };
    };
  };
  footer: {
    tagline: string;
    navHead: string;
    legalHead: string;
    contactHead: string;
    privacy: string;
    terms: string;
    pendingTag: string;
    copyright: string;
    disclaimer: string;
  };
  whatsapp: {
    label: string;
    float: string;
    message: string;
  };
  thankYou: {
    metaTitle: string;
    eyebrow: string;
    heading: string;
    body: string;
    nextHead: string;
    next: string[];
    whatsappCta: string;
    back: string;
  };

  legalPage: {
    privacyTitle: string;
    termsTitle: string;
    heading: string;
    body: string;
    back: string;
  };
}

import type { Dictionary } from './types';

/**
 * Copia en español. Los nombres de los paquetes (Viral Scale, Conversion
 * Booster, Full Ecosystem Dominance) son nombres de producto y se conservan
 * en inglés; se traducen subtítulos y alcances, manteniendo su contenido.
 * Pendiente de aprobación del cliente antes de la revisión.
 */
export const es: Dictionary = {
  meta: {
    locale: 'es',
    htmlLang: 'es',
    ogLocale: 'es_MX',
    siteName: 'Weber Media',
    title: 'Weber Media — Adquisición de traders y crecimiento de FTDs en LatAm',
    description:
      'Weber Media ayuda a brokers de Forex y firmas de Prop Trading a captar traders depositantes en México, Colombia y la LatAm hispanohablante con creadores financieros verificados, comunidades locales y embudos de WhatsApp con IA.',
  },

  nav: {
    services: 'Servicios',
    methodology: 'Metodología',
    packages: 'Paquetes',
    contact: 'Contacto',
    cta: 'Agendar llamada',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    langGroupLabel: 'Idioma',
    skipToContent: 'Saltar al contenido principal',
    logoAlt: 'Weber Media',
  },

  hero: {
    eyebrow: 'Forex y Prop Trading · LatAm',
    titleBefore: 'Adquisición institucional de traders y ',
    titleAccent: 'motor de crecimiento de FTDs',
    titleAfter: ' para LatAm.',
    subtitle:
      'Ayudamos a brokers de Forex y firmas de Prop Trading internacionales a escalar traders depositantes en México, Colombia y la Latinoamérica hispanohablante mediante creadores financieros verificados, comunidades locales de FOMO y embudos de conversión con IA.',
    ctaPrimary: 'Agendar llamada',
    ctaSecondary: 'Escríbenos por WhatsApp',
    visualAlt:
      'Mapa de contorno de Latinoamérica con México y Colombia marcados como mercados prioritarios.',
    panel: {
      label: 'El camino hasta el depósito',
      caption: 'Cada etapa se mide por fuente.',
      stages: ['Alcance', 'Comunidad', 'FTD'],
    },
  },

  scope: {
    srTitle: 'Dónde y cómo operamos',
    items: [
      { label: 'Mercados', value: 'México · Colombia · LatAm hispanohablante' },
      { label: 'Canales de creadores', value: 'YouTube · TikTok · Instagram' },
      { label: 'Comunidades', value: 'Discord · Telegram' },
      { label: 'Pauta y seguimiento', value: 'Meta · Google · TikTok Ads · WhatsApp' },
    ],
  },

  services: {
    eyebrow: 'Servicios',
    title: 'Tres pilares de crecimiento, un solo motor',
    intro:
      'Cada pilar funciona por separado. Juntos llevan a un trader de la primera vista al primer depósito.',
    link: 'Ver los paquetes de crecimiento',
    items: [
      {
        num: '01',
        glyph: 'creators',
        title: 'Creadores financieros verificados',
        text: 'Acceso directo a creadores financieros verificados en YouTube, TikTok e Instagram, con códigos promocionales personalizados y rastreo transparente.',
      },
      {
        num: '02',
        glyph: 'community',
        title: 'Comunidad localizada y motor de FOMO',
        text: 'Creación y gestión 24/7 de comunidades activas en Discord y Telegram en español nativo, orientadas a convertir prospectos en traders activos.',
      },
      {
        num: '03',
        glyph: 'funnels',
        title: 'Medios pagados y embudos de WhatsApp con IA',
        text: 'Campañas de alto rendimiento en Meta, Google y TikTok, conectadas a embudos de seguimiento instantáneo por WhatsApp en español.',
      },
    ],
  },

  why: {
    eyebrow: 'Por qué Weber Media',
    title: 'Para brokers que cuentan depósitos, no clics',
    intro:
      'Cuatro razones por las que brokers y prop firms internacionales nos confían su adquisición en LatAm.',
    items: [
      {
        title: 'Ejecución 100% llave en mano',
        text: 'Desde la búsqueda de creadores hasta la gestión de comunidad, la pauta y el seguimiento por WhatsApp: el motor corre de principio a fin.',
      },
      {
        title: 'Métodos de pago y cultura financiera local',
        text: 'Trabajamos con la forma real en que los traders de México y Colombia pagan y hablan de dinero, no con un manual regional genérico.',
      },
      {
        title: 'FTDs reales y retención',
        text: 'Las campañas se construyen alrededor de traders que depositan y permanecen, no del volumen de tráfico.',
      },
      {
        title: 'Especialización en LatAm',
        text: 'La Latinoamérica hispanohablante es nuestro mercado de enfoque: México, Colombia y el resto de la región.',
      },
    ],
  },

  methodology: {
    eyebrow: 'Metodología',
    title: 'Cómo se construye el motor',
    intro:
      'Cinco etapas que corresponden una a una con los servicios y entregables de cada paquete.',
    steps: [
      {
        title: 'Mapeo de mercado y oferta',
        text: 'País por país: perfil del trader local, métodos de pago y cultura financiera de México, Colombia y el resto de la región hispanohablante, aplicados a tu oferta.',
      },
      {
        title: 'Selección y activación de creadores',
        text: 'Creadores financieros verificados en YouTube, TikTok e Instagram, activados con códigos promocionales personalizados y rastreo transparente por fuente.',
      },
      {
        title: 'Comunidad y motor de FOMO',
        text: 'Comunidades en Discord y Telegram en español nativo, montadas y gestionadas a diario, con cobertura 24/7 en los niveles superiores.',
      },
      {
        title: 'Medios pagados y seguimiento con IA por WhatsApp',
        text: 'Campañas en Meta, Google y TikTok conectadas a un embudo de WhatsApp en español, impulsado por IA, que responde al instante.',
      },
      {
        title: 'Reporte y optimización',
        text: 'Reporte mensual de desempeño, optimización semanal con estratega dedicado y gestión VIP de retención conforme escalas a más regiones.',
      },
    ],
  },

  tiers: {
    eyebrow: 'Paquetes B2B',
    title: 'Tres formas de operar el motor',
    intro:
      'Cada nivel incluye el anterior. El alcance se define por broker, por eso no hay precios públicos.',
    badge: 'Más solicitado',
    cta: 'Solicitar propuesta',
    note: 'El alcance y la inversión se definen durante la llamada estratégica.',
    items: [
      {
        rank: 'Nivel 1',
        name: 'Viral Scale',
        kicker: 'Lanzamiento de creadores y comunidad',
        features: [
          'Influencers financieros de LatAm verificados (YouTube/TikTok/IG)',
          'Códigos promocionales personalizados y rastreo',
          'Montaje y gestión diaria de Discord/Telegram en español nativo',
          'Reporte mensual de desempeño',
        ],
      },
      {
        rank: 'Nivel 2',
        name: 'Conversion Booster',
        kicker: 'Motor completo de adquisición',
        featured: true,
        features: [
          'Todo lo de Viral Scale',
          'Medios pagados de alta conversión (Meta, Google y TikTok Ads)',
          'Embudo de seguimiento instantáneo por WhatsApp en español con IA',
          'Estratega de cuenta dedicado y optimización semanal',
        ],
      },
      {
        rank: 'Nivel 3',
        name: 'Full Ecosystem Dominance',
        kicker: 'Enterprise / Multi-región',
        features: [
          'Todo lo de Conversion Booster',
          'Alianzas con creadores insignia de primer nivel',
          'Landing pages localizadas a medida y producción de video',
          'Comunidad VIP y gestión de retención 24/7',
          'Escalamiento prioritario en México, Colombia y el resto de LatAm',
        ],
      },
    ],
  },

  contact: {
    eyebrow: 'Contacto',
    title: 'Agenda una llamada estratégica',
    intro:
      'Cuéntanos tus mercados objetivo y tu meta mensual de FTDs, y regresamos con una propuesta ajustada a tu broker.',
    emailLabel: 'Correo',
    whatsappLabel: 'WhatsApp',
    whatsappValue: '+52 55 9990 7845',
    form: {
      legend: 'Solicitud de llamada estratégica',
      required: 'obligatorio',
      name: {
        label: 'Nombre',
        placeholder: 'Nombre y apellido',
        error: 'Escribe tu nombre completo.',
      },
      company: {
        label: 'Empresa o Broker',
        placeholder: 'Nombre de la empresa o broker',
        error: 'Escribe el nombre de tu empresa o broker.',
      },
      email: {
        label: 'Correo corporativo',
        placeholder: 'nombre@empresa.com',
        error: 'Escribe un correo electrónico válido.',
      },
      phone: {
        label: 'Teléfono o WhatsApp',
        placeholder: '+52 55 0000 0000',
        error: 'Escribe un teléfono o WhatsApp.',
      },
      goal: {
        label: 'Objetivo mensual de FTDs',
        error: 'Selecciona un objetivo mensual de FTDs.',
        options: [
          { value: '', label: 'Selecciona un rango' },
          { value: 'under-100', label: 'Menos de 100 FTDs al mes' },
          { value: '100-250', label: '100 – 250 FTDs al mes' },
          { value: '250-500', label: '250 – 500 FTDs al mes' },
          { value: '500-1000', label: '500 – 1,000 FTDs al mes' },
          { value: '1000-plus', label: 'Más de 1,000 FTDs al mes' },
          { value: 'undefined', label: 'Aún sin definir' },
        ],
      },
      trapLabel: 'Deja este campo vacío',
      submit: 'Solicitar propuesta',
      submitting: 'Enviando…',
      note: 'Usamos tus datos únicamente para responder a esta solicitud.',
      status: {
        success:
          'Gracias. Tu solicitud se envió a contact@webermedia.io y te responderemos.',
        error:
          'No fue posible enviar tu solicitud. Escríbenos a contact@webermedia.io o por WhatsApp.',
        unconfigured:
          'La entrega de leads no está conectada en este entorno, así que no se envió nada. Usa contact@webermedia.io o WhatsApp mientras se completa la integración.',
      },
    },
  },

  footer: {
    tagline:
      'Adquisición B2B de traders para brokers de Forex y firmas de Prop Trading en la Latinoamérica hispanohablante.',
    navHead: 'Navegación',
    legalHead: 'Legal',
    contactHead: 'Contacto',
    privacy: 'Aviso de privacidad',
    terms: 'Términos del servicio',
    pendingTag: 'pendiente',
    copyright: '© 2026 Weber Media. Todos los derechos reservados.',
    disclaimer:
      'Weber Media presta servicios de marketing y adquisición B2B para marcas financieras. No ofrecemos asesoría de inversión, intermediación bursátil ni servicios de trading.',
  },

  whatsapp: {
    label: 'Escribir a Weber Media por WhatsApp',
    float: 'Escríbenos',
    message: 'Hola Weber Media, quiero hablar sobre adquisición de traders para mi broker.',
  },

  thankYou: {
    metaTitle: 'Gracias — Weber Media',
    eyebrow: 'Solicitud recibida',
    heading: 'Gracias. Tu solicitud de llamada ya está con nosotros.',
    body: 'Recibimos tus datos y una copia llegó a nuestro equipo en contact@webermedia.io. Te respondemos en un día hábil.',
    nextHead: 'Qué sigue',
    next: [
      'Revisamos tu broker, tus mercados objetivo y tu meta mensual de FTDs.',
      'Un estratega te contacta para acordar la hora de la llamada.',
      'Recibes una propuesta ajustada a tu operación, sin precios públicos.',
    ],
    whatsappCta: 'Hablar ahora por WhatsApp',
    back: 'Volver al inicio',
  },

  legalPage: {
    privacyTitle: 'Aviso de privacidad',
    termsTitle: 'Términos del servicio',
    heading: 'Documento en preparación',
    body: 'Este documento aún no ha sido proporcionado y está pendiente de publicación. Para cualquier duda sobre el tratamiento de tu información, escribe a contact@webermedia.io.',
    back: 'Volver al inicio',
  },
};

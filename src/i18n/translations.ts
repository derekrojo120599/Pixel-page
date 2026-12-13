export type Locale = 'es' | 'en';

export const WHATSAPP_URL_ES =
  'https://wa.me/584120686347?text=Hola%20Pixel%2C%20quiero%20cotizar%20un%20proyecto.';
export const WHATSAPP_URL_EN =
  'https://wa.me/584120686347?text=Hi%20Pixel%2C%20I%20would%20like%20to%20start%20a%20project.';

export const translations = {
  es: {
    meta: {
      title: 'PIXEL Agencia Creativa — Branding, Diseño, Web/Mobile e IA',
      description:
        'Agencia creativa full-service para startups y clientes internacionales. Branding, identidad visual, desarrollo web y mobile, contenido y flujos con IA.',
    },
    nav: {
      services: 'Servicios',
      work: 'Portafolio',
      about: 'Nosotros',
      faq: 'FAQ',
      cta: 'Hablemos',
      langSwitch: 'EN',
      langHref: '/en/',
      homeHref: '/',
    },
    hero: {
      headlineLead: 'Diseño y código',
      headlineLight: 'con pulso creativo',
      headlineEnd: 'y precisión en IA.',
      subtitle:
        'Construimos marcas, productos web y apps móviles para startups y equipos globales. De la identidad visual al despliegue, con procesos potenciados por inteligencia artificial.',
      ctaPrimary: 'Iniciar por WhatsApp',
      ctaSecondary: 'Ver casos reales',
      metaRight: 'BRANDING · WEB & MOBILE · IA',
      metaLocation: 'STARTUPS & CLIENTES GLOBALES',
    },
    services: {
      title: 'Todo tu ecosistema digital bajo un mismo criterio.',
      intro:
        'Integramos dirección de arte, ingeniería de software e IA aplicada para que tu marca salga al mercado sin fricción entre diseño y desarrollo.',
      items: [
        {
          title: 'Branding e Identidad Visual',
          desc: 'Sistemas de marca, logotipos, guías visuales y dirección creativa pensados para escalar en producto y comunicación.',
          tags: ['Identidad', 'Brandbook', 'Dirección de Arte'],
        },
        {
          title: 'Diseño Gráfico y Contenido',
          desc: 'Piezas de alto impacto, sistemas para redes sociales, campañas de lanzamiento y material editorial.',
          tags: ['Social Media', 'Campañas', 'Editorial'],
        },
        {
          title: 'Desarrollo Web y Mobile',
          desc: 'Sitios de alto rendimiento, plataformas SaaS y aplicaciones móviles con arquitectura limpia y UX cuidada.',
          tags: ['Web Apps', 'iOS & Android', 'Performance'],
        },
        {
          title: 'Diseño y Desarrollo con IA',
          desc: 'Flujos generativos, prototipado acelerado, automatizaciones e integraciones LLM listas para producción.',
          tags: ['AI Workflows', 'Integraciones', 'Automatización'],
        },
      ],
    },
    work: {
      title: 'Trabajo seleccionado.',
      subtitle: 'Cinco proyectos reales donde marca, producto e ingeniería trabajan juntos.',
      viewCase: 'Consultar proyecto',
      cases: [
        {
          client: 'Caso 01 — Fintech / Startup',
          title: 'Identidad modular y plataforma web para pagos B2B.',
          scope: 'Branding · UI/UX · Web',
          year: '2026',
          summary:
            'Rediseño completo de identidad y landing de conversión con sistema de componentes y arquitectura multi-moneda.',
        },
        {
          client: 'Caso 02 — HealthTech Mobile',
          title: 'App móvil y sistema visual para seguimiento clínico.',
          scope: 'Identidad · App iOS/Android',
          year: '2026',
          summary:
            'Experiencia mobile centrada en claridad y accesibilidad, acompañada de identidad visual limpia y kit de redes.',
        },
        {
          client: 'Caso 03 — SaaS con IA',
          title: 'Producto web y copiloto inteligente para equipos remotos.',
          scope: 'Producto · IA · Frontend',
          year: '2025',
          summary:
            'Diseño de interfaz, flujos asistidos por LLM y sitio de lanzamiento bilingüe orientado a mercados internacionales.',
        },
        {
          client: 'Caso 04 — E-commerce & Contenido',
          title: 'Rebranding, dirección de arte y tienda de alta velocidad.',
          scope: 'Branding · Contenido · Web',
          year: '2025',
          summary:
            'Identidad renovada, producción visual para redes sociales y storefront optimizado para conversión móvil.',
        },
        {
          client: 'Caso 05 — Marca Internacional',
          title: 'Sistema gráfico integral y presencia digital global.',
          scope: 'Diseño Gráfico · Web · Redes',
          year: '2025',
          summary:
            'Manual de marca, biblioteca de activos para pauta digital y web corporativa bilingüe.',
        },
      ],
    },
    about: {
      title: 'Criterio humano. Velocidad con IA.',
      lead: 'No usamos la inteligencia artificial para reemplazar el diseño: la usamos para eliminar fricción operativa y dedicar más tiempo a lo que diferencia a tu marca.',
      pillars: [
        {
          title: 'Diseño y código en la misma mesa',
          desc: 'Sin teléfonos descompuestos entre la agencia creativa y el equipo técnico. Quien diseña conversa directo con quien programa.',
        },
        {
          title: 'Flujos potenciados por IA',
          desc: 'Exploración visual, sistemas de contenido y desarrollo asistido por IA para iterar más rápido sin perder autoría.',
        },
        {
          title: 'Pensado para mercados globales',
          desc: 'Trabajamos con startups y empresas internacionales con estándares de accesibilidad, rendimiento y comunicación bilingüe.',
        },
      ],
      teamTitle: 'El equipo detrás de Pixel',
      team: [
        { name: 'Integrante 01', role: 'Dirección Creativa & Branding' },
        { name: 'Integrante 02', role: 'Diseño Gráfico & Contenido' },
        { name: 'Integrante 03', role: 'Desarrollo Web, Mobile & IA' },
        { name: 'Integrante 04', role: 'Estrategia & Gestión de Producto' },
      ],
    },
    process: {
      title: 'Cómo trabajamos.',
      steps: [
        {
          num: '01',
          title: 'Descubrimiento',
          desc: 'Alineamos objetivos de negocio, público y alcance real en una conversación directa.',
        },
        {
          num: '02',
          title: 'Dirección & Prototipo',
          desc: 'Definimos sistema visual, arquitectura y prototipos navegables validados contigo.',
        },
        {
          num: '03',
          title: 'Construcción & IA',
          desc: 'Desarrollamos marca, piezas y software con entregas semanales transparentes.',
        },
        {
          num: '04',
          title: 'Lanzamiento',
          desc: 'Despliegue optimizado, transferencia de activos y acompañamiento post-lanzamiento.',
        },
      ],
      testimonialsTitle: 'Lo que dicen quienes trabajan con nosotros',
      testimonials: [
        {
          quote:
            'Lograron traducir nuestra idea técnica en una marca clara y una web rápida que nuestros clientes internacionales entendieron al instante.',
          author: 'Cliente Startup Fintech',
          role: 'Founder & CEO',
        },
        {
          quote:
            'Tener branding, redes y desarrollo en un solo equipo nos ahorró meses de coordinación entre proveedores.',
          author: 'Cliente SaaS B2B',
          role: 'Head of Growth',
        },
        {
          quote:
            'Su uso de IA en prototipado nos permitió validar tres direcciones visuales en días y lanzar sin sorpresas.',
          author: 'Cliente E-commerce',
          role: 'Co-founder',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes.',
      items: [
        {
          q: '¿Cómo combinan IA con diseño y desarrollo sin perder originalidad?',
          a: 'La dirección creativa, la estrategia y la arquitectura siguen siendo 100% humanas. Usamos IA para acelerar exploración, variantes, QA y automatizaciones repetitivas.',
        },
        {
          q: '¿Puedo contratar solo branding o solo desarrollo web/mobile?',
          a: 'Sí. Trabajamos por módulos (solo identidad, solo web/app o solo contenido) o como equipo integral para lanzamientos completos.',
        },
        {
          q: '¿Trabajan con startups fuera de Latinoamérica?',
          a: 'Sí, operamos en formato remoto con entregables y comunicación fluida tanto en español como en inglés.',
        },
        {
          q: '¿Cómo iniciamos un proyecto y cuánto tardan en cotizar?',
          a: 'Escríbenos directo por WhatsApp con tu idea o enlace actual. En menos de 24 horas hábiles te respondemos con alcance y estimación.',
        },
      ],
    },
    footer: {
      ctaTitle: 'Construyamos tu próxima marca o producto digital.',
      ctaSub: 'Conversa directo con el equipo de Pixel por WhatsApp y recibe una propuesta clara para tu startup.',
      ctaBtn: 'Escribir por WhatsApp',
      rights: 'PIXEL Agencia Creativa. Todos los derechos reservados.',
      linksLabel: 'Navegación',
      contactLabel: 'Contacto directo',
    },
  },
  en: {
    meta: {
      title: 'PIXEL Creative Agency — Branding, Design, Web/Mobile & AI',
      description:
        'Full-service creative agency for startups and international clients. Branding, visual identity, web & mobile development, content, and AI-powered workflows.',
    },
    nav: {
      services: 'Services',
      work: 'Work',
      about: 'About',
      faq: 'FAQ',
      cta: 'Let’s talk',
      langSwitch: 'ES',
      langHref: '/',
      homeHref: '/en/',
    },
    hero: {
      headlineLead: 'Design and code',
      headlineLight: 'with creative pulse',
      headlineEnd: 'and AI precision.',
      subtitle:
        'We craft brands, web products, and mobile apps for startups and global teams. From visual identity to production launch, accelerated by applied AI.',
      ctaPrimary: 'Chat on WhatsApp',
      ctaSecondary: 'Explore selected work',
      metaRight: 'BRANDING · WEB & MOBILE · AI',
      metaLocation: 'STARTUPS & GLOBAL CLIENTS',
    },
    services: {
      title: 'Your entire digital ecosystem under one craft standard.',
      intro:
        'We unite art direction, software engineering, and applied AI so your brand ships without friction between design and code.',
      items: [
        {
          title: 'Branding & Visual Identity',
          desc: 'Brand systems, logos, visual guidelines, and creative direction built to scale across product and marketing.',
          tags: ['Identity', 'Brandbook', 'Art Direction'],
        },
        {
          title: 'Graphic Design & Content',
          desc: 'High-impact visuals, social media systems, launch campaigns, and editorial assets.',
          tags: ['Social Media', 'Campaigns', 'Editorial'],
        },
        {
          title: 'Web & Mobile Development',
          desc: 'High-performance websites, SaaS platforms, and mobile apps with clean architecture and sharp UX.',
          tags: ['Web Apps', 'iOS & Android', 'Performance'],
        },
        {
          title: 'AI-Powered Design & Dev',
          desc: 'Generative workflows, rapid prototyping, automations, and production-ready LLM integrations.',
          tags: ['AI Workflows', 'Integrations', 'Automation'],
        },
      ],
    },
    work: {
      title: 'Selected work.',
      subtitle: 'Five real engagements where brand, product, and engineering come together.',
      viewCase: 'Inquire about case',
      cases: [
        {
          client: 'Case 01 — Fintech Startup',
          title: 'Modular identity and web platform for B2B payments.',
          scope: 'Branding · UI/UX · Web',
          year: '2026',
          summary:
            'Complete identity overhaul and high-converting web platform with a reusable component system.',
        },
        {
          client: 'Case 02 — HealthTech Mobile',
          title: 'Mobile app and visual system for clinical tracking.',
          scope: 'Identity · iOS/Android App',
          year: '2026',
          summary:
            'Accessibility-first mobile experience paired with a crisp visual identity and social launch kit.',
        },
        {
          client: 'Case 03 — AI SaaS',
          title: 'Web product and smart copilot for distributed teams.',
          scope: 'Product · AI · Frontend',
          year: '2025',
          summary:
            'Interface architecture, LLM-assisted workflows, and a bilingual launch site for international markets.',
        },
        {
          client: 'Case 04 — E-commerce & Content',
          title: 'Rebranding, art direction, and fast storefront.',
          scope: 'Branding · Content · Web',
          year: '2025',
          summary:
            'Refreshed brand identity, social media visual production, and mobile-first storefront.',
        },
        {
          client: 'Case 05 — International Brand',
          title: 'Comprehensive graphic system and global web presence.',
          scope: 'Graphic Design · Web · Social',
          year: '2025',
          summary:
            'Brand guidelines, paid-media creative kit, and bilingual corporate website.',
        },
      ],
    },
    about: {
      title: 'Human taste. AI velocity.',
      lead: 'We don’t use AI to replace design—we use it to strip away operational drag and invest more craft into what sets your brand apart.',
      pillars: [
        {
          title: 'Design and code at the same table',
          desc: 'No lost-in-translation handoffs between a creative studio and an external dev shop.',
        },
        {
          title: 'AI-accelerated workflows',
          desc: 'Visual exploration, content systems, and AI-assisted engineering to iterate faster without losing authorship.',
        },
        {
          title: 'Built for global markets',
          desc: 'We partner with startups and international teams with high standards in accessibility, speed, and bilingual delivery.',
        },
      ],
      teamTitle: 'The team behind Pixel',
      team: [
        { name: 'Member 01', role: 'Creative Direction & Branding' },
        { name: 'Member 02', role: 'Graphic Design & Content' },
        { name: 'Member 03', role: 'Web, Mobile & AI Engineering' },
        { name: 'Member 04', role: 'Strategy & Product Management' },
      ],
    },
    process: {
      title: 'How we work.',
      steps: [
        {
          num: '01',
          title: 'Discovery',
          desc: 'We align business goals, audience, and real scope in one focused conversation.',
        },
        {
          num: '02',
          title: 'Direction & Prototype',
          desc: 'We define the visual system, architecture, and interactive prototypes with you.',
        },
        {
          num: '03',
          title: 'Build & AI',
          desc: 'We craft brand assets, content, and software with transparent weekly milestones.',
        },
        {
          num: '04',
          title: 'Launch',
          desc: 'Optimized deployment, full asset handoff, and post-launch support.',
        },
      ],
      testimonialsTitle: 'What our partners say',
      testimonials: [
        {
          quote:
            'They turned our technical product into a clear brand and a fast website our international customers understood immediately.',
          author: 'Fintech Startup Client',
          role: 'Founder & CEO',
        },
        {
          quote:
            'Having branding, social content, and engineering in one team saved us months of vendor coordination.',
          author: 'B2B SaaS Client',
          role: 'Head of Growth',
        },
        {
          quote:
            'Their AI-assisted prototyping let us validate three visual directions in days and ship with confidence.',
          author: 'E-commerce Client',
          role: 'Co-founder',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions.',
      items: [
        {
          q: 'How do you combine AI with design and engineering without losing originality?',
          a: 'Creative direction, strategy, and architecture remain 100% human-led. We use AI to speed up exploration, variations, QA, and repetitive workflows.',
        },
        {
          q: 'Can we hire Pixel for branding only or web/mobile development only?',
          a: 'Yes. We work modularly (identity only, web/app only, or content) as well as end-to-end launch engagements.',
        },
        {
          q: 'Do you work with international startups?',
          a: 'Yes, we operate remotely with seamless bilingual communication and deliverables in both English and Spanish.',
        },
        {
          q: 'How do we start and how fast do you quote?',
          a: 'Message us directly on WhatsApp with your idea or current link. We reply within 24 business hours with scope and an estimate.',
        },
      ],
    },
    footer: {
      ctaTitle: 'Let’s build your next brand or digital product.',
      ctaSub: 'Talk directly with the Pixel team on WhatsApp and get a clear proposal for your startup.',
      ctaBtn: 'Message on WhatsApp',
      rights: 'PIXEL Creative Agency. All rights reserved.',
      linksLabel: 'Navigation',
      contactLabel: 'Direct contact',
    },
  },
} as const;

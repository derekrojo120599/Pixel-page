export type Locale = 'es' | 'en';

export const WHATSAPP_NUMBER_DISPLAY = '+58 412-068-6347';
export const WHATSAPP_URL_ES =
  'https://wa.me/584120686347?text=Hola%20Pixel%2C%20quiero%20cotizar%20un%20proyecto.';
export const WHATSAPP_URL_EN =
  'https://wa.me/584120686347?text=Hi%20Pixel%2C%20I%20would%20like%20to%20start%20a%20project.';
export const EMAIL_ADDRESS = 'hola@pixelagencia.com';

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
      packages: 'Planes',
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
    trust: {
      metrics: [
        { value: '+35', label: 'Proyectos entregados en marca y producto' },
        { value: '8', label: 'Países con clientes y startups activas' },
        { value: '< 24h', label: 'Respuesta directa con alcance estimado' },
        { value: '100%', label: 'Código fuente y archivos editables tuyos' },
      ],
      clientsLabel: 'Marcas y startups de referencia (ejemplos)',
      clients: ['VeloPay', 'KuraMed', 'NexoAI', 'TerraCraft', 'AuraLabs', 'OrbitOps'],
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
        {
          title: 'Producción Audiovisual',
          desc: 'Videos de marca, spots, contenido para redes y cobertura de eventos: guion, rodaje y edición de punta a punta.',
          tags: ['Video de Marca', 'Guion y Rodaje', 'Edición & Motion'],
        },
      ],
    },
    work: {
      title: 'Trabajo seleccionado.',
      subtitle: 'Cinco proyectos reales donde marca, producto e ingeniería trabajan juntos.',
      viewCase: 'Ver caso completo',
      inquireCase: 'Cotizar algo similar',
      backToWork: 'Volver al portafolio',
      nextProject: 'Siguiente proyecto',
      labels: {
        challenge: 'El reto',
        solution: 'Qué construimos',
        deliverables: 'Entregables clave',
        stack: 'Disciplinas y stack',
        outcome: 'Impacto',
      },
      cases: [
        {
          slug: 'velopay-fintech-b2b',
          client: 'Caso 01 — Fintech / Startup',
          clientName: 'VeloPay B2B',
          industry: 'Fintech · Pagos Internacionales',
          title: 'Identidad modular y plataforma web para pagos B2B.',
          scope: 'Branding · UI/UX · Web',
          year: '2026',
          summary:
            'Rediseño completo de identidad y landing de conversión con sistema de componentes y arquitectura multi-moneda.',
          challenge:
            'VeloPay operaba con una identidad genérica que no transmitía solidez ante tesoreros y CFOs de startups en EE. UU. y LATAM, y su sitio anterior cargaba lento en móvil.',
          solution:
            'Diseñamos un sistema visual sobrio con tipografía tabular, diagramas interactivos de liquidación y una web bilingüe en Astro enfocada en agendar demos y validar confianza técnica.',
          deliverables: ['Logotipo e isotipo vectorial', 'Manual de marca en Figma', 'Design system web', 'Sitio bilingüe ES/EN'],
          stack: ['Branding', 'Figma', 'Astro', 'TypeScript', 'Motion'],
          outcome: '+42% en solicitudes de demo calificadas durante los primeros 60 días tras el lanzamiento.',
        },
        {
          slug: 'kuramed-healthtech-mobile',
          client: 'Caso 02 — HealthTech Mobile',
          clientName: 'KuraMed App',
          industry: 'Salud Digital · Mobile iOS/Android',
          title: 'App móvil y sistema visual para seguimiento clínico.',
          scope: 'Identidad · App iOS/Android',
          year: '2026',
          summary:
            'Experiencia mobile centrada en claridad y accesibilidad, acompañada de identidad visual limpia y kit de redes.',
          challenge:
            'Pacientes y médicos abandonaban el registro diario de signos por pantallas recargadas y flujos confusos en la versión inicial del MVP.',
          solution:
            'Reestructuramos los flujos clave en 3 toques, validamos prototipos asistidos por IA con usuarios reales y empaquetamos un kit de lanzamiento para redes sociales.',
          deliverables: ['Identidad visual limpia', 'Prototipo interactivo móvil', 'App React Native iOS/Android', 'Plantillas de redes'],
          stack: ['UI/UX Mobile', 'React Native', 'Figma', 'Social Kit'],
          outcome: 'Reducción del 55% en tiempo de registro diario y aprobación directa en App Store y Play Store.',
        },
        {
          slug: 'nexoai-saas-copilot',
          client: 'Caso 03 — SaaS con IA',
          clientName: 'NexoAI Workspace',
          industry: 'SaaS · Productividad & IA',
          title: 'Producto web y copiloto inteligente para equipos remotos.',
          scope: 'Producto · IA · Frontend',
          year: '2025',
          summary:
            'Diseño de interfaz, flujos asistidos por LLM y sitio de lanzamiento bilingüe orientado a mercados internacionales.',
          challenge:
            'El equipo fundador tenía un motor LLM potente pero carecía de una interfaz clara donde usuarios no técnicos entendieran cómo automatizar sus tareas.',
          solution:
            'Diseñamos un workspace conversacional limpio con vista previa en vivo de acciones, microinteracciones de estado y web de lanzamiento preparada para Product Hunt.',
          deliverables: ['Arquitectura UX del copiloto', 'Interfaz web en producción', 'Integración de streaming LLM', 'Landing de lanzamiento'],
          stack: ['Product Design', 'Next.js', 'LLM Streaming', 'Design Tokens'],
          outcome: 'Primeros 1,200 usuarios registrados en semana de lanzamiento con retención estable.',
        },
        {
          slug: 'terracraft-ecommerce-arte',
          client: 'Caso 04 — E-commerce & Contenido',
          clientName: 'TerraCraft Studio',
          industry: 'E-commerce · Lifestyle & Diseño',
          title: 'Rebranding, dirección de arte y tienda de alta velocidad.',
          scope: 'Branding · Contenido · Web',
          year: '2025',
          summary:
            'Identidad renovada, producción visual para redes sociales y storefront optimizado para conversión móvil.',
          challenge:
            'Su tienda previa dependía de plantillas pesadas que tardaban más de 5 segundos en cargar y no reflejaban el nivel artesanal de sus piezas.',
          solution:
            'Renovamos el sistema gráfico y packaging, dirigimos la estética visual para pauta y construimos una tienda ultra ligera con checkout directo optimizado.',
          deliverables: ['Rebranding y packaging', 'Dirección de arte y lookbook', 'Storefront rápido', 'Campaña social de lanzamiento'],
          stack: ['Branding', 'Packaging', 'E-commerce', 'Meta Ads Kit'],
          outcome: 'Carga por debajo de 1.2s en 4G y aumento del 31% en tasa de conversión móvil.',
        },
        {
          slug: 'auralabs-marca-global',
          client: 'Caso 05 — Marca Internacional',
          clientName: 'AuraLabs Systems',
          industry: 'B2B Tech · Mercado Global',
          title: 'Sistema gráfico integral y presencia digital global.',
          scope: 'Diseño Gráfico · Web · Redes',
          year: '2025',
          summary:
            'Manual de marca, biblioteca de activos para pauta digital y web corporativa bilingüe.',
          challenge:
            'Necesitaban unificar su comunicación entre presentaciones comerciales, redes en inglés/español y sitio web antes de su ronda semilla.',
          solution:
            'Construimos un sistema modular reutilizable (deck para inversores, piezas sociales y web corporativa) coherente de extremo a extremo.',
          deliverables: ['Brandbook completo', 'Pitch deck para inversores', 'Biblioteca social editable', 'Web corporativa ES/EN'],
          stack: ['Visual System', 'Editorial', 'Astro', 'Pitch Deck'],
          outcome: 'Cierre de ronda pre-seed con identidad consistente en web, deck y canales sociales.',
        },
      ],
    },
    packages: {
      titleLead: 'Un alcance claro',
      titleLight: 'para cada etapa',
      titleEnd: 'de tu marca.',
      subtitle:
        'Trabajamos por proyecto cerrado o como equipo continuo. Todo el código y archivos editables quedan 100% a tu nombre.',
      popularBadge: 'Más solicitado',
      ctaBtn: 'Cotizar modalidad',
      tiers: [
        {
          tag: '01 · Branding + Web',
          name: 'Identidad & Lanzamiento',
          timeline: '2 – 3 semanas',
          ideal: 'Ideal para startups en etapa temprana o marcas que necesitan presencia profesional rápida.',
          features: [
            'Logotipo, isotipo y sistema visual completo',
            'Brandbook digital y archivos editables (SVG/Figma)',
            'Landing page de alta velocidad bilingüe (ES/EN)',
            'Integración directa con WhatsApp y analítica',
          ],
          featured: false,
        },
        {
          tag: '02 · Diseño + Ingeniería',
          name: 'Producto Web / Mobile',
          timeline: '4 – 8 semanas',
          ideal: 'Para SaaS, plataformas a medida, tiendas online o apps móviles listas para escalar.',
          features: [
            'Arquitectura UX/UI completa en Figma',
            'Desarrollo Web (Astro/Next/React) o App iOS & Android',
            'Integración de APIs, pagos, CMS o flujos con IA',
            'QA responsive, SEO técnico y despliegue en producción',
          ],
          featured: true,
        },
        {
          tag: '03 · Retainer / Sprint',
          name: 'Partner Creativo + IA',
          timeline: 'Mensual flexible',
          ideal: 'Tu departamento de diseño gráfico, redes sociales, evolución web y automatización con IA.',
          features: [
            'Sistema mensual de piezas para redes y campañas',
            'Mejoras continuas en web, landing y UX de producto',
            'Automatizaciones y copilotos IA para tu operación',
            'Comunicación directa por Slack/WhatsApp con entregas semanales',
          ],
          featured: false,
        },
      ],
      aiBannerTitle: '¿Necesitas una solución de IA o automatización a medida?',
      aiBannerSub:
        'Diseñamos copilotos LLM, flujos de generación de contenido y conectores internos adaptados a tu equipo.',
      aiBannerBtn: 'Consultar proyecto IA',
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
      aiStackTitle: 'Cómo aplicamos IA en cada entrega',
      aiStack: [
        { label: '01 · Dirección', text: 'Exploración de conceptos y dirección de arte asistida, curada siempre por diseñadores.' },
        { label: '02 · Prototipos 72h', text: 'Validación rápida de interfaces navegables antes de invertir semanas en desarrollo.' },
        { label: '03 · Código limpio', text: 'Ingeniería asistida con revisión humana estricta, pruebas y alto rendimiento.' },
        { label: '04 · Automatización', text: 'Integración real de LLMs, agentes y flujos internos en tus productos.' },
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
          author: 'Carlos Méndez',
          role: 'Founder & CEO · VeloPay (Ejemplo)',
        },
        {
          quote:
            'Tener branding, redes y desarrollo en un solo equipo nos ahorró meses de coordinación entre proveedores.',
          author: 'Laura Ríos',
          role: 'Head of Growth · NexoAI (Ejemplo)',
        },
        {
          quote:
            'Su uso de IA en prototipado nos permitió validar tres direcciones visuales en días y lanzar sin sorpresas.',
          author: 'Diego Navarro',
          role: 'Co-founder · TerraCraft (Ejemplo)',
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
          q: '¿El código fuente y los archivos editables quedan a mi nombre?',
          a: 'Sí, el 100%. Al finalizar el proyecto te entregamos repositorios Git, archivos editables en Figma/SVG y todos los accesos a tu nombre, sin ataduras.',
        },
        {
          q: '¿Cuánto tiempo tarda un proyecto de branding o desarrollo web/mobile?',
          a: 'Un paquete de Identidad & Lanzamiento toma entre 2 y 3 semanas. Un producto web o app móvil a medida suele tomar de 4 a 8 semanas según alcance.',
        },
        {
          q: '¿Puedo contratar solo branding, solo redes o solo desarrollo?',
          a: 'Sí. Trabajamos por módulos (solo identidad, solo web/app o solo contenido) o como equipo integral para lanzamientos completos.',
        },
        {
          q: '¿Cómo funcionan las revisiones y pagos para clientes internacionales?',
          a: 'Trabajamos por hitos (inicio, prototipo/diseño y entrega final) con rondas de ajuste incluidas en cada etapa y métodos de pago internacionales flexibles.',
        },
        {
          q: '¿Incluyen soporte después de lanzar la web o aplicación?',
          a: 'Sí, todos los proyectos de software incluyen soporte post-lanzamiento para estabilidad y ajustes iniciales, además de planes mensuales opcionales de evolución.',
        },
        {
          q: '¿Trabajan con startups fuera de Latinoamérica?',
          a: 'Sí, operamos en formato remoto con entregables y comunicación fluida tanto en español como en inglés across US, LATAM y Europa.',
        },
        {
          q: '¿Cómo iniciamos un proyecto y cuánto tardan en cotizar?',
          a: 'Escríbenos por WhatsApp o usa el formulario del footer con tu idea o enlace actual. En menos de 24 horas hábiles te respondemos con alcance y estimación.',
        },
      ],
    },
    footer: {
      ctaTitle: 'Hablemos de tu próxima marca.',
      ctaSub:
        'Cuéntanos qué quieres construir. Te respondemos por WhatsApp o correo con una propuesta clara en menos de 24 horas.',
      ctaBtn: 'Escribir por WhatsApp',
      formTitle: 'O envíanos un brief rápido',
      formName: 'Nombre o startup',
      formEmail: 'Correo electrónico',
      formNeed: '¿Qué necesitas construir? (Branding, Web/App, Contenido, IA...)',
      formSubmit: 'Enviar mensaje',
      formSending: 'Enviando...',
      formSuccess: '¡Mensaje enviado! Te responderemos en menos de 24 horas.',
      formError: 'No se pudo enviar el formulario. Escríbenos directo por WhatsApp.',
      rights: 'PIXEL Agencia Creativa. Todos los derechos reservados.',
      linksLabel: 'Navegación',
      contactLabel: 'Contacto directo',
      socialLabel: 'Redes y portafolio',
      coverage: 'Remoto · Startups & Clientes Internacionales',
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
      packages: 'Plans',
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
    trust: {
      metrics: [
        { value: '+35', label: 'Brand & digital product launches' },
        { value: '8', label: 'Countries served across startups & teams' },
        { value: '< 24h', label: 'Direct reply with scoped estimate' },
        { value: '100%', label: 'Source code & editable files owned by you' },
      ],
      clientsLabel: 'Sample partner brands & startups',
      clients: ['VeloPay', 'KuraMed', 'NexoAI', 'TerraCraft', 'AuraLabs', 'OrbitOps'],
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
        {
          title: 'Audiovisual Production',
          desc: 'Brand films, spots, social content, and event coverage — from script and shoot to final edit.',
          tags: ['Brand Films', 'Script & Shoot', 'Edit & Motion'],
        },
      ],
    },
    work: {
      title: 'Selected work.',
      subtitle: 'Five real engagements where brand, product, and engineering come together.',
      viewCase: 'View case study',
      inquireCase: 'Inquire about similar scope',
      backToWork: 'Back to portfolio',
      nextProject: 'Next case study',
      labels: {
        challenge: 'The challenge',
        solution: 'What we built',
        deliverables: 'Key deliverables',
        stack: 'Disciplines & stack',
        outcome: 'Impact',
      },
      cases: [
        {
          slug: 'velopay-fintech-b2b',
          client: 'Case 01 — Fintech Startup',
          clientName: 'VeloPay B2B',
          industry: 'Fintech · Cross-border Payments',
          title: 'Modular identity and web platform for B2B payments.',
          scope: 'Branding · UI/UX · Web',
          year: '2026',
          summary:
            'Complete identity overhaul and high-converting web platform with a reusable component system.',
          challenge:
            'VeloPay had a generic visual presence that failed to build trust with finance leaders in the US and LATAM, paired with a slow mobile site.',
          solution:
            'We designed a sharp visual system with tabular typography, interactive settlement visuals, and a fast bilingual Astro site built for demo conversion.',
          deliverables: ['Logo & isometric mark', 'Figma brand guidelines', 'Web design system', 'Bilingual ES/EN site'],
          stack: ['Branding', 'Figma', 'Astro', 'TypeScript', 'Motion'],
          outcome: '+42% increase in qualified demo requests within the first 60 days post-launch.',
        },
        {
          slug: 'kuramed-healthtech-mobile',
          client: 'Case 02 — HealthTech Mobile',
          clientName: 'KuraMed App',
          industry: 'Digital Health · iOS & Android',
          title: 'Mobile app and visual system for clinical tracking.',
          scope: 'Identity · iOS/Android App',
          year: '2026',
          summary:
            'Accessibility-first mobile experience paired with a crisp visual identity and social launch kit.',
          challenge:
            'Patients and clinicians dropped off during daily logging due to cluttered screens and slow navigation in the initial MVP.',
          solution:
            'We condensed core logging flows into 3 taps, validated AI-assisted prototypes with users, and delivered a cohesive social launch kit.',
          deliverables: ['Clean visual identity', 'Interactive mobile prototype', 'iOS/Android React Native app', 'Social media templates'],
          stack: ['Mobile UI/UX', 'React Native', 'Figma', 'Social Kit'],
          outcome: '55% faster daily symptom logging and clean App Store & Play Store approval.',
        },
        {
          slug: 'nexoai-saas-copilot',
          client: 'Case 03 — AI SaaS',
          clientName: 'NexoAI Workspace',
          industry: 'SaaS · Productivity & AI',
          title: 'Web product and smart copilot for distributed teams.',
          scope: 'Product · AI · Frontend',
          year: '2025',
          summary:
            'Interface architecture, LLM-assisted workflows, and a bilingual launch site for international markets.',
          challenge:
            'The founders had a strong LLM backend but lacked an intuitive UI where non-technical teams could preview and trust automations.',
          solution:
            'We crafted a calm conversational workspace with live action previews, crisp status feedback, and a high-converting launch site.',
          deliverables: ['Copilot UX architecture', 'Production web frontend', 'LLM streaming integration', 'Launch landing page'],
          stack: ['Product Design', 'Next.js', 'LLM Streaming', 'Design Tokens'],
          outcome: '1,200+ users onboarded during launch week with strong weekly retention.',
        },
        {
          slug: 'terracraft-ecommerce-arte',
          client: 'Case 04 — E-commerce & Content',
          clientName: 'TerraCraft Studio',
          industry: 'E-commerce · Lifestyle & Design',
          title: 'Rebranding, art direction, and fast storefront.',
          scope: 'Branding · Content · Web',
          year: '2025',
          summary:
            'Refreshed brand identity, social media visual production, and mobile-first storefront.',
          challenge:
            'Their legacy storefront relied on heavy themes taking 5+ seconds to load and didn’t match the craft of their physical products.',
          solution:
            'We refreshed packaging and art direction, produced a paid-social creative kit, and shipped a sub-second mobile storefront.',
          deliverables: ['Rebranding & packaging', 'Art direction & lookbook', 'Fast storefront', 'Launch social campaign'],
          stack: ['Branding', 'Packaging', 'E-commerce', 'Meta Ads Kit'],
          outcome: 'Sub-1.2s load time on 4G and +31% lift in mobile checkout conversion.',
        },
        {
          slug: 'auralabs-marca-global',
          client: 'Case 05 — International Brand',
          clientName: 'AuraLabs Systems',
          industry: 'B2B Tech · Global Market',
          title: 'Comprehensive graphic system and global web presence.',
          scope: 'Graphic Design · Web · Social',
          year: '2025',
          summary:
            'Brand guidelines, paid-media creative kit, and bilingual corporate website.',
          challenge:
            'They needed unified visual communication across investor decks, bilingual social channels, and their corporate website ahead of seed fundraising.',
          solution:
            'We built an end-to-end modular system spanning investor deck, social templates, and a bilingual corporate site.',
          deliverables: ['Full brandbook', 'Investor pitch deck', 'Editable social library', 'Bilingual ES/EN website'],
          stack: ['Visual System', 'Editorial', 'Astro', 'Pitch Deck'],
          outcome: 'Closed pre-seed round with unified visual authority across web, deck, and social.',
        },
      ],
    },
    packages: {
      titleLead: 'Clear scope',
      titleLight: 'for every stage',
      titleEnd: 'of your brand.',
      subtitle:
        'Work with us on fixed-scope projects or ongoing retainers. All source code and editable files belong 100% to you.',
      popularBadge: 'Most popular',
      ctaBtn: 'Request this plan',
      tiers: [
        {
          tag: '01 · Branding + Web',
          name: 'Identity & Launch',
          timeline: '2 – 3 weeks',
          ideal: 'Built for early-stage startups or brands needing a sharp, credible market launch.',
          features: [
            'Logo, isometric mark, and complete visual system',
            'Digital brandbook and editable source files (SVG/Figma)',
            'High-speed bilingual landing page (ES/EN)',
            'Direct WhatsApp conversion & analytics setup',
          ],
          featured: false,
        },
        {
          tag: '02 · Design + Engineering',
          name: 'Web / Mobile Product',
          timeline: '4 – 8 weeks',
          ideal: 'For SaaS platforms, custom web apps, e-commerce, or iOS & Android apps ready to scale.',
          features: [
            'End-to-end UX/UI architecture in Figma',
            'Web (Astro/Next/React) or iOS & Android app build',
            'APIs, payments, CMS, or applied AI workflows',
            'Responsive QA, technical SEO, and production deploy',
          ],
          featured: true,
        },
        {
          tag: '03 · Retainer / Sprint',
          name: 'Creative + AI Partner',
          timeline: 'Flexible monthly',
          ideal: 'Your dedicated team for graphic design, social content, web iteration, and AI automation.',
          features: [
            'Monthly system of social media & campaign assets',
            'Continuous landing page and product UX iterations',
            'Custom AI copilots and workflow automations',
            'Direct Slack/WhatsApp channel with weekly deliveries',
          ],
          featured: false,
        },
      ],
      aiBannerTitle: 'Need a custom AI workflow or LLM integration?',
      aiBannerSub:
        'We build internal copilots, automated content pipelines, and production LLM features tailored to your stack.',
      aiBannerBtn: 'Discuss AI project',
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
      aiStackTitle: 'How we apply AI in every engagement',
      aiStack: [
        { label: '01 · Direction', text: 'AI-assisted concept exploration curated strictly by senior designers.' },
        { label: '02 · 72h Prototypes', text: 'Rapid interactive interface validation before committing weeks of engineering.' },
        { label: '03 · Clean Code', text: 'AI-accelerated builds backed by strict human code review and testing.' },
        { label: '04 · Automation', text: 'Production LLM integrations, agents, and internal workflows inside your product.' },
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
          author: 'Carlos Méndez',
          role: 'Founder & CEO · VeloPay (Sample)',
        },
        {
          quote:
            'Having branding, social content, and engineering in one team saved us months of vendor coordination.',
          author: 'Laura Ríos',
          role: 'Head of Growth · NexoAI (Sample)',
        },
        {
          quote:
            'Their AI-assisted prototyping let us validate three visual directions in days and ship with confidence.',
          author: 'Diego Navarro',
          role: 'Co-founder · TerraCraft (Sample)',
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
          q: 'Do we own 100% of the source code and editable design files?',
          a: 'Yes, 100%. At handoff you receive full Git repositories, editable Figma/SVG files, and all account ownership with zero lock-in.',
        },
        {
          q: 'How long does a branding or web/mobile project take?',
          a: 'An Identity & Launch engagement takes 2–3 weeks. A custom web platform or mobile app typically takes 4–8 weeks depending on scope.',
        },
        {
          q: 'Can we hire Pixel for branding only or web/mobile development only?',
          a: 'Yes. We work modularly (identity only, web/app only, or content) as well as end-to-end launch engagements.',
        },
        {
          q: 'How do revisions and international payments work?',
          a: 'We work in clear milestones (kickoff, design/prototype, and launch) with revision rounds included at every stage and flexible international payment options.',
        },
        {
          q: 'Do you provide post-launch support?',
          a: 'Yes. Every software build includes post-launch stabilization support, plus optional monthly retainers for ongoing growth.',
        },
        {
          q: 'Do you work with international startups?',
          a: 'Yes, we operate remotely with seamless bilingual communication and deliverables in both English and Spanish across the US, LATAM, and Europe.',
        },
        {
          q: 'How do we start and how fast do you quote?',
          a: 'Message us on WhatsApp or submit the quick footer form with your idea or current link. We reply within 24 business hours with scope and an estimate.',
        },
      ],
    },
    footer: {
      ctaTitle: 'Let’s build your next brand.',
      ctaSub:
        'Tell us what you are building. We reply on WhatsApp or email with a clear proposal in under 24 hours.',
      ctaBtn: 'Message on WhatsApp',
      formTitle: 'Or send a quick project brief',
      formName: 'Name or startup',
      formEmail: 'Email address',
      formNeed: 'What do you need to build? (Branding, Web/App, Content, AI...)',
      formSubmit: 'Send message',
      formSending: 'Sending...',
      formSuccess: 'Message sent! We will get back to you within 24 hours.',
      formError: 'Could not send form. Please message us directly on WhatsApp.',
      rights: 'PIXEL Creative Agency. All rights reserved.',
      linksLabel: 'Navigation',
      contactLabel: 'Direct contact',
      socialLabel: 'Social & portfolio',
      coverage: 'Remote · Startups & International Clients',
    },
  },
} as const;

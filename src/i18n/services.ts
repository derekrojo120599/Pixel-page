import type { Locale } from './translations';

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceSection {
  heading: string;
  body: string;
}

export interface ServicePageContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  lead: string;
  sections: ServiceSection[];
  includes: string[];
  timeline: string;
  idealFor: string;
  faqs: ServiceFaq[];
}

export const servicePages: Record<Locale, ServicePageContent[]> = {
  es: [
    {
      slug: 'branding',
      metaTitle: 'Branding e identidad visual para startups | PIXEL',
      metaDescription:
        'Sistemas de marca, logotipos, paletas y brandbooks para startups y equipos que necesitan una identidad coherente en producto, web y campañas.',
      kicker: 'Servicio 01 · Branding',
      h1: 'Branding e identidad visual que no se rompe al escalar.',
      lead:
        'Diseñamos el sistema de marca completo —logotipo, tipografía, color y reglas de uso— para que cada pieza que publiques se reconozca como tuya sin depender de un manual que nadie lee.',
      sections: [
        {
          heading: 'Qué resuelve un sistema de marca',
          body:
            'Cuando la identidad se improvisa canal por canal, el costo aparece en confianza: presentaciones, redes y producto parecen de empresas distintas. Un sistema define jerarquías, proporciones y tono antes de producir piezas, así cualquier persona puede delegar sin perder criterio.',
        },
        {
          heading: 'Cómo trabajamos la identidad',
          body:
            'Partimos de una sesión de dirección con quienes deciden. De ahí salen dos o tres rutas visuales, elegimos una y la cerramos en un brandbook con archivos editables. Nada se entrega sin probarlo en aplicaciones reales: favicon, avatar de redes, mockup de producto y plantilla de pitch.',
        },
        {
          heading: 'Cuándo conviene un rediseño',
          body:
            'Si la marca tiene más de cinco años, si cada canal usa una versión distinta del logo o si el equipo evita usarlo porque no funciona en fondos oscuros, el rediseño se paga solo. También antes de levantar capital: la consistencia visual entra en la due diligence informal.',
        },
      ],
      includes: [
        'Logotipo e isotipo vectoriales (SVG)',
        'Paleta, tipografía y escala tipográfica',
        'Brandbook digital con reglas de uso',
        'Archivos editables en Figma',
        'Aplicaciones: favicon, redes y pitch deck',
        'Plantillas para que el equipo produzca solo',
      ],
      timeline: '2 – 3 semanas',
      idealFor:
        'Startups en etapa temprana, marcas en rediseño y equipos que necesitan delegar piezas sin perder consistencia.',
      faqs: [
        {
          q: '¿El logotipo se entrega en vectores y editable?',
          a: 'Sí. Recibes SVG, PNG y el archivo fuente de Figma con capas nombradas, además del brandbook en PDF.',
        },
        {
          q: '¿Puedo pedir solo el logotipo?',
          a: 'Se puede, pero un logotipo sin color, tipografía ni reglas vuelve a romperse en la siguiente pieza. Recomendamos el sistema completo.',
        },
        {
          q: '¿Cuántas rondas de ajuste incluye?',
          a: 'Dos por etapa: una sobre las rutas visuales y otra sobre la dirección elegida. Los ajustes posteriores se cotizan aparte.',
        },
      ],
    },
    {
      slug: 'diseno-grafico',
      metaTitle: 'Diseño gráfico y contenido para redes y campañas | PIXEL',
      metaDescription:
        'Sistemas de contenido para redes, piezas editoriales y assets de pauta con criterio de marca: plantillas editables y campañas de lanzamiento.',
      kicker: 'Servicio 02 · Contenido',
      h1: 'Diseño gráfico y contenido con criterio de marca.',
      lead:
        'Producimos el sistema de piezas que alimenta tus canales: plantillas editables, campañas de lanzamiento y material editorial que respeta la identidad en lugar de improvisarla cada semana.',
      sections: [
        {
          heading: 'Del diseño puntual al sistema de contenido',
          body:
            'Una pieza aislada resuelve una semana; un sistema de plantillas resuelve un trimestre. Definimos formatos, jerarquías y límites de texto una vez para que el equipo publique sin depender de diseño en cada post.',
        },
        {
          heading: 'Qué producimos',
          body:
            'Carruseles y posts para redes, portadas y miniaturas, presentaciones comerciales, one-pagers, material para ferias y assets de pauta para Meta y LinkedIn en los formatos que exige cada plataforma.',
        },
        {
          heading: 'Dirección de arte para pauta',
          body:
            'Si vas a invertir en anuncios, la pieza es la variable más barata de probar. Entregamos variantes con hipótesis explícitas —mensaje, jerarquía, oferta— para que el testeo tenga algo que aprender.',
        },
      ],
      includes: [
        'Sistema de plantillas editables',
        'Piezas de lanzamiento y campaña',
        'Adaptaciones por plataforma',
        'Presentaciones y one-pagers',
        'Assets de pauta con variantes de testeo',
        'Guía de uso para el equipo',
      ],
      timeline: '1 – 2 semanas',
      idealFor:
        'Equipos con marca definida que necesitan volumen consistente sin contratar un diseñador interno.',
      faqs: [
        {
          q: '¿Las plantillas quedan editables?',
          a: 'Sí, en Figma o Canva según el flujo de tu equipo, con capas y estilos nombrados.',
        },
        {
          q: '¿Incluye redacción de textos?',
          a: 'El alcance base es diseño sobre textos que entregas. Si necesitas redacción, se suma como módulo.',
        },
        {
          q: '¿Cuántas piezas entran en un paquete?',
          a: 'Un paquete típico cubre entre 12 y 20 piezas derivadas de 3 o 4 plantillas maestras.',
        },
      ],
    },
    {
      slug: 'web-mobile',
      metaTitle: 'Desarrollo web y apps móviles de alto rendimiento | PIXEL',
      metaDescription:
        'Sitios y aplicaciones con Astro, React y React Native: rendimiento medido en móvil, SEO técnico, accesibilidad WCAG y código que tu equipo puede mantener.',
      kicker: 'Servicio 03 · Web & Mobile',
      h1: 'Desarrollo web y apps con rendimiento medido.',
      lead:
        'Construimos sitios y aplicaciones con una promesa verificable: métricas de carga medidas en móvil, SEO técnico desde el primer commit y un repositorio que otro equipo puede tomar sin arqueología.',
      sections: [
        {
          heading: 'Qué medimos antes de decir "rápido"',
          body:
            'LCP, CLS e INP en móvil, más el peso real de la primera carga. El presupuesto de rendimiento se acuerda al inicio y se verifica en el despliegue; si la promesa no aparece en el reporte, no está cumplida.',
        },
        {
          heading: 'Arquitectura que sobrevive al cambio de equipo',
          body:
            'Astro para sitios de contenido, React o Next para producto y React Native cuando necesitas iOS y Android con un solo código. Componentes con tokens de diseño, tipado estricto y pruebas en las rutas críticas.',
        },
        {
          heading: 'SEO técnico incluido, no como extra',
          body:
            'Canonical, hreflang, sitemap, datos estructurados, jerarquía de encabezados y enlazado interno forman parte del entregable. Un sitio bonito que no se puede rastrear es un folleto.',
        },
      ],
      includes: [
        'Arquitectura UX/UI en Figma',
        'Implementación en Astro, React o React Native',
        'SEO técnico y datos estructurados',
        'Accesibilidad WCAG AA revisada',
        'Despliegue y CI configurados',
        'Repositorio y activos a tu nombre',
      ],
      timeline: '4 – 8 semanas',
      idealFor:
        'Startups y equipos con producto digital que necesitan lanzar o reemplazar una base técnica que ya no aguanta.',
      faqs: [
        {
          q: '¿Trabajan sobre un código que ya existe?',
          a: 'Sí, con una revisión previa de deuda técnica. Si la base no permite avanzar sin reescribir, lo decimos antes de cotizar.',
        },
        {
          q: '¿El código y la infraestructura quedan a mi nombre?',
          a: 'Sí. Repositorio, cuentas de despliegue y dominios se crean o se transfieren a tu organización.',
        },
        {
          q: '¿Incluye soporte después del lanzamiento?',
          a: 'Todo proyecto de software incluye estabilización post-lanzamiento y la opción de un retainer mensual.',
        },
      ],
    },
    {
      slug: 'ia',
      metaTitle: 'Diseño y desarrollo con IA aplicada a producto | PIXEL',
      metaDescription:
        'Copilotos LLM, automatizaciones y prototipado acelerado con revisión humana: IA con límites de costo, trazabilidad y degradación controlada.',
      kicker: 'Servicio 04 · IA',
      h1: 'IA aplicada que entra en producción.',
      lead:
        'Diseñamos e integramos funciones con modelos de lenguaje donde aportan valor real: copilotos con contexto, automatizaciones internas y prototipado que reduce semanas de exploración a horas.',
      sections: [
        {
          heading: 'Dónde la IA sí paga',
          body:
            'En tareas repetitivas con criterio verificable: resumir, clasificar, redactar borradores, buscar dentro de tu propia documentación. Donde la respuesta debe ser exacta y auditable, la automatización determinista sigue ganando.',
        },
        {
          heading: 'Prototipado con revisión humana',
          body:
            'Usamos generación de variantes para explorar rutas visuales y de copy en horas. La decisión final y el criterio de marca siguen siendo del equipo de diseño: la IA amplía la búsqueda, no firma el resultado.',
        },
        {
          heading: 'Integración y control de costos',
          body:
            'Cada flujo se entrega con límites de contexto, manejo de errores, registro de uso y una estimación de costo por operación. Un copiloto sin presupuesto de tokens es una factura sorpresa.',
        },
      ],
      includes: [
        'Definición de casos de uso con retorno',
        'Copiloto o flujo con LLM en producción',
        'Búsqueda aumentada sobre tu documentación (RAG)',
        'Límites, errores y trazabilidad',
        'Estimación de costo por operación',
        'Transferencia técnica al equipo',
      ],
      timeline: '3 – 6 semanas',
      idealFor:
        'Equipos con un caso de uso concreto y datos propios, cansados de demos que nunca llegan a producción.',
      faqs: [
        {
          q: '¿Usan modelos propios o de terceros?',
          a: 'Integramos proveedores (OpenAI, Anthropic, modelos abiertos) según costo, latencia y privacidad. No entrenamos modelos desde cero.',
        },
        {
          q: '¿Mis datos se usan para entrenar?',
          a: 'No. Configuramos retención y acuerdos del proveedor para que tus datos no entrenen modelos públicos.',
        },
        {
          q: '¿Qué pasa cuando el modelo se equivoca?',
          a: 'Cada flujo define qué se verifica de forma automática, qué requiere revisión humana y cómo se degrada la experiencia.',
        },
      ],
    },
    {
      slug: 'produccion-audiovisual',
      metaTitle: 'Producción audiovisual para marcas y campañas | PIXEL',
      metaDescription:
        'Videos de marca, spots, contenido vertical para redes y cobertura de eventos con guion, rodaje, edición y motion graphics de punta a punta.',
      kicker: 'Servicio 05 · Audiovisual',
      h1: 'Producción audiovisual pensada para distribuirse en cada canal.',
      lead:
        'Guion, rodaje y postproducción bajo una misma dirección creativa: entregamos piezas listas para landing, pauta digital y redes sin improvisar formatos al final.',
      sections: [
        {
          heading: 'De una idea a un sistema de piezas',
          body:
            'No rodamos un solo video que queda guardado en la web. Planificamos el rodaje para extraer cortes horizontales, verticales, ganchos de anuncio y loops silenciosos de una sola jornada de producción.',
        },
        {
          heading: 'Qué incluye la producción',
          body:
            'Trabajamos desde el concepto y el guion técnico hasta la edición, corrección de color, mezcla de audio y motion graphics alineados con tu brandbook y tipografía.',
        },
        {
          heading: 'Cuándo conviene producir video',
          body:
            'En lanzamientos de producto, rondas comerciales, campañas de pauta o cobertura de eventos clave donde una foto estática no alcanza para explicar cómo funciona tu propuesta.',
        },
      ],
      includes: [
        'Concepto creativo, guion y plan de rodaje',
        'Dirección y producción audiovisual',
        'Edición, color y mezcla de audio',
        'Motion graphics y subtítulos de marca',
        'Versiones adaptadas (16:9, 9:16 y 1:1)',
        'Archivos finales optimizados para web y redes',
      ],
      timeline: '2 – 4 semanas',
      idealFor:
        'Marcas y startups que necesitan video de lanzamiento, contenido recurrente o cobertura de eventos con estándar editorial.',
      faqs: [
        {
          q: '¿Entregan cortes para redes sociales además del video principal?',
          a: 'Sí. Planificamos las entregas por formato desde el guion para que recibas la pieza principal y sus adaptaciones verticales y de pauta.',
        },
        {
          q: '¿Trabajan solo con material rodado o también edición y motion?',
          a: 'Ambos. Podemos encargarnos de la producción completa o editar y animar material ya grabado por tu equipo.',
        },
        {
          q: '¿Incluyen subtítulos y música con licencia?',
          a: 'Sí. Todos los entregables incluyen música licenciada para uso comercial y subtítulos diseñados según la identidad de tu marca.',
        },
      ],
    },
  ],
  en: [
    {
      slug: 'branding',
      metaTitle: 'Branding and visual identity for startups | PIXEL',
      metaDescription:
        'Brand systems, logos, palettes, and brandbooks for startups and teams that need one identity across product, web, and campaigns.',
      kicker: 'Service 01 · Branding',
      h1: 'Branding and visual identity that survives scale.',
      lead:
        'We design the full brand system — logo, type, color, and usage rules — so every asset you publish reads as yours without depending on a manual nobody opens.',
      sections: [
        {
          heading: 'What a brand system actually fixes',
          body:
            'When identity is improvised channel by channel, the cost shows up as trust: decks, social, and product look like different companies. A system defines hierarchy, proportion, and tone before production, so anyone can delegate without losing judgement.',
        },
        {
          heading: 'How we build the identity',
          body:
            'We start with one direction session with the people who decide. From there come two or three visual routes, we pick one, and close it in a brandbook with editable files. Nothing ships before it is tested on real applications: favicon, social avatar, product mockup, and pitch template.',
        },
        {
          heading: 'When a rebrand pays for itself',
          body:
            'If the brand is over five years old, if each channel uses a different logo version, or if the team avoids it because it fails on dark surfaces, the rebrand pays for itself. Also before raising: visual consistency is part of informal due diligence.',
        },
      ],
      includes: [
        'Vector logo and mark (SVG)',
        'Palette, typography, and type scale',
        'Digital brandbook with usage rules',
        'Editable Figma source files',
        'Applications: favicon, social, pitch deck',
        'Templates the team can run without us',
      ],
      timeline: '2 – 3 weeks',
      idealFor:
        'Early-stage startups, brands mid-rebrand, and teams that need to delegate assets without losing consistency.',
      faqs: [
        {
          q: 'Do we get the logo as vectors and editable files?',
          a: 'Yes. You receive SVG, PNG, and the Figma source with named layers, plus the brandbook as a PDF.',
        },
        {
          q: 'Can we commission only the logo?',
          a: 'You can, but a logo without color, type, or rules breaks again in the next asset. We recommend the full system.',
        },
        {
          q: 'How many revision rounds are included?',
          a: 'Two per stage: one on the visual routes and one on the chosen direction. Later changes are quoted separately.',
        },
      ],
    },
    {
      slug: 'diseno-grafico',
      metaTitle: 'Graphic design and content for social and campaigns | PIXEL',
      metaDescription:
        'Content systems for social, editorial pieces, and paid-media assets with brand judgement: editable templates and launch campaigns.',
      kicker: 'Service 02 · Content',
      h1: 'Graphic design and content with brand judgement.',
      lead:
        'We produce the system of assets that feeds your channels: editable templates, launch campaigns, and editorial material that respects the identity instead of improvising it every week.',
      sections: [
        {
          heading: 'From one-off design to a content system',
          body:
            'A single asset solves a week; a template system solves a quarter. We define formats, hierarchy, and text limits once so the team can publish without waiting on design for every post.',
        },
        {
          heading: 'What we produce',
          body:
            'Social carousels and posts, covers and thumbnails, sales decks, one-pagers, event material, and paid-media assets for Meta and LinkedIn in the formats each platform requires.',
        },
        {
          heading: 'Art direction for paid media',
          body:
            'If you are spending on ads, the creative is the cheapest variable to test. We ship variants with explicit hypotheses — message, hierarchy, offer — so the test has something to learn from.',
        },
      ],
      includes: [
        'Editable template system',
        'Launch and campaign assets',
        'Platform-specific adaptations',
        'Decks and one-pagers',
        'Paid-media assets with test variants',
        'Usage guide for the team',
      ],
      timeline: '1 – 2 weeks',
      idealFor:
        'Teams with a defined brand that need consistent volume without hiring an in-house designer.',
      faqs: [
        {
          q: 'Are the templates editable?',
          a: 'Yes, in Figma or Canva depending on your team workflow, with named layers and styles.',
        },
        {
          q: 'Does it include copywriting?',
          a: 'The base scope is design over copy you provide. If you need writing, it is added as a module.',
        },
        {
          q: 'How many assets are included?',
          a: 'A typical package covers 12 to 20 assets derived from 3 or 4 master templates.',
        },
      ],
    },
    {
      slug: 'web-mobile',
      metaTitle: 'High-performance web development and mobile apps | PIXEL',
      metaDescription:
        'Sites and apps with Astro, React, and React Native: measured mobile performance, technical SEO, WCAG accessibility, and code your team can maintain.',
      kicker: 'Service 03 · Web & Mobile',
      h1: 'Web development and apps with measured performance.',
      lead:
        'We build sites and applications with a verifiable promise: mobile load metrics, technical SEO from the first commit, and a repository another team can pick up without archaeology.',
      sections: [
        {
          heading: 'What we measure before saying "fast"',
          body:
            'Mobile LCP, CLS, and INP, plus the real weight of the first load. The performance budget is agreed up front and checked at deploy; if the promise is not in the report, it is not delivered.',
        },
        {
          heading: 'Architecture that survives team changes',
          body:
            'Astro for content sites, React or Next for product, and React Native when you need iOS and Android from one codebase. Components backed by design tokens, strict typing, and tests on critical paths.',
        },
        {
          heading: 'Technical SEO included, not an add-on',
          body:
            'Canonical, hreflang, sitemap, structured data, heading hierarchy, and internal linking are part of the deliverable. A beautiful site that cannot be crawled is a brochure.',
        },
      ],
      includes: [
        'UX/UI architecture in Figma',
        'Implementation in Astro, React, or React Native',
        'Technical SEO and structured data',
        'WCAG AA accessibility review',
        'Deploy and CI configured',
        'Repository and assets in your name',
      ],
      timeline: '4 – 8 weeks',
      idealFor:
        'Startups and product teams that need to launch or replace a technical base that no longer holds.',
      faqs: [
        {
          q: 'Do you work on existing code?',
          a: 'Yes, after a technical debt review. If the base cannot move forward without a rewrite, we say so before quoting.',
        },
        {
          q: 'Do we own the code and infrastructure?',
          a: 'Yes. Repository, deploy accounts, and domains are created in or transferred to your organization.',
        },
        {
          q: 'Is post-launch support included?',
          a: 'Every software project includes post-launch stabilization and the option of a monthly retainer.',
        },
      ],
    },
    {
      slug: 'ia',
      metaTitle: 'AI design and development for real products | PIXEL',
      metaDescription:
        'LLM copilots, automations, and accelerated prototyping with human review: AI with cost limits, traceability, and controlled degradation.',
      kicker: 'Service 04 · AI',
      h1: 'Applied AI that reaches production.',
      lead:
        'We design and integrate language-model features where they earn their place: copilots with context, internal automations, and prototyping that cuts weeks of exploration down to hours.',
      sections: [
        {
          heading: 'Where AI actually pays',
          body:
            'In repetitive tasks with verifiable judgement: summarizing, classifying, drafting, searching your own documentation. Where the answer must be exact and auditable, deterministic automation still wins.',
        },
        {
          heading: 'Prototyping with human review',
          body:
            'We use variant generation to explore visual and copy routes in hours. Final decisions and brand judgement stay with the design team: AI widens the search, it does not sign the work.',
        },
        {
          heading: 'Integration and cost control',
          body:
            'Every flow ships with context limits, error handling, usage logging, and a cost-per-operation estimate. A copilot without a token budget is a surprise invoice.',
        },
      ],
      includes: [
        'Use cases defined by return',
        'Copilot or LLM flow in production',
        'Retrieval over your own documentation (RAG)',
        'Limits, error handling, and traceability',
        'Cost-per-operation estimate',
        'Technical handover to your team',
      ],
      timeline: '3 – 6 weeks',
      idealFor:
        'Teams with a concrete use case and their own data, tired of demos that never reach production.',
      faqs: [
        {
          q: 'Do you use your own models or third-party ones?',
          a: 'We integrate providers (OpenAI, Anthropic, open models) based on cost, latency, and privacy. We do not train models from scratch.',
        },
        {
          q: 'Is my data used for training?',
          a: 'No. We configure provider retention and agreements so your data does not train public models.',
        },
        {
          q: 'What happens when the model is wrong?',
          a: 'Every flow defines what is verified automatically, what requires human review, and how the experience degrades.',
        },
      ],
    },
    {
      slug: 'produccion-audiovisual',
      metaTitle: 'Audiovisual production for brands and campaigns | PIXEL',
      metaDescription:
        'Brand films, spots, vertical social video, and event coverage — script, shoot, editing, and motion graphics built for every channel.',
      kicker: 'Service 05 · Audiovisual',
      h1: 'Audiovisual production designed to ship across every channel.',
      lead:
        'Script, shoot, and post-production under one creative direction: deliverables built for landing pages, paid ads, and social feeds without scrambling for cutdowns afterward.',
      sections: [
        {
          heading: 'From one idea to a multi-format kit',
          body:
            'We do not shoot a single hero film that gathers dust. Every shoot is planned to pull horizontal edits, vertical reels, ad hooks, and silent web loops from one production day.',
        },
        {
          heading: 'What production covers',
          body:
            'We handle concept and shot list through editing, color grading, audio mixing, and motion graphics aligned with your brandbook and typography.',
        },
        {
          heading: 'When video pays off',
          body:
            'Product launches, commercial pitches, paid campaigns, and key events where a static image cannot explain how your offering works.',
        },
      ],
      includes: [
        'Creative concept, script, and shot list',
        'Direction and audiovisual production',
        'Editing, color grading, and audio mix',
        'Brand motion graphics and captions',
        'Aspect-ratio cutdowns (16:9, 9:16, 1:1)',
        'Final exports optimized for web and social',
      ],
      timeline: '2 – 4 weeks',
      idealFor:
        'Brands and startups that need launch films, recurring social video, or event coverage with editorial polish.',
      faqs: [
        {
          q: 'Do you deliver social cutdowns alongside the main film?',
          a: 'Yes. Formats are scoped in the script so you get the hero piece plus vertical and paid-ad cutdowns from the same shoot.',
        },
        {
          q: 'Do you only handle full shoots, or editing and motion too?',
          a: 'Both. We can run end-to-end production or edit and animate footage your team already captured.',
        },
        {
          q: 'Are captions and licensed music included?',
          a: 'Yes. Every delivery includes commercially licensed music and captions styled to match your brand identity.',
        },
      ],
    },
  ],
};

export const serviceSlugs = servicePages.es.map((service) => service.slug);

export function getServicePage(locale: Locale, slug: string): ServicePageContent | undefined {
  return servicePages[locale].find((service) => service.slug === slug);
}

export function serviceHref(locale: Locale, slug: string): string {
  return locale === 'es' ? `/servicios/${slug}/` : `/en/services/${slug}/`;
}

export function serviceAltHref(locale: Locale, slug: string): string {
  return locale === 'es' ? `/en/services/${slug}/` : `/servicios/${slug}/`;
}

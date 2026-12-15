import type { APIRoute } from 'astro';
import { SITE_URL, translations } from '../i18n/translations';
import { serviceSlugs } from '../i18n/services';

interface RoutePair {
  es: string;
  en: string;
}

function routePairs(): RoutePair[] {
  const pairs: RoutePair[] = [{ es: '/', en: '/en/' }];

  for (const item of translations.es.work.cases) {
    pairs.push({ es: `/proyectos/${item.slug}/`, en: `/en/projects/${item.slug}/` });
  }

  for (const slug of serviceSlugs) {
    pairs.push({ es: `/servicios/${slug}/`, en: `/en/services/${slug}/` });
  }

  return pairs;
}

function absolute(path: string): string {
  return new URL(path, SITE_URL).href;
}

export const GET: APIRoute = () => {
  const entries = routePairs()
    .map(({ es, en }) => {
      const alternate = (hreflang: string, href: string) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`;

      const url = (loc: string, alternates: string[]) =>
        [
          '  <url>',
          `    <loc>${loc}</loc>`,
          ...alternates,
          '  </url>',
        ].join('\n');

      const shared = [
        alternate('es', absolute(es)),
        alternate('en', absolute(en)),
        alternate('x-default', absolute(es)),
      ];

      return [url(absolute(es), shared), url(absolute(en), shared)].join('\n');
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

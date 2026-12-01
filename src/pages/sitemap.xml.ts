import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, CATEGORIES } from '@/data/site';

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).filter((a) => a.data.status === 'published');
  const reviews = (await getCollection('airports')).filter((a) => a.data.status === 'published');

  const staticPages: { path: string; lastmod: string; priority: string; changefreq: string }[] = [
    { path: '/', lastmod: SITE.verifiedDate, priority: '1.0', changefreq: 'daily' },
    { path: '/airport/', lastmod: SITE.verifiedDate, priority: '0.95', changefreq: 'weekly' },
    { path: '/airport/ranking/', lastmod: SITE.verifiedDate, priority: '0.95', changefreq: 'weekly' },
    { path: '/airport/compare/', lastmod: SITE.verifiedDate, priority: '0.9', changefreq: 'weekly' },
    { path: '/technology/', lastmod: SITE.verifiedDate, priority: '0.9', changefreq: 'daily' },
    { path: '/ai/', lastmod: SITE.verifiedDate, priority: '0.85', changefreq: 'weekly' },
    { path: '/apple/', lastmod: SITE.verifiedDate, priority: '0.85', changefreq: 'weekly' },
    { path: '/nvidia/', lastmod: SITE.verifiedDate, priority: '0.85', changefreq: 'weekly' },
    { path: '/gaming/', lastmod: SITE.verifiedDate, priority: '0.85', changefreq: 'weekly' },
    { path: '/guides/', lastmod: SITE.verifiedDate, priority: '0.85', changefreq: 'weekly' },
    { path: '/search/', lastmod: SITE.verifiedDate, priority: '0.5', changefreq: 'weekly' },
    { path: '/about/', lastmod: SITE.verifiedDate, priority: '0.6', changefreq: 'monthly' },
    { path: '/contact/', lastmod: SITE.verifiedDate, priority: '0.5', changefreq: 'monthly' },
    { path: '/privacy/', lastmod: SITE.verifiedDate, priority: '0.4', changefreq: 'yearly' },
    { path: '/disclaimer/', lastmod: SITE.verifiedDate, priority: '0.4', changefreq: 'yearly' },
    { path: '/affiliate-disclosure/', lastmod: SITE.verifiedDate, priority: '0.5', changefreq: 'yearly' },
  ];

  const categoryPages = Object.values(CATEGORIES).map((c) => ({
    path: `/categories/${c.slug}/`,
    lastmod: SITE.verifiedDate,
    priority: '0.65',
    changefreq: 'weekly',
  }));

  const airportPages = reviews.map((r) => ({
    path: `/airport/reviews/${r.data.airportSlug}/`,
    lastmod: r.data.updatedAt,
    priority: '0.85',
    changefreq: 'weekly',
  }));

  const articlePages = articles.map((a) => ({
    path: `/technology/${a.id}/`,
    lastmod: a.data.updatedAt,
    priority: a.data.featured ? '0.9' : '0.8',
    changefreq: 'weekly',
  }));

  const allUrls = [...staticPages, ...airportPages, ...articlePages, ...categoryPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${SITE.url}${u.path}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/data/site';

export const GET: APIRoute = async (context) => {
  const articles = (await getCollection('articles')).filter((a) => a.data.status === 'published');
  const reviews = (await getCollection('airports')).filter((a) => a.data.status === 'published');

  const items = [
    ...articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: new Date(a.data.publishedAt),
      link: `/technology/${a.id}/`,
    })),
    ...reviews.map((r) => ({
      title: r.data.title,
      description: r.data.description,
      pubDate: new Date(r.data.publishedAt),
      link: `/airport/reviews/${r.data.airportSlug}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE.name}（${SITE.domain}）— 科技深度与机场核验评测`,
    description: SITE.description,
    site: context.site || SITE.url,
    items,
    customData: '<language>zh-cn</language>',
  });
};

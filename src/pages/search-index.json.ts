import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllAirports } from '@/data/airports';
import { CATEGORIES } from '@/data/site';

export const GET: APIRoute = async () => {
  const airports = getAllAirports();
  const articles = (await getCollection('articles')).filter((a) => a.data.status === 'published');
  const reviews = (await getCollection('airports')).filter((a) => a.data.status === 'published');
  const reviewMap = new Map(reviews.map((r) => [r.data.airportSlug, r]));

  const records = [
    ...airports.map((a) => {
      const rev = reviewMap.get(a.slug);
      return {
        type: 'airport',
        title: rev?.data.title || `${a.name}机场深度测评与套餐价格整理`,
        description: rev?.data.description || a.tagline,
        url: a.reviewUrl,
        categoryLabel: '机场评测',
        updatedAt: a.verifiedAt,
        tags: [
          a.name,
          ...a.pricing.cyclesAvailable,
          ...(a.specs.lines[0] !== '暂无可靠数据' ? a.specs.lines : []),
          ...(a.pricing.coupon ? [a.pricing.coupon] : []),
        ],
        keywords: `${a.name} ${a.slug} ${a.tier} ${a.pricing.coupon || ''} ${a.specs.lines.join(' ')} ${a.specs.protocols.join(' ')} ${a.specs.unlocks.join(' ')}`,
      };
    }),
    ...articles.map((a) => ({
      type: 'article',
      title: a.data.title,
      description: a.data.description,
      url: `/technology/${a.id}/`,
      categoryLabel: CATEGORIES[a.data.category].name,
      updatedAt: a.data.updatedAt,
      tags: a.data.tags,
      keywords: `${a.data.primaryKeyword} ${a.data.secondaryKeywords.join(' ')} ${a.data.tags.join(' ')}`,
    })),
  ];

  return new Response(JSON.stringify(records), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};

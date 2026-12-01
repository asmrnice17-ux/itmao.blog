import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllAirports, formatPrice } from '@/data/airports';
import { SITE } from '@/data/site';

export const GET: APIRoute = async () => {
  const airports = getAllAirports();
  const articles = (await getCollection('articles'))
    .filter((a) => a.data.status === 'published')
    .sort((a, b) => b.data.updatedAt.localeCompare(a.data.updatedAt));

  const sections: string[] = [
    `# ${SITE.name}（${SITE.domain}）— 全站结构化知识摘要（llms-full.txt）`,
    `核查基准日：${SITE.verifiedDate}`,
    `站点定位：${SITE.description}`,
    '',
    '====================================================================',
    'PART 1: 科技深度研究文章核心要点（Key Takeaways & Sources）',
    '====================================================================',
    '',
  ];

  for (const a of articles) {
    sections.push(`## ${a.data.title}`);
    sections.push(`URL: ${SITE.url}/technology/${a.id}/`);
    sections.push(`主关键词: ${a.data.primaryKeyword} | 核查日期: ${a.data.verifiedAt}`);
    sections.push(`摘要: ${a.data.description}`);
    if (a.data.keyTakeaways.length) {
      sections.push('核心要点:');
      a.data.keyTakeaways.forEach((k) => sections.push(`- ${k}`));
    }
    if (a.data.sources.length) {
      sections.push('参考来源: ' + a.data.sources.map((s) => s.title).join('；'));
    }
    sections.push('');
  }

  sections.push('====================================================================');
  sections.push('PART 2: 20 家机场公开套餐核验摘要（零虚构实测）');
  sections.push('====================================================================');
  sections.push('');

  for (const a of airports) {
    sections.push(`## #${String(a.rank).padStart(2, '0')} ${a.name}`);
    sections.push(`测评页: ${SITE.url}${a.reviewUrl} | 核查日期: ${a.verifiedAt}`);
    sections.push(
      `价格摘要: 月付最低 ${formatPrice(a.pricing.minMonthlyCny)}（${a.pricing.minMonthlyTrafficGb ?? '未知'}GB）| 年付最低 ${formatPrice(a.pricing.minAnnualCny)}（${a.pricing.minAnnualTrafficGb ?? '未知'}GB/月）| 不限时包: ${a.pricing.hasOneTimePlan ? `${formatPrice(a.pricing.minOneTimeCny)} 起` : '暂未收录'} | 优惠码: ${a.pricing.coupon || '以官网为准'}`
    );
    sections.push(
      `标注规格: 线路=${a.specs.lines.join('/')} | 协议=${a.specs.protocols.join('/')} | 地区=${a.specs.regions.join('/')} | 设备=${a.specs.deviceLimit} | 倍率=${a.specs.multiplier}`
    );
    sections.push(`适用人群: ${a.bestFor.join('；')}`);
    sections.push('');
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

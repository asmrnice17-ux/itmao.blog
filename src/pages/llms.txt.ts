import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllAirports, formatPrice } from '@/data/airports';
import { SITE, CATEGORIES } from '@/data/site';

export const GET: APIRoute = async () => {
  const airports = getAllAirports();
  const articles = (await getCollection('articles'))
    .filter((a) => a.data.status === 'published')
    .sort((a, b) => b.data.updatedAt.localeCompare(a.data.updatedAt));

  const lines: string[] = [
    `# ${SITE.name}（${SITE.domain}）`,
    '',
    `> ${SITE.description}`,
    `> 核查日期：${SITE.verifiedDate} | 编辑原则：事实与观点分离、零虚构实测与零虚假评分、缺失字段明确标注「暂无可靠数据」。`,
    '',
    '## 核心入口与专题页面',
    `- [首页](${SITE.url}/)：品牌总览、热门科技深度文章与精选机场入口`,
    `- [机场推荐中心](${SITE.url}/airport/)：20 家机场公开套餐与选购场景索引`,
    `- [20 家机场排行榜](${SITE.url}/airport/ranking/)：按月付、年付、不限时流量包与专线标注筛选排序`,
    `- [机场横向对比工具](${SITE.url}/airport/compare/)：最多 4 家机场并排对比价格、流量、周期与协议`,
    `- [科技资讯总览](${SITE.url}/technology/)：AI、NVIDIA、Apple、航天与游戏深度专题`,
    `- [AI 专题](${SITE.url}/ai/)：AI Agent、MCP、AI 编程与生成式搜索引擎（GEO）`,
    `- [Apple 专题](${SITE.url}/apple/)：iPhone 18 官方与传闻核查、Apple Silicon M5/M6 与 Siri AI`,
    `- [NVIDIA 专题](${SITE.url}/nvidia/)：Vera Rubin 架构、HBM4 与 CUDA vs ROCm 算力分析`,
    `- [游戏专题](${SITE.url}/gaming/)：GTA 6 官方发售、RAGE 引擎与 PC 版前瞻`,
    `- [网络与选购指南](${SITE.url}/guides/)：机场选购方法论与代理协议技术对比`,
    `- [关于我们与编辑原则](${SITE.url}/about/)：多源交叉验证方法与资料来源政策`,
    `- [联盟推广披露](${SITE.url}/affiliate-disclosure/)：商业透明声明`,
    '',
    '## 科技深度文章（已发布）',
    ...articles.map(
      (a) =>
        `- [${a.data.title}](${SITE.url}/technology/${a.id}/)：[${CATEGORIES[a.data.category].shortName}] ${a.data.description}（核查：${a.data.verifiedAt}）`
    ),
    '',
    '## 20 家机场独立深度测评（核查日期：' + SITE.verifiedDate + '）',
    ...airports.map(
      (a) =>
        `- [${a.name}深度测评](${SITE.url}${a.reviewUrl})：月付 ${formatPrice(a.pricing.minMonthlyCny)} 起，年付 ${formatPrice(a.pricing.minAnnualCny)} 起，共 ${a.plans.length} 套公开套餐；${a.tagline}`
    ),
    '',
    '## 完整摘要版',
    `- [llms-full.txt](${SITE.url}/llms-full.txt)：包含 20 家机场核心参数摘要与全部科技文章核心要点（Key Takeaways）`,
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

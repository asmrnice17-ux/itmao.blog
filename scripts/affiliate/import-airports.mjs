import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const AFF_JSON_PATH = path.join(ROOT, 'AFF链接', 'aff-links.json');
const AIRPORTS_DIR = path.join(ROOT, 'src', 'data', 'airports');
const FUNCTIONS_GO_DIR = path.join(ROOT, 'functions', 'go');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DOCS_OPS_DIR = path.join(ROOT, 'docs', 'operations');

const VERIFIED_DATE = '2026-12-01';

// Stable semantic slug & editorial ordering & positioning (derived strictly from local AFF dataset)
const PLATFORM_META = {
  '唯兔云': {
    slug: 'weituyun',
    displayName: '唯兔云',
    rank: 1,
    tier: '高性价比入门与多档位全覆盖',
    tagline: '低至 ¥14.9/月起步，提供 10 套覆盖年付、月付至永久不限时的灵活方案',
    bestFor: ['预算敏感新手', '轻度至中重度月付用户', '需要永久不限时备用流量包的用户'],
    highlights: ['年付优惠低至 ¥79.9/年（折合 ¥6.66/月）', '提供官方优惠码 rabbit', '覆盖 100GB–1.4TB 月付及 100GB/200GB/500GB 永久包'],
  },
  '微风': {
    slug: 'weifeng',
    displayName: '微风网络',
    rank: 2,
    tier: '全 IPLC 专线与不限时双轨',
    tagline: '标注全 IPLC 专线且不限设备数与速率，覆盖年付、月付及大额不限时流量包',
    bestFor: ['看重专线低延迟体验的用户', '多设备同时在线家庭/个人用户', '需要大额不限时流量包的备用人群'],
    highlights: ['清风年付 ¥99/年（折合 ¥8.25/月），官方标注全 IPLC 专线', '不限设备数、不限速', '提供 270GB/570GB 永久不限时包'],
  },
  '暮光': {
    slug: 'muguang',
    displayName: '暮光',
    rank: 3,
    tier: 'BGP+专线 1× 倍率 AI/流媒体全能',
    tagline: '官方标注全节点 1× 倍率、IPLC/BGP 专线与原生 IP，覆盖 AI 工具与 4K/8K 流媒体场景',
    bestFor: ['ChatGPT / Claude 重度使用者', 'Netflix / Disney+ 4K 流媒体观众', '多设备不限速稳定主力需求'],
    highlights: ['全节点统一 1× 倍率，官方标注晚高峰不限速', '明确标注 Shadowsocks 协议与原生 IP 解锁', '覆盖 ¥20/月 120GB 至 ¥180/月 1.5TB 及 150GB 永久包'],
  },
  '飞猫云': {
    slug: 'feimao',
    displayName: '飞猫云',
    rank: 4,
    tier: '梯队清晰的学生与大流量月付',
    tagline: '提供 ¥84/年学生版入门及最高 1TB 月付/永久大流量包，档位梯度简洁明了',
    bestFor: ['学生群体与轻度年付用户', '150GB–1TB 中高流量月付用户', '需要单次 1TB 不限时流量包的用户'],
    highlights: ['学生版 ¥84/年（折合 ¥7/月，50GB/月）', '月付覆盖 150GB/300GB/600GB/1TB 四档', '支持 1TB 不限时套餐（¥680）'],
  },
  '大佬云': {
    slug: 'dalaoyun',
    displayName: '大佬云',
    rank: 5,
    tier: 'IEPL/IPLC 专线全倍率与 7×24 客服',
    tagline: '官方标注全线路 IEPL/IPLC 专线、1× 倍率、多区域节点与 7×24 客服支持',
    bestFor: ['关注售后响应与全平台兼容的用户', 'AI 生产力工具与流媒体用户', '中大流量多设备稳定主力人群'],
    highlights: ['¥19.99/月起（100GB/月），年付活动包 ¥96/年', '官方标注 IEPL/IPLC 专线、全节点 1× 倍率与 7×24 客服', '明确标注港台日韩新美及欧美多区域节点'],
  },
  'U1S1': {
    slug: 'u1s1',
    displayName: 'U1S1',
    rank: 6,
    tier: '直白梯度与高额定制方案',
    tagline: '从 ¥96/年轻量包到 1.5TB 月付及定制套餐，定价结构直观且附带官方优惠码',
    bestFor: ['喜欢简单直接套餐划分的用户', '120GB–1.5TB 月付用户', '有定制流量需求的企业或工作室'],
    highlights: ['提供官方优惠码 U1S1', '年付 ¥96/年（60GB/月），月付 ¥20/月起（120GB/月）', '最高提供 1.5TB/月 及 ¥600/月 定制方案'],
  },
  '灵猫': {
    slug: 'lingmao',
    displayName: '灵猫',
    rank: 7,
    tier: '年付多档位与季付/不限时全系',
    tagline: '提供 3 档年付、季付、月付及永久不限时共 8 套方案，附带官方优惠码 lingmao',
    bestFor: ['倾向年付锁定低月均成本的用户', '需要季付或 100GB/500GB 不限时包的用户', '中等流量日常办公与影音人群'],
    highlights: ['提供官方优惠码 lingmao', '年付三档覆盖 45GB/150GB/300GB 每月流量', '全系标注按购买日每 30 天自动重置'],
  },
  '无忧': {
    slug: 'wuyou',
    displayName: '无忧链接',
    rank: 8,
    tier: '亲民月付入门与双档不限时',
    tagline: '年付低至 ¥79/年、月付 ¥19/月起，配套 100GB 与 300GB 永久不限时方案',
    bestFor: ['追求 ¥20 以内月付起步的务实用户', '年付轻量日常查阅资料人群', '需要 100GB/300GB 永久备用包的用户'],
    highlights: ['MINI 链接年付 ¥79/年（折合 ¥6.58/月）', '舒心链接 ¥19/月 100GB，按购买日自动重置', '提供 100GB（¥108）与 300GB（¥298）永久不限时包'],
  },
  'firefly': {
    slug: 'firefly',
    displayName: 'Firefly',
    rank: 9,
    tier: '清晰分级月付+永久包',
    tagline: '涵盖年付、Lite/Plus/Blaze/Nova 四档月付及 100GB 永久不限时包，附带优惠码 firefly',
    bestFor: ['中高频 150GB–1TB 月付用户', '需要官方优惠码降低首单成本的用户', '轻量年付或 100GB 备用流量需求'],
    highlights: ['提供官方优惠码 firefly', '年付版 ¥96/年（60GB/月），月付 ¥25/月 150GB 起', '配套 ¥100 / 100GB 永久不限时包'],
  },
  '闪跃': {
    slug: 'shanyue',
    displayName: '闪跃',
    rank: 10,
    tier: '精简五档月付与年付组合',
    tagline: '精简 5 套核心套餐，覆盖 60GB 年付至 1TB 月付，结构干净易于决策',
    bestFor: ['偏好精简套餐、快速决策的用户', '150GB–1TB 常规月付流量需求', '追求每月重置周期透明的用户'],
    highlights: ['年付版 ¥96/年（折合 ¥8/月，60GB/月）', '月付 ¥24/月 150GB 起步，单 GB 价格随档位递减', '最高档跃迁版 ¥134/月 1TB 流量'],
  },
  '跨界': {
    slug: 'kuajieyun',
    displayName: '跨界云',
    rank: 11,
    tier: '高配额月付大流量优选',
    tagline: '中高端月付流量给足（330GB/830GB/1.8TB），适合大流量下载与高清影音',
    bestFor: ['每月消耗 300GB–1.8TB 的重度流量用户', '需要高单价流量比的月付人群', '轻量年付日常用户'],
    highlights: ['最高档无界版 ¥130/月提供 1.8TB 流量，单位流量成本突出', '月付 ¥20/月 120GB 起，全系按购买日重置', '年付版 ¥96/年（60GB/月）'],
  },
  '光速云': {
    slug: 'guangsuyun',
    displayName: '光速云',
    rank: 12,
    tier: '多档月付+1TB 不限时+定制',
    tagline: '¥23/月起 148GB，涵盖 7 套方案并附带官方优惠码 guangsuyun',
    bestFor: ['150GB–900GB 中高流量日常用户', '有 1TB 永久不限时包需求的用户', '需要官方优惠码叠加优惠的买家'],
    highlights: ['提供官方优惠码 guangsuyun', '极速版 ¥23/月 148GB，流光版 ¥34/月 238GB', '提供 1TB 不限时套餐（¥680）及定制方案'],
  },
  '星岛梦': {
    slug: 'xingdaomeng',
    displayName: '星岛梦',
    rank: 13,
    tier: '永久不限时三档与全周期矩阵',
    tagline: '拥有 9 套完整方案，永久不限时包覆盖 100GB/300GB/1TB 三档，附带优惠码 xingdaomeng',
    bestFor: ['重点寻找多档位永久不限时包的用户', '需要月付/年付/定制全覆盖的用户', '按购买日重置偏好的长期使用者'],
    highlights: ['提供官方优惠码 xingdaomeng', '不限时包覆盖 100GB/300GB/1TB 三档', '月付 150GB–1TB 梯度清晰，支持定制'],
  },
  '全球云': {
    slug: 'quanqiuyun',
    displayName: '全球云',
    rank: 14,
    tier: 'BGP 智能优化全系与独享专线',
    tagline: '全系标注 BGP 智能优化，覆盖 3 档不限时包、5 档周期方案及独享私人专线',
    bestFor: ['需要 BGP 多线优化与大容量不限时包的用户', '从 120GB 到 1.5TB 的各层级月付用户', '有独享私人专线需求的高阶商业用户'],
    highlights: ['提供 100GB/400GB/800GB 三档不限时包', '月付 ¥20/月 120GB 起至 1.5TB/月', '提供 ¥680/月 独享私人专线节点'],
  },
  '极连云': {
    slug: 'jilianyun',
    displayName: '极连云',
    rank: 15,
    tier: '低门槛 ¥18/月起步与 600GB 永久包',
    tagline: '¥18/月 100GB 起步，同时提供 ¥399 / 600GB 大容量不限时方案',
    bestFor: ['追求 ¥20 以下月付门槛的用户', '500GB–1TB 高性价比月付人群', '看重 600GB 中大额永久包的用户'],
    highlights: ['基础套餐 ¥18/月 100GB，旗舰版 ¥61/月 500GB', '提供 ¥399 / 600GB 不限时套餐', '年付体验包 ¥96/年（60GB/月）'],
  },
  '光年梯': {
    slug: 'guangnianti',
    displayName: '光年梯',
    rank: 16,
    tier: '¥18/月 110GB 亲民梯度与独享专线',
    tagline: '年付 ¥89/年、月付 ¥18/月 110GB 起步，兼顾个人高性价比与独享专线需求',
    bestFor: ['预算型月付/年付入门用户', '110GB–900GB 日常及重度流量用户', '需要独享私人专线节点的商业用户'],
    highlights: ['年付限时套餐 ¥89/年（折合 ¥7.42/月）', '入门版 ¥18/月提供 110GB 流量', '涵盖至 900GB/月 及 ¥680/月 独享专线'],
  },
  '飞v': {
    slug: 'flyv',
    displayName: 'FlyV',
    rank: 17,
    tier: 'IEPL/IPLC 与 BGP 多线全能',
    tagline: '明确区分日常多线、IEPL/IPLC 专线进阶与 BGP 商业大流量，全系不限速不限设备',
    bestFor: ['多设备办公与娱乐全能需求', '需要 IEPL/IPLC 专线的高阶月付用户', '最高 1.8TB/月 企业与团队高强度业务'],
    highlights: ['进阶方案起标注 IEPL/IPLC 专线优化', '全系标注不限速、不限设备数，支持月/季/半年/年付', '最高商业方案 ¥190/月 1.8TB 流量'],
  },
  '浪网': {
    slug: 'langwang',
    displayName: '浪网',
    rank: 18,
    tier: '高品质专线与独立 IP 小流量包',
    tagline: '官方标注全 IPLC/BGP 纯专线、1× 倍率与最高 2TB/月商业方案，另设独立 IP TikTok 小包',
    bestFor: ['TikTok 独立 IP 专属运维用户（小流量包）', '2TB/月 超大流量团队与高并发用户', '注重专线品质与 4K/8K 流媒体体验人群'],
    highlights: ['商业版提供高达 2.0TB/月 流量', '小流量包明确标注独立 IP 不共享、适合 TikTok（限 1 台设备）', '明确标注 Shadowsocks 协议与原生 IP 解锁'],
  },
  '灵动': {
    slug: 'lingdong',
    displayName: '灵动',
    rank: 19,
    tier: '全系 IEPL 优化线路与清晰参数披露',
    tagline: '从 ¥20/月 100GB 起步全系标注 IEPL 优化线路、1.0 倍率、港台日新美节点与 SS 协议',
    bestFor: ['看重全系 IEPL 专线与参数透明的新手/进阶用户', 'ChatGPT / Claude 与流媒体日常使用者', '多设备不限速稳定主力需求'],
    highlights: ['全系 6 套方案均标注 IEPL 线路、1.0 倍率、不限速与不限设备数', '明确披露港台日新美核心节点与 Shadowsocks 协议', '提供 ¥99/年穿云包及 ¥199/150GB 闲云永久包'],
  },
  '隐形人': {
    slug: 'yinxingren',
    displayName: '隐形人',
    rank: 20,
    tier: '全链路 IEPL 专线与开发者/流媒体解锁',
    tagline: '官方标注全 IEPL 专线、1× 倍率，明确覆盖 GitHub Copilot / Hugging Face 与多地区流媒体解锁',
    bestFor: ['开发者（ChatGPT / GitHub Copilot / Hugging Face）', '日英美多平台流媒体观众（Netflix / Prime / BBC / Abema / TVer）', '大流量跨境电商及独享带宽商业团队'],
    highlights: ['白银纪元 ¥24/月 144GB 起，全系标注 1× 倍率、不限速不限设备', '明确标注支持 GitHub Copilot / Hugging Face 及多区流媒体', '最高提供 1.6TB/月 及 ¥680/月 王者定制独享专线'],
  },
};

function parsePriceNumber(priceStr) {
  if (!priceStr) return null;
  const m = String(priceStr).match(/¥\s*([0-9]+(?:\.[0-9]+)?)/);
  return m ? Number(m[1]) : null;
}

function parseCycle(priceStr, validityStr) {
  const p = String(priceStr || '');
  // Check priceStr FIRST because validityStr on monthly plans often lists optional cycles like "一个月（可选月付/季付/半年付/年付）"
  if (/one-time/i.test(p)) return 'one-time';
  if (/月付/.test(p)) return 'monthly';
  if (/季付/.test(p)) return 'quarterly';
  if (/年付/.test(p)) return 'annual';

  const v = String(validityStr || '');
  if (/不过期|永久|用完为止|终身/i.test(v)) return 'one-time';
  if (/一年|365天/.test(v)) return 'annual';
  if (/90天/.test(v)) return 'quarterly';
  if (/一个月|30天/.test(v)) return 'monthly';
  return 'other';
}

function parseTrafficGB(trafficStr) {
  if (!trafficStr) return null;
  const s = String(trafficStr);
  const tb = s.match(/([0-9]+(?:\.[0-9]+)?)\s*TB/i);
  if (tb) return Math.round(Number(tb[1]) * 1024);
  const gb = s.match(/([0-9]+(?:\.[0-9]+)?)\s*GB/i);
  if (gb) return Math.round(Number(gb[1]));
  return null;
}

function extractTagsFromPlans(plans) {
  const allText = plans.map((p) => `${p.name || ''} ${p.features || p.feature || ''} ${p.reset || ''} ${p.validity || ''}`).join(' | ');

  const lines = [];
  if (/IPLC/i.test(allText)) lines.push('IPLC 专线');
  if (/IEPL/i.test(allText)) lines.push('IEPL 专线');
  if (/BGP/i.test(allText)) lines.push('BGP 多线');
  if (/独享私人专线|独享专线/.test(allText)) lines.push('提供独享专线选项');

  const protocols = [];
  if (/Shadowsocks|SS\s*协议/i.test(allText)) protocols.push('Shadowsocks (SS)');

  const regions = [];
  if (/香港|港台/.test(allText)) regions.push('香港');
  if (/台湾|港台/.test(allText)) regions.push('台湾');
  if (/日本|港台日/.test(allText)) regions.push('日本');
  if (/新加坡|日新美/.test(allText)) regions.push('新加坡');
  if (/美国|日新美|美洲|欧美/.test(allText)) regions.push('美国');
  if (/韩国/.test(allText)) regions.push('韩国');
  if (/欧洲|欧美/.test(allText)) regions.push('欧洲');
  if (/亚洲/.test(allText) && !regions.length) regions.push('亚洲多区');

  const clients = [];
  if (/Windows/i.test(allText)) clients.push('Windows');
  if (/macOS/i.test(allText)) clients.push('macOS');
  if (/iOS/i.test(allText)) clients.push('iOS');
  if (/Android/i.test(allText)) clients.push('Android');

  const unlocks = [];
  if (/Netflix/i.test(allText)) unlocks.push('Netflix');
  if (/Disney\+/i.test(allText)) unlocks.push('Disney+');
  if (/YouTube/i.test(allText)) unlocks.push('YouTube');
  if (/ChatGPT/i.test(allText)) unlocks.push('ChatGPT');
  if (/Claude/i.test(allText)) unlocks.push('Claude');
  if (/TikTok/i.test(allText)) unlocks.push('TikTok');
  if (/GitHub Copilot/i.test(allText)) unlocks.push('GitHub Copilot');
  if (/Hugging Face/i.test(allText)) unlocks.push('Hugging Face');
  if (/Prime Video/i.test(allText)) unlocks.push('Prime Video');
  if (/Abema|TVer|BBC/i.test(allText)) unlocks.push('BBC / Abema / TVer');

  let deviceLimit = '暂无可靠数据';
  if (/不限同时在线设备数|不限设备数/.test(allText)) {
    deviceLimit = /限\s*1\s*台设备/.test(allText)
      ? '常规套餐不限设备数（独立 IP 小流量包限 1 台）'
      : '官方标注不限设备数';
  }

  let speedLimit = '暂无可靠数据';
  if (/不限速/.test(allText)) speedLimit = '官方标注不限速';
  if (/2\.5Gbps/i.test(allText)) speedLimit += '（部分套餐标注单节点峰值最高 2.5Gbps）';

  let multiplier = '暂无可靠数据';
  if (/1\.0×|1×|1\.0\s*倍率/.test(allText)) multiplier = '官方标注全节点 1× 倍率';

  return {
    lines: lines.length ? lines : ['暂无可靠数据'],
    protocols: protocols.length ? protocols : ['暂无可靠数据'],
    regions: regions.length ? regions : ['暂无可靠数据'],
    clients: clients.length ? clients : ['暂无可靠数据（需以官网订阅格式为准）'],
    unlocks: unlocks.length ? unlocks : ['暂无可靠数据'],
    deviceLimit,
    speedLimit,
    multiplier,
  };
}

function validateAffUrl(urlStr) {
  const u = new URL(urlStr);
  if (u.protocol !== 'https:') {
    throw new Error(`Non-HTTPS AFF URL detected: ${urlStr}`);
  }
  const codeMatches = urlStr.match(/code=/gi) || [];
  if (codeMatches.length !== 1) {
    throw new Error(`Unexpected code= parameter count (${codeMatches.length}) in: ${urlStr}`);
  }
  return {
    url: urlStr,
    host: u.hostname,
  };
}

function main() {
  if (!fs.existsSync(AFF_JSON_PATH)) {
    throw new Error(`Missing local AFF data file: ${AFF_JSON_PATH}`);
  }
  const rawPlatforms = JSON.parse(fs.readFileSync(AFF_JSON_PATH, 'utf8'));
  fs.mkdirSync(AIRPORTS_DIR, { recursive: true });
  fs.mkdirSync(FUNCTIONS_GO_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.mkdirSync(DOCS_OPS_DIR, { recursive: true });

  const imported = [];
  const allowedHosts = new Set();

  for (const p of rawPlatforms) {
    const meta = PLATFORM_META[p.platform];
    if (!meta) {
      throw new Error(`Unmapped platform in aff-links.json: ${p.platform}`);
    }

    const link03 = p.links.find((l) => l.no === 3 || l.id.endsWith('-03'));
    if (!link03) {
      throw new Error(`Missing -03 link for platform: ${p.platform}`);
    }
    if (link03.invalid) {
      throw new Error(`Link -03 is marked invalid for platform: ${p.platform}`);
    }

    const { url: affUrl, host: affHost } = validateAffUrl(link03.url.trim());
    allowedHosts.add(affHost);

    const info = p.info || {};
    const rawPlans = Array.isArray(info.plans) ? info.plans : [];
    const plans = rawPlans.map((pl, idx) => {
      const priceCny = parsePriceNumber(pl.price);
      const cycle = parseCycle(pl.price, pl.validity);
      const trafficGb = parseTrafficGB(pl.traffic);
      return {
        index: idx + 1,
        name: pl.name || `方案 ${idx + 1}`,
        priceText: pl.price || '以官网为准',
        priceCny,
        cycle,
        trafficText: pl.traffic || '暂无可靠数据',
        trafficGb,
        reset: pl.reset || '暂无可靠数据',
        validity: pl.validity || '暂无可靠数据',
        features: pl.feature || pl.features || null,
      };
    });

    const monthlyPlans = plans.filter((pl) => pl.cycle === 'monthly' && pl.priceCny !== null);
    const annualPlans = plans.filter((pl) => pl.cycle === 'annual' && pl.priceCny !== null);
    const oneTimePlans = plans.filter((pl) => pl.cycle === 'one-time' && pl.priceCny !== null);
    const quarterlyPlans = plans.filter((pl) => pl.cycle === 'quarterly' && pl.priceCny !== null);

    const minMonthly = monthlyPlans.length ? monthlyPlans.reduce((a, b) => (a.priceCny <= b.priceCny ? a : b)) : null;
    const minAnnual = annualPlans.length ? annualPlans.reduce((a, b) => (a.priceCny <= b.priceCny ? a : b)) : null;
    const minOneTime = oneTimePlans.length ? oneTimePlans.reduce((a, b) => (a.priceCny <= b.priceCny ? a : b)) : null;

    const specs = extractTagsFromPlans(plans);
    const couponRaw = info.coupon && info.coupon !== '以官网为准' ? info.coupon.trim() : null;

    const record = {
      slug: meta.slug,
      rank: meta.rank,
      name: meta.displayName,
      platformKey: p.platform,
      docName: info.docName || meta.displayName,
      docNo: info.docNo || null,
      tier: meta.tier,
      tagline: meta.tagline,
      shortLink: `/go/${meta.slug}/`,
      reviewUrl: `/airport/reviews/${meta.slug}/`,
      aff: {
        id: link03.id,
        codeNumber: '03',
        inviteCode: link03.code,
        url: affUrl,
        host: affHost,
      },
      officialNote: '价格、节点与可用性均以官方最新公告为准，本站仅整理公开套餐资料，未进行虚构测速。',
      verifiedAt: VERIFIED_DATE,
      testedInHouse: false,
      pricing: {
        startPriceText: info.startPrice || (minMonthly ? `¥${minMonthly.priceCny}/月起` : '以官网为准'),
        coupon: couponRaw,
        couponNote: couponRaw ? `官方标注优惠码：${couponRaw}（实际折扣与有效期以官网结账页为准）` : '以官网实时活动为准',
        minMonthlyCny: minMonthly ? minMonthly.priceCny : null,
        minMonthlyTrafficGb: minMonthly ? minMonthly.trafficGb : null,
        minAnnualCny: minAnnual ? minAnnual.priceCny : null,
        minAnnualMonthlyEqCny: minAnnual ? Number((minAnnual.priceCny / 12).toFixed(2)) : null,
        minAnnualTrafficGb: minAnnual ? minAnnual.trafficGb : null,
        hasOneTimePlan: oneTimePlans.length > 0,
        minOneTimeCny: minOneTime ? minOneTime.priceCny : null,
        minOneTimeTrafficGb: minOneTime ? minOneTime.trafficGb : null,
        hasQuarterlyPlan: quarterlyPlans.length > 0,
        cyclesAvailable: [
          ...(annualPlans.length ? ['年付'] : []),
          ...(quarterlyPlans.length ? ['季付'] : []),
          ...(monthlyPlans.length ? ['月付'] : []),
          ...(oneTimePlans.length ? ['不限时流量包'] : []),
        ],
      },
      specs: {
        lines: specs.lines,
        protocols: specs.protocols,
        regions: specs.regions,
        clients: specs.clients,
        unlocks: specs.unlocks,
        deviceLimit: specs.deviceLimit,
        speedLimit: specs.speedLimit,
        multiplier: specs.multiplier,
        foundedYear: '暂无可靠数据',
        operatorLocation: '暂无可靠数据',
      },
      bestFor: meta.bestFor,
      highlights: meta.highlights,
      plans,
    };

    const outPath = path.join(AIRPORTS_DIR, `${meta.slug}.json`);
    fs.writeFileSync(outPath, JSON.stringify(record, null, 2) + '\n', 'utf8');
    imported.push(record);
  }

  imported.sort((a, b) => a.rank - b.rank);

  // Write manifest
  const manifest = {
    generatedAt: VERIFIED_DATE,
    codeNumberPolicy: '03',
    totalAirports: imported.length,
    allowedAffHosts: [...allowedHosts].sort(),
    airports: imported.map((a) => ({
      rank: a.rank,
      slug: a.slug,
      name: a.name,
      affId: a.aff.id,
      affHost: a.aff.host,
      shortLink: a.shortLink,
      reviewUrl: a.reviewUrl,
      plansCount: a.plans.length,
      minMonthlyCny: a.pricing.minMonthlyCny,
      minAnnualCny: a.pricing.minAnnualCny,
      hasOneTimePlan: a.pricing.hasOneTimePlan,
    })),
  };
  fs.writeFileSync(path.join(AIRPORTS_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  // Generate Cloudflare Pages Function AFF allowlist map
  const mapEntries = imported
    .map((a) => `  '${a.slug}': { name: '${a.name}', affId: '${a.aff.id}', url: '${a.aff.url}', host: '${a.aff.host}' },`)
    .join('\n');
  const hostEntries = [...allowedHosts]
    .sort()
    .map((h) => `  '${h}',`)
    .join('\n');

  const generatedTs = `// Auto-generated by scripts/affiliate/import-airports.mjs — DO NOT EDIT MANUALLY
export interface AffTarget {
  name: string;
  affId: string;
  url: string;
  host: string;
}

export const ALLOWED_AFF_HOSTS = new Set<string>([
${hostEntries}
]);

export const AFF_REDIRECT_MAP: Record<string, AffTarget> = {
${mapEntries}
};
`;
  fs.writeFileSync(path.join(FUNCTIONS_GO_DIR, 'aff-map.generated.ts'), generatedTs, 'utf8');

  // Generate public/_redirects as static fallback (Cloudflare Pages Function handles /go/* first when deployed)
  const redirectLines = [
    '# IT猫 (itmao.blog) — AFF Shortlink Fallback Redirects (generated 2026-12-01)',
    '# Primary handler: functions/go/[slug].ts (with host whitelist & privacy-safe telemetry)',
    ...imported.flatMap((a) => [
      `/go/${a.slug} ${a.aff.url} 302`,
      `/go/${a.slug}/ ${a.aff.url} 302`,
    ]),
  ];
  fs.writeFileSync(path.join(PUBLIC_DIR, '_redirects'), redirectLines.join('\n') + '\n', 'utf8');

  // Generate audit report
  const rows = imported
    .map(
      (a) =>
        `| ${a.rank} | ${a.name} | \`${a.slug}\` | \`${a.aff.id}\` | \`${a.shortLink}\` | ${a.plans.length} | ${a.pricing.minMonthlyCny ? `¥${a.pricing.minMonthlyCny}` : '—'} | ${a.pricing.minAnnualCny ? `¥${a.pricing.minAnnualCny}` : '—'} | ${a.pricing.coupon || '官网为准'} | ${a.aff.host} |`
    )
    .join('\n');

  const reportMd = `# IT猫（itmao.blog）AFF 机场数据导入与编号 03 核验报告

- **核查日期**：${VERIFIED_DATE}
- **数据源**：本地 \`AFF链接/aff-links.json\` 与 \`AFF链接/建站机场价格.txt\`（原始目录保持只读完整，已加入 \`.gitignore\` 避免私有资料泄露）
- **编号策略**：严格采用 AFF 管理系统每家机场的 **\`-03\`** 推广链接（共 20 家，20/20 完整覆盖，无编造、无重复 \`code=\` 参数）
- **安全机制**：所有短链接 \`/go/<slug>/\` 均通过 \`ALLOWED_AFF_HOSTS\` 域名白名单校验（共 ${allowedHosts.size} 个受信任目标域名），杜绝开放重定向漏洞。

## 20 家机场导入核验清单

| 排序 | 机场名称 | Slug | AFF 编号 | 站内短链 | 套餐数 | 月付最低 | 年付最低 | 优惠码 | 目标域名 |
|---:|---|---|---|---|---:|---:|---:|---|---|
${rows}

## 数据真实性声明

1. 所有套餐价格、流量配额、重置周期、优惠码、专线/协议/解锁标注均 100% 源自本地 AFF 资料核查记录。
2. 本地资料未明确披露的字段（如成立年份、运营主体所在地、部分机场的协议类型或节点地区明细）均统一标注为 **「暂无可靠数据」**，未做任何虚构补齐。
3. 所有机场均标记 \`testedInHouse: false\`，测评文章与页面卡片严禁出现虚假评分、虚假测速数值或虚构用户体验。
`;
  fs.writeFileSync(path.join(DOCS_OPS_DIR, 'aff-import-report.md'), reportMd, 'utf8');

  console.log(`✅ Imported ${imported.length} airports with -03 AFF links -> src/data/airports/*.json`);
  console.log(`✅ Generated functions/go/aff-map.generated.ts (${allowedHosts.size} whitelisted hosts)`);
  console.log(`✅ Generated public/_redirects and docs/operations/aff-import-report.md`);
}

main();

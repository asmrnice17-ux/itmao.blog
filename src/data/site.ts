export const SITE = {
  name: 'IT猫',
  englishName: 'ITmao',
  domain: 'itmao.blog',
  url: 'https://itmao.blog',
  tagline: '探索科技，理解未来',
  englishTagline: 'Explore Technology. Understand the Future.',
  description:
    'IT猫（itmao.blog）是面向中文读者的现代科技媒体与机场评测平台，聚焦人工智能、NVIDIA 算力、Apple 生态、游戏科技深度分析，以及 20 家机场套餐的客观核验与横向对比。',
  language: 'zh-CN',
  founded: '2026',
  email: 'editorial@itmao.blog',
  defaultOgImage: '/og-default.svg',
  verifiedDate: '2026-12-01',
} as const;

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/airport/' },
  { label: '科技资讯', href: '/technology/' },
  { label: 'AI', href: '/ai/' },
  { label: '苹果', href: '/apple/' },
  { label: 'NVIDIA', href: '/nvidia/' },
  { label: '游戏', href: '/gaming/' },
  { label: '指南', href: '/guides/' },
];

export interface CategoryMeta {
  slug: 'ai' | 'apple' | 'nvidia' | 'gaming' | 'technology' | 'guides';
  name: string;
  shortName: string;
  hubUrl: string;
  accent: string;
  badgeClass: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CATEGORIES: Record<CategoryMeta['slug'], CategoryMeta> = {
  ai: {
    slug: 'ai',
    name: 'AI 与大模型',
    shortName: 'AI',
    hubUrl: '/ai/',
    accent: 'from-indigo-500 via-violet-500 to-cyan-500',
    badgeClass: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 border-indigo-500/25',
    description: '深度追踪 AI Agent、AI 编程工具、MCP 协议、AI 搜索引擎（GEO）与前沿大模型技术演进。',
    seoTitle: 'AI 专题：大模型、AI Agent、AI 编程与搜索技术深度分析 | IT猫',
    seoDescription: 'IT猫 AI 专题聚焦 Claude Code、Gemini、ChatGPT、MCP 协议与生成式搜索引擎（GEO），提供基于官方文档与行业数据的深度解析。',
  },
  apple: {
    slug: 'apple',
    name: 'Apple 与数码生态',
    shortName: '苹果',
    hubUrl: '/apple/',
    accent: 'from-slate-500 via-indigo-500 to-sky-500',
    badgeClass: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
    description: '严谨区分官方发布规格与供应链爆料，深度解析 iPhone 18 系列、Apple Silicon M5/M6 与 Apple Intelligence 生态演进。',
    seoTitle: 'Apple 苹果专题：iPhone 18、M6 芯片与 Apple Intelligence 深度评测 | IT猫',
    seoDescription: 'IT猫苹果专题系统梳理 iPhone 18 Pro 与标准版动态、Apple Silicon 2nm M6/M5 Ultra 架构及 Siri AI 进展，严格区分官方事实与传闻。',
  },
  nvidia: {
    slug: 'nvidia',
    name: 'NVIDIA 与 AI 算力',
    shortName: 'NVIDIA',
    hubUrl: '/nvidia/',
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
    badgeClass: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    description: '剖析 NVIDIA Vera Rubin 架构、Blackwell 生态、NVLink 互连与 CUDA vs AMD ROCm 的算力基础设施竞争格局。',
    seoTitle: 'NVIDIA 英伟达专题：Vera Rubin 架构、CUDA 生态与 AI 算力深度观察 | IT猫',
    seoDescription: 'IT猫 NVIDIA 专题深入拆解 Vera Rubin NVL72 数据中心平台、HBM4 算力路线图以及 NVIDIA CUDA 与 AMD ROCm 的生态博弈。',
  },
  gaming: {
    slug: 'gaming',
    name: '游戏与互动图形',
    shortName: '游戏',
    hubUrl: '/gaming/',
    accent: 'from-fuchsia-500 via-purple-500 to-indigo-500',
    badgeClass: 'bg-fuchsia-500/12 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/25',
    description: '覆盖 GTA 6 主机与 RAGE 引擎技术解析、PC 版硬件前瞻、游戏图形渲染与主机平台动态。',
    seoTitle: '游戏专题：GTA 6 深度分析、RAGE 引擎与主机 PC 技术观察 | IT猫',
    seoDescription: 'IT猫游戏专题深度跟踪 GTA 6 官方发布动态、PS5 Pro 与 RAGE 引擎 30FPS 锁帧技术原理及 PC 版前瞻分析。',
  },
  technology: {
    slug: 'technology',
    name: '前沿科技与商业版图',
    shortName: '科技',
    hubUrl: '/technology/',
    accent: 'from-blue-500 via-indigo-500 to-violet-500',
    badgeClass: 'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/25',
    description: '涵盖 SpaceX Starship、Tesla Optimus、xAI Grok 等马斯克科技生态与全球互联网基础设施深度观察。',
    seoTitle: '科技资讯与深度分析：AI、硬件、航天与互联网观察 | IT猫',
    seoDescription: 'IT猫科技资讯频道汇聚前沿科技深度报道，涵盖 SpaceX 星舰、Tesla 机器人、xAI、芯片架构与网络协议技术解析。',
  },
  guides: {
    slug: 'guides',
    name: '网络与选购指南',
    shortName: '指南',
    hubUrl: '/guides/',
    accent: 'from-cyan-500 via-sky-500 to-indigo-500',
    badgeClass: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
    description: '面向中文用户的机场选购方法论、代理协议原理解析（Shadowsocks / VLESS Reality / Hysteria2 / AnyTLS）与客户端实践指南。',
    seoTitle: '机场选购与网络技术指南：协议解析、客户端配置与避坑清单 | IT猫',
    seoDescription: 'IT猫指南频道系统讲解机场套餐选购标准、IPLC/IEPL/BGP 线路差异、Shadowsocks/VLESS Reality/Hysteria2 协议及客户端配置建议。',
  },
};

export const AUTHORS = {
  editorial: {
    id: 'editorial',
    name: 'IT猫编辑部',
    role: '科技观察与资料核验编辑组',
    bio: '负责 IT猫 全站内容选题、官方一手资料核对、机场公开套餐数据校验与长期更新维护。坚持事实与观点分离，不编造实测数据。',
  },
  network: {
    id: 'network',
    name: 'IT猫网络技术研究组',
    role: '代理协议与跨境网络架构整理',
    bio: '专注于跨境网络传输协议、客户端生态（Mihomo / sing-box）与机场套餐结构化分析，所有参数均标注核查日期与资料来源。',
  },
  hardware: {
    id: 'hardware',
    name: 'IT猫硬件与算力研究组',
    role: '芯片架构、AI 基础设施与消费电子分析',
    bio: '持续追踪 NVIDIA、AMD、Apple Silicon 与前沿 AI 硬件路线图，所有规格对比严格引用官方文档与权威财报披露。',
  },
} as const;

export type AuthorKey = keyof typeof AUTHORS;

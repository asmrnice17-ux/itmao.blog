import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../../public/images/covers');
fs.mkdirSync(OUT_DIR, { recursive: true });

const COVERS = [
  {
    file: 'nvidia-rubin.svg',
    badge: 'NVIDIA · AI DATA CENTER',
    title: 'Vera Rubin 架构全解析',
    subtitle: 'NVL72 · 72 Rubin GPUs · 36 Vera CPUs · HBM4 · NVLink 6',
    c1: '#059669',
    c2: '#0EA5E9',
    metrics: [
      ['50 PF', 'NVFP4 单卡推理'],
      ['10×', '推理 Token 成本降幅目标'],
      ['4×', 'MoE 训练卡数缩减'],
    ],
  },
  {
    file: 'cuda-rocm.svg',
    badge: 'COMPUTE ECOSYSTEM',
    title: 'NVIDIA CUDA vs AMD ROCm',
    subtitle: 'Instinct MI350 / MI400 与 Blackwell / Rubin 软硬件博弈',
    c1: '#10B981',
    c2: '#6366F1',
    metrics: [
      ['288GB', 'MI350 HBM3E 显存'],
      ['4M+', 'CUDA 开发者生态'],
      ['15–40%', 'ROCm 推理 TCO 差幅'],
    ],
  },
  {
    file: 'iphone-18.svg',
    badge: 'APPLE · FACT VS RUMOR',
    title: 'iPhone 18 全系核查报告',
    subtitle: '已发布 18 Pro / Duo 官方规格 vs 2027 标准版供应链传闻',
    c1: '#38BDF8',
    c2: '#6366F1',
    metrics: [
      ['A20 Pro', '18 Pro 官方芯片'],
      ['C2 + N1', '自研基带与无线芯片'],
      ['2027 春', '标准版传闻窗口'],
    ],
  },
  {
    file: 'apple-silicon-m6.svg',
    badge: 'APPLE SILICON · 2NM',
    title: 'M6 2nm 与 M5 Ultra 拆解',
    subtitle: 'Dual 16-Core Neural Engine · 1.2TB/s 带宽 · Siri AI 端侧演进',
    c1: '#0EA5E9',
    c2: '#8B5CF6',
    metrics: [
      ['2nm', 'M6 制程节点'],
      ['1.2TB/s', 'M5 Ultra 内存带宽'],
      ['4×', '本地 AI 推理跃升'],
    ],
  },
  {
    file: 'musk-ecosystem.svg',
    badge: 'SPACE · AI · ROBOTICS',
    title: '马斯克 2026 科技版图深观察',
    subtitle: 'Starship 轨道回收 · SpaceXAI / Grok 4 · Optimus Gen 3',
    c1: '#3B82F6',
    c2: '#8B5CF6',
    metrics: [
      ['Flight 15', 'Ship 42 筷子回收'],
      ['Grok 4.7', '1–2M 上下文多模态'],
      ['Gen 3', 'Fremont 试产部署'],
    ],
  },
  {
    file: 'gta-6-rage.svg',
    badge: 'GAMING · RAGE ENGINE',
    title: 'GTA 6 与 RAGE 引擎技术解析',
    subtitle: 'Vice City / Leonida · PS5 Pro PSSR 锁 30 帧原理解构 · PC 版前瞻',
    c1: '#D946EF',
    c2: '#6366F1',
    metrics: [
      ['2026.11.19', 'PS5 / XSX 正式发售'],
      ['30 FPS', '全主机锁帧·重物理模拟'],
      ['PC 待定', '官方未公布发售日'],
    ],
  },
  {
    file: 'ai-coding-mcp.svg',
    badge: 'AI ENGINEERING · MCP',
    title: '2026 AI 编程 Agent 范式转移',
    subtitle: 'Claude Code · Cursor · Gemini CLI · Model Context Protocol',
    c1: '#6366F1',
    c2: '#06B6D4',
    metrics: [
      ['Plan→Verify', '端到端自主闭环'],
      ['MCP', 'Linux 基金会开放标准'],
      ['Review', '新工程核心瓶颈'],
    ],
  },
  {
    file: 'ai-search-geo.svg',
    badge: 'SEARCH · GEO STRATEGY',
    title: 'AI 搜索格局与 GEO 实战指南',
    subtitle: 'ChatGPT Search · Perplexity · Google AI Mode · Bing Copilot',
    c1: '#8B5CF6',
    c2: '#0EA5E9',
    metrics: [
      ['68%+', '零点击搜索趋势'],
      ['4×', 'AI 引流转化意图'],
      ['E-E-A-T', '高可信引用基石'],
    ],
  },
  {
    file: 'proxy-protocols.svg',
    badge: 'NETWORK ARCHITECTURE',
    title: '2026 主流代理协议技术对比',
    subtitle: 'Shadowsocks · VLESS Reality · Hysteria2 · AnyTLS · sing-box / Mihomo',
    c1: '#06B6D4',
    c2: '#4F46E5',
    metrics: [
      ['Reality', 'TCP TLS 1.3 强隐匿'],
      ['QUIC', 'Hysteria2 弱网抗丢包'],
      ['AnyTLS', '复用填充抗嵌套指纹'],
    ],
  },
  {
    file: 'airport-buying-guide.svg',
    badge: 'ITMAO BUYING GUIDE',
    title: '2026 机场选购与避坑完全指南',
    subtitle: '20 家核验样本 · IPLC/IEPL/BGP 辨析 · 月付/年付/不限时账本',
    c1: '#4F46E5',
    c2: '#10B981',
    metrics: [
      ['20 家', '统一结构化核验样本'],
      ['¥14.9起', '月付入门基准线'],
      ['10 项', '购买前核对避坑清单'],
    ],
  },
];

function renderSvg(c) {
  const cards = c.metrics
    .map(
      ([val, label], i) => `
    <g transform="translate(${84 + i * 352}, 430)">
      <rect width="328" height="116" rx="18" fill="#0F172A" fill-opacity="0.82" stroke="${c.c1}" stroke-opacity="0.35" stroke-width="1.5"/>
      <text x="26" y="54" fill="#F8FAFC" font-family="Inter, JetBrains Mono, system-ui, sans-serif" font-size="34" font-weight="800">${val}</text>
      <text x="26" y="88" fill="#94A3B8" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="18" font-weight="500">${label}</text>
    </g>`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#07090F"/>
      <stop offset="55%" stop-color="#0D1426"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
    <radialGradient id="g1" cx="0.18" cy="0.18" r="0.55">
      <stop offset="0%" stop-color="${c.c1}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${c.c1}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.88" cy="0.78" r="0.55">
      <stop offset="0%" stop-color="${c.c2}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${c.c2}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="84" y1="0" x2="540" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${c.c1}"/>
      <stop offset="100%" stop-color="${c.c2}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <g opacity="0.12" stroke="#94A3B8" stroke-width="1">
    <path d="M0 90H1200M0 180H1200M0 270H1200M0 360H1200M0 450H1200M0 540H1200"/>
    <path d="M120 0V630M240 0V630M360 0V630M480 0V630M600 0V630M720 0V630M840 0V630M960 0V630M1080 0V630"/>
  </g>
  <rect x="84" y="76" width="320" height="38" rx="19" fill="#0F172A" stroke="${c.c1}" stroke-opacity="0.55"/>
  <text x="108" y="101" fill="#E2E8F0" font-family="Inter, monospace, sans-serif" font-size="15" font-weight="700" letter-spacing="1.2">${c.badge}</text>
  <text x="1116" y="101" text-anchor="end" fill="#94A3B8" font-family="Inter, PingFang SC, sans-serif" font-size="16" font-weight="600">IT猫 · itmao.blog</text>
  <text x="84" y="246" fill="#F8FAFC" font-family="PingFang SC, Microsoft YaHei, Inter, sans-serif" font-size="60" font-weight="800">${c.title}</text>
  <rect x="84" y="280" width="220" height="5" rx="2.5" fill="url(#line)"/>
  <text x="84" y="346" fill="#CBD5E1" font-family="PingFang SC, Microsoft YaHei, Inter, sans-serif" font-size="24" font-weight="500">${c.subtitle}</text>
  ${cards}
</svg>
`;
}

for (const c of COVERS) {
  fs.writeFileSync(path.join(OUT_DIR, c.file), renderSvg(c), 'utf8');
}
console.log(`✅ Generated ${COVERS.length} bespoke SVG cover infographics in public/images/covers/`);

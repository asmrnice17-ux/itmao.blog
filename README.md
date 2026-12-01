# IT猫（itmao.blog）

> 探索科技，理解未来 · Explore Technology. Understand the Future.

基于 **Astro 5 + TypeScript + Tailwind CSS v4 + MDX + Cloudflare Pages Functions** 构建的现代科技媒体与机场核验评测平台。

## 核心特性

- **双内容增长引擎**：20 家机场独立核验深度测评 + 10 篇多源交叉核查的 2026 深度科技长文（NVIDIA、Apple、马斯克生态、GTA 6、AI Agent、GEO、代理协议与选购指南）。
- **独立机场与 AFF -03 数据层**：`src/data/airports/*.json` 独立维护 20 家机场数据，站内短链 `/go/<slug>/` 经由域名白名单校验 + 隐私友好点击统计跳转到对应 `-03` 真实推广链接，私有 `AFF链接/` 目录已由 `.gitignore` 严格排除。
- **全套 SEO 与 GEO 体系**：动态 `sitemap.xml`、`rss.xml`、`robots.txt`、`llms.txt`、`llms-full.txt`、`search-index.json`、完整 JSON-LD 结构化数据与 Bing IndexNow 推送支持。
- **高级科技媒体 UI**：深/浅色无闪烁主题、渐进式光斑与计数动效、文章阅读进度与目录滚动高亮、机场交互横向对比与全站实时搜索。

## 快速开始

```bash
npm install
npm run dev
npm run check
npm run build
npm run validate:all
```

详细文档见 `docs/` 目录。

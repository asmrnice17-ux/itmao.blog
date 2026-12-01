# IT猫（itmao.blog）质量、SEO 与性能验收报告

- **验收日期**：2026-12-01
- **构建产物**：Astro 5 纯静态输出，共 **194** 个页面（174 个可索引内容/归档页 + 20 个 `/go/*` noindex 跳转兜底页）
- **静态类型检查**：`astro check` — **0 errors, 0 warnings, 0 hints**
- **自动化全站校验**：`npm run validate:all` — **全部通过**

## 1. Playwright 多设备视觉与交互验收结果

- **截图矩阵**：8 个核心路由（`/`、`/airport/`、`/airport/ranking/`、`/airport/compare/`、`/airport/reviews/weituyun/`、`/technology/nvidia-vera-rubin-blackwell-ai-datacenter-2026/`、`/search/`、`/404.html`）× 3 视口（Desktop 1920×1080 / Tablet 768×1024 / Mobile 375×667）+ 暗色模式专项，共 25 张全页实测截图，已人工逐张审阅。
- **首轮发现并完成修复的 4 项问题**：
  1. 修复 `scripts/affiliate/import-airports.mjs` 周期解析优先级（修正大佬云、FlyV、灵动、隐形人月付被误归类为年付的问题）并兼容 `aff-links.json` 中的 `feature` 字段，恢复全部 IPLC/IEPL/BGP/1× 倍率/解锁标注。
  2. 为 `.itmao-prose table` 增加移动端独立横向滚动容器，并为 `html` 增加 `overflow-x: clip`，消除 375px 手机端与 768px 平板端的视口横向滚动。
  3. 移除轻量 3KB 原创 SVG 封面的 `loading="lazy"`，消除列表与移动端页面下方卡片空白占位。
  4. 升级本地测试服务为并发 `ThreadingHTTPServer` 并为暗色切换截图预留 300ms 过渡等待，复验所有页面零错误。
- **最终复验实测结果**：
  - 内部链接 HTTP 200 校验：**77 / 77**（0 断链）
  - `/go/<slug>/` 短链接核验：**20 / 20**（全部包含白名单目标主机与 `noindex, nofollow`）
  - 浏览器控制台错误：**0**
  - 资源请求失败：**0**
  - 横向滚动溢出页面：**0**
  - 破损图片：**0**
  - 交互实测：深浅色主题切换 ✅ · 移动端抽屉导航 ✅ · 排行榜筛选（月付 ≤ ¥20：`10 / 20`）✅ · 横向对比选择（`已选 4 / 4`）✅ · 实时搜索（`Vera Rubin`：`找到 2 条匹配结果`）✅ · FAQ 手风琴展开 ✅

## 2. 技术 SEO 与 GEO 验收矩阵

| 检查项 | 状态 | 实测说明 |
|---|---|---|
| 唯一 `<title>` 与 Meta Description | ✅ | 全站 174 索引页无重复标题，均含规范描述 |
| 唯一 `<h1>` 与 `<html lang="zh-CN">` | ✅ | 全站逐页核验通过 |
| 自指 Canonical URL | ✅ | 统一 `https://itmao.blog/.../` 结尾斜杠规范 |
| JSON-LD 结构化数据 | ✅ | Organization, WebSite, BreadcrumbList, Article/TechArticle, ItemList, FAQPage 全覆盖；零虚构评分 |
| `robots.txt` 与 AI 爬虫策略 | ✅ | 放行 Googlebot/Bingbot/OAI-SearchBot/ChatGPT-User/PerplexityBot/Claude-SearchBot/Claude-User/Applebot，拦截 `/go/`、`/api/` 与 `Bytespider` |
| `sitemap.xml` / `rss.xml` | ✅ | 动态同步已发布文章与 20 篇机场测评，排除 404 与 `/go/` |
| `llms.txt` 与 `llms-full.txt` | ✅ | 构建时自动同步，无过期死链 |
| Bing IndexNow 架构 | ✅ | 已就绪 `functions/api/indexnow.ts` 与 `scripts/seo/submit-indexnow.mjs`（密钥通过环境变量注入，不暴露于前端） |

## 3. 构建体量与本地加载性能基线

- **CSS 打包总体积**：**70.0 KB**（未压缩单文件，Gzip/Brotli 传输约 ~12 KB；零外部阻塞字体）
- **外部打包 JS 体积**：**0.0 KB**（纯静态 HTML 优先，页面交互采用极简内联渐进增强）
- **Playwright 本地平均完全加载耗时**：**0.551 秒**（24 组视口中最慢页面为 **0.694 秒**）
- **真实 Core Web Vitals 说明**：本地测试不能替代正式 CDN 与真实设备网络实测。待完成 Cloudflare Pages 线上部署并绑定 `https://itmao.blog` 后，请在 https://pagespeed.web.dev/ 实测线上 Lighthouse 评分（目标 Performance 90+、Accessibility 95+、Best Practices 95+、SEO 95+）与 LCP / INP / CLS。

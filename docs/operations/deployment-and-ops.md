# IT猫（itmao.blog）部署与持续运维指南

## 1. 本地开发与校验命令

```bash
npm install               # 安装依赖
npm run aff:import        # 从本地 AFF链接/ 重新同步 20 家 -03 机场数据与白名单
npm run dev               # 本地热更新预览
npm run check             # Astro + TypeScript 静态类型检查
npm run build             # 构建纯静态产物至 dist/
npm run validate:all      # 全站 SEO / Schema / AFF -03 / 白名单 / 字数自动化校验
```

## 2. Cloudflare Pages 部署配置

- **Git 仓库连接**：在 Cloudflare Pages Dashboard 连接 GitHub 私有仓库（推荐 `zhanqun74-design/itmao.blog`）。
- **构建命令（Build command）**：`npm run build`
- **输出目录（Build output directory）**：`dist`
- **Node 版本环境变量**：`NODE_VERSION=22`（或 20+ LTS）
- **自定义域名**：绑定 `itmao.blog` 与 `www.itmao.blog`（建议将 `www` 301 规范重定向至 `https://itmao.blog`）。
- **SSL/TLS**：使用 Full (Strict)，开启 Always Use HTTPS 与 Automatic HTTPS Rewrites。
- **可选绑定**：如需在边缘持久化短链点击统计，可在 Cloudflare Pages Functions 设置中绑定 Analytics Engine Dataset 名为 `AFF_ANALYTICS`。
- **Secrets 配置（严禁提交至 Git）**：
  - `INDEXNOW_KEY`
  - `INDEXNOW_ADMIN_TOKEN`

## 3. 上线后必做搜索引擎接入

1. **Google Search Console**（https://search.google.com/search-console）：验证 `itmao.blog` 域属性并提交 `https://itmao.blog/sitemap.xml`。
2. **Bing Webmaster Tools**（https://www.bing.com/webmasters）：验证站点、提交 Sitemap，并配置 IndexNow 密钥文件后运行 `npm run seo:indexnow`。
3. **PageSpeed Insights**（https://pagespeed.web.dev/）：对正式域名下的首页、`/airport/ranking/`、`/airport/reviews/weituyun/` 与科技文章页测算真实 Core Web Vitals（LCP / INP / CLS）。

# IT猫（itmao.blog）系统技术架构文档

## 1. 技术栈选型与理由

| 层级 | 选型 | 架构理由 |
|---|---|---|
| 核心框架 | **Astro 5 (`output: 'static'`)** | 零客户端 JS 默认输出纯 HTML，首屏加载极快，Googlebot/Bingbot/AI 爬虫无需执行 JS 即可抓取完整语义正文。 |
| 内容系统 | **Astro Content Collections + MDX** | 通过 `src/content.config.ts` 的 Zod Schema 强制校验 Frontmatter（主关键词、核查日期、来源、FAQ），防止字段缺失或格式漂移。 |
| 样式与交互 | **Tailwind CSS v4 + `@tailwindcss/typography` + 原生渐进增强 JS** | 无重型前端框架与动画库开销；支持深/浅色无闪烁切换、卡片光斑微动效、滚动目录高亮、实时筛选对比与 `prefers-reduced-motion` 无障碍适配。 |
| 机场数据层 | **`src/data/airports/*.json`（20 份独立文件）+ `scripts/affiliate/import-airports.mjs`** | 实现页面、文章正文与机场数据三层解耦；后续更新套餐价格、优惠码或 AFF 链接只需重跑导入脚本，无需修改测评正文代码。 |
| 短链与边缘能力 | **Cloudflare Pages Functions (`functions/go/[slug].ts`, `functions/api/indexnow.ts`) + `public/_redirects` + 静态 `/go/[slug]/`** | 双重保障：生产环境由边缘函数校验域名白名单并记录无 PII 聚合统计后 302 跳转；静态预览与兜底由 `_redirects` 与静态页承接。 |
| 部署与版本控制 | **Git + GitHub（私有仓库）+ Cloudflare Pages** | 自动构建部署（`npm run build` → `dist/`），私有本地 `AFF链接/` 与 `.env` 通过 `.gitignore` 严格隔离，不暴露敏感资料。 |

## 2. 目录结构总览

```text
itmao.blog/
├── functions/
│   ├── go/[slug].ts                 # 域名白名单校验 + 隐私友好点击统计 + 302 跳转
│   ├── go/aff-map.generated.ts      # 自动生成的 20 家机场白名单映射
│   └── api/indexnow.ts              # 鉴权 IndexNow 推送接口（密钥仅存于 Cloudflare Secrets）
├── public/
│   ├── images/covers/               # 10 张原创 SVG 技术信息图封面（轻量无版权风险）
│   ├── favicon.svg / og-default.svg # 品牌图标与社交卡片
│   ├── robots.txt                   # Google/Bing/AI 搜索爬虫精细策略
│   ├── _headers                     # 安全头、缓存策略与 /go/* noindex 响应头
│   └── _redirects                   # Cloudflare Pages 静态 302 兜底
├── scripts/
│   ├── affiliate/import-airports.mjs # 从本地 AFF链接/aff-links.json 导入 20 家 -03 数据
│   ├── content/generate-covers.mjs   # 生成原创 SVG 技术封面图
│   ├── seo/submit-indexnow.mjs       # CLI 批量向 IndexNow 提交更新 URL
│   └── validation/validate-site.mjs  # 全站 SEO/AFF/字数/结构化数据自动校验
├── src/
│   ├── components/                  # Breadcrumb, AirportCard, ArticleCard, TocSidebar, FaqAccordion, AffiliateBanner, TopicHubTemplate
│   ├── content/
│   │   ├── airports/                # 20 篇独立机场深度测评
│   │   └── articles/                # 10 篇深度科技与指南长文
│   ├── data/
│   │   ├── airports/                # 20 份独立机场 JSON + manifest.json + index.ts
│   │   └── site.ts                  # 品牌实体、导航、专题、编辑组配置
│   ├── layouts/BaseLayout.astro     # 全局 SEO/Schema/主题/动效/页眉页脚
│   ├── pages/                       # 全站页面与 sitemap.xml / rss.xml / llms.txt / llms-full.txt / search-index.json
│   └── utils/seo.ts                 # Organization, WebSite, BreadcrumbList, Article, TechArticle, ItemList, FAQPage 生成器
└── docs/                            # 架构、SEO/GEO、关键词库、内容工作流、AFF 核验与运维文档
```

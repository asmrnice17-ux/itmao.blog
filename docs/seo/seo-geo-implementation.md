# IT猫（itmao.blog）SEO 与 GEO 实施文档

## 1. 技术 SEO 基础设施

- **全站静态 HTML 预渲染**：Astro 5 静态输出，关闭 JavaScript 后所有正文、套餐表、对比默认表与 FAQ 均可完整读取。
- **规范 URL 与 Canonical**：全站强制 `trailingSlash: 'always'`，通过 `buildCanonical()` 为每个页面输出指向自身的 `https://itmao.blog/...` 规范链接。
- **Robots 策略（`public/robots.txt`）**：放行 Googlebot、Bingbot 及主流 AI 搜索引用爬虫（OAI-SearchBot、ChatGPT-User、PerplexityBot、Claude-SearchBot、Claude-User、Applebot），拦截 `/go/` 与 `/api/` 防止跳转与接口页污染索引，屏蔽激进抓取爬虫 `Bytespider`。
- **动态 XML Sitemap（`/sitemap.xml`）**：自动收录所有已发布内容页、机场测评页与专题页，排除 404 与 `/go/*`，并附精确 `lastmod`。
- **结构化数据（JSON-LD）**：
  - 全站：`Organization` + `WebSite`（含站内 `SearchAction`）
  - 导航层级：`BreadcrumbList`
  - 深度文章 & 机场测评：`TechArticle` / `Article`（含真实编辑组作者、发布/更新时间、主关键词）
  - 榜单与专题页：`ItemList`
  - 常见问题：`FAQPage`（诚实标注：帮助机器与 AI 理解内容结构，不承诺 Google 必出富媒体展示）
  - 严禁在未实测/无真实用户评价情况下输出 `AggregateRating` 或虚假 `Review` 评分。

## 2. Bing SEO 与 IndexNow 接入

- **无前端密钥泄露设计**：
  - 边缘推送端点：`functions/api/indexnow.ts`（`POST /api/indexnow`），要求 `Authorization: Bearer <INDEXNOW_ADMIN_TOKEN>`，读取 Cloudflare Secrets 中的 `INDEXNOW_KEY`。
  - 本地 CLI 推送工具：`scripts/seo/submit-indexnow.mjs`（`npm run seo:indexnow`），自动读取 `dist/sitemap.xml` 或指定 URL 列表并推送至 `https://api.indexnow.org/indexnow`。
- **上线配置步骤**：
  1. 生成 32 位十六进制随机字符串作为 `INDEXNOW_KEY`。
  2. 在 `public/<INDEXNOW_KEY>.txt` 放置仅包含该密钥的验证文件（或通过 Cloudflare Pages 环境变量管理）。
  3. 在 Cloudflare Pages → Settings → Environment variables 配置 Secret：`INDEXNOW_KEY` 和 `INDEXNOW_ADMIN_TOKEN`。
  4. 每次新发或更新文章部署成功后执行 `npm run seo:indexnow` 主动通知 Bing 与 IndexNow 成员引擎。

## 3. GEO（生成式搜索优化）策略

- **核心哲学**：GEO 不是堆砌关键词或仅放一个 `llms.txt`，而是提供 **高密度、可验证、结构清晰、品牌实体一致** 的第一手综合内容。
- **内容可提取性**：
  - 每篇科技长文顶部设置「核心要点总结（Key Takeaways）」区块，直接给出可引用的事实结论与核查日期。
  - 关键参数与对比统一使用语义化 Markdown 表格与清晰 `H2 → H3` 层级。
  - 严格区分官方已确认事实与供应链推测，文末列出官方一手信源链接。
- **辅助 AI 索引文件**：
  - `/llms.txt`：由构建时内容集合动态生成，与站内已发布页面永远保持同步。
  - `/llms-full.txt`：汇总 20 家机场核心价格规格与 10 篇深度文章的关键结论，降低 AI 检索上下文开销。

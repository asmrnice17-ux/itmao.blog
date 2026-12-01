# IT猫（itmao.blog）自动化内容生产与持续运营工作流

## 1. 端到端 16 步内容生命周期

```mermaid
flowchart LR
  A[热点发现与趋势监控] --> B[关键词研究与防蚕食检查]
  B --> C[Google/Bing 竞品 SERP 分析]
  C --> D[官方一手资料与多源检索]
  D --> E[交叉事实核查]
  E --> F[独立文章大纲设计]
  F --> G[深度原创撰写]
  G --> H[事实与合规审校]
  H --> I[SEO/GEO 与内链检查]
  I --> J[原创 SVG 信息图与图片优化]
  J --> K[写入 Content Collection 发布]
  K --> L[npm run validate:all 校验]
  L --> M[Git 提交并触发 Cloudflare 构建]
  M --> N[Sitemap 与 llms.txt 自动同步]
  N --> O[IndexNow 主动通知]
  O --> P[Search Console 监控与定期刷新]
```

## 2. 文章元数据与状态机规范

所有文章均通过 `src/content.config.ts` 的严格 Schema 管理，支持 6 种状态流转：
- `research` → `outline` → `draft` → `review` → `published` → `update-required`

仅 `status: "published"` 的内容会被渲染至首页、列表页、Sitemap、RSS、搜索索引和 `llms.txt`。

## 3. 机场资料批量更新流程（无需改文章代码）

当本地 `AFF链接/` 中的套餐价格、优惠码或 `-03` 链接更新时：
1. 在 `AFF链接/` 维护原始数据并更新 `aff-links.json`。
2. 运行 `npm run aff:import` 自动刷新 `src/data/airports/*.json`、`functions/go/aff-map.generated.ts`、`public/_redirects` 与核验报告。
3. 运行 `npm run build && npm run validate:all` 验证无断链与无重复参数。
4. 提交 Git 触发 Cloudflare Pages 自动部署，并执行 `npm run seo:indexnow`。

## 4. 选题评分标准（总分 100 分）

新选题入库前需按以下维度评估（详见 `docs/content/topic-backlog.json`）：
- 搜索需求明确度（25 分）
- 趋势与讨论热度（20 分）
- 竞争难度与新站可突破性（20 分）
- 官方一手资料可获得性（15 分）
- 长期长青搜索价值（10 分）
- 与 IT猫 品牌及集群相关性（10 分）

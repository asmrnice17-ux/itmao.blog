# IT猫（itmao.blog）AFF 机场数据导入与编号 03 核验报告

- **核查日期**：2026-12-01
- **数据源**：本地 `AFF链接/aff-links.json` 与 `AFF链接/建站机场价格.txt`（原始目录保持只读完整，已加入 `.gitignore` 避免私有资料泄露）
- **编号策略**：严格采用 AFF 管理系统每家机场的 **`-03`** 推广链接（共 20 家，20/20 完整覆盖，无编造、无重复 `code=` 参数）
- **安全机制**：所有短链接 `/go/<slug>/` 均通过 `ALLOWED_AFF_HOSTS` 域名白名单校验（共 20 个受信任目标域名），杜绝开放重定向漏洞。

## 20 家机场导入核验清单

| 排序 | 机场名称 | Slug | AFF 编号 | 站内短链 | 套餐数 | 月付最低 | 年付最低 | 优惠码 | 目标域名 |
|---:|---|---|---|---|---:|---:|---:|---|---|
| 1 | 唯兔云 | `weituyun` | `唯兔云-03` | `/go/weituyun/` | 10 | ¥14.9 | ¥79.9 | rabbit | pygllc.v2yunvipaff.com |
| 2 | 微风网络 | `weifeng` | `微风-03` | `/go/weifeng/` | 6 | ¥25 | ¥99 | 官网为准 | rabbit.breezenetaff.com |
| 3 | 暮光 | `muguang` | `暮光-03` | `/go/muguang/` | 6 | ¥20 | ¥109 | 官网为准 | rabbit.twilightaff.com |
| 4 | 飞猫云 | `feimao` | `飞猫云-03` | `/go/feimao/` | 6 | ¥25 | ¥84 | 官网为准 | flycat1.flycatvipaff.cc |
| 5 | 大佬云 | `dalaoyun` | `大佬云-03` | `/go/dalaoyun/` | 6 | ¥19.99 | ¥96 | 官网为准 | 98764.dalaoyunaff.com |
| 6 | U1S1 | `u1s1` | `U1S1-03` | `/go/u1s1/` | 6 | ¥20 | ¥96 | U1S1 | jichangbaike.vipaff.cc |
| 7 | 灵猫 | `lingmao` | `灵猫-03` | `/go/lingmao/` | 8 | ¥25 | ¥85 | lingmao | rabbit.civetaff.com |
| 8 | 无忧链接 | `wuyou` | `无忧-03` | `/go/wuyou/` | 7 | ¥19 | ¥79 | 官网为准 | rabbit.worryfreeaff.com |
| 9 | Firefly | `firefly` | `firefly-03` | `/go/firefly/` | 6 | ¥25 | ¥96 | firefly | rabbit.fireflyaff.com |
| 10 | 闪跃 | `shanyue` | `闪跃-03` | `/go/shanyue/` | 5 | ¥24 | ¥96 | 官网为准 | rabbit.flashleapaff.com |
| 11 | 跨界云 | `kuajieyun` | `跨界-03` | `/go/kuajieyun/` | 5 | ¥20 | ¥96 | 官网为准 | rabbit.kuajieaff.com |
| 12 | 光速云 | `guangsuyun` | `光速云-03` | `/go/guangsuyun/` | 7 | ¥23 | ¥99 | guangsuyun | mdlky.gsyaff.com |
| 13 | 星岛梦 | `xingdaomeng` | `星岛梦-03` | `/go/xingdaomeng/` | 9 | ¥25 | ¥96 | xingdaomeng | kfccbb.xingdaomeng.com |
| 14 | 全球云 | `quanqiuyun` | `全球云-03` | `/go/quanqiuyun/` | 9 | ¥20 | ¥99 | 官网为准 | robin.gcvipaff.com |
| 15 | 极连云 | `jilianyun` | `极连云-03` | `/go/jilianyun/` | 6 | ¥18 | ¥96 | 官网为准 | jichangbaike01.jlcvipaff.cc |
| 16 | 光年梯 | `guangnianti` | `光年梯-03` | `/go/guangnianti/` | 6 | ¥18 | ¥89 | 官网为准 | gnt001.gntvipaff.cc |
| 17 | FlyV | `flyv` | `飞v-03` | `/go/flyv/` | 6 | ¥25 | ¥99 | 官网为准 | rabbit.flyvaff.com |
| 18 | 浪网 | `langwang` | `浪网-03` | `/go/langwang/` | 6 | ¥30 | ¥119 | 官网为准 | rabbit.wavenetaff.com |
| 19 | 灵动 | `lingdong` | `灵动-03` | `/go/lingdong/` | 6 | ¥20 | ¥99 | 官网为准 | rabbit.lingdongaff.com |
| 20 | 隐形人 | `yinxingren` | `隐形人-03` | `/go/yinxingren/` | 6 | ¥24 | ¥109 | 官网为准 | rabbit.invisibleaff.com |

## 数据真实性声明

1. 所有套餐价格、流量配额、重置周期、优惠码、专线/协议/解锁标注均 100% 源自本地 AFF 资料核查记录。
2. 本地资料未明确披露的字段（如成立年份、运营主体所在地、部分机场的协议类型或节点地区明细）均统一标注为 **「暂无可靠数据」**，未做任何虚构补齐。
3. 所有机场均标记 `testedInHouse: false`，测评文章与页面卡片严禁出现虚假评分、虚假测速数值或虚构用户体验。

# 开发计划 · GT 工作台（M0–M9）

## 认领与选择理由

- 认领：2026-11-20，issue #90（claim+claimed 双标签，bot 回执「已认领 ✅」）；仓 xyb-openharness-dsh-plugins/glanzmann-thrombasthenia-workbench（私有）。
- 选择理由：剩余未认领池 T0/T1 已被前几轮认领完（R2/NCCN 线均无 T0/T1）；R2 余项中 GT 出血发作随访天然结构化（bleed_events 第一实体，与家族 AHA 口径同构）；家族无血小板功能缺陷仓（AHA 为自身免疫性凝血因子缺乏，机制与数据线不同）；中国 2025 年版罕见病指南目录 #37（官方指南原件可取得）；试验候选池真实存在（实测 35 条/相关 15，避免「相关 0」裁剪）。
- 移植底本：gpp-workbench（2026-11-14 全链跑通最新仓）；客户端链路底本 cervical（家族默认）；出血病语义对齐 AHA（bleed_events 命名）。

## 里程碑状态

| 里程碑 | 状态 | 证据 |
| --- | --- | --- |
| M0 骨架+文档九件 | ✅ | init 253 文件 + 接线前置 + 本目录九件 |
| M1 调研+DIFF-MATRIX | ✅ | MEDICAL-CONSTRAINTS-DRAFT（十主题）+ SOURCES-LEDGER S01–S13 + 重名率 0%（主题同构 30%） |
| M2 原型 | ✅ | v0.2 八件套 + 探针 56/56 · 10/10 · 13/13 + 截图 10 张 |
| M3 数据模型 | ✅ | schema 0001+0002 冻结（sha256 账本）+ 判读列 0 |
| M4 临床库 | ✅ | research/gt 四件套 35 条/相关 15 + 三处对账 PASS |
| M5 开发版 | ✅ | 版本 0.1.0 同源 + test 36/36 + check exit=0 |
| M6 装机 | ⏳ | pack→profile 装→check-profile |
| M7 发布 | 冻结草稿 | docs/release-draft/（无授权不发） |
| M8 回填 | 冻结草稿 | BACKLOG 状态行 PR 草稿 |
| M9 回流 | ⏳ | dev-server 参数修复等已记录，收班统一回流 |

## 风险与依赖

- V3 真机走查需用户在 Desktop 重开宿主（夜班不重启宿主）→ 装机态标「待人工」。
- 医学阈值/分型全部【待核】，临床审核补位前不进任何判定。

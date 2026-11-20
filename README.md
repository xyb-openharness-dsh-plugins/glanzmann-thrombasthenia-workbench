# 小板宝 · 血小板无力症工作台（GT 工作台）

血小板无力症（Glanzmann thrombasthenia，GT）患者与照护者的本机病程资料工作台：把散落的出血发作记录、血小板输注与止血用药、血常规与聚集功能检查整理成可核对、可回溯的出血时间轴，并整理成就诊能带着走的问题清单。**只做信息整理与就诊准备，不做诊断、不给治疗建议、不做出血严重度判定。**

- 认领：[issue #90](https://github.com/xyb-openharness-dsh-plugins/.github/issues/90)（claim+claimed，bot 回执 2026-11-20）
- 版本：v0.2.0 · 状态：开发版（MinerU 全链接通）（V2/V3 装机验证见 docs/signoffs/）
- 家族口径：出血—止血事件表达（非肿瘤固定出口）；0 访谈 · 0 临床审核如实声明（docs/USER-RESEARCH.md）

## 疾病概要

血小板无力症是一种罕见的遗传性出血病：血小板**数量**正常，但膜上的 αIIbβ3 受体缺陷，血小板之间无法正常聚集，伤口不容易止血。已列入中国《第二批罕见病目录》（序号 37）；《86 个罕见病病种诊疗指南（2025 年版）》第 37 篇收录（官方原件已取得，据原文转述，待医学核对）。

工作台顶栏「?」与首页状态卡可打开**整页疾病概要**，四段固定：定义 → 医学资料规范和指南情况 → 目前治疗全景概要 → 发展趋势；每段带来源行（docs/SOURCES-LEDGER.md S 编号），未取得原件如实标注。概要只做解释层信息，不生成任何判断；"选哪个方案"固定出口是「这一句需要问你的医生」。

### 定义
血小板数量正常、αIIbβ3 受体缺陷的血小板聚集功能障碍；常染色体隐性遗传；普通人群发病率约 1/100 万（据官方指南原文转述，待医学核对）。

### 医学资料规范和指南情况
中国规范 = 2025 年版《86 个罕见病病种诊疗指南》第 37 篇（国家卫健委办公厅 2025-07-10 印发，官方通知页可下载 PDF 原件）；国际综述 = Nurden 2006 / Poon 2021 / 法国急诊共识 2023；2019 年版指南经全文检索确认未收录 GT。

### 目前治疗全景概要
按受累器官与病情轻重排列（黏膜局部与抗纤溶 → 血小板输注 → rFVIIa → 造血干细胞移植 → 长期随访）；不代表任何一项适合你，具体选择需要问你的医生；中国 rFVIIa 适应证【待核】。

### 发展趋势
只写已发生事实——2019 版未收录 → 2025 版收录第 37 篇；2023-09-20 目录列序号 37；GTR 登记数据（rFVIIa 对出血事件 79%、手术 88%）；登记条目数以临床研究页快照为准。

## 关键功能（真实渲染截图，1280×860）

![速览：状态卡与快捷入口](docs/screenshots/v0.1-01-dashboard-A.png)
速览把「未出血第 N 天 / 距上次出血 / 近 90 天出血次数」放在最上面——这些数字由你记录的出血事件算出，不是医生判断。

![AI 对话（演示态）](docs/screenshots/v0.1-02-agent-pane.png)
开发版/独立打开时 AI 面板明说未接通；装机态由 DSH 宿主提供原生对话，草稿只填不发。

![一图秀（B 档案）](docs/screenshots/v0.1-03-onechart-B.png)
血常规（数量线）、凝血筛查、聚集功能、缺铁随访四组分开画；不同医院/方法不合并不连线，只标末点数值。

![出血时间线（B 档案）](docs/screenshots/v0.1-04-timeline-B.png)
出血区间带 + 诱因登记 + 治疗/复诊节点分层展示；私密出血不进聚合计数。

![指标卡 3D 翻面](docs/screenshots/v0.1-05-metric-flipped.png)
卡片正面是最近值/可比差值/次数/来源，背面固定高度翻转出趋势折线；方法变化自动拆组断线。

![用药折叠卡（收起）](docs/screenshots/v0.1-06-fold-collapsed.png)
![用药折叠卡（展开）](docs/screenshots/v0.1-07-fold-expanded.png)
氨甲环酸/铁剂按折叠卡记录，照抄处方原话，不做剂量换算与判定。

![疾病概要整页](docs/screenshots/v0.1-08-disease-primer.png)
四段整页面板，Esc 与返回键一层一退，关闭后焦点回到触发按钮。

![报告详情整页视图](docs/screenshots/v0.1-09-page-view.png)
报告/登记页走整页视图：返回与关闭双入口，历史栈只退一层。

![临床研究检索](docs/screenshots/v0.1-10-clinical-search.png)
真实快照 35 条（相关 15，2026-11-21 采集）；检索按条件排序不掺分数，匹配页给「n/m 项对得上」分母与证据链三态。

## 怎么用

1. **装机态（推荐）**：在 DSH Desktop 安装本包后打开；业务资料默认落在 `dshHomePath('gt')`，顶栏「配置目录」可改（主目录/桌面/下载根/tmp 会被拒绝）。
2. **记出血**：出血日志 → 记一次出血 → 填开始/结束（未止留空）/部位自述/医生处置原话 → 保存到本机数据库。
3. **归档化验**：化验 → 记一笔 → 指标/日期/数值/方法/机构；聚集试验单独立组，缺项留空。
4. **记输注**：治疗 → 记一次输注 → 日期/内容原话/有无反应（反应单列字段）。
5. **门诊前**：就诊 → 问题清单收集想问的问题（可标私密）→ 档案总览导出带走。
6. **新建我的档案**：侧栏档案按钮 → 档案管理 → 填名称/标签 → 创建后自动切换（写入 sqlite，is_demo=0，与演示档案并存，演示档案不可删）。
7. **看疾病概要**：顶栏「?」或首页状态卡 → 整页四段。
8. **看研究**：临床研究 → 匹配/检索/收藏三步；登记状态一律「未核实」，是否适合你问医生。

## 数据与口径

- 数据只存本机（SQLite + 用户资料目录）；卸载不删除资料目录。
- 演示档案 A/B 为**合成示例**并明示标注；新建档案从空记录开始，与演示数据隔离（is_demo 标记）。
- 私密记录三出口（导出/摘要预览/AI 上下文）代码级过滤；页面标注「N 条中私密 M 条未计入」。
- 无判读列：没有诊断/分级/疗效字段；「未出血第 N 天」等派生值读时计算，不落库。
- 医学阈值与分型一律【待核】占位（0 临床审核）；来源台账 docs/SOURCES-LEDGER.md（S01–S13）。
- 临床试验快照：research/gt/ 四件套（manifest/jsonl/sqlite/README），35 条 · 相关 15 · chictr_online FAILED 如实记录（不算「查过」）；相关少 ≠ 没有研究——检索词命中才进池。

## 开发

```bash
npm install
npm run check        # 语法+合同+检查链+单测（exit 0）
npm run build:client # src/client.js → lib/client.js
npm start -- --root <用户资料目录>   # 独立启动开发版（禁主目录/桌面/下载根/tmp）
node scripts/probe-glanzmann-thrombasthenia-m2.mjs --url http://127.0.0.1:8124/prototypes/v0.2/index.html
node scripts/probe-disease-primer.mjs --url http://127.0.0.1:8124/prototypes/v0.2/index.html
node scripts/probe-page-view.mjs --url http://127.0.0.1:8124/prototypes/v0.2/index.html
```

- 文档套装：SPEC / USER-RESEARCH / SCENARIOS / PATIENT-FLOW / DIFF-MATRIX / INTERACTION-DESIGN / CLINICAL-DATA / DEV-REQUIREMENTS（+日期版）/ DEV-PLAN。
- 闸口签认：docs/signoffs/（自动签认，全部待晨审追认）。
- M7/M8 发布与 BACKLOG 回填草稿冻结在 docs/release-draft/，未获明确授权不执行。

---

初始化来源记录见 `.dsh-wb-starter.json`。许可证、作者由项目维护者确认后填写；模板默认为 private/UNLICENSED。感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

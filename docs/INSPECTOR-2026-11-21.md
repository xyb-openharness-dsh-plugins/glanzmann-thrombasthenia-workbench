# 小板宝（GT 血小板无力症工作台）· 独立体检报告 · 2026-11-21

- 审查对象：`/Users/qinxiaoqiang/Downloads/glanzmann-thrombasthenia-workbench`（VERSION 0.1.0，原型 `prototypes/v0.2/`，开发版 `public/ + dsh/`，里程碑 M5 完成 / M6 装机未开始，见 PROGRESS.md）
- 审查依据：`xyb-workbench-starter/prompts/FAMILY-INSPECTOR.md` + 本轮八组任务书（A 视觉 / B 菜单 / C 设置三 tab / D 一图秀 / E 录入窗口 / F 数据层 / G 红线 / H 回归）
- 审查方式：只读审查 + 只读命令 + 三探针（全部 `--url http://127.0.0.1:8125/prototypes/v0.2/index.html`；8125 静态服务实测存活 HTTP 200，未重启）
- 一句话总评：**原型与数据层底盘扎实（闸门全绿、schema 冻结可复算），但存在一批「GPP（泛发性脓疱型银屑病）底本移植遗留」——其中两处直接打断开发版装机态的数据链路（P0），一处让临床详情浮窗点不开（P1），设置页两处仍在对患者说 GPP 的快照数据（P1）。**

---

## 四态计数汇总

**43 通过 / 12 失败 / 0 跳过 / 2 待人工**（共 57 项）

| 组 | 通过 | 失败 | 跳过 | 待人工 |
| --- | --- | --- | --- | --- |
| A 视觉 | 8 | 0 | 0 | 1 |
| B 菜单 | 5 | 0 | 0 | 0 |
| C 设置三 tab | 1 | 3 | 0 | 1 |
| D 一图秀 | 1 | 4 | 0 | 0 |
| E 录入窗口 | 6 | 2 | 0 | 0 |
| F 数据层 | 13 | 0 | 0 | 0 |
| G 红线 | 4 | 2 | 0 | 0 |
| H 回归 | 5 | 1 | 0 | 0 |

---

## A. 视觉（prototypes/v0.2）

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| A1 | 声明条（深底高对比、左模拟声明右未接入） | 通过 | prototypes/v0.2/index.html:13-16「交互原型 v0.2 · 全部为模拟资料 · 合成示例 / 仅本页演示 · 未接入 DSH/AI」 |
| A2 | 品牌块（渐变 Logo 块 + 中文品牌名 + 副标） | 通过 | index.html:19（小板宝/血小板无力症）；渐变块 style.css:63。P2：无「XxxPal」英文副标 |
| A3 | 档案卡（头像首字 + 两行 + 箭头 + 切换列表） | 通过 | index.html:20-24；app.js:1038-1043（`name.slice(-1)`→"A"）；app.js:1482-1489 切换列表含 is_demo 标注 |
| A4 | 导航选中态（浅底 pill + 3px 竖条）+ 家族脚注 | 通过 | style.css:75-76（`aria-current="page"` + `::before` 3px）；index.html:27「小 X 宝家族」。P2：图标为 emoji 非线性图标（app.js:1020-1023） |
| A5 | 首屏大状态卡 + 医生原文 | 通过 | 状态大字 30px（style.css:144），与成熟基准小粉宝 v0.4 完全一致（breast v0.4 style.css:449 同为 30px）；医生行动计划原话条 app.js:200-203 |
| A6 | 行动带（暖底、左 5px 色条、空态同结构 CTA） | 通过 | style.css:147（`border-left:5px solid var(--action)`）；无计划空态 app.js:203 |
| A7 | 快捷卡三连 | 通过 | app.js:204-208（记出血/看化验/登记输注，均可点进） |
| A8 | 字号（正文 15px、眉题字距、指标 ≥30px） | 通过 | style.css:27（`--font:15px`）、:79（letter-spacing 1.2px）、:172（`.mval b` 30px）；探针 FONT1 PASS（15/12.5/13.5 实测）。P2：h1 `clamp(26px,…)` 下限 26px 低于家族 27px（style.css:41，<1174px 视口触发） |
| A9 | 语义 token 归属 | 待人工 | style.css:1-3 头注释仍是「GPP 工作台 · 泛发性脓疱型银屑病」，品牌色注释「皮肤科冷青（非心血管蓝）」——token 值自洽且页面无 GPP 字样患者可见面，但**本仓是血液科出血性疾病**，品牌色是否沿用 GPP 的皮肤科冷青需设计侧裁决（缺 DIFF-MATRIX 对此的显式结论） |

AI 面板默认收起（index.html:47 `hidden`）、拖宽 25–45%（app.js:1530-1552）、三档断点 1180/900/600（style.css:223-244）、390 宽无溢出（探针 Q26 PASS）：均通过。

## B. 菜单

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| B1 | 一级 9 页导航 | 通过 | app.js:14-24：速览/出血日志/化验与趋势/用药与输注/就诊准备/报告归档/生活与情绪/档案总览/临床研究 = 9 页；与小粉宝 v0.4（app.js:33-37）并排：营养支持/全程与康复为肿瘤特有、GT 如实不设，出血性疾病主干（看板/记录/一图秀/临床/心理/问题清单/档案）全覆盖 |
| B2 | 子页命名与覆盖 | 通过 | SUBPAGES 21 条（app.js:25-34）；探针全量叶子路由 21/21 PASS（probe-glanzmann-thrombasthenia-m2） |
| B3 | 孤儿页 = 0 | 通过 | `node scripts/check-probe-coverage.mjs` → pass:true「routes 21 条，coverage 覆盖全部 21 条叶子路由」；ROUTES 表 app.js:1605-1627 与 SUBPAGES 一一对应 |
| B4 | 临床线前端落点 | 通过 | 设置含「临床数据库」tab（app.js:47）+ 一级页「临床研究」4 子页（建档/检索/匹配/收藏与跟踪，app.js:33） |
| B5 | 每页真实内容（空态给下一步） | 通过 | 探针 21 路由逐条断言内容非空；空态均带 CTA（例：app.js:293、410、498、570、625、686、702、720、774、891、1008） |

## C. 设置三 tab

任务书写的三 tab 名为「通用/临床数据库/关于」；仓内实际为「工作区 / 文档解析（MinerU）/ 临床数据库」（app.js:47 `CFG_TABS`），与家族基准小粉宝 v0.4 的 CFG_TABS（工作区/文档解析/临床数据库，breast app.js:486）一致。两份口径冲突，交人工裁决；下表按 FAMILY-INSPECTOR C1 的实质要求判。

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| C1 | 三 tab 结构 + tablist/aria-selected | 待人工 | 结构齐全：app.js:799-801（role=tablist + aria-selected）+ 三渲染函数 806/813/822；但 tab 命名与任务书「通用/临床数据库/关于」不符、无「关于」tab（侧栏「原型操作说明」app.js:1299 是弹窗不是 tab）。需用户确认以哪份口径为准 |
| C2 | 工作区 tab | 失败 | 要素齐：示意值+更改位置（807）、拒绝主目录/桌面/下载根口径（809）、原件/派生/数据库三 tile（810）、备份恢复（811）。**但示意值写死为「DSH 资料目录 / gpp」——GPP 底本残留，P1**（app.js:807） |
| C3 | 文档解析（MinerU）tab | 失败 | ①同意勾选+未勾选黄字（815-816）②Token 只显后 4 位+替换表单禁用（817）③pipeline 固定不可切 VLM+原因（818）④Flash 10MB/20 页+降级（819）⑤未接入如实标注（820）全过；**缺「如何申请」四步指南（C3 ② 明确要求）→ P2**（app.js:813-821 全文无申请指南） |
| C4 | 临床数据库 tab | 失败 | 快照状态行读 snapshotMeta 正确（822-825，10 条样例池+正式快照 35/相关 15，demo-data.js:28）。**但数据来源清单整套是 GPP/胰腺底本的陈旧口径：`research/gpp 11 条（chinadrugtrials 10 + ctv 1）`、`ictrp：FAILED / TIMEOUT`、`chictr_pancreatic_archive`、`ctgov 68 项`（app.js:828-833）——本仓真实 manifest 为 research/gt、35 条（ctv 4 + ictrp 31）、relevant 15、chictr_online FAILED、无 ctgov（research/gt/manifest.json）**；同一屏内「35/15」与「11 条」自相矛盾 → P1（E10 两处口径打架） |
| C5 | 数据口径出现在页脚 | 通过 | index.html:60「仅回顾，不解读 · 不同方法/机构不合并 · 解读归医生 · 全部为合成示例」+ 速览「本台口径」卡 app.js:231-237 |

## D. 一图秀（labs/chart）

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| D1 | 238px 左 rail + 右主图 | 通过 | style.css:182（`238px minmax(0,1fr)`）；≤1180 折单列（style.css:225，早于 900 收折，偏保守，探针 Q26/A6 无溢出） |
| D2 | rail 三节 + 指标分组 checkbox（色点+最近值，最多 4 条） | 失败 | 时间范围 chips（app.js:435-437，全部/近1月/3月/6月/12月）、按 cbc/coag/function/iron 分组 + 色点 + 最近值（438-444）、显示内容 chips（446-448）均齐；**「同时最多 4 条」只是文案，toggle 无 cap 逻辑也无超出提示（app.js:438 文案 vs :1262/:1376 直接赋值）→ P2** |
| D3 | 绘图纪律（等高条带/归一化/单点不连线/末点标签/空态） | 失败 | 等高条带 ✓（app.js:507,516）、单点只画点 ✓（:518-519）、每带末点数值标签 ✓（:527-528）、空态带 CTA ✓（:497-499）、出血带节点层开关不改数据线 ✓（:531-538 只追加 rect）、页内标注「不可比」✓（:546）。**但「按该指标全期范围归一化」是文案：实际 vmin/vmax 取自当前时间窗过滤后的 seriesFor（:458-463 过滤 + :513-515 取值），切到近 N 月即变成窗口归一化，与标注不符 → P2** |
| D4 | 点数据点 → 数据点详情层，整卡不翻、焦点恢复 | 失败 | 层能开、焦点恢复 ✓（app.js:1249 → openPvLayer；pvRefocus :1158-1169；探针 A4b PASS）。**但详情层文案「点『查看报告原文』见登记摘要」指向一个不存在的按钮——datapointHtml（:1230-1235）没有 data-pv-drill 按钮（按钮只在报告详情层 ：1214）→ P2** |
| D5 | 私密记录不进图 + 图内/页内标注「私密 N 条不含」 | 失败 | 图数据确不进私密（seriesFor/出血带均走 sharedOnly，:460/:532）；**但 labs/chart 页（head+subnav+oneChart）全程无 privacyLine 标注——「私密 N 条不含」只出现在 labs/list（:412），一图秀页缺 → P2** |

## E. 录入窗口

逐页盘点表（E1）：

| 页面 | 要不要录 | 连续多条 | 入口 | 处理 |
| --- | --- | --- | --- | --- |
| 出血日志·出血记录 | 要 | 要 | ＋记一次出血（app.js:285） | 表单 :296-307 |
| 出血日志·区间带 | 不录（展示） | — | — | 只读 SVG |
| 出血日志·诱因登记 | 要 | 要 | ＋登记一条诱因（:362） | 表单 :373-384 |
| 化验列表 | 要 | 要 | ＋录一条化验（:409） | 表单 :415-428 |
| 用药与输注·输注与按次 | 要 | 要 | ＋登记一笔治疗（:565） | 表单 :572-580 |
| 用药与输注·日常用药 | 要 | 要 | ＋添加一条日常用药（:585） | 表单 :590-598 |
| 就诊准备·复诊问题清单 | 要 | 要 | ＋添加复诊问题（:621） | 表单 :626-629 |
| 就诊准备·就医信息 | 要（多家） | 要 | ＋添加一家医院（:634） | 表单 :638-642 |
| 报告归档·最近报告 | 要 | 要 | ＋登记一份报告（:660） | 表单 :668-679 |
| 报告归档·原件墙 | 不录（预览） | — | — | 只读 |
| 生活与情绪·当下感受 | 要 | 要 | ＋写一条当下感受（:698） | 表单 :705-712 |
| 生活与情绪·生活影响 | 要 | 要 | ＋记一条生活影响（:717） | 表单 :723-730 |
| 档案总览三子页 | 不录（只读+导出预览） | — | — | :734-794 |
| 临床研究四子页 | 交互（收藏/偏好） | — | 卡内按钮 | :842-1016 |

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| E1 | 逐页盘点（上表） | 通过 | 覆盖任务 F2 全部 8 类：发作/输注按次/用药调药/感受笔记/资料登记(报告)/复诊问题/化验/就医信息 |
| E2 | 字段 ≤6 + 数字键盘 + 必填校验 | 通过 | 最多=化验 6 字段（app.js:420-425，数值 `inputmode="decimal"` :422）；flare 4/treat 4/meds 4/report 5/feel 3/family 3/q 1/hosp 3；必填提示 `err-msg`+role=alert（:304,578,596）与 toast（:1409,1426,1435,1444,1453,1462,1471） |
| E3 | 统一三态按钮（保存并继续/保存并关闭/取消） | 失败 | flare/lab/treat/meds/q/report/feel/family 八个表单三态齐（例 :305,426,579,597,628,677,712,730）；**医院表单只有「保存医院/取消」两态（:642）→ P2** |
| E4 | 连续录入不清屏 | 通过 | continue 分支保留草稿与列表（saveFlare :1397-1405 等 8 处），toast「已保存 1 条；可继续录入」；表单常驻页内非弹窗 |
| E5 | 无裸删除 + 版本号 + 「查看历史」入口/占位 | 失败 | 全站无删除按钮（仅收藏「移出」:1296，属收藏列表）；医院卡显示「版本 v2」+「修改（=新版本，不覆盖）」（:636；demo-data.js:196 b-h1 ver:2）；各页有「更正=新增版本」文案（:306,745）。**但全站没有任何「查看历史」入口或占位 → P2** |
| E6 | 就医信息多家医院（逐条卡/名称/科室/联系方式/版本/修改/添加；联系方式可填电话或出处引用） | 通过 | demo-data.js:195-198（B 档案 3 家，b-h2 联系方式=「出处：2025-09 挂号单」）；app.js:632-643 卡片+版本+修改+添加 |
| E7 | 医生原话只照录 | 通过 | 「医生行动计划原话」字段照录上屏（app.js:200-203；demo-data.js:75,132）；治疗/用药登记文案反复强调「照抄医生原话…不写判断」（:576,594）；界面不生成医嘱 |
| E8 | 每列表页显式编辑入口 ≤1 主按钮 | 通过 | 每页头部唯一 `＋` primary（addBtn :164-166，每页调用 1 次）；医院「修改」为次要 soft 按钮 |

## F. 数据层（schema + sqlite 现状）

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| F1 | 冻结纪律 + sha256 一致 | 通过 | freeze-contract.md 记载两文件 sha256；实测 `shasum -a 256`：0001=`7844e4ab…c4c`、0002=`b166bdfa…9db8`，与账本逐字符一致 |
| F2 | 判读列 0 | 通过 | 全 schema 无 diagnosis/risk_level/stage/线序/疗效/复发列（0001_initial.sql 全文核对）；npm check 内 check-schema-words + test「判读列断言 0 命中」（ok 25/29） |
| F3 | ORDER BY rowid | 通过 | dsh/readmodels.js:43,56,62,67,71,75,79,83,88,92,102,120；store.js:49；workbench.js:84,218-219 全部裸 SELECT 带 ORDER BY rowid；test ok 21「读序稳定」 |
| F4 | 显式 null | 通过 | bleed_events.end_date「NULL = 发作中（未知日期 NULL 不用空串）」（schema:187）；test ok 26 |
| F5 | in_use | 通过 | import_candidates.in_use DEFAULT 0（schema:237）；test ok 27「候选未核对不入事实层」 |
| F6 | 分节 *_title | 通过 | section_titles 表（schema:41-47）+ metric_group_titles（:80-86）；test ok 22；readmodels.js:38 |
| F7 | is_demo | 通过 | subjects.is_demo（schema:37）；新建档案 is_demo=0 落库（app.js:1491-1527 + test「生产形态」ok 30、check-patient-create） |
| F8 | bleed_events 出血—止血语义 | 通过 | schema:182-193 第一实体 + 状态三数字由本表派生（readmodels.js:119-121；app.js:99-118「未出血第 N 天/距上次出血/近 90 天」）。P2：0001 头注释（:13）与 :187 仍用「缓解第 N 天」表述，与本台「未出血第 N 天」不一致——**该文件已冻结，改注释要走冻结追认流程** |
| F9 | GT 指标四组 cbc/coag/function/iron | 通过 | demo-data.js:21-26（血常规/凝血筛查/血小板功能/缺铁随访）；探针 MC1「groups=4」PASS。P2：metric_defs 表 category 注释仍是 inflammation/vitals/nutrition/other（schema:51，冻结文件注释） |
| F10 | sqlite 现状盘点 | 通过 | ①仓库根 `gt_workbench.sqlite` 尚未创建（首次运行才建，符合设计）；②`--port/gt_workbench.sqlite`（CLI 误用产物）：19 表、迁移账本 2 条（sha256 与冻结账本一致）、演示播种 subjects 2 / bleed_events 8 / lab_results 37 / treatment_events 11 / reports 7 / hospitals 4 / metric_defs 8；③`research/gt/gt_trials_2026.sqlite` 试验快照 35 条。P2：`--port/` 目录为误建，建议清理 |
| F11 | 读模型与演示数据 parity | 通过 | test ok 9/17/18/19/20/21/23（播种→bootstrap→幂等→三出口过滤→读序→写入重开仍在）；check-ui-parity「public 八件定点移植一致」 |
| F12 | 试验快照 35 条相关 15 卡头口径 | 通过 | 匹配页卡头「已载 N / 返回 N / 不是全库扫描 · 真实快照 35 条（相关 15；chictr_online FAILED 不计查过）」（app.js:925）；demo-data.js:28 snapshotMeta.snapshot=35/relevant=15；manifest recordCount=35/relevant.count=15；`check-trial-snapshot` 实测「records=35/35 sourceStatuses=24 PASS」。P2：snapshotMeta.date=2026-11-20 vs manifest.snapshotDate=2026-11-21（差 1 天） |
| F13 | demo 两套档案（A 刚确诊 / B 长期随访） | 通过 | demo-data.js:66-122（A：刚确诊·记录少，1 次出血 7 条化验）+ :123-225（B：长期随访，7 次出血 30 条化验 3 家医院私密样例齐）；探针 TASK1/SWITCH/SAVED-ISO 按档案切换断言 PASS |

## G. 红线（grep 实测 + 降级路径口径）

禁词扫描（`grep -rn <词> prototypes/ public/`，命中数）：

| 词 | prototypes | public | 定性 |
| --- | --- | --- | --- |
| 疗效 | 1 | 1 | app.js:3 头注释「无病期/线序/疗效/预后」= 否定声明，合法 |
| 分期 | 2 | 2 | style.css:263 注释「不用肿瘤分期语义」+ app.js:600 患者可见否定句「不套肿瘤『分期/线序』语义」= 合法 |
| 线序 | 2 | 2 | 同上两处否定句 |
| 预后 | 1 | 1 | app.js:3 否定声明 |
| 生存期 | 0 | 0 | — |
| 治愈 | 0 | 0 | — |
| 复发 | 0 | 0 | — |
| 粒缺 | 0 | 0 | — |
| 缓解 | 1 | 1 | **真实内容命中**：demo-data.js:137「氨甲环酸口服后缓解」——本台口径应为「止血/好转」（出血—止血），P2 |
| eligible / suitability / 匹配指数 / 入选概率 | 0 实义 | 0 实义 | 仅否定句「不做匹配打分，不预测入选机会」（app.js:870） |

| # | 项 | 结论 | 证据 |
| --- | --- | --- | --- |
| G1 | 禁词 0（实义命中） | 通过 | 上表；check-wording（断言形态禁词）在 check 链内 0 命中 |
| G2 | 「本原型为示意，目录未真实挂载」只在降级路径 | 失败 | 命中 prototypes/v0.2/app.js:1298 **和 public/app.js:1298**。原型态/独立 dev-server（apiBase=''）属降级路径，合法；但该分支无条件执行——装机态（apiBase='/api/gt'，src/client.js:5 iframe 加载 public/）点「资料目录」仍弹此示意框，未接 /api/root（workbench.js 已有真实 API）→ 示意文案越界到非降级路径，P1（归入 P0-3 接线缺口） |
| G3 | 非肿瘤语义（出血—止血；诱因不归因） | 通过 | 出血/止血全链路表述；诱因页明示「不做因果提示」（app.js:385）+ 探针 TRIG1 noCause PASS |
| G4 | 0 访谈/0 临床审核如实标注；阈值【待核】 | 通过 | 阈值一律【待核】（app.js:3,857）；PROGRESS.md 未宣称临床审核 |
| G5 | 界面不替医生说话 | 通过 | 行动计划空态引导「请直接问医生」（app.js:203）；无任何建议句（check-assertion-strength 在链） |
| G6 | 底本（GPP）残留专项 | 失败 | 见下方 P0/P1/P2 清单：患者可见 2 处、功能命名 5 处、注释 5 处；且 check-derivative-leftovers.mjs 词表（:28-51）**没有 GPP/银屑病条目**，本轮全部残留未被任何闸门拦截 |

## H. 回归

| # | 项 | 结论 | 数字 |
| --- | --- | --- | --- |
| H1 | `npm run check` | 通过 | **exit code = 0**（20 个检查脚本全绿 + 内嵌 test 36/36；PROGRESS.md 记录的 47 ✓ 步一致） |
| H2 | `npm test` | 通过 | **36/36 pass, 0 fail, 0 skipped**（exit 0，duration ~0.95s） |
| H3 | probe-glanzmann-thrombasthenia-m2 | 通过 | **56/56 pass, 0 fail**（--url http://127.0.0.1:8125/prototypes/v0.2/index.html，exit 0；含 21 叶子路由、CLIN0-4、ADD1-2、CFG1、FOOT1 等） |
| H4 | probe-disease-primer | 通过 | **10/10 通过**（同 --url，exit 0；P1-P9 + E0） |
| H5 | probe-page-view | 通过 | **13/13**（同 --url，exit 0；A1-A10 + E0） |
| H6 | 探针覆盖缺口 | 失败 | 「匹配卡 → 详情」点击路径无任何探针断言（probe 源码 grep `trial-detail` 0 命中）——导致下述 P1-1 的 ReferenceError/TypeError 全链闸门都不拦 |

---

## P0 / P1 / P2 分级问题清单

### P0（交付阻塞，共 3 条 — 均为 GPP 底本移植遗留，装机态主链路断）

| ID | 问题 | 位置 | 影响 |
| --- | --- | --- | --- |
| P0-1 | 开发版注入块用错全局名：bootstrap 成功后 `var app = window.GPP_APP`（页面实际暴露 `window.GT_APP`）→ **不重渲染，装机态永远停留在演示数据**；且 `window.GPP_API_BASE = apiBase`（页面读的是 `window.GT_API_BASE`）→ **八类记录写入 base 恒为空串，`persistRecord` 直接 return，数据永不落 sqlite**（页面 toast 还写着「已写入本机数据库」的相反承诺） | public/app.js:1650、:1659 vs :1385/:1505/:1524/:1575；根因在 scripts/migrate-public.mjs:65、:74 | 装机（M6）后显示与写入两条主链路全断；且 check-ui-parity 比对的 expected() 产物本身含同样的错误名字，闸门结构性拦不住 |
| P0-2 | agent-draft 契约前缀不匹配：页面 `postMessage({type:'gpp:agent-draft'…})`，宿主客户端只认 `gt:agent-open`/`gt:agent-draft` → **装机态「和 AI 讨论」草稿桥完全不通** | prototypes/v0.2/app.js:1103、public/app.js:1103 vs src/client.js:399-400；check-agent-pane-contract.mjs:71 只 grep `/agent-draft/` 存在性，拦不住前缀错 | AI 面板集成验收（ACC 契约）失效 |
| P0-3 | 「资料目录」入口在宿主态仍是示意弹层：app.js:1298 无条件弹「本原型为示意，目录未真实挂载」，未接 workbench.js 已有的真实 root API → 装机态核心入口为假，且违反「示意文案只许在降级路径」红线 | prototypes/v0.2/app.js:1298、public/app.js:1298；对照 dsh/workbench.js:28-77、src/client.js:22 | 装机态用户无法进入真实资料目录；G2 失败的根源 |

### P1（重要功能/口径错误，共 3 条）

| ID | 问题 | 位置 |
| --- | --- | --- |
| P1-1 | 匹配卡「详情 →」按钮点击必抛 `TypeError`（引用了未赋值的提升变量 `el`，应为 `btn`）→ `openTrialDetail`（E5 右侧浮窗）**永不可达**；探针恰好没覆盖这个点击（H6） | prototypes/v0.2/app.js:1319（`openTrialDetail(el.getAttribute…)`，`el` 仅在 :1317 的 show-form 分支赋值）；public/app.js:1319 同 |
| P1-2 | 设置·临床数据库 tab 的「数据来源与通道终态」整套是 GPP/胰腺仓的陈旧数据：`research/gpp 11 条（chinadrugtrials 10 + ctv 1）`、`ictrp：FAILED / TIMEOUT`、`chictr_pancreatic_archive`、`ctgov 68 项`——与本仓真实 manifest（research/gt、35 条 = ctv 4 + ictrp 31、relevant 15、chictr_online FAILED、无 ctgov）和同屏 35/15 口径自相矛盾（E10 两处口径打架） | prototypes/v0.2/app.js:828-833、public 同；真值见 research/gt/manifest.json |
| P1-3 | 设置·工作区示意值写死「DSH 资料目录 / gpp」 | prototypes/v0.2/app.js:807、public 同 |

### P2（打磨项，共 14 条）

1. GPP 字符串残留（非阻断）：localStorage key `gpp-trial-saved-`（app.js:1012,1015）、probe 文件头用法行仍写 `probe-gpp-m2.mjs`（scripts/probe-glanzmann-thrombasthenia-m2.mjs:6）、style.css:1-3 GPP 头注释；schema/0001_initial.sql 冻结文件内注释残留（:51 category 注释 inflammation/vitals/nutrition/other、:70 「腋表」、:96 「皮肤照片」、:13/:187 「缓解第 N 天」）——改冻结文件注释需走冻结追认流程。
2. check-derivative-leftovers.mjs:28-51 词表缺 GPP/银屑病条目（本轮全部 GPP 残留漏检）；建议追加 `[\/GPP|gpp:|gpp-|脓疱|银屑病/]` 类强特征词。
3. 一图秀「同时最多 4 条」无强制、无超出提示（app.js:438 文案 vs :1262/:1376 无 cap）。
4. 一图秀归一化基准与标注不符：切时间窗后按窗口归一化，标注仍写「按该指标全期范围归一化」（app.js:458-463/513-515 vs :445/:546）。
5. 数据点详情层提示「点『查看报告原文』见登记摘要」，但层内没有该按钮（app.js:1234；按钮只在报告详情层 :1214）。
6. 一图秀页缺「私密 N 条不含」标注（chartPanel/oneChart 无 privacyLine；对照 labs/list :412 有）。
7. 医院表单两态按钮（保存医院/取消，app.js:642），不符三态统一；且全站无「查看历史」入口或占位。
8. demo-data.js:137「氨甲环酸口服后缓解」建议改「止血/好转」（出血—止血口径；prototypes+public 两份）。
9. h1 `clamp(26px,…)` 下限 26px 低于家族 27px（style.css:41）。
10. 导航图标用 emoji 而非线性图标（app.js:1020-1023）；品牌块无英文副标（index.html:19）。
11. snapshotMeta.date=2026-11-20 与 manifest.snapshotDate=2026-11-21 相差一天（demo-data.js:28 vs research/gt/manifest.json）。
12. 仓库根游离 `--port/` 目录（CLI 误用产物，内含一份已播种演示库），建议删除并防再犯。
13. MinerU tab 缺「如何申请 Token」四步指南（app.js:813-821）。
14. 探针覆盖缺口：详情浮窗点击、窗口归一化行为、4 条上限均无断言（probe-glanzmann-thrombasthenia-m2.mjs 无 `trial-detail` 命中）——P1-1 因此漏网。

### 待人工（2 条）

1. A9/设置语义：品牌色沿用 GPP「皮肤科冷青」是否适合血液科出血病种（style.css:13 注释自述为 GPP 适配）；需设计侧/晨审裁决。
2. C1/设置 tab 命名：任务书写「通用/临床数据库/关于」，仓与家族基准（小粉宝 v0.4）均为「工作区/文档解析（MinerU）/临床数据库」——以哪份口径为准需用户拍板；若要求「关于」tab 需补实现。

---

## 修复建议排序（阻断 > 缺口 > 薄弱 > 打磨）

1. **P0-1/P0-2/P0-3**（一处根因为主）：把 `scripts/migrate-public.mjs:65,74` 与 app.js:1103 的 GPP 前缀改为 GT（`window.GT_APP`/`window.GT_API_BASE`/`gt:agent-draft`），并为「资料目录」按钮在 `GT_API_BASE` 非空时走 `/api/root` 真实入口、示意弹层仅保留在 `base===''` 分支。改完重跑三探针 + 给 migrate-public 加「页面暴露名必须与注入名一致」断言（谁补谁写进 CHANGELOG）。
2. **P1-1**：app.js:1319 `el` → `btn`（两份），并在 probe-glanzmann-thrombasthenia-m2 增补「点击详情 → 浮窗出现 + Esc/遮罩/✕ 三关闭 + 焦点回卡」断言（对应 E5）。
3. **P1-2/P1-3**：用 research/gt/manifest.json 的真实通道终态重写 setClinical（app.js:822-835）与 setWorkspace 示意值（:807）；改后核对与 demo-data.js:28 snapshotMeta、临床页卡头（:925）三处同源。
4. P2-2 词表追加 → 再全仓扫一次 GPP 确认清零。
5. P2-3/4/5/6（一图秀四项）+ P2-7（医院三态/查看历史占位）+ P2-13（MinerU 申请指南）一批补齐，同步补探针。
6. P2-1/8/9/10/11/12 打磨项随手清（schema 注释走冻结追认；`--port/` 删除）。

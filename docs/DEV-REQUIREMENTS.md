# 开发需求与默认值 · GT 工作台

> 夜间无人值守窗口（2026-11-20 23:27–11-21 08:00）：不提问、不停等；以下默认值全部进 §五，晨审逐条追认。

## 一、范围

- 服务主体：已确诊 GT 的成人患者本人 + 照护者代记（见 USER-RESEARCH）。
- 病程覆盖：确诊后终身随访（出血发作—止血—复发监测）；不含诊断过程引导。
- 一期场景：docs/SCENARIOS.md S1–S10；暂缓项明确列出。

## 二、三条不可让步（本仓落点）

1. 配置目录真入口：`bridge.uiWorkspace.pickDirectory()` 优先，降级 `showDirectoryPicker`；主目录/桌面/下载根/tmp 双端硬拒；落点 `cordis.patch.yml config.root: !!js dshHomePath('gt')` + `dsh/index.js` 真读 config.root。
2. 临床试验四段齐全：建档（已确认字段）→ 检索（条件排序不掺分）→ 匹配（符合÷已对照、四档分层、证据链三态）→ 呈现/收藏（saved_trial 拒收零副作用）；快照 35 条/相关 15 真实采集。
3. demo 之外可新建患者：POST /api/…/subjects → INSERT subjects(is_demo=0)；八类记录写入走 API 落库，刷新仍在。

## 三、验收门禁

- 五件门禁（随 npm run check）：data-dir / trial-chain / patient-create / trial-snapshot（35/35 对账）/ trial-matching；各自 --self-test 验红能力已证明。
- 探针：M2 56/56 · primer 10/10（P1–P9）· page-view 13/13（A1–A10），--url 一律指向本仓 prototypes/v0.2。
- dsh-wb-cli audit：fail 不交付。

## 四、隐私三出口

私密行（is_private=1）在读模型层过滤：导出/摘要/AI 三出口共用同一过滤；私密计数在页面标注「N 条中私密 M 条未计入」；私密记录的更正保留历史版本标记。

## 五、可回退默认值（待晨审追认）

| # | 默认值 | 取值 | 回退 |
| --- | --- | --- | --- |
| 1 | 品牌占位名 | 小板宝（GT 工作台） | 维护者定名后全局替换 |
| 2 | 服务主体 | 患者本人+代记 | 访谈后可收窄 |
| 3 | MinerU | **已全链接通（0.2.0，用户指示 2026-11-21：所有模块完整上线，不留占位）**：Token 落 ~/.gt-workbench/mineru-token（0600，env 仅兜底）；本机抽取 txt/md/csv；云解析真实实现（本机 env Token 被远端 401 拒绝，云端成功路径待有效 Token 实测） | Token 有效后云链即可用 |
| 4 | 病程覆盖 | 确诊后终身随访 | 如含儿童患者需扩照护者视角 |
| 5 | TODAY 冻结 | 2026-11-20（原型） | 宿主态由 bootstrap 覆盖当前日期 |
| 6 | 试验快照年份 | 2026（采集日 2026-11-21） | 每年重采集 |
| 7 | 聚集试验等医学阈值 | 全部【待核】占位 | 临床审核补位后定稿 |

## 六、来源

- 医学口径：docs/MEDICAL-CONSTRAINTS-DRAFT.md（S01–S13 台账，官方指南原件已取得）。
- 家族基线：FULL-CYCLE-KICKOFF v2.0 / 35 号四段 / 32 号折叠卡 / 36 号疾病概要 / 40 号面板。

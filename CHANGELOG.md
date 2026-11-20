# Changelog · 小板宝（血小板无力症工作台）

## 0.2.0（2026-11-21 · MinerU 全链接通 + P2 清理）

- **MinerU（18 号 v2）六部件全链**：①导入登记（类型/大小校验）②本机抽取（txt/md/csv，GT 指标词表，竖线表按位置对齐）③云解析（申请→上传→轮询→解包 full.md，真实 REST 实现）④候选落库（import_candidates in_use=0，核对采用才进事实层）⑤核对入库（重复=同指标同日同值进 conflicts 不重复写）⑥密钥（Token 只落 ~/.gt-workbench/mineru-token 0600；env 仅兜底；回显只出后 4 位+来源+路径）。
- UI：报告归档新增「导入解析」子页（四步指南+知情条款+候选核对表）；设置 MinerU tab 真流（状态回显+Token 保存），占位 toast 清零。
- 修复：trial-detail 误用变量、数据点详情指向、医院更正=新增版本落库（/api/hospitals）、一图选指标文案、h1 下限 22px。
- 防漏：check-placeholder-free 新增 UI 功能桩文案扫描（表单为占位/未接入 MinerU/模块没有开发），self-test 双夹具验红。
- 实测：check exit=0（49✓）· test 40/40（+mineru 4 组）· M2 探针 57/57 · primer 10/10 · page-view 13/13 · audit 44/44（版本段补记后）· 本机抽取 E2E 3 候选→入库→事实层+1（dev-server 冒烟）· 云链 401 分类 UNAUTHORIZED（本机 env Token 被远端拒绝，云端成功路径未实测——Token 有效性属账号问题）。

## 0.1.0（2026-11-21 · 开发版 · M0–M6）

首个开发版。家族基线结构移植（gpp 底本 + AHA 出血病语义），GT 语义全量改写：

- **出血日志**：bleed_events 第一实体；出血—止血区间带、诱因登记八值枚举（牙科操作/外伤/月经/药物/感染发热/用力活动/未知/其他）；派生值（未出血第 N 天/距上次出血/近 90 天出血次数）读时算不落库。
- **化验与一图秀**：GT 指标四组（血常规数量线/凝血筛查/血小板聚集功能/缺铁随访）；可比组=method+org，跨组不合并不连线；指标卡固定高度 3D 翻面。
- **治疗**：血小板输注按次登记（输注反应单列字段）+ 氨甲环酸/rFVIIa 用药记录；折叠卡 32 号。
- **疾病概要**：36 号四段整页面板，双入口；来源台账 S01–S13（官方指南 PDF 原件已取得）。
- **临床研究**：35 号四段链路（建档→检索→匹配→收藏）；真实快照 35 条/相关 15（2026-11-21，chictr_online FAILED 如实记）；trialMatch total=全表计数 + honestyNote。
- **患者写入闭环**：新建我的档案（is_demo=0 落库）+ 八类记录写入 API + 私密三出口读模型级过滤。
- **宿主接线**：config.root=dshHomePath('gt')；原生 AI 对话面板契约九条合规（check-agent-pane-contract PASS，self-test 8 反例验红）。
- 门禁：npm run check exit=0（49 ✓）；test 36/36；三探针（56/56 · 10/10 · 13/13）全绿且 self-test 验红；audit 44/44。
- 已知限制：V3 真机走查待人工；医学阈值全部【待核】（0 临床审核）。

## 0.1.0 — 2026-11-20

- 由社区脚手架 dsh-wb-cli@1.10.0-rc.63 (1f14eb9) 初始化，仅有注册骨架与健康接口，无业务功能。

## 未发布

- 见 git log（35 号 trialMatch 口径修复、dev-server 位置参数兜底、dev 探针兼容 report 入口）。

# 里程碑证据账 · GT 工作台（逐里程碑登记，DAY-REPORT 结论回指此处）

| 里程碑 | 交付物 | 验证命令与关键输出（原文数字） | 未验证项 |
| --- | --- | --- | --- |
| M0 | init 253 文件 + cordis.patch.yml config.root + dsh 块 | `npm run check` 基线（资料目录闸门红→M5 修复后绿） | — |
| M1 | docs/MEDICAL-CONSTRAINTS-DRAFT.md（173 行十主题）/ SOURCES-LEDGER S01–S13（官方指南 PDF 原件已取得 S05）/ DIFF-MATRIX | 字面重名 0/10=0%；主题同构 3/10=30% ≤70% | 临床审核 0 |
| M2 | prototypes/v0.2 八件套 + 截图 10 张 | probe-glanzmann-thrombasthenia-m2：**56/56 exit=0**；probe-disease-primer --url 本仓：**10/10 exit=0**；probe-page-view：**13/13 exit=0**；self-test：primer exit=1（3 FAIL 注入全被抓）/ page-view 自测通过（A1/A9/A10 三缺陷全点到）；禁词 0 | 390px 实机 CDP 复测（探针内已含） |
| M3 | schema/0001+0002 + freeze-contract | check-schema-words pass:true（sha256 7844e4ab…/b166bdfa…与账本一致） | — |
| M4 | research/gt 四件套 | manifest=35=jsonl=sqlite（check-trial-snapshot PASS）；相关 15；通道终态 6 条（chictr_online FAILED 如实记） | — |
| M5 | dsh/lib/src/public + 版本 0.1.0 | npm run check **exit=0**（49 ✓）；npm test **36/36**；dsh-wb-cli audit **44/44** | — |
| M6 | release/*.tgz + profile 装机 | sha256 ead0e674…；pnpm add 成功 dependencies+1；bundles 83→84；check-profile 61 项本仓全过 | Desktop 重启后列表可见（V3 待人工）；真机三点击待人工 |
| M7/M8 | docs/release-draft/ 两份草稿 | 冻结未执行 | — |
| M9 | starter rc.64 回流（fd210a4）| starter check-starter pass:true（248 files）；starter npm test 67/67；starter probe self-test 会报红 | starter push 未授权（本地 commit） |

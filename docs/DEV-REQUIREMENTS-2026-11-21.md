# 硬约束快照 · 2026-11-21（audit 对 docs/DEV-REQUIREMENTS-<日期>.md 的要求）

| # | 硬约束 | 验证方式 |
| --- | --- | --- |
| 1 | 资料目录真入口 + 四位置双端硬拒 + config.root 落点 | node scripts/check-data-dir.mjs . （self-test badFails 4） |
| 2 | 临床试验四段链路 + 快照对账 | check-trial-chain / check-trial-snapshot（35/35） |
| 3 | 新建患者落库 is_demo=0 | check-patient-create + test/record-write |
| 4 | 私密三出口读模型级过滤 | test/readmodels 三出口断言 + probe Q35 |
| 5 | 判读列 0 + 派生值不落库 | check-schema-words + freeze-contract |
| 6 | 版本十处同源 0.1.0 | check-version-literal + test |
| 7 | 禁词 0（疗效/分期/线序/预后） | check-wording 0 命中 |

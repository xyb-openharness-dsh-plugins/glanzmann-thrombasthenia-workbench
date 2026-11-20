# freeze-contract · 迁移冻结账本

## 规则

- `0001_initial.sql` 冻结于 2026-11-21（M3 阶段建账；从家族仓按 GT 语义移植——bleed_events/指标四组——后首次冻结，待晨审追认）。
- 结构变更只能新增 `000N_*.sql`；修改已冻结文件会被 check 拦下。
- 判读列 0：全库无 diagnosis / risk_level / activity_score / stage / 线序 / 疗效 / 复发评分列（scripts/check-schema-words.mjs 断言）。
- 派生值（未出血第 N 天、距上次出血、近 90 天出血次数）读时计算，不落库。

## sha256

| 文件 | sha256 | 冻结时点 |
| --- | --- | --- |
| schema/0001_initial.sql | `7844e4ab4ae464e06a2dfe55c18bdfe0aab84aa60a55ad2808ec591d0ac82c4c` | 2026-11-21 M3（GT 首次冻结） |
| schema/0002_app_setting.sql | `b166bdfaac6882a47e38202195e96bf5144e5eeae3d3c169e468ece140ed9db8` | 2026-11-21 M3（GT 首次冻结） |

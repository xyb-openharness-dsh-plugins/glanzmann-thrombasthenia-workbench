# 临床数据台账 · GT 工作台（M4 定稿）

## 快照事实（2026-11-21 采集）

- 快照条数：**35**（合并前 35；bySource ctv=4, ictrp=31）；**相关 15**（标题匹配 /glanzmann|血小板无力|thrombasthenia|platelet function|血小板功能/i）
- 通道终态：chinadrugtrials NO_RESULTS · xyb_chinadrugtrials_archive NO_RESULTS · **chictr_online FAILED（不算「查过」、不计覆盖率）** · chictr_pancreatic_archive NEEDS_SETUP · ctv SUCCESS · ictrp SUCCESS
- 采集入口：unified-trial-mcp（MCP stdio 唯一入口）；查询词：血小板无力症 / Glanzmann thrombasthenia / thrombasthenia / inherited platelet disorder
- 四件套：research/gt/{manifest.json, trials-2026.jsonl, gt_trials_2026.sqlite, README.md}；对账 manifest.recordCount = jsonl 行数 = sqlite trials 行数 = 35（check-trial-snapshot PASS）

## 三处同口径的界面写法

1. 临床页卡头：「已载 N 条（本地样例池）/ 快照 35 条 · 相关 15 条；相关少不代表没有研究——检索词命中才进池、通道召回有限」+ 快照日期。
2. 检索页：样例池 10 条标「样例占位」，真实快照由服务层透传（/trials）。
3. 设置·临床数据库 tab：逐通道终态 + FAILED 如实显示 + 同一句「相关少 ≠ 没有研究」。

## 口径红线

- 登记 ≠ 有效 ≠ 安全 ≠ 可入组；状态一律「登记状态，未核实」。
- FAILED/TIMEOUT 不算查过；「本台未接入临床试验」的裁剪声明**不适用**（快照真实存在且已采集）。
- 演示数据的 trials 只放明示虚构 2 条（fictional:true、无可用登记号）；真实快照另走 realSample，两者不混。

# research/gt · 血小板无力症（GT）临床试验快照（M4）

- 采集时间：2026-11-21（snapshotDate 见 manifest.json）
- 唯一入口：unified-trial-mcp（MCP stdio；脚本 scripts/fetch-gt-trials-2026.mjs）
- 查询词：血小板无力症 / Glanzmann thrombasthenia / thrombasthenia / inherited platelet disorder
- 快照：35 条（合并前 35；bySource ctv=4, ictrp=31）；**相关 15 条**（标题匹配 GT 关键词）
- 通道终态：chinadrugtrials NO_RESULTS · xyb_chinadrugtrials_archive NO_RESULTS · chictr_online **FAILED**（不算「查过」）· chictr_pancreatic_archive NEEDS_SETUP · ctv SUCCESS · ictrp SUCCESS
- 四件套：manifest.json · trials-2026.jsonl · gt_trials_2026.sqlite · 本 README
- 对账：node scripts/check-trial-snapshot.mjs .（manifest.recordCount = jsonl 行数 = sqlite trials 行数）
- 口径：登记 ≠ 有效 ≠ 安全 ≠ 可入组；状态一律「登记状态，未核实」；相关 0/少 ≠ 没有研究（检索词命中才进池）

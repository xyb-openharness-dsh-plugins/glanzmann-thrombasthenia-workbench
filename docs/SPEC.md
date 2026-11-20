# 项目规格 · GT 工作台（血小板无力症）v0.1

状态：夜间无人值守草案（0 访谈 · 0 临床审核）；确认人/日期：待晨审追认。

## 服务主体与价值

已确诊 GT 的成人患者本人（+照护者代记）：把散落的化验单（数量正常但聚集功能缺陷）、一次次出血与输注、医生原话，整理成一条可回看的出血时间轴，门诊前知道该问什么。全程不出现任何"你这属于什么分型/该不该换药"式判断。

## 页面与数据

- 一级 9 页 / 二级 21 叶子（路由清单见 docs/INTERACTION-DESIGN.md）。
- 数据模型：subjects（is_demo 标记）+ bleed_events（第一实体）+ lab_results（metric_defs 四组：cbc/coag/function/iron）+ treatment_events + meds + visit_questions + hospitals + reports + documents + mind_notes + profile_facts；判读列 0；派生值读时算（docs/SCHEMA.md）。
- 演示数据两套（demo-data.js 唯一源）：A 刚确诊记录少 / B 长期随访出血多次 30 条化验 8 条治疗。

## 关键口径

- 出血—止血表达（非周期）；未出血第 N 天/距上次出血/近 90 天次数读时算。
- 可比组 = method + org，跨组不合并不连线不做差。
- 私密三出口共用过滤；更正=新增版本。
- 试验线四段（35 号）：快照 35/相关 15/通道终态逐条展示/FAILED 不算查过。

## 验收

五件门禁 + 三探针 + audit + V2/V3（docs/DEV-REQUIREMENTS.md §三）；测试用例 2 条（docs/TEST-CASES.md，M9 收口）。

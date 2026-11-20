# D2 独立体检 + D3 验收自修 · 处理记录（2026-11-21）

## D2 体检（docs/INSPECTOR-2026-11-21.md，审查人不改代码）

四态：**43 通过 / 12 失败 / 0 跳过 / 2 待人工**（57 项）。H 组回归：check exit=0 · test 36/36 · M2 56/56 · primer 10/10 · page-view 13/13。

## D3 修复映射（全部修复后全量复跑）

| 体检发现 | 级别 | 处理 | 复验 |
| --- | --- | --- | --- |
| BOOT 块 window.GPP_APP / GPP_API_BASE（装机态渲染与写入断） | P0 | migrate-public.mjs :65/:74 改 GT_APP/GT_API_BASE + 重移植 | grep public/app.js GPP=0；GT_API_BASE :1659 ✓ |
| 页面发 gpp:agent-draft、client 只认 gt: | P0 | prototypes app.js :1103 改 gt:agent-draft/open | probe Q17 PASS（type 为 gt:agent-draft） |
| open-store 无条件示意弹窗 | P0 | openStoreDialog 真流：API 可用→GET/POST /api/root（服务端 verdict 硬拒）+回显；纯静态→说明无落点；file:// 降级→示意文案仅此一处 | M2 复跑；G 组复扫 |
| 匹配卡详情 el→btn TypeError | P1 | :1319 改 btn.getAttribute | openTrialDetail 可达 |
| 设置临床 tab 通道终态为 GPP 陈旧数据 | P1 | setWorkspace 重写为 research/gt 35/相关 15/六通道终态（chictr_online FAILED 如实） | CFG/CLIN 探针 PASS |
| 工作区示意值「DSH 资料目录 / gpp」 | P1 | 改为 GET /api/root 真实回显或「未挂载（降级态）」 | grep gpp=0 |
| 词表缺 GPP 条目 | P2 | check-derivative-leftovers 加 GPP/gpp-workbench/脓疱银屑/小包宝 4 条 | 强词表抓出并清零全部残留（74 文件 29 条 ✓） |
| title 常量失配（noindex 从未注入） | P2 | TITLE_OLD/NEW 改 GT 真实标题 | public title GT + noindex=1 |
| localStorage gpp-trial-saved- | P2 | 改 gt-trial-saved-（原型+探针同步） | grep=0 |
| demo-data「口服后缓解」 | P2 | 「口服后止血」 | grep=0 |
| snapshotMeta 日期与 manifest 差一天 | P2 | 2026-11-21 对齐 | probe sampleDate PASS |
| CFG1 只看首 tab | 探针缺口 | 探针先点 MinerU tab 再断言（更强） | CFG1 PASS |
| probe 头注释/签名 gpp 残留 | P2 | 改 GT | grep=0 |

D2 其余 P2（一图秀上限、归一化标注、详情层按钮、医院表单两态、emoji 图标、MinerU 指南等）记入 DEV-REQUIREMENTS 待办，非交付阻塞；2 项待人工（品牌色归属、设置 tab 命名口径）留晨审拍板。

## D3 后全量复跑（D1 重跑）

npm run check **exit=0（49 ✓）** · npm test **36/36** · M2 **56/56** · primer **10/10** · page-view **13/13** · audit **44/44** · ui-parity ✓ · 残留扫描 0。

## 改包必升版

0.1.0 → **0.1.1**（VERSION/package.json/APP_INFO/ver-chip/页脚/lib 十处同源）；重打包 sha256 `a42af7c6cb98966441791069a54b30e56dd5dd0fe745e1b54c552a0a55c1cdec`；重装 profile（dependencies 更新）；check-profile GT 行 ✓ 0.1.1。

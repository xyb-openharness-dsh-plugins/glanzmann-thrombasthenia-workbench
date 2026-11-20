# BACKLOG 回填 PR 步骤草稿（31 号口径，冻结待授权）

1. cd ~/Downloads/xyb-openharness-dsh-plugins.github（若本地无 .github 克隆则先 clone）
2. git pull --ff-only origin main（BACKLOG 改前先 pull 最新 main）
3. 编辑 BACKLOG.md：R2 表 #37 行「血小板无力症」状态列 ⬜ → 🔵 版本（2026-11-21 · issue #90 认领 + v0.1.0 开发版装机）
4. 只改状态列，不动其他行
5. commit + push 分支 backlog/gt-status → PR 到 .github main
6. PR 描述引用 issue #90 与本仓 commit
- **未执行**：等维护者授权（M8 冻结）。

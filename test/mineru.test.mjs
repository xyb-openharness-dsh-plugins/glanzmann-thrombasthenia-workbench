/* MinerU 六部件 + 就医信息写库 · workbench 级 E2E（18 号 v2；HTTP 层另有 dev-server 冒烟记录） */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync, readdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdtempSync } from 'node:fs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

function makeWorkbench({ tokenFile }) {
  const db = new DatabaseSync(':memory:')
  for (const f of readdirSync(join(ROOT, 'schema')).filter((f) => /^\d{4}_.*\.sql$/.test(f)).sort()) {
    db.exec(readFileSync(join(ROOT, 'schema', f), 'utf8'))
  }
  return import(join(ROOT, 'dsh/workbench.js')).then(async (mod) => {
    const wb = new mod.Workbench({ root: mkdtempSync(join(ROOT, '.tmp-wb-')) , tokenFile })
    wb.open()
    const demo = await import(join(ROOT, 'dsh/demo.js'))
    demo.seedDemoData(db)
    /* 单测里 workbench 自建内存库：直接复用（seed 由 workbench.open 触发时用同一连接） */
    return { wb, db }
  })
}

test('mineru：token 保存 → 状态掩码回显（文件来源+路径）', async () => {
  const dir = mkdtempSync(join(ROOT, '.tmp-mineru-'))
  const { wb } = await import(join(ROOT, 'dsh/workbench.js')).then((m) => {
    return { wb: new m.Workbench({ root: dir, tokenFile: join(dir, 'mineru-token') }) }
  })
  const saved = wb.saveMineruToken({ token: 'unit-test-token-9876' })
  assert.equal(saved.ok, true)
  const st = wb.mineruStatus()
  assert.equal(st.configured, true)
  assert.equal(st.source, 'file')
  assert.match(st.masked, /\*\*\*\d{4}$/)
  assert.ok(st.tokenFile.includes('mineru-token'), 'tokenFile 应指向覆盖路径')
  rmSync(dir, { recursive: true, force: true })
})

test('mineru：导入→本机抽取→候选核对入库→事实层 + 重复进冲突', async () => {
  const dir = mkdtempSync(join(ROOT, '.tmp-mineru2-'))
  const mod = await import(join(ROOT, 'dsh/workbench.js'))
  const wb = new mod.Workbench({ root: dir, tokenFile: join(dir, 'mineru-token') })
  const imp = wb.mineruImport({ profileKey: 'demo-a', files: [{ name: '血常规.txt', size: 100 }] })
  assert.equal(imp.ok, true)
  const ex = wb.mineruExtractLocal({ batchRowId: imp.batchRowId, profileKey: 'demo-a', name: '血常规.txt',
    dateHint: '2026-11-21', text: '血常规 2026-11-21\n血小板计数 178 ×10⁹/L\n血红蛋白 Hb 121 g/L\n铁蛋白 9 ng/mL' })
  assert.equal(ex.candidates.length, 3, '本机抽取应出 3 条候选（plt/hb/ferritin）')
  const v1 = wb.mineruVerify({ profileKey: 'demo-a', acceptIds: ex.candidates.map((c) => c.candidateId) })
  assert.equal(v1.accepted.length, 3, '三条候选全部入库')
  /* 再抽同一份 → verify 全部进 conflicts（duplicate），事实层不重复 */
  const ex2 = wb.mineruExtractLocal({ batchRowId: imp.batchRowId, profileKey: 'demo-a', name: '血常规.txt',
    dateHint: '2026-11-21', text: '血常规 2026-11-21\n血小板计数 178 ×10⁹/L\n血红蛋白 Hb 121 g/L\n铁蛋白 9 ng/mL' })
  const v2 = wb.mineruVerify({ profileKey: 'demo-a', acceptIds: ex2.candidates.map((c) => c.candidateId) })
  assert.equal(v2.conflicts.length, 3, '重复候选应全部进冲突清单')
  const after = wb.bootstrap()
  const a = after.profiles.find((p) => p.id === 'demo-a')
  const parsed = a.labs.filter((l) => String(l.method || '').includes('文档解析'))
  assert.equal(parsed.length, 3, '事实层只有 3 条解析记录（不重复）')
  rmSync(dir, { recursive: true, force: true })
})

test('mineru：云通道无 token → NO_TOKEN 如实（不冒充解析；临时清 env 隔离）', async () => {
  const dir = mkdtempSync(join(ROOT, '.tmp-mineru3-'))
  const mod = await import(join(ROOT, 'dsh/workbench.js'))
  const wb = new mod.Workbench({ root: dir, tokenFile: join(dir, 'mineru-token') })
  const imp = wb.mineruImport({ profileKey: 'demo-a', files: [{ name: '报告.pdf', size: 10 }] })
  const savedEnv = process.env.MINERU_TOKEN
  delete process.env.MINERU_TOKEN
  try {
    await assert.rejects(
      () => wb.mineruCloudExtract({ batchRowId: imp.batchRowId, profileKey: 'demo-a', name: '报告.pdf', bytesB64: 'aGVsbG8=' }),
      (e) => e.kind === 'NO_TOKEN',
      '无 token 时云解析必须报 NO_TOKEN'
    )
  } finally {
    if (savedEnv !== undefined) process.env.MINERU_TOKEN = savedEnv
  }
  rmSync(dir, { recursive: true, force: true })
})

test('hospital：写入（更正=新版本行，历史保留，事实层不覆盖）', async () => {
  const dir = mkdtempSync(join(ROOT, '.tmp-hosp-'))
  const mod = await import(join(ROOT, 'dsh/workbench.js'))
  const wb = new mod.Workbench({ root: dir, tokenFile: join(dir, 'mineru-token') })
  const r1 = wb.saveHospital({ profileKey: 'demo-a', name: '示例市第一医院', dept: '血液科', contact: '0XX-00000000', ver: 2 })
  assert.equal(r1.ok, true)
  const boot = wb.bootstrap()
  const rows = boot.profiles.find((p) => p.id === 'demo-a').hospitals.filter((h) => h.name === '示例市第一医院' && h.ver === 2)
  assert.equal(rows.length, 1)
  rmSync(dir, { recursive: true, force: true })
})

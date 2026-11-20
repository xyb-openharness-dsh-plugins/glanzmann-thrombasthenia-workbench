/* 演示数据（唯一源）· 两组合成档案
 * A：刚确诊、记录少、多处未知；B：长期随访、出血发作多次、指标与用药都多。
 * 全部为合成示例，不冒充真实病历；页面不写死数字，一切从这里读。
 * 指标目录（唯一源）：血小板计数/血红蛋白/白细胞归 cbc，APTT/PT 归 coag，
 * 聚集率归 function（可比组 = method + org，不做跨组合并），铁蛋白归 iron。
 * 本文件只放数据，不放逻辑；TODAY 冻结为 2026-11-20（宿主形态由 bootstrap 覆盖为当前日期）。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-20',
  /* 指标元数据（唯一源）：app.js 与服务端 metric_defs 都从这里读 */
  metricDefs: [
    { key: '血小板计数', db: 'plt', title: '血小板计数（PLT）', category: 'cbc', unit: '×10⁹/L', color: '#2e7d5b', ord: 0 },
    { key: '血红蛋白', db: 'hb', title: '血红蛋白（Hb）', category: 'cbc', unit: 'g/L', color: '#b03a2e', ord: 1 },
    { key: '白细胞', db: 'wbc', title: '白细胞（WBC）', category: 'cbc', unit: '×10⁹/L', color: '#6b5b95', ord: 2 },
    { key: 'APTT', db: 'aptt', title: '活化部分凝血活酶时间（APTT）', category: 'coag', unit: '秒', color: '#8a5a44', ord: 3 },
    { key: 'PT', db: 'pt', title: '凝血酶原时间（PT）', category: 'coag', unit: '秒', color: '#2f6f8f', ord: 4 },
    { key: '最大聚集率(ADP)', db: 'agg_adp', title: 'ADP 诱导最大聚集率', category: 'function', unit: '%', color: '#b98a1f', ord: 5 },
    { key: '最大聚集率(胶原)', db: 'agg_coll', title: '胶原诱导最大聚集率', category: 'function', unit: '%', color: '#7a9e4f', ord: 6 },
    { key: '铁蛋白', db: 'ferritin', title: '铁蛋白（SF）', category: 'iron', unit: 'ng/mL', color: '#9c5b8f', ord: 7 }
  ],
  metricGroups: [
    { key: 'cbc', title: '血常规（数量线）', items: ['血小板计数', '血红蛋白', '白细胞'] },
    { key: 'coag', title: '凝血筛查（本病患者通常正常）', items: ['APTT', 'PT'] },
    { key: 'function', title: '血小板功能（聚集试验）', items: ['最大聚集率(ADP)', '最大聚集率(胶原)'] },
    { key: 'iron', title: '缺铁随访（慢性失血）', items: ['铁蛋白'] }
  ],
  /* 临床样例池元信息（35 号原型态）：本地样例池，正式快照 M4 接入；登记状态一律未核实 */
  snapshotMeta: { count: 10, date: '2026-11-20', kind: '本地样例池（正式快照已采集：35 条 / 相关 15，见 research/gt）', snapshot: 35, relevant: 15 },
  /* 临床登记浏览的样例池：真实结构、非全库、不含可用登记号（35 号 E2 口径；正式快照 M4 接入） */
  trialsDemo: [
    { recordId: 'sample-01', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: 'rFVIIa 治疗血小板无力症出血发作的多中心研究（样例）', studyType: '介入性', phase: 'III期', region: '多国', pathology: '需血小板功能检查记录', status: '招募中', sortDate: '2024-06-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-02', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: 'rFVIIa 预防性给药在血小板无力症的研究（样例）', studyType: '介入性', phase: 'III期', region: '多国', pathology: '需血小板功能检查记录', status: '已完成', sortDate: '2023-05-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-03', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '血小板输注无效与配型策略的研究（样例）', studyType: '介入性', phase: 'II期', region: '多国', pathology: '需输注史记录', status: '招募中', sortDate: '2024-11-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-04', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '血小板无力症出血评分与生活质量队列（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需确诊记录', status: '活跃，不招募', sortDate: '2025-03-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-05', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '血小板无力症国际登记研究（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需确诊记录', status: '招募中', sortDate: '2025-08-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-06', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '抗纤溶药物在血小板无力症黏膜出血中的应用观察（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需用药史记录', status: '招募中', sortDate: '2025-01-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-07', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '基因型与出血表型关联研究（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需基因检测记录', status: '招募中', sortDate: '2025-10-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-08', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '造血干细胞移植治疗重症血小板无力症的观察（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需输血依赖记录', status: '活跃，不招募', sortDate: '2024-02-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-09', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '血小板无力症月经过多管理路径研究（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需月经量记录', status: '招募中', sortDate: '2025-05-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-10', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 回填）' }], title: '长效抗纤溶制剂在血小板无力症的研究（样例）', studyType: '介入性', phase: 'II期', region: '美国', pathology: '需出血史记录', status: '已完成', sortDate: '2023-11-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' }
  ],
  /* 诱发/加重因素登记枚举（唯一源，docs/MEDICAL-CONSTRAINTS-DRAFT.md 主题 3/9；登记不归因） */
  triggerDefs: [
    { key: 'dental', label: '牙科操作' },
    { key: 'trauma', label: '外伤' },
    { key: 'menses', label: '月经' },
    { key: 'medication', label: '药物（NSAIDs 等）' },
    { key: 'infection', label: '感染/发热' },
    { key: 'exertion', label: '用力活动' },
    { key: 'unknown', label: '未知' },
    { key: 'other', label: '其他' }
  ],
  /* 诱发/加重因素登记记录：按档案分组的登记事实（只记当时经过，不做「你因为 X 出血」类因果提示） */
  triggerLog: {
    'demo-a': [
      { id: 'a-tg1', bleedId: 'a-b1', on: '2026-11-02', triggers: ['dental'], note: '拔牙后创面渗血不止（自述记录，未经医生确认归因）' }
    ],
    'demo-b': [
      { id: 'b-tg1', bleedId: 'b-b02', on: '2024-11-05', triggers: ['menses'], note: '月经量明显增多伴头晕（自述记录）' },
      { id: 'b-tg2', bleedId: 'b-b04', on: '2025-08-14', triggers: ['dental'], note: '拔智齿后出血不止（自述记录，处置细节见病历原件）' },
      { id: 'b-tg3', bleedId: 'b-b06', on: '2026-06-18', triggers: ['unknown'], note: '没有找到明显诱因，先记「未知」' },
      { id: 'b-tg4', bleedId: null, on: '2026-11-12', triggers: ['medication'], note: '最近自行服过布洛芬（自述登记备查，不与任何出血绑定）' }
    ]
  },
  profiles: [
    {
      id: 'demo-a',
      name: '示例档案 A',
      tag: '刚确诊 · 记录少',
      isDemo: true,
      profile: {
        起病经过: '2026-11-02 拔牙后创面渗血不止，转诊血液科确诊（医生原话照录）',
        确诊登记: '2026-11-07 聚集功能检测报告已登记（数值见报告页，判读归医生；本台不写分型）',
        就诊医院: '示例市第一医院 口腔科→血液科',
        医生行动计划原话: '出血不止、或再次拔牙/洗牙前，当天联系我（李医生）。'
      },
      bleeds: [
        { id: 'a-b1', start: '2026-11-02', end: '2026-11-07', note: '拔牙创面渗血不止，口腔科局部处置后止血（原文照录）', private: false }
      ],
      labs: [
        { id: 'a-l1', metric: '血小板计数', date: '2026-11-03', value: 178, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市第一医院', private: false },
        { id: 'a-l2', metric: '血红蛋白', date: '2026-11-03', value: 121, unit: 'g/L', method: '血常规 仪器法', org: '示例市第一医院', private: false },
        { id: 'a-l3', metric: '白细胞', date: '2026-11-03', value: 6.1, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市第一医院', private: false },
        { id: 'a-l4', metric: 'APTT', date: '2026-11-03', value: 34, unit: '秒', method: '凝血仪', org: '示例市第一医院', private: false },
        { id: 'a-l5', metric: 'PT', date: '2026-11-03', value: 12.5, unit: '秒', method: '凝血仪', org: '示例市第一医院', private: false },
        { id: 'a-l6', metric: '血小板计数', date: '2026-11-09', value: 186, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市第一医院', private: false },
        { id: 'a-l7', metric: '血红蛋白', date: '2026-11-09', value: 116, unit: 'g/L', method: '血常规 仪器法', org: '示例市第一医院', private: false }
      ],
      treatments: [
        { id: 'a-t1', date: '2026-11-02', kind: '局部处置', name: '拔牙创面明胶海绵填塞＋缝合（口腔科处置，合成示例）', note: '仅登记经过；不做处置效果判定', private: false },
        { id: 'a-t2', date: '2026-11-03', kind: '用药', name: '氨甲环酸口服起始（医生处方，合成示例）', note: '剂量见处方原件，本台照录不换算', private: false },
        { id: 'a-t3', date: '2026-11-09', kind: '复诊', name: '复诊（原文照录：出血已止，两周后复查血常规与聚集功能）', note: '', private: false }
      ],
      meds: [
        { id: 'a-m1', name: '氨甲环酸', schedule: '遵处方（具体见处方）', since: '2026-11-03', note: '合成示例：按需使用，何时用听医生的' }
      ],
      questions: [
        { id: 'a-q1', q: '聚集功能复查什么时候做？结果怎么理解？', addedOn: '2026-11-16', answered: false, private: false },
        { id: 'a-q2', q: '以后拔牙、洗牙前要提前做什么准备？', addedOn: '2026-11-16', answered: false, private: false }
      ],
      hospitals: [
        { id: 'a-h1', name: '示例市第一医院', dept: '口腔科→血液科', contact: '电话见挂号单（未录入）', ver: 1 }
      ],
      reports: [
        { id: 'a-r1', title: '口腔科门诊病历（2026-11-02）', date: '2026-11-02', kind: '病历', source: '原件已登记', finding: '拔牙创面渗血不止（医生报告原文）', private: false },
        { id: 'a-r2', title: '血常规＋凝血化验单（2026-11-03）', date: '2026-11-03', kind: '化验', source: '未取得原件', finding: '', private: false },
        { id: 'a-r3', title: '血小板聚集功能检测报告（2026-11-07）', date: '2026-11-07', kind: '其他', source: '原件已登记', finding: 'ADP 诱导最大聚集率显著减低（报告原文照录；判读归医生）', private: false }
      ],
      docs: [
        { id: 'a-d1', name: '2026-11-02 口腔科门诊病历', date: '2026-11-02', type: '病历', state: '已登记' },
        { id: 'a-d2', name: '（日期未知示例）外院血常规单', date: null, type: '化验', state: '待核对' }
      ],
      mind: {
        feel: [
          { d: '2026-11-09', text: '第一次遇到血止不住，很慌；知道原因之后反而踏实了些。', author: '本人', private: false },
          { d: '2026-11-10', text: '（私密记录示例）还不敢跟同学说这个病。', author: '本人', private: true }
        ],
        family: [
          { d: '2026-11-10', text: '家长陪诊，记下了医生交代的注意事项。', author: '家属', private: false }
        ]
      }
    },
    {
      id: 'demo-b',
      name: '示例档案 B',
      tag: '长期随访 · 出血多次 · 记录多',
      isDemo: true,
      profile: {
        起病经过: '自幼易瘀青、鼻出血，2006 年确诊（合成示例；更早经过未记，标注「未知」）',
        确诊登记: '确诊年份与分型记录于病历原件；本台不判定分型',
        就诊医院: '示例市中心医院血液科；2025 起跨院随诊',
        医生行动计划原话: '若出血不止超过 30 分钟、或出现黑便/头晕乏力，当天联系我或到急诊。（陈医生 2026-10-28 门诊原话照录）'
      },
      bleeds: [
        { id: 'b-b01', start: '2024-05-10', end: '2024-05-13', note: '鼻出血，局部压迫＋填塞后止血（时间按病历整理）', private: false },
        { id: 'b-b02', start: '2024-11-05', end: '2024-11-12', note: '月经期出血明显增多伴头晕，输注血小板后好转', private: false },
        { id: 'b-b03', start: '2025-03-02', end: '2025-03-06', note: '牙龈渗血，氨甲环酸口服后缓解', private: false },
        { id: 'b-b04', start: '2025-08-14', end: '2025-08-22', note: '拔智齿后出血不止，住院：输注血小板＋止血药后止血（原文照录）', private: false },
        { id: 'b-b05', start: '2026-02-08', end: '2026-02-11', note: '鼻出血反复', private: false },
        { id: 'b-b06', start: '2026-06-18', end: '2026-06-20', note: '牙龈出血，含漱止血后好转', private: false },
        { id: 'b-b07', start: '2026-10-26', end: '2026-10-30', note: '（私密示例）牙龈渗血伴左膝胀痛，未就医，仅自己记', private: true }
      ],
      labs: [
        { id: 'b-l01', metric: '血小板计数', date: '2024-05-11', value: 165, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l02', metric: '血红蛋白', date: '2024-05-11', value: 118, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l03', metric: 'APTT', date: '2024-05-11', value: 36, unit: '秒', method: '凝血仪', org: '示例市中心医院', private: false },
        { id: 'b-l04', metric: 'PT', date: '2024-05-11', value: 11.8, unit: '秒', method: '凝血仪', org: '示例市中心医院', private: false },
        { id: 'b-l05', metric: '血红蛋白', date: '2024-11-06', value: 87, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l06', metric: '血小板计数', date: '2024-11-06', value: 172, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l07', metric: '白细胞', date: '2024-11-06', value: 6.9, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l08', metric: '血红蛋白', date: '2024-12-02', value: 104, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l09', metric: '铁蛋白', date: '2024-12-02', value: 9, unit: 'ng/mL', method: '化学发光', org: '示例市中心医院', private: false },
        { id: 'b-l10', metric: '血红蛋白', date: '2025-03-03', value: 109, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l11', metric: '铁蛋白', date: '2025-03-03', value: 14, unit: 'ng/mL', method: '化学发光', org: '示例市中心医院', private: false },
        { id: 'b-l12', metric: '血红蛋白', date: '2025-08-15', value: 92, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l13', metric: '血小板计数', date: '2025-08-15', value: 158, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l14', metric: 'APTT', date: '2025-08-15', value: 33, unit: '秒', method: '凝血仪', org: '示例市中心医院', private: false },
        { id: 'b-l15', metric: 'PT', date: '2025-08-15', value: 12.1, unit: '秒', method: '凝血仪', org: '示例市中心医院', private: false },
        { id: 'b-l16', metric: '血红蛋白', date: '2025-09-12', value: 118, unit: 'g/L', method: '血常规 仪器法', org: '示例大学附属医院', private: false },
        { id: 'b-l17', metric: '白细胞', date: '2025-09-12', value: 5.8, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例大学附属医院', private: false },
        { id: 'b-l18', metric: '铁蛋白', date: '2025-09-12', value: 22, unit: 'ng/mL', method: '化学发光', org: '示例大学附属医院', private: false },
        { id: 'b-l19', metric: '最大聚集率(ADP)', date: '2024-06-21', value: 6, unit: '%', method: '光学比浊法（LTA）', org: '示例市中心医院', private: false },
        { id: 'b-l20', metric: '最大聚集率(胶原)', date: '2024-06-21', value: 8, unit: '%', method: '光学比浊法（LTA）', org: '示例市中心医院', private: false },
        { id: 'b-l21', metric: '最大聚集率(ADP)', date: '2025-09-20', value: 15, unit: '%', method: '光学比浊法（LTA，外院试剂）', org: '示例大学附属医院', private: false },
        { id: 'b-l22', metric: '最大聚集率(胶原)', date: '2025-09-20', value: 19, unit: '%', method: '光学比浊法（LTA，外院试剂）', org: '示例大学附属医院', private: false },
        { id: 'b-l23', metric: '血红蛋白', date: '2026-02-09', value: 126, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l24', metric: '血小板计数', date: '2026-02-09', value: 181, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l25', metric: '铁蛋白', date: '2026-02-09', value: 26, unit: 'ng/mL', method: '化学发光', org: '示例市中心医院', private: false },
        { id: 'b-l26', metric: '血小板计数', date: '2026-10-27', value: 176, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l27', metric: '血红蛋白', date: '2026-10-27', value: 121, unit: 'g/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l28', metric: '白细胞', date: '2026-10-27', value: 6.3, unit: '×10⁹/L', method: '血常规 仪器法', org: '示例市中心医院', private: false },
        { id: 'b-l29', metric: '铁蛋白', date: '2026-10-27', value: 24, unit: 'ng/mL', method: '化学发光', org: '示例市中心医院', private: false },
        { id: 'b-l30', metric: '血红蛋白', date: '2025-11-20', value: 101, unit: 'g/L', method: '血常规 仪器法', org: '自录（门诊口头告知）', private: true }
      ],
      treatments: [
        { id: 'b-t1', date: '2024-05-10', kind: '局部处置', name: '鼻腔填塞（急诊处置，合成示例）', note: '仅登记经过；不做处置效果判定', private: false },
        { id: 'b-t2', date: '2024-11-06', kind: '输注', name: '血小板输注 1 个治疗量（医嘱照录，合成示例）', note: '第 1 次输注', private: false },
        { id: 'b-t3', date: '2025-08-15', kind: '输注', name: '血小板输注（合成示例）', note: '第 2 次；输注时面部出现皮疹，护士按过敏处置（记录经过，不做判定）', private: false },
        { id: 'b-t4', date: '2025-08-16', kind: '输注', name: '血小板输注（HLA 配型单采血小板，合成示例）', note: '第 3 次；无反应记录', private: false },
        { id: 'b-t5', date: '2025-08-16', kind: '用药', name: 'rFVIIa（重组活化凝血因子Ⅶa）静脉推注（医生处方，合成示例）', note: '仅登记经过；不写应答判定；中国批准状态见设置·临床数据库说明', private: false },
        { id: 'b-t6', date: '2026-02-08', kind: '用药', name: '氨甲环酸口服（处方疗程 5 天，合成示例）', note: '', private: false },
        { id: 'b-t7', date: '2026-10-27', kind: '复诊', name: '复诊（原文照录：注意避免自行用布洛芬类止痛药；下次复查血常规＋铁蛋白）', note: '', private: false },
        { id: 'b-t8', date: '2026-10-28', kind: '用药', name: '氨甲环酸含漱（口腔科建议，合成示例）', note: '', private: false }
      ],
      meds: [
        { id: 'b-m1', name: '氨甲环酸', schedule: '按需/遵处方', since: '2024-05-10', note: '合成示例；剂量与疗程见处方原件' },
        { id: 'b-m2', name: '琥珀酸亚铁（铁剂）', schedule: '每日（具体见处方）', since: '2024-12-03', note: '合成示例；已按医嘱调整过剂量，见处方原件' }
      ],
      questions: [
        { id: 'b-q1', q: '「输注无效」是什么意思？以后是不是每次都要配型？', addedOn: '2026-10-20', answered: false, private: false, },
        { id: 'b-q2', q: '聚集功能复查多久做一次？两家医院的结果能放一起看吗？', addedOn: '2026-10-20', answered: false, private: false },
        { id: 'b-q3', q: '疫苗接种和拔牙前的预防安排，去哪里确认？', addedOn: '2026-11-04', answered: false, private: false },
        { id: 'b-q4', q: '（私密示例）月经量大的事可以直接跟血液科说吗？', addedOn: '2026-10-21', answered: false, private: true }
      ],
      hospitals: [
        { id: 'b-h1', name: '示例市中心医院', dept: '血液科', contact: '0XX-00000000（合成）', ver: 2 },
        { id: 'b-h2', name: '示例大学附属医院', dept: '血液科（跨院随诊）', contact: '出处：2025-09 挂号单', ver: 1 },
        { id: 'b-h3', name: '示例市妇幼保健院', dept: '月经管理（妇科）', contact: '未录入', ver: 1 }
      ],
      reports: [
        { id: 'b-r1', title: '血液科门诊病历（2024-05-11）', date: '2024-05-11', kind: '病历', source: '原件已登记', finding: '鼻出血；血小板计数正常（报告原文）', private: false },
        { id: 'b-r2', title: '出院小结（2025-08-22）', date: '2025-08-22', kind: '病历', source: '原件已登记', finding: '拔牙后出血，予血小板输注与止血药（原文照录）', private: false },
        { id: 'b-r3', title: '血小板聚集功能检测报告（2025-09-20）', date: '2025-09-20', kind: '其他', source: '原件已登记', finding: 'ADP/胶原诱导聚集减低（原文照录；判读归医生）', private: false },
        { id: 'b-r4', title: '（私密示例）2025 心理咨询小结', date: '2025-06-20', kind: '其他', source: '原件已登记', finding: '', private: true }
      ],
      docs: [
        { id: 'b-d1', name: '2024-05-11 门诊病历', date: '2024-05-11', type: '病历', state: '已登记' },
        { id: 'b-d2', name: '2024-05-11 化验单', date: '2024-05-11', type: '化验', state: '已核对' },
        { id: 'b-d3', name: '2025-08-22 出院小结', date: '2025-08-22', type: '病历', state: '已核对' },
        { id: 'b-d4', name: '2026-10-27 化验单', date: '2026-10-27', type: '化验', state: '待核对' },
        { id: 'b-d5', name: '2026-10-28 随诊小结', date: '2026-10-28', type: '病历', state: '已登记' }
      ],
      mind: {
        feel: [
          { d: '2025-06-20', text: '最怕的是「不知道这次会不会止得住」。', author: '本人', private: false },
          { d: '2025-09-01', text: '住院那次配了型的血小板输完没起疹子，记下来给医生看。', author: '本人', private: false },
          { d: '2026-06-21', text: '这次牙龈两天就止住了，比以前快。', author: '本人', private: false },
          { d: '2026-10-25', text: '（私密记录示例）最近情绪很低落，不想让人知道。', author: '本人', private: true }
        ],
        family: [
          { d: '2025-08-15', text: '家人陪着住院，记下了每次输注的时间。', author: '家属', private: false },
          { d: '2026-10-27', text: '这次复诊家人提醒了要问布洛芬的事。', author: '家属', private: false }
        ]
      }
    }
  ]
}

/* 36 号 · 疾病概要数据（血小板无力症 GT）· 纯字面量，正则可扫
 * 0 临床审核：内容为 M1 调研草稿口径（官方指南原件已取得，据原文转述；阈值与判读一律不进本页）。
 * 来源一律取 docs/SOURCES-LEDGER.md 的真实条目（S 编号写进 note）；未核实的如实标。
 */
window.DISEASE_PRIMER = {
  brand: '小板宝',
  name: '血小板无力症',
  en: 'Glanzmann Thrombasthenia（GT）',
  updated: '2026-11-20（0 临床审核 · M1 调研口径 · 待晨审追认）',
  sections: [
    {
      id: 'definition',
      title: '定义',
      intro: '血小板无力症（Glanzmann thrombasthenia，GT）是一种罕见的遗传性出血病：血小板「数量」正常，但血小板膜上的 αIIbβ3 受体缺陷，血小板之间无法正常聚集，伤口不容易止血。本段只做事实整理，不做诊断。',
      points: [
        'GT 已列入国家卫生健康委等六部门 2023-09-20 公布的《第二批罕见病目录》（序号 37）——这是中国官方定位。',
        '遗传方式为常染色体隐性：父母通常只是携带者，家族里可能没有其他患者（据官方指南原文转述，待医学核对）。',
        '官方指南（2025 年版）原文口径：普通人群发病率约 1/100 万，近亲结婚人群约 1/20 万或更高；因部分患者症状轻而从未确诊，实际可能高于报道数字（据 S05 原文转述）。',
        '典型化验图景：血小板计数正常、常规凝血筛查（PT/APTT）通常无异常、出血时间延长——「数量正常但功能不行」是本病的核心事实（据 S05 原文转述）。',
        '按残余 αIIbβ3 表达量分 I/II/III 型（I 型约占 62%～78%）；本台不帮你判断分型，分型记录以病历原件为准。'
      ],
      sources: [
        { org: '国家卫生健康委员会公报', doc: '《第二批罕见病目录》（国卫医政发〔2023〕26 号）', version: '2023-09-20 公布', original: true, kind: 'pdf', url: 'https://www.nhc.gov.cn/bgt/c100264/202311/1b4c8ebd22a54b2180d63e8edb3f73fb/files/1733795787562_85421.pdf', note: '官方公报 PDF 原件已取得并检索确认序号 37 条目（S06）' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 37 篇「血小板无力症」', version: '2025-07-10 印发', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '官方通知页入口；指南 PDF（15.6MB）自该页下载，M1 调研已取得原件并通读 GT 章节（S05）' },
        { org: 'MedlinePlus Genetics（NIH）', doc: 'Glanzmann thrombasthenia 条目', version: '2026-11-20 访问', original: false, secondaryUrl: 'https://medlineplus.gov/genetics/condition/glanzmann-thrombasthenia/', note: '患者向百科，据全文转述（S02）；其分型数字与 S05 有口径差异，两者均已登记' }
      ]
    },
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro: '下表是可查到的规范、指南与权威综述入口。是否适用、适用哪一条，由医生判断；本台不把指南变成自测题。出血评分工具（ISTH-BAT 等）是研究/评估工具：2025 年版中国指南章节未提出血评分工具，本台不做评分。',
      table: {
        head: ['资料', '发布方', '版本', '语言', '入口'],
        rows: [
          ['《86 个罕见病病种诊疗指南（2025 年版）》第 37 篇', '国家卫生健康委办公厅', '2025-07-10', '中文', { text: '官方通知页（PDF 自该页下载）', kind: 'link', url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml' }],
          ['《第二批罕见病目录》', '国家卫生健康委等六部门', '2023-09-20', '中文', { text: '官方公报 PDF', kind: 'link', url: 'https://www.nhc.gov.cn/bgt/c100264/202311/1b4c8ebd22a54b2180d63e8edb3f73fb/files/1733795787562_85421.pdf' }],
          ['Glanzmann thrombasthenia 综述', 'Nurden AT（Orphanet J Rare Dis）', '2006', '英文', { text: 'PMC 全文', kind: 'link', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1475837/' }],
          ['rFVIIa 在 GT 的应用综述', 'Poon M-C（Thromb Haemost）', '2021', '英文', { text: 'PMC 全文', kind: 'link', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7895543/' }],
          ['GT 急诊处置共识', '法国遗传性血小板疾病参考中心（Orphanet J Rare Dis）', '2023', '英文', { text: 'Europe PMC 全文', kind: 'link', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10311872/' }],
          ['ISTH/SSC 出血评估工具（BAT）验证', 'Gresele P 等（J Thromb Haemost）', '2020', '英文', { text: 'Europe PMC 题录+摘要', kind: 'link', url: 'https://pubmed.ncbi.nlm.nih.gov/31750621/' }],
          ['Glanzmann Thrombasthenia 条目', 'NORD（美国罕见病组织）', '2026-11-20 访问', '英文', { text: 'NORD 官网', kind: 'link', url: 'https://rarediseases.org/rare-diseases/glanzmann-thrombasthenia/' }]
        ]
      },
      points: [
        '中国规范以官方发布为准；2025 年版指南第 37 篇为目前收录 GT 的中国官方章节（2019 年版指南经全文检索确认未收录 GT）。',
        '诊断路径事实（据指南原文转述）：光学比浊法血小板聚集试验（LTA）是临床诊断金标准——对 ADP、胶原、凝血酶、肾上腺素等生理性激动剂聚集减低或不聚集，而瑞斯托霉素凝聚反应正常；流式细胞术（CD41/CD61）与基因检测为补充手段。',
        '国际指南内容更新快，是否更新请以发布方页面为准；本台不替你判断版本新旧。'
      ],
      sources: [
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 37 篇', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '官方通知页入口；原件已取得，据原文转述（S05）' },
        { org: 'Nurden AT', doc: 'Glanzmann thrombasthenia 综述', version: 'Orphanet J Rare Dis 2006;1:39', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1475837/', note: 'PMC 全文已取得（S03）' }
      ]
    },
    {
      id: 'landscape',
      title: '治疗全景',
      intro: '下面只列「医生在 GT 中通常会谈到哪些方向」这一事实，不代表任何一项适合你；具体用药、剂量与疗程需要问你的医生。',
      groups: [
        { label: '局部与抗纤溶方向', points: ['局部压迫/填塞等局部处置，以及氨甲环酸（抗纤溶药，口服/静脉/含漱等途径）是黏膜出血常被谈到的方向之一（合成示例档案里出现的也是这一类）', '是否使用、如何调整，由医生决定'] },
        { label: '血小板输注方向', points: ['血小板输注是出血严重时的支持方向；反复输注后可能发生「输注无效」（同种免疫）是文献与指南都登记的事实——配型血小板是常被谈到的应对语境', '育龄女性患者输注相关注意事项在指南中有专门段落；细节以医生安排为准'] },
        { label: 'rFVIIa 方向', points: ['rFVIIa（重组活化凝血因子Ⅶa）在欧洲获批 GT 适应证（2004 年批准、2018 年标签扩展，据综述原文转述；EMA 说明书原件本次调研未取得）——中国是否批准含 GT 适应证【待核】，不从境外审批推断', '国际登记数据（GTR）：rFVIIa 对出血事件有效率 79%（262/333）、对手术 88%（140/159）（据综述原文转述，待医学核对）'] },
        { label: '根治方向', points: ['造血干细胞移植在重症、输血依赖患者中被谈到（存在性登记；适应证与时机由医生判断）'] },
        { label: '随访与复查方向', points: ['血常规（血小板计数通常正常）、血红蛋白与铁蛋白（慢性失血缺铁）、聚集功能复查是随访常被谈到的项目；女性患者月经量管理另立专线', '频率与项目以医生安排为准'] }
      ],
      points: [
        '本段各方向按受累器官与病情轻重排列（黏膜局部 → 输注支持 → 系统治疗 → 根治性选项 → 长期随访），是整理顺序，不代表任何一项适合你；具体选择需要问你的医生。',
        '严重出血（消化道、颅内等）需要及时就医是来源一致的警示方向（1%～2% 可出现颅内出血，据官方指南原文转述）；本台不自行判断严重度。'
      ],
      sources: [
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 37 篇', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得直链原件页，据官方通知页入口；原件已下载通读（S05）' },
        { org: 'Poon M-C', doc: 'The use of recombinant activated factor VII in patients with Glanzmann\'s Thrombasthenia', version: 'Thromb Haemost 2021;121(3)', original: true, kind: 'fulltext', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7895543/', note: 'PMC 全文已取得；EMA 批准年份据其原文转述，EMA SmPC 原件未取得（S04/S10）' },
        { org: '国家医疗保障局', doc: '药品申报交流资料：国产 rFVIIa（血友病适应证）', version: '2025', original: true, kind: 'pdf', url: 'https://www.nhsa.gov.cn/attach/Ypsn2025/YPSW202500359/YPSW202500359(ppt).pdf', note: '官方 PDF 已取得并检索：全文围绕血友病伴抑制物，未提 GT——佐证中国 GT 适应证【待核】而非证明未批（S13）' }
      ]
    },
    {
      id: 'trend',
      title: '发展趋势',
      intro: '只写已经发生的事实，不预测。',
      points: [
        '2019 年版《罕见病诊疗指南》未收录 GT；2025 年版《86 个罕见病病种诊疗指南》已收录（第 37 篇，210～214 页）——中国官方规范覆盖变化（两个 PDF 均已取得并核对）。',
        '2023-09-20，《第二批罕见病目录》公布，GT 列序号 37（官方公报 PDF 已取得）。',
        '2018-12，EMA 对 rFVIIa 的 GT 适应证标签扩展的表述见于综述原文（EMA 原件未取得，待补核）。',
        '截至 2026-11-20，本台临床研究页收录 ClinicalTrials.gov 等通道的检索快照（条目数见页面卡头；检索词命中才进池、不是全库扫描，通道终态逐条展示）。',
        '本台不预测任何治疗何时可用；可及性变化以官方发布为准。'
      ],
      sources: [
        { org: '国家卫生健康委办公厅', doc: '《罕见病诊疗指南（2019 年版）》（核对用）', version: '2019', original: true, kind: 'pdf', url: 'https://www.nhc.gov.cn/yzygj/c100068/201902/073540e8f83b4a54a28684d23e2ae2f5/files/1732871139221_41526.pdf', note: '官方 PDF 已取得，全文检索「血小板无力症/Glanzmann」0 命中——用于核对未收录事实（S07）' },
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》通知页', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '官方通知页入口；指南 PDF 原件已取得（S05）' },
        { org: 'ClinicalTrials.gov', doc: '登记条目检索：Glanzmann thrombasthenia', version: '2026-11-20 检索', original: true, kind: 'registry', url: 'https://clinicaltrials.gov/search?cond=Glanzmann%20Thrombasthenia', note: '登记平台入口，条目状态以官网为准；本台快照口径见临床研究页卡头（M4）' }
      ]
    }
  ]
}

# 大航海1632 · SailWorld1632

1632—1662 年全球航海贸易与历史 RPG。以《大航海时代2》的经典玩法为原型，固定 Top-down 3D 航行、港口外景和海战；全部室内为2D原画交互。未来目标为 UE 3A 产品。

## 当前成果（2026-11-30）

- **最新离线可玩版本：R47《两淮引市》**。完整 DEMO 仍在 ChatGPT 文件库，仓库尚未完整导入大型二进制、完整工程及累计 Word。
- R45 新增扬州室内游历、三名原创NPC、引荐、书信委托、付费返程；两张完整原创场景图已在离线工程集成。R46已替换画舫全幅原画；真实扬州3D地形未完成。
- R45 报告记载浏览器交互测试10/10、原规则回归15/15；Windows实机与GPU仍待核实。
- R39 全球300港名录；HIST-R050累计80港初步历史研究；首批环球文明240项研究任务A/B各120。
- 网文按用户要求从第1章重写：REWRITE-R001 第1—3章，3751汉字；[最新累计正文](docs/novel/rewrite/CUMULATIVE.txt)、[连载索引](docs/novel/rewrite/INDEX.md)。旧NOVEL-R007第19—21章仅作[原稿封存](docs/novel/originals/)，不并入新稿。
- 正式主角：P01 陈海生、CN14 沈月娘。全部正式美术由本方统一制作。

- R46 新增问题驱动悟道、独立画舫全幅原画；16组Node及5组浏览器交互通过。盐引试点开办已实装，实际金融行情未完成；海外考察为抽象往返。

- R47 新增有限盐引二级市场、现金与存量守恒、30日换期及3张原创NPC立绘（同组图独立裁切）；17组Node测试、专项38项断言、7组Chromium流程通过。固定情景报价非实时撮合，完整资产和工程仍在离线包；累计Word未更新。

## 直接查看
- [全项目档案盘点与缺口](reports/ARCHIVE-AUDIT-20261130.json)
- [新版网文累计全文](docs/novel/rewrite/CUMULATIVE.txt)
- [新版网文接续台账](docs/novel/rewrite/CONTINUITY.md)
- [R47开发报告](reports/R47-report.md)
- [R47程序增量](snapshots/R47/)
- [R47浏览器验收](reports/R47-market-ui.json)
- [R46开发报告](reports/R46-report.md)
- [R46悟道程序增量](snapshots/R46/)
- [悟道V2](docs/research/DAO-INSIGHT-V2.md)
- [R45开发报告](reports/R45-report.md)
- [R45程序增量与测试](snapshots/R45/)
- [300港名录](docs/history/R39-300-port-roster.csv)
- [HIST-R050累计历史台账](docs/history/HIST-R050-ledger.json)
- [环球文明分工](docs/research/W1632-V1-full.md)
- [外部AI任务书V2](docs/research/W1632-V2-external-collaboration.md)
- [江南风云](docs/research/JIANGNAN-V1.md)
- [晚明经济及王承恩](docs/research/LATE-MING-ECONOMY-WANG-CHENGEN-V1.md)
- [悟道与盐引交易](docs/research/DAO-INSIGHT-SALT-EXCHANGE-V1.md)

## 仓库与交付边界
`game/` 保留早期已导入工程，`snapshots/R45/` 是程序增量而非完整可玩版本。尚未上传的完整ZIP、Word、原画和模型不得视为已同步。每轮提交须核验远端SHA、默认分支可见性及未上传清单；不强推、不覆盖未审查的协作者成果。


## 心跳状态（2026-12-01）
- 港口历史：HIST-R050，300港名录、80港有研究记录（26.7%）；最近自动运行未新增考据，未提交。
- 游戏：R47《两淮引市》为最新可核验离线基线；最近自动运行仅提出信用规则/支线，未形成R48代码、原画或测试。
- 网文：REWRITE-R002已重写第1—6章，累计约8216字；见 [重写版索引](docs/novel/rewrite/INDEX.md) 与 [累计正文](docs/novel/rewrite/CUMULATIVE.txt)。网文自动化当前停用，需恢复后才能继续自动连载。
- [三条心跳成果与缺口总览](reports/HEARTBEAT-STATUS-20261201.md)

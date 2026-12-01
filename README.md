# 大航海1632 · SailWorld1632

1632—1662年全球航海贸易与历史RPG。以《大航海时代2》为玩法原型：Top-down 3D航行、港口外景与海战；全部室内使用2D原画交互。正式美术由本方统一制作。

## 最新基线（2026-12-01）

- **最新完整可确认基线：R47《两淮引市》**，完整离线工程在文件库。
- **R48《酒业悟道与安平春酿》为候选增量**：酒业独立问题前置、海外见闻复盘、批次酿造/陈放/公开售价/信誉/市场热度与泡沫风险；18组Node测试通过。浏览器E2E、Windows实机、GPU、真人试玩未完成，不宣称正式放行。
- **港口历史：HIST-R051**，300港名录中86港已有研究记录（28.7%）；本轮新增卡利卡特、坎贝、马苏利帕特南、科伦坡、鹿特丹、汉堡六港初核。
- **网文：REWRITE-R003**，第1—9章累计15286字（去空白计），本轮新增第7—9章5513字。旧NOVEL-R007仅封存，不混入新稿。
- 累计策划Word目前最新可确认母版仍为V3.2 R38，后续增量待合并。

## 直接查看
- [三条心跳修复与成果状态](reports/HEARTBEAT-STATUS-20261201.md)
- [REWRITE-R003累计正文](docs/novel/rewrite/CUMULATIVE.txt)
- [小说接续台账](docs/novel/rewrite/CONTINUITY.md)
- [HIST-R051累计港口台账](docs/history/HIST-R051-ledger.json)
- [HIST-R051六港研究分册](docs/history/HIST-R051-research-booklet.md)
- [R48酒业悟道说明](docs/R48_酒业悟道与批次经营.md)
- [R48开发报告](reports/R48-report.md)
- [R48测试结果](reports/R48_TEST_RESULTS.txt)
- [R48源码增量](snapshots/R48/)
- [300港名录](docs/history/R39-300-port-roster.csv)
- [HIST-R050历史基线](docs/history/HIST-R050-ledger.json)
- [环球文明分工](docs/research/W1632-V1-full.md)
- [外部AI任务书V2](docs/research/W1632-V2-external-collaboration.md)

## 交付边界

GitHub main备份源码、研究数据、测试和小说正文；大型完整DEMO ZIP及高分辨率美术/模型资源保存在文件库和完整项目离线包。不得把未上传的二进制说成已同步。每轮更新main、回读验证，并报告失败项。
## 完整项目离线包（2026-12-01）
- 本次完整交付分为三卷：R47回滚基线、R48候选工程、历史/策划/美术/小说资料。大型ZIP未直接放入GitHub仓库；请从ChatGPT对话下载分卷，校验值见 [完整包清单](reports/COMPLETE-PACKAGE-MANIFEST-20261201.json)。

## 完整项目存档（2026-12-01）
- [完整存档说明](archives/2026-12-01/README.md)
- [ZIP分卷与全量包SHA256](archives/2026-12-01/SHA256SUMS.txt)
- [机器可读清单与GitHub二进制上传状态](reports/COMPLETE-PACKAGE-MANIFEST-20261201.json)
- 已提交源码/文本：R48候选增量、HIST-R051与WORLD台账、REWRITE-R003第1—9章累计正文。
- **重要：三个ZIP二进制目前尚未上传GitHub**；需要Git LFS或Release资产上传，不能把清单当成ZIP本体。
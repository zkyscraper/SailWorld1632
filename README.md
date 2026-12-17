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
## 最新心跳基线（2026-12-01｜R48.1 / HIST-R052 / REWRITE-R004）
- **历史**：HIST-R052，86/300条港口研究记录；本轮深化果阿、苏拉特、科钦、马六甲、马尼拉、巴达维亚六港；新增7项物产、6位人物、4条政治人物记录、7件作品/奇物。
- **游戏**：R48.1候选，新增行业悟道/酒业存档守卫；19个Node测试文件通过，浏览器E2E、Windows实机和真人试玩未完成。
- **小说**：REWRITE-R004，第1—12章累计21,144字（去空白计），下一章第13章。
- **策划**：V3.3母版合并R39—R48.1可检索增量与HIST-R052。

### 最新资料
- [HIST-R052六港深化报告](docs/history/HIST-R052_REPORT.md)
- [HIST-R052累计港口研究台账](docs/history/HIST-R052-ledger.json)
- [REWRITE-R004累计正文](docs/novel/rewrite/CUMULATIVE.txt)
- [REWRITE-R004接续台账](docs/novel/rewrite/CONTINUITY.md)
- [R48.1开发报告](reports/R48.1_REPORT.md)
- [R48.1存档校验源码](snapshots/R48.1/r48-save-guard.js)
- [R48.1测试结果](reports/R48.1_TEST_RESULTS.txt)
- [完整项目包清单](reports/COMPLETE-PACKAGE-MANIFEST-20261201.json)
- [Windows Git LFS上传脚本](tools/UPLOAD_GITHUB_LFS_R004_R052_R48.1.ps1)
- [完整存档目录](archives/2026-12-01/R004-R052-R48.1/README.md)

**二进制状态：**三个ZIP尚未上传为Git LFS对象。main分支已同步文本/源码/测试/台账；请使用分卷03中的Windows脚本上传后，从远端独立克隆回读并比对SHA256，方可标记完整备份。
## 小说连载最新基线（2026-12-01 · REWRITE-R005）
- 正典累计第1—15章，累计33,497个非空白字符；本轮第13—15章分别3,870、4,093、4,390字，均达到每章约4,000字的新标准（3,500—4,500范围）。
- 最新全文：`docs/novel/rewrite/CUMULATIVE.txt`；分章：`ch0013.txt`—`ch0015.txt`；批次稿：`REWRITE-R005-ch13-15.txt`。
- 接续台账：`docs/novel/rewrite/CONTINUITY.md`；索引与校验：`INDEX.md`、`MANIFEST.json`、`SHA256SUMS-R005.txt`。
- 下一轮：REWRITE-R006，第16—18章；每章约4,000字，每轮三章。旧NOVEL-R007继续单独封存，不得混入。
- 本轮新稿待用户审阅，不视为用户定稿。

## 小说审校稿 EDIT-01 · 2026-12-16

[十二章阅读入口](docs/novel/rewrite/reviews/EDIT-01/INDEX.md) · [累计 TXT](docs/novel/rewrite/reviews/EDIT-01/CUMULATIVE.txt) · [故事总纲（含拟定谜底）](docs/novel/rewrite/reviews/EDIT-01/大航海1632_故事总纲_审校版.md)

基于 RWA-08 已有的第一至十二章独立审校，共 49,381 个非空白字符。旧十五章与各轮候选仍可追溯。审校稿待作者确认，本轮未续写。

## 小说跳写选章 · 海上三折 · 2026-12-16

[NOVEL-JUMP-R001](docs/novel/rewrite/specials/NOVEL-JUMP-R001/INDEX.md) 收入《第五条船》《满山塘的陈圆圆》《金陵开市》，共 13,451 个非空白字符。三处相逢为历史小说虚构。跨卷选章独立存放，EDIT-01 和原连载均保持原进度。

## 小说跳写选章 · 万里同舟 · 2026-12-17

[NOVEL-JUMP-R002](docs/novel/rewrite/specials/NOVEL-JUMP-R002/INDEX.md) 收入《请威尼斯干杯》《比到家》《画里多了三个人》，三篇共 13,349 个非空白字符。附前十二章及两册跳写的合读本。跨卷相逢均为小说虚构，原连载与审校稿保持原进度。

## 小说跳写选章 · 江海有信 · 2026-12-17

[NOVEL-JUMP-R003](docs/novel/rewrite/specials/NOVEL-JUMP-R003/INDEX.md) 收入《借我一面墙》《今日听谁的》《请阁部下船》，共 13,212 个非空白字符。附审校十二章与跳写九篇合读本。人物相逢属小说虚构，原连载与审校稿保持原进度。

## 小说跳写选章 · 满海起帆 · 2026-12-17

[NOVEL-JUMP-R004](docs/novel/rewrite/specials/NOVEL-JUMP-R004/INDEX.md) 收入《天子在哪条船上》《北海来的大鱼》《谁叫得动这一海的船》，共 13,296 个非空白字符。另附审校十二章和四册跳写十二篇合读本。跨卷相逢属小说虚构，原连载与审校稿保持原进度。

## 小说跳写选章 · 追到天边 · 2026-12-17

[NOVEL-JUMP-R005](docs/novel/rewrite/specials/NOVEL-JUMP-R005/INDEX.md) 收入《第二个阿姆斯特丹》《好望角的回信》《追雨》，共 13,268 个非空白字符。附审校十二章与五册跳写十五篇合读本。跨卷独立候选，原连载和审校稿不变。

## 小说跳写选章 · 先到十年的信 · 2026-12-17

[NOVEL-JUMP-R006](docs/novel/rewrite/specials/NOVEL-JUMP-R006/INDEX.md) 收入《请替我找牛顿爵士》《伽利略的船》《犹大追上了船》，共 13,368 个非空白字符。附审校十二章与六册跳写十八篇合读本。跨卷独立候选，原连载和审校稿不变。

## 小说跳写选章 · 陛下，船要开了 · 2026-12-17

[NOVEL-JUMP-R007](docs/novel/rewrite/specials/NOVEL-JUMP-R007/INDEX.md) 收入《王承恩的船钱》《天下只剩一条船》《把巴黎开回来》，共 13,419 个非空白字符。另附架空番外《我跟牛顿谈量子力学》4,399 字与[牛顿双篇](docs/novel/rewrite/specials/NOVEL-JUMP-R007/大航海1632_牛顿双篇.txt)。三篇收入审校十二章附跳写二十一篇合读本，番外单列。旧稿不变。

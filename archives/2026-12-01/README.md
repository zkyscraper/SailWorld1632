# 大航海1632完整项目存档（2026-12-01）

## 当前状态

GitHub main 已存入可直接版本控制的文本、源码增量、测试、HIST-R051研究数据、WORLD系列台账与REWRITE-R003第1—9章累计正文。

**注意：本目录的清单不是ZIP二进制本身。三个分卷ZIP及406,300,524字节的全量ZIP已在交付工作区通过 unzip -t 与 SHA256 校验，但尚未作为二进制上传到GitHub。** 两个游戏工程分卷分别约173MB，超过GitHub普通Git单文件100MB限制；当前连接器未提供Release资产或Git LFS二进制上传动作。不得将本清单误认为二进制归档已在GitHub。

## 三个分卷

| 文件 | 大小（bytes） | SHA256 | GitHub二进制状态 |
|---|---:|---|---|
| 大航海1632_完整项目资料包_20261201_分卷01_R47基线.zip | 173283802 | 4edba70f9262871afdfed0f03412cbf267a3790fa7185cd07a6494a822681d7c | 未上传 |
| 大航海1632_完整项目资料包_20261201_分卷02_R48候选.zip | 173470160 | ac1dfe8eea96ef538766dc7930e075c24ca544bbff4c5c261175bdb90a6a4f35 | 未上传 |
| 大航海1632_完整项目资料包_20261201_分卷03_历史策划美术小说.zip | 59726322 | 88e0af6b642d37b2347ade1d08ee692c282459a6e4c29de17675440d3ffb0360 | 未上传 |

全量ZIP：大航海1632_完整项目资料包_20261201.zip（406300524 bytes），SHA256：bb16982a7620b9f9f40cc56f22e4c88f4df0d75df273be3c57aba5b80afb3d74，未上传为GitHub二进制。

## 已提交的文本/源码

- R48：snapshots/R48/ 下有源码、测试和R47→R48差分；状态为候选，仍需浏览器E2E、Windows实机、存档重载与真人试玩。
- 历史：docs/history/HIST-R051-* 及 WORLD-*-R051.json。
- 小说：docs/novel/rewrite/，累计正文第1—9章，下一章第10章。
- 具体文件路径见 reports/COMPLETE-PACKAGE-MANIFEST-20261201.json。

## 二进制上传后续

需要在有 Git LFS 凭据与上传权限的 Git 客户端环境中执行 git lfs track '*.zip'、提交 LFS pointer，并将对应 LFS objects 推送；或建立 GitHub Release 并上传三个分卷资产。上传完成后必须通过下载回读并比对上述 SHA256，方可把状态改为已上传。

## Windows Git LFS上传脚本

仓库内提供 tools/UPLOAD_GITHUB_LFS_ARCHIVES.ps1。下载脚本及三个分卷ZIP到同一Windows目录，安装Git for Windows与Git LFS，并登录拥有仓库写权限的GitHub账号后运行。脚本先核验SHA256，再克隆/更新main、配置LFS、提交并推送二进制对象，最后执行LFS对象校验。LFS配额或权限不足时会明确报错，不会误报上传成功。

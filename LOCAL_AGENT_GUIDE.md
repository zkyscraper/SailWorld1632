# R28 接续开发指南
基线必须为本包，不要从GitHub局部规则模块重建整款游戏。先检查远端 PR #1 与本包差异，不强推，不覆盖未审核修改。保留R27回滚包。

- `game/src/battle.js`: 纯规则状态机；`battle-campaign.js`: 航次遭遇、结算、规避、JSON状态；`battle-ui.js`、`battle.css`: 战棋交互；`game/index.html`: 与现有航海、港口及存档联动；`integration.js` 是内联适配器的参考副本，运行时以HTML为准。
- 先在Windows实际解压启动、浏览器正常时间完整首航、演练胜负、实战胜负返港修理、退出重载战斗与结算存档；对照测试报告。修复性能、存档及异常后再扩展。
- 当前每航次一次确定性遭遇用于测试；下一版以海域、日期、势力关系、风险和护航生成遭遇，避免每航次机械重复。
- 当前回合制战棋底层规则必须保留，后续增加独立实时三维表现层（Three.js版本先核验实际可获得的发布版本，目标r187），不改成即时射击。加入可读射界、炮弹与装填、风向和帆损、船长单挑表现、俘获与舰队管理；战斗经营联动。
- 主角陈海生、沈月娘；保留稳定ID。中等精度可玩3D底座＋高品质原画；不以照片级美术阻塞技术试玩。
- 测试：在game/src中运行 node test.cjs、node commerce-test.cjs、node scene-test.cjs、node venues-test.cjs、node battle-test.cjs。Python Playwright测试为本环境专用内存加载，详见tests/verify_battle.py。旧verify_memory.py和verify_ui.py是R27历史脚本，不应当作R28的成功证据。
- 本包完整导入GitHub的独立工作分支后记录哈希及实际文件范围；勿提交重复压缩包。累计Word在下一轮合并R28设计增量。

## R30 尾迹迁移要求
保留 game/src/wake.js 的世界坐标采样、船体局部轴和停船/瞬移清理逻辑。未来 Three.js 使用 instanced foam decals、透明深度处理、粒子池和独立 wake ribbon shader，按实际船型水线尺寸绑定。不得用两根纯白直线替代，转向后的水痕应留在原路径。WebGL/WebGPU 实机迁移和性能回归单独验收。

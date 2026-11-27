# R26 集成指南

本轮已在本地 R25 候选工程实际接入 venues.js：index.html 先加载 rules.js，再加载 venues.js、scene-illustration.js。sceneFor('ANPING_TAVERN') 读取 Venues.scene('ANPING','crew')；弹窗按钮显示进入酒馆。切换 tab 时先调用 Venues.enter(port, previousTab, nextTab)，仅在切换到匹配场所时显示原画。渲染 crew 面板时显示 Venues.news(port,stage)，可重看酒馆原画。yard 页集中维修及扩仓，supply 页仅补给。

本地新资产 game/art/ART-CN-ANPING-TAVERN-01.png 为独立原创候选；原图尚未通过二进制同步。船厂和澳门没有合格原画，保持功能入口。所有现有游戏规则、ID、历史照片级美术长期目标不变，当前以可玩中精度3D底座及原画氛围为主。

本地完整R26交付含完整HTML、规则、场景组件、测试和图片；不要把本GitHub分支的局部文件误作完整游戏。请本地Agent从完整包补齐，核对远端差异后在本分支提交或创建导入分支。严禁强推、覆盖未审查成果。

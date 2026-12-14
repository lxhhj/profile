---
title: '差点把 Electron 开除，但它真扛住了：2581 行零依赖打造我的桌面四象限任务夹'
publishDate: 2026-12-14 12:00:00
description: '中途一度动念用 WebView2 + WinUI 3 把 Electron 换掉，最后连夜回滚：2581 行手写代码、0 运行时依赖的桌面四象限任务夹 TaskCoral，三次迭代到 v1.2.0 双产物发版的全过程、验证数据与踩坑记录。'
tags:
  - Electron
  - 独立开发
  - 桌面应用
  - 实测
language: '中文'
---


![TaskCoral 开发全记录·总览](/static/taskcoral-electron-dev/overview-hero.png)

最近事情一多，四象限法又回到了我的桌面——但市面上的四象限工具要么是个全家桶大软件，要么开个网页版还得先开浏览器。我想要的是那种贴在桌角、常驻置顶、点一下就能记一笔的小组件。

于是我把自己那个老项目「柳晓任务夹」翻出来重做：中途一度动念用 WebView2 + WinUI 3 把 Electron 彻底换掉，最后连夜回滚，改名为 TaskCoral · 任务夹，一路迭代到 v1.2.0 双产物发版。

**最终结果先撂在这：全项目 2581 行手写代码、运行时依赖 0 个，打包出 NSIS 安装包和单文件绿色版两个 exe 直接能用；但它也把 80MB 的包体原封不动留给了我——这口气，我咽下了。** 下面把整个开发过程、验证数据和踩过的坑一次说清。

---

## 1. 先看成品：零依赖的桌面四象限长什么样

![第一章概览：成品全景](/static/taskcoral-electron-dev/overview-1-chengpin.png)

**本节结论：它是一个 2581 行、除 Electron 外零运行时依赖的单窗口小组件，功能密度对得起行数。**

先交代底盘：Electron 33 + 原生 HTML/CSS/JS，`package.json` 里 `dependencies` 一栏是空的，`devDependencies` 只有 electron 和 electron-builder 两个——也就是说，真正跑起来的代码全部是我自己写的，`wc -l` 实测 **2581 行**，分布是：

| 文件 | 行数 | 干什么 |
|---|---|---|
| src/renderer.js | 878 | 渲染 / 增删改 / 拖拽 / 搜索 / 抽屉 / 重复任务 |
| main.js | 649 | 窗口 / 托盘 / 自启 / IPC / 持久化 / 提醒引擎 |
| src/style.css | 476 | 深海玻璃风全套样式 |
| scripts/make-icon.cjs | 196 | 零依赖纯代码生成应用图标 |
| src/index.html | 167 | 结构 + 搜索条 + 详情抽屉 |
| 其余（菜单窗口、preload 等 5 个文件） | 215 | 钉钉风托盘菜单 + 安全桥 |

主界面就是四个色块象限：紧急+重要珊瑚红、重要+不紧急海蓝、紧急+不重要金黄、不紧急+不重要雾灰。卡片单击行内编辑、Enter 保存、Esc 取消、Ctrl+Z 撤销删除，HTML5 原生拖拽跨象限，悬停出详情和删除按钮。

![主界面实机截图](/static/taskcoral-electron-dev/shots/main.png)

窗口是无边框的"深海玻璃"风：默认置顶、头部可拖动、右下角缩放手柄、位置和大小重启还原。托盘左键单击显隐切换，右键是一个钉钉风的浅色圆角自绘菜单，7 项：显示/隐藏、置顶显示、开机自启、导出数据、导入数据…、关于、退出。

![钉钉风自绘托盘菜单](/static/taskcoral-electron-dev/shots/menu.png)

为了验证功能密度，我还灌了一套「GIS 工程师的一天」演示数据——**20 条任务**覆盖四种重复规则、三态时间徽章和全部象限，导入导出跑通完整闭环。这份数据文件本身就是用应用自己的「导出数据」功能生成的，格式是带信封的 JSON。

**30 秒先看片**——四象限、秒录识别、到点提醒，半分钟看完全部核心功能：

<video src="/static/taskcoral-electron-dev/TaskCoral-promo-30s-16x9.mp4" controls width="100%"></video>

*横屏 16:9 · 1920×1080*

## 2. 迭代全记录：1.0 基础盘 → 1.1.0 五大功能 → 1.2.0 品牌化

![第二章概览：三次迭代](/static/taskcoral-electron-dev/overview-2-iedai.png)

**本节结论：三个版本每个功能点都先过「node --check → CDP 自动化回归 → 备份目录检查」三道关，才允许进 npm run dist。**

这轮迭代我只留了一份计划文档（现在放在发布包 docs/ 里，[迭代计划-v1.1.0五功能](/static/taskcoral-electron-dev/docs/迭代计划-v1.1.0五功能.md)），对照它可以逐条核账：

| 版本 | 干了什么 | 关键实现 |
|---|---|---|
| 1.0 基础盘 | 四象限 + 行内编辑 + 拖拽 + 置顶无边框窗口 + 托盘 | 300ms 防抖写盘、位置大小重启还原 |
| 1.1.0 | **截止时间+提醒 / 详情抽屉 / 搜索过滤 / 导入+自动备份 / 重复任务** 五大功能 | 任务模型扩展 `note`/`dueAt`/`remindAt`/`recurrence` 四字段，双端校验 |
| 1.2.0 | 品牌化：改名 TaskCoral + 罗盘图标 + 钉钉风自绘托盘菜单 + 数据自动迁移 | 运行时生成托盘 PNG，与 exe 图标同一套几何设计 |

1.1.0 那一版是最重的一刀，五个功能一个 plan 文件管到底。发版前的验证链我是这么走的：先 `node --check` 过语法，再上 CDP 自动化回归——用浏览器调试协议驱动真实窗口，对着**快捷输入解析、时间徽章、搜索过滤、重复任务生成**四组断言逐条跑，全绿才碰备份目录检查，最后才 `npm run dist` 重打双产物。

1.2.0 的图标是个有意思的活：我参考了 Todoist、TickTick（滴答清单）、Microsoft To Do 三家的小尺寸图标策略，结论是不把头像 Logo 直接缩小——16px 下人脸会糊成一团。所以托盘和 exe 用了专门的"深海四象限罗盘徽章"：深蓝底 + 四个低饱和象限色块 + 中央暖白四向罗盘，196 行 `make-icon.cjs` 纯几何代码生成，`main.js` 运行时的托盘 PNG 和构建期的 `build/icon.png` 用同一套参数，保证两边像素级同源。

![罗盘徽章图标](/static/taskcoral-electron-dev/shots/compass-icon.png)

改名带来的坑也在这版：老用户数据怎么办？答案是启动时自动把旧「柳晓任务夹」目录迁移到新位置，`%APPDATA%` 下的 `tasks.json`、`config.json`、`backups/` 一个不少。这条迁移链是实测过的，不是纸面逻辑。

## 3. 差点换掉 Electron：一次 WebView2 重构的连夜回滚

![第三章概览：选型转折](/static/taskcoral-electron-dev/overview-3-xuanxing.png)

**本节结论：WebView2 + WinUI 3 重构做了一半被我自己叫停回滚——"包体小"这一条优势，扛不住"双击就跑 + 全栈我写"这两条刚需。**

先自曝动机：看着 Setup 包 79.4 MiB 的体积，我确实动过心思——Windows 自带 WebView2 运行时，前端还是 HTML/CSS/JS，壳用 WinUI 3，理论上包体能砍到几 MB。重构真的开了头，代码都进了仓库。

风向是怎么反转的？我列一张表，都是实测口径：

| 维度 | Electron 33（留下的） | WebView2 + WinUI 3（回滚的） |
|---|---|---|
| 绿色版单文件 | ✅ portable exe 双击就跑，数据跟 exe 旁 `Data/` | ❌ 依赖目标机器 WebView2 运行时版本 |
| 心智成本 | 一个 main.js 管窗口/托盘/自启/IPC，649 行 | WinUI 3 的 XAML + 打包/签名/部署模型，全新一套 |
| 生态踩坑资料 | 社区高赞答案海量，npmmirror 镜像全 | 坑更多更偏，检索成本高 |
| 包体 | ❌ 79.4 MiB | ✅ 理论几 MB |

说白了，压垮重构的最后一根稻草是**分发体验**：我要的是"发给朋友一个 exe，双击就能用"的绿色版，Electron 的 portable target 一条配置就有；而 WebView2 方案在没有运行时保证的机器上，分发逻辑要自己兜底。加上 Electron 侧的安全模型（`contextIsolation: true`、`nodeIntegration: false`、Node 能力只经 `preload.cjs` 的 contextBridge 暴露）本来就是 Electron 官方文档的推荐配置，安全上没有欠账。于是连夜回滚，重构目录直接删掉，回到 Electron 单线迭代——这才有了后面 1.2.0 的顺利发版。

这件事给我留下的判断是：**桌面小组件这个形态，"分发链路短"比"包体小"更重要。** 80MB 我认了，换双击就跑。

## 4. 四个最花的细节：中文日期解析、提醒引擎、重复任务、数据安全

![第四章概览：硬核细节](/static/taskcoral-electron-dev/overview-4-xijie.png)

**本节结论：2581 行里有相当一部分花在"用户感觉不到但缺了就难受"的地方，这四个点最费头发。**

**① 中文快捷输入解析。** 输入框直接写「明天17点 提交周报」「周五 交稿」「12月20日 结账」，日期词被自动剥离写进 `dueAt`。支持 今天/明天/后天/大后天/周X/M月D日/MM-DD 加可选时间。这是 CDP 回归断言里最凶的一组——中文日期的变体太多了，每加一个正则都要回归一遍防误伤。

![快捷输入实机截图](/static/taskcoral-electron-dev/shots/input-typing.png)

**② 提醒引擎。** `main.js` 里 `setAppUserModelId` 打底，每 30 秒扫一遍任务，到点触发 Windows 原生 Toast 通知、点击唤起窗口。两个细节：`firedSet` 防同一提醒重复弹；重启后只补发 5 分钟内过期的提醒——不能让隔夜旧提醒把用户轰炸一遍。设了截止但没设提醒的，自动补一个"提前 30 分钟"。

**③ 重复任务。** 每天（每 N 天）/ 工作日 / 每周（周几多选）/ 每月（N 号）四种规则，完成时自动生成下一次任务并保留提醒提前量。这里的坑是边界：`nextOccurrence` 要处理"1 月 31 号的下个月没有 31 号"的跨月钳制，和"下周几"的周几回绕。卡片上有 ↻ 徽章标识。

![详情抽屉实机截图](/static/taskcoral-electron-dev/shots/drawer.png)

**④ 数据安全三件套。** 改动 300ms 防抖写盘；启动时自动备份到 `backups/` 保留最近 7 份；导入前强制再备份一次，且导入兼容"信封/裸数组"两种 JSON 格式，冲突时可选合并（id 冲突重编号）或覆盖。搜索过滤（Ctrl+K 唤起，全部/未完成/已完成/今天/已逾期 5 个筛选 chips）匹配标题+备注，卡片保留原象限位置：

![搜索过滤实机截图](/static/taskcoral-electron-dev/shots/search.png)

## 5. 三个短板别踩：80MB 包体、SmartScreen、国内镜像

![第五章概览：短板与避坑](/static/taskcoral-electron-dev/overview-5-duanban.png)

**本节结论：这个方案的三个短板都是"明码标价"的，知道价格就不算踩坑。**

**① 包体 80MB，无解。** 实测 Setup 83,265,467 字节（79.4 MiB）、绿色版 82,972,034 字节（79.1 MiB）、目录版 win-unpacked 整整 270MB。这是 Chromium 全家桶的原罪，ASAR 压缩和 exclude 都救不了大头。第 3 节已经说了，我是用"分发链路短"把它换回来的，但你要是做的是需要千级分发的产品，这个数字就得先算清楚。

**② 未签名的 SmartScreen 弹窗。** 没买代码签名证书，用户首次运行会撞"未知发布者"警告，要手点"仍要运行"。另有一个 Windows 的老毛病：更新后托盘图标可能被系统缓存住，得退出应用重启资源管理器。这两个都在 README 里写明了。

**③ 国内网络打包会被 Electron 二进制下载卡死。** 解法是双镜像变量，一行都不用改代码：

```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ \
ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/ \
npm run dist
```

`npm install` 阶段同理。npmmirror 的 electron 镜像是国内社区维护的公开镜像，装之前认准域名。顺带一句无边框窗口的坑：Windows 上原生边缘缩放在透明窗口上不稳定，所以我直接放弃原生 resize，右下角画了个缩放手柄——体验上是个妥协，但稳定性换得值。

## 6. 收束：抄作业清单

![收束](/static/taskcoral-electron-dev/overview-6-shoushu.png)

**一句话收束：2581 行、零运行时依赖、三道验证关、两个 exe——Electron 做桌面小组件依然是版本答案，前提是你接受 80MB 的入场费。**

抄作业清单（想做同类桌面小组件的可以直接对照）：

| 环节 | 我的做法 | 一句话理由 |
|---|---|---|
| 技术栈 | Electron 33 + 原生 JS，零运行时依赖 | 框架没了，心智还在自己手里 |
| 安全 | contextIsolation + contextBridge 白名单暴露 | 官方推荐配置，不欠账 |
| 分发 | NSIS + portable 双 target | 安装党/绿色党各取所需 |
| 数据 | 300ms 防抖 + 启动备份 7 份 + 导入前强制备份 | 用户数据比功能贵 |
| 验证 | node --check → CDP 回归断言 → 备份检查 → dist | 每关自动化，不靠手感 |
| 图标 | 代码生成，运行时与构建期同源 | 托盘 16px 不糊 |
| 国内打包 | npmmirror 双镜像变量 | 不改代码，只改环境变量 |

产品主页在 [lxhhj.bond](https://lxhhj.bond)，托盘菜单里"关于"一键可达。

【下篇预告：光有产品还不够，我用 Remotion 给 TaskCoral 写了条代码生成的宣传片——每一帧都是 React 组件，下篇拆渲染管线和踩坑。】

我是柳晓黑胡椒，平时主要记录自己实测过的 AI 工具、独立开发踩坑和产品上线的过程。

#AI #Electron #webview2

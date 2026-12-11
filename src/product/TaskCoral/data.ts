// TaskCoral · 任务夹 产品主页数据

export const product = {
  name: 'TaskCoral · 任务夹',
  version: 'v1.2.0',
  channel: '绿色版',
  releasedAt: '2026-12-11',
  category: 'Windows 桌面小组件',
  tagline: '好工具，就在桌面触手可及。',
  description:
    'TaskCoral · 任务夹是一个贴在桌角、常驻置顶的四象限任务小组件。输入「明天 17 点 提交周报」，日期自动解析；到点了 Windows 原生通知提醒你——不占整个屏幕，点一下就能记一笔。',
  download: {
    label: '下载绿色版',
    fileLabel: 'TaskCoral.exe · 78 MB',
    url: '/static/TaskCoral/TaskCoral.exe',
    releasedAt: '2026-12-11 发布'
  },
  promo: {
    video: '/static/TaskCoral/TaskCoral-promo.mp4',
    poster: '/static/TaskCoral/main.png',
    eyebrow: '真实操作流程',
    title: '30 秒看懂 TaskCoral 怎么工作',
    description: '四象限常驻桌面，随手记一笔、到点自动提醒——下面是完整的实机演示。'
  }
}

// 真实使用流程(配合 promo 视频的三步)
export const flowSteps = [
  {
    no: '01',
    title: '把小组件钉在桌面',
    description:
      '无边框「深海玻璃」窗口，默认置顶、头部可拖动、右下角缩放手柄，位置和大小重启后自动还原。'
  },
  {
    no: '02',
    title: '中文快捷输入任务',
    description:
      '输入「明天 17 点 提交周报」「周五 交稿」，日期词自动剥离并写入截止时间；支持今天/明天/周X/M月D日等变体加可选时间。'
  },
  {
    no: '03',
    title: '四象限管理、到点提醒',
    description:
      '珊瑚红/海蓝/金黄/雾灰四个象限之间拖拽卡片；每 30 秒扫描一次任务，到点触发 Windows 原生 Toast 通知，点击唤起窗口。'
  }
]

// 设计原则
export const principles = [
  {
    no: '01 · 零运行时依赖',
    title: '2581 行手写代码',
    description:
      'Electron 33 + 原生 HTML/CSS/JS，package.json 的 dependencies 一栏是空的——框架没了，心智还在自己手里。'
  },
  {
    no: '02 · 数据第一',
    title: '你的数据比功能贵',
    description:
      '改动 300ms 防抖写盘；启动时自动备份保留最近 7 份；导入前强制再备份一次，冲突可选合并或覆盖。'
  },
  {
    no: '03 · 分发链路短',
    title: '双击就跑的绿色版',
    description:
      '单文件 portable exe，数据跟 exe 旁的 Data/ 目录——发给朋友一个文件，双击就能用，不需要预装任何运行时。'
  }
]

// 功能细节(配实机截图)
export const features = [
  {
    title: '中文快捷输入解析',
    description:
      '输入框直接写「明天17点 提交周报」「周五 交稿」「12月20日 结账」，日期词被自动剥离写进截止时间。支持今天/明天/后天/大后天/周X/M月D日/MM-DD 加可选时间。',
    image: '/static/TaskCoral/input-typing.png',
    alt: '快捷输入实机截图'
  },
  {
    title: '提醒引擎',
    description:
      '每 30 秒扫一遍任务，到点触发 Windows 原生 Toast 通知、点击唤起窗口。重启后只补发 5 分钟内过期的提醒，不让隔夜旧提醒轰炸你；设了截止但没设提醒的，自动补一个「提前 30 分钟」。',
    image: '',
    alt: ''
  },
  {
    title: '重复任务',
    description:
      '每天（每 N 天）/ 工作日 / 每周（周几多选）/ 每月（N 号）四种规则，完成时自动生成下一次任务并保留提醒提前量。卡片上有 ↻ 徽章标识。',
    image: '/static/TaskCoral/drawer.png',
    alt: '详情抽屉实机截图'
  },
  {
    title: '搜索过滤与详情抽屉',
    description:
      'Ctrl+K 唤起搜索，全部/未完成/已完成/今天/已逾期 5 个筛选 chips，匹配标题与备注；点击卡片滑出详情抽屉，完整编辑任务信息。',
    image: '/static/TaskCoral/search.png',
    alt: '搜索过滤实机截图'
  }
]

// 版本迭代
export const versions = [
  {
    version: 'v1.0',
    name: '基础盘',
    description: '四象限 + 行内编辑 + 拖拽 + 置顶无边框窗口 + 托盘；300ms 防抖写盘、位置大小重启还原。'
  },
  {
    version: 'v1.1.0',
    name: '五大功能',
    description:
      '截止时间+提醒 / 详情抽屉 / 搜索过滤 / 导入+自动备份 / 重复任务——任务模型扩展四个字段，双端校验。'
  },
  {
    version: 'v1.2.0',
    name: '品牌化',
    description:
      '改名 TaskCoral + 深海罗盘图标（纯代码生成，托盘与 exe 同源）+ 钉钉风自绘托盘菜单 + 老数据自动迁移。'
  }
]

// 使用指引三步
export const guideSteps = [
  {
    no: '01',
    title: '下载并直接运行',
    description:
      '获取绿色版 TaskCoral.exe，双击即可运行——无需安装、无需预装任何运行时，数据存放在 exe 旁的 Data/ 目录。'
  },
  {
    no: '02',
    title: '允许「未知发布者」运行',
    description:
      '应用未购买代码签名证书，首次运行 Windows SmartScreen 会提示未知发布者，点「仍要运行」即可；详情见页面底部说明。'
  },
  {
    no: '03',
    title: '记下第一笔任务',
    description:
      '在任一象限输入「明天 17 点 写周报」回车——日期自动识别、到点自动提醒，你的四象限工作流就此开始。'
  }
]

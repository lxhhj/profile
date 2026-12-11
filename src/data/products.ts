// 产品卡片共享数据(首页 / 项目页 / 关于页共用;cat 用于首页与项目页的类型过滤)
export interface Product {
  name: string
  emoji: string
  cat: string
  tags: string[]
  desc: string
  scene: string
  link: string
  linkLabel?: string
}

export const products: Product[] = [
  {
    name: 'TaskCoral · 任务夹',
    emoji: '🧭',
    cat: 'Windows 桌面应用',
    tags: ['Electron', '四象限'],
    desc: '贴在桌角、常驻置顶的四象限任务小组件。',
    scene: '事情多而杂、想要一个轻量桌面任务管理的 Windows 用户',
    link: '/product/TaskCoral',
    linkLabel: '产品主页与下载 ↗'
  },
  {
    name: 'TaskFlow',
    emoji: '✅',
    cat: '效率协作',
    tags: ['Vue', 'Node.js'],
    desc: '让团队始终保持同频的协作工作区。',
    scene: '需要多人同步任务状态、少开会也能推进的小团队',
    link: 'https://github.com/lxhhj'
  },
  {
    name: 'ShopHub',
    emoji: '🛍️',
    cat: 'Web 应用',
    tags: ['Vue', 'Element Plus'],
    desc: '在一个清爽的后台里打理整家店铺。',
    scene: '经营网店、想一站式管理商品与订单的卖家',
    link: 'https://github.com/lxhhj'
  },
  {
    name: 'ChatEase',
    emoji: '🤖',
    cat: 'AI 应用',
    tags: ['AI', 'LLM'],
    desc: '一个按你的思路来对话的 AI 伙伴。',
    scene: '想要私人 AI 助手帮忙整理思路的个人用户',
    link: 'https://github.com/lxhhj'
  },
  {
    name: 'DataLens',
    emoji: '📊',
    cat: 'Web 应用',
    tags: ['数据可视化'],
    desc: '把原始表格变成会说话的仪表盘。',
    scene: '经常处理表格、需要快速产出可视化的职场人',
    link: 'https://github.com/lxhhj'
  },
  {
    name: 'MiniBlog',
    emoji: '✍️',
    cat: '写作记录',
    tags: ['静态站点'],
    desc: '用一辆不打扰你的小博客发布想法。',
    scene: '想轻量记录想法、不被平台绑架的写作者',
    link: 'https://github.com/lxhhj'
  },
  {
    name: 'WeatherNow',
    emoji: '⛅',
    cat: '生活工具',
    tags: ['生活工具'],
    desc: '不用看窗外，就知道外面的天气。',
    scene: '出门前想快速确认天气与穿衣建议的上班族',
    link: 'https://github.com/lxhhj'
  }
]

export const productCategories = [...new Set(products.map((p) => p.cat))]

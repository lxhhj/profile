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
  }
]

export const productCategories = [...new Set(products.map((p) => p.cat))]

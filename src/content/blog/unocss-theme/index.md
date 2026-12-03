---
title: 用 UnoCSS 定制主题样式
publishDate: 2026-11-18 10:00:00
description: '原子化 CSS 写主题定制为什么顺手：UnoCSS 的 attributify 模式、shortcuts 与主题变量的配合。'
tags:
  - 前端
  - CSS
language: '中文'
---

astro-theme-pure 用 UnoCSS 做样式系统。用下来最舒服的一点：定制主题不需要「覆盖一层样式」，而是在标记里直接表达意图。

## 原子类的优势

改一个组件的间距，不用打开样式文件找类名、担心选择器优先级，直接改模板上的 `class`：`gap-y-7` 改成 `gap-y-4`，所见即所得。主题里大量使用 `text-muted-foreground` 这类语义化 token，换肤只动 CSS 变量，不动模板。

## shortcuts：项目级的组合类

```ts
shortcuts: {
  'flex-center': 'flex items-center justify-center'
}
```

重复出现的「圆角胶囊 + 边框 + 阴影」组合，抽成 shortcut 后模板干净很多。主题自己的 `post-preview`、`rebuilding` 等都是这么做的。

## 深浅主题

主题用 `class` 策略切换深色模式：`html.dark` 之下 CSS 变量整体换值。写自定义样式时只要用 `hsl(var(--foreground))` 这类变量，深浅主题自动适配，不用写两遍。

原子化 CSS 的争议一直存在，但对「主题定制」这个场景，它是目前迭代最快的方案。

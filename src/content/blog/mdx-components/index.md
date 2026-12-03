---
title: MDX：在文章里直接用组件
publishDate: 2026-11-12 10:00:00
description: 'Markdown 写够了怎么办？MDX 让文章里可以嵌入交互组件——LinkPreview、时间线、折叠块都能进正文。'
tags:
  - Markdown
  - 前端
language: '中文'
---

MDX = Markdown + JSX。文件扩展名从 `.md` 换成 `.mdx`，就获得了在正文里直接使用组件的能力。

## 能做什么

在正文里插入主题提供的组件，比如给一个链接生成带预览的卡片：

```mdx
import { LinkPreview } from 'astro-pure/advanced'

<LinkPreview href='https://astro.build' />
```

还有时间线、步骤条、折叠块、GitHub 卡片等，都是 `astro-pure` 导出的现成组件。

## 什么时候用

- 写教程需要**可交互**示例时
- 需要复用一段**重复出现**的内容块时
- 想在文章里嵌入表格之外的富结构（时间线、步骤）时

## 什么时候不用

纯文字的内容就留在 `.md`。MDX 增加了编译开销和心智负担，能用普通 Markdown 解决的，不要上组件。

一个实用的判断：当你发现自己在 Markdown 里反复用 HTML 标签凑结构时，就是该换 `.mdx` 的信号。

---
title: Astro 内容集合入门笔记
publishDate: 2026-11-28 10:00:00
description: 'Content Collections 是 Astro 管理结构化内容的方式：glob 加载、schema 校验、类型安全的集合读取，一篇讲清最小可用流程。'
tags:
  - 前端
  - 笔记
language: '中文'
heroImage: { src: './thumbnail.avif', color: '#B5BF9F' }
---

Astro 的内容集合（Content Collections）解决一个问题：让 Markdown / MDX 文件变成**有类型、有校验**的数据。

## 三步最小流程

1. 在 `src/content.config.ts` 里用 `defineCollection` 定义集合，`glob` loader 指定目录
2. 用 zod 写 schema：必填字段、可选字段、默认值
3. 页面里 `getCollection('blog')` 拿到全部文章，类型自动推导

## 为什么不用直接读文件系统

- schema 在**构建期**校验，frontmatter 写错字段直接报错，不用等页面渲染出来才发现
- `image()` 帮手让封面图自动走 Astro 的图片优化管线
- `slug`、日期等字段统一处理，避免每个页面各写一套解析

## 常用查询

```ts
import { getCollection } from 'astro:content'
const posts = await getCollection('blog', ({ data }) => !data.draft)
```

第二个参数是过滤函数，上面这行就排除了所有 `draft: true` 的草稿。

内容集合是 Astro 内容站的地基，理解它之后，博客、文档、标签页都只是同一个地基上的不同视图。

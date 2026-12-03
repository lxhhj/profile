---
title: 用 Pagefind 给静态站加全站搜索
publishDate: 2026-11-26 10:00:00
description: '不需要后端服务，静态站也能有毫秒级全站搜索：Pagefind 的构建期索引原理与接入要点。'
tags:
  - 工具
  - 前端
language: '中文'
heroImage: { src: './thumbnail.avif', color: '#A9C2B8' }
---

静态站做搜索，传统思路是接一个外部服务（Algolia 之类），或者构建期生成一份巨大的 JSON 让前端暴力搜。Pagefind 走了第三条路，也是目前体验最好的一条。

## 原理

Pagefind 在**构建后**扫描 dist 目录的 HTML，按区块切分文本，生成分片索引。搜索时浏览器只按需加载命中的分片，几百篇文章的站点，一次搜索通常只拉几十 KB。

## 接入要点

- 构建后跑 `pagefind --site dist`，索引文件进 dist 一起发布
- 用 `data-pagefind-body` 标记哪些区块参与索引，避免把导航、页脚也搜进去
- 中文内容开箱可用，分词按 Unicode 处理，无需额外配置

## 注意

Pagefind 要求页面是**预渲染**的静态 HTML——SSR 输出的页面没法被构建期扫描。这也是本站保持 `output: 'static'` 的原因之一。

搜索框按下 `Ctrl + K` 试试，本站的搜索就是它。

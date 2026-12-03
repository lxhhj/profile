---
title: 站点搭建记：从 Vue 作品集到 Astro 内容站
publishDate: 2026-11-30 13:00:00
description: '把个人产品空间从单页作品集升级为内容站：选型 Astro、接入 astro-theme-pure 主题的过程与踩坑记录。'
tags:
  - 构建日志
  - 随笔
pin: true
language: '中文'
heroImage: { src: './thumbnail.avif', color: '#C9BCA4' }
---

个人产品空间的第一阶段是一个 Vue 3 单页应用作品集——三个页面、一些动画、一个 WebGL 丝绸背景。它解决「我是谁」的问题，但没有解决「我写了什么」的问题。

## 为什么换 Astro

内容站的核心是写作，而不是交互。Vue 适合做应用，但对「一篇 Markdown 变成一个页面」这件事，需要自己接一堆轮子。Astro 的内容集合（Content Collections）把这件事变成了声明式配置：定义 schema，扔进 Markdown，剩下交给构建。

## 为什么是 astro-theme-pure

选主题看了三条：**代码可读**（出问题能自己改）、**功能完整**（搜索、RSS、标签、归档开箱即用）、**样式克制**（不抢内容的风头）。astro-theme-pure 三条都符合，Unocss + Tailwind 语法写样式也顺手。

## 踩过的坑

- Windows 下 pnpm 的 node_modules 是绝对路径 junction，项目目录改名后要重新 `pnpm install`
- 主题包内部引用了一些未声明的传递依赖，需要 `.npmrc` 里 `shamefully-hoist=true`
- GitHub Pages 的自定义域名在更换后要重新检查 HTTPS 证书状态

## 接下来

把占位内容逐步替换成真实的项目与文章，让这个空间长出真正的血肉。

---
title: GitHub Pages 部署静态站点的完整流程
publishDate: 2026-11-24 09:00:00
description: '从 push 到上线：GitHub Actions 构建、Pages 绑定、自定义域名与 HTTPS 强制的完整检查清单。'
tags:
  - 部署
  - 笔记
language: '中文'
---

静态站托管，GitHub Pages 依然是最省心的免费方案之一。把流程整理成清单，下次部署照着走一遍就行。

## 标准流程

1. 仓库里放一个 workflow：push 到 main 时构建，产物用 `actions/deploy-pages` 发布
2. Settings → Pages 里把 Source 设为 GitHub Actions
3. 构建产物里放一个 `CNAME` 文件（内容是自定义域名），每次部署都会生效
4. SPA 或 Astro 的动态路由需要把 `index.html` 复制一份为 `404.html` 作回退

## 自定义域名 checklist

- DNS：A 记录 `@` 指向 `185.199.108-111.153` 四个 IP，或 CNAME 指向 `<user>.github.io`
- 仓库 Pages 设置里填自定义域名，等证书签发后**手动重新打开 Enforce HTTPS**
- 坑：修改域名时发起的 Pages PUT 请求如果不带 `https_enforced` 字段，强制 HTTPS 会被静默重置为 false

## 深链返回 404 状态码

Pages 的 404 回退方案里，深链接虽然返回正确内容，但 HTTP 状态码是 404。对搜索引擎不友好，但对个人站影响有限，属正常现象。

部署这件事，第一次走通之后，剩下的就只是 push 了。

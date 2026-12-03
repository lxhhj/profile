---
title: 域名解析与 HTTPS 证书小记
publishDate: 2026-11-20 10:00:00
description: 'A 记录、CNAME、CAA、证书签发——把域名背后那些一次配好就再也不看的东西，整理成一篇速查。'
tags:
  - 随笔
  - 网络
language: '中文'
heroImage: { src: './thumbnail.avif', color: '#BFC9CF' }
---

域名是站点最外层的一环，配好之后基本无感，但出问题时排查链条很长。记一笔，免得下次从头查。

## 常见记录类型

- **A 记录**：域名 → IPv4 地址。GitHub Pages 是 `185.199.108.153` 到 `185.199.111.153` 四个
- **CNAME**：域名 → 另一个域名。子域（如 `gispro.lxhhj.bond`）用它指向 `<user>.github.io`
- **CAA**：声明允许给本域名签发证书的 CA。没配过 CAA 时排查证书问题可以顺手看看这里

## 证书与 HTTPS 强制

GitHub Pages 的证书由 Let's Encrypt 自动签发，绑定自定义域名后几分钟内完成。http → https 的 301 重定向在边缘节点生效，通常几分钟内全网生效。

## 排查顺序

1. `dig` 或 `nslookup` 确认解析已生效（本地 DNS 有缓存，换 8.8.8.8 验证）
2. `curl -I` 看状态码与跳转链
3. 检查 Pages 设置里域名的 DNS check 状态

域名这东西，配置五分钟，排查两小时。记录越全，那两小时越短。

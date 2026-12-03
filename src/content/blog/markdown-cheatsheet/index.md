---
title: Markdown 写作速查手册
publishDate: 2026-11-15 14:00:00
description: '写博客最常用的 Markdown 语法一页速查：标题、列表、代码块、表格、引用与脚注。'
tags:
  - Markdown
  - 工具
language: '中文'
heroImage: { src: './thumbnail.avif', color: '#C4B49A' }
---

## 标题与段落

```markdown
# 一级标题

## 二级标题

正文段落之间空一行。
```

## 强调

_斜体_ 与 **粗体**，可以嵌套成 **_粗斜体_**。行内代码用反引号：`const x = 1`。

## 列表

- 无序列表项
- 另一项
  1. 有序子项
  2. 编号自动递增

## 代码块

````markdown
```ts
export function greet(name: string): string {
  return `Hello, ${name}`
}
```
````

语言标注会触发语法高亮，本站用的是 Shiki。

## 表格

| 语法   | 用途     |
| ------ | -------- |
| `[]()` | 链接     |
| `![]()` | 图片    |

## 引用与脚注

> 引用块适合放转述与补充说明。

脚注的写法是 `[^1]`，在文末定义内容。

## 任务清单

- [x] 搭好站点
- [ ] 持续写作

就这些。掌握以上语法，足够写好 99% 的博客文章。

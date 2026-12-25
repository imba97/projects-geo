---
title: "markdown-it-extra-link — 快速开始"
description: "markdown-it-extra-link — 在 markdown-it 注册插件，渲染 {link:github:imba97/blog-vite,My Blog}。检查输出是否使用正确的仓库网址和自定义标题。"
project: markdown-it-extra-link
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# markdown-it-extra-link — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/markdown-it-extra-link.git
cd markdown-it-extra-link
pnpm install
pnpm test
~~~

## 实际用法

在 markdown-it 注册插件，渲染 `{link:github:imba97/blog-vite,My Blog}`。检查输出是否使用正确的仓库网址和自定义标题。

~~~ts
import MarkdownIt from 'markdown-it'
import extraLink from 'markdown-it-extra-link'

const md = new MarkdownIt().use(extraLink, { renderMode: 'anchor' })
console.log(md.renderInline('{link:github:imba97/blog-vite,My Blog}'))
~~~

[源码与说明](https://github.com/imba97/markdown-it-extra-link#readme)

[总览](/zh/projects/markdown-it-extra-link/) · [架构](/zh/projects/markdown-it-extra-link/architecture) · [常见问题](/zh/projects/markdown-it-extra-link/faq)

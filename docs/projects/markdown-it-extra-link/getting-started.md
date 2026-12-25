---
title: "markdown-it-extra-link — Getting started"
description: "markdown-it-extra-link — Register the plugin with markdown-it and render {link:github:imba97/blog-vite,My Blog}. Check that the output uses the repository URL and the supplied label."
project: markdown-it-extra-link
type: getting-started
lang: en
updated: 2026-12-25
---

# markdown-it-extra-link — Getting started

## Work from source

~~~bash
git clone https://github.com/imba97/markdown-it-extra-link.git
cd markdown-it-extra-link
pnpm install
pnpm test
~~~

## Try it in practice

Register the plugin with markdown-it and render `{link:github:imba97/blog-vite,My Blog}`. Check that the output uses the repository URL and the supplied label.

~~~ts
import MarkdownIt from 'markdown-it'
import extraLink from 'markdown-it-extra-link'

const md = new MarkdownIt().use(extraLink, { renderMode: 'anchor' })
console.log(md.renderInline('{link:github:imba97/blog-vite,My Blog}'))
~~~

[Source and README](https://github.com/imba97/markdown-it-extra-link#readme)

[Overview](/projects/markdown-it-extra-link/) · [Architecture](/projects/markdown-it-extra-link/architecture) · [FAQ](/projects/markdown-it-extra-link/faq)

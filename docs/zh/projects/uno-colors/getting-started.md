---
title: "uno-colors — 快速开始"
description: "uno-colors — 安装开发依赖 uno-colors。在 uno.config.ts 中将 theme.colors 设为 unoColors({ primary: '#64cc96' })，查看生成色阶。"
project: uno-colors
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# uno-colors — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/uno-colors.git
cd uno-colors
pnpm install
pnpm test
~~~

## 实际用法

安装开发依赖 `uno-colors`。在 `uno.config.ts` 中将 `theme.colors` 设为 `unoColors({ primary: '#64cc96' })`，查看生成色阶。

~~~ts
import { defineConfig } from 'unocss'
import { unoColors } from 'uno-colors'

export default defineConfig({
  theme: {
    colors: unoColors({ primary: '#64cc96' })
  }
})
~~~

[源码与说明](https://github.com/imba97/uno-colors#readme)

[总览](/zh/projects/uno-colors/) · [架构](/zh/projects/uno-colors/architecture) · [常见问题](/zh/projects/uno-colors/faq)

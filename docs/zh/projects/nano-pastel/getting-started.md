---
title: "nano-pastel — 快速开始"
description: "nano-pastel — 安装 nano-pastel 并导入 pastelsFor。运行 pastelsFor(['one', 'two'])，再传入第二个参数 { strategy: 'hash' } 比较结果。"
project: nano-pastel
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# nano-pastel — 快速开始

## 从源码运行

~~~bash
git clone https://github.com/imba97/nano-pastel.git
cd nano-pastel
pnpm install
pnpm test
~~~

## 实际用法

安装 `nano-pastel` 并导入 `pastelsFor`。运行 `pastelsFor(['one', 'two'])`，再传入第二个参数 `{ strategy: 'hash' }` 比较结果。

~~~ts
import { pastelsFor } from 'nano-pastel'

const keys = ['design', 'engineering']
const colors = pastelsFor(keys, { strategy: 'hash' })
console.log(colors.design)
~~~

[源码与说明](https://github.com/imba97/nano-pastel#readme)

[总览](/zh/projects/nano-pastel/) · [架构](/zh/projects/nano-pastel/architecture) · [常见问题](/zh/projects/nano-pastel/faq)

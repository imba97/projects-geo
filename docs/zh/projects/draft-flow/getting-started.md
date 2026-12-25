---
title: "Draft Flow — 快速开始"
description: "无凭据检查 Draft Flow 项目，并按需使用文本模型生成本地文章预览。"
project: draft-flow
type: getting-started
lang: zh-CN
updated: 2026-12-25
---

# Draft Flow — 快速开始

## 先检查源码

使用 Node.js 22.14 或以上版本和项目指定的 pnpm。

~~~bash
git clone https://github.com/imba97/draft-flow.git
cd draft-flow
pnpm install --frozen-lockfile
pnpm check
pnpm dev --help
~~~

检查涵盖 TypeScript、ESLint 和 Vitest，无需真实服务凭据。

## 可选的模型预览

在本地 `.env.ai` 填写 `AI_TEXT_PROVIDER`、`AI_TEXT_MODEL`、`AI_API_KEY`。预览会将来源节选、创作要求和稿件发送给配置的文本模型，可能产生费用。请使用公开材料。

~~~bash
pnpm dev doctor ai
pnpm dev preview --topic flash-debug
~~~

第一条命令在本地检查是否缺少配置。第二条命令输出 `out/` 下的 `preview.html` 路径。打开后可查看文章、讨论和审核意见。预览只生成本地文件，不投递到微信草稿箱。

[总览](/zh/projects/draft-flow/) · [架构](/zh/projects/draft-flow/architecture) · [常见问题](/zh/projects/draft-flow/faq) · [源码](https://github.com/imba97/draft-flow)

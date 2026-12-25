---
title: "bilibili-toy-starter — 快速开始"
description: "运行 Bilibili Toy 签到示例，检查本地状态和生产构建。"
project: bilibili-toy-starter
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# bilibili-toy-starter — 快速开始

使用 Node.js 22.13 及以上的 22.x、24.x 或 26 及以上版本。pnpm 版本见 `package.json`。

~~~bash
git clone https://github.com/imba97/bilibili-toy-starter.git
cd bilibili-toy-starter
pnpm install
pnpm dev
~~~

打开 Vite 输出的地址，通常是 `http://localhost:5173`。使用示例用户登录、签到，再打开排行榜。刷新页面检查本地状态是否保留。

## 验证应用

~~~bash
pnpm check
pnpm test
pnpm build
~~~

上述步骤在本地生成 `dist/` 目录。提交审核需要另外操作。

## 验证分享与更新预览

签到后打开分享卡片，核对日期和累计天数。网页和预览环境可以保存图片，B 站 App 正式容器会调用原生分享面板。

已安装官方 CLI 时可用 `toy upgrade` 更新。首次创建用 `pnpm toy:login` 和 `pnpm toy:publish`。已有作品运行 `pnpm toy:update <id>`，把占位符替换为作品 ID，打开返回的 `preview_url` 检查效果。

[总览](/zh/projects/bilibili-toy-starter/) · [架构](/zh/projects/bilibili-toy-starter/architecture) · [常见问题](/zh/projects/bilibili-toy-starter/faq) · [源码](https://github.com/imba97/bilibili-toy-starter)

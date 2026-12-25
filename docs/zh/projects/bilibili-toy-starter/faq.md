---
title: "bilibili-toy-starter — 常见问题"
description: "说明 Toy 预览数据、首次创建和通过 GitHub Actions 自动送审的区别。"
project: bilibili-toy-starter
type: faq
lang: zh-CN
updated: 2026-12-25
---

# bilibili-toy-starter — 常见问题

## 为什么预览链接里是示例成绩？

脚手架在本地开发和 Toy 预览链接中都启用应用的模拟处理器。平台成绩需要在正式容器中查看。

## 第一次创建 Toy 能直接推送标签吗？

[发布工作流](https://github.com/imba97/bilibili-toy-starter/blob/main/.github/workflows/release.yaml)用于更新已有 Toy。首次创建请按 README 中的 Toy CLI 登录与预览流程操作。

## 推送版本标签后会发生什么？

在仓库 Secrets 中配置 `TOY_ID` 和 `TOY_SESSION_TOKEN` 后，推送 `v*` 标签会触发测试和构建，随后将更新提交给平台审核。部署令牌只放在 CI 中。上线时间由平台审核结果决定。

[总览](/zh/projects/bilibili-toy-starter/) · [快速开始](/zh/projects/bilibili-toy-starter/getting-started) · [架构](/zh/projects/bilibili-toy-starter/architecture) · [源码](https://github.com/imba97/bilibili-toy-starter)

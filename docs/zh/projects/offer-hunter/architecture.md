---
title: "Offer Hunter — 架构"
description: "Offer Hunter — 站点适配器提取职位信息。扩展用 IndexedDB 保存本地状态，并将相关文本交给配置的模型服务分析。"
project: offer-hunter
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# Offer Hunter — 架构

站点适配器提取职位信息。扩展用 IndexedDB 保存本地状态，并将相关文本交给配置的模型服务分析。

## 数据流

~~~text
岗位描述与简历
  ↓
站点适配器与模型服务
  ↓
匹配分析与打招呼草稿
~~~

[源码与说明](https://github.com/imba97/offer-hunter#readme) · [项目文档](https://github.com/imba97/offer-hunter/tree/main/docs)

[总览](/zh/projects/offer-hunter/) · [快速开始](/zh/projects/offer-hunter/getting-started) · [常见问题](/zh/projects/offer-hunter/faq)

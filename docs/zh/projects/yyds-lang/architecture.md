---
title: "yyds-lang — 架构"
description: "yyds-lang — 解析器按 docs/ast-contract.md 生成语法树。语义分析和语言服务包据此提供诊断与编辑支持。工作区还包含格式化工具和 TextMate 语法。"
project: yyds-lang
type: architecture
lang: zh-CN
updated: 2026-12-25
---

# yyds-lang — 架构

解析器按 `docs/ast-contract.md` 生成语法树。语义分析和语言服务包据此提供诊断与编辑支持。工作区还包含格式化工具和 TextMate 语法。

## 数据流

~~~text
YYDS 源码
  ↓
词法分析、语法解析与语义分析
  ↓
诊断与编辑器信息
~~~

[源码与说明](https://github.com/yyds-lang/yyds#readme) · [项目文档](https://github.com/yyds-lang/yyds/tree/main/docs)

[总览](/zh/projects/yyds-lang/) · [快速开始](/zh/projects/yyds-lang/getting-started) · [常见问题](/zh/projects/yyds-lang/faq)

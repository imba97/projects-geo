---
title: "yyds-lang — Architecture"
description: "yyds-lang — The parser produces the syntax tree specified in docs/ast-contract.md. The semantic and language-service packages use it for diagnostics and editing. The workspace also includes a formatter and TextMate grammar."
project: yyds-lang
type: architecture
lang: en
updated: 2026-12-25
---

# yyds-lang — Architecture

The parser produces the syntax tree specified in `docs/ast-contract.md`. The semantic and language-service packages use it for diagnostics and editing. The workspace also includes a formatter and TextMate grammar.

## Data flow

~~~text
YYDS source
  ↓
Lexer, parser and semantic analysis
  ↓
Diagnostics and editor information
~~~

[Source and README](https://github.com/yyds-lang/yyds#readme) · [Documentation](https://github.com/yyds-lang/yyds/tree/main/docs)

[Overview](/projects/yyds-lang/) · [Getting started](/projects/yyds-lang/getting-started) · [FAQ](/projects/yyds-lang/faq)

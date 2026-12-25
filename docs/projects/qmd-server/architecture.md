---
title: "qmd-server — Architecture"
description: "How the local qmd-server prototype converts requests to qmd commands and limits search results."
project: qmd-server
type: architecture
lang: en
updated: 2026-12-25
---

# qmd-server — Architecture

The Node.js listener forwards requests to H3. `/search` invokes `qmd query` for hybrid search. `/simple` invokes `qmd search` for keyword search.

The adapter reads the executable location from `QMD_PATH`. It passes the query and result limit as arguments, then converts nonempty lines into ranked entries. The local implementation limits the command to 30 seconds.

[Overview](/projects/qmd-server/) · [Getting started](/projects/qmd-server/getting-started) · [FAQ](/projects/qmd-server/faq)

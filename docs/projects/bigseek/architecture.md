---
title: "bigseek — Architecture"
description: "bigseek — The Rust builder records bigram postings in a binary index. A compatible WebAssembly runtime can query that file in a browser without sending each query to a server."
project: bigseek
type: architecture
lang: en
updated: 2026-12-25
---

# bigseek — Architecture

The Rust builder records bigram postings in a binary index. A compatible WebAssembly runtime can query that file in a browser without sending each query to a server.

## Data flow

~~~text
Markdown or JSON documents
  ↓
Native tokenizer and index builder
  ↓
Portable search.idx file
~~~

[Source and README](https://github.com/imba97/bigseek#readme)

[Overview](/projects/bigseek/) · [Getting started](/projects/bigseek/getting-started) · [FAQ](/projects/bigseek/faq)

---
title: "flash-tunnel-docs Architecture"
description: "How the VitePress site keeps its two locales in sync and deploys to GitHub Pages."
project: flash-tunnel-docs
type: architecture
lang: en
updated: 2026-11-19
---

# flash-tunnel-docs Architecture

The `docs/` directory contains the English pages. Their Simplified Chinese counterparts live under `docs/zh/` and follow the same routes. A shared VitePress theme provides navigation, local search, and language switching.

TypeScript scripts check locale parity and the generated pages' links, assets, and canonical URLs. GitHub Actions builds the static files and publishes them through GitHub Pages.

[Overview](/projects/flash-tunnel-docs/) · [Getting started](/projects/flash-tunnel-docs/getting-started) · [FAQ](/projects/flash-tunnel-docs/faq)

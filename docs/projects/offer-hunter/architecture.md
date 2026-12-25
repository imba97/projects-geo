---
title: "Offer Hunter — Architecture"
description: "Offer Hunter — Site adapters extract the posting. The extension uses IndexedDB for local state and passes the relevant text to the configured provider for analysis."
project: offer-hunter
type: architecture
lang: en
updated: 2026-12-25
---

# Offer Hunter — Architecture

Site adapters extract the posting. The extension uses IndexedDB for local state and passes the relevant text to the configured provider for analysis.

## Data flow

~~~text
Job description and résumé
  ↓
Site adapter and model provider
  ↓
Match analysis and outreach draft
~~~

[Source and README](https://github.com/imba97/offer-hunter#readme) · [Documentation](https://github.com/imba97/offer-hunter/tree/main/docs)

[Overview](/projects/offer-hunter/) · [Getting started](/projects/offer-hunter/getting-started) · [FAQ](/projects/offer-hunter/faq)

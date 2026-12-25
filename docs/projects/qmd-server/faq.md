---
title: "qmd-server — FAQ"
description: "Answers about local qmd-server query limits and health checks."
project: qmd-server
type: faq
lang: en
updated: 2026-12-25
---

# qmd-server — FAQ

## How many entries can a request return?

The default `limit` is 10. The adapter caps the requested limit at 100.

## Why can a search fail when health succeeds?

The health handler returns a fixed response. Check the executable path, the index available to the service account and the command timeout.

[Overview](/projects/qmd-server/) · [Getting started](/projects/qmd-server/getting-started) · [Architecture](/projects/qmd-server/architecture)

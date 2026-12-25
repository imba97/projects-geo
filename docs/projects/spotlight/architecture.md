---
title: "Spotlight — Architecture"
description: "Spotlight — The overlay dims the surrounding screen. The highlighted area passes clicks to the application underneath. A scene file can describe several steps."
project: spotlight
type: architecture
lang: en
updated: 2026-12-25
---

# Spotlight — Architecture

The overlay dims the surrounding screen. The highlighted area passes clicks to the application underneath. A scene file can describe several steps.

## Data flow

~~~text
Capture ID and rectangle
  ↓
Native overlay and step controller
  ↓
Highlight with a clickable target
~~~

## Local development preview (unreleased)

Custom `buttons` can carry a label, value and action. The prototype exposes the most recent choice through `status.last_action`.

[Source and README](https://github.com/imba97/spotlight#readme)

[Overview](/projects/spotlight/) · [Getting started](/projects/spotlight/getting-started) · [FAQ](/projects/spotlight/faq)

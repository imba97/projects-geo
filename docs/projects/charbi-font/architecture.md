---
title: "charbi-font — Architecture"
description: "charbi-font — The scanner collects characters from matched files. The builder subsets the selected fonts and can publish versioned assets to a CDN."
project: charbi-font
type: architecture
lang: en
updated: 2026-12-25
---

# charbi-font — Architecture

The scanner collects characters from matched files. The builder subsets the selected fonts and can publish versioned assets to a CDN.

## Data flow

~~~text
Source files and font faces
  ↓
Character collection and subsetting
  ↓
Smaller font assets per weight
~~~

[Source and README](https://github.com/imba97/charbi-font#readme)

[Overview](/projects/charbi-font/) · [Getting started](/projects/charbi-font/getting-started) · [FAQ](/projects/charbi-font/faq)

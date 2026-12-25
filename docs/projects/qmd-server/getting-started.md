---
title: "qmd-server — Getting started"
description: "Check an existing local qmd-server instance via its health and keyword search endpoints."
project: qmd-server
type: getting-started
lang: en
updated: 2026-12-25
---

# qmd-server — Getting started

These checks require an existing local instance with a configured qmd executable and index. There is currently no verified public checkout. The default port is 3000.

~~~bash
curl "http://127.0.0.1:3000/health"
curl "http://127.0.0.1:3000/simple?q=example&limit=5"
~~~

Use a keyword present in your own index. A health response alone cannot confirm that the qmd process is working.

[Overview](/projects/qmd-server/) · [Architecture](/projects/qmd-server/architecture) · [FAQ](/projects/qmd-server/faq)

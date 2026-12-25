---
title: "ci-kit — Getting started"
description: "Generate a local changelog from two Git tags before wiring a release job."
project: ci-kit
type: getting-started
lang: en
updated: 2026-12-26
---

# ci-kit — Getting started

Run in a checkout with both tags and the commits between them. Replace the example tags with two versions from your repository and choose an unused output path.

~~~bash
git tag --list
npx @ci-kit/core changelog --from v1.0.4 --to v1.0.5 --out notes.md
~~~

Read `notes.md` alongside `git log --oneline v1.0.4..v1.0.5`. This step writes a file locally. Publishing a release requires a separate provider step.

[Overview](/projects/ci-kit/) · [Architecture](/projects/ci-kit/architecture) · [FAQ](/projects/ci-kit/faq) · [Source](https://github.com/cikit-js/ci-kit)

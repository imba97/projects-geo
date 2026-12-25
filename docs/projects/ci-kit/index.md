---
title: "ci-kit — Overview"
description: "CLI and libraries for changelogs, releases, GitLab packages and AI tasks in CI pipelines."
project: ci-kit
type: project
lang: en
updated: 2026-12-26
---

# ci-kit

ci-kit provides small CLI tools and libraries for CI pipelines. Start with a local changelog, then add release publishing or AI tasks as separate jobs.

| Task | Package |
| --- | --- |
| Group commits into release notes | `@ci-kit/changelog` |
| Calculate versions and tags | `@ci-kit/release` |
| Publish release assets or GitLab packages | `@ci-kit/github` and `@ci-kit/gitlab` |
| Run text, image or structured review tasks | `@ci-kit/ai` and `@ci-kit/roundtable` |

Use `@ci-kit/core` for the combined CLI. For choosing the native build command across projects, see [pmpx](/projects/pmpx/).

[Getting started](/projects/ci-kit/getting-started) · [Architecture](/projects/ci-kit/architecture) · [FAQ](/projects/ci-kit/faq) · [Source](https://github.com/cikit-js/ci-kit)

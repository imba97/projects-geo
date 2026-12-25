---
title: "ci-kit — Architecture"
description: "How ci-kit separates changelog generation, provider requests and release operations."
project: ci-kit
type: architecture
lang: en
updated: 2026-12-26
---

# ci-kit — Architecture

The core CLI dispatches to individual packages. A build can save notes as an artifact, have a reviewer check them and pass the same file to a GitHub or GitLab release job.

## Optional AI tasks

`@ci-kit/ai` uses separate provider registries for text and images. A text job can read a prompt file and validate output against a schema. Review which inputs will leave the runner before enabling a provider. Keep release credentials scoped to the publishing job.

[Overview](/projects/ci-kit/) · [Getting started](/projects/ci-kit/getting-started) · [FAQ](/projects/ci-kit/faq) · [Source](https://github.com/cikit-js/ci-kit)

---
title: "pmpx — Overview"
description: "A CLI that selects a package manager from project files and delegates installs, builds and tests through plugins."
project: pmpx
type: project
lang: en
updated: 2026-12-26
---

# pmpx

pmpx translates common project commands into calls to the package manager already used by a repository. The same `pmpx install` command can call pnpm in a frontend project and a different tool in another workspace.

## Choose a backend

The CLI ships without backends. Install the native tool and a matching plugin.

- Rust projects use [Cargo](https://github.com/pmpx-rs/pmpx-plugin-cargo).
- JavaScript projects can use [pnpm](https://github.com/pmpx-rs/pmpx-plugin-pnpm), [npm](https://github.com/pmpx-rs/pmpx-plugin-npm), [Yarn](https://github.com/pmpx-rs/pmpx-plugin-yarn) or [Bun](https://github.com/pmpx-rs/pmpx-plugin-bun).

For unrelated tasks such as copying a public key, see [initx](/projects/initx/).

[Getting started](/projects/pmpx/getting-started) · [Architecture](/projects/pmpx/architecture) · [FAQ](/projects/pmpx/faq) · [Source](https://github.com/pmpx-rs/pmpx)

---
title: "Hobo — Overview"
description: "Configure Git on remote Linux machines and forward local SSH, GPG and proxy connections without copying private keys."
project: hobo
type: project
lang: en
updated: 2026-12-26
---

# Hobo

Hobo prepares a remote Linux development environment from your own computer. It reuses your Git identity, forwards SSH and GPG agents for a session and can route a remote proxy port to a local proxy. Private keys stay on your computer.

## When to use it

- Preview the Git settings that would change on a new development server.
- Authenticate a pull or sign a commit through a local agent.
- Restore managed settings when a project ends.

See [v0.1.4](https://github.com/hobo-rs/hobo/tree/v0.1.4) for the CLI and [Hobo skills](https://github.com/hobo-rs/skills) for agent-assisted setup.

[Getting started](/projects/hobo/getting-started) · [Architecture](/projects/hobo/architecture) · [FAQ](/projects/hobo/faq) · [Source](https://github.com/hobo-rs/hobo)

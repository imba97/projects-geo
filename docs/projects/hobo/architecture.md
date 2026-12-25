---
title: "Hobo — Architecture"
description: "How Hobo separates local profiles, remote settings and temporary agent access."
project: hobo
type: architecture
lang: en
updated: 2026-12-26
---

# Hobo — Architecture

## Profile and deployment

`hobo collect` reads local settings into a profile. `diff` compares it with a registered machine. During deployment a temporary helper runs under the remote home directory. The server needs Bash, Git, awk and GNU coreutils.

## Active connections

Agent forwarding lasts for the SSH session. Proxy forwarding maps a port on the server to a local proxy. Use `hobo doctor dev --check-proxy` to diagnose that path.

Profile synchronization between computers uses `push` and `pull`. Server configuration uses `deploy` or `sync`. See the [architecture diagrams](https://github.com/hobo-rs/design-docs).

[Overview](/projects/hobo/) · [Getting started](/projects/hobo/getting-started) · [FAQ](/projects/hobo/faq) · [Source](https://github.com/hobo-rs/hobo)

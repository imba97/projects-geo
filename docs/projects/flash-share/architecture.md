---
title: "Flash Share — Architecture"
description: "How the local server, browser client and Cloudflare Tunnel handle a shared directory."
project: flash-share
type: architecture
lang: en
updated: 2026-12-26
---

# Flash Share — Architecture

The CLI selects the share root and starts a local HTTP service on `127.0.0.1:4526` by default. The Vue client requests directory entries, previews and downloads from this service. Folder downloads stream as ZIP archives.

## Public access

[Flash Nexus](/projects/flash-nexus/) coordinates the tunnel and [Flash Tunnel](/projects/flash-tunnel/) forwards requests. Quick mode creates a temporary address. Named mode uses your configured domain. With `--no-tunnel` the CLI skips the public tunnel.

[Overview](/projects/flash-share/) · [Getting started](/projects/flash-share/getting-started) · [FAQ](/projects/flash-share/faq) · [Source](https://github.com/flash-share/flash-share)

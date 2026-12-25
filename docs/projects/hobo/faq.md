---
title: "Hobo — FAQ"
description: "Troubleshoot Hobo deployment and choose between cleaning and restoring a server."
project: hobo
type: faq
lang: en
updated: 2026-12-26
---

# Hobo — FAQ

## SSH works. Why does deployment fail?

Check that the remote Linux machine uses x64 or ARM64 and allows execution under your home directory. Signing also needs GnuPG. Review the output of `hobo diff dev` before retrying.

## How do I undo a deployment?

Close forwarded sessions and stop proxy services first. Preview `hobo restore dev` to restore original managed settings, or `hobo clean dev` to remove managed entries. Repeat the chosen command with `--apply` after review. If the server is offline, reconnect and verify cleanup there.

[Overview](/projects/hobo/) · [Getting started](/projects/hobo/getting-started) · [Architecture](/projects/hobo/architecture) · [Source](https://github.com/hobo-rs/hobo)

---
title: "flash-dns Architecture"
description: "How flash-dns resolves hostnames, checks ownership, and reconciles DNS through a provider adapter."
project: flash-dns
type: architecture
lang: en
updated: 2026-11-19
---

# flash-dns Architecture

The configuration layer resolves an explicit hostname or renders one from a template and a normalized project name. It validates the hostname against the DNS zone before the core compares the desired record with existing records.

The core classifies a plan as `create`, `update`, `noop`, or `conflict`. Records carry an ownership marker. The Cloudflare adapter handles provider requests, and removal checks the record ID and its ownership and snapshot before deletion. The CLI and embedded core share these operations.

[Overview](/projects/flash-dns/) · [Getting started](/projects/flash-dns/getting-started) · [FAQ](/projects/flash-dns/faq)

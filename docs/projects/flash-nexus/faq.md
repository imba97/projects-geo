---
title: "flash-nexus FAQ"
description: "FAQ about quick and named previews, DNS zone IDs, and environment precedence."
project: flash-nexus
type: faq
lang: en
updated: 2026-12-25
---

# flash-nexus FAQ

## Which mode should I use?

Choose `quick` for a temporary `trycloudflare.com` address. Choose `named` for a hostname inside a Cloudflare zone you manage.

## Is the zone name the same as the zone ID?

No. `FLASH_NEXUS_ZONE` is a domain name such as `example.com`. `CLOUDFLARE_ZONE_ID` is Cloudflare's optional identifier for that zone. The DNS adapter can use the ID to skip the lookup.

## Which settings win?

Explicit CLI flags or SDK options take precedence, followed by `FLASH_NEXUS_*` values, supported `FLASH_TUNNEL_*` or `FLASH_DNS_*` fallbacks, and then configuration file values and defaults. Use either a full hostname or a zone and subdomain pattern when setting up a named preview.

## Why did Nexus use a different Cloudflare account from my shell?

In 0.4.1, the DNS and tunnel adapters prefer `CLOUDFLARE_*` keys from the selected environment file. The process environment supplies missing keys. The default file is `.env` in the working directory. Choose another with `--env-file`.

To discard an inherited zone ID, put `CLOUDFLARE_ZONE_ID=` in that file. The DNS adapter will look up the zone by name. This rule applies to Cloudflare credentials for the session. [Environment resolution](https://github.com/flash-nexus/flash-nexus/blob/v0.4.1/packages/core/src/session-environment.ts)

[Overview](/projects/flash-nexus/) · [Getting started](/projects/flash-nexus/getting-started) · [Architecture](/projects/flash-nexus/architecture)

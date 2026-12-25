---
title: "Sonar — Architecture"
description: "How Sonar selects server endpoints, isolates cached media by account and restores playback."
project: sonar
type: architecture
lang: en
updated: 2026-12-25
---

# Sonar — Architecture

## From a search result to playback

The ArkUI search page combines album and song queries. The protocol layer resolves requests against an active endpoint. A device may reach the same library over a LAN address at home and another address outside the network.

The player tracks queue entries, position and playback mode. When the network changes, it can retry through an available route. Switching endpoints should preserve a paused session.

## Local data

Media caches are scoped to the server and account. The automatic cache can evict files as it reaches its limit. Songs explicitly kept offline are stored separately. The offline library checks file availability before adding tracks to a playable queue.

[Endpoint handling](https://github.com/imba97/sonar/blob/main/sonar/src/main/ets/sonar/network/api/ServerAddresses.ets) · [Offline library](https://github.com/imba97/sonar/blob/main/sonar/src/main/ets/sonar/pages/OfflineSongsPage.ets)

[Overview](/projects/sonar/) · [Getting started](/projects/sonar/getting-started) · [FAQ](/projects/sonar/faq) · [Source](https://github.com/imba97/sonar)

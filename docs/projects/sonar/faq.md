---
title: "Sonar — FAQ"
description: "Answers about Sonar’s offline downloads, multiple server addresses and configuration QR codes."
project: sonar
type: faq
lang: en
updated: 2026-12-25
---

# Sonar — FAQ

## Is a recently played song available offline?

A recent play can be in the temporary cache. To keep a track, explicitly save it and check the offline library after the download completes.

## Can I combine two libraries by adding addresses?

Use additional addresses for the same server and account. They provide alternative routes to one library.

## What does a configuration QR code contain?

The [QR codec](https://github.com/imba97/sonar/blob/main/sonar/src/main/ets/sonar/settings/ServerConfigQrCodec.ets) includes server URLs, username, salt and an authentication token. Treat the code as a credential and only share it with a trusted device. Saving the password is a separate opt-in setting.

[Overview](/projects/sonar/) · [Getting started](/projects/sonar/getting-started) · [Architecture](/projects/sonar/architecture) · [Source](https://github.com/imba97/sonar)

---
title: "PicGo SFTP uploader — FAQ"
description: "PicGo SFTP uploader — Which field sets the destination directory?"
project: picgo-plugin-sftp-uploader
type: faq
lang: en
updated: 2026-12-25
---

# PicGo SFTP uploader — FAQ

## Which field sets the destination directory?

Set `uploadPath` to the remote filesystem path. Use `path` for the web-facing path and verify that the SSH user can write to the target.

## How do I check a local build?

Follow [Getting started](/projects/picgo-plugin-sftp-uploader/getting-started) to prepare the checkout, then run `pnpm build`.

[Source and README](https://github.com/imba97/picgo-plugin-sftp-uploader#readme)

[Overview](/projects/picgo-plugin-sftp-uploader/) · [Getting started](/projects/picgo-plugin-sftp-uploader/getting-started) · [Architecture](/projects/picgo-plugin-sftp-uploader/architecture)

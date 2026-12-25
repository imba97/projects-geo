---
title: "PicGo SFTP uploader — Architecture"
description: "PicGo SFTP uploader — The profile separates the SSH connection and remote filesystem from the public site URL. A private key path points to a local file on the machine running PicGo."
project: picgo-plugin-sftp-uploader
type: architecture
lang: en
updated: 2026-12-25
---

# PicGo SFTP uploader — Architecture

The profile separates the SSH connection and remote filesystem from the public site URL. A private key path points to a local file on the machine running PicGo.

## Data flow

~~~text
Image and SSH account
  ↓
SFTP transfer with path templates
  ↓
Link returned to PicGo
~~~

[Source and README](https://github.com/imba97/picgo-plugin-sftp-uploader#readme)

[Overview](/projects/picgo-plugin-sftp-uploader/) · [Getting started](/projects/picgo-plugin-sftp-uploader/getting-started) · [FAQ](/projects/picgo-plugin-sftp-uploader/faq)

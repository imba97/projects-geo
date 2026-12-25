---
title: "simple-sftp-uploader — Architecture"
description: "simple-sftp-uploader — The bundler writes the output directory before the adapter transfers files. Each bundler entry connects its lifecycle to the shared upload logic."
project: simple-sftp-uploader
type: architecture
lang: en
updated: 2026-12-25
---

# simple-sftp-uploader — Architecture

The bundler writes the output directory before the adapter transfers files. Each bundler entry connects its lifecycle to the shared upload logic.

## Data flow

~~~text
Built assets and deployment settings
  ↓
Bundler hook and SFTP client
  ↓
Files on the remote server
~~~

[Source and README](https://github.com/imba97/simple-sftp-uploader#readme)

[Overview](/projects/simple-sftp-uploader/) · [Getting started](/projects/simple-sftp-uploader/getting-started) · [FAQ](/projects/simple-sftp-uploader/faq)

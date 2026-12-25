---
title: "PicGo FTP uploader — Architecture"
description: "PicGo FTP uploader — The selected profile supplies a server and path templates. The adapter writes the file to uploadPath and combines url with path for the link."
project: picgo-plugin-ftp-uploader
type: architecture
lang: en
updated: 2026-12-25
---

# PicGo FTP uploader — Architecture

The selected profile supplies a server and path templates. The adapter writes the file to `uploadPath` and combines `url` with `path` for the link.

## Data flow

~~~text
PicGo image and server profile
  ↓
FTP upload and path expansion
  ↓
Public image URL
~~~

[Source and README](https://github.com/imba97/picgo-plugin-ftp-uploader#readme)

[Overview](/projects/picgo-plugin-ftp-uploader/) · [Getting started](/projects/picgo-plugin-ftp-uploader/getting-started) · [FAQ](/projects/picgo-plugin-ftp-uploader/faq)

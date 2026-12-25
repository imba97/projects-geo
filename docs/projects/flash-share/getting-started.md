---
title: "Flash Share — Getting started"
description: "Check a local file in the browser before creating a public sharing link."
project: flash-share
type: getting-started
lang: en
updated: 2026-12-26
---

# Flash Share — Getting started

Use Node.js 22.14 or later and pnpm. From a directory containing a test PDF, run

~~~bash
pnpm add -g flash-share
flash-share ./report.pdf --no-tunnel
~~~

Open the local URL printed by the CLI. Verify the filename, preview and download, then stop the process. To share the same file publicly, run `flash-share ./report.pdf` and send the generated link only to the intended recipients.

For a shared folder, pass the folder path explicitly. Use `--token <token>` to require a passphrase. Keep `--write` off unless recipients need to upload files.

[Overview](/projects/flash-share/) · [Architecture](/projects/flash-share/architecture) · [FAQ](/projects/flash-share/faq) · [Source](https://github.com/flash-share/flash-share)

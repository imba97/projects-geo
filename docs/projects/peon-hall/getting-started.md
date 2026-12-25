---
title: "Peon Hall — Getting started"
description: "Run the Peon Hall interface against a local Peon Burrow build."
project: peon-hall
type: getting-started
lang: en
updated: 2026-12-26
---

# Peon Hall — Getting started

For a desktop build, follow the [upstream prerequisites](https://github.com/mail-peon/peon-hall#readme) for Tauri 2, Rust and pnpm. Clone both repositories into the same parent directory. On Windows run

~~~powershell
git clone https://github.com/mail-peon/peon-burrow.git
git clone https://github.com/mail-peon/peon-hall.git
cd peon-burrow
cargo build -p peon-burrow
cd ../peon-hall
pnpm install
pwsh scripts/sync-sidecar.ps1
pnpm tauri dev
~~~

On macOS or Linux replace the PowerShell step with `./scripts/sync-sidecar.sh`. To check a running relay, start [Burrow in the foreground](/projects/peon-burrow/getting-started) in another terminal and compare the port and status.

[Overview](/projects/peon-hall/) · [Architecture](/projects/peon-hall/architecture) · [FAQ](/projects/peon-hall/faq) · [Source](https://github.com/mail-peon/peon-hall)

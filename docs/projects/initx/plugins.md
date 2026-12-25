---
title: initx plugin guide
description: Copy snippets with cp and supply environment settings to local processes or CI with env.
project: initx
type: guide
lang: en
updated: 2026-12-26
---

# initx plugin guide

## Copy paths, public keys and snippets

Install [cp](https://github.com/initx-collective/initx-plugin-cp) and start with presets that work without a remote store.

~~~bash
initx plugin add cp
ix cp cwd
ix cp ssh
ix cp gpg
~~~

`cwd` copies the working directory. `ssh` and `gpg` copy public keys. On the main branch the `ix cp` picker prioritizes recent successful copies. Use `ix cp-config setup` to connect a private GitHub repository and copy snippets by key. Files are cached under `~/.initx/cp/cache/`.

### Missing a key added on another machine?

Refresh with `ix cp --refresh` or `ix cp-config list`. If a key shares a preset name, `ix cp cwd` still selects the preset directly. Some picker and cache fixes landed after [v0.1.4](https://github.com/initx-collective/initx-plugin-cp/tree/v0.1.4). Check the installed version.

## Supply environment variables to one process

Configure a private GitHub or GitLab repository using the [env instructions](https://github.com/initx-collective/initx-plugin-env). Use `INITX_ENV_TOKEN` to supply credentials. Tokens saved in the local config file are stored in plain text.

~~~bash
pnpm add -D @initx-plugin/env
initx env list
initx env run demo -- npm test
~~~

Replace `demo` with a store name. `run` injects values into one child process. `pull` writes a local environment file and `apply` updates GitHub Actions secrets in a target repository. Check the destination first.

[Back to initx](/projects/initx/) · [Command reference](/projects/initx/reference)

---
title: "Hobo — Getting started"
description: "Preview a remote Linux configuration using an existing SSH alias before applying it."
project: hobo
type: getting-started
lang: en
updated: 2026-12-26
---

# Hobo — Getting started

Install a [Hobo release](https://github.com/hobo-rs/hobo/releases) on your computer. Configure your Git name and email. Replace `dev` with a trusted SSH alias, verify its host key and confirm that `ssh dev` works without a password prompt.

~~~bash
hobo --version
hobo collect
hobo add dev
hobo diff dev
~~~

Review the files and conflicts. If the changes match your intent, apply them and check the remaining differences.

~~~bash
hobo deploy dev --apply
hobo diff dev
hobo connect dev --no-forward
~~~

For a session that needs both agents, configure your signing key and run `hobo connect dev --agent --gpg`. Only forward to trusted servers. Remote processes can request authentication and signatures while connected.

[Overview](/projects/hobo/) · [Architecture](/projects/hobo/architecture) · [FAQ](/projects/hobo/faq) · [Source](https://github.com/hobo-rs/hobo)

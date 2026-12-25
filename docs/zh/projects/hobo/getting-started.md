---
title: "Hobo — 快速开始"
description: "使用已有 SSH 别名预览 Linux 开发机的配置差异，确认后再应用。"
project: hobo
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# Hobo — 快速开始

在自己的电脑上安装 [Hobo](https://github.com/hobo-rs/hobo/releases)，配置 Git 用户名和邮箱。把 `dev` 换成可信的 SSH 别名，核对主机密钥，确认 `ssh dev` 无需密码提示即可登录。

~~~bash
hobo --version
hobo collect
hobo add dev
hobo diff dev
~~~

检查涉及的文件与冲突。确认符合预期后应用变更，再检查剩余差异。

~~~bash
hobo deploy dev --apply
hobo diff dev
hobo connect dev --no-forward
~~~

需要同时使用两个代理时，先配置签名密钥，再运行 `hobo connect dev --agent --gpg`。仅向可信服务器转发。连接期间远端进程可以请求认证或签名。

[总览](/zh/projects/hobo/) · [架构](/zh/projects/hobo/architecture) · [常见问题](/zh/projects/hobo/faq) · [源码](https://github.com/hobo-rs/hobo)

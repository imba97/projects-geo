---
title: initx 常用插件
description: 使用 cp 复制片段，用 env 为本地进程或 CI 提供配置。
project: initx
type: guide
lang: zh-CN
updated: 2026-12-26
---

# initx 常用插件

## 复制目录、公钥和片段

安装 [cp](https://github.com/initx-collective/initx-plugin-cp) 后，先试不需要远端配置的内置项。

~~~bash
initx plugin add cp
ix cp cwd
ix cp ssh
ix cp gpg
~~~

`cwd` 复制当前目录，`ssh` 和 `gpg` 复制公钥。主分支的 `ix cp` 选择器优先显示最近成功复制的项目。使用 `ix cp-config setup` 连接私有 GitHub 仓库后，可按键名复制片段。内容会缓存在 `~/.initx/cp/cache/`。

### 另一台电脑新增的键没有出现？

运行 `ix cp --refresh` 或 `ix cp-config list` 刷新列表。同名键与预设并存时，`ix cp cwd` 仍直接选择预设。选择器和缓存修复有部分晚于 [v0.1.4](https://github.com/initx-collective/initx-plugin-cp/tree/v0.1.4)，请核对安装版本。

## 给一个进程提供环境变量

按 [env 插件说明](https://github.com/initx-collective/initx-plugin-env)配置私有 GitHub 或 GitLab 仓库。凭据可以通过 `INITX_ENV_TOKEN` 提供。本机配置文件中的令牌以明文保存。

~~~bash
pnpm add -D @initx-plugin/env
initx env list
initx env run demo -- npm test
~~~

把 `demo` 换成实际环境名。`run` 只向本次子进程注入配置。`pull` 会写入本地环境文件，`apply` 会更新指定仓库的 GitHub Actions Secrets。执行前确认目标。

[返回 initx](/zh/projects/initx/) · [命令参考](/zh/projects/initx/reference)

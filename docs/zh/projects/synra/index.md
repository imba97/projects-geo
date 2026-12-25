---
title: "Synra — 总览"
description: "在可信局域网内配对设备，通过原生插件传文件、互发文字或控制电脑快捷键。"
project: synra
type: project
lang: zh-CN
updated: 2026-12-26
---

# Synra

Synra 让可信局域网内的设备通过插件协作。手机和电脑配对后，可以分别授权插件传输数据或操作电脑。[原生应用](https://github.com/synra-rs/synra)仍在开发中，桌面端使用 Rust 和 GPUI，Android 预览版使用 Kotlin 和 Compose。

## 配对后能做什么？

| 任务 | 插件 | 使用条件 |
| --- | --- | --- |
| 互传文字、获取电脑选中的文件 | [Synra 基础插件](https://github.com/synra-rs/synra-plugin-synra) | 核对接收设备和目标插件 |
| 用手机触发电脑上的保存、撤销等快捷键 | [Hotkey](https://github.com/synra-rs/synra-plugin-hotkey) | 先把目标窗口放到前台 |
| 把手机当作触控板 | [Touchpad](https://github.com/synra-rs/synra-plugin-touchpad) | 实际指针操作仍待真机验证 |
| 开发原生插件 | [Starter](https://github.com/synra-rs/synra-plugin-starter) | 核对 SDK 与宿主版本 |

使用设备请看[官方指南](https://synra-app.dev/zh/guide/introduction)，开发和集成请看 [Rust 内核](/zh/projects/synra-core/)。

[快速开始](/zh/projects/synra/getting-started) · [架构](/zh/projects/synra/architecture) · [常见问题](/zh/projects/synra/faq) · [源码](https://github.com/synra-rs/synra)

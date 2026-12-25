---
title: "Synra — 快速开始"
description: "在 Windows 和 Android 预览版之间配对设备，验证一次文件传输。"
project: synra
type: getting-started
lang: zh-CN
updated: 2026-12-26
---

# Synra — 快速开始

## 配对和传文件

1. 在可信局域网内的两台设备上启动 Synra。选择对方设备，在接收端确认配对。配对前无需安装插件。
2. 在 Windows 审核并启用[基础插件](https://github.com/synra-rs/synra-plugin-synra)，同步到 Android 预览版，在手机确认安装。
3. 在资源管理器选中一个小型测试文件。手机打开「传文字和文件」，选择电脑，再点「获取电脑文件」。
4. 核对请求和传输进度，在插件的「我的文件」中查看副本。若要交给其他应用使用，可在 Android 上另存。

## 从源码启动桌面预览版

准备 MSVC 和 Windows SDK。在应用目录旁放置 [synra-core](https://github.com/synra-rs/synra-core)，按[联调版本表](https://github.com/synra-rs/synra/blob/main/scripts/native-revisions.ps1)选择 `core` 对应的提交。在应用仓库根目录运行

~~~powershell
cargo run --locked -p synra-desktop
~~~

手机端参阅 [Android 构建说明](https://github.com/synra-rs/synra/tree/main/android)。

[总览](/zh/projects/synra/) · [架构](/zh/projects/synra/architecture) · [常见问题](/zh/projects/synra/faq) · [源码](https://github.com/synra-rs/synra)

---
title: "flash-nexus FAQ"
description: "关于临时预览、命名预览、Zone ID 和配置优先级的常见问题。"
project: flash-nexus
type: faq
lang: zh-CN
updated: 2026-12-25
---

# flash-nexus FAQ

## 应该用哪种模式？

临时分享用 `quick`，会得到 `trycloudflare.com` 地址。需要使用 Cloudflare 上托管的自有域名时选 `named`。

## Zone 名称和 Zone ID 有什么区别？

`FLASH_NEXUS_ZONE` 填 `example.com` 这样的域名。`CLOUDFLARE_ZONE_ID` 是 Cloudflare 分配的可选标识，DNS 适配器可以用它跳过域名查询。

## 同一字段配置了多个值时选哪个？

先取显式 CLI 参数或 SDK 参数，再取 `FLASH_NEXUS_*`，然后回退到对应的 `FLASH_TUNNEL_*` 或 `FLASH_DNS_*`、配置文件和默认值。配置命名预览时，可以提供完整主机名，也可以组合 zone 与子域名模板。

## 为什么 Nexus 使用的 Cloudflare 账号和终端不同？

从 0.4.1 起，DNS 和隧道适配器优先读取选定环境文件里的 `CLOUDFLARE_*` 字段，缺少的键才从进程环境补齐。默认文件是工作目录的 `.env`，可以用 `--env-file` 指定其他文件。

若要清除继承的 Zone ID，在文件里写入 `CLOUDFLARE_ZONE_ID=`，DNS 适配器会按域名查找。这个规则适用于本次会话的 Cloudflare 凭据。参阅[环境变量解析实现](https://github.com/flash-nexus/flash-nexus/blob/v0.4.1/packages/core/src/session-environment.ts)。

[总览](/zh/projects/flash-nexus/) · [快速开始](/zh/projects/flash-nexus/getting-started) · [架构](/zh/projects/flash-nexus/architecture)

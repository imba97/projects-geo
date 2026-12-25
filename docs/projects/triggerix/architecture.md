---
title: "Triggerix — Architecture"
description: "Triggerix — @triggerix/schema builds definitions. The validator checks them before the runtime matches an event and evaluates conditions. The registry gives action names their implementations."
project: triggerix
type: architecture
lang: en
updated: 2026-12-25
---

# Triggerix — Architecture

`@triggerix/schema` builds definitions. The validator checks them before the runtime matches an event and evaluates conditions. The registry gives action names their implementations.

## Data flow

~~~text
Event, conditions and actions
  ↓
Schema validation and runtime dispatch
  ↓
Registered action calls
~~~

[Source and README](https://github.com/triggerix-collective/triggerix#readme)

[Overview](/projects/triggerix/) · [Getting started](/projects/triggerix/getting-started) · [FAQ](/projects/triggerix/faq)

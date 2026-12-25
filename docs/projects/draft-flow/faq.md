---
title: "Draft Flow — FAQ"
description: "What Draft Flow sends to WeChat, which credentials a preview needs and how to handle an incomplete review."
project: draft-flow
type: faq
lang: en
updated: 2026-12-25
---

# Draft Flow — FAQ

## Does a ledger entry mean the article is public?

A delivery date records creation of a WeChat draft. Publication is a separate editorial decision. Updating an existing WeChat draft is outside the current workflow.

## Can I skip the discussions?

Use `--no-roundtable` for a preview without the two discussions. Independent review still runs.

## What can I inspect when review fails?

Read `review.json` and the local preview. A failed review leaves the files available and returns a nonzero exit code. If evidence is missing, gather the material and start a new run.

[Overview](/projects/draft-flow/) · [Getting started](/projects/draft-flow/getting-started) · [Architecture](/projects/draft-flow/architecture) · [Source](https://github.com/imba97/draft-flow)

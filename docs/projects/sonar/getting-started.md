---
title: "Sonar — Getting started"
description: "Build Sonar with DevEco Studio, connect a Navidrome account and check offline playback."
project: sonar
type: getting-started
lang: en
updated: 2026-12-25
---

# Sonar — Getting started

## Build the HarmonyOS app

~~~bash
git clone https://github.com/imba97/sonar.git
cd sonar
~~~

Open the directory in DevEco Studio with the HarmonyOS SDK installed. The project targets HarmonyOS 6.1.1. Sync dependencies and configure local signing in the IDE using your certificate, profile and keystore. Keep signing files and passwords out of version control.

## Connect and verify

1. Run the app on a device or emulator. Enter the server base URL and account details. Start with one reachable address.
2. Search for a song you know is on the server and start playback. Add another address only if it reaches the same server.
3. Save the song from its details page. Once the download finishes, disconnect from the network and play it from Offline Songs.

[Overview](/projects/sonar/) · [Architecture](/projects/sonar/architecture) · [FAQ](/projects/sonar/faq) · [Source](https://github.com/imba97/sonar)

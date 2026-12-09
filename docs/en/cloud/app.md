---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/cloud/app.md
title: App (Android and iOS)
lastChanged: 05.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
hash: p7G2QI+q2c5ICpdiWLtPEFQoLOCNFPEjf5YBFu+qMqo=
---
# The official app

ioBroker has an official app for Android and iOS. It displays your own visualizations on your phone and connects your phone to your home installation.

- [Android](https://play.google.com/store/apps/details?id=com.iobroker.visu)
- [iOS](https://apps.apple.com/de/app/iobroker-visu/id1673095774)

Both are called **ioBroker Visu**. Since October 2026, there has been a new, native version for the iPhone that replaces the previous iOS app.

## What the app can do

- Display and operate your own interface in full screen: vis-2, vis, Lovelace and some older visualizations.
- Report device values back to ioBroker, such as the battery charge level.

## Pairing with ioBroker

The interface of the [Devices adapter](/docs/viz/devices.md) can be transferred to the app via a **QR code**: the adapter displays the code, and the app scans it. The video [Automatic visualization with the Devices adapter](https://youtu.be/C-e8j8NHdi0) shows what this looks like.

The settings of the older Android app, such as addresses for home and on the go, speech recognition and battery notifications, are described on the page [Visu App](/docs/viz/app.md).

## Report a bug

Bugs and feature requests for the app belong as an issue in the repository [ioBroker/Android-And-iPhone-Apps](https://github.com/ioBroker/Android-And-iPhone-Apps). Experiences with the iPhone app are collected in the [test thread in the forum](https://forum.iobroker.net/topic/84963/iobroker-visu-iphone-native-app).

## Access from home and on the go

Within your own network, the app connects directly to the ioBroker server. This is free and requires no registration.

When working remotely, the connection runs via the cloud, eliminating the need to open a port or configure a fixed address. This requires the **cloud** adapter and an [access license](/docs/licenses/cloud.md) . Instructions for setting up remote access can be found under ["Visualizations via the Cloud"](/docs/cloud/viz.md) .

## Further information

- [Visualizations via the cloud](/docs/cloud/viz.md)
- [Access licenses](/docs/licenses/cloud.md)
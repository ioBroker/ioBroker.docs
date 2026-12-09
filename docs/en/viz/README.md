---
title: Visualization
lastChanged: 05.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/viz/README.md
hash: JuXOsW6CA/5mHFJ3p8+Pa/kpdRCtPfnlAhtGoFgPUYo=
---
# Visualization

A visualisation is the interface that someone ultimately operates: a page in the browser or on a tablet on which rooms, devices and measured values can be seen and switched. ioBroker does not provide one itself. It is created by an adapter, and there are several of these with very different approaches.

## Two Paths

**Design it yourself.** You create pages and drag operating elements onto them, link each one to a state, and determine size, colour and behaviour. The result looks exactly the way you want it to, and the work for that falls entirely on you.

**Have it generated.** The adapter builds the interface itself, from what the system knows about the devices: from the [devices](/docs/viz/devices.md) you have set up and from the [categories](/docs/basics/enums.md). Rooms become pages, functions become groups on them. There is little to design, but a new device appears automatically in the right place as soon as it is assigned.

?> Anyone who wants to take the second path should first maintain rooms and functions. Without clean assignments the interface stays empty, regardless of which adapter is used.

## The Common Adapters

| adapter                                     | Approach           | note                                                                                                                                                                 |
| ------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[vis-2](/docs/viz/vis-2.md)**             | Design it yourself | The successor to vis and the first choice for new projects.                                                                                                          |
| **[vis](/docs/viz/vis.md)**                 | Design it yourself | The older version. Very widespread, but only still maintained.                                                                                                       |
| **[Aura](/adapters/aura)**                  | Design it yourself | A touch-friendly dashboard, built with drag and drop directly in the browser, without code. For wall tablet, phone and desktop. Since November 2026 in the `stable`. |
| **[webui](/docs/viz/webui.md)**             | Design it yourself | A standalone system built from Web Components. Powerful, but requires HTML knowledge.                                                                                |
| **[Devices adapter](/docs/viz/devices.md)** | Have it generated  | Builds the interface from the devices you have set up. The shortest route to a usable view.                                                                          |
| **[Lovelace](/docs/viz/lovelace.md)**       | Have it generated  | Brings the Home Assistant interface to ioBroker. Ready-made cards, built-in editor.                                                                                  |

Several of these can be run in parallel. This is handy when experimenting: one interface for the tablet on the wall, another for the phone.

?> With vis and vis-2 it depends less on the adapter itself than on which **widget sets** are installed. There are over thirty of them, see [Widget sets](/docs/viz/widgetsets.md).

?> The repository contains almost seventy adapters of the visualisation type, plus widget sets and icon collections. The table names the common ones that are still maintained. If you are looking for something specific, filter by the group **Visualisation** in the [Adapters](/docs/admin/adapter.md) tab. It is worth checking the date of the last release: for some well-known names it lies years back.

## What Is Needed

**A web server.** vis, vis-2 and webui do not have their own. They are served through an instance of the `web` adapter, and that is also where [login](/docs/config/login.md) is switched on. Lovelace brings its own. Aura has its own web server on port 8095 in the version in the `stable` (1.0). From 1.10, so far only in the `latest`, it runs under `/aura/` in the `web` adapter. Anyone switching must adjust bookmarks, kiosk devices and a reverse proxy. The instructions for this are in the [Aura documentation](https://hdering.github.io/ioBroker.aura/).

**Recorded values**, if charts are to be shown. A state only knows its current value. The history is supplied by `history`, `influxdb` or `sql`, and it is displayed with `echarts` or `flot`.

**Access from outside**, if the interface should not only be reachable at home. The way to do this is described under [Visualisations via the cloud](/docs/cloud/viz.md).

## Getting Started

1. Maintain rooms and functions in the [Categories](/docs/admin/enums.md) tab. This pays off with every adapter.
2. Group the states into devices in the **Devices** tab. This way the system knows what is a lamp and what is a roller shutter, and all the following steps become easier. See [Devices adapter](/docs/viz/devices.md).
3. Have the interface generated and see how far that gets you: with the devices adapter or with [Lovelace](/docs/viz/lovelace.md).
4. Only if that is not enough, design it yourself with vis-2.

This order saves a lot of work. Many installations get by without a single self-drawn page.
---
chapters: {"pages":{"en/adapterref/iobroker.vis-jqui-mfd/README.md":{"title":{"en":"ioBroker.vis-jqui-mfd"},"content":"en/adapterref/iobroker.vis-jqui-mfd/README.md"},"en/adapterref/iobroker.vis-jqui-mfd/docs/en/README.md":{"title":{"en":"jqui-mfd widgets for vis-2"},"content":"en/adapterref/iobroker.vis-jqui-mfd/docs/en/README.md"}}}
---
![Logo](admin/jqui-mfd.svg)
# ioBroker.vis-jqui-mfd

![Number of Installations](http://iobroker.live/badges/vis-jqui-mfd-installed.svg) ![Number of Installations](http://iobroker.live/badges/vis-jqui-mfd-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.vis-jqui-mfd.svg)](https://www.npmjs.com/package/iobroker.vis-jqui-mfd)
[![Downloads](https://img.shields.io/npm/dm/iobroker.vis-jqui-mfd.svg)](https://www.npmjs.com/package/iobroker.vis-jqui-mfd)

[![NPM](https://nodei.co/npm/iobroker.vis-jqui-mfd.png?downloads=true)](https://nodei.co/npm/iobroker.vis-jqui-mfd/)

## Description
jqui-mfd widget set for [ioBroker.vis](https://github.com/ioBroker/ioBroker.vis) and
[ioBroker.vis-2](https://github.com/ioBroker/ioBroker.vis-2). The widgets are buttons in the style of the jQuery UI
theme of the view with the icons of the [OpenAutomationProject](https://github.com/OpenAutomationProject/knx-uf-iconset)
for lights, sockets, shutters, awnings, valves, windows, doors, the heating and cameras.
![Screenshot](img/Demo2.png)

## vis and vis-2

The adapter ships every widget twice:

- **vis (vis-1)** uses the EJS/jQuery widget set in `widgets/jqui-mfd.html`.
- **vis-2** uses the React widget set in `widgets/vis-2-widgets-jqui-mfd/`, built from `src-widgets/`.

Both declare the same widget ids (`tplMfdLight`, `tplMfdShutterDialog`, ...) and the same attribute names, and vis-2
prefers a React widget over an EJS one. So a project made with vis keeps working after switching to vis-2 - the
widgets simply render with the React implementation, without jQuery and jQuery UI dialogs. The buttons of these
widgets are still drawn by the jQuery UI theme of the view, so they look like before. Widgets created in vis-2 follow
the theme of vis-2 instead (option "vis-2 theme").

The React widgets need vis-2 2.12.8 or newer.

## Documentation

Every widget with its settings and screenshots: [English](/#/docs/adapterref/iobroker.vis-jqui-mfd/docs/en/README.md) | [Deutsch](https://github.com/ioBroker/ioBroker.vis-jqui-mfd/blob/master/docs/de/README.md)

## Icons

The icons come from the [KNX User Forum iconset](https://github.com/OpenAutomationProject/knx-uf-iconset) by mfd and
are licensed under [CC BY-SA 3.0 DE](http://creativecommons.org/licenses/by-sa/3.0/de/).

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
## Changelog
### **WORK IN PROGRESS**
* (@GermanBluefox) Updated release-script packages and removed deprecated licenses attribute (#95)
* (@GermanBluefox) Widgets without stored width and height have the default size of 76 x 76 px again (#98)

### 1.2.0 (2026-12-02)
* (@GermanBluefox) All widgets were ported to vis-2 as React widgets, without jQuery and jQuery UI dialogs
* (@GermanBluefox) Added documentation for every vis-2 widget with screenshots (English and German)
* (@GermanBluefox) New widgets follow the vis-2 theme (option "vis-2 theme"); widgets from vis-1 keep the jQuery UI look
* (@GermanBluefox) Lamp, shutter, blind and valve are drawn as SVG for the exact value instead of 11 (5) fixed images
* (@GermanBluefox) The dialogs follow the dark theme of vis-2, can be moved and closed with Escape
* (@GermanBluefox) The slider of the dialogs writes the value once, when it is released
* (@GermanBluefox) "Auto close" 0 keeps the dialog open; before it closed after one second
* (@GermanBluefox) "Working object ID" holds the slider while the device moves - it was ignored before
* (@GermanBluefox) Icon colors also work for the switched-off lamp and do not remove own PNG icons any more
* (@GermanBluefox) "Show active background" of shutter, blind, valve and Custom10 compares with "Max" instead of 1
* (@GermanBluefox) The window with rotary handle shows the own icons per state
* (@GermanBluefox) The adapter icon is an SVG now
* (@GermanBluefox) The widget set has its own icon, label and color in the widget palette of vis-2
* (@GermanBluefox) Every widget describes itself in the palette of the vis-2 editor

### 1.1.3 (2026-01-25)
* (@GermanBluefox) Allowed installation with vis-2 without installing vis-1

### 1.1.1 (2024-01-16)
* (bluefox) Make it compatible with ioBroker.vis 2.0

### 1.0.12 (2018-06-27)
* (bluefox) Custom10-Widget and Light-Widget are fixed if the icon color used

### 1.0.11 (2018-02-18)
* (Bjoern3003) Heating widget was extended

## License
 Copyright (c) 2014-2026 hobbyquaker https://github.com/hobbyquaker, bluefox https://github.com/GermanBluefox
 MIT

The icons are licensed under [CC BY-SA 3.0 DE](http://creativecommons.org/licenses/by-sa/3.0/de/), see
`widgets/jqui-mfd/img/license.txt`.
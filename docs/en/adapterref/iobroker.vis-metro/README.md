---
chapters: {"pages":{"en/adapterref/iobroker.vis-metro/README.md":{"title":{"en":"ioBroker.vis-metro"},"content":"en/adapterref/iobroker.vis-metro/README.md"},"en/adapterref/iobroker.vis-metro/docs/en/README.md":{"title":{"en":"Metro widgets"},"content":"en/adapterref/iobroker.vis-metro/docs/en/README.md"}}}
---
![Logo](admin/metro.svg)
# ioBroker.vis-metro

![Number of Installations](http://iobroker.live/badges/vis-metro-installed.svg) ![Number of Installations](http://iobroker.live/badges/vis-metro-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.vis-metro.svg)](https://www.npmjs.com/package/iobroker.vis-metro)
[![Downloads](https://img.shields.io/npm/dm/iobroker.vis-metro.svg)](https://www.npmjs.com/package/iobroker.vis-metro)

[![NPM](https://nodei.co/npm/iobroker.vis-metro.png?downloads=true)](https://nodei.co/npm/iobroker.vis-metro/)

Metro widget sets for [ioBroker.vis](https://github.com/ioBroker/ioBroker.vis) and
[ioBroker.vis-2](https://github.com/ioBroker/ioBroker.vis-2). Widgets are styled as Windows Metro interface.
![Screenshot](img/Demo2.png)

Build with http://metroui.org.ua/.

## vis and vis-2

The adapter ships every widget twice:

- **vis (vis-1)** uses the EJS/jQuery widget set in `widgets/metro.html`.
- **vis-2** uses the React widget set in `widgets/vis-2-widgets-metro/`, built from `src-widgets/`.

Both declare the same widget ids (`tplMetroTileBool`, `tplMetroTileDimmer`, …) and the same attribute names, and
vis-2 prefers a React widget over an EJS one. So a project made with vis keeps working after switching to vis-2 -
the widgets simply render with the React implementation, which looks and behaves like the vis-1 one, without
jQuery, jQuery UI or CanJS.

The React widgets need vis-2 2.12.8 or newer. With an older vis-2 the EJS widgets are used.

## Documentation

Every widget with its settings and pictures: [English](/#/docs/adapterref/iobroker.vis-metro/docs/en/README.md) | [Deutsch](https://github.com/ioBroker/ioBroker.vis-metro/blob/master/docs/de/README.md)

## Development

- `npm run build` builds the vis-2 widget set into `widgets/vis-2-widgets-metro/`.
- `npm run check-widgets` checks the React widgets against the vis-1 templates: ids, attributes, sizes, pictures
  and translations.
- `npm run preview` opens a page with every vis-1 template next to its React widget; `npm run preview:diff`
  compares the two pixel by pixel and click by click (needs a local Chrome or Edge), and `npm run preview:images`
  renders the pictures of the palette and of the documentation.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### __WORK IN PROGRESS__
-->
## Changelog
### 1.3.1 (2026-12-20)
* (GermanBluefox) Removed the dependency on vis, the adapter works with vis or vis-2 (#86)
* (GermanBluefox) Fixed the adapter metadata reported by the repository checker: mode, localLinks, translations, license and release-script versions (#86)
* (GermanBluefox) The adapter can no longer be installed from GitHub, because the vis-2 widgets have to be built first. Install it from npm

### 1.3.0 (2026-12-02)
* (bluefox) All widgets were ported to vis-2 as React widgets; vis-2 uses them instead of the vis-1 widgets, and
  projects keep working unchanged
* (bluefox) The vis-2 palette shows a picture and a short description for every widget
* (bluefox) Added documentation for every widget with pictures (English and German)
* (bluefox) Choosing the set temperature of a heating tile fills the other states of the thermostat in vis-2 as well
* (bluefox) Corrected the German labels of the widget settings and translated the missing ones
* (bluefox) The adapter no longer requires vis; it shows a message if neither vis nor vis-2 is installed
* (bluefox) The fonts Open Sans and PT Serif Caption are shipped with the adapter and no longer loaded from Google
* (bluefox) The adapter icon is an SVG now
* (bluefox) Updated the GitHub Actions to Node.js 24 and npm trusted publishing

### 1.2.0 (2022-02-12)
* (bluefox) Updated build process

### 1.1.2 (2017-12-17)
* (bluefox) Fixed metro-string widget

### 1.1.1 (2017-05-27)
* (mctom) 2 Widgets added
* (buanet) fix tplMetroTileStateNumber

## License
 Copyright (c) 2013-2026 hobbyquaker https://github.com/hobbyquaker, bluefox https://github.com/GermanBluefox
 MIT

### Third-party fonts
Both widget sets ship these fonts unmodified, so that nothing is loaded from Google. They are used on devices
without Segoe UI and Cambria; the license texts ship next to them in `widgets/metro/fonts/` and
`widgets/vis-2-widgets-metro/fonts/`.

- Open Sans 1.10 - Regular, Light and Bold. Digitized data copyright (c) 2010-2011 Google
  Corporation, licensed under the [Apache License, Version 2.0](http://www.apache.org/licenses/LICENSE-2.0).
- PT Serif Caption 1.000W - Copyright (c) 2010 ParaType Ltd., with Reserved Font Names "PT Sans", "PT Serif" and
  "ParaType", licensed under the [SIL Open Font License, Version 1.1](https://openfontlicense.org).
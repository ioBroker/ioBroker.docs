![Logo](admin/iconAdapter.png)

# ioBroker.public-transport

[![NPM version](https://img.shields.io/npm/v/iobroker.public-transport.svg)](https://www.npmjs.com/package/iobroker.public-transport)
[![Downloads](https://img.shields.io/npm/dm/iobroker.public-transport.svg)](https://www.npmjs.com/package/iobroker.public-transport)
![Number of Installations](https://iobroker.live/badges/public-transport-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/public-transport-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.public-transport.png?downloads=true)](https://nodei.co/npm/iobroker.public-transport/)

**Tests:** ![Test and Release](https://github.com/tt-tom17/ioBroker.public-transport/workflows/Test%20and%20Release/badge.svg)

## Public Transport Adapter for ioBroker

The public-transport adapter enables seamless integration of real-time public transportation schedule information into your ioBroker smart home environment. With this adapter, you can retrieve departure times from stops of various transport operators in Germany, Austria, and other countries and use them for automation.

[🇬🇧 English documentation](https://github.com/tt-tom17/ioBroker.public-transport/wiki/en-Home)  
[🇩🇪 Deutsche Dokumentation](https://github.com/tt-tom17/ioBroker.public-transport/wiki)

## Data sources

The adapter itself does not host any timetable data — it queries the interface of the transport network you select in the settings. The terms of the respective operator apply.

The queries themselves are built with open-source clients: [hafas-client](https://github.com/public-transport/hafas-client) of the [public-transport](https://github.com/public-transport) project speaks to the HAFAS endpoints of the various operators, [motis-fptf-client](https://github.com/motis-project/motis-fptf-client) to MOTIS. Both are ISC-licensed. The EFA and TRIAS backends have no ready-made client and are implemented in the adapter itself.

<a href="https://www.vrr.de"><img src="admin/vrr-logo.svg" alt="Verkehrsverbund Rhein-Ruhr" height="70" align="left" hspace="12"></a>

**EFA – VRR:** Timetable data for the Rhine-Ruhr region is provided by the [Verkehrsverbund Rhein-Ruhr (VRR)](https://www.vrr.de) through its Open Service API. The VRR asks applications using this interface to link to www.vrr.de and to display its logo — the adapter therefore shows both in the instance settings.

<br clear="left">

**TRIAS – MobiData BW:** Timetable data for Baden-Württemberg (including VVS, KVV, naldo and DING) is provided by the [Nahverkehrsgesellschaft Baden-Württemberg (NVBW)](https://www.nvbw.de) via MobiData BW. The NVBW asks applications to credit the source as "Daten der NVBW" with a link to its website — the adapter therefore shows both in the instance settings.

> **This backend needs your own access key.** Unlike every other backend, TRIAS is accessed with an individual key (`RequestorRef`). MobiData BW issues one per user and does not allow a shared key shipped with the adapter; other TRIAS providers may handle this differently. For MobiData BW, send an informal e-mail to `mobidata-bw@nvbw.de` stating your full name, your address, a contact e-mail address and a short description of what you intend to do with the data. You will receive your key by e-mail — enter it in the instance settings under "TRIAS access key".

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (tt-tom17) fix objecttyps

### 1.6.0 (2026-12-06)
* (tt-tom17) station search: new "Nearby" tab - find stops around a point on a map instead of typing a stop name
* (tt-tom17) station search: the map accepts a click to set the centre, carries a place search and is pre-filled with the location from the ioBroker system settings; the radius is adjustable and every result shows its distance
* (tt-tom17) the radius search works with all four services (HAFAS, MOTIS, EFA and TRIAS)
* (tt-tom17) dependencies updated

### 1.5.1 (2026-11-14)
* (tt-tom17) Fix: TRIAS no longer logs an error when no departure lies within the time window (quiet stops at night) - the server answers "-100" for an empty window
* (tt-tom17) dependencies updated

### 1.5.0 (2026-11-03)
* (tt-tom17) vis widgets: new "Appearance" attributes - font size and colours can now be set per widget in the vis editor
* (tt-tom17) vis widgets: all colours and font sizes are CSS variables (--pt-*) now and can be overridden in the project or view CSS
* (tt-tom17) vis widgets: fixed the column headers standing offset from the table columns - the grid was defined twice and in em, so the smaller header font made its columns 7 % narrower
* (tt-tom17) vis widgets: the journey table had its Line column heading in English, it now reads "Linie" like the others

### 1.4.2 (2026-10-24)
* (tt-tom17) dependencies updated

### 1.4.1 (2026-09-24)
* (tt-tom17) dependencies updated
* (tt-tom17) Adaptercheck for Node.js 26 added

### 1.4.0 (2026-09-13)
* (tt-tom17) removed the "Vendo - Deutsche Bahn" client (endpoint blocked)

### 1.3.1 (2026-09-10)
* (tt-tom17) journey delay data points are now `null` instead of `-1` when the backend delivers no realtime data for that trip

## License
MIT License

Copyright (c) 2025 - 2026 tt-tom17 <tgb@kabelmail.de>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
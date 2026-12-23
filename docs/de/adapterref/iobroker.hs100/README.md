---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.hs100/README.md
title: ioBroker.hs100
hash: YkPZUxB4ikDMU9S8K9EPIYwJRMuXvDQluEO/2OHfQB0=
---
![Logo](../../../en/adapterref/iobroker.hs100/admin/hs100.png)

![Anzahl der Installationen](https://iobroker.live/badges/hs100-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.hs100.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.hs100.svg)
![NPM](https://nodei.co/npm/iobroker.hs100.png?downloads=true)

# ioBroker.hs100

\=================

## TP-Link-Adapter für ioBroker

mit Unterstützung für TP-Link-Steckdosen und -Glühbirnen

Geräte:
Steckdose HS100
Steckdose HS110
Glühbirne LBxxx

Neuere Kasa-Firmware (zum Beispiel HS100 mit Hardwareversion 4.x) antwortet nicht mehr auf Port 9999 und wird stattdessen über KLAP (HTTP, Port 80) gesteuert. Jedes Gerät hat eine Protokoll-Einstellung: Bei "Auto" wird zunächst Port 9999 versucht, und bei einer Ablehnung durch das Gerät wird auf KLAP umgeschaltet. Alternativ können Sie "Legacy" oder "KLAP" wählen. KLAP benötigt das TP-Link-Konto, mit dem das Gerät eingerichtet wurde (Haupteinstellungen). Geräte, die nie einem Konto hinzugefügt wurden, akzeptieren die Kasa-Einrichtungsanmeldung ohne dieses Konto.

---

## Changelog
### **WORK IN PROGRESS**
* (AlanSRU) Support Kasa devices that use KLAP (HTTP, port 80) instead of port 9999: per-device protocol (auto, legacy, KLAP) and an optional TP-Link account

### 3.1.0 (2026-11-27)
* (arteck) Dependencies have been updated
* (copilot) Adapter requires node.js >= 22 now
* (arteck) redesign

### 3.0.6 (2026-04-14)
* (arteck) Dependencies have been updated

### 3.0.5 (2025-05-16)
* (arteck) dependency update

### 3.0.4 (2025-04-04)
(arteck) add i18n language folder

### 3.0.3 (2025-04-02)
(arteck) correct translations

## License
The MIT License (MIT)

Copyright (c) 2014-2026 Arthur Rupp arteck@outlook.com

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.judoisoft/README.md
title: ioBroker.judoisoft
hash: YLB2QIxBJdKd+ZKMqmgfZHSWuRYVFSbzu5wVe4jUIQs=
---
![Logo](../../../en/adapterref/iobroker.judoisoft/admin/judo.png)

![Anzahl der Installationen](https://iobroker.live/badges/judoisoft-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.judoisoft.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.judoisoft.svg)
![NPM](https://nodei.co/npm/iobroker.judoisoft.png?downloads=true)

# ioBroker.judoisoft

\=================

## judoisoft-Adapter für ioBroker

Ein kleiner Auszug aus den Befehlsoptionen:

![Möglichkeiten](https://github.com/arteck/iobroker.judoisoft/blob/master/doku/datenpunkte.png)

### Geräte konfigurieren

Beim ersten Start nach einem Upgrade importiert der Adapter die vorhandenen Einstellungen in den Geräte-Manager als **Standardgerät**. Bearbeiten Sie dieses Gerät im Geräte-Manager. Seine Datenpunkte verwenden ihre bestehenden IDs, z. B. `judoisoft.0.Date` im REST-API-Modus.

Öffnen Sie bei laufender Instanz die Adaptereinstellungen, um auf den Geräte-Manager zuzugreifen. Wählen Sie **Gerät hinzufügen** und legen Sie eine stabile Geräte-ID fest, z. B. `workshop`, um Objekte wie `judoisoft.0.workshop.Date` zu erstellen. Der Geräte-Manager setzt ioBroker Admin 7.8.20 oder neuer voraus.

Jedes Gerät hat sein eigenes Abfrageintervall und eigene Zugangsdaten. Geben Sie bei einem lokalen Gerät dessen IP-Adresse oder Hostnamen ein. Aktivieren Sie **REST API** für das neue JUDO-Konnektivitätsmodul, das Basic Auth unter `http://<ip>/api/rest/...` verwendet und standardmäßig `admin` / `Connectivity` nutzt. Bei Cloud-Geräten aktivieren Sie **Cloud-Anmeldung** und geben den nullbasierten Geräteindex in Ihrem Cloud-Konto ein. Die Cloud-Anmeldung hat Vorrang, wenn beide Optionen aktiviert sind.

`judoisoft.0.info.connection` folgt dem Standardgerät, sofern eines konfiguriert ist. Andernfalls meldet er, ob ein Gerät verbunden ist. Jedes weitere Gerät meldet seine eigene Verbindung unter `judoisoft.0.<device>.info.connection`.

### MCP und Agenten-Hilfe

Der Adapter macht `common.supportedMessages.help` bekannt. Agenten wie pi-agent können `adapter_help` verwenden, um die Datenpunktpfade, Telemetrie und Steuerungen für jedes konfigurierte Gerät zu ermitteln. Skripte können dieselbe Hilfe über den ioBroker-Nachrichtenbus abfragen. Ersetzen Sie `judoisoft.0` durch die Instanz, die Sie abfragen möchten.

```javascript
sendTo('judoisoft.0', 'help', {}, response => log(response.help));
```

Die schreibgeschützte Antwort enthält eine `help`-Zeichenkette und ein `commands`-Array mit `{ command: 'help', write: false }`. Gerätesteuerungen verwenden Datenpunkt-Schreibvorgänge mit `ack: false`.

## Changelog

### **WORK IN PROGRESS**

- Manage multiple JUDO devices in one instance through ioBroker Device Manager. Each device has its own cloud, local, or REST API connection settings and polling interval.
- Import existing settings automatically as an editable default device. It keeps root-level IDs such as `judoisoft.0.Date`. Additional devices use IDs such as `judoisoft.0.workshop.Date`.
- Require ioBroker Admin 7.8.20 or newer.

### 1.1.7 (2026-09-09)
- try fix release
- Add Node.js 26 to CI test matrix - #218

### 1.1.6 (2026-09-09)
- fix #216

### 1.1.5 (2026-09-04)
- fix release

### 1.1.4 (2026-09-04)

- Add device selection for cloud connection - #194
- Fix issues detected by repository checker
- Derive `info.connection` from the active mode (local REST vs cloud) - #212
- Cloud login takes precedence over REST API when both are enabled

### 1.1.3 (2026-07-18)

- (copilot) Adapter requires node.js >= 22 now
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (@SimonFischer04) support rest-api (#143). closes #32, closes #82
- (@arteck, @SimonFischer04) (dependency) bump / cleanups
- (@SimonFischer04) Migration to ESLint 9 and @iobroker/eslint-config. #114
- (@SimonFischer04) Migrate admin config to ioBroker jsonConfig. Closes #55

### Older entries
See CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2018-2026 Arthur Rupp arteck@outlook.com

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
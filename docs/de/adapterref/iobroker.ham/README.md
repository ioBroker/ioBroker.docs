---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ham/README.md
title: ioBroker Homebridge Zubehörmanager
hash: JQf+Q1Y7efBpjIBN9/DdpKaiUAziG/SfvcvfikIwo8U=
---
![Logo](../../../en/adapterref/iobroker.ham/admin/ham.png)

![Anzahl der Installationen](https://iobroker.live/badges/ham-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.ham.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/iobroker.ham/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/ham/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.ham.svg)

# ioBroker Homebridge-Zubehörverwaltung

Verwenden Sie Homebridge-Plugins in ioBroker oder betreiben Sie eine global installierte Homebridge als ioBroker-Adapter.
Alle Datenpunkte aus Homebridge sind auch in ioBroker verfügbar und können dort ebenfalls gesteuert werden.

## Beschreibung

Dieser Adapter bietet drei verschiedene Modi:

### Standardmodus (Wrapper-Modus)

Im Standardmodus können Sie Homebridge-Plugin-Module direkt verwenden.
Eine Übersicht aller verfügbaren Plugins finden Sie auf der NPM-Webseite, indem Sie nach dem Schlüsselwort [suchen `homebridge-plugin`](https://www.npmjs.com/search?q=homebridge-plugin).

Sie fügen einfach die Liste der Module zur Adapterkonfiguration hinzu und geben die Konfiguration
im JSON-Editor an (siehe Plugin-Beschreibungen).
Danach werden alle Homebridge-Objekte auch in ioBroker erstellt, und alle beschreibbaren Objekte
können ebenfalls verändert werden.

**WICHTIG: Dieser Modus ermöglicht die Nutzung der Geräteintegrationen der bereitgestellten Homebridge-Plugins. Es wird keine "Bridge" bereitgestellt, die von der Home-App genutzt werden kann!**

Eine Liste erfolgreich getesteter Plugins mit Beispielen finden Sie hier: <https://forum.iobroker.net/viewtopic.php?f=20&t=15021>

### Local-Homebridge-Modus

Wenn Sie eine veröffentlichte Bridge verwenden möchten, die von der Home-App genutzt wird, und zusätzlich über ioBroker mit ihr interagieren und deren Daten abrufen möchten, aber noch keine Homebridge installiert haben, verwenden Sie diesen Modus.

Der Local-Modus installiert die aktuelle kompatible Version von Homebridge und betreibt sie als ioBroker-Benutzer. Die vollständige Homebridge-Konfiguration stellen Sie über ioBroker bereit.
Die Installation der Homebridge-Module erfolgt ebenfalls über ioBroker.

**WICHTIG: Bei Verwendung von Child-Bridges (neue Homebridge-Funktion seit 1.3.x) kann der Adapter NICHT auf die Daten dieser Child-Bridges zugreifen! Nur die Hauptbridge ist zugänglich!**

### Global-Homebridge-Modus

Wenn Sie Homebridge (Apple Open-Source-SmartHome) bereits global auf dem Host installiert haben, auf dem auch ioBroker läuft,
können Sie diese bestehende Homebridge-Installation nutzen und als ioBroker-Prozess starten. **In diesem Fall wird der Homebridge-Server von ioBroker gestartet.**

**WICHTIG: Stellen Sie sicher, dass der globale Dienst NICHT vom System o. Ä. gestartet wird. Der Start erfolgt ausschließlich durch ioBroker! Details zur empfohlenen Einrichtung finden Sie unten.**

**WICHTIG: Da ioBroker die Homebridge startet, erfolgt auch das Logging durch ioBroker. Sie können den Loglevel der Instanz auf silly setzen, um alle Homebridge-Logs zu sehen; andernfalls werden nur die wichtigen Meldungen angezeigt.**

Zusätzlich sind alle Datenpunkte aus Homebridge als Datenpunkte in ioBroker verfügbar und können von ioBroker aus gesteuert werden.

Damit dies funktioniert, müssen Sie den Pfad des globalen node\_modules-Ordners des Systems angeben. Diesen erhalten Sie mit **npm root -g**. Außerdem müssen Sie den Pfad des Homebridge-Konfigurationsverzeichnisses angeben (meist .homebridge im Benutzerverzeichnis).

**WICHTIG: ioBroker läuft als Benutzer "iobroker", Homebridge hingegen normalerweise als root oder als Homebridge-Benutzer (je nachdem, wie Sie es installiert haben). Sie müssen sicherstellen, dass der Benutzer iobroker auf den "Persistence"-Ordner von Homebridge zugreifen kann, da sonst Fehlermeldungen auftreten, dass die Datei nicht gespeichert werden kann (was den Adapter zum Absturz bringen kann)!**

**WICHTIG: Bei Verwendung von Child-Bridges (neue Homebridge-Funktion seit 1.3.x) kann der Adapter NICHT auf die Daten dieser Child-Bridges zugreifen! Nur die Hauptbridge ist zugänglich!**

#### Details zur Installation als globale Bridge

Dank @Anzic23 folgen hier einige Details zur idealen Einrichtung von Homebridge für den globalen Modus:

1. `sudo npm install -g --unsafe-perm homebridge homebridge-config-ui-x`
2. Installieren Sie hb-service (`sudo hb-service install --user homebridge`). Dieser Schritt ist nötig, um die erforderlichen Dateien und Verzeichnisse anzulegen.
3. Deinstallieren Sie hb-service (`sudo hb-service uninstall`).
4. Nach der Installation von Homebridge

```bash
sudo chmod 777 -R /var/lib/homebridge/
sudo chmod 777 -R /usr/lib/node_modules/homebridge
```

In ioBroker:
Globaler Homebridge-Pfad:
`/usr/lib/node_modules/homebridge`

Globaler Homebridge-Konfigurationsverzeichnispfad:
`/var/lib/homebridge`

## Folgende Plugins wurden im Standardmodus getestet

- homebridge-chamberlain v1.0.1 - Plugin für Chamberlain-Garagentoröffner mit MyQ
- homebridge-doorbird v0.0.4 - Plugin für DoorBird
- homebridge-dyson-link v2.2.2 - Dyson-Link-Geräte
- homebridge-edomoticz v2.1.11 - Ein voll ausgestattetes, aktuelles Plugin für Domoticz
- homebridge-Fibaro-HC2 v2.1.5 - Integration des Fibaro HomeCenter
- homebridge-homee v0.2.4 - Ein voll ausgestattetes, aktuelles Plugin für homee
- homebridge-ikea-tradfri-gateway v1.0.26 - Tradfri
- homebridge-noolite v0.0.29 - Noolite über USB-MTRF-64- oder МТRF-64-Module
- homebridge-platform-wemo v1.0.1 - Plattform-Plugin für Belkin WeMo
- homebridge-seasons v1.0.1 - Ein Plugin, das die aktuelle Jahreszeit anzeigt.
- homebridge-vera v0.8.2 - VeraLink ist eine Anwendung für Z-Wave-Zubehör von Vera (Node.js 8.11.3)
  ... und viele weitere

## TODO

- Tests
- Weitere Dokumentation?!
- Testen Sie, in welchen Modi ESM-Module funktionieren (ich erwarte keine)

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 6.0.1 (2026-12-24)
- (@Apollon77) Fixed: adapters that are based on this adapter (e.g. ham-wemo) work again with their own name and with `exitAfter`

### 6.0.0 (2026-12-23)
- (@Apollon77) BREAKING: Node.js 22 (>= 22.20), 24 or 26 is required, also js-controller >= 6.0.11 and Admin >= 7.6.17
- (@bluefox/@Apollon77) BREAKING: Homebridge 2.6.0 (HAP-NodeJS 2.4.0) in wrapper and local mode. Plugins must be compatible with Homebridge 2 - check your plugins for updates! Plugins that are not maintained anymore (e.g. homebridge-sun-position) may stop working.
- (@bluefox) Global mode supports Homebridge 2 installations (Homebridge 1 still works)
- (@Apollon77) Added the Ukrainian translation
- (@bluefox) Fixed: a local Homebridge in another version is updated to the Homebridge version the adapter requires
- (@bluefox) Fixed: the valid values of characteristics are written to `common.states`
- (@bluefox) Fixed: the option "Use insecure Homebridge mode" is used in global and local mode
- (@Apollon77) Wrapper mode: accessories of plugins with child bridge settings and external accessories (e.g. cameras) are available too
- (@Apollon77) Global and local mode: external accessories (e.g. cameras) are available too
- (@Apollon77) Messages of the plugins (except in child bridges) are written to the log with their level (info, warn or error), because they can contain e.g. a code for the login. Before, info messages were only visible with log level debug, and warnings and errors were not in the log.
- (@Apollon77) If Homebridge cannot start, the instance stops with an error and js-controller restarts it. Before, the instance stayed green without any function.
- (@Apollon77) When the instance stops, plugins get time to finish their work (e.g. to save data or to close connections)
- (@Apollon77) Fixed: a state does not jump back to the old value anymore after a write to a slow device
- (@Apollon77) Fixed: value changes are not lost anymore when a plugin updates an accessory directly after adding it (global and local mode)
- (@Apollon77) Fixed: an error in one accessory does not block all following accessories anymore (global and local mode)
- (@Apollon77) Fixed: the update button of the Homebridge tab updates the plugin. Before, only the version in the settings was changed. All instances share the installed plugins, so use the same version in each of them.
- (@Apollon77) Fixed: if a device rejects a value, the state gets the value of the device again
- (@Apollon77) Fixed: a value that changed to `false`, 0 or an empty text during the start is not overwritten by the older value
- (@Apollon77) Fixed: "update all modules" without additional modules does not reinstall Homebridge at every start anymore
- (@Apollon77) Fixed: after a restart during the installation of a plugin, the instance waits until npm has finished instead of starting a second npm
- (@Apollon77) Homebridge tab: if a plugin has several configuration sections, the tab asks which one to edit, and removing the plugin removes all of them
- (@Apollon77) Homebridge tab: saving does not revert changes that were made in the settings meanwhile
- (@Apollon77) Homebridge tab: an existing configuration of a plugin is found in more cases, and the tab asks if it cannot find it
- (@Apollon77) Fixed: changes that plugins make to the Homebridge configuration (e.g. a renewed login token of homebridge-ring) are kept in wrapper and local mode
- (@Apollon77) Optimize value determination on accessory initialization

### 5.3.1 (2022-09-28)
* (bluefox) Updated GUI packages

### 5.3.0 (2022-09-15)
* (Apollon77) Add option to enable Homebridge debug logging

### 5.2.4 (2022-09-15)
* (Apollon77) Prevent crash when accessing a state which is not controllable anymore

## License
The MIT License (MIT)

Copyright (c) 2018-2026 Apollon77 <ingo@fischer-ka.de>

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
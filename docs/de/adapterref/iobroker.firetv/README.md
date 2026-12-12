---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.firetv/README.md
title: ioBroker.firetv
hash: /vGNZO463TSF48H4CosdGwqZKUO4U3ATyu0Juvv5T9M=
---
![Logo](../../../en/adapterref/iobroker.firetv/admin/firetv.png)

![Anzahl der Installationen](https://iobroker.live/badges/firetv-community-installed.svg)
![Stabile Version](https://iobroker.live/badges/firetv-community-stable.svg)
![NPM-Version](https://badge.fury.io/js/iobroker.firetv.svg)
![Tests](https://img.shields.io/travis/soef/iobroker.firetv/master.svg)
![Lizenz](https://img.shields.io/badge/license-MIT-blue.svg?style=flat)
![Build-Status](https://secure.travis-ci.org/soef/iobroker.firetv.svg?branch=master)

# ioBroker.firetv

<!--
-->

Mit diesem Adapter können Sie einige Funktionen Ihres Fire TV oder Fire TV Stick steuern. Zum Beispiel:

- Ein/Aus
- Wichtige Ereignisse senden
- Senden Sie Textzeichenfolgen an Eingabefelder
- Apps starten/stoppen
- Neustart
- Shell-Befehle ausführen

## Einige Infos

Dieser Adapter nutzt Funktionen der „Android Debug Bridge“, kurz „adb“. ADB ist Bestandteil des Android Developer SDK. Da Fire TV über ein Android-Betriebssystem verfügt, kann es über ADB gesteuert werden.

## Anforderungen

Um diesen Adapter zu verwenden, müssen Sie mindestens das ADB-Paket des Android SDK installieren. Um nicht das gesamte Android SDK installieren zu müssen, sollten Sie _Minimal ADB und Fastboot_ installieren.

Suchen Sie bei Google nach „Minimal ADB und Fastboot“, um den neuesten Download-Link zu finden.

Alternativ können Sie _adbLink_ verwenden.

## Gerätemanager

Die Fire TVs einer Instanz werden im Geräte-Manager von Admin (Reiter "Devices" der Instanz) und in ioBroker.devices aufgelistet. Eine Karte zeigt an, ob das Gerät verbunden und eingeschaltet ist, und verfügt über einen Netzschalter, Play/Pause, Zurückspulen, Vorspulen, Zurück, Home sowie Aktionen, die eine App starten, Text in ein Eingabefeld auf dem Bildschirm senden, neu starten, umbenennen, deaktivieren oder das Gerät entfernen. Über der Liste starten "Find devices" und "Add device" das Hinzufügen neuer Fire TVs. Hinzufügen, Umbenennen, Deaktivieren und Entfernen ändern die Konfiguration, sodass die Instanz neu gestartet wird.

## Fernbedienungs-Widget

Die Web-Komponente `<iob-firetv-remote>` ("Fire TV remote") ist eine vollständige Fernbedienung: Ein- und Ausschalten, das Navigationskreuz mit OK, Zurück, Home, Menü, Zurückspulen, Play/Pause, Vorspulen sowie die Lautstärketasten. vis-2, ioBroker.devices, Aura und Admin bieten sie in ihren Widget-Listen an. Wählen Sie in den Einstellungen die Instanz und den Fire TV aus; die Instanz muss laufen, damit die Geräte aufgelistet werden. Die Fernbedienung passt sich der Größe ihres Felds an und steht aufrecht oder liegt nebeneinander.

## Changelog
<!-- 
    ### **WORK IN PROGRESS** 
-->
### 3.0.0 (2026-12-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (bluefox) Added the device manager: Fire TVs can be found, added, controlled and managed in the "Devices" tab of the instance
- (bluefox) Added the widget "Fire TV remote" for vis-2, devices, Aura and admin
- (bluefox) The adapter was refactored to TypeScript
- (bluefox) The configuration dialog was migrated to JSON config. The button "Find devices" adds the Fire TVs found in the network to the device list
- (bluefox) The adapter supports the compact mode now. It cannot be installed directly from GitHub anymore, only from npm
- (bluefox) Fixed: pressing a key (`keys.*`) or `swapPower` created the object `<device>.<device>` instead of resetting the pressed state
- (bluefox) Fixed: on stop, the devices were not disconnected and the device tracking was not ended
- (bluefox) Fixed: boolean states were created with an invalid `common.min`/`common.max`
- (bluefox) Fixed: `callback` in a key sequence sent an invalid shell command to the device
- (bluefox) Fixed: no connection after a reboot of the host. The adb server is started only once, devices that cannot be reached or that disappear are connected again every 30 s, and the new state `info.connection` shows whether at least one Fire TV is connected (#233)

### 2.2.0 (2026-03-07)
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (mcm1957) Dependencies have been updated

### 2.1.0 (2024-04-07) 
* (mcm1957) Adapter requires node.js 18 and js-controller >= 5 now
* (mcm1957) Dependencies have been updated

### 2.0.2 (2023-09-09) 
* (jonaskn) A crash has been fixed (#56)

### 2.0.1 (2023-09-07)
* (Grothesk242) make compatible with Node.js 18+
* (bluefox) a minimum node.js version is 16

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2016-2023 soef <soef@gmx.net> and Community developers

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
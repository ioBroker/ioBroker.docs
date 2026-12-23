---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.wifilight/README.md
title: ioBroker.wifilight
hash: avj5iYjJSXB+o2GHC2EI1iWcW7XfQsH6eCd0uXu77lE=
---
![Logo](../../../en/adapterref/iobroker.wifilight/admin/wifilight.png)

![Anzahl der Installationen](https://iobroker.live/badges/wifilight-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.wifilight.svg)
![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/iobroker.wifilight/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/wifilight/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.wifilight.svg)

# ioBroker.wifilight

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Erste Schritte

Steuern Sie WLAN-Lichtcontroller in Ihrem lokalen Netzwerk. Die aktuelle Entwicklungsversion erfordert Node.js 22.19.0 oder neuer, js-controller 6.0.11 oder neuer und Admin 7.7.22 oder neuer.

1. Verbinden Sie den Controller oder die Mi-Light-Bridge mit Ihrem Netzwerk. Reservieren Sie ihre IP-Adresse in Ihrem Router, damit die Geräte-ID stabil bleibt.
2. Installieren Sie **wifilight** in ioBroker Admin, erstellen Sie eine Instanz und öffnen Sie deren Einstellungen.
3. Wählen Sie **Geräte suchen**. Falls der Controller nicht gefunden wird, fügen Sie manuell eine Zeile hinzu. Die Suche verwendet UDP-Broadcasts, die möglicherweise keine Netzwerkgrenzen überschreiten.
4. Prüfen Sie Name, IP-Adresse, Controller-Typ und Port. Legen Sie für Geräte, die ihren Status melden, das Abfrageintervall in Sekunden fest (5-600, Standard 30).
5. Speichern Sie die Einstellungen. Erweitern Sie unter **Objekte** den Eintrag `wifilight.0` (oder Ihre Instanznummer) und wählen Sie das Gerät aus. Ein Controller mit der Adresse `192.168.1.50` verwendet beispielsweise `wifilight.0.192_168_1_50`.

| Controller-Typ in Admin         | Standardport |
| ------------------------------- | -----------: |
| LW12, LD382, LD382A, LD686, UFO |         5577 |
| MiLight, MiLightRGB, MiLightW   |         8899 |

### Einen WLAN-LED-Controller auswählen

Wenn die Modellnummer fehlt, prüfen Sie, welche App die Produktbeschreibung für die Einrichtung empfiehlt. Die Unterstützung der App **Magic Home** oder **Magic Home Pro** ist ein nützlicher Hinweis, doch Firmware und lokale Protokolle variieren. Die bloße Unterstützung einer App garantiert keine Kompatibilität mit diesem Adapter.

<img src="docs/magic-home-pro.png" width="40" alt=""> **Magic Home Pro** · [Google Play (Android)](https://play.google.com/store/apps/details?id=com.zengge.wifi) · [App Store (iOS)](https://apps.apple.com/app/id1187808229)

<img src="docs/magic-home-controller.png" width="420" alt="Example of a 12–24 V Wi-Fi RGB LED controller">

_Beispiel für einen WLAN-RGB-Controller._

## Ein Licht steuern

Die verfügbaren Datenpunkte hängen vom Controller ab. Um eine einzelne Änderung auszuprobieren, schreiben Sie `true` in `on` und setzen Sie anschließend `bri` auf `50`. Verwenden Sie beim Senden von Befehlen aus Skripten `ack: false`.

| Zustand                    | Wert oder Aktion                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `on`                       | Schalten Sie das Licht mit `true` oder `false` ein oder aus.                                                               |
| `bri`                      | Helligkeit von 0 bis 100 %.                                                                                                |
| `r`, `g`, `b`, `w`         | Setzen Sie einen Farbkanal auf einen Wert von 0 bis 255. Die übrigen Kanäle behalten ihre Werte.                           |
| `rgb`                      | RGB-Hexfarbe, zum Beispiel `#FF8000` für Orange.                                                                           |
| `trans`                    | Übergangsdauer in Zehntelsekunden. Ein Wert von `20` bedeutet zwei Sekunden.                                               |
| `refresh`                  | Schreiben Sie `true`, um eine Statusaktualisierung anzufordern. Der Adapter setzt den Datenpunkt zurück.                   |
| `reachable`, `unreachable` | Schreibgeschützte Verbindungsanzeigen. Der Wert „unbekannt“ bedeutet, dass der Adapter noch keinen bestätigten Status hat. |

### Befehle kombinieren

Schreiben Sie eine dieser Zeichenketten in den Datenpunkt `command` des Geräts. Verwenden Sie Schlüssel in Kleinbuchstaben. Sie können Zuweisungen mit Kommas oder Semikolons trennen und entweder `:` oder `=` verwenden.

| Befehl                          | Wirkung                                                          |
| ------------------------------- | ---------------------------------------------------------------- |
| `on`                            | Einschalten.                                                     |
| `{on:0}`                        | Ausschalten.                                                     |
| `r=255; g=128; b=0`             | Die RGB-Kanäle auf Orange setzen.                                |
| `red:0`                         | Rot entfernen, Grün und Blau beibehalten.                        |
| `{r:0,g:0,b:255,transition:20}` | Die RGB-Kanäle innerhalb von zwei Sekunden auf Blau überblenden. |
| `bri:50`                        | Helligkeit auf 50 % setzen.                                      |

Sie können außerdem `off` verwenden, um die RGB-Kanäle zu löschen, `w` für Weiß und `sat` für Sättigung, sofern unterstützt.

## Fehlerbehebung

- **Die Suche findet nichts.** Prüfen Sie, ob sich Adapter und Controller im selben Broadcast-Netzwerk befinden, oder geben Sie das Gerät manuell ein.
- **Das Gerät ist nicht erreichbar.** Prüfen Sie Stromversorgung, IP-Adresse, Port und Controller-Typ. Der Adapter wiederholt unterbrochene Verbindungen automatisch.
- **Es erscheinen keine Erreichbarkeitsanzeigen.** Mi-Light-Geräte stellen diese Datenpunkte nicht bereit. Prüfen Sie das Licht selbst, um zu bestätigen, dass es einen Befehl erhalten hat.

## Credits

Ursprünglich erstellt von [soef](https://github.com/soef/ioBroker.wifilight), heute von der ioBroker-Community gepflegt.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**
- (reloxx13) Added an `unreachable` indicator for devices that report reachability (#623).
- (reloxx13) Device names now follow changes to the adapter configuration (#622).
- (reloxx13) Fixed UDP error handling and broadcast timing during device discovery (#621).
- (reloxx13) Fixed crashes when changing `trans` or running JSON programs (#620).
- (reloxx13) Fixed split TCP frames, malformed MagicHome v2 messages and LW12/MiLightRGB handling (#619).
- (reloxx13) Added automatic reconnection with backoff after temporary socket errors or unexpected disconnects (#618).
- (reloxx13) Fixed startup in compact mode (#617).
- (reloxx13) Updated release tooling and dependencies, removed the unused translation dictionary and verified Node.js 22, 24 and 26 support (#630, #631, #632).
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now

### 2.0.3 (2025-01-29)
* (bluefox) Trying to reconnect after the EHOSTUNREACH error code
* (mcm1957) Dependencies have been updated

### 2.0.1 (2024-09-06)
* (bluefox) Corrected error with array comparison
* (bluefox) Added tests

### 2.0.0 (2024-09-05)
* (bluefox) The adapter was completely refactored
* (bluefox) Added compact mode
* (bluefox) JSON config GUI added

### 1.3.5 (2024-09-04)
* (bluefox) Formatting of the code

### 1.3.4 (2024-09-03)
* (bluefox) Formatting of the code

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 ioBroker Community Developers, 2019-2020 soef <soef@gmx.net>, 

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
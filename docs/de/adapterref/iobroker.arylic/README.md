---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.arylic/README.md
title: ioBroker.arylic
hash: wct/wtIvDd8lDqhGCQtZ9dRNw6tLMIj0h7NsZ32IDMY=
---
![Logo](../../../en/adapterref/iobroker.arylic/admin/arylic.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.arylic.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.arylic.svg)
![Testen und Veröffentlichen](https://github.com/schnti/ioBroker.arylic/workflows/Test%20and%20Release/badge.svg)

# ioBroker.arylic

Steuert [Arylic](https://www.arylic.com/)-Verstärker über das Netzwerk – die Einstellungen, die weder AirPlay noch die Weboberfläche bieten: eine maximale Lautstärke, Klangregelung, Eingang, LEDs, Standby.

Die Wiedergabe bleibt bei AirPlay, DLNA oder Music Assistant. Dieser Adapter spielt selbst nichts ab.

## Unterstützte Geräte

| Gerät                                                               | Status                                                             |
| ------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Arylic LA50                                                         | getestet                                                           |
| Up2Stream Mini/Pro/Amp V3, S10+ und andere LinkPlay-basierte Geräte | verwenden [ioBroker.wiim](https://github.com/KaiIOB/ioBroker.wiim) |

Der LA50 hat keine HTTP-API; er leitet einfachen Text über TCP-Port 2018 an seinen Verstärkerchip weiter, im Format der [Arylic UART API](https://developer.arylic.com/uartapi/). Geräte mit der LinkPlay-HTTP-API werden von ioBroker.wiim abgedeckt.

## Anforderungen

- Node.js 22 oder neuer
- js-controller 6.0.11 oder neuer
- admin 7.8.1 oder neuer

## Geräte finden

Ist **Geräte automatisch finden** aktiviert, lauscht der Adapter auf AirPlay-Ankündigungen (mDNS), die `manufacturer=Arylic` enthalten. Die Seriennummer ist die Objekt-ID des Geräts; das Netzwerk wird alle 5 Minuten erneut abgefragt, sodass eine neue IP-Adresse innerhalb dieser Zeit erkannt wird. Zuvor gefundene Geräte werden nach einem Neustart sofort wieder verbunden. ioBroker muss im selben Netzwerksegment liegen; bei Docker ist das Host-Netzwerk zu verwenden.

Geräte in einem anderen Subnetz können über ihre IP-Adresse eingetragen werden.

Gefundene Geräte werden in den Instanzeinstellungen und im Geräte-Manager des Admins aufgelistet, mit Verbindungsstatus, Modell, Seriennummer und Firmware.

## Staaten

Pro Gerät, unterhalb von `arylic.0.<serial>`:

| Zustand                                       | Befehl                     | Beschreibbar | Anmerkungen                                                               |
| --------------------------------------------- | -------------------------- | ------------ | ------------------------------------------------------------------------- |
| `volume`                                      | `VOL`                      | Ja           | 0–100                                                                     |
| `maxVolume`                                   | `MXV`                      | Ja           | 30–100, Obergrenze für jede Quelle; bleibt nach einem Werksreset erhalten |
| `mute`                                        | `MUT`                      | Ja           |                                                                           |
| `source`                                      | `SRC`                      | Ja           | Auswahl aus `sources`                                                     |
| `sources`                                     | `LST`                      | NEIN         | verfügbare Eingänge                                                       |
| `playing`                                     | `PLA`                      | NEIN         |                                                                           |
| `playPause`, `stop`, `next`, `previous`       | `POP`, `STP`, `NXT`, `PRE` | Taste        |                                                                           |
| `standby`                                     | `SYS:STANDBY`              | Taste        | ⚠️ siehe unten                                                            |
| `sound.bass`, `sound.mid`, `sound.treble`     | `BAS`, `MID`, `TRE`        | Ja           | −10…10 dB                                                                 |
| `sound.balance`                               | `BAL`                      | Ja           | −100…100                                                                  |
| `sound.virtualBass`                           | `VBS`                      | Ja           |                                                                           |
| `sound.eqEnabled`, `sound.eqPreset`           | `EQE`, `EQS`               | Ja           | Auswahl aus `sound.eqPresets` (`PEQ`)                                     |
| `sound.crossover`, `sound.crossoverFrequency` | `CFE`, `CFF`               | Ja           | für einen Subwoofer, 50–300 Hz                                            |
| `settings.led`                                | `LED`                      | Ja           |                                                                           |
| `settings.beep`                               | `BEP`                      | Ja           | Bestätigungston                                                           |
| `settings.name`                               | `NAM`                      | Ja           | Gerätename, zugleich der AirPlay-Name                                     |
| `settings.muteDelay`                          | `DLY`                      | Ja           | Sekunden ohne Signal, bis der Ausgang stummgeschaltet wird                |
| `settings.powerOnSource`                      | `POM`                      | Ja           | Eingang nach dem Einschalten, `NONE` = zuletzt verwendeter                |
| `settings.autoSwitch`                         | `ASW`                      | Ja           | zurück zum vorherigen Eingang wechseln                                    |
| `settings.volumeStep`                         | `VST`                      | Ja           | Schrittweite für Lautstärke lauter/leiser, 0–10                           |
| `settings.fixedVolume`                        | `VOF`                      | Ja           | feste Ausgangslautstärke, 0 = aus                                         |
| `settings.standbyOnPower`                     | `SOP`                      | Ja           | nach dem Einschalten im Standby starten                                   |
| `info.connected`                              |                            | NEIN         | TCP-Verbindung zum Gerät                                                  |
| `info.unreachable`                            |                            | NEIN         | Kehrwert von `info.connected`                                             |
| `info.ip`                                     | `IPA`                      | NEIN         |                                                                           |
| `info.ethernet`, `info.wifi`                  | `ETH`, `WIF`               | NEIN         | kabelgebundene / drahtlose Verbindung                                     |
| `info.multiroomChannel`, `info.multiroomMode` | `CHN`, `MRM`               | NEIN         |                                                                           |
| `info.mcuVersion`                             | `VER`                      | NEIN         | Firmware des Verstärkerchips                                              |
| `info.model`, `info.serial`, `info.firmware`  |                            | NEIN         | aus der mDNS-Ankündigung                                                  |

Nicht enthalten: `PMT` und `COE` starten das Gerät bei jeder Änderung neu; Titel, Interpret und Album werden nicht über TCP übertragen; `WWW` (Internet) blieb bei einem LA50 mit Internetzugang `0`.

Ein Schreibvorgang ist ein Befehl (`ack=false`). Die Antwort des Geräts setzt den Wert erneut mit `ack=true` – bleibt er `ack=false`, hat das Gerät den Befehl nicht angenommen.

⚠️ **Standby:** Nichts über das Netzwerk weckt einen LA50 aus dem Standby – die Weboberfläche ist ebenfalls nicht mehr erreichbar, und die UART-API kennt keinen Weckbefehl. Nur die IR-Fernbedienung holt ihn zurück. Das betrifft die Schaltfläche `standby` sowie `settings.standbyOnPower`, wodurch das Gerät nach jedem Stromausfall im Standby startet.

## Entwicklung

- `npm test` – Unit-Tests und Paketprüfungen
- `npm run live` – findet Geräte über mDNS und liest alle Werte aus, ohne ioBroker; es wird nichts geschrieben. `npm run live -- 10.0.0.61` verbindet sich mit einer Adresse.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.5 (2026-12-17)

- (Timo Schneider) new state `info.unreachable` with the role `indicator.maintenance.unreach`
- (Timo Schneider) `info.model` and `info.serial` use the roles `info.model` and `info.serial`
- (Timo Schneider) outdated states with custom settings (history, InfluxDB, …) are kept and reported in the log instead of deleted
- (Timo Schneider) the next poll starts one poll interval after the previous one is through, so slow rounds never overlap
- (Timo Schneider) README points LinkPlay devices to ioBroker.wiim

### 0.1.4 (2026-12-11)

- (Timo Schneider) integration tests run against js-controller 8
- (Timo Schneider) Ethernet and Wi-Fi states use the role `indicator.reachable` instead of `indicator.connected`
- (Timo Schneider) device ids from configured names contain only `a-z`, `0-9`, `_` and `-`; umlauts become `ae`, `oe`, `ue`, `ss`
- (Timo Schneider) poll interval is capped at 3600 s in the adapter as well
- (Timo Schneider) connecting to an unreachable device gives up after 10 s
- (Timo Schneider) README links to the manufacturer

### 0.1.2 (2026-10-14)

- (Timo Schneider) maximum volume uses the role `level` instead of the unknown `level.volume.max`
- (Timo Schneider) names of states, channels and device manager labels in all ioBroker languages

### 0.1.1 (2026-10-14)

- (Timo Schneider) readable names (English, German) for all states and channels; buttons start with a value

### 0.1.0 (2026-10-14)

- (Timo Schneider) sound (balance, EQ, virtual bass, crossover), settings, playback buttons, network status
- (Timo Schneider) states grouped into `sound`, `settings`, `info`; outdated states are removed — **state ids changed**
- (Timo Schneider) choices for input and EQ preset come from the device
- (Timo Schneider) device manager: found devices with status, details, refresh and a link to the web interface (admin 7.8.1 or newer)
- (Timo Schneider) written values are checked: `"false"`/`"0"` count as false, numbers are limited to their range, text must not contain `;`
- (Timo Schneider) a device that stops answering is reconnected; an address change is picked up within 5 minutes
- (Timo Schneider) the device name comes from the device; quick button presses are no longer merged

### 0.0.2 (2026-10-13)

- (Timo Schneider) published through GitHub Actions (npm trusted publishing)

### 0.0.1 (2026-10-13)

- (Timo Schneider) initial release

## License

MIT License

Copyright (c) 2026 Timo Schneider <timo@schnti.de>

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
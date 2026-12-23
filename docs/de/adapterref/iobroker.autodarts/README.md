---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.autodarts/README.md
title: ioBroker-Adapter für AUTODARTS
hash: FhO7sHZTuTo+/ZwnlsvsLpZKW9GPMQt4BoyW+SpXbP0=
---
![Logo](../../../en/adapterref/iobroker.autodarts/admin/autodarts.svg)

![Anzahl der Installationen](https://iobroker.live/badges/autodarts-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/autodarts-stable.svg)
![NPM-Version](https://nodei.co/npm/iobroker.autodarts.svg?style=shields&data=v,u,d&color=orange)
![Downloads](https://img.shields.io/npm/dm/iobroker.autodarts.svg)
![COMMUNITY](https://img.shields.io/badge/community%20-ioBroker%20|%20forum-blue.svg)
![MAINTAINER](https://img.shields.io/badge/maintainer-skvarel%20@%20inventwo-yellowgreen.svg)
![KI](https://img.shields.io/badge/ai%20assisted-cursor-blue.svg)
![PayPal-Spende](https://img.shields.io/badge/paypal-donate%20|%20spenden-green.svg)

# ioBroker-Adapter für AUTODARTS

---

## Was dieser Adapter bewirkt

Verbindet sich mit Autodarts und stellt ioBroker-Zustände für die Hausautomation bereit:

- Schalte das Licht ein, wenn ein Spiel beginnt
- Spiele einen Ton auf die Zielscheibe
- Den nächsten Wurf per Text-zu-Sprache (TTS) ankündigen
- Hardware der Steuerplatine (Beleuchtung, Stromversorgung)
- Löse beliebige andere ioBroker-Automatisierungen basierend auf Dart-Ereignissen aus.

## Kompatibilität

| Modus                | Autodarts-Version                        | Wie es zusammenhängt                         |
| -------------------- | ---------------------------------------- | -------------------------------------------- |
| **Lokal** (Standard) | Board Client / Desktop **vor Version 2** | Umfragen vor Ort `IP:3180` (`/api/state`)    |
| **Wolke**            | Autodarts **v2.0+** (Desktop / Terminal) | Autodarts Cloud WebSocket (Login + Board-ID) |

**Autodarts v2.0+:** Die Web-Oberfläche des Board-Managers ist veraltet. Die lokale API auf Port `3180` Es kann weiterhin Anfragen beantworten (Verbindung, Kameras, Boardstatus), **liefert aber keine Wurfdaten mehr** (`throws` /`numThrows` Verwenden Sie **den Cloud** -Verbindungsmodus für die Wurferkennung in Version 2.

## Dokumentation

- 🇺🇸 [Dokumentation](./docs/en/README.md)
- 🇩🇪 [Dokumentation](./docs/de/README.md)

## Merkmale

### Spielstand & Würfe

- ** `visit.score` **: Gesamtpunktzahl des letzten vollständigen Besuchs (3 Darts)
- ** `throw.current` **: Numerischer Wert des zuletzt geworfenen Darts
- ** `trigger.isTriple` **: Boolescher Wert für Dreifach-Treffer innerhalb eines konfigurierbaren Segmentbereichs (Standard: 1–20)
- ** `trigger.isDouble` **: Boolescher Wert für ausschließlich Doppel-Treffer (alle Segmente)
- ** `trigger.isBullseye` **: Boolescher Wert für ausschließlich Bullseye-Treffer
- ** `trigger.isMiss` **: Boolescher Wert, der true ist, wenn der Dart kein gültiges Wertungssegment trifft (reiner Fehlwurf, keine Punkte)

### Vorstandsstatus

- ** `online` **: Board erreichbar (`indicator.reachable`, aus Kompatibilitätsgründen beibehalten)
- ** `unreachable` **: Board nicht erreichbar - logisches Gegenteil von `online` (`indicator.maintenance.unreach`, für typedetector / vis / iot)
- ** `status.boardStatus` **: Statusanzeige des Board-Ereignisses (z. B. `"Stopped"`, `"Calibration finished"`, `"Started"`).
- ** `status.trafficLightColor` **: HEX-Farbe des aktuellen Board-Status
- ** `status.trafficLightState` **: Statusanzeige
  - `green` Der Spieler darf werfen
  - `yellow` = Pfeile entfernen
  - `red` = Board offline/Fehler

### Systeminformationen

- ** `system.software.*` **: Autodarts-Versionen (boardVersion, desktopVersion), Betriebssystem- und Plattformdetails
- ** `system.hardware.*` **: CPU-Modell, Kernel-Architektur, Hostname
- ** `system.cams.cam0/1/2` **: Kamerakonfiguration (Breite, Höhe, fps) als JSON
- ** `system.cams.calibrate` **: Schaltfläche zum Starten der automatischen Kamerakalibrierung über die lokale Board-Manager-API (`POST /api/config/calibration/auto`). Verwendet **Board-Host/IP** und **Port** aus den Optionen (funktioniert im lokalen und Cloud-Modus, wenn `:3180` erreichbar ist).

### Hardwaresteuerung

- ** `system.hardware.light` **: Steuert die Beleuchtung des Boards (bidirektional mit externen Zuständen)
- ** `system.hardware.power` **: Steuert die Stromversorgung des Boards (bidirektional mit externen Zuständen)

### Laufzeitkonfiguration

- ** `config.tripleMinScore/tripleMaxScore` **: Passt die Schwellenwerte für die Dreifach-Auslösung zur Laufzeit an
- ** `config.triggerResetSec` **: Automatische Rücksetzzeit für die Flags Dreifach/Doppel/Bullseye/Fehlwurf

### Tools-Addon-Integration

- ** `tools.RAW` **: Eingangszustand zum Empfang von Ereignissen aus Browser-Tools (z. B. busted, gameon, gameshot, 180, matchshot, takeout).
- ** `trigger.is180/isBusted/isGameon/isGameshot/isMatchshot/isTakeout` **: Schreibgeschützte Trigger-Flags, die gesetzt werden, wenn entsprechende Ereignisse über `tools.RAW` empfangen werden.
- ** `tools.config.url*` **: Vorgenerierte HTTP-URLs (simple-api-Aufrufe), die in die Tools für die Autodarts-Browsererweiterung kopiert werden können.

## Was dieser Adapter NICHT leistet

- ❌ Es werden keine Verlaufsdaten, Statistiken oder personenbezogenen Daten gespeichert, die über die von ioBroker in den Zuständen gespeicherten Daten hinausgehen.
- ❌ Kein Zugriff auf die Boards anderer Nutzer.
- ❌ Keine Analysefunktionen

**Datenschutz nach Modus**

- **Lokaler Modus:** Alle Boarddaten bleiben in Ihrem Netzwerk; von diesem Adapter werden keine Daten an die Autodarts-Server gesendet.
- **Cloud-Modus:** Der Adapter authentifiziert sich mit Ihrem Autodarts-Konto und empfängt Spielereignisse von den Autodarts-Servern. Die Anmeldeinformationen bleiben in der Adapterkonfiguration gespeichert; aktivieren Sie die Zwei-Faktor-Authentifizierung für dieses Konto nicht, wenn Sie sich mit einem Passwort anmelden.

## Konfiguration

![Konfigurations-Screenshot](../../../en/adapterref/iobroker.autodarts/docs/config-screenshot.png)

### Die Adaptereinstellungen sind in vier Registerkarten unterteilt: **OPTIONEN** , **ZUORDNUNGEN** , **TOOLS ADDON-INTEGRATION** und **HILFE & FAQ** .

### Registerkarte: OPTIONEN

Unter **OPTIONEN** konfigurieren Sie, wie der Adapter eine Verbindung zu Autodarts herstellt:

- **Verbindungsmodus**
  - `local` — den Board-Client in Ihrem LAN abfragen (`IP:port` (Standardeinstellung für Autodarts vor Version 2)
  - `cloud` — Autodarts-Konto + Board-ID (erforderlich für die Wurferkennung von Autodarts v2)

- **Board-Host/IP**\
  &#x20;IP-Adresse Ihres Autodarts-PCs (z. B. `192.168.178.50` oder `127.0.0.1` Wird für lokale Abfragen und für die Kamerakalibrierung verwendet (auch im Cloud-Modus).

- **Hafen**\
  &#x20;TCP-Port der lokalen Board-API (normalerweise `3180`). Wird für den lokalen Modus und für `system.cams.calibrate` Die

- **Cloud-E-Mail / Passwort / Board-ID** (Cloud-Modus)\
  &#x20;Ihre Autodarts-Anmeldedaten und die Board-ID von **„Meine Boards“** auf [play.autodarts.io](https://play.autodarts.io) .\
  &#x20;So finden Sie die Board-ID: Anmelden → **Boards** / **Meine Boards** → Ihr Board öffnen → UUID der Board-ID kopieren.\
  &#x20;Details: [Englische FAQ](./docs/en/faq.md) / [Deutsche FAQ](./docs/de/faq.md) . Deaktivieren Sie die Zwei-Faktor-Authentifizierung, falls die Passwortanmeldung fehlschlägt.

- **Dreifacher Abzugsbereich**\
  &#x20;Zwei Dropdown-Menüs zur Festlegung der **minimalen** und **maximalen** Feldanzahl (1–20), die berücksichtigt werden soll für `trigger.isTriple` Die\
  &#x20;Dreiergruppen außerhalb dieses Bereichs lösen keine Flagge aus.

- **Trigger-Reset(s)**\
  &#x20;Zeit in Sekunden, nach deren Ablauf die Flaggen für Dreifach-, Doppel-, Bullseye- und Fehlschüsse zurückgesetzt werden.\
  `0` bedeutet, dass kein automatischer Reset erfolgt.

- **Abfrageintervall (s)**\
  &#x20;Wie oft der Adapter den Board Manager nach neuen Daten abfragt (z. B. `0.5`, `1`, `2` Sekunden).

### Registerkarte: KARTEN

In **MAPPINGS** können Sie bestehende ioBroker-Zustände mit den hardwarebezogenen Adapterzuständen verknüpfen:

- **Lichtziel-ID**\
  &#x20;ioBroker-Status-ID, die mit `system.hardware.light`\
  &#x20;(z.B `0_userdata.0.Autodarts.LIGHT` oder ein Zustand einer intelligenten Leuchte/eines LED-Rings).

- **Leistungsziel-ID**\
  &#x20;ioBroker-Status-ID, die mit `system.hardware.power`\
  &#x20;(z.B `0_userdata.0.Autodarts.POWER` oder ein Zustand eines intelligenten Steckers).

Wenn die Konfiguration erfolgt, werden Änderungen auf beiden Seiten (Adapterstatus oder externer Status) bidirektional synchronisiert, sodass Sie das Board sowohl von ioBroker aus steuern als auch auf Board-Ereignisse reagieren können.

### Registerkarte: WERKZEUGE-ADDON-INTEGRATION

- Konfigurieren Sie IP-Adresse, Port und Instanz, damit der Adapter HTTP-URLs generieren kann, die auf Ihren ioBroker simple-api-Endpunkt verweisen.
- Die endgültigen URLs für Busted, Game On und Gameshot werden als Zustände unter autodarts.X.tools.config.urlBusted/urlGameon/urlGameshot angezeigt und können in die Browsererweiterung Tools for Autodarts kopiert werden.

### Registerkarte: Hilfe & Häufig gestellte Fragen

Unter **HILFE & FAQ** finden Sie allgemeine Informationen und Hilfestellungen zum Adapter und seiner Konfiguration.

## Datenschutz und Datenverarbeitung

- **Lokaler Modus:** Der Adapter liest Daten nur von Ihrem Autodarts-Board-Client in Ihrem eigenen Netzwerk.
- **Cloud-Modus:** Der Adapter verbindet sich mit den Autodarts-Servern über Ihr Konto, um Board-/Match-Ereignisse zu empfangen (erforderlich für Autodarts v2).
- Über die ioBroker-Zustände hinaus werden von diesem Adapter keine Statistiken oder Wurfhistorien erfasst oder weitergegeben.
- Dieser Adapter ist nur für die Verwendung mit Ihrer eigenen Dartscheibe konzipiert.

## Changelog
<!--
    ### **WORK IN PROGRESS**
-->
### 1.3.1 (2026-12-21)
- (skvarel) Raised minimum js-controller dependency to 7.0.7

### 1.3.0 (2026-12-21)
- (skvarel) Created missing `info` channel above `info.connection`

### 1.2.1 (2026-12-14)
- (skvarel) Added `unreachable` state with role `indicator.maintenance.unreach` as inverse of `online` (fixes #117)

### 1.2.0 (2026-10-15)
- (skvarel) Added `system.cams.calibrate` button to start auto camera calibration via local Board Manager API

### 1.1.1 (2026-10-03)
- (skvarel) Listed cloudPassword in protectedNative and replaced plain setTimeout in tools pulse helper (fixes #94)

## License
MIT License

Copyright (c) 2026 skvarel <sk@inventwo.com>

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
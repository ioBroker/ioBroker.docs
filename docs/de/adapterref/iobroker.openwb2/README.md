---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openwb2/README.md
title: ioBroker.openwb2
hash: fQvZuhv5xprN6pHu71xRjepHtFZOkhjtyUPs/rDpFBo=
---
![Logo](../../../en/adapterref/iobroker.openwb2/admin/openwb2.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.openwb2.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.openwb2.svg)
![Anzahl der Installationen](https://iobroker.live/badges/openwb2-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/openwb2-stable.svg)
![NPM](https://nodei.co/npm/iobroker.openwb2.png?downloads=true)
![Testen und Release](https://github.com/seaspotter/ioBroker.openwb2/workflows/Test%20and%20Release/badge.svg)

# ioBroker.openwb2

## openwb2-Adapter für ioBroker

_Diese Anleitung ist auch [auf Deutsch](https://github.com/seaspotter/ioBroker.openwb2/blob/main/docs/de/README.md) verfügbar._

Liest Ladepunkte, Zähler, Batterie, PV und Verbraucher eines [openWB](https://openwb.de) 2 Wallbox-Controllers live über MQTT aus und ermöglicht es, das Laden über dessen `simpleAPI` HTTP-Schnittstelle aus ioBroker heraus zu steuern.

> **Haftungsausschluss:** Dies ist ein unabhängiger, von der Community gepflegter Adapter. Er ist nicht mit der openWB GmbH & Co. KG verbunden, wird von ihr weder unterstützt noch empfohlen oder unterstützt. "openWB" ist eine Marke ihres jeweiligen Inhabers; das Adapter-Symbol ist das offizielle Logo von openWB und wird mit Genehmigung von openWB verwendet.

### Lesen über MQTT, Schreiben über HTTP

Dieser Adapter liest Live-Daten vom MQTT-Broker von openWB (`openWB/simpleAPI/#`) und sendet Steuerbefehle über dessen `simpleAPI` HTTP-Schnittstelle (`simpleapi.php`). Beide müssen vom ioBroker-Host aus erreichbar sein.

### Anforderungen

- openWB 2.3 oder neuer - `simpleAPI` ist bei diesen Versionen immer aktiv, es muss nichts aktiviert werden.
- Der sichere Modus (HTTPS/MQTTS) sowie die unten als "neu in openWB/core#4182" gekennzeichneten Felder und Schreibzugriffe setzen voraus, dass auf openWB die Python-`simpleAPI`-Neufassung aus diesem PR läuft. Unverschlüsseltes, anonymes HTTP/MQTT funktioniert weiterhin mit der älteren PHP-`simpleAPI` in jedem Fall - dieser Adapter unterstützt beide ohne zusätzliche Konfiguration.

### Konfiguration

Die Admin-Oberfläche hat zwei Reiter:

- **Verbindung** - ein gemeinsames Feld **Host / IP-Adresse** für die HTTP- und MQTT-Verbindung (im Normalfall dasselbe Gerät) sowie ein einzelner Schalter **Sicher (HTTPS/MQTTS)** - openWB stellt beide Protokolle immer auf dem Standardport der gewählten Sicherheitsstufe bereit (`https`/443 + `mqtts`/8883 bzw. `http`/80 + `mqtt`/1883), sodass kein separater Port konfiguriert werden muss. Das selbstsignierte Zertifikat von openWB wird automatisch akzeptiert und bei der ersten Verbindung festgepinnt - siehe "TLS-Zertifikat-Pinning" weiter unten. **Benutzername**/**Passwort** ist ein normales openWB-Benutzerkonto, das sowohl für die HTTP- als auch für die MQTT-Verbindung verwendet wird - beide Felder leer lassen für anonymen Zugriff (Standard, sofern die Benutzerverwaltung von openWB nicht aktiv ist). **Verbindung testen** prüft beide Teile und meldet das Ergebnis jeweils getrennt. **Erweitert** enthält das Timeout für Anfragen.
- **Komponenten** - die Geräteerkennungstabelle. **Jetzt suchen** fügt neu erkannte Ladepunkte, Zähler, Batterien, PV-Module und Verbraucher als neue Zeilen hinzu, standardmäßig deaktiviert - eine Zeile anhaken und speichern, um sie zu aktivieren und ihre Objekte anzulegen. Vergeben Sie einer Zeile einen **Namen**, um sie im Objektbaum zu benennen (openWB übermittelt einen Namen über MQTT nur für Ladepunkte). Eine Zeile, die Sie nicht möchten, können Sie abwählen oder entfernen; eine Zeile, die nicht mehr beobachtet wird, wird markiert, nicht gelöscht. Außerdem können Sie eine ID manuell hinzufügen. **Prüfintervall für neue Geräte** wiederholt die Suche im Hintergrund (standardmäßig aus). **Energiewerte angezeigt als** schaltet alle kumulativen Energiezähler der Instanz gemeinsam zwischen `Wh` (Standard) und `kWh` um.

### Benutzerverwaltung (Rollen) von openWB

Wenn die eigene Benutzerverwaltung von openWB aktiv ist, wird jeder MQTT-Lesezugriff und jeder HTTP-Schreibzugriff gegen die Rolle des konfigurierten Benutzers geprüft. Ein abgelehntes MQTT-Topic bleibt einfach stumm (der Broker von openWB gibt dafür keinen Fehler aus). Daher protokolliert der Adapter eine Warnung, wenn bei aktiver Benutzerverwaltung innerhalb von 15 Sekunden nach dem Verbinden überhaupt nichts eintrifft. Höchstwahrscheinlich deckt die Rolle des konfigurierten Benutzers diese Topics nicht ab, oder es ist gar kein Benutzer konfiguriert (anonymer Zugriff sieht nichts, sobald die Benutzerverwaltung eingeschaltet ist). Ein abgelehnter HTTP-Schreibzugriff wird von openWB mit einer expliziten Fehlermeldung beantwortet (`HTTP 403: Permission denied`), die genauso protokolliert wird wie jeder andere fehlgeschlagene Schreibzugriff.

### TLS-Zertifikat-Pinning

Das HTTPS/MQTTS-Zertifikat von openWB ist selbstsigniert (eine von einer CA signierte Alternative gibt es nicht), daher pinnt dieser Adapter es: Das erste Zertifikat, das er im sicheren Modus zu sehen bekommt, wird gespeichert (`info.pinnedHttpsCertFingerprint` / `info.pinnedMqttsCertFingerprint`), und jede spätere Verbindung muss genau dieses Zertifikat vorlegen. Eine Abweichung wird abgelehnt und laut im Log vermerkt - das ist nach einer Neuinstallation oder Umbenennung von openWB zu erwarten, kann aber auch dem Verhalten eines Netzwerkangreifers entsprechen, der sich als openWB ausgibt. Um ein absichtlich geändertes Zertifikat zu akzeptieren, löschen Sie den betreffenden Zustand oben und starten die Adapterinstanz neu.

### Objektstruktur

```
openwb2.0.info.connection                  boolean, true while connected to the MQTT broker
openwb2.0.info.pinnedHttpsCertFingerprint  openWB's pinned HTTPS certificate fingerprint, see "TLS
                                             certificate pinning" above; empty until first secure connection
openwb2.0.info.pinnedMqttsCertFingerprint  same, for the MQTTS connection
openwb2.0.chargepoint.<id>.<field>          read-only: power, voltages/currents/powers per phase, soc,
                                             state_str, plug_state, charge_state, rfid, configName, ...
openwb2.0.chargepoint.<id>.control.<field>  writable: chargemode, chargepointLock, maxPriceEco,
                                             instantChargingCurrent/Limit/Amount/Soc,
                                             pvChargingLimit/Amount/Soc/MinCurrent/MinSoc, vehicle
openwb2.0.counter.<id>.<field>              read-only, including localPower (new in openWB/core#4182)
openwb2.0.battery.<id>.<field>              read-only, including stateStr, maxChargePower,
                                             maxDischargePower (new in openWB/core#4182)
openwb2.0.battery.<id>.control.batMode           writable enum: min_soc_bat_mode / ev_mode / bat_mode
openwb2.0.battery.<id>.control.batPowerReserve   writable number, W
openwb2.0.pv.<id>.<field>                   read-only
openwb2.0.consumer.<id>.<field>             read-only, including plugState, rfid, rfidTimestamp,
                                             setPower (new in openWB/core#4182)
openwb2.0.consumer.<id>.control.chargeMode  writable enum: instant / pv / eco / stop / target - new in
                                             openWB/core#4182, refused for consumers openWB doesn't
                                             control (usage type meter_only/self_controlled)
openwb2.0.pv.total.<field>                  read-only: power, exported, monthlyExported, yearlyExported -
                                             system-wide sum across all enabled PV modules
openwb2.0.chargepoint.total.<field>         read-only: power, imported, exported - system-wide sum across
                                             all enabled chargepoints
openwb2.0.battery.total.<field>             read-only: power, imported, exported, dailyImported,
                                             dailyExported - system-wide sum across all enabled batteries,
                                             new in openWB/core#4182
openwb2.0.consumer.total.<field>            read-only: power, imported, exported, dailyImported -
                                             system-wide sum across all enabled consumers, new in
                                             openWB/core#4182
openwb2.0.counter.homeConsumption.<field>   read-only: power, dailyConsumption, totalConsumption,
                                             excludedPower, disengageableSmarthomePower, invalidReadings -
                                             openWB's own estimated whole-house consumption (not a physical
                                             meter); always created, stays null if openWB isn't computing this
```

Felder und Kanäle, die oben als "neu in openWB/core#4182" gekennzeichnet sind, wurden auf Basis der Dokumentation und des Quellcodes dieses PRs (`COMPATIBILITY.md`) implementiert und noch nicht gegen ein aktuelles, live laufendes openWB-Gerät verifiziert - openWB/core#4182 war zum Zeitpunkt der Abfassung noch offen bzw. nicht zusammengeführt.

Schreibgeschützte Werte und schreibbare Steuerelemente liegen in getrennten Kanälen (`chargepoint.<id>.*` bzw. `chargepoint.<id>.control.*`). `batMode`/`batPowerReserve` befinden sich unter dem Kanal `control` jeder einzelnen Batterie, obwohl die zugrunde liegende Einstellung global für alle Batterien gilt.

Energiezähler (`imported`/`exported` sowie ihre `daily_`/`monthly_`/`yearly_`-Varianten) werden standardmäßig in **Wh** angegeben; umschalten auf `kWh` können Sie im Reiter Komponenten.

Die meisten Steuerzustände von Ladepunkten zeigen außerdem den tatsächlichen, vom Gerät bestätigten Wert an und nicht nur eine Wiederholung des zuletzt geschriebenen Werts.

### Bekannte Einschränkungen

- Die Geräteerkennung fügt nur Zeilen hinzu, diese sind immer deaktiviert - sie aktiviert oder löscht von sich aus nichts.
- `consumer.<id>.temperatures` (eine Liste von Sensoren variabler Länge, neu in openWB/core#4182) ist noch nicht implementiert - ihre Datenstruktur auf dem Draht lässt sich nicht erraten und muss zuerst an einem Live-Gerät verifiziert werden.

## Entwicklerhandbuch

Dieser Abschnitt richtet sich an Entwickler.

### Skripte in `package.json`

| Skriptname         | Beschreibung                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `build`            | Kompiliert das TypeScript-Backend und die React-Admin-Oberfläche.                                                               |
| `watch`            | Wie oben, beobachtet aber Änderungen an den Dateien.                                                                            |
| `test:ts`          | Führt die Unit-Tests in `src/**/*.test.ts` aus.                                                                                 |
| `test:package`     | Stellt sicher, dass `package.json` und `io-package.json` gültig sind.                                                           |
| `test:integration` | Testet den Adapterstart mit einer tatsächlichen Instanz von ioBroker.                                                           |
| `test`             | Führt `test:ts` und `test:package` aus.                                                                                         |
| `check`            | Führt eine Typprüfung sowohl für das Backend als auch für die Admin-UI durch, ohne zu kompilieren.                              |
| `lint`             | Führt ESLint aus.                                                                                                               |
| `translate`        | Übersetzt die Texte der Admin-UI, siehe [`@iobroker/adapter-dev`](https://github.com/ioBroker/adapter-dev#manage-translations). |

### Testen Sie den Adapter manuell mit dem Dev-Server

```bash
dev-server watch
```

Die Oberfläche von ioBroker.admin ist danach unter <http://localhost:8083/> verfügbar. Weitere Details finden Sie in der [`dev-server`-Dokumentation](https://github.com/ioBroker/dev-server#command-line).

### Veröffentlichung des Adapters

Veröffentlichungen werden automatisch über GitHub Actions auf npm veröffentlicht, sobald ein `v<major>.<minor>.<patch>`-Tag gepusht wird - siehe `.github/workflows/test-and-release.yml`. Damit der Adapter im ioBroker-Repository aufgeführt wird, siehe [ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories#requirements-for-adapter-to-get-added-to-the-latest-repository).

## Changelog
### 1.0.0 (2026-12-11)

- (SeaSpotter) **BREAKING CHANGE:** adapter config was reshaped around openWB/core#4182 (simpleAPI's
  move from PHP to Python). `protocol`/`port`/`mqttPort` are replaced by a single **secure**
  on/off switch (openWB always serves HTTP+MQTT on their standard port for the chosen security
  level); `authMethod`/`token`/`mqttUsername`/`mqttPassword` are gone - one `username`/`password`
  pair (a normal openWB user account) now covers both the HTTP and MQTT side. API tokens and
  local adapter-only users are not carried forward - re-enter an openWB user in the Connection
  tab after updating if you used either.
- (SeaSpotter) Added HTTPS and MQTTS (TLS) support, accepting openWB's self-signed certificate
  automatically - previously the adapter could only speak plain HTTP/MQTT, which silently
  stopped working against any openWB with user management (and therefore forced HTTPS) active.
  The certificate is pinned on first connection (see "TLS certificate pinning" above) so a later
  MITM swap is refused and logged instead of silently trusted.
- (SeaSpotter) If openWB's user management is active, logs a clear warning when no openWB user is
  configured, or when nothing arrives over MQTT at all (likely a role without access to these
  topics - openWB's broker denies a topic silently, with no error). HTTP write failures caused by
  an insufficient role now surface their real reason (`HTTP 403: Permission denied`) instead of a
  bare status code - fixed a message-extraction bug that discarded it.
- (SeaSpotter) Added fields and totals introduced by openWB/core#4182: `counter.<id>.localPower`;
  `battery.<id>.stateStr`/`maxChargePower`/`maxDischargePower`; `battery.total.*` and
  `consumer.total.*` (new system-wide sums, like the existing PV/chargepoint totals);
  `consumer.<id>.plugState`/`rfid`/`rfidTimestamp`/`setPower`; and a new writable
  `consumer.<id>.control.chargeMode`. These are implemented from the PR's own documentation and
  source, not yet confirmed against a live, updated openWB device.
- (SeaSpotter) Connection tab: replaced the protocol/port/auth-method/token/separate-MQTT-credential
  fields with the single secure switch and username/password pair described above.
- (SeaSpotter) **BREAKING CHANGE:** dropped Node.js 22 support - this adapter now requires Node.js
  24 or later, matching ioBroker's current minimum. Also updated to `@iobroker/types` 8.0.0.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.4.0 (2026-11-16)

- (SeaSpotter) Code cleanup: removed duplicated logic (shared helpers for building an empty
  per-component-type collection, stripping an MQTT topic's `get/` prefix, and the one-shot
  MQTT-probe connection/timeout plumbing), an unused admin UI prop, and corrected a few stale
  code comments left over from earlier fixes.
- (SeaSpotter) Linked the existing German manual ([docs/de/README.md](https://github.com/seaspotter/ioBroker.openwb2/blob/main/docs/de/README.md)) from
  this README - it existed but wasn't discoverable from here.

### 0.3.10 (2026-11-09)

- (SeaSpotter) Bumped `axios` to 1.21.0 - reviewed the changelog; the only breaking change (custom
  class instances no longer treated as header defaults) doesn't affect this adapter, which only
  ever sets a plain `{ Authorization: ... }` header object.

### 0.3.9 (2026-11-02)

- (SeaSpotter) Fixed component rows reappearing right after being deleted (e.g. a removed counter)
  - the adapter's live MQTT connection tracked every component id it had ever seen, indefinitely,
  so "Probe now" and the background discovery check kept re-adding ids long after the underlying
  openWB component was gone. Stale ids now expire after 24h of silence, and the full set is reset
  on every (re)connect.

### 0.3.8 (2026-10-29)

- (SeaSpotter) Fixed `chargepoint.<id>.control.maxPriceEco` reading 100,000x too large - openWB
  now publishes it already in ct/kWh (openWB/core#4195); our adapter's own scaling, which used to
  compensate for openWB previously publishing the raw EUR/Wh value, would otherwise double-convert
  it.

Older versions are listed in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 SeaSpotter <seatowage@gmail.com>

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
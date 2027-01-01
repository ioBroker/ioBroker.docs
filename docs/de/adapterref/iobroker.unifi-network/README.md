---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.unifi-network/README.md
title: ioBroker.unifi-network
hash: CTJct9J0rhjb5E60/52D9Y3mVmSEoOHAOdMy8qRfjAA=
---
![Logo](../../../en/adapterref/iobroker.unifi-network/admin/unifi-network.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.unifi-network.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.unifi-network.svg)
![Anzahl der Installationen](https://iobroker.live/badges/unifi-network-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/unifi-network-stable.svg)
![NPM](https://nodei.co/npm/iobroker.unifi-network.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/Scrounger/ioBroker.unifi-network/workflows/Test%20and%20Release/badge.svg)
![Abdeckung](https://img.shields.io/badge/coverage-98%25-brightgreen)

# ioBroker.unifi-network

## UniFi-Netzwerkadapter für ioBroker

Unifi Network nutzt die WebSocket-Schnittstelle, um Echtzeitinformationen von der Unifi-Netzwerk-Anwendung zu empfangen.

## Wichtig

1. Der Adapter wurde ausschließlich auf Basis des UniFi OS entwickelt. Kompatibilität mit einem selbst gehosteten Netzwerkcontroller ist zwar gegeben, kann aber nicht garantiert werden.

2. **Dieser Adapter kann sehr ressourcenintensiv sein!**<br> Dies hängt von Ihrer Umgebung ab, d. h. von der Anzahl der UniFi-Geräte und Clients in Ihrem Netzwerk. Dies lässt sich teilweise über die Echtzeit-API beeinflussen. `debounce time [s]` Dieser Parameter befindet sich in den Adaptereinstellungen. Echtzeitereignisse werden von dieser Einstellung nicht beeinflusst, sondern nur die „zyklische“ Echtzeitaktualisierung von Geräten, Clients usw.

3. **Nicht alle Zustände sind direkt verfügbar, nachdem der Adapter gestartet wurde.**<br> Zustände werden nur erstellt und aktualisiert, wenn die Daten vom Netzwerkcontroller gesendet werden; dies kann einige Zeit dauern, bis die Daten zum ersten Mal gesendet werden.

## Konfiguration

### Lokaler Benutzer (UniFi OS)

Sie benötigen einen lokalen Benutzer, der in Ihrer UniFi OS-Konsole erstellt wurde, um sich anzumelden. Ubiquiti SSO Cloud-Benutzer funktionieren nicht. Es wird empfohlen, den Administrator oder einen Benutzer mit vollständigen Lese-/Schreibrechten zu verwenden, um die Integration optimal zu nutzen; dies ist jedoch nicht zwingend erforderlich.

1. Melden Sie sich auf Ihrem UniFi OS-Gerät im lokalen Portal an und klicken Sie auf Benutzer.\
   &#x20;**Hinweis** : Dies **muss** über das UniFi-Betriebssystem erfolgen, indem Sie direkt über die IP-Adresse (z. B. 192.168.1.1) darauf zugreifen, nicht über unifi.ui.com oder innerhalb der UniFi Network App.

2. Gehen Sie im Menü auf der linken Seite zu **„Admins & Benutzer“** und wählen Sie die Registerkarte „Admins“ aus oder gehen Sie zu \[IP-Adresse]/admins/ (z. B. 192.168.1.1/admins/).

3. Klicken Sie oben rechts auf das Pluszeichen **(+)** und wählen Sie **„Administrator hinzufügen“** .

4. Wählen Sie **„Nur lokalen Zugriff“** und geben Sie einen neuen Benutzernamen und ein neues Passwort ein.

5. Wählen Sie für die Netzwerkrolle **„Hotspot-Operator“** und **„Site-Administrator“** aus.\
   &#x20;**Hinweis:** Dies ist nicht unbedingt erforderlich. Sollten die Berechtigungen nicht ausreichen, werden Sie per Protokollmeldung benachrichtigt.

![Bildinformationen](../../../en/adapterref/iobroker.unifi-network/doc/config_local_user.png)

## Nachrichten für Skripte und KI-Agenten

`sendTo('unifi-network.0', 'help', {})` Antworten `{ help, commands }`: eine Beschreibung aller Nachrichten (`clientList`, `deviceList`, `wlanList`, `lanList`, `firewallGroupList`, ...) und der Zustände zur Steuerung des Netzwerks, geschrieben für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren. `commands` listet jede Nachricht auf `write: true` Wenn es etwas ändert.

## Entwicklung

Tests mit einem realen Controller und aufgezeichneten Testeinrichtungen:

1. Erstelle ein git-ignoriertes `.env` im Projektverzeichnis:

   ```env
   UNIFI_HOST=192.168.1.1
   UNIFI_USER=your-local-user
   UNIFI_PASSWORD=your-password
   # optional
   UNIFI_PORT=443
   UNIFI_SITE=default
   ```

   - `UNIFI_HOST`, `UNIFI_USER`, `UNIFI_PASSWORD`: erforderlich
   - `UNIFI_PORT` HTTPS-Port, Standard `443`
   - `UNIFI_SITE`: Name der Website, Standardwert `default`

2. Protokollieren Sie die API-Antworten (schreibgeschützt, eine Datei pro Endpunkt):

   ```bash
   npm run record:api
   ```

   - `-- --dry-run` Zeigt nur an, welche Dateien geschrieben oder gelöscht würden.
   - `-- --no-anonymize`: Speichert die Rohdaten ohne Anonymisierung

3. Aufzeichnung der Echtzeitereignisse (interaktiv):

   ```bash
   npm run record:events
   ```

   Schreibt in `test/fixtures/local/<version>/events/{handled,ignored,unknown}/`, Dateinamen `event-<KEY>.json` und `message-<name>.json`. Fixtures im alten flachen Layout `events/` werden nicht mehr gelesen und können gelöscht werden.

   - `-- --only=<ids>`: nur die aufgeführten Szenarien, durch Komma getrennt (IDs in `tools/eventScenarios.ts`)
   - `-- --missing` Nur Szenarien ohne Fixture, bestehende Dateien werden beibehalten
   - `-- --destructive`: auch Szenarien, die Daten auf dem Controller löschen
   - `-- --dry-run` Zeigt nur an, welche Dateien geschrieben würden.
   - `-- --no-anonymize`: Speichert die Rohdaten ohne Anonymisierung

4. Alle Echtzeit-Ereignisse aufzeichnen, bekannte und unbekannte (`q` + Enter oder Strg+C speichert):

   ```bash
   npm run record:all
   ```

   Schreibt in `test/fixtures/local/<version>/events/{handled,ignored,unknown}/`. Enter an der Eingabeaufforderung verwendet 15 Minuten.

   - `-- --missing`: Schreibt nur Dateien, die noch nicht existieren.
   - `-- --client=<mac>`: protokolliert stattdessen jede Nachricht eines Clients mit ihrem Eingangszeitpunkt, z. B. um einen fehlerhaften Online-Status zu analysieren. Bei jedem Durchlauf wird eine neue Datei in `test/fixtures/local/client-traces/` geschrieben, die Event-Fixtures werden nicht verändert.
   - `-- --dry-run` Zeigt nur an, welche Dateien geschrieben würden.
   - `-- --no-anonymize`: Speichert die Rohdaten ohne Anonymisierung

5. Führe die Tests aus:

   ```bash
   npm run test:ts        # offline, uses recorded fixtures
   npm run test:live      # against the controller
   npm run test:all       # all of the above
   npm run test:coverage  # runs test:all with coverage report (src/) in coverage/index.html
   ```

Die Einrichtungsgegenstände werden gelagert in `test/fixtures/local/` Diese Dateien werden von Git ignoriert, da sie Controller-Daten enthalten. Die Live-Tests benötigen die Controller-Zugangsdaten in den ignorierten Dateien. `.env` Datei. Der Abdeckungsbericht wird geschrieben in `coverage/` (git ignoriert).

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (Scrounger) dependencies updated
- (GermanBluefox) state `isOnline` of clients has the role `sensor.presence` instead of `indicator.reachable`
- (krobipd) frequency of clients that roam to a 6 GHz radio (`6e`) is shown as `6 GHz`
- (krobipd) selection lists of the settings are requested only once from the controller and loaded again after a failed request
- (Scrounger) states are set back to the last confirmed value if a command is rejected
- (Scrounger) WLAN blacklist / whitelist settings are shown if only WLAN is enabled

### 1.7.0 (2026-12-09)
- (Scrounger) Network >= 11.x types adopted
- (Scrounger) dependencies updated

### 1.6.4 (2026-11-30)
- (Scrounger) dependencies updated

### 1.6.3 (2026-11-27)
- (Scrounger) token renewal bug fixes

### 1.6.2 (2026-11-26)

- (Scrounger) bug fixes in user sync, client updates, whitelist and API timeouts
- (Scrounger) state properties (step, expert, icon) and timestamps updated correctly
- (Scrounger) warning texts corrected
- (Scrounger) performance optimizations

### 1.6.1 (2026-11-20)

- (Scrounger) bug fixes found by adapter checker
- (Scrounger) bug fixes
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

## License

MIT License

Copyright (c) 2025-2026 Scrounger <scrounger@gmx.net>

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
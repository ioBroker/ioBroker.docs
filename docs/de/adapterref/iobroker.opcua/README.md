---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.opcua/README.md
title: ioBroker OPC-UA Adapter
hash: /iSouUL14Kqsi9RPw17oyXOARzwdxwalweWcAeHL7yQ=
---
![Logo](../../../en/adapterref/iobroker.opcua/admin/opcua.png)

![Anzahl der Installationen](https://iobroker.live/badges/opcua-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.opcua.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.opcua.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/ioBroker.opcua/actions/workflows/test-and-release.yml/badge.svg)
![NPM](https://nodei.co/npm/iobroker.opcua.png?downloads=true)

# IoBroker OPC-UA Adapter

Der Adapter arbeitet entweder als **OPC-UA-Client** (er verbindet sich mit einer SPS oder einem anderen OPC-UA-Server und spiegelt die ausgewählten Variablen als ioBroker-Datenpunkte) oder als **OPC-UA-Server** (er stellt ioBroker-Datenpunkte für OPC-UA-Clients wie SCADA-Systeme, Node-RED oder UaExpert bereit). Wählen Sie den Modus in den Einstellungen.

## Kunde

### Verbindung

- Geben Sie die Endpunkt-URL des Servers ein, z. B. `opc.tcp://192.168.1.10:4840`.
- **Endpunkte suchen** fragt den Server ab, welche Sicherheitsmodi, Richtlinien und Anmeldetypen er anbietet. Klicken Sie auf eine Zeile, um deren Sicherheitseinstellungen zu übernehmen.
- **Verbindung testen** stellt einmalig eine Verbindung mit den eingegebenen Einstellungen her (die Instanz muss laufen) und zeigt den Namen und die Version des Servers oder den Grund für den Fehlschlag an.
- Authentifizierung: anonym, Benutzername und Passwort oder Zertifikate von ioBroker.
- Ohne ausgewählte Zertifikate erzeugt der Adapter ein eigenes selbstsigniertes Zertifikat (im Datenordner der Instanz, `pki/own`). Lehnt der Server die Verbindung ab, vertrauen Sie diesem Zertifikat auf dem Server.
- **Unbekannten Zertifikaten automatisch vertrauen** (Standard: aktiviert): Ist die Option deaktiviert, wird ein unbekanntes Serverzertifikat in `pki/rejected` gespeichert und die Verbindung abgelehnt. Verschieben Sie die Datei nach `pki/trusted/certs`, um ihr zu vertrauen.
- Der Adapter verbindet sich nach einem Verbindungsverlust automatisch neu und stellt die Sitzung und das Abonnement wieder her.

### Auswahl der Variablen

Im Reiter **Client** wird der Adressraum des Servers angezeigt. Aktivieren Sie das Kontrollkästchen einer Variablen, um dafür einen ioBroker-Datenpunkt anzulegen. Variablen mit untergeordneten Knoten (Mitglieder einer Struktur, Eigenschaften wie die Einheit) lassen sich aufklappen. Ein Knoten kann auch über seine Knoten-ID hinzugefügt werden, z. B. `ns=3;s="DB_Data"."Value"`.

Für jede Variable liest der Adapter den Datentyp, die Zugriffsstufe, die Beschreibung, die technische Einheit und den Wertebereich und legt den Datenpunkt mit den passenden `type`, `role`, `unit`, `min`, `max`, `read` und `write` an.

### Werte

- Die Werte kommen per Abonnement und nicht per Abfrage (Polling).
- Strukturen (z. B. UDTs der S7-1500) werden als JSON angezeigt und können ebenfalls als JSON geschrieben werden.
- Arrays werden als JSON-Arrays angezeigt.
- Der OPC-UA-Status wird als Qualität `q` des Datenpunkts geschrieben: Ein fehlerhafter Wert behält seinen letzten Wert mit `q` = `0x41` (oder `0x42`, wenn das Gerät nicht verbunden ist, `0x84` bei einem Sensorfehler, `0x44` bei einem Gerätefehler). Ein unsicherer Wert erhält `q` = `0x40`.
- Bei einem Verbindungsverlust erhalten alle Datenpunkte `q` = `0x42`.
- Schreiben Sie einen Wert mit `ack=false`, um ihn an den Server zu senden. Akzeptiert der Server den Wert, wird der Datenpunkt mit `ack=true` bestätigt (abschaltbar). Lehnt der Server ihn ab, wird eine Warnung mit dem Grund protokolliert.

### Abonnement-Einstellungen

| Einstellung                | Standard | Beschreibung                                                                                                                       |
| -------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Veröffentlichungsintervall | 1000 ms  | Wie oft der Server die gesammelten Änderungen sendet                                                                               |
| Abtastintervall            | 100 ms   | Wie oft der Server die Werte intern liest                                                                                          |
| Warteschlangengröße        | 10       | Wie viele Änderungen pro Variable der Server zwischen zwei Veröffentlichungen speichert                                            |
| Totband                    | keiner   | `absolute`: Es werden nur Änderungen gemeldet, die größer als der Wert sind, `percent`: in Prozent des EU-Bereichs. Nur für Zahlen |
| Zeitstempel                | lokal    | `local`: Empfangszeitpunkt in ioBroker, `source`: Zeitstempel der SPS, `server`: Zeitstempel des OPC-UA-Servers                    |

Abtastintervall, Warteschlangengröße und Totband lassen sich pro Variable im `native` ihres Objekts einstellen: `samplingInterval`, `queueSize`, `deadbandType` (`none`, `absolute` oder `percent`) und `deadbandValue`.

### Verwendung in Skripten

Der Client bietet die folgenden Befehle mit `sendTo` an. Ein Knoten kann über seine Knoten-ID oder über die ID seines ioBroker-Datenpunkts angegeben werden.

```js
// read one or several nodes
sendTo('opcua.0', 'read', 'ns=3;s="DB_Data"."Temperature"', result => {
    // {nodeId, value: {dataType, value}, statusCode: {value, name}, q, sourceTimestamp, serverTimestamp}
    log(JSON.stringify(result));
});
sendTo('opcua.0', 'read', ['ns=2;i=1001', 'ns=2;i=1002'], results => log(JSON.stringify(results)));

// write a value (the data type is read from the server, if not given)
sendTo('opcua.0', 'write', { nodeId: 'ns=2;i=1001', value: 42 }, result => {
    if (result.error) {
        log(`Cannot write: ${result.error}`, 'warn');
    }
});
// write a structure as JSON
sendTo('opcua.0', 'write', { nodeId: 'ns=3;s="DB_Data"."Recipe"', value: { speed: 10, name: 'test' } });

// call a method
sendTo('opcua.0', 'call', { objectId: 'ns=2;s=Machine', methodId: 'ns=2;s=Machine.Start', inputArguments: [1, 'auto'] }, result => {
    // {statusCode, outputArguments: [...]}
    log(JSON.stringify(result));
});

// read the history of a variable (if the server keeps it)
sendTo('opcua.0', 'history', { nodeId: 'ns=2;i=1001', start: Date.now() - 3600000, end: Date.now(), count: 100 }, result => {
    // {result: [{val, ts, q}, ...]}
    log(JSON.stringify(result));
});

// browse the address space
sendTo('opcua.0', 'browse', 'ns=0;i=85', result => log(JSON.stringify(result.list)));

// subscribe a node (creates the state) or unsubscribe it
sendTo('opcua.0', 'add', { nodeId: 'ns=2;i=1001' });
sendTo('opcua.0', 'del', { nodeId: 'ns=2;i=1001' });
```

Jeder Befehl antwortet mit `{error: 'text'}`, wenn er fehlschlägt.

## Server

Der Server veröffentlicht alle Datenpunkte, die zu den Masken passen, z. B. `javascript.0.*, hm-rpc.0.*`. Die URL lautet `opc.tcp://<host>:<port>/UA/<name>` (Standardport 4840).

- Der Adressraum folgt der Struktur der ioBroker-Objekte (Ordner `IOBroker`, danach ein Ordner pro Instanz, z. B. `javascript.0`). Die Knoten-ID einer Variablen lautet `ns=1;s=<state ID>`.
- Unterstützte Typen: Zahl (`Double`), Zeichenkette, Boolean und JSON (als Zeichenkette). Name, Beschreibung, Einheit und Wertebereich des Datenpunkts werden veröffentlicht (Zahlen mit Einheit oder Wertebereich als `AnalogItem` mit `EngineeringUnits` und `EURange`).
- Änderungen werden sofort an die abonnierten Clients gesendet. Die Qualität `q` eines Datenpunkts wird als OPC-UA-Status veröffentlicht.
- Ein Client darf einen Datenpunkt schreiben, wenn `common.write` nicht `false` ist. Der Wert wird mit `ack=false` gesetzt, sodass der Adapter des Datenpunkts ihn ausführt. Das Lesen eines Wertes verändert den Datenpunkt nie.
- Neue und gelöschte Datenpunkte werden während des Serverbetriebs im Adressraum hinzugefügt bzw. entfernt.
- Der Reiter **Server** zeigt die Endpunkte, die Anzahl der veröffentlichten Datenpunkte und die verbundenen Clients an.

### Sicherheit des Servers

| Einstellung                | Standard       | Beschreibung                                                                                                             |
| -------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Anonymen Zugriff erlauben  | An             | Clients können ohne Benutzername verbinden. Deaktivieren Sie dies, wenn das Netzwerk nicht vertrauenswürdig ist.         |
| ioBroker-Benutzer zulassen | aus            | Clients können sich mit Namen und Passwort eines ioBroker-Benutzers anmelden.                                            |
| Zusätzlicher Benutzer      |                | Ein Benutzer mit einem Passwort nur für OPC UA                                                                           |
| Nur lesen                  | aus            | Clients können keine Werte schreiben.                                                                                    |
| Minimale Sicherheit        | keiner         | `sign` oder `signAndEncrypt` verbietet unverschlüsselte Verbindungen.                                                    |
| Serverzertifikat           | Selbstsigniert | Für jede Installation wird ein selbstsigniertes Zertifikat erstellt, oder die Zertifikate von ioBroker werden verwendet. |

Angebotene Sicherheitsrichtlinien: None (nur, wenn erlaubt), Basic256Sha256, Aes128\_Sha256\_RsaOaep und Aes256\_Sha256\_RsaPss.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 3.2.1 (2026-12-20)
- (@GermanBluefox) Updated node-opcua to 2.196. It is an ES module now and is loaded with `require()` of Node.js 22
- (@GermanBluefox) Reading the history no longer returns the empty bounding values

### 3.2.0 (2026-12-20)
- (@GermanBluefox) Fixed the empty page on "Test connection" when the password has special characters (#353) and the test uses now the entered URL
- (@GermanBluefox) Added the search of endpoints with their security settings
- (@GermanBluefox) The client creates states with type, role, unit, min, max, read and write from the server (data type, access level, EngineeringUnits, EURange)
- (@GermanBluefox) Structures are shown as JSON and can be written (#13). Members of structures can be expanded in the browser
- (@GermanBluefox) The OPC UA status is written as quality `q`, a lost connection sets `q` of all states to `0x42`, after the reconnection the values are read again
- (@GermanBluefox) "Test connection" explains the usual reasons of a failure (wrong password, untrusted certificate, wrong security mode, wrong address)
- (@GermanBluefox) Writing checks the result of the server, the state is confirmed with `ack=true` only if the server accepted the value
- (@GermanBluefox) Fixed writing of DateTime, Int64 and arrays; values are written without time stamps, so S7 accepts them
- (@GermanBluefox) Added settings for publishing interval, sampling interval, queue size, deadband and time stamp source (also per variable)
- (@GermanBluefox) The subscription is restored after a reconnection, namespace indices are resolved by namespace URI
- (@GermanBluefox) Added the commands `read`, `write`, `call`, `history` and `browse` for scripts
- (@GermanBluefox) Nodes can be added by node ID
- (@GermanBluefox) Server: added authentication (anonymous, ioBroker users, own user), read only mode and minimal security
- (@GermanBluefox) Server: changes are pushed immediately instead of being polled every second, values written by clients are set with `ack=false`
- (@GermanBluefox) Server: reading a value by a client no longer sets the state to `ack=true`
- (@GermanBluefox) Server: name, description, unit and range of the states are published, added and deleted states are updated while running
- (@GermanBluefox) Server: the tab shows the endpoints and the connected clients
- (@GermanBluefox) New instances use the standard port 4840 of OPC UA for the server
- (@GermanBluefox) Every installation creates its own certificate now (in the data folder of the instance), instead of using the certificate delivered with the package. Clients that trusted the old certificate must trust the new one

### 3.1.0 (2026-12-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (@GermanBluefox) The port of the OPC UA server is reported to js-controller 8, which warns when a port is used twice

### 3.0.0 (2026-08-13)
* (@GermanBluefox) The adapter no longer terminates the host process in compact mode
* (@GermanBluefox) Added the missing admin dependency and the role of `info.event`
* (@GermanBluefox) Fixed the authentication with user name and password (#64)
* (@GermanBluefox) Adapter requires js-controller >= 6.0.11 now
* (proarsing) The OPC UA server was fixed and the tags are structured now like a unified namespace
* (proarsing) Connected clients are shown in `info.connection`
* (@GermanBluefox) The server uses now the configured certificates
* (@GermanBluefox) The adapter was migrated to TypeScript
* (@GermanBluefox) GUI was migrated to React 19 and MUI 9
* (@GermanBluefox) GUI uses now the design of admin 8
* (@GermanBluefox) The password is stored encrypted now. It must be entered anew
* (@GermanBluefox) The client subscribes only on its own variables and no longer on all own objects
* (@GermanBluefox) Node.js 22 is required now

### 1.2.1 (2025-07-10)
* (bluefox) GUI was migrated vite
* (bluefox) Backend was changed for new js-controller

## License
The MIT License (MIT)

Copyright (c) 2024-2026, Denis Haev (dogafox@gmail.com)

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
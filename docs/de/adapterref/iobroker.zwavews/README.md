---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.zwavews/README.md
title: ioBroker.zwavews
hash: pY/VALaBqB/bY7jTnHin3B2N+aJoh+Zu2MnEMtB8bB4=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.zwavews.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.zwavews.svg)
![Anzahl der Installationen](https://iobroker.live/badges/zwavews-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/zwavews-stable.svg)
![NPM](https://nodei.co/npm/iobroker.zwavews.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/arteck/ioBroker.zwavews/workflows/Test%20and%20Release/badge.svg)
![CodeQL](https://github.com/arteck/ioBroker.zwavews/actions/workflows/codeql.yml/badge.svg?branch=main)

<img src="admin/zwavews.png" width="200" />

# ioBroker.zwavews

**Tests:**

## zwave-WS-Adapter für ioBroker

Der `zwavews` Ein Adapter verbindet ein[`zwave-js-ui`](https://zwave-js.github.io/zwave-js-ui/#/) Es wird an ioBroker angebunden und entsprechende Datenpunkte für Geräte, Werte und Status erstellt. Dadurch lassen sich Z-Wave-Geräte komfortabel in Visualisierungen, Logik und Automatisierungen verwenden.

Der Adapter führt [ioBroker.type-detector](https://github.com/ioBroker/ioBroker.type-detector) für unterstützte Wertdatenpunkte getrennt für jeden Z-Wave-Endpoint aus. Die erkannten Typen werden auf dem Geräteobjekt in `native.typeDetector` gespeichert, endpointspezifische Ergebnisse in `native.typeDetectorEndpoints`. `native.commandClasses` listet die Command Classes auf, die durch Knotenwerte repräsentiert werden, ohne diese Werte zu speichern. Die Erkennung wird nach der Knoteninitialisierung sowie nach value-add-, value-remove- oder Metadaten-Ereignissen aktualisiert. Ihr Status wird in `native.typeDetectorStatus` festgehalten: `ok`, `no-values`, `stale` (unvollständige oder widersprüchliche Informationen), `read-error` oder `error`. Veraltete oder fehlgeschlagene Ergebnisse dürfen nicht als aktuell angenommen werden.

Bestehende Datenpunktrollen werden durch die Erkennung nicht verändert. Für die Erkennung kann eine bekannte Rolle vorübergehend abgeleitet werden, wenn ein Datenpunkt die generische Rolle `state` hat. Neue Datenpunkte erhalten Rollen, die aus den verfügbaren Metadaten abgeleitet werden. Eine zuvor erstellte Rolle `button.stop.blind` auf einem `restorePrevious`-Wert ist falsch und wird als Warnung protokolliert, aber nicht automatisch geändert. Die Klassifizierung ist heuristisch: Insbesondere die Richtung und Pegelskalierung von Rollläden müssen gerätespezifisch überprüft werden.

Neue Wertdatenpunkte sind nur dann schreibbar, wenn die Gerätemetadaten dies erlauben. Ein ausdrücklich als nur lesbar gekennzeichneter Wert, der durch die Typerkennung unterstützt wird, korrigiert auch die Schreibberechtigung eines bestehenden passenden Datenpunkts, ohne dessen Rolle zu ändern. Metadaten, die nach einem unvollständigen Wertereignis eintreffen, füllen die initialen Datenpunkteigenschaften nur dann aus, wenn sie nicht bearbeitet wurden. Widersprüchliche gespeicherte Metadaten bleiben erhalten und markieren die Erkennung als veraltet.

### Merkmale

- **Echtzeitkommunikation** : Empfängt umgehend Aktualisierungen von Gerätewerten und -status über WebSocket.
- **Automatische Erkennung** : Erstellt und aktualisiert automatisch die Geräte- und Statusstruktur in ioBroker. `zwave-js-ui` Knoten.
- **Geräteverwaltung** : Akkustand, Verbindungsstatus und detaillierte Gerätemetriken können direkt über die ioBroker-Oberfläche eingesehen werden.
- **Firmware-Updates** : Verfolgen Sie den Fortschritt von Firmware-Updates direkt über die Protokolle und Statusanzeigen des Adapters.
- **Zustandssteuerung** : Befehle senden und Werte nativ über den ioBroker-Objektbaum aktualisieren.
- **Unterstützung für WebSocket** : Sie können eine Verbindung herstellen mit `zwave-js-ui` über WebSocket.

## Adapterdokumentation

Es ist erforderlich, zwave-js-ui zu installieren (es ist möglich, die zwave2-Geräte auf zwave-js-ui zu migrieren. Kopieren Sie die JSON-Cache-Datei von /opt/iobroker/iobroker-data/zwave2/ in das Speicherverzeichnis der Z-Wave JS UI. Starten Sie anschließend zwave-js-ui) und die WS-Kommunikation zu aktivieren.<br> Der Wechsel vom Z-Wave2-Adapter ist einfach, da alle Informationen auf dem Koordinator gespeichert sind.<br> Sie müssen die batteriebetriebenen Geräte nur einmal aufwecken, damit zwave-js-ui sie wieder lesen kann, oder Sie migrieren von zwave2.<br>

<img width="1444" height="740" alt="grafik" src="https://github.com/user-attachments/assets/876a81d3-04ab-43c6-914e-86772d0188e1" />
<p></p>

Aktivieren Sie die WS-Servereinstellungen in `zwave-js-ui` Wir verwenden dafür die Home Assistant-Einstellungen:

<img width="1887" height="479" alt="grafik" src="https://github.com/user-attachments/assets/6ed8cf36-2d91-435f-91d7-86e430bb0c6c" />

## Einbindung neuer Geräte

1. Wählen Sie die Sicherheitsstufe in `info.inclusion_security` (optional). Die Auswahl gilt für eine einzelne Einbindung und wird danach wieder auf `default` zurückgesetzt. Ein unbekannter Wert oder eine Änderung während einer geöffneten Einbindung wird nicht akzeptiert: Die vorherige Auswahl wird zurückgeschrieben.

| Wert       | Strategie                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| `default`  | S2, falls das Gerät es unterstützt, S0 nur für Geräte, die es benötigen (z. B. Türschlösser), andernfalls unverschlüsselt |
| `s2`       | S2, falls das Gerät es unterstützt, andernfalls unverschlüsselt (ein Gerät ohne S2 wird nicht mit S0 eingebunden)         |
| `s0`       | S0, falls das Gerät es unterstützt, auch für ein Gerät mit S2, andernfalls unverschlüsselt                                |
| `insecure` | unverschlüsselt                                                                                                           |

2. Setzen Sie `info.inclusion` auf `true` und versetzen Sie das Gerät in den Einbindungsmodus.
3. Wenn das Gerät nach seiner PIN fragt, schreiben Sie die ersten 5 Ziffern seines DSK in `info.inclusion_pin`.

`info.inclusion_message` beschreibt in Klartext, was passiert. `info.inclusion_state` enthält dasselbe als JSON mit festen Werten für Skripte und Benutzeroberflächen:

| Feld        | Werte                                                                                                                                                                                                                                              |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `v`         | Version dieses Formats: 1                                                                                                                                                                                                                          |
| `step`      | `idle`, `open` (Geräte können beitreten), `securing` (ein Gerät wurde gefunden, Schlüssel werden ausgetauscht), `pin` (Z-Wave JS wartet auf die PIN). Die nächste Einbindung kann bei `idle` beginnen, auch während ein Gerät noch interviewt wird |
| `security`  | Auswahl der aktuellen oder letzten Einbindung                                                                                                                                                                                                      |
| `endsAt`    | Ende der geöffneten Einbindung (ms), 0 = kein Countdown (`open` mit 0: außerhalb dieses Adapters geöffnet oder durch einen Verbindungsabbruch offen geblieben und gerade geschlossen)                                                              |
| `dsk`       | bei `pin`: der DSK ohne seine ersten 5 Ziffern                                                                                                                                                                                                     |
| `end`       | wie der letzte Start bzw. die letzte Einbindung endete: `none` (läuft noch, oder ein Gerät wurde gefunden), `stopped`, `timeout`, `aborted`, `failed`, `refused`, `disconnected`                                                                   |
| `endReason` | bei `refused`: `busy`, `sending_off` (`info.sendMessageAllowed`), `not_connected`, `error`                                                                                                                                                         |
| `devices`   | die letzten 10 Geräte, neueste zuerst                                                                                                                                                                                                              |

| Feld eines Geräts               | Werte                                                                                                                                                                                                                                                                         |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node`, `id`                    | Knotennummer und Objekt-ID, z. B. 12 und `nodeID_012`                                                                                                                                                                                                                         |
| `step`                          | `found`, `secured` (beigetreten), `reading` (Interview), `ready` (Interview abgeschlossen, Objekte erstellt), `failed`. Schlägt der letzte Interviewversuch fehl, während der Adapter nicht verbunden ist, bleibt das Gerät auf `reading`, bis Z-Wave JS es erneut interviewt |
| `chosen`                        | die Auswahl, mit der es eingebunden wurde (`default`, falls unbekannt, z. B. wenn es von einem anderen Controller eingebunden wurde)                                                                                                                                          |
| `security`                      | `s2_access`, `s2_auth`, `s2_unauth`, `s0`, `none`, leer = noch nicht bekannt                                                                                                                                                                                                  |
| `securityError`                 | leer, oder der Grund, warum der Schlüsselaustausch fehlschlug: `cancelled`, `no_keys`, `no_callbacks`, `timeout`, `wrong_parameters`, `device_cancelled`, `wrong_pin`, `wrong_level`, `s0_downgrade`, `unknown`                                                               |
| `error`                         | bei `failed`: `not_secured` (Z-Wave JS interviewt ein Gerät nach einem fehlgeschlagenen S2-Schlüsselaustausch nicht: Entfernen Sie es und binden Sie es erneut ein), `not_reachable`, `attempts` (alle Interviewversuche fehlgeschlagen), `disconnected`                      |
| `foundAt`, `joinedAt`, `doneAt` | Zeit in ms, 0 = noch nicht                                                                                                                                                                                                                                                    |

## Entfernen von Geräten

Zwei Befehle entfernen ein Gerät aus dem Z-Wave-Netzwerk, für Skripte und Benutzeroberflächen:

```js
sendTo('zwavews.0', 'startRemoval', { node: 13, mode: 'button' }, answer => log(JSON.stringify(answer)));
sendTo('zwavews.0', 'stopRemoval', {}, answer => log(JSON.stringify(answer)));
```

| `mode`   | Was geschieht                                                                                                                                                                                                                                                              |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `button` | Z-Wave JS wartet 120 Sekunden lang darauf, dass ein Gerät in den Ausschlussmodus versetzt wird (meist durch Drücken seiner Taste). **Jedes** Gerät, das in den Ausschlussmodus versetzt wird, verlässt das Netzwerk, auch ein anderes als `node`                           |
| `gone`   | für ein defektes oder verlorenes Gerät: Z-Wave JS entfernt es aus dem Controller, wenn es nicht antwortet. Verwenden Sie ihn nicht für ein batteriebetriebenes Gerät, das noch funktioniert: Es schläft und antwortet ebenfalls nicht. `stopRemoval` kann es nicht stoppen |

Wenn Z-Wave JS den Knoten nicht mehr kennt, löschen beide Modi nur dessen verbliebene Objekte.

Die Antwort kommt innerhalb von 5 Sekunden: `{ ok: true }` (gestartet oder gestoppt, das Ergebnis folgt in `info.removal_state`) oder `{ ok: false, error }` (nichts gestartet, `info.removal_state` ist unverändert):

| `error`         | Grund                                                                                                                                                                                                                       |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `busy`          | eine Einbindung oder eine andere Entfernung läuft, oder Z-Wave JS ist beschäftigt. Während eine Entfernung läuft, wird auch eine Einbindung als `busy` abgelehnt. Für `stopRemoval`: Eine Entfernung mit Modus `gone` läuft |
| `sending_off`   | `info.sendMessageAllowed` ist ausgeschaltet (gilt nicht für `stopRemoval`)                                                                                                                                                  |
| `not_connected` | keine Verbindung zu Z-Wave JS                                                                                                                                                                                               |
| `controller`    | der Knoten ist der Controller selbst                                                                                                                                                                                        |
| `bad_request`   | `node` oder `mode` fehlt oder ist falsch                                                                                                                                                                                    |
| `error`         | Z-Wave JS hat abgelehnt oder hat nicht rechtzeitig geantwortet                                                                                                                                                              |

`info.removal_state` liefert die laufende oder letzte Entfernung als JSON mit festen Werten:

| Feld                                  | Werte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `v`                                   | Version dieses Formats: 1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `step`                                | `idle`, `open` (Modus `button`: Z-Wave JS wartet auf ein Gerät), `removing` (Modus `gone`: läuft)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `node`, `mode`                        | aus dem Befehl                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `startedAt`, `endsAt`                 | Zeit in ms; `endsAt` ist 0, wenn keine Ausschlussphase offen ist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `end`                                 | wie es endete: `none` (läuft noch oder wurde nie gestartet), `removed` (der Knoten ist entfernt, seine Objekte sind gelöscht), `other` (ein anderer Knoten hat das Netzwerk verlassen: seine Objekte bleiben erhalten, als gelöscht markiert, mit Status `dead`), `answers` (Modus `gone`: das Gerät antwortet noch), `not_failed` (Modus `gone`: der Controller führt das Gerät nicht als ausgefallen), `nothing` (Z-Wave JS hat die Ausschlussphase beendet, ohne einen Knoten zu entfernen: meist gehört das Gerät zu einem anderen Netzwerk, oder ein anderes Programm hat die Ausschlussphase gestoppt), `stopped`, `timeout`, `disconnected` (Verbindung verloren oder Adapter neu gestartet: Starten Sie ihn erneut, um herauszufinden, ob der Knoten entfernt ist), `failed` |
| `removed`, `removedId`, `removedName` | der Knoten, der das Netzwerk verlassen hat: Nummer, Objekt-ID und sein Name davor; 0 und leer, wenn keiner es verlassen hat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

## Changelog
### **WORK IN PROGRESS**
* (DutchmanNL) add the removal of a device from the Z-Wave network (commands `startRemoval` and `stopRemoval`, state `info.removal_state`), see [Removal of devices](#removal-of-devices)
* (DutchmanNL) fix "node removed" event (read the fields Z-Wave JS sends): a node that left the network is marked as deleted again, with status `dead`

### 2.0.1 (2026-12-26)
* (DutchmanNL) add a security choice for the next inclusion (`info.inclusion_security`: default, S2, S0, unencrypted) and the state of the inclusion and its devices as JSON with fixed values (`info.inclusion_state`)

### 2.0.0 (2026-12-25)
* (arteck) add typeDetector functions

### 1.2.1 (2026-12-23)
* (DutchmanNL) add inclusion of new devices: switch `info.inclusion` (open for 240 seconds, then closes itself; a refused stop is repeated; one the adapter opened is closed at once if it is still open after a lost connection or an adapter restart, end time in `info.inclusion_deadline`), countdown `info.inclusion_timeout`, messages `info.inclusion_message` (opened, closed, security classes, PIN, device joined, interview), S2 PIN via `info.inclusion_pin` (cleared at adapter start); security classes and PIN are answered only for an inclusion the adapter opened
* (DutchmanNL) fix "node added", "grant security classes" and "validate dsk and enter pin" events (read the fields Z-Wave JS sends); create `info.inclusion_status` and `info.exclusion_status`
* (DutchmanNL) fix: a reconnect to Z-Wave JS no longer fakes key presses or scene events: stateless values (metadata `stateful: false`: Central Scene keys, Scene Activation, the Basic and Multilevel Switch event) are created but no longer written with their fallback (0 = KeyPressed, scene 1); only a value notification writes them

### 1.2.0 (2026-11-15)
* (arteck) fix https://github.com/arteck/ioBroker.zwavews/issues/123
* (arteck) fix eventData

### 1.1.0 (2026-08-20)
* (arteck) fix reconnect ws
* (arteck) add re-interview button
* (arteck) fix admin

## License

MIT License

Copyright (c) 2026 Arthur Rupp <arteck@outlook.com>,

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
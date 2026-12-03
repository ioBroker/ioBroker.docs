---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.netatmo/README.md
title: ioBroker.netatmo
hash: MHRbijXaU5IGdu/n+78gnpjAy5AOUmlCnpPLZIlsdsM=
---
![Logo](../../../en/adapterref/iobroker.netatmo/admin/netatmo.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.netatmo.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.netatmo.svg)
![Anzahl der Installationen](https://iobroker.live/badges/netatmo-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/netatmo-stable.svg)
![NPM](https://nodei.co/npm/iobroker.netatmo.png?downloads=true)
![Testen und Release](https://github.com/PArns/ioBroker.netatmo/actions/workflows/test-and-release.yml/badge.svg?branch=master)

# ioBroker.netatmo

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) !

## Wozu dient dieser Adapter?

Der Adapter bringt Ihre Netatmo-Geräte in ioBroker. Sie sehen deren Werte (z. B. Temperatur, Regen, Türklingel) als Datenpunkte und können sie in Skripten und Visualisierungen verwenden. Einige Geräte lassen sich auch steuern (z. B. Kamera ein/aus, Rollläden).

| Produkt                                                     | Was Sie erhalten                                                  | Eigene Zugangsdaten nötig?     |
| ----------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------ |
| Wetterstation mit ihren Modulen (Außen, Regen, Wind, Innen) | Messwerte, Min/Max, Trends, Batterie                              | NEIN                           |
| Gesunder-Zuhause-Coach                                      | Luftqualität, CO2, Luftfeuchtigkeit, Lärm                         | NEIN                           |
| Kameras (Welcome, Presence) und Tür-/Fenstersensoren        | Status, Ereignisse, Personen zu Hause, Kamera ein/aus, Livestream | empfohlen (Livestream nur mit) |
| iDiamant / Bubendorff Rollläden                             | Position, öffnen/schließen/stoppen                                | NEIN                           |
| Intelligente Video-Türklingel                               | Klingeln, Anrufe, Ereignisse                                      | Ja                             |
| Smart Smoke Alarm, Smart Carbon Monoxide Alarm              | Status, Alarme                                                    | Ja                             |

Thermostate und Ventile (Netatmo Energy) sind nicht Teil dieses Adapters.

## Was Sie benötigen

- Ein Netatmo-Konto mit Ihren Geräten.
- Empfohlen: **eigene Zugangsdaten** für die Netatmo-Schnittstelle (kostenlos, dauert etwa 2 Minuten, siehe Schritt 2 unten). Netatmo nennt das eine "App", gemeint ist aber nicht die Netatmo-App auf Ihrem Telefon oder Tablet. Ohne eigene Zugangsdaten verwendet der Adapter Zugangsdaten, die alle ioBroker-Nutzer gemeinsam nutzen: Kameras und Rollläden werden dann nur alle 20 Minuten aktualisiert; Türklingel, Rauch- und CO-Alarme sowie der Kamera-Livestream benötigen eigene Zugangsdaten.
- Nur für Sofortmeldungen von Kameras, Türklingel, Rauch- und CO-Alarm: der ioBroker [iot adapter](https://github.com/ioBroker/ioBroker.iot) mit einem ioBroker-Pro-Konto (Assistant- oder Remote-Lizenz). Ohne ihn werden diese Geräte trotzdem aktualisiert, nur alle paar Minuten statt sofort.

## Einrichtung in 3 Schritten

Öffnen Sie die Einstellungen der Adapter-Instanz.

1. Wählen Sie **Ihre Produkte** im Reiter "Devices & login" aus.
2. **Eigene Zugangsdaten** (empfohlen):
   - Klicken Sie auf "Create Netatmo app" und melden Sie sich mit Ihrem Netatmo-Konto an. Dadurch werden kostenlose Zugangsdaten auf der Netatmo-Entwicklerseite <https://dev.netatmo.com> erstellt, auf Ihrem Telefon wird nichts installiert.
   - Füllen Sie das Formular aus (z. B. Name "ioBroker" und eine kurze Beschreibung) und speichern Sie.
   - Kopieren Sie die "client ID" und das "client secret" der neuen App in die beiden Felder der Adapter-Einstellungen.
3. **Anmelden**: Klicken Sie auf "Log in with Netatmo", melden Sie sich an und erlauben Sie den Zugriff. Der Adapter speichert die Anmeldung und startet neu. Öffnet sich kein Fenster, erlauben Sie Pop-ups für die ioBroker-Admin-Seite.

Wiederholen Sie Schritt 3 jedes Mal, wenn Sie die Produkte oder die Zugangsdaten ändern, sonst fehlen unter Umständen einige Daten.

Wenn Sie Kameras, Türklingel oder Alarme nutzen und den iot adapter haben: Wählen Sie Ihre iot-Instanz im Reiter "Realtime events" aus.

Im Reiter "Advanced" sehen Sie, wie viele Anfragen der Adapter in der letzten Stunde an Netatmo gesendet hat und wie oft er Ihre Geräte aktuell aktualisiert, siehe [Wie oft werden Daten aktualisiert?](#how-often-is-data-updated). Die Höhe für die Taupunktberechnung wird von Netatmo übernommen und dort angezeigt; setzen Sie das Häkchen bei "Enter elevation manually" nur, wenn sie falsch ist.

## Verwendung der Daten

Alle Daten finden Sie im Reiter Objekte unter `netatmo.0`, sortiert nach Zuhause und Gerät.

- `netatmo.0.info.connection` zeigt an, ob die Verbindung zu Netatmo funktioniert.
- Jedes Gerät zeigt seinen Status im Ordner `info` an, siehe [Gerätestatus](#device-status).
- **Türklingel:** `ring` wechselt zu `true`, wenn jemand klingelt (auch wenn niemand antwortet), und springt nach 60 Sekunden wieder zurück auf `false`. `incoming_call`, `missed_call` und `accepted_call` zeigen Zeitpunkt und Schnappschuss des letzten Anrufs. Netatmo sendet diese Meldungen mit einer Verzögerung von einigen Sekunden bis etwa 2 Minuten, und ein angenommener Anruf wird nicht immer gemeldet.
- **Kameras:** Jede bekannte Person hat `atHome` (`true`, wenn zu Hause) und `last_seen`; wenn eine Kamera eine bekannte Person sieht, ändert sich `atHome` sofort (mit dem iot adapter). Das letzte Ereignis jeder Kamera steht in `LastEventData.<camera>`: `type` 1 = Mensch, 2 = Tier, 3 = Fahrzeug, 4 = große Bewegung und 5 = kleine Bewegung eines Tür-/Fenstersensors, 6 = Tür/Fenster geöffnet, 7 = Sirene.
- **Bildlinks:** Die Links in `snapshot_url` und `vignette_url` (Türklingel und Kameras) sind nur wenige Stunden gültig; die Dauer legt Netatmo fest. Danach lässt sich der Link nicht mehr öffnen. Verwenden Sie sie sofort, zum Beispiel um das Bild per Telegram zu senden, wenn jemand klingelt. Für ein dauerhaftes Bild in einer Visualisierung sind sie nicht geeignet.
- **Rauch- und CO-Alarm:** Die neuesten Alarme werden bei jeder Aktualisierung ebenfalls übernommen, sodass sie auch ohne den iot adapter erscheinen, nur einige Minuten später.
- **Rollläden:** Setzen Sie `targetPosition` (0-100 %, `-1` = Stopp, `-2` = Jalousie-Modus für Rollläden mit verstellbaren Lamellen) oder verwenden Sie die Schaltflächen `open`, `close` und `stop`. Netatmo meldet Positionsänderungen, die mit der Fernbedienung oder der Netatmo-App vorgenommen wurden, nicht sofort; sie erscheinen mit der nächsten Aktualisierung.

### Wie oft werden Daten aktualisiert?

Ab dem 1. März 2027 erlaubt Netatmo nur noch 100 Anfragen pro Nutzer und Stunde (vorher: 500). Der Adapter plant die Aktualisierungen daher selbst, Sie müssen nichts einstellen:

| Geräte                                           | Wie oft                                                                                                                                                                  |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Wetterstation, Home Coach                        | alle 10 Minuten, direkt nachdem das Gerät neue Werte an Netatmo gesendet hat (das geschieht etwa alle 10 Minuten, häufigere Anfragen würden keine neueren Werte liefern) |
| Kameras, Türklingel, Rauch-/CO-Alarme, Rollläden | so oft, wie die verbleibenden Anfragen erlauben: höchstens alle 5 Minuten mit eigenen Zugangsdaten; ohne eigene Zugangsdaten Kameras und Rollläden alle 20 Minuten       |

Der Adapter zählt jede Anfrage mit, auch Schaltvorgänge (z. B. Rollläden, Kameraüberwachung), Anmeldungen und Neustarts, und nutzt höchstens 85 der 100 Anfragen pro Stunde. Wenn Sie viel schalten, aktualisiert er automatisch seltener (spätestens alle 30 oder 60 Minuten) und danach wieder schneller. Meldet Netatmo weiterhin das Limit (z. B. weil andere Programme dasselbe Netatmo-Konto nutzen), verwendet der Adapter für die nächsten 24 Stunden weniger Anfragen.

Klingeln, Personen und Alarme sind nicht betroffen, wenn Sie den iot adapter nutzen: Sie kommen sofort als Echtzeit-Ereignisse an.

Die aktuellen Werte stehen in den Datenpunkten `info.requests.lastHour` (Anfragen in der letzten Stunde), `info.requests.limit` (höchstens vom Adapter genutzt) und `info.requests.plan` (aktuelle Aktualisierungsintervalle).

### Gerätestatus

Jedes Gerät hat einen Ordner `info` mit den Werten, die Netatmo für diesen Gerätetyp bereitstellt:

| Zustand                                                    | Bedeutung                                                                                     |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `info.reachable`                                           | `false` wenn das Gerät nicht erreichbar ist, z. B. ohne WLAN- oder Funkverbindung             |
| `info.error`                                               | von Netatmo gemeldeter Fehler (Kameras, Türklingel, Alarme, Rollläden), leer, wenn in Ordnung |
| `info.wifi_strength`, `info.rf_strength`                   | Signalstärke (niedriger ist besser)                                                           |
| `info.wifi_status`, `info.rf_status`                       | Signal als Text: `good`, `average` oder `bad` (Wetterstation, Home Coach)                     |
| `info.battery`, `info.battery_level`, `info.battery_state` | Batterie in %, Spannung in mV, Batteriezustand                                                |
| `info.firmware`                                            | Firmware-Version                                                                              |

Wenn ein Gerät offline geht oder wieder online kommt, wird dies auch im Log protokolliert.

### Personen als abwesend oder anwesend markieren (Kameras)

Zum Beispiel für ein Alarmsystem in einem Skript:

```javascript
// all persons of all homes away
sendTo('netatmo.0', 'setAway');
// all persons of one home away
sendTo('netatmo.0', 'setAway', { homeId: '1234567890abcdefg' });
// only certain persons away
sendTo('netatmo.0', 'setAway', { homeId: '1234567890abcdefg', personsId: ['123123123123123'] });
// same parameters to mark persons as home
sendTo('netatmo.0', 'setHome', { homeId: '1234567890abcdefg' });
```

Der `homeId` ist der Name des obersten Ordners Ihres Hauses im Reiter Objekte, die Personen-IDs befinden sich im Ordner der bekannten Personen.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (@Schimi1983) README: test badge shows the master branch, translation badge removed (the adapter is not translated on Weblate)
* (@Schimi1983) README: picture links of doorbell and cameras are only valid for a few hours

### 4.4.0 (2026-12-02)
* (@Schimi1983) Weather station and Home Coach: the update is timed about one minute after the device has sent new values to Netatmo. Before, the values could be up to 10 minutes old when they were fetched; the number of requests stays the same
* (@Schimi1983) `info.requests.limit` was shown with the quality "initial value" (orange in the objects tab) when the limit equals the default of 85

### 4.3.1 (2026-12-02)
* (@Schimi1983) Netatmo library uses only the timers of the adapter; README links the older changelog

### 4.3.0 (2026-12-02)
* (@Schimi1983) The client secret is stored encrypted; an existing secret is encrypted automatically at the first start. Username and password of the old login (switched off by Netatmo in 2022) are removed from the configuration
* (@Schimi1983) Requests to Netatmo use the fetch built into Node.js instead of the deprecated package `request`, with a timeout of 60 seconds
* (@Schimi1983) Timers via the adapter (cleared automatically when the adapter stops)
* (@Schimi1983) Maintenance: package-lock.json committed, translations in the short format (`admin/i18n/<lang>.json`), tsconfig.json, VS Code settings, `@types/node`, release-script plugin manual-review, Dependabot with random schedule; macOS tests only with Node.js 24 (GitHub often cancels macOS jobs, which skipped the deploy)

### 4.2.1 (2026-12-02)
* (@Schimi1983) README and configuration: "access data" used consistently, cameras (persons at home, event types) described

### 4.2.0 (2026-12-02)
* (@Schimi1983) Configuration and README: which devices need own access data is described correctly (doorbell, smoke and CO alarm, camera live stream)
* (@Schimi1983) chai and mocha removed from devDependencies (included in `@iobroker/testing`)

Older changes: CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2016-2026 Patrick Arns <iobroker@patrick-arns.de>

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
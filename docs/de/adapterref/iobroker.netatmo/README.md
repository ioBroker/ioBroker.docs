---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.netatmo/README.md
title: ioBroker.netatmo
hash: q5bxD0H3kMrxq1CosG4IIqflEdSsRtEtq9Y0tliZrzg=
---
![Logo](../../../en/adapterref/iobroker.netatmo/admin/netatmo.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.netatmo.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.netatmo.svg)
![Anzahl der Installationen](https://iobroker.live/badges/netatmo-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/netatmo-stable.svg)
![NPM](https://nodei.co/npm/iobroker.netatmo.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/PArns/ioBroker.netatmo/actions/workflows/test-and-release.yml/badge.svg?branch=master)

# ioBroker.netatmo

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) !

## Wozu dient dieser Adapter?

Der Adapter bindet Ihre [Netatmo](https://www.netatmo.com)-Geräte in ioBroker ein. Sie sehen deren Werte (z. B. Temperatur, Regen, Türklingel-Signal) als Datenpunkte und können sie in Skripten und Visualisierungen verwenden. Einige Geräte lassen sich auch steuern (z. B. Kamera ein/aus, Rollläden).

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
- **Türklingel:** `ring` wechselt zu `true`, wenn jemand klingelt (auch wenn niemand antwortet), und springt nach 60 Sekunden wieder zurück auf `false`. `incomingCall`, `missedCall` und `acceptedCall` zeigen Zeitpunkt und Schnappschuss des letzten Anrufs. Netatmo sendet diese Meldungen mit einer Verzögerung von einigen Sekunden bis etwa 2 Minuten, und ein angenommener Anruf wird nicht immer gemeldet.
- **Kameras:** Jede bekannte Person hat `atHome` (`true`, wenn zu Hause) und `lastSeen`; wenn eine Kamera eine bekannte Person sieht, ändert sich `atHome` sofort (mit dem iot adapter). Das letzte Ereignis jeder Kamera steht in `lastEventData.<camera>`: `type` 1 = Mensch, 2 = Tier, 3 = Fahrzeug, 4 = große Bewegung und 5 = kleine Bewegung eines Tür-/Fenstersensors, 6 = Tür/Fenster geöffnet, 7 = Sirene.
- **Bilder:** Die Links in `snapshotUrl` und `vignetteUrl` (Türklingel und Kameras) sind nur wenige Stunden gültig. Diese Zeit legt Netatmo fest. Deshalb speichert der Adapter das Bild jedes Klingel- und Kameraereignisses sofort, siehe [Gespeicherte Bilder](#stored-pictures).
- **Rauch- und CO-Alarm:** Die neuesten Alarme werden bei jeder Aktualisierung ebenfalls übernommen, sodass sie auch ohne den iot adapter erscheinen, nur einige Minuten später.
- **Rollläden:** Setzen Sie `targetPosition` (0-100 %, `-1` = Stopp, `-2` = Jalousie-Modus für Rollläden mit verstellbaren Lamellen) oder verwenden Sie die Schaltflächen `open`, `close` und `stop` (nur `true` bewegt den Rollladen, `false` bewirkt nichts). Netatmo meldet Positionsänderungen, die mit der Fernbedienung oder der Netatmo-App vorgenommen wurden, nicht sofort; sie werden mit dem nächsten Update sichtbar.

### Wie oft werden Daten aktualisiert?

Ab dem 1. März 2027 erlaubt Netatmo nur noch 100 Anfragen pro Nutzer und Stunde (vorher: 500). Der Adapter plant die Aktualisierungen daher selbst, Sie müssen nichts einstellen:

| Geräte                                           | Wie oft                                                                                                                                                                  |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Wetterstation, Home Coach                        | alle 10 Minuten, direkt nachdem das Gerät neue Werte an Netatmo gesendet hat (das geschieht etwa alle 10 Minuten, häufigere Anfragen würden keine neueren Werte liefern) |
| Kameras, Türklingel, Rauch-/CO-Alarme, Rollläden | so oft, wie die verbleibenden Anfragen erlauben: höchstens alle 5 Minuten mit eigenen Zugangsdaten; ohne eigene Zugangsdaten Kameras und Rollläden alle 20 Minuten       |

Der Adapter zählt jede Anfrage mit, auch Schaltvorgänge (z. B. Rollläden, Kameraüberwachung), Anmeldungen und Neustarts, und nutzt höchstens 85 der 100 Anfragen pro Stunde. Wenn Sie viel schalten, aktualisiert er automatisch seltener (spätestens alle 30 oder 60 Minuten) und danach wieder schneller. Meldet Netatmo weiterhin das Limit (z. B. weil andere Programme dasselbe Netatmo-Konto nutzen), verwendet der Adapter für die nächsten 24 Stunden weniger Anfragen.

Klingeln, Personen und Alarme sind nicht betroffen, wenn Sie den iot adapter nutzen: Sie kommen sofort als Echtzeit-Ereignisse an.

Die aktuellen Werte stehen in den Datenpunkten `info.requests.lastHour` (Anfragen in der letzten Stunde), `info.requests.limit` (höchstens vom Adapter genutzt) und `info.requests.plan` (aktuelle Aktualisierungsintervalle).

### Gespeicherte Bilder

Für die Türklingel und die Kameras lädt der Adapter das Bild jedes Klingel- und Kameraereignisses herunter und speichert es in den Dateien von ioBroker. Im Ordner `pictures` des Geräts finden Sie:

- `last`: Link zum neuesten Bild dieses Geräts
- je einen Datenpunkt pro Ereignistyp (zum Beispiel `incomingCall`, `missedCall`, `human`, `animal`, `vehicle`): Link zum neuesten Bild dieses Typs
- `<type>List` (nur wenn mehr als ein Bild aufbewahrt wird): Liste der gespeicherten Bilder mit Zeitpunkt und Link

Die Links beginnen mit `/netatmo.0/…` und können direkt in vis und vis-2 (Bild-Widget) verwendet werden. Im Browser öffnen sie sich mit dem Web-Adapter, zum Beispiel `http://<ioBroker>:8082/netatmo.0/…`.

In der Konfiguration (Reiter "Realtime events") legen Sie fest, wie viele Bilder pro Gerät und Ereignistyp aufbewahrt werden: 1 = nur das neueste (Standard), bis zu 50, 0 = keine Bilder speichern. Die ältesten Bilder werden automatisch gelöscht. Viele Bilder benötigen Speicherplatz in den Dateien von ioBroker und im Backup.

Die Schaltfläche "Delete stored pictures" im selben Reiter entfernt alle Bilder der Instanz auf einmal, zum Beispiel um Speicherplatz freizugeben.

### Gerätestatus

Jedes Gerät hat einen Ordner `info` mit den Werten, die Netatmo für diesen Gerätetyp bereitstellt:

| Zustand                                                  | Bedeutung                                                                                                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `info.reachable`                                         | `false` wenn das Gerät nicht erreichbar ist, z. B. ohne WLAN- oder Funkverbindung                                                                                              |
| `info.unreachable`                                       | das Gegenteil von `info.reachable`: `true`, wenn das Gerät offline ist (wird von vis und der Alexa-/Google-Integration verwendet, um das Gerät als nicht verfügbar anzuzeigen) |
| `info.error`                                             | von Netatmo gemeldeter Fehler (Kameras, Türklingel, Alarme, Rollläden), leer, wenn in Ordnung                                                                                  |
| `info.wifiStrength`, `info.rfStrength`                   | Signalstärke (niedriger ist besser)                                                                                                                                            |
| `info.wifiStatus`, `info.rfStatus`                       | Signal als Text: `good`, `average` oder `bad` (Wetterstation, Home Coach)                                                                                                      |
| `info.battery`, `info.batteryLevel`, `info.batteryState` | Batterie in %, Spannung in mV, Batteriezustand                                                                                                                                 |
| `info.firmware`                                          | Firmware-Version                                                                                                                                                               |

Wenn ein Gerät offline geht oder wieder online kommt, wird dies auch im Log protokolliert.

### Update auf Version 5: neue Objektnamen

Version 5 bereinigt die Objekte. Der Adapter erledigt dies beim ersten Start automatisch, aber **Skripte, vis-Ansichten und Aliase, die Netatmo-Objekte verwenden, müssen einmalig angepasst werden**.

- **Neue Namen:** Alle Namen beginnen mit einem Kleinbuchstaben und enthalten keine Unterstriche, zum Beispiel `LastUpdate` → `lastUpdate`, `Temperature.TemperatureMax` → `temperature.temperatureMax`, `incoming_call` → `incomingCall`, `snapshot_url` → `snapshotUrl`. Ausnahmen: `CO2` → `co2`, `date_setup` → `setupDate`, `Last_fw_Upgrade` → `lastFirmwareUpgrade`. Home- und Geräteordner (z. B. `70-ee-50-…`) behalten ihre Namen.
- **Zeiten sind echte Zeitstempel:** Alle Zeiten (z. B. `lastUpdate`, `temperatureMaxDate`, `lastEvent`, `setupDate`) sind nun Zahlen (Millisekunden) statt Text. vis, vis-2 und Skripte können sie direkt formatieren, z. B. `formatDate(getState('netatmo.0.….lastUpdate').val, 'DD.MM.YYYY hh:mm')`.
- **Entfernt:** `snapshot_id`, `snapshot_key`, `vignette_id`, `vignette_key`, `face_id`, `face_key` sowie die `…_version`-Datenpunkte. Dabei handelte es sich um interne Netatmo-Schlüssel. Verwenden Sie stattdessen die Bildlinks (`snapshotUrl`, `vignetteUrl`, `faceUrl`) oder die [gespeicherten Bilder](#stored-pictures).
- **Verlauf (history, influxdb, sql):** Die Protokollierungseinstellungen und der letzte Wert werden in die neuen Objekte übernommen, die Protokollierung wird dort fortgesetzt. Vor dem Update protokollierte Werte bleiben unter dem alten Namen in der Datenbank erhalten.

<details>
<summary>All renamed names</summary>

| Vorher                       | Jetzt                        |
| ---------------------------- | ---------------------------- |
| `AbsoluteHumidity`           | `absoluteHumidity`           |
| `AbsolutePressure`           | `absolutePressure`           |
| `accepted_call`              | `acceptedCall`               |
| `AirQuality`                 | `airQuality`                 |
| `alim_status`                | `alimStatus`                 |
| `battery_level`              | `batteryLevel`               |
| `battery_state`              | `batteryState`               |
| `battery_status`             | `batteryStatus`              |
| `Calibrating`                | `calibrating`                |
| `camera_id`                  | `cameraId`                   |
| `co_detected`                | `coDetected`                 |
| `CO2`                        | `co2`                        |
| `date_setup`                 | `setupDate`                  |
| `detection_chamber_status`   | `detectionChamberStatus`     |
| `DewPoint`                   | `dewPoint`                   |
| `event_id`                   | `eventId`                    |
| `Events`                     | `events`                     |
| `face_url`                   | `faceUrl`                    |
| `GustAngle`                  | `gustAngle`                  |
| `GustStrength`               | `gustStrength`               |
| `HealthIdx`                  | `healthIdx`                  |
| `HealthIdxString`            | `healthIdxString`            |
| `Humidity`                   | `humidity`                   |
| `incoming_call`              | `incomingCall`               |
| `is_arrival`                 | `isArrival`                  |
| `Known`                      | `known`                      |
| `Last_fw_Upgrade`            | `lastFirmwareUpgrade`        |
| `last_seen`                  | `lastSeen`                   |
| `last_setup`                 | `lastSetup`                  |
| `LastEvent`                  | `lastEvent`                  |
| `LastEventData`              | `lastEventData`              |
| `LastEventDeviceId`          | `lastEventDeviceId`          |
| `LastEventId`                | `lastEventId`                |
| `LastEventType`              | `lastEventType`              |
| `LastKnownPersonName`        | `lastKnownPersonName`        |
| `LastKnownPersonSeen`        | `lastKnownPersonSeen`        |
| `LastMovementDetected`       | `lastMovementDetected`       |
| `LastMovementType`           | `lastMovementType`           |
| `LastPushType`               | `lastPushType`               |
| `LastUnknownPersonSeen`      | `lastUnknownPersonSeen`      |
| `LastUpdate`                 | `lastUpdate`                 |
| `missed_call`                | `missedCall`                 |
| `module_id`                  | `moduleId`                   |
| `Noise`                      | `noise`                      |
| `out_of_sight`               | `outOfSight`                 |
| `person_id`                  | `personId`                   |
| `Persons`                    | `persons`                    |
| `Place`                      | `place`                      |
| `Presence`                   | `presence`                   |
| `Pressure`                   | `pressure`                   |
| `PressureTrend`              | `pressureTrend`              |
| `Rain`                       | `rain`                       |
| `rf_status`                  | `rfStatus`                   |
| `rf_strength`                | `rfStrength`                 |
| `sd_status`                  | `sdStatus`                   |
| `setup_date`                 | `setupDate`                  |
| `snapshot_url`               | `snapshotUrl`                |
| `sound_test`                 | `soundTest`                  |
| `sub_type`                   | `subType`                    |
| `sub_type_text`              | `subTypeText`                |
| `subevent_id`                | `subeventId`                 |
| `SubType`                    | `subType`                    |
| `SumRain1`                   | `sumRain1`                   |
| `SumRain1Max`                | `sumRain1Max`                |
| `SumRain1MaxDate`            | `sumRain1MaxDate`            |
| `SumRain24`                  | `sumRain24`                  |
| `SumRain24Max`               | `sumRain24Max`               |
| `SumRain24MaxDate`           | `sumRain24MaxDate`           |
| `tag_big_move`               | `tagBigMove`                 |
| `tag_open`                   | `tagOpen`                    |
| `tag_small_move`             | `tagSmallMove`               |
| `Temperature`                | `temperature`                |
| `TemperatureAbsoluteMax`     | `temperatureAbsoluteMax`     |
| `TemperatureAbsoluteMaxDate` | `temperatureAbsoluteMaxDate` |
| `TemperatureAbsoluteMin`     | `temperatureAbsoluteMin`     |
| `TemperatureAbsoluteMinDate` | `temperatureAbsoluteMinDate` |
| `TemperatureMax`             | `temperatureMax`             |
| `TemperatureMaxDate`         | `temperatureMaxDate`         |
| `TemperatureMin`             | `temperatureMin`             |
| `TemperatureMinDate`         | `temperatureMinDate`         |
| `TemperatureTrend`           | `temperatureTrend`           |
| `Unknown`                    | `unknown`                    |
| `video_id`                   | `videoId`                    |
| `video_status`               | `videoStatus`                |
| `video_url`                  | `videoUrl`                   |
| `vignette_url`               | `vignetteUrl`                |
| `wifi_status`                | `wifiStatus`                 |
| `wifi_strength`              | `wifiStrength`               |
| `Wind`                       | `wind`                       |
| `WindAngle`                  | `windAngle`                  |
| `WindStrength`               | `windStrength`               |
| `<type>_list` (Bilder)       | `<type>List`                 |

</details>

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
### 5.1.0 (2026-12-24)

* (@Schimi1983) The shutter buttons `open`, `close` and `stop` react only to `true`; before, writing `false` also moved the shutter. Scripts that move a shutter by writing `false` have to write `true` instead
* (@Schimi1983) Corrected the roles of the shutter buttons `open`, `close` and `stop`, of `rain.rain`, `pressureTrend` and `info.firmware` - only scripts or visualizations that search data points by role are affected and have to be adapted
* (@Schimi1983) Cameras and shutters: a command that could not be carried out (e.g. device offline, request limit reached) no longer stays open or looks as if it was carried out; the state shows the last known value of the device again
* (@Schimi1983) Cameras and doorbell: an event without picture or message no longer shows the picture link and message of the previous event in `lastEventData`
* (@Schimi1983) Cameras: no invalid video link for events of a camera that is offline or without access to the live stream; unknown persons who were removed and are seen again are created completely
* (@Schimi1983) `sendTo`: unknown commands and `setAway`/`setHome` without active cameras are answered with an error instead of no answer
* (@Schimi1983) The client secret and the login code are no longer written to the debug log

### 5.0.1 (2026-12-19)
* (@Schimi1983) Webhook: if Netatmo is briefly unavailable at the start ("Service temporarily unavailable"), the registration is repeated twice after 5 minutes instead of logging an error
* (@Schimi1983) Event pictures: a picture that Netatmo does not provide yet (HTTP 404) is requested once more after 30 seconds; a missing picture is logged as info instead of a warning

### 5.0.0 (2026-12-12)
* (@Schimi1983) **Breaking change:** all object names are now uniform (camelCase, e.g. `LastUpdate` → `lastUpdate`, `incoming_call` → `incomingCall`). The adapter moves the objects automatically, including the last value and the history settings. Scripts, vis and aliases must be adjusted, see [Update to version 5](#update-to-version-5-new-object-names)
* (@Schimi1983) **Breaking change:** all times are timestamps (number) instead of text
* (@Schimi1983) Removed the internal Netatmo keys `snapshot_id`, `snapshot_key`, `vignette_id`, `vignette_key`, `face_id`, `face_key` and the `…_version` states
* (@Schimi1983) Roles: CO2 of the Home Coach is `value.co2`, its device ID `info.mac`, picture links of the last event `url.cam`
* (@Schimi1983) New state `info.unreachable` (role `indicator.maintenance.unreach`) next to `info.reachable`, so vis and iot detect offline devices (#323)

### 4.6.0 (2026-12-09)
* (@Schimi1983) Maintenance: release builds no longer wait for a macOS test runner
* (@Schimi1983) The adapter runs in compact mode again: each instance keeps its own data, so several instances can share one process (#313)
* (@Schimi1983) The adapter is now written in TypeScript. Objects, states and settings stay the same; nothing to do after the update
* (@Schimi1983) Home Coach without location data, shutters/CO alarms without rooms and realtime events without device ID no longer stop the update with an error
* (@Schimi1983) Cameras: errors of `setAway`/`setHome` (sendTo) are now returned to the script instead of no answer
* (@Schimi1983) The message after deleting the stored pictures is shown in German on German systems
* (@Schimi1983) Dependencies `moment` and `dewpoint` removed (dew point calculated by the adapter itself, same formula)

### 4.5.0 (2026-12-09)
* (@Schimi1983) Doorbell and cameras: the picture of each ring and camera event is stored in the ioBroker files (links from Netatmo expire after a few hours); number of pictures per device and event type adjustable, links in the folder `pictures` of the device (#312)
* (@Schimi1983) Outdoor cameras (Presence): the sub-events of the event history (`Presence.event-*`) are filled again from the current Netatmo answer, with time, message and picture links per sub-event; the camera of an event is stored again (#178)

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
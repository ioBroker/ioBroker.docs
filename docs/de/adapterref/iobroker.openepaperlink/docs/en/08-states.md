---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/08-states.md
title: Staaten
hash: SPsbbYqJoMDwekdoJ9HFhtlryeKUhrDL1BWGvFlL++U=
---
# Staaten

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md) | Nächster: [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)

Alle Objekte liegen unter `openepaperlink.0`. Für jeden Access Point gibt es `aps.<key>.*` (Schlüssel aus dem Reiter **Access points**), und für jeden Tag `tags.<MAC>.*` (die MAC mit 16 Hex-Ziffern, so wie der AP sie meldet).

![Objektbaum eines Tags](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/objects.png)

- **Beschreibbar** bedeutet: Wenn Sie den Zustand schreiben (ohne Bestätigung, `ack=false`), führt der Adapter ihn aus. Bei Einstellungen schreibt er den Wert an den AP und liest ihn anschließend zurück. Weicht er ab, erscheint eine Warnung im Log.
- Befehle unter `cmd.*` sind Schaltflächen: Schreiben Sie `true`.
- Zeiten sind Zeitstempel in Millisekunden.
- Der Admin zeigt "(null)" für einen Zustand ohne Wert an, zum Beispiel `preview.pixelMatch`, wenn das Layout als JSON vorliegt, oder `info.firmwareLatest` ohne Firmware-Prüfung.

## Beispiel

| Zustand                  | Bedeutung                                                                                                                                                                                   | Typ                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `info.connection`        | Alle Access Points erreichbar                                                                                                                                                               | boolescher Wert            |
| `settings.sendAllowlist` | Sendeschutz: Tags, die beschrieben werden dürfen (JSON-Liste mit MACs), siehe [Sendeschutz](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard) | Zeichenkette, beschreibbar |
| `ai.requestsToday`       | Anfragen an den KI-Bilddienst heute                                                                                                                                                         | Nummer                     |
| `ai.costToday`           | Geschätzte Kosten der KI-Bilder heute (USD)                                                                                                                                                 | Nummer                     |
| `ai.lastImage`           | Zeitpunkt des letzten neuen KI-Bilds                                                                                                                                                        | Nummer                     |
| `ai.lastError`           | Letzter Fehler des KI-Bilddienstes                                                                                                                                                          | Zeichenkette               |
| `ai.blockedUntil`        | Anfragen pausiert bis (0: nicht pausiert, -1: bis zum Neustart)                                                                                                                             | Nummer                     |

## Access Points

Der Adapter füllt `display.*` nur für Access Points mit eigenem Display. Andernfalls bleiben die Zustände leer. `update.*` wird nur durch die Firmware-Prüfung gefüllt (siehe [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)).

### `aps.<key>.info.*`

| Zustand           | Bedeutung                                                       | Typ             |
| ----------------- | --------------------------------------------------------------- | --------------- |
| `host`            | Adresse                                                         | Zeichenkette    |
| `alias`           | Name                                                            | Zeichenkette    |
| `firmware`        | Firmware                                                        | Zeichenkette    |
| `sha`             | Firmware-Commit                                                 | Zeichenkette    |
| `env`             | Build-Umgebung                                                  | Zeichenkette    |
| `radioVersion`    | Firmware des Funkmoduls                                         | Nummer          |
| `radioRead`       | Firmware des Funkmoduls zuletzt gelesen                         | Nummer          |
| `online`          | Erreichbar                                                      | boolescher Wert |
| `unreachable`     | Nicht erreichbar (immer das Gegenteil von `online`, seit 0.6.0) | boolescher Wert |
| `lastSeen`        | Letzte Meldung                                                  | Nummer          |
| `heap`            | Freier Heap                                                     | Zahl, B         |
| `fsFree`          | Freier Dateispeicher                                            | Zahl, B         |
| `psFree`          | Freier PSRAM                                                    | Zahl, B         |
| `uptime`          | Betriebszeit                                                    | Zahl, s         |
| `wifiRssi`        | WLAN-Signal                                                     | Zahl, dBm       |
| `tagCount`        | Einträge in der AP-Datenbank (alle APs, mit AP-Anzeigen)        | Nummer          |
| `lowBatteryCount` | Tags mit schwacher Batterie                                     | Nummer          |
| `timeoutCount`    | Tags ohne Meldung                                               | Nummer          |
| `apState`         | Zustand des Funkmoduls                                          | Nummer          |
| `runState`        | Betriebszustand                                                 | Nummer          |
| `sleepWarning`    | Tags werden wach gehalten (Batterie)                            | boolescher Wert |
| `fonts`           | Schriften auf dem AP                                            | Zeichenkette    |

### `aps.<key>.health.*`

| Zustand         | Bedeutung                                    | Typ             |
| --------------- | -------------------------------------------- | --------------- |
| `bootTime`      | Start des AP                                 | Nummer          |
| `lastRestart`   | Letzter Neustart                             | Nummer          |
| `restartReason` | Grund des letzten Neustarts                  | Zeichenkette    |
| `restartText`   | Neustart (AP-Log)                            | Zeichenkette    |
| `logMark`       | Letzte gelesene Startzeile                   | Zeichenkette    |
| `crashed`       | Läuft nach einem Absturz                     | boolescher Wert |
| `lastCrash`     | Letzter Absturz                              | Nummer          |
| `lastCrashText` | Letzter Absturz (AP-Log)                     | Zeichenkette    |
| `crashCount`    | Abstürze                                     | Nummer          |
| `radioDown`     | Funkmodul nicht online                       | boolescher Wert |
| `lastCheckin`   | Letzte lokale Meldung eines überwachten Tags | Nummer          |
| `watchedTags`   | Überwachte Tags                              | Nummer          |
| `noCheckin`     | Kein Tag meldet sich                         | boolescher Wert |

### `aps.<key>.update.*`

| Zustand             | Bedeutung                                | Typ             |
| ------------------- | ---------------------------------------- | --------------- |
| `firmware`          | Neueste Firmware                         | Zeichenkette    |
| `firmwareAvailable` | Neuere Firmware verfügbar                | boolescher Wert |
| `radioVersion`      | Firmware des Funkmoduls der Version      | Nummer          |
| `radioAvailable`    | Neuere Firmware des Funkmoduls verfügbar | boolescher Wert |
| `url`               | Seite der Version                        | Zeichenkette    |
| `checked`           | Letzte Prüfung                           | Nummer          |

### `aps.<key>.display.*`

| Zustand       | Bedeutung               | Typ          |
| ------------- | ----------------------- | ------------ |
| `mac`         | MAC des Displays        | Zeichenkette |
| `alias`       | Name des Displays       | Zeichenkette |
| `contentMode` | Inhalt des Displays     | Nummer       |
| `lastSeen`    | Display zuletzt gesehen | Nummer       |

### `aps.<key>.cmd.*`

| Zustand    | Bedeutung                                                                             | Typ                           |
| ---------- | ------------------------------------------------------------------------------------- | ----------------------------- |
| `reboot`   | AP neu starten                                                                        | boolescher Wert, beschreibbar |
| `discover` | Nach APs suchen (Ergebnis nur im Log, tragen Sie sie im Reiter **Access points** ein) | boolescher Wert, beschreibbar |

### `aps.<key>.settings.*`

| Zustand         | Bedeutung                             | Typ                           |
| --------------- | ------------------------------------- | ----------------------------- |
| `alias`         | Name                                  | Zeichenkette, beschreibbar    |
| `channel`       | IEEE-802.15.4-Kanal                   | Nummer                        |
| `subghzchannel` | Sub-GHz-Kanal                         | Nummer                        |
| `led`           | LED-Helligkeit                        | Zahl, beschreibbar            |
| `tft`           | TFT-Helligkeit                        | Zahl, beschreibbar            |
| `language`      | Inhaltssprache                        | Zahl, beschreibbar            |
| `maxsleep`      | Längste Schlafzeit (min)              | Zahl, beschreibbar            |
| `stopsleep`     | Kürzere Wartezeit bei der Einrichtung | boolescher Wert, beschreibbar |
| `preview`       | Vorschaubilder behalten               | boolescher Wert, beschreibbar |
| `nightlyreboot` | Nächtlicher Neustart                  | boolescher Wert, beschreibbar |
| `lock`          | Tag-Liste sperren                     | Zahl, beschreibbar            |
| `ble`           | Bluetooth                             | boolescher Wert               |
| `sleeptime1`    | Keine Aktualisierungen ab (Stunde)    | Zahl, beschreibbar            |
| `sleeptime2`    | Keine Aktualisierungen bis (Stunde)   | Zahl, beschreibbar            |
| `wifipower`     | Sendeleistung des WLAN                | Nummer                        |
| `timezone`      | Zeitzone                              | Zeichenkette, beschreibbar    |
| `discovery`     | AP-Erkennung                          | Nummer                        |
| `showtimestamp` | Zeitstempel anzeigen                  | boolescher Wert, beschreibbar |
| `repo`          | Aktualisierungs-Repository            | Zeichenkette                  |
| `env`           | Aktualisierungsumgebung               | Zeichenkette                  |

## Tags

### `tags.<MAC>.info.*`

| Zustand          | Bedeutung                     | Typ             |
| ---------------- | ----------------------------- | --------------- |
| `mac`            | MAC                           | Zeichenkette    |
| `hwType`         | Hardware-Typ                  | Nummer          |
| `model`          | Modell                        | Zeichenkette    |
| `width`          | Breite                        | Zahl, px        |
| `height`         | Höhe                          | Zahl, px        |
| `palette`        | Farbpalette                   | Zeichenkette    |
| `hasLed`         | Hat LED                       | boolescher Wert |
| `hasButton`      | Hat Taste                     | boolescher Wert |
| `hasNfc`         | Hat NFC                       | boolescher Wert |
| `firmware`       | Tag-Firmware                  | Zeichenkette    |
| `firmwareLatest` | Angebotene Tag-Firmware       | Nummer          |
| `firmwareUpdate` | Neuere Tag-Firmware verfügbar | boolescher Wert |

### `tags.<MAC>.status.*`

| Zustand              | Bedeutung                                                          | Typ             |
| -------------------- | ------------------------------------------------------------------ | --------------- |
| `available`          | Erreichbar                                                         | boolescher Wert |
| `unreachable`        | Nicht erreichbar (immer das Gegenteil von `available`, seit 0.6.0) | boolescher Wert |
| `lastSeen`           | Letzte Meldung                                                     | Nummer          |
| `noCheckin`          | Keine Meldung lange nach dem erwarteten Check-in                   | boolescher Wert |
| `nextCheckin`        | Nächster Check-in                                                  | Nummer          |
| `nextUpdate`         | Nächste Aktualisierung                                             | Nummer          |
| `battery`            | Batterie                                                           | Zahl, %         |
| `batteryVoltage`     | Batteriespannung                                                   | Zahl, V         |
| `lowBat`             | Batterie schwach                                                   | boolescher Wert |
| `rssi`               | Signal                                                             | Zahl, dBm       |
| `lqi`                | Verbindungsqualität                                                | Nummer          |
| `temperature`        | Temperatur                                                         | Zahl, °C        |
| `pending`            | Ausstehende Aufträge                                               | Nummer          |
| `updateCount`        | Übertragungen                                                      | Nummer          |
| `wakeupReason`       | Grund des Aufwachens                                               | Nummer          |
| `linkAp`             | Verknüpfter AP                                                     | Zeichenkette    |
| `drawingAp`          | Zeichnender AP (gemeldet)                                          | Zeichenkette    |
| `suggestedDrawingAp` | Vorgeschlagener zeichnender AP (Funkweg hat sich geändert)         | Zeichenkette    |

### `tags.<MAC>.settings.*`

| Zustand           | Bedeutung                                             | Typ                           |
| ----------------- | ----------------------------------------------------- | ----------------------------- |
| `alias`           | Name                                                  | Zeichenkette, beschreibbar    |
| `contentMode`     | Inhaltstyp                                            | Zahl, beschreibbar            |
| `modeConfig`      | Inhaltsparameter                                      | Zeichenkette, beschreibbar    |
| `rotate`          | Drehung                                               | Zahl, beschreibbar            |
| `lut`             | Aktualisierungsmodus                                  | Zahl, beschreibbar            |
| `invert`          | Farben invertieren                                    | boolescher Wert, beschreibbar |
| `drawingAp`       | Zeichnender AP (Einstellung)                          | Zeichenkette, beschreibbar    |
| `drawingApWanted` | Gewünschter zeichnender AP (mit der nächsten Sendung) | Zeichenkette, beschreibbar    |

### `tags.<MAC>.content.*`

| Zustand          | Bedeutung             | Typ                        |
| ---------------- | --------------------- | -------------------------- |
| `source`         | Herkunft des Inhalts  | Zeichenkette               |
| `layout`         | Layout                | Zeichenkette, beschreibbar |
| `params`         | Layout-Parameter      | Zeichenkette, beschreibbar |
| `trigger`        | Auslösen              | Zeichenkette, beschreibbar |
| `state`          | Zustand des Inhalts   | Zeichenkette               |
| `path`           | Übertragung           | Zeichenkette               |
| `bytes`          | Größe des Inhalts     | Zahl, B                    |
| `elements`       | Elemente              | Nummer                     |
| `renderEstimate` | Geschätzte Renderzeit | Zahl, s                    |
| `sendsToday`     | Sendungen heute       | Nummer                     |
| `lastSent`       | Zuletzt gesendet      | Nummer                     |
| `lastShown`      | Zuletzt angezeigt     | Nummer                     |
| `expectedAt`     | Erwartete Anzeige     | Nummer                     |
| `lastError`      | Letzter Fehler        | Zeichenkette               |
| `warning`        | Hinweis zum Inhalt    | Zeichenkette               |

### `tags.<MAC>.cmd.*`

| Zustand     | Bedeutung                | Typ                           |
| ----------- | ------------------------ | ----------------------------- |
| `send`      | Jetzt rendern und senden | boolescher Wert, beschreibbar |
| `refresh`   | Neu zeichnen             | boolescher Wert, beschreibbar |
| `clear`     | Warteschlange leeren     | boolescher Wert, beschreibbar |
| `reboot`    | Tag neu starten          | boolescher Wert, beschreibbar |
| `scan`      | Kanäle scannen           | boolescher Wert, beschreibbar |
| `deepSleep` | Tiefschlaf               | boolescher Wert, beschreibbar |

### `tags.<MAC>.preview.*`

| Zustand      | Bedeutung                                   | Typ             |
| ------------ | ------------------------------------------- | --------------- |
| `url`        | Eigenes Vorschaubild                        | Zeichenkette    |
| `apUrl`      | Vorschaubild des AP                         | Zeichenkette    |
| `apError`    | Grund für ein fehlendes AP-Vorschaubild     | Zeichenkette    |
| `pixelMatch` | Eigenes Bild entspricht dem AP-Vorschaubild | boolescher Wert |

## Hinweise zu einzelnen Zuständen

- `tags.<MAC>.content.trigger` und `content.params` sind JSON-Texte. Einfacher lassen sie sich im [Tag-Dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog) setzen. Beispiele für einen Auslöser: `{"mode":"change","debounceSec":10}`, `{"mode":"interval","cron":"0 5 * * *"}` oder `{"mode":"command"}`. Weitere Schlüssel mit ihrer Entsprechung im Dialog: `intervalMin` (Intervall, 1 bis 10080; für `interval` genau eines von `intervalMin` und `cron`), `minIntervalMin` (Mindestintervall), `maxPerDay` (Höchstens pro Tag), `quiet` (Ruhezeit, `{"from":"22:00","to":"06:00"}`), `timeOnly` (Zeit allein löst aus), `watch` (auslösende Zustände, Liste von IDs, nur für `change`). Der Adapter weist unbekannte Schlüssel ab.
- `tags.<MAC>.content.state`: `waiting` (der Adapter hält ein neues Ergebnis zurück, zum Beispiel wegen einer offenen Übertragung, des Mindestintervalls oder einer Ruhezeit, und sendet es später), `sent` (an den AP gesendet, der Tag hat es noch nicht abgeholt), `shown` (angezeigt), `error`.
- `tags.<MAC>.content.source`: `ap` (der Tag zeigt Inhalte des AP an, Auslöser senden nicht) oder `layout` (Layout des Adapters). Er wechselt auf `layout` nach dem ersten Senden des Layouts oder mit **Zuweisung speichern**.
- `aps.<key>.info.online` und `tags.<MAC>.status.available` (Rolle `indicator.reachable`) haben seit 0.6.0 jeweils einen Partner mit dem entgegengesetzten Wert: `info.unreachable` und `status.unreachable` (Rolle `indicator.maintenance.unreach`).
  Ein Tag gilt als nicht erreichbar, wenn seine Check-in-Meldung um mehr als **Tag offline after overdue check-in (min)** überfällig ist.
  Nach dem Update auf 0.6.0 legt der Adapter beim Start für alle vorhandenen Tags und Access Points die neuen Datenpunkte an und setzt sie auf den Gegenwert des alten Werts. Ein Tag ohne Wert in `status.available` bleibt ohne Wert in `status.unreachable`, bis die erste Synchronisation mit den Access Points erfolgt.
- `tags.<MAC>.content.warning`: `layoutMissing: <id>` (das zugewiesene Layout existiert nicht mehr) und/oder `missing: <ids>; noValue: <ids>` (Datenpunkte ohne Objekt oder ohne Wert).
- `tags.<MAC>.cmd.send` wird auch ohne Änderung des Inhalts gesendet. Ein solcher Sendevorgang zählt auf das Tageslimit und wird oberhalb des Limits verworfen.
- `tags.<MAC>.settings.drawingApWanted`: der AP, der ab dem nächsten Senden zeichnen soll. Nur der AP, mit dem der Tag verknüpft ist, ist zulässig.
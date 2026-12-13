---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
---
# Datenpunkte

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md) | Weiter: [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)

Alle Objekte liegen unter `openepaperlink.0`. Für jeden Access Point gibt es `aps.<schlüssel>.*` (Schlüssel aus dem Reiter
**Access Points**), für jedes Etikett `tags.<MAC>.*` (die MAC aus 16 Hex-Ziffern, so wie der AP sie meldet).

![Objektbaum eines Etiketts](../../docs/images/de/objects.png)

- **Schreibbar** heißt: Schreibst du den Datenpunkt (ohne Bestätigung, `ack=false`), führt der Adapter das aus. Bei
  Einstellungen schreibt er den Wert an den AP und liest ihn zurück; weicht er ab, steht eine Warnung im Log.
- Befehle unter `cmd.*` sind Knöpfe: `true` schreiben.
- Zeiten sind Zeitstempel in Millisekunden.
- Der Admin zeigt "(null)" für einen Datenpunkt ohne Wert, zum Beispiel `preview.pixelMatch`, wenn das Layout als JSON
  ging, oder `info.firmwareLatest` ohne Firmware-Prüfung.

## Instanz

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `info.connection` | Alle Access Points erreichbar | boolean |
| `settings.sendAllowlist` | Sendesperre: Etiketten, die beschrieben werden dürfen (JSON-Liste der MACs), siehe [Sendesperre](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#sendesperre) | string, schreibbar |
| `ai.requestsToday` | Anfragen an den Bild-KI-Dienst heute | number |
| `ai.costToday` | Geschätzte Kosten der KI-Bilder heute (USD) | number |
| `ai.lastImage` | Zeitpunkt des letzten neuen KI-Bildes | number |
| `ai.lastError` | Letzter Fehler des Bild-KI-Dienstes | string |
| `ai.blockedUntil` | Anfragen pausiert bis (0: nicht pausiert, -1: bis Neustart) | number |

## Access Points

`display.*` füllt der Adapter nur bei Access Points mit eigenem Bildschirm; sonst bleiben die Datenpunkte leer. `update.*` füllt nur die Firmware-Prüfung (siehe
[Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)).

### `aps.<schlüssel>.info.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `host` | Adresse | string |
| `alias` | Name | string |
| `firmware` | Firmware | string |
| `sha` | Firmware-Commit | string |
| `env` | Build-Umgebung | string |
| `radioVersion` | Funkmodul-Firmware | number |
| `radioRead` | Funkmodul-Firmware zuletzt gelesen | number |
| `online` | Erreichbar | boolean |
| `unreachable` | Nicht erreichbar (immer das Gegenteil von `online`, seit 0.6.0) | boolean |
| `lastSeen` | Letzte Meldung | number |
| `heap` | Freier Heap | number, B |
| `fsFree` | Freier Dateispeicher | number, B |
| `psFree` | Freies PSRAM | number, B |
| `uptime` | Laufzeit | number, s |
| `wifiRssi` | WLAN-Signal | number, dBm |
| `tagCount` | Einträge in der AP-Datenbank (alle APs, mit AP-Displays) | number |
| `lowBatteryCount` | Etiketten mit schwacher Batterie | number |
| `timeoutCount` | Etiketten ohne Meldung | number |
| `apState` | Funkmodul-Zustand | number |
| `runState` | Betriebszustand | number |
| `sleepWarning` | Etiketten werden wach gehalten (Batterie) | boolean |
| `fonts` | Schriften auf dem AP | string |

### `aps.<schlüssel>.health.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `bootTime` | Start des AP | number |
| `lastRestart` | Letzter Neustart | number |
| `restartReason` | Grund des letzten Neustarts | string |
| `restartText` | Neustart (AP-Log) | string |
| `logMark` | Zuletzt gelesene Startzeile | string |
| `crashed` | Läuft nach einem Absturz | boolean |
| `lastCrash` | Letzter Absturz | number |
| `lastCrashText` | Letzter Absturz (AP-Log) | string |
| `crashCount` | Abstürze | number |
| `radioDown` | Funkmodul nicht online | boolean |
| `lastCheckin` | Letzter lokaler Check-in eines beobachteten Etiketts | number |
| `watchedTags` | Beobachtete Etiketten | number |
| `noCheckin` | Kein Etikett meldet sich | boolean |

### `aps.<schlüssel>.update.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `firmware` | Neueste Firmware | string |
| `firmwareAvailable` | Neuere Firmware verfügbar | boolean |
| `radioVersion` | Funkmodul-Firmware der Release | number |
| `radioAvailable` | Neuere Funkmodul-Firmware verfügbar | boolean |
| `url` | Seite der Release | string |
| `checked` | Letzte Prüfung | number |

### `aps.<schlüssel>.display.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `mac` | MAC des Displays | string |
| `alias` | Name des Displays | string |
| `contentMode` | Inhalt des Displays | number |
| `lastSeen` | Display zuletzt gesehen | number |

### `aps.<schlüssel>.cmd.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `reboot` | AP neu starten | boolean, schreibbar |
| `discover` | APs suchen (Ergebnis nur im Log, Eintragen im Reiter **Access Points**) | boolean, schreibbar |

### `aps.<schlüssel>.settings.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `alias` | Name | string, schreibbar |
| `channel` | IEEE-802.15.4-Kanal | number |
| `subghzchannel` | Sub-GHz-Kanal | number |
| `led` | LED-Helligkeit | number, schreibbar |
| `tft` | TFT-Helligkeit | number, schreibbar |
| `language` | Sprache der Inhalte | number, schreibbar |
| `maxsleep` | Längste Schlafzeit (min) | number, schreibbar |
| `stopsleep` | Kürzere Wartezeit während der Einrichtung | boolean, schreibbar |
| `preview` | Vorschaubilder behalten | boolean, schreibbar |
| `nightlyreboot` | Nächtlicher Neustart | boolean, schreibbar |
| `lock` | Etikettenliste sperren | number, schreibbar |
| `ble` | Bluetooth | boolean |
| `sleeptime1` | Keine Updates ab (Stunde) | number, schreibbar |
| `sleeptime2` | Keine Updates bis (Stunde) | number, schreibbar |
| `wifipower` | WLAN-Sendeleistung | number |
| `timezone` | Zeitzone | string, schreibbar |
| `discovery` | AP-Erkennung | number |
| `showtimestamp` | Zeitstempel anzeigen | boolean, schreibbar |
| `repo` | Update-Repository | string |
| `env` | Update-Umgebung | string |

## Etiketten

### `tags.<MAC>.info.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `mac` | MAC | string |
| `hwType` | Hardware-Typ | number |
| `model` | Modell | string |
| `width` | Breite | number, px |
| `height` | Höhe | number, px |
| `palette` | Farbpalette | string |
| `hasLed` | Hat LED | boolean |
| `hasButton` | Hat Taste | boolean |
| `hasNfc` | Hat NFC | boolean |
| `firmware` | Etikett-Firmware | string |
| `firmwareLatest` | Angebotene Etikett-Firmware | number |
| `firmwareUpdate` | Neuere Etikett-Firmware verfügbar | boolean |

### `tags.<MAC>.status.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `available` | Erreichbar | boolean |
| `unreachable` | Nicht erreichbar (immer das Gegenteil von `available`, seit 0.6.0) | boolean |
| `lastSeen` | Letzter Check-in | number |
| `noCheckin` | Lange nach dem erwarteten Check-in keine Meldung | boolean |
| `nextCheckin` | Nächster Check-in | number |
| `nextUpdate` | Nächstes Update | number |
| `battery` | Batterie | number, % |
| `batteryVoltage` | Batteriespannung | number, V |
| `lowBat` | Batterie schwach | boolean |
| `rssi` | Signal | number, dBm |
| `lqi` | Verbindungsqualität | number |
| `temperature` | Temperatur | number, °C |
| `pending` | Ausstehende Aufträge | number |
| `updateCount` | Übertragungen | number |
| `wakeupReason` | Weckgrund | number |
| `linkAp` | Verbindender AP | string |
| `drawingAp` | Zeichnender AP (gemeldet) | string |
| `suggestedDrawingAp` | Vorgeschlagener zeichnender AP (Funkweg geändert) | string |

### `tags.<MAC>.settings.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `alias` | Name | string, schreibbar |
| `contentMode` | Inhaltsart | number, schreibbar |
| `modeConfig` | Inhaltsparameter | string, schreibbar |
| `rotate` | Drehung | number, schreibbar |
| `lut` | Aktualisierungsart | number, schreibbar |
| `invert` | Farben umkehren | boolean, schreibbar |
| `drawingAp` | Zeichnender AP (Einstellung) | string, schreibbar |
| `drawingApWanted` | Gewünschter zeichnender AP (mit der nächsten Sendung) | string, schreibbar |

### `tags.<MAC>.content.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `source` | Herkunft des Inhalts | string |
| `layout` | Layout | string, schreibbar |
| `params` | Layout-Parameter | string, schreibbar |
| `trigger` | Auslöser | string, schreibbar |
| `state` | Zustand des Inhalts | string |
| `path` | Übertragungsweg | string |
| `bytes` | Größe des Inhalts | number, B |
| `elements` | Elemente | number |
| `renderEstimate` | Geschätzte Renderzeit | number, s |
| `sendsToday` | Sendungen heute | number |
| `lastSent` | Zuletzt gesendet | number |
| `lastShown` | Zuletzt angezeigt | number |
| `expectedAt` | Erwartete Anzeige | number |
| `lastError` | Letzter Fehler | string |
| `warning` | Hinweis zum Inhalt | string |

### `tags.<MAC>.cmd.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `send` | Jetzt rendern und senden | boolean, schreibbar |
| `refresh` | Neu zeichnen | boolean, schreibbar |
| `clear` | Warteschlange leeren | boolean, schreibbar |
| `reboot` | Etikett neu starten | boolean, schreibbar |
| `scan` | Kanäle suchen | boolean, schreibbar |
| `deepSleep` | Tiefschlaf | boolean, schreibbar |

### `tags.<MAC>.preview.*`

| Datenpunkt | Bedeutung | Typ |
|---|---|---|
| `url` | Eigenes Vorschaubild | string |
| `apUrl` | Vorschaubild des AP | string |
| `apError` | Grund für fehlende AP-Vorschau | string |
| `pixelMatch` | Eigenes Bild gleich AP-Vorschau | boolean |

## Hinweise zu einzelnen Datenpunkten

- `tags.<MAC>.content.trigger` und `content.params` sind JSON-Texte. Einfacher stellst du sie im
  [Etikett-Dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog) ein. Beispiel für einen Auslöser:
  `{"mode":"change","debounceSec":10}`, `{"mode":"interval","cron":"0 5 * * *"}` oder `{"mode":"command"}`.
  Weitere Schlüssel mit ihrer Entsprechung im Dialog: `intervalMin` (Takt, 1 bis 10080; bei `interval` genau eins von
  `intervalMin` und `cron`), `minIntervalMin` (Mindestabstand), `maxPerDay` (Höchstens pro Tag), `quiet`
  (Ruhezeit, `{"from":"22:00","to":"06:00"}`), `timeOnly` (Uhrzeit allein löst aus), `watch` (Auslösende Datenpunkte,
  Liste von IDs, nur bei `change`). Unbekannte Schlüssel lehnt der Adapter ab.
- `tags.<MAC>.content.state`: `waiting` (der Adapter hält ein neues Ergebnis zurück, etwa wegen einer offenen
  Übertragung, des Mindestabstands oder einer Ruhezeit, und sendet es später), `sent` (an den AP gesendet, das Etikett
  hat es noch nicht geholt), `shown` (angezeigt), `error`.
- `tags.<MAC>.content.source`: `ap` (das Etikett zeigt Inhalt des AP; Auslöser senden nicht) oder `layout` (Layout des
  Adapters). Auf `layout` springt es nach der ersten Sendung des Layouts oder mit **Zuweisung speichern**.
- `aps.<schlüssel>.info.online` und `tags.<MAC>.status.available` (Rolle `indicator.reachable`) haben seit 0.6.0 je
  einen Partner mit dem Gegenteil: `info.unreachable` und `status.unreachable` (Rolle `indicator.maintenance.unreach`).
  Ein Etikett gilt als nicht erreichbar, wenn sein Check-in länger überfällig ist als **Etikett offline nach
  überfälligem Check-in (min)**. Nach dem Update auf 0.6.0 legt der Adapter beim Start die neuen Datenpunkte für alle
  vorhandenen Etiketten und Access Points an und setzt sie auf das Gegenteil des alten Werts; ein Etikett ohne Wert in
  `status.available` bleibt auch in `status.unreachable` ohne Wert bis zum ersten Abgleich mit den Access Points.
- `tags.<MAC>.content.warning`: `layoutMissing: <id>` (das zugewiesene Layout gibt es nicht mehr) und/oder
  `missing: <ids>; noValue: <ids>` (Datenpunkte ohne Objekt oder ohne Wert).
- `tags.<MAC>.cmd.send` sendet auch ohne Änderung des Inhalts. Eine solche Sendung zählt gegen die Tagesgrenze und
  entfällt darüber.
- `tags.<MAC>.settings.drawingApWanted`: der AP, der ab der nächsten Sendung zeichnen soll. Erlaubt ist nur der AP, mit
  dem das Etikett verbunden ist.
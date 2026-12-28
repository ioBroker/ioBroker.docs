---
chapters: {"pages":{"en/adapterref/iobroker.frigate/README.md":{"title":{"en":"ioBroker.frigate"},"content":"en/adapterref/iobroker.frigate/README.md"},"en/adapterref/iobroker.frigate/docs/en/README.md":{"title":{"en":"ioBroker.frigate — Documentation"},"content":"en/adapterref/iobroker.frigate/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.frigate/docs/en/README.md
title: ioBroker.frigate - Dokumentation
hash: 0Lwt2A2SRLG3Mk8BnQL0fN95pFGswODDkOiE4Jk+O00=
---
![Logo](../../../../../en/adapterref/iobroker.frigate/admin/frigate.png)

# ioBroker.frigate — Dokumentation

Adapter für [Frigate NVR](https://frigate.video/) – ein Open-Source-Videoüberwachungssystem mit KI-gestützter Objekterkennung, das selbst gehostet wird.

## Inhaltsverzeichnis

- [Aufstellen](#setup)
  - [Integrierter MQTT-Broker](#built-in-mqtt-broker-default)
  - [Externer MQTT-Broker](#external-mqtt-broker)
  - [Frigate-API-Authentifizierung](#frigate-api-authentication)
- [Datenpunkt-Referenz](#states-reference)
  - [Statistiken](#stats)
  - [Ereignisse](#events)
  - [Kamerazustände](#camera-states)
  - [Fernsteuerung der Kamera](#camera-remote-controls)
  - [Zonen](#zones)
  - [Erkannte Namen](#recognized-names)
  - [Steuerung der Frigate-Benachrichtigungen](#frigate-notification-control)
  - [Automatisch verfügbare Datenpunkte](#automatically-available-states)
- [Benachrichtigungen](#notifications)
  - [Unterstützte Dienste](#supported-services)
  - [Konfiguration](#notification-configuration)
  - [Vorlage für den Benachrichtigungstext](#notification-text-template)
- [Integration](#integration)
  - [Live-Ansicht über den Web-Adapter](#live-view-via-the-web-adapter)
  - [Widgets des Geräte-Managers](#device-manager-widgets)
  - [Web-Komponenten](#web-components)
  - [vis-Integration](#vis-integration)
  - [Skripte und Automatisierung](#scripts--automation)
- [Anforderungen](#requirements)
- [Häufig gestellte Fragen](#faq)

---

## Aufstellen

Der Adapter unterstützt zwei MQTT-Modi für die Kommunikation mit Frigate.

### Integrierter MQTT-Broker (Standard)

Der Adapter betreibt seinen eigenen MQTT-Broker. Frigate verbindet sich direkt damit.

1. Geben Sie die Frigate-URL in den Adapter-Einstellungen ein (z. B. `192.168.178.2:5000`).
2. Stellen Sie den MQTT-Port ein (Standard: `1883`).
3. Konfigurieren Sie Frigate so, dass es sich mit ioBroker verbindet: `config.yml`

```yaml
mqtt:
  host: <ioBroker IP address>
  port: 1883
```

4. Starten Sie Frigate und den Adapter. Im Adapter-Log sollte „New client“ erscheinen.

### Externer MQTT-Broker

Wenn Sie bereits einen MQTT-Broker betreiben (z. B. Mosquitto), konfigurieren Sie den Adapter so, dass er sich als Client verbindet.

1. Setzen Sie **MQTT-Modus** auf `External MQTT Broker`.
2. Geben Sie den Host des Brokers ein (z. B. `192.168.1.100` oder `mqtt://192.168.1.100:1883`).
3. Optional können Sie Benutzername und Passwort eingeben.
4. Setzen Sie das **MQTT-Topic-Präfix**, falls Frigate ein benutzerdefiniertes verwendet (Standard: `frigate`).
5. Geben Sie die Frigate-URL wie gewohnt ein.

### Frigate-API-Authentifizierung

Wenn für Ihre Frigate-Instanz die Authentifizierung aktiviert ist (typischerweise auf Port 8971 mit HTTPS), können Sie den Adapter so konfigurieren, dass er sich automatisch anmeldet.

1. Geben Sie die Frigate-URL mit dem Präfix `https://` ein (z. B. `https://192.168.178.26:8971`).
2. Geben Sie Ihren **Frigate-Benutzernamen** und Ihr **Frigate-Passwort** ein.
3. Der Adapter meldet sich über `POST /api/login` an und verwendet das JWT-Token für alle API-Aufrufe.

Wenn die Felder leer bleiben, erfolgt keine Anmeldung, und der Adapter arbeitet wie bisher (unauthentifizierter Zugriff über Port 5000).

Der Adapter erneuert das Token automatisch, wenn es abläuft (eine 401-Antwort löst eine erneute Anmeldung und einen Wiederholungsversuch der Anfrage aus).

**Hinweis:** Selbstsignierte Zertifikate werden akzeptiert. Wenn Sie kein HTTPS verwenden, lassen Sie die URL ohne Präfix (z. B. `192.168.178.26:5000`). Der Adapter verwendet dann standardmäßig HTTP.

---

## Datenpunkt-Referenz

### Statistiken

`frigate.0.stats.*` – Allgemeine Systeminformationen, die alle paar Sekunden aktualisiert werden.

| Zustand                                  | Beschreibung                                   | Einheit |
| ---------------------------------------- | ---------------------------------------------- | ------- |
| `stats.cameras.<name>.camera_fps`        | Bilder pro Sekunde aus dem Kamera-Stream       | fps     |
| `stats.cameras.<name>.process_fps`       | Bilder pro Sekunde, die verarbeitet werden     | fps     |
| `stats.cameras.<name>.skipped_fps`       | Übersprungene Bilder (Verarbeitung überlastet) | fps     |
| `stats.cameras.<name>.detection_fps`     | Objekterkennungsdurchläufe pro Sekunde         | fps     |
| `stats.cameras.<name>.detection_enabled` | Objekterkennung aktiv                          | —       |
| `stats.cameras.<name>.audio_dBFS`        | Audiopegel                                     | dBFS    |
| `stats.cameras.<name>.audio_rms`         | Audio-RMS-Amplitude                            | —       |
| `stats.detectors.<name>.inference_speed` | Zeit pro Inferenz                              | MS      |
| `stats.service.uptime`                   | Betriebszeit des Dienstes                      | S       |
| `stats.service.version`                  | Frigate-Version                                | —       |
| `stats.service.storage.<mount>.total`    | Gesamtspeicher                                 | MB      |
| `stats.service.storage.<mount>.used`     | Belegter Speicher                              | MB      |
| `stats.service.storage.<mount>.free`     | Freier Speicher                                | MB      |

### Veranstaltungen

`frigate.0.events.*` – Das letzte Ereignis mit Informationen zu davor und danach.

| Zustand                     | Beschreibung                                      |
| --------------------------- | ------------------------------------------------- |
| `events.after.camera`       | Kamera, die das Ereignis erkannt hat              |
| `events.after.label`        | Objekttyp (Person, Auto usw.)                     |
| `events.after.top_score`    | Höchster Konfidenzwert                            |
| `events.after.has_snapshot` | Snapshot verfügbar                                |
| `events.after.has_clip`     | Clip verfügbar                                    |
| `events.history.json`       | JSON-Array der letzten X Ereignisse               |
| `events.history.01.*` …     | Dieselben Ereignisse als einzelne Datenpunkte     |
| `<cam>.history.json`        | JSON-Array der letzten X Ereignisse dieser Kamera |
| `<cam>.history.01.*` …      | Dieselben Ereignisse als einzelne Datenpunkte     |

Als einzelne Datenpunkte umfasst jedes Ereignis etwa 34 Objekte, und es gibt (Kameras + 1) × X davon. Bei vielen Kameras wird die Grenze überschritten, ab der ioBroker vor zu vielen Objekten warnt (5000 pro Instanz). Zwei Einstellungen im Abschnitt „Ereignisverlauf“ reduzieren die Anzahl:

- **Ereignisverlauf pro Kamera** – aus: nur `events.history`, kein `<cam>.history`
- **Ereignisverlauf als einzelne Datenpunkte** – aus: nur die JSON-Datenpunkte `events.history.json` und `<cam>.history.json`

Nicht mehr benötigte Objekte werden beim Start des Adapters gelöscht.

Jedes Ereignis im Verlauf enthält URLs für Snapshots und Clips:

- `websnap` – URL des Snapshots
- `webclip` – URL des Clips (MP4)
- `webm3u8` – URL des HLS-Streams
- `thumbnail` – Base64-kodiertes Vorschaubild

### Kamerazustände

`frigate.0.<camera_name>.*` – Status- und Erkennungszustände pro Kamera.

| Zustand                     | Typ             | Beschreibbar | Beschreibung                               |
| --------------------------- | --------------- | ------------ | ------------------------------------------ |
| `<cam>.motion`              | boolescher Wert | NEIN         | Bewegung aktuell erkannt                   |
| `<cam>.person`              | Nummer          | NEIN         | Anzahl erkannter Personen                  |
| `<cam>.car`                 | Nummer          | NEIN         | Anzahl erkannter Autos                     |
| `<cam>.person_snapshot`     | Zeichenkette    | NEIN         | Base64-JPEG der zuletzt erkannten Person   |
| `<cam>.detect_state`        | boolescher Wert | Ja           | Objekterkennung aktivieren/deaktivieren    |
| `<cam>.recordings_state`    | boolescher Wert | Ja           | Aufnahmen aktivieren/deaktivieren          |
| `<cam>.snapshots_state`     | boolescher Wert | Ja           | Snapshots aktivieren/deaktivieren          |
| `<cam>.audio_state`         | boolescher Wert | Ja           | Audioerkennung aktivieren/deaktivieren     |
| `<cam>.birdseye_state`      | boolescher Wert | Ja           | Birdseye-Ansicht aktivieren/deaktivieren   |
| `<cam>.birdseye_mode_state` | Zeichenkette    | Ja           | Birdseye-Modus (objects/continuous/motion) |
| `<cam>.review_status`       | Zeichenkette    | NEIN         | Aktivitätsstufe (NONE/DETECTION/ALERT)     |

### Fernsteuerung der Kamera

`frigate.0.<camera_name>.remote.*` – Beschreibbare Datenpunkte zur Steuerung der Kameras.

| Zustand                            | Typ             | Beschreibung                                                         |
| ---------------------------------- | --------------- | -------------------------------------------------------------------- |
| `remote.ptz`                       | Zeichenkette    | PTZ-Befehle (z. B. `preset_preset1`, `MOVE_LEFT`, `ZOOM_IN`, `STOP`) |
| `remote.createEvent`               | Zeichenkette    | Manuelles Ereignis mit Bezeichnung erstellen                         |
| `remote.createEventBody`           | Zeichenkette    | JSON-Body zum Erstellen eines manuellen Ereignisses                  |
| `remote.motionThreshold`           | Nummer          | Schwellenwert für Bewegungserkennung (1–255)                         |
| `remote.motionContourArea`         | Nummer          | Minimale Größe der Bewegungskonturfläche                             |
| `remote.birdseyeMode`              | Zeichenkette    | Birdseye-Modus (objects, continuous, motion)                         |
| `remote.improveContrast`           | boolescher Wert | Kontrastverbesserung für die Erkennung umschalten                    |
| `remote.pauseNotifications`        | boolescher Wert | Benachrichtigungen für diese Kamera pausieren                        |
| `remote.pauseNotificationsForTime` | Nummer          | Benachrichtigungen für X Minuten pausieren                           |
| `remote.notificationText`          | Zeichenkette    | Benutzerdefinierter Benachrichtigungstext für diese Kamera           |
| `remote.notificationMinScore`      | Nummer          | Benutzerdefinierter Mindestwert für Benachrichtigungen               |

### Zonen

Zonen-Geräte werden automatisch aus der Frigate-Konfiguration erstellt.

Die reine Objektanzahl (z. B. `<zone>.person`, `<zone>.car`) stammt direkt aus den MQTT-Belegungs-Topics von Frigate (`frigate/<zone>/<object>` und `frigate/<zone>/all`) und stimmt daher immer mit den Angaben von Frigate überein. Der Adapter stellt zusätzlich eine Aufschlüsselung nach aktiven und stationären Objekten sowie eine Zusammenfassung bereit, die aus dem Ereignisstrom abgeleitet werden.

| Zustand                    | Typ             | Beschreibung                                                                             | Quelle              |
| -------------------------- | --------------- | ---------------------------------------------------------------------------------------- | ------------------- |
| `<zone>.person`            | Nummer          | Aktuell in der Zone befindliche Personen                                                 | Frigate MQTT        |
| `<zone>.all`               | Nummer          | Alle aktuell in der Zone befindlichen Objekte                                            | Frigate MQTT        |
| `<zone>.person_active`     | Nummer          | Aktiv sich bewegende Personen                                                            | Ereignis-Aggregator |
| `<zone>.person_stationary` | Nummer          | Stationäre Personen                                                                      | Ereignis-Aggregator |
| `<zone>.total_objects`     | Nummer          | Gesamtzahl der Objekte aller Typen (aktiv + stationär)                                   | Ereignis-Aggregator |
| `<zone>.active`            | boolescher Wert | Beliebiges in der Zone erkanntes Objekt                                                  | Ereignis-Aggregator |
| `<zone>.sub_labels`        | Zeichenkette    | Derzeit in der Zone erkannte Namen, z. B. `Anna, Daven`; leer, wenn niemand erkannt wird | Ereignis-Aggregator |

Die Zustände aktiv/stationär verwenden das `current_zones` des Objekts und werden auf 0 zurückgesetzt, sobald das Objekt die Zone verlässt oder das Ereignis endet. Dasselbe gilt für `<zone>.sub_labels`.

### Erkannte Namen

Wenn Frigate eine Person per Gesichtserkennung oder ein bekanntes Kennzeichen erkennt, legt es den Namen als `sub_label` am Ereignis ab. Daraus legt der Adapter einen Datenpunkt pro Name an:

| Zustand             | Typ             | Beschreibung                                                                                  |
| ------------------- | --------------- | --------------------------------------------------------------------------------------------- |
| `sub_labels.<name>` | boolescher Wert | `true`, solange ein laufendes Ereignis diesen Namen trägt, auf jeder Kamera und in jeder Zone |

Wenn die Gesichtserkennung in Frigate aktiviert ist (`face_recognition.enabled`), liest der Adapter beim Start die Gesichtsbibliothek (`/api/faces`) und legt sofort den Datenpunkt jedes trainierten Namens an, als `false`. So lassen sich Automatisierungen einrichten, bevor die Person jemals erkannt wurde. Später trainierte Namen und erkannte Kennzeichen erscheinen, sobald Frigate sie zum ersten Mal meldet, spätestens aber beim nächsten Start. Aus der Bibliothek gelöschte Namen werden nicht entfernt, da Skripte sie möglicherweise noch verwenden.

Punkte und Leerzeichen eines Namens werden in der ID zu `_`; der Objektname behält den ursprünglichen Namen. Welche Ereignisse gerade laufen, wird nur im Arbeitsspeicher gehalten: Nach einem Neustart sind alle Namen `false`, bis Frigate das Ereignis erneut meldet. Dasselbe gilt für `<zone>.sub_labels`.

`events.after.sub_label.<name>` bleibt unverändert erhalten. Es ist jedoch nur Teil des zuletzt gemeldeten Ereignisses und wird nie zurückgesetzt. Für Automatisierungen verwenden Sie die oben genannten Datenpunkte.

### Frigate-Benachrichtigungssteuerung

`frigate.0.notifications.*` - Steuert das integrierte Benachrichtigungssystem von Frigate.

| Zustand                   | Typ             | Beschreibbar | Beschreibung                                       |
| ------------------------- | --------------- | ------------ | -------------------------------------------------- |
| `notifications.enabled`   | boolescher Wert | Ja           | Frigate-Benachrichtigungen aktivieren/deaktivieren |
| `notifications.suspend`   | Nummer          | Ja           | Für X Minuten unterdrücken                         |
| `notifications.suspended` | Nummer          | NEIN         | UNIX-Zeitstempel, wann die Unterdrückung endet     |

### Automatisch verfügbare Datenpunkte

Diese Datenpunkte werden automatisch angelegt, sobald Frigate die entsprechenden MQTT-Topics veröffentlicht:

| Zustand                        | Beschreibung                                          |
| ------------------------------ | ----------------------------------------------------- |
| `<cam>.audio_dBFS`             | Audiopegel in dBFS                                    |
| `<cam>.audio_rms`              | Audio-RMS-Pegel                                       |
| `<cam>.audio_transcription`    | Transkribierter Audiotext                             |
| `<cam>.audio_<type>`           | Erkennung des Audiotyps (Sprache, Bellen usw.)        |
| `<cam>.status_detect`          | Zustand der Detect-Rolle (online/offline/deaktiviert) |
| `<cam>.status_audio`           | Zustand der Audio-Rolle                               |
| `<cam>.status_record`          | Zustand der Record-Rolle                              |
| `<cam>.classification_<model>` | Klassifizierungsergebnisse                            |
| `<cam>.ptz_autotracker_active` | PTZ-Autotracker aktiv                                 |

---

## Benachrichtigungen

Der Adapter kann Schnappschüsse und Clips von Ereignissen an Messaging-Dienste senden.

### Unterstützte Dienste

- Telegramm
- Pushover (nur Schnappschüsse, kein Video)
- Signal (signal-cmb)
- E-Mail (mail)
- Jeder andere ioBroker-Messaging-Adapter

### Benachrichtigungskonfiguration

1. Aktivieren Sie Benachrichtigungen in den Adaptereinstellungen
2. Geben Sie eine oder mehrere Benachrichtigungsinstanzen ein (z. B. `telegram.0`)
3. Geben Sie optional Benutzernamen/IDs für die gezielte Zustellung ein
4. Legen Sie den Mindestwert für den Score fest (0 = deaktiviert)

Clips werden nach der konfigurierten Wartezeit (Standard: 5 Sekunden) nach Ende des Ereignisses gesendet.

**Wichtig:** Die Benachrichtigungsinstanz und der Frigate-Adapter müssen auf demselben Host laufen, da Dateien über das lokale Dateisystem übergeben werden.

### Vorlage für den Benachrichtigungstext

Verwenden Sie Platzhalter in Ihrem Benachrichtigungstext:

| Platzhalter  | Beschreibung                              |
| ------------ | ----------------------------------------- |
| `{{source}}` | Kameraname                                |
| `{{type}}`   | Objekttyp (Person, Auto usw.)             |
| `{{state}}`  | Ereignisstatus (Event Before/Event After) |
| `{{status}}` | Ereignisstatus (new/update/end)           |
| `{{score}}`  | Konfidenzwert                             |
| `{{zones}}`  | Erfasste Zonen (durch Kommas getrennt)    |

Beispiel: `{{source}}: {{type}} detected ({{score}}) in {{zones}}`

---

## Integration

### Live-Ansicht über den Web-Adapter

Der Adapter registriert eine Web-Erweiterung in `ioBroker.web`, sodass jede Kamera über den Webserver verfügbar ist, ohne Frigate selbst offenzulegen:

| URL                                                                        | Inhalt                                                                                 |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `http(s)://iobroker-IP:8082/frigate.0/<camera>/snapshot.jpg`               | das aktuelle Bild als JPEG                                                             |
| `http(s)://iobroker-IP:8082/frigate.0/<camera>/stream.mjpeg`               | kontinuierlicher MJPEG-Stream, verwendbar in einem einfachen `<img src="...">`         |
| `http(s)://iobroker-IP:8082/frigate.0/<camera>/events/<event id>/clip.mp4` | der Clip eines Ereignisses, verwendbar in einem `<video src="...">` (inklusive Spulen) |

Die ersten beiden akzeptieren die Abfrageparameter des entsprechenden Frigate-Endpunkts, z. B. `?height=480` für ein kleineres Bild, `?fps=5`, um die Bildrate des Streams zu begrenzen, oder `?bbox=1&timestamp=1`, damit Frigate die Begrenzungsrahmen und den Zeitstempel ins Bild zeichnet.

Warum der Weg über den Web-Adapter statt der direkten Frigate-URL:

- Frigate ist üblicherweise an `127.0.0.1` gebunden, sodass seine URL von keinem anderen Rechner aus erreichbar ist
- Port 8971 erfordert eine Anmeldung - den Token hält der Adapter, nicht der Browser
- Ein Frigate über http innerhalb eines https-ioBroker.web wird vom Browser als Mixed Content blockiert
- Diese Routen sind durch die ioBroker.web-Authentifizierung abgedeckt, der eigene Port von Frigate hingegen nicht

Die Web-Instanz kann auf einem anderen Host laufen als die frigate-Instanz. Dann wird eine Adresse in den Einstellungen, die nur "diesen Rechner" bezeichnet - `0.0.0.0` von Frigate in Docker, `localhost` oder `127.0.0.1` - durch die Adresse des Hosts der frigate-Instanz ersetzt, vorzugsweise diejenige im Netzwerk des Web-Hosts. Frigate muss dann unter dieser Adresse erreichbar sein, nicht nur unter `127.0.0.1`.

Beachten Sie, dass Frigate den MJPEG-Stream für jeden Betrachter separat kodiert. Für ein dauerhaft angezeigtes Dashboard sollten Sie besser einen Schnappschuss verwenden, der alle paar Sekunden neu geladen wird, und MJPEG für die Momente aufheben, in denen tatsächlich jemand zusieht.

### Gerätemanager-Widgets

Der Adapter enthält zwei Widgets für **ioBroker.devices**. Beide erlauben es, eine Kamera als einfaches Objekt unterhalb des Namensraums `frigate` auszuwählen (z. B. `frigate.0.driveway`), und können Frigate die Erkennungsrahmen und den Zeitstempel in das Bild zeichnen lassen.

- **Frigate-Schnappschuss** - lädt ein Standbild in einem konfigurierbaren Intervall neu. Es fragt den Adapter über den ioBroker-Socket an, funktioniert daher überall dort, wo die Geräteoberfläche läuft, auch innerhalb von admin, und verwendet die Frigate-Anmeldung des Adapters wieder.
- **Frigate Live** — zeigt den MJPEG-Stream, den der Browser nativ dekodiert. Er lädt den Stream vom **web**-Adapter, den die Geräte-Oberfläche nur erreichen kann, wenn sie innerhalb einer Web-Instanz läuft. Läuft sie im Admin – der üblichere Fall –, geben Sie in den Widget-Einstellungen die Web-Instanz ein, z. B. `http://192.168.1.5:8082`. Kann der Stream nicht geladen werden, wechselt das Widget selbständig auf Einzelbilder über die Socket-Verbindung. Über die ioBroker-Cloud (iobroker.pro / iobroker.net) ist das immer der Fall, da die Cloud keinen Stream weiterleiten kann. Anderswo tritt es z. B. auf, wenn der Browser die Web-Instanz nicht erreichen kann oder den HTTP-Stream innerhalb eines HTTPS-Admins blockiert. Die Einstellung der Bildrate legt dann fest, wie oft ein Bild angefordert wird.

Im Zweifel verwenden Sie das Snapshot-Widget, für dieses gibt es keine solche Einschränkung.

Ein Klick auf die Kachel öffnet die Kamera groß in einem Dialog. Hat die Kamera Ereignisse, liegt darunter im Bild die Leiste der letzten zehn, beginnend mit "Live". Ohne Ereignisse zeigt der Dialog nur das Bild. Ein Klick auf ein Ereignis zeigt es an der Stelle des Bildes: im Live-Widget dessen Clip, oder dessen Schnappschuss, wenn kein Clip vorhanden ist oder er nicht geladen werden kann; im Snapshot-Widget immer der Schnappschuss des Ereignisses, da die Clips vom Web-Adapter stammen. ‹ › und die Pfeiltasten blättern durch die Ereignisse. Die Ereignisse sind die Historie, die der Adapter vorhält, siehe "Ereignishistorie pro Kamera".

### Webkomponenten

Beide Widgets gibt es auch als Web-Komponenten (`@iobroker/web-components`) für **Aura** und jeden anderen Host, der sie anzeigt (vis-2, Admin, Geräte): `<iob-frigate-snapshot>` („Frigate Snapshot“) und `<iob-frigate-live>` („Frigate Live“). Sie erhalten ihre Bilder genau wie die Widgets des Geräte-Managers oben – den Snapshot über die Socket-Verbindung, die Live-Ansicht über den Kamera-Proxy des Web-Adapters mit demselben Rückfall auf Einzelbilder. Die Geräte-Oberfläche bietet stattdessen weiterhin ihre eigenen Widgets an.

| Einstellung                                     |                                                                                                                                                                                                                              |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kamera                                          | eine Liste der Kameras aller Frigate-Instanzen, abgefragt von `frigate.0` (`frigate:getCameras` mit `{ ids: true }`); sie speichert das Gerät der Kamera, z. B. `frigate.0.driveway`, und die Instanz wird daraus übernommen |
| Name anzeigen, Name                             | der Name unterhalb des Bildes; leer: der Name der Kamera                                                                                                                                                                     |
| Bildhöhe                                        | die Höhe, auf die Frigate das Bild der Kachel skaliert, 240 bis 1080 px (480)                                                                                                                                                |
| Erkennungsrahmen zeichnen, Zeitstempel zeichnen | Frigate zeichnet sie in das Bild ein                                                                                                                                                                                         |
| Abfrageintervall, Kachel / Vollbild             | nur `<iob-frigate-snapshot>`: wie im Widget                                                                                                                                                                                  |
| Web-Instanz, Bilder pro Sekunde                 | nur `<iob-frigate-live>`: wie im Widget                                                                                                                                                                                      |

Ein Klick zeigt die Kamera größer in einem Dialog des Hosts (720 px), mit der Leiste der Ereignisse wie in den obigen Widgets, sofern welche vorhanden sind. Davor sendet das Element das Ereignis `frigate-camera-click` mit `{ instance, camera }`; ein Host, der `preventDefault()` aufruft, zeigt die Kamera selbst an.

#### Kamera mit Verlauf

`<iob-frigate-history>` („Frigate Camera with History“) zeigt das Live-Bild wie `<iob-frigate-live>` und daneben die letzten Ereignisse der Kamera: einen Streifen mit Miniaturansichten, neueste zuerst, jeweils mit dem Erkannten (oder dem erkannten Namen) und dem Zeitpunkt, einem ▶, wenn ein Clip vorhanden ist, und einem roten Punkt, solange das Ereignis noch läuft. Neue Ereignisse erscheinen von selbst. Der Streifen liegt unterhalb des Bildes oder daneben, wenn das Feld mehr als doppelt so breit wie hoch ist.

Auf der Kachel ist der Streifen eine Übersicht: Ein Klick irgendwo auf die Kachel öffnet einen Dialog des Hosts mit dem großen Live-Bild und dem Streifen der Ereignisse darunter, zuerst „Live“. Ein Klick auf ein Ereignis zeigt es anstelle des Live-Bildes: den Clip oder, falls keiner vorhanden ist, den Snapshot, mit der Bezeichnung, der Wertung, dem Zeitpunkt, der Dauer, den Zonen und der Beschreibung von Frigates GenAI, sofern eine vorliegt. ‹ › und die Pfeiltasten wechseln zu den neueren und älteren Ereignissen und zurück zu Live, Pos1 zu Live, Ende zum ältesten Ereignis. Solange ein Ereignis angezeigt wird, lädt der Dialog kein Live-Bild. Bevor sich der Dialog öffnet, sendet das Element das Ereignis `frigate-camera-click` mit `{ instance, camera }` wie die anderen Komponenten; ein Host, der `preventDefault()` aufruft, zeigt die Kamera selbst an.

Die Ereignisse sind der Verlauf, den der Adapter für die Kamera führt (`<camera>.history.json`), daher braucht das Element keine Abfrage für die Liste. Wie viele Ereignisse es gibt, legen Sie in den Instanz-Einstellungen fest („Anzahl der letzten Ereignisse im Verlauf“). Ist „Ereignisverlauf pro Kamera“ ausgeschaltet, kommen sie stattdessen aus `events.history.json`, das die letzten Ereignisse aller Kameras gemeinsam enthält – entsprechend weniger pro Kamera. Die Miniaturansichten und Snapshots kommen über die Socket-Verbindung (Nachricht `frigate:getEventPicture`), der Clip über den Kamera-Proxy des Web-Adapters wie der Live-Stream. Kann der Clip nicht geladen werden – etwa über die ioBroker-Cloud ohne Web-Instanz –, wird stattdessen der Snapshot angezeigt.

| Einstellung                                         |                                                                                                       |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Kamera, Name, Bild, Web-Instanz, Bilder pro Sekunde | wie bei `<iob-frigate-live>`                                                                          |
| Anzahl der Ereignisse                               | höchstens so viele, 1 bis 50 (10)                                                                     |
| Nur diese Objekte                                   | Bezeichnungen von Frigate oder erkannte Namen, durch Kommas getrennt, z. B. `person, car`; leer: alle |
| Position der Ereignisse                             | automatisch, unterhalb oder neben dem Bild                                                            |
| Clip eines Ereignisses abspielen                    | aus: nur der Snapshot                                                                                 |

### vis-Integration

**Snapshot:**

```
String img src → Object ID: frigate.0.camera_name.person_snapshot
String img src → Object ID: frigate.0.events.history.01.thumbnail
```

**Clip:**

```html
<video width="100%" height="auto" src="{frigate.0.events.history.01.webclip}" autoplay muted></video>
```

**Personenzahl:**

```
Value → Object ID: frigate.0.camera_name.person
```

**Zonenaktivität:**

```
Indicator → Object ID: frigate.0.Vorgarten.active
Value → Object ID: frigate.0.Vorgarten.person
```

### Skripte & Automatisierung

Beispiel: Licht einschalten, wenn in einer Zone eine Person erkannt wird:

```javascript
on({ id: 'frigate.0.Vorgarten.active', val: true }, () => {
    setState('hm-rpc.0.ABC1234567.1.STATE', true);
    log('Person detected in Vorgarten');
});
```

Beispiel: Benachrichtigung senden, wenn die Personenzahl in einer Zone einen Schwellenwert überschreitet:

```javascript
on({ id: 'frigate.0.Vorgarten.person', change: 'ne' }, (obj) => {
    if (obj.state.val >= 3) {
        sendTo('telegram.0', { text: `Warning: ${obj.state.val} persons in Vorgarten!` });
    }
});
```

---

## Anforderungen

| Komponente    | Mindestversion |
| ------------- | -------------- |
| Node.js       | >= 20          |
| js-Controller | >= 6.0.5       |
| Administrator | >= 7.7.29      |
| Fregatte      | >= 0.14        |

---

## Häufig gestellte Fragen

**F: Der Adapter zeigt „cannot find start file“ an, wenn er von GitHub installiert wurde.**
A: Diese Version enthält das Build-Verzeichnis. Tritt der Fehler weiterhin auf, führen Sie `npm run build` im Adapter-Verzeichnis aus.

**F: Die Zonen-Datenpunkte sind leer.**
A: Zonen-Datenpunkte werden erst angelegt, wenn Frigate in diesen Zonen Objekte erkennt. Warten Sie, bis in der Zone ein Ereignis eintritt.

**F: Ich erhalte ENOENT-Fehler für Snapshots/Clips.**
A: Dieser Fehler wurde in Version 2.3.0 behoben. Aktualisieren Sie auf die neueste Version.

**F: Wie ändere ich den Schwellenwert für die Bewegungserkennung?**
A: Setzen Sie `frigate.0.<camera>.remote.motionThreshold` auf einen Wert zwischen 1 und 255.

**F: Benachrichtigungen werden nicht gesendet.**
A: Stellen Sie sicher, dass die Benachrichtigungs-Instanz (z. B. telegram.0) auf demselben Host läuft wie der Frigate-Adapter. Prüfen Sie, ob Benachrichtigungen in den Adapter-Einstellungen aktiviert sind.

**F: ioBroker warnt, dass frigate.0 zu viele Objekte hat.**
A: Die meisten davon sind der Ereignisverlauf, siehe [Ereignisse](#events). Deaktivieren Sie in den Adaptereinstellungen "Ereignisverlauf pro Kamera" oder "Ereignisverlauf als einzelne Datenpunkte", oder reduzieren Sie die Anzahl der Ereignisse. Das Limit selbst beträgt `system.adapter.frigate.0.objectsWarnLimit`.
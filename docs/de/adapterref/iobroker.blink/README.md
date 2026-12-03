---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.blink/README.md
title: ioBroker.blink
hash: +VZKgTfcOXp6MR5Sr6R8/TTwmQOEgvjzXnNUDhuzFAU=
---
![Logo](../../../en/adapterref/iobroker.blink/admin/blink.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.blink.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.blink.svg)
![Anzahl der Installationen](https://iobroker.live/badges/blink-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/blink-stable.svg)

# IoBroker.blink
## Blink-Adapter für ioBroker
ioBroker-Adapter für Blink-Kameras.

## Unterstützte Geräte
Dieser Adapter ist für Blink-Heimsicherheitskameras und zugehörige Geräte des Blink-Kontos vorgesehen.

Website des Herstellers: [Blink](https://blinkforhome.com/) Geräteübersicht: [Blink-Produkte](https://blinkforhome.com/products) Support / Gerätedokumentation: [Blink Support](https://support.blinkforhome.com/)

Dieser Adapter ist nicht mit Blink oder Amazon verbunden, wird nicht von diesen gepflegt und ist nicht von ihnen unterstützt oder empfohlen.

## Erste Schritte
Installation über die ioBroker-Admin-Oberfläche ----------------------------------------------------------------------------------------- Füllen Sie Ihre Zugangsdaten aus: <img width="2356" height="880" alt="image" src="https://github.com/user-attachments/assets/cdc22784-309f-4514-bfe4-abb93625958c" /> ----------------------------------------------------------------------------------------- <img width="2364" height="1044" alt="image" src="https://github.com/user-attachments/assets/fc9e9a79-f512-4675-b0f0-e6a998a91894" /> -----------------------------------------------------------------------------------------

## Funktionen
- Verbindet sich mit der Blink Cloud
- Fragt den Status von Kamera und Sync-Modul ab
- Unterstützt manuelle Snapshots mit aktueller JPEG-Verifizierung
- Speichert Live-Snapshots im ioBroker-Speicher für VIS
- Bestätigte Zeitstempel der Snapshot-Erstellung bleiben erhalten
- Extrahiert Bewegungsschnappschüsse aus heruntergeladenen MP4-Aufnahmen mithilfe von ffmpeg
- Unterstützt optionale Bewegungsfotos in Telegram-Benachrichtigungen
- Lädt das neueste verfügbare Cloud-Video herunter
- Ermöglicht das Aktivieren oder Deaktivieren der Bewegungserkennung
- Unterstützt Datenpunkte für Batteriewarnungen und Benachrichtigungen
- Unterstützt Smart-Detection-Datenpunkte für klassifizierte Bewegungsereignisse (funktioniert nur mit kostenpflichtigen Cloud-Diensten)
- Unterstützt Cloud-Aufnahmen und lokal gespeicherte Clips von Sync Module 2 (USB) und Sync Module XR (microSD), einschließlich optimiertem Manifest-Polling
- Das Skript benötigt eine installierte ffmpeg-Installation sowie viele Ressourcen bei vielen Kameras und ist daher nur bedingt für Raspberry Pis geeignet (mindestens 4 GB, mehr ist besser)
- Erstveröffentlichung für Live-Ansicht mit javascript für jede Kamera - benötigtes javascript wird automatisch installiert - außer für die alte XT2, da diese einen anderen Videostream verwendet
- Experimentelle native LiveView-Sitzung (kein JavaScript-Hilfsprogramm / ffmpeg erforderlich) über `commands.start_live` / `commands.stop_live`, siehe unten "Real LiveView session"

<img width="1388" height="414" alt="image" src="https://github.com/user-attachments/assets/f6446647-c3d5-4cc2-b7e7-1b2a3686424a" />

## Blink-Adapter: Datenpunkte
Überblick über alle Datenpunkte, die vom angepassten ioBroker-Adapter `blink.0` bereitgestellt werden. Status: nach dem Refactoring für die Cloud-Historie und den Fallback auf lokalen Speicher sowie der experimentellen nativen LiveView-Sitzung, die in v0.0.37/0.0.38 hinzugefügt wurde.

## Konventionen
- `<CamID>` - numerische Kamera-ID (z. B. `1754227`). Wird auch im MP4-Dateinamen verwendet.
- `<NetID>` - Netzwerk-ID des Sync-Moduls / Heimnetzwerks (z. B. `174553`).
- `<N>` - Slot-Index der Video-Historie, **0 = neuester** Clip, **9 = ältester**.

Alle MP4- und Snapshot-Dateien werden im konfigurierten Snapshot-Verzeichnis gespeichert (Standard: `/opt/iobroker/iobroker-data/blink/`).

---

## Adapter-Globals
| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `blink.0.info.connection` | boolean | `true`, wenn der Adapter eine gültige Sitzung zur Blink-Cloud hat. |
| `blink.0.info.account_id` | string | Blink-Konto-ID, wird intern verwendet, damit das optionale LiveView-Hilfsskript das richtige Konto finden kann. |

---

## Kamera-Datenpunkte
Jede Kamera erhält einen eigenen Kanal `blink.0.cameras.<CamID>` mit den folgenden Unterstrukturen.

### `info` - Stammdaten
| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `info.name` | string | Anzeigename aus der Blink-App (z. B. "Driveway", "Patio"). |
| `info.serial` | string | Seriennummer der Kamera. |
| `info.type` | string | Kameramodell / Blink-API-Typ (`camera`, `owl`, `mini`, `doorbell`). |
| `info.account_id` | string | Blink-Konto-ID, pro Kamera gespiegelt für das LiveView-Hilfsskript. |
| `info.account_id` | string | Blink-Konto-ID, pro Kamera für das LiveView-Hilfsskript gespiegelt. |

### `status` - Aktueller Sensorzustand
| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `status.armed` | boolean | Kamera scharfgeschaltet (folgt dem Netzwerkmodus). |
| `status.battery_raw` | number | Rohwert des Sensors vor der Umrechnung. |
| `status.battery_text` | string | Für Menschen lesbarer Hinweis, z. B. `not available` bei Modellen ohne Batterie. |
| `status.battery_volt` | number | Batteriespannung in Volt (Einheit `V`). |
| `status.temperature` | number | Temperatur am Kamerasensor in °C (Einheit `°C`). |
| `status.temperature_f` | Zahl | Temperatur in °F (Einheit `°F`). |
| `status.temperature_text` | string | Temperatur als formatierter Text, z. B. `not available` bei Modellen ohne Sensor. |
| `status.wifi_strength` | number | Wi-Fi-Signalstärke in dBm (Einheit `dBm`). |
| `status.motion_detect_enabled` | boolean | Bewegungserkennung der Kamera aktiviert/deaktiviert (schreibgeschützte Spiegelung; verwenden Sie `commands.motion_detect`, um sie zu ändern). |
| `status.last_update` | string | Zeitstempel der letzten Statusaktualisierung (ISO-Format). |
| `status.last_update` | string | Zeitstempel der letzten Statusaktualisierung (ISO-Format). |

#### Smarte Erkennung (nur mit aktivem Blink-Abonnement)
Aus dem **neuesten Cloud-Clip** der Kamera extrahiert:

| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `status.smart_detection` | boolean | Mindestens ein Smart-Detect-Treffer ist im letzten Clip vorhanden. |
| `status.detection_type` | string | Komma-getrennte Liste der erkannten Typen. |
| `status.motion_source` | string | Auslöser für den Clip: `pir`, `cv_motion`, usw. |
| `status.person_detected` | boolean | Person erkannt. |
| `status.vehicle_detected` | boolean | Fahrzeug erkannt. |
| `status.animal_detected` | boolean | Tier erkannt. |
| `status.package_detected` | boolean | Paket erkannt. |
| `status.package_detected` | boolean | Paket erkannt. |

### `battery` - Erweiterter Batteriestatus
Dient dazu, wiederholte Benachrichtigungen zu vermeiden.

| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `battery.low` | boolean | Batterie ist kritisch niedrig. |
| `battery.lastMessage` | string | Text der zuletzt gesendeten Warnmeldung bei niedrigem Batteriestand (z. B. über Pushover/Telegram). |
| `battery.lastWarning` | string | Zeitstempel der letzten Warnung bei niedrigem Batteriestand (ISO). |
| `battery.lastWarning` | string | Zeitstempel der letzten Warnung bei niedrigem Batteriestand (ISO). |

### `live` - Snapshot und Live-Stream
| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `live.file` | string | Absoluter Pfad des neuesten Snapshots auf dem Datenträger. |
| `live.image_url` | string | Cache-Busting-URL des Live-JPEG, das im ioBroker-Speicher für VIS abgelegt ist. |
| `live.mime_type` | string | MIME-Typ des Snapshots (z. B. `image/jpeg`). |
| `live.timestamp` | string | Bestätigte Aufnahmezeit des aktuellen Blink-Vorschaubilds, sofern verfügbar; andernfalls leer. |
| `live.stream_active` | boolean | MJPEG-Livestream (Web-Grid-Helfer), der aktuell abgefragt wird. |
| `live.stream_url` | string | URL des aktiven MJPEG-Livestreams (Web-Grid-Hilfsfunktion, zeitlich begrenzt gültig (TTL)). |
| `live.mode` | string | Modus der experimentellen nativen LiveView-Sitzung (z. B. `idle`, aktiver Modusname). |
| `live.active` | boolean | `true` während eine native LiveView-Sitzung (`commands.start_live`) läuft. |
| `live.url` | string | Playback-URL der aktuellen nativen LiveView-Sitzung. |
| `live.expires_at` | string | Ablaufzeitpunkt der aktuellen nativen LiveView-Sitzung (ISO). |
| `live.last_error` | string | Letzter Fehler aus der nativen LiveView-Sitzung, falls vorhanden. |
| `live.session_id` | string | ID der aktuellen nativen LiveView-Sitzung. |
| `live.backend` | string | Backend, das die native LiveView-Sitzung bereitstellt. |
| `live.unsupported` | boolean | `true` wenn dieses Kameramodell die native LiveView-Sitzung nicht unterstützt (z. B. ältere XT/XT2). In diesem Fall hat `commands.start_live` keine Wirkung. |
| `live.unsupported` | boolean | `true`, wenn dieses Kameramodell die native LiveView-Sitzung nicht unterstützt (z. B. ältere XT/XT2). In diesem Fall hat `commands.start_live` keine Wirkung. |

### `video` - Aktuelles Video
Das neueste Video der Kamera. Die Cloud wird automatisch bevorzugt; falls nötig, wird auf den lokalen Speicher (USB-Stick am Sync Module 2) zurückgegriffen.

| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `video.file` | string | Absoluter Pfad zur MP4-Datei (`<CamID>_latest.mp4`). |
| `video.id` | string | Eindeutige Clip-ID aus der Blink-API. |
| `video.size` | Zahl | Dateigröße in Byte. |
| `video.ready` | boolean | Die Datei wurde erfolgreich heruntergeladen und ist abspielbar. |
| `video.lastError` | string | Letzter Download-Fehler. `""` = ok, andernfalls eine Meldung wie `no video available`. |
| `video.snapshot_url` | string | VIS-URL eines JPEG-Einzelbilds, das aus der heruntergeladenen Bewegungsaufnahme extrahiert wurde. |
| `video.snapshot_timestamp` | string | Zeitpunkt, zu dem das Motion JPEG erzeugt wurde (ISO). |
| `video.snapshot_timestamp` | string | Zeitpunkt, zu dem das Motion-JPEG erzeugt wurde (ISO). |

### `video.history.0` … `video.history.9` - Ringgalerie
Jede Kamera hat **10 Slots**, die die 10 neuesten Clips enthalten.
**Slot 0 = neuester Clip**, Slot 9 = ältester. Bei jedem neuen Clip rotieren die Slots automatisch (der älteste fällt heraus).

| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `video.history.<N>.file` | string | Absoluter Pfad der MP4-Datei (`<CamID>_history_<N>.mp4`). Konstanter Dateiname pro Slot ⇒ stabile URLs in VIS. |
| `video.history.<N>.timestamp` | string | Zeitstempel des Clip-Inhalts (ISO). |
| `video.history.<N>.source` | string | Quelle des Clips: `cloud` oder `local_storage`. Leer, wenn der Steckplatz nicht verwendet wird. |
| `video.history.<N>.source` | string | Quelle des Clips: `cloud` oder `local_storage`. Leer, wenn der Slot nicht verwendet wird. |

### `commands` - Trigger-Datenpunkte
Bei Setzen auf `true` → wird die Aktion ausgeführt, der Adapter setzt sich automatisch auf `false` zurück. (`commands.motion_detect` ist die einzige Ausnahme - es ist ein dauerhafter Ein/Aus-Schalter und kein sich selbst zurücksetzender Auslöser.)

| Datenpunkt | Typ | Aktion |
|---|---|---|
| `commands.snapshot` | boolean | Fordert einen neuen Snapshot an (gespeichert als Base64-Datenpunkt). |
| `commands.fetch_video` | boolean | Das neueste Video herunterladen. Intelligente Logik: zuerst Cloud, dann Fallback auf lokalen Speicher. |
| `commands.live_request` | boolean | Öffnet den MJPEG-Livestream (Web-Grid-Helfer, TTL ~60 s). |
| `commands.start_live` | boolean | Startet eine experimentelle native LiveView-Sitzung (ohne JavaScript-Hilfsprogramm / ffmpeg erforderlich). Das Ergebnis erscheint unter `live.url` / `live.mode` / `live.session_id`. |
| `commands.stop_live` | boolean | Beendet die native LiveView-Sitzung, die über `commands.start_live` gestartet wurde. |
| `commands.motion_detect` | boolean | Schaltet die Bewegungserkennung der Kamera ein oder aus (dauerhafter Schalter, wird nicht automatisch zurückgesetzt). |
| `commands.clear_session` | boolean | Auth-Sitzung löschen (bei Anmeldeproblemen). |
| `commands.clear_session` | boolean | Löscht die Authentifizierungssitzung (bei Anmeldeproblemen). |

---

## Sync-Modul / Netzwerk
Jedes Sync-Modul erhält seinen eigenen Kanal `blink.0.sync.<NetID>`. **Hinweis:** Der Datenpunktpfad verwendet die `network_id`, nicht die tatsächliche Geräte-ID des Sync-Moduls.

### `info` - Stammdaten
| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `info.name` | string | Netzwerkname (z. B. "Home"). |
| `info.serial` | string | Seriennummer des Sync-Moduls. |

### `status` - Datenpunkt
| Datenpunkt | Typ | Beschreibung |
|---|---|---|
| `status.armed` | boolean | Netzwerk scharfgeschaltet (aktiviert die Bewegungserkennung an allen Kameras). |
| `status.last_update` | string | Zeitstempel der letzten Aktualisierung (ISO). |

### `commands` - Trigger
| Datenpunkt | Typ | Aktion |
|---|---|---|
| `commands.armed` | boolean | Legt fest, ob das gesamte Netzwerk scharf (`true`) oder unscharf (`false`) geschaltet wird. Betrifft alle Kameras in diesem Netzwerk. |

---

## Dateistruktur im Snapshot-Verzeichnis
Standardpfad: `/opt/iobroker/iobroker-data/blink/`

| Datei | Beschreibung |
|---|---|
| `<CamID>_latest.mp4` | Neuestes Video der Kamera (siehe `video.file`). |
| `<CamID>_snapshot.jpg` | Letzter Snapshot, falls gespeichert über `commands.snapshot_file`. |
| `<CamID>_snapshot.jpg` | Letzter Snapshot, falls über `commands.snapshot_file` gespeichert. |

Dateinamen sind pro Slot konstant, der Inhalt ändert sich jedoch bei der Rotation. Für die Einbettung im Web verwenden Sie einen Cache-Buster im Query-String (`?t={timestamp}`), damit der Browser die neue Datei tatsächlich neu lädt.

---

### Optionales Videoarchiv
Der Adapter kann heruntergeladene MP4-Clips in ein separates Archivverzeichnis kopieren, zum Beispiel in einen eingebundenen NAS-Pfad. Das Archiv ist optional und standardmäßig deaktiviert.

Die Archiveinstellungen werden in der Admin-Oberfläche des Adapters konfiguriert:

* `Enable video archive`: aktiviert das Kopieren heruntergeladener MP4-Clips in das Archivverzeichnis.
* `Archive directory`: absoluter Pfad für archivierte MP4-Dateien, zum Beispiel `/opt/iobroker/iobroker-data/blink-archive`.
* `Create camera subfolders`: erstellt pro Kamera einen Archiv-Unterordner.
* `Maximum archive clips per camera in grid`: begrenzt, wie viele archivierte Clips pro Kamera im Web-Raster angezeigt werden.

Wenn das Archiv aktiviert ist, übernimmt der Adapter außerdem vorhandene lokale MP4-Dateien aus dem aktuellen Videostatus und dem Videoverlauf in das Archiv. Das Kameraraster zeigt archivierte Clips unter der Navigationsschaltfläche `Archive` an, sortiert nach dem Zeitstempel des Clips und ohne Duplikate anhand der Clip-ID.

### Archiv-Kalender (v0.0.44)
Das optionale Blink-Web-Grid bietet einen Kalender zum Durchsuchen archivierter Aufnahmen. Öffnen Sie die Ansicht **Archive** einer Kamera, um auf deren Aufnahmen zuzugreifen.

- Zwischen den Monaten navigieren, um Aufnahmen zu finden.
- Tage mit archivierten Videos sind hervorgehoben.
- Wählen Sie einen Tag aus, um dessen Aufzeichnungen anzuzeigen.
- Aufnahmen mithilfe der Steuerelemente zur Videonavigation durchsuchen.
- Zwischen Seiten wechseln, wenn ein Tag viele Aufnahmen enthält.
- Zurück zum Kalender oder zur aktuellen Kameraansicht.

Der Kalender kann das vollständige verfügbare Archiv durchsuchen. Die Einstellung `Maximum archive clips per camera in grid` begrenzt weiterhin die Aufzeichnungen, die anfangs in der Kameraübersicht angezeigt werden; sie beschränkt den Kalender nicht auf diese Anzahl von Aufzeichnungen.

Archivierte MP4-Dateien verwenden kürzere Namen für neu gespeicherte Aufnahmen. Ein Beispiel dafür ist:

`2026-11-28_20-36-35+0100_2091871_e0dca3cb_7713308626263669000.mp4`

Der Dateiname enthält den lokalen Aufnahmezeitstempel mit UTC-Offset, die Kamera-ID, den gekürzten SHA-256-Hash und die Video-ID.

Der Adapter verwendet intern den vollständigen Content-Hash für Duplikatprüfungen. Bestehende lange Archivdateinamen werden weiterhin unterstützt und müssen nicht umbenannt werden.

Schreibvorgänge im Archiv verwenden exklusives Anlegen von Dateien und Reservierungsmarkierungen, um das Überschreiben vorhandener Videos oder die Bereitstellung unvollständiger Kopien zu vermeiden.
Schlägt ein Schreibvorgang fehl, können eine unvollständige Datei und deren Reservierungsmarkierung zur Diagnose erhalten bleiben. Solche Dateien dürfen nicht blindlings gelöscht werden.

Das Archivverzeichnis kann sich auf eingebundenem Netzwerkspeicher befinden, sofern der ioBroker-Prozess über die erforderlichen Berechtigungen verfügt.

### Automatische Grid-Aktualisierungen (v0.0.45)
Der Blink-Adapter prüft beim Start automatisch das installierte Video-Grid-Skript.

- Unveränderte Grid-Skripte, die mit den Adapter-Versionen 0.0.42 ausgeliefert wurden,

0.0.43 und 0.0.44 können automatisch aktualisiert werden.

- Der Adapter überprüft die Skriptquelle mithilfe von SHA-256, bevor

Ersetzen eines bestehenden Skripts.

- Manuell geänderte Skripte bleiben erhalten und werden nicht überschrieben.
- Skripte ohne Versionsmarkierung werden nicht überschrieben.
- Der Aktivierungszustand des Skripts und die vorhandenen Einstellungen bleiben erhalten.
- Neu installierte oder aktualisierte Skripte erhalten eine Quell-SHA-256

Marker, um zukünftige Anpassungen zu schützen.

Das Grid-Skript wird über die Objektdatenbank von ioBroker unter `script.js.common.blink-video-url-server` verwaltet.

Wenn die automatische Aktualisierung übersprungen wird, prüfen Sie das Log des Blink-Adapters, bevor Sie das Skript manuell ersetzen.

**Wichtig: Persönliche Netzeinstellungen**

Wenn Sie das Video-Grid-Skript manuell ersetzen oder neu installieren, müssen persönliche Konfigurationswerte, die direkt im JavaScript-Quellcode eingetragen wurden, danach gegebenenfalls erneut eingegeben werden. Sichern Sie Ihre individuellen Einstellungen, bevor Sie das Skript manuell ersetzen.

Automatische Updates erhalten manuell geänderte Skripte, indem deren Ersetzung übersprungen wird. Die bestehende Adapter-Konfiguration wird nicht zurückgesetzt.

Die folgenden Archivstatus-Datenpunkte werden unter `blink.0.archive` angelegt:

| Datenpunkt | Typ | Beschreibung |
| --- | --- | --- |
| `archive.enabled` | boolean | Zeigt an, ob das Archiv in der Adapter-Konfiguration aktiviert ist. |
| `archive.directory` | string | Zeigt das konfigurierte Archivverzeichnis an. |
| `archive.lastFile` | string | Quell-MP4-Datei, die zuletzt für die Archivierung verarbeitet wurde. |
| `archive.lastTarget` | string | Archivzielpfad der zuletzt erfolgreich kopierten MP4-Datei. |
| `archive.lastSuccess` | string | Zeitstempel der letzten erfolgreichen Archivkopie. |
| `archive.lastError` | string | Letzte Fehlermeldung des Archivs, falls vorhanden. |
| `archive.lastError` | string | Letzte Archivfehlermeldung, falls vorhanden. |

Die Archiv-Status-Datenpunkte sind schreibgeschützte Statusanzeigen. Ändern Sie die Archiveinstellungen in der Adapterkonfiguration, anstatt in diese Datenpunkte zu schreiben.
---

## Tipps zur VIS-Integration
Für eine **Live-Vorschau** in VIS:

```
{cameras.1754227.video.file}      → absolute path
{cameras.1754227.video.timestamp} → use for cache-busting
{cameras.1754227.video.ready}     → if false, show a "no video" hint
{cameras.1754227.video.lastError} → if non-empty, show as error status
```

Für die **history gallery**-Abfrage die Slots 0-9 einzeln:

```
{cameras.1754227.video.history.0.file}
{cameras.1754227.video.history.0.timestamp}
{cameras.1754227.video.history.0.source}
... through slot 9
```

`source = "cloud"` bedeutet, dass der Clip direkt aus der Blink-Cloud stammt (schnell, kein Hochladen über den Stick).
`source = "local_storage"` bedeutet, dass der Clip vom USB-Stick des Sync Module 2 über die Cloud hochgeladen wurde.

### Snapshots in VIS und Telegram (v0.0.40)
Live-Snapshots werden als JPEG-Dateien im ioBroker-Speicher abgelegt.
Verwenden Sie `blink.0.cameras.<CamID>.live.image_url` in einem VIS-Bild-Widget.
Die URL enthält einen Query-Parameter, der die Zwischenspeicherung umgeht.

Ein Snapshot wird erst dann als neu übernommen, wenn sich sowohl die Thumbnail-URL als auch der JPEG-Inhalt geändert haben. `live.timestamp` enthält die bestätigte Aufnahmezeit, sofern verfügbar; andernfalls bleibt es leer.

Bei heruntergeladenen Bewegungsaufnahmen extrahiert der Adapter ein JPEG-Einzelbild mit `ffmpeg` und veröffentlicht es über `blink.0.cameras.<CamID>.video.snapshot_url`.

`video.snapshot_timestamp` erfasst, wann das JPEG erzeugt wurde, nicht unbedingt, wann das ursprüngliche Video aufgenommen wurde.

Bewegungsbenachrichtigungen können optional das JPEG als Telegram-Foto enthalten. Diese Option wird in den Adaptereinstellungen konfiguriert.
Wenn die Frame-Extraktion fehlschlägt, bleiben die Benachrichtigungen unabhängig vom Foto bestehen.

### Local-Storage-Polling (v0.0.40)
Bei Sync Module 2 USB-Sticks und Sync Module XR microSD-Karten werden Manifest-Daten innerhalb desselben Polling-Zyklus über alle Kameras hinweg wiederverwendet.

HTTP-409-Antworten, die anzeigen, dass ein Manifest-Befehl noch ausgeführt wird, werden in Intervallen von fünf Sekunden abgefragt, mit einem Timeout von 60 Sekunden. HTTP-409-Antworten "System is busy" werden separat über eine Abkühlphase behandelt.

Der Videozugriff über die Cloud bleibt als Ausweichlösung verfügbar.

Wiederholte Live-Snapshot-Meldungen zu "busy" werden auf eine INFO-Meldung pro Kamera innerhalb von zehn Minuten begrenzt. Nachfolgende Meldungen werden auf DEBUG-Ebene protokolliert, bis ein erfolgreicher Snapshot das Limit zurücksetzt.

Hinweise
- Batteriebetriebene Warnungen werden über die `battery.*`-Datenpunkte behandelt.
- Geräte ohne integrierte Batterie, wie etwa Mini/Owl/PanTilt-ähnliche Geräte, sind von Batteriewarnungen ausgenommen.
- In diesem Fall wird `battery.lastMessage` auf `no built in battery` gesetzt.
- Live-Bild-Datenpunkte werden aktualisiert, wenn ein Snapshot abgerufen wird oder wenn Live-Snapshots aktiviert sind.
- Die MJPEG-Stream-Datenpunkte sind nur relevant, wenn das Streaming in der Adapter-Konfiguration aktiviert ist.
Die nativen LiveView-Sitzungszustände (`live.mode`, `live.active`, `live.url`, …) sind unabhängig vom MJPEG-Web-Grid-Helfer. Prüfen Sie `live.unsupported`, bevor Sie `commands.start_live` bei älteren Kameramodellen aufrufen.
- Die Datenpunkte für Smart Detection werden aktualisiert, sobald klassifizierte Bewegungsmetadaten aus der Blink Cloud verfügbar sind.

## Optionales LiveView Web Grid
Der Adapter kann optional ein Hilfsskript für das LiveView-Webraster installieren und aktualisieren.

Dieses Hilfsskript wird im Namensraum des ioBroker-JavaScript-Adapters wie folgt erstellt:

```text
script.js.common.blink-video-url-server
```

Dies ist beabsichtigt und wird nur für die optionale Hilfsfunktion des Web-Grids / LiveView verwendet. Bestehende Benutzerskripte mit derselben Objekt-ID können überschrieben werden. Falls Sie eine angepasste Version dieses Skripts pflegen, erstellen Sie bitte vor dem Aktivieren oder Aktualisieren dieser Funktion ein Backup.

> **Hinweis:** Dieser Web-Grid-Helfer ist eine eigenständige Funktion, die getrennt von der oben beschriebenen nativen LiveView-Sitzung (`commands.start_live` / `live.url`) existiert. Die native Sitzung benötigt weder den JavaScript-Adapter noch `ffmpeg` und ist der empfohlene Ausgangspunkt, wenn Sie nur die Live-URL einer einzelnen Kamera in VIS oder einer anderen Integration benötigen.

### Anforderungen
Das LiveView-Webgrid benötigt:

* der ioBroker JavaScript-Adapter
* `ffmpeg` ist auf dem Host-System installiert und in `PATH` verfügbar
* unterstützte Blink-Kameras, die den aktuellen IMMI/MCLV-LiveView-Ablauf verwenden
* Netzwerkzugriff vom ioBroker-Host auf die Cloud-Dienste von Blink

Auf Debian/Ubuntu-Systemen kann `ffmpeg` normalerweise mit folgendem Befehl installiert werden:

```bash
sudo apt update
sudo apt install ffmpeg
```

### Kamerakompatibilität
Nicht alle Blink-Kameragenerationen stellen denselben LiveView-Ablauf bereit.

Kameras, die den aktuellen IMMI/MCLV-LiveView-Ablauf verwenden, können für das Web-Grid in einen HLS-Stream umgewandelt werden. Ältere, auf XT/XT2/LFR basierende Kameras liefern über diese Methode unter Umständen keinen brauchbaren Stream. In diesem Fall erkennt der Adapter den nicht unterstützten LiveView-Zustand und deaktiviert die LiveView-Schaltfläche für diese Kamera, anstatt einen fehlerhaften Stream zu starten. Dasselbe `live.unsupported`-Flag gilt auch für die native LiveView-Sitzung (`commands.start_live`).

### Hinweise
Das LiveView-Webraster ist eine Komfortfunktion. Die Kernfunktionen des Adapters, wie Anmeldung, Geräteerkennung, Bewegungszustände, Batteriezustände, Vorschaubilder und Videodownloads, benötigen weder das JavaScript-Hilfsskript noch `ffmpeg`. Der Hilfsdienst für das LiveView-Webraster wird nur auf ioBroker-Installationen unter Linux unterstützt. Er verwendet Linux-Pfade und Prozessbefehle wie `/opt/iobroker`, `/tmp`, `/usr/bin/node`, `nohup` und `pkill`. Die Kernfunktionalität des Adapters bleibt plattformunabhängig, für die Funktionen des LiveView-Webrasters ist jedoch ein Linux-Host erforderlich.

## HAFTUNGSAUSSCHLUSS
Alle Produkt- und Firmennamen bzw. Logos sind Marken™ oder eingetragene Marken® ihrer jeweiligen Inhaber. Deren Verwendung impliziert keine Zugehörigkeit zu diesen oder zu deren verbundenen Tochtergesellschaften und keine Billigung durch diese! Dieses persönliche Projekt wird in der Freizeit gepflegt und verfolgt kein geschäftliches Ziel. Blink ist eine Marke der Amazon Technologies, Inc..

## Changelog

Older entries are available in CHANGELOG_OLD.md.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.0.45 (2026-11-29)

- Fixed automatic updates of the Blink video grid when the
  adapter starts.
- Added SHA-256 verification before replacing existing scripts.
- Added compatibility checks for original grid scripts from
  versions 0.0.42, 0.0.43 and 0.0.44.
- Preserved manually modified scripts and existing settings.
- Added regression tests for safe grid installation and updates.

### 0.0.44 (2026-11-29)

- Added an archive calendar with month and day navigation.
- Added paginated browsing of archived recordings, including
  archives containing more than 50 videos.
- Introduced shorter archive filenames containing the local
  timestamp, UTC offset, camera ID, SHA-256 prefix and video ID.
- Improved duplicate handling and filename collision protection.
- Added reservation markers and safeguards against incomplete
  archive files and concurrent writes.
- Preserved compatibility with existing archived recordings.
- Added regression tests for calendar navigation, archive
  storage, filename parsing, duplicate detection and file safety.

### 0.0.43 (2026-11-28)

- Improved video archiving with local timestamps and UTC offsets,
  including daylight-saving transitions.
- Added SHA-256 duplicate detection and collision-safe filenames.
- Improved archive download security and temporary-file cleanup.
- Fixed counting of newly archived videos.

### 0.0.42 (2026-11-27)

- Fixed outdated Blink cloud video history and latest-video
  retrieval by switching to the v4 media API (issue #65).
- Updated cloud video retrieval for history synchronization
  and `fetch_video`.
- Preserved large pagination keys without JavaScript number
  precision loss and improved selection of the newest clips
  across API pages.
- Preserved additional cloud video metadata without assuming
  unsupported Smart Detection classifications.
- Restricted authenticated media downloads to trusted Blink
  HTTPS hosts and validated redirects.
- Retained local USB/microSD history fallback when cloud
  recordings are unavailable or cloud requests fail.
- Added regression tests for v4 responses, pagination,
  latest-video selection, download diagnostics and
  local-storage fallback.

### 0.0.41 (2026-11-26)

- Fixed video history updates when Blink returns HTTP 400/code 723
  (`Media corrupt`) for a cloud recording.
- Added a per-clip 24-hour retry cooldown while allowing valid
  recordings to continue synchronizing.
- Improved rollback of history MP4 files and ioBroker states.
- Added per-camera synchronization locking and persistent backup
  manifests. Leftover backups block further history changes until
  they are checked; automatic recovery is not included.
- Prevented snapshot cleanup from deleting active history files.
- Added automated regression tests for history handling and recovery
  safeguards.

### 0.0.40 (2026-11-01)
* Improved fresh snapshot verification and capture timestamps.
* Added live snapshot URLs for VIS through ioBroker storage.
* Added motion snapshots from MP4 recordings and optional Telegram photos.
* Reduced duplicate USB/microSD manifest requests.
* Improved HTTP 409 polling, cooldown handling and snapshot busy logging.
* Added regression tests for snapshots, manifest caching and HTTP 409 handling.

### 0.0.39 (2026-08-08)
* Automatically clears the cached Blink session once after HTTP 401/code 101 and retries the connection.
* Allows the clear session command even when the adapter is not connected.

### 0.0.38 (2026-07-13)
* Added units for temperature and battery voltage states.
* Removed duplicate detail roles for Fahrenheit temperature and secondary live URL states.

### 0.0.37 (2026-07-13)
* Fixed button command states to use `read: false` as required for `role: button`.
* Fixed object hierarchy by creating `cameras`, `sync`, `video.history` and video history slots as folders where they contain child objects.
* Fixed remaining English object names for smart detection and live URL states.
* Fixed device information roles for name, serial number and camera model states.
* Added dBm unit metadata for Wi-Fi signal strength states.

### 0.0.36 (2026-07-12)
* Fixed remaining admin checker warnings for archive translations.
* Normalized admin UI translation keys for streaming settings.
* Normalized English runtime labels and debug messages.
* Documented that the LiveView web grid helper requires Linux.

### 0.0.35 (2026-07-12)
* Fixed remaining admin checker warnings for archive translations.

## License

MIT License

Copyright (c) 2026 Pischleuder1 <pischleuder@gmx.de>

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
---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.blink/README.md
title: ioBroker.blink
hash: UVMGUOmNxAWYQdbYUboRV81RUTE7KpbKZwiRck2o6UA=
---
![Logo](../../../en/adapterref/iobroker.blink/admin/blink.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.blink.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.blink.svg)
![Anzahl der Installationen](https://iobroker.live/badges/blink-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/blink-stable.svg)

# ioBroker.blink

## Blink-Adapter für ioBroker

ioBroker-Adapter für Blink-Kameras.

## Unterstützte Geräte

Dieser Adapter ist für Blink-Heimüberwachungskameras und die zugehörigen Geräte des Blink-Kontos vorgesehen.

Herstellerwebsite: [Blink](https://blinkforhome.com/)\
Geräteübersicht: [Blink-Produkte](https://blinkforhome.com/products)\
Support / Gerätedokumentation: [Blink Support](https://support.blinkforhome.com/)

Dieser Adapter ist weder mit Blink oder Amazon verbunden noch wird er von diesen gepflegt oder unterstützt.

## Erste Schritte

Installieren Sie den Adapter über die Standard-Oberfläche des ioBroker-Admins.

1. Installieren Sie den Blink-Adapter und legen Sie eine Instanz an.
2. Öffnen Sie die Instanzeinstellungen.
3. Geben Sie Ihre Blink-Kontodaten und bei Bedarf die Verifizierungs-PIN ein.
4. Speichern Sie die Einstellungen und starten Sie die Instanz.
5. Prüfen Sie das Adapter-Log und den Verbindungsstatus.
6. Optional können Sie das Kamera-Dashboard unter **Webzugriff** konfigurieren.

![Blink-Instanz im ioBroker-Admin mit dem Dashboard-Link.](../../../en/adapterref/iobroker.blink/docs/screenshots/01-admin-instance.png)

_Blink-Instanz im ioBroker-Admin mit dem Dashboard-Link._

### Authentifizierung und Zwei-Faktor-Verifizierung

Ab Version 0.2.3 speichert der Adapter Sitzungstoken und ausstehende Zwei-Faktor-Authentifizierungskontexte in getrennten, verschlüsselten ioBroker-Datenbankzuständen.

Die Verschlüsselung ist an das Controller-Geheimnis, die Adapterinstanz, das Blink-Konto und das konfigurierte Passwort gebunden.

Der Adapter erfordert für seinen neuen Authentifizierungs-Cache in der Datenbank keine Änderungen an den von ioBroker verwalteten Verzeichnisberechtigungen.

Wenn Blink einen Verifizierungscode anfordert:

1. Warten Sie auf den Verifizierungscode.
2. Geben Sie ihn unter **PIN / 2FA-Code (optional)** ein.
3. Speichern Sie die Adapterkonfiguration und starten Sie den Adapter bei Bedarf neu.
4. Prüfen Sie das Log und den Zustand `blink.0.info.connection`.

#### Blink-Authentifizierung zurücksetzen

Verwenden Sie diese Option nur nach einer Änderung der Zugangsdaten oder wenn die Authentifizierung dauerhaft blockiert bleibt.

1. Geben Sie die korrekten Blink-Kontodaten ein.
2. Aktivieren Sie **Blink-Authentifizierung zurücksetzen** in den Verbindungseinstellungen.
3. Speichern Sie die Konfiguration.
4. Der Adapter setzt seine Authentifizierungskontexte zurück und entfernt die alte PIN.
5. Die Rücksetzoption wird nach erfolgreichem Abschluss automatisch deaktiviert.
6. Starten Sie den Adapter neu, falls er nicht automatisch neu startet.
7. Geben Sie bei Bedarf einen neu angeforderten Verifizierungscode ein.

Der Rücksetzvorgang selbst löst keine Anmeldung bei Blink aus. Ein späterer Start des Adapters kann eine erneute Verifizierung erforderlich machen.

Setzen Sie einen laufenden Authentifizierungsvorgang nicht wiederholt zurück. Cache-Fehler werden vorsichtig behandelt, um unkontrollierte Anmelde- und SMS-Anfragen zu vermeiden.

#### Migration und Downgrade

Unterstützte, geschützte Linux-Cache-Dateien werden automatisch importiert, sofern noch kein Ziel für die Datenbank-Authentifizierung existiert. Erfolgreich importierte und geprüfte Dateien können anschließend sicher entfernt werden.

Unsichere, nicht zugängliche oder nicht verifizierte Dateien werden nicht automatisch entfernt, und ihre Berechtigungen werden nicht verändert. Abgelehnte ausstehende Authentifizierungskontexte können ein ausdrückliches Zurücksetzen der Authentifizierung erforderlich machen.

Das alte, gemeinsam genutzte `/tmp/blink_session_cache`-Format wird durch diese Datenbankmigration nicht automatisch importiert.

Wenn Sie auf eine Version zurückstufen, die den bisherigen dateibasierten Cache verwendet, kann eine erneute Anmeldung notwendig sein. Sichern Sie Ihre ioBroker-Konfiguration und die geschützten Authentifizierungsdaten, bevor Sie auf eine neuere oder ältere Version wechseln.

Teilen Sie keine Authentifizierungs-Backups, Datenbankinhalte, Sitzungstoken, Controller-Geheimnisse oder Verifizierungscodes.

## Systemanforderungen

- Node.js 22 oder neuer.
- ioBroker JS-Controller 6.0.11 oder neuer.
- ioBroker Admin 7.8.23 oder neuer.
- Ein gültiges Blink-Konto und Zugriff auf die Blink-Cloud-Dienste.
- Eine ioBroker-Web-Instanz auf demselben Host für das integrierte Dashboard.

Installation und Adapterstart werden unter Linux, Windows und macOS mit Node.js 22, 24 und 26 getestet. Die Integrationstest-Matrix umfasst unter Linux die JS-Controller-Versionen 7.2.5 und 8.0.2. Die plattformunabhängige Authentifizierungsspeicherung bedeutet nicht, dass alle Linux-spezifischen Streaming-Backends auf jeder Plattform verfügbar sind.

Die Mindestversionen sind deklarierte Anforderungen. Nicht jede kompatible Controller- oder Admin-Version wurde einzeln getestet.

Der ioBroker-JavaScript-Adapter wird für die native Blink-WebExtension nicht mehr benötigt.

## Merkmale

- Verbindet sich mit der Blink-Cloud.
- Fragt den Status von Kameras und Sync-Modulen ab.
- Unterstützt aktuelle Schnappschüsse mit JPEG-Verifizierung.
- Speichert Schnappschussbilder im ioBroker-Speicher für VIS.
- Bewahrt bestätigte Aufnahmezeitstempel von Schnappschüssen.
- Extrahiert Bewegungsschnappschüsse aus MP4-Aufnahmen mit FFmpeg.
- Unterstützt optionale Telegram-Bewegungsfotos.
- Lädt Cloud-Aufnahmen und unterstützte Aufnahmen vom lokalen Speicher herunter.
- Unterstützt Sync Module 2 mit USB-Speicher und Sync Module XR mit microSD-Speicher.
- Unterstützt Steuerung der Bewegungserkennung und Batteriewarnungen.
- Unterstützt Smart-Detection-Metadaten, sofern verfügbar.
- Verwaltet zehn Video-Verlaufsplätze pro Kamera.
- Unterstützt optionale Videoarchivierung und Kalendernavigation.

### Neu in Version 0.2.5

- Korrektur des Bewegungserkennungsstatus und der Ein-/Aus-Steuerung für Dunlin-Kameras, einschließlich Blink Pan 2K (Issue #85).
- Änderungen, die in der Blink-App vorgenommen werden, werden mit den bestehenden Datenpunkten der Bewegungserkennung in ioBroker synchronisiert.
- Bewegungsbefehle werden vor der Bestätigung anhand der aktuellen Blink-API überprüft.
- Behebung falsch negativer Ergebnisse bei den LiveView-Systemdiagnosen, wenn ein Adapter-Update das bisherige Arbeitsverzeichnis entfernt hat.
- Für eine bestehende, funktionierende Installation sind keine neuen Laufzeitabhängigkeiten und keine Konfigurationsänderungen erforderlich.

### Neu in Version 0.2.4

- Die Versionshinweise zu Releases auf die sieben neuesten Versionen beschränken.
- Die Umgebungsisolierung der Worker für IMMI und Dunlin LiveView verbessert.
- Die Verwaltung und Bereinigung von Timern verbessert.
- Die Importe für Node.js modernisiert.
- Patch-Updates für die WebSocket-Abhängigkeit erlauben.
- Die Fehlerbehandlung beim Start von IMMI verbessert.
- Sieben automatisierte Regressionstests hinzugefügt.
- Die Befunde des ioBroker-Repository-Checkers behoben.

### Neu in Version 0.2.3

- Einheitliche, verschlüsselte Speicherung der Blink-Authentifizierung in der ioBroker-Datenbank.
- Authentifizierungs-Caches hängen nach erfolgreicher Migration nicht mehr von den Berechtigungen privater Cache-Verzeichnisse ab.
- Sichere Migration unterstützter vorhandener Sitzungs- und ausstehender 2FA-Caches.
- Kontrollierte Entfernung erfolgreich migrierter Cache-Dateien, ohne die Verzeichnisberechtigungen zu ändern.
- Neue Option zum ausdrücklichen Zurücksetzen der Authentifizierung bei geänderten Zugangsdaten oder blockierter Authentifizierung.
- Schutz vor veralteten PINs und wiederholten Verifizierungsanfragen bleibt erhalten.

### Neu in Version 0.2.2

- Konfigurierbare maximale Höhe des Kamerarasters mit vertikalem Scrollen.
- Alphabetische Sortierung der Kameranamen mit natürlicher numerischer Reihenfolge, zum Beispiel Kamera 2 vor Kamera 10.
- Verbesserte Schnappschuss-Kompatibilität durch einen alternativen Pfad derselben Herkunft, wenn der Standardpfad von webfs HTTP 404 zurückgibt.
- Das Raster wurde in AURA mit bis zu 64 simulierten Kameras getestet, einschließlich Scrollen und Bildabruf.
- Bestehende Widget-Konfigurationen bleiben kompatibel.

### Neu in Version 0.2.1

- Verbesserte Zwei-Faktor-Authentifizierung (2FA) über Adapter-Neustarts hinweg.
- Wiederholte SMS-Verifizierungsanfragen während des Anmeldevorgangs wurden behoben.
- Verschlüsselte Speicherung ausstehender Authentifizierungskontexte hinzugefügt.
- Schutz vor veralteten PINs und wiederholten Verifizierungsversuchen hinzugefügt.
- Kompatibilität mit bestehenden geschützten Sitzungs-Caches bleibt erhalten.

### Neu in Version 0.2.0

- Native Einzelkamera- und Kamera-Raster-Webkomponenten für kompatible ioBroker-Visualisierungen, getestet in AURA 1.26.0.
- Automatisch aktualisierte gespeicherte Kamera-Vorschaubilder, Kameranamen, Batterieinformationen, Zeitstempel der Bilder und Vollbildansicht der Bilder.
- LiveView pro Kamera mit expliziten Steuerelementen zum Starten und Beenden, Wiedergabe des Videoverlaufs und Archivkalender mit Seitennavigation.
- Optionaler, separat konfigurierbarer Lesezugriff auf lokale Medien und LiveView; standardmäßig deaktiviert.
- Für die native Integration ist kein iframe und kein zusätzlicher Blink-Widget-Adapter erforderlich. Das eigenständige Dashboard und seine bestehende iframe-Option bleiben verfügbar.

### Neu in Version 0.1.2

- Verbesserte Kontinuität der LiveView-Sitzung bei gleichzeitigem Polling.
- Koordiniertes Beenden der IMMI-Prozesse und Neustarts der Kameras.
- Sichere Bereinigung der erzeugten HLS-Dateien nach bestätigtem Beenden des Prozesses.
- Verbessertes Herunterfahren des Adapters, einschließlich automatischer Neustarts nach der 2FA-Anmeldung.

### Neu in Version 0.1.1

- Optionale iframe-Einbettung in vertrauenswürdige lokale Visualisierungen.
- Explizite Konfiguration des erlaubten Visualisierungs-Ursprungs.
- Standardmäßig deaktiviert; der geschützte Modus bleibt unverändert.

### Neu in Version 0.1.0

- Native LiveView ohne zusätzliches JavaScript-Hilfsprogramm.
- Integriertes Kamera-Dashboard über den ioBroker-Webadapter.
- IMMI-, RTSPS/HLS- und Dunlin-WebRTC-Streaming-Backends.
- Kamera-Vorschaubilder, LiveView-Steuerelemente, Verlauf und Archivnavigation.
- Geschützter HTTPS-Zugriff und optionaler Zugriff über das vertrauenswürdige LAN (Trusted LAN).
- Integrierte Systemdiagnose.
- Verbesserte Unterstützung für mehrere Instanzen.
- Instanzspezifische Verzeichnisse, Sitzungen und Streaming-Ports.
- Verbesserte Fehlerbehandlung bei LiveView und Bereinigung der Sitzungen.
- Aktualisierte npm-Abhängigkeiten und erweiterte Kompatibilitätstests.

## Blink-Adapter: Datenpunkte

Übersicht aller Datenpunkte, die vom angepassten ioBroker-Adapter `blink.0` bereitgestellt werden.
Dokumentation für Version 0.1.2. Die Beispiele verwenden `blink.0`; ersetzen Sie die Instanznummer bei zusätzlichen Instanzen.

## Konventionen

- `<CamID>` – numerische Kamera-ID (z. B. `1754227`). Wird auch im MP4-Dateinamen verwendet.
- `<NetID>` – Network-ID des Sync-Moduls / Heimnetzwerks (z. B. `174553`).
- `<N>` – Slot-Index des Videoverlaufs, **0 = neuester** Clip, **9 = ältester**.

MP4- und Snapshot-Dateien verwenden das konfigurierte Snapshot-Verzeichnis der Instanz. Der ursprüngliche Standardpfad bleibt für `blink.0` erhalten.

---

## Globale Adaptervariablen

| Datenpunkt                | Typ             | Beschreibung                                                       |
| ------------------------- | --------------- | ------------------------------------------------------------------ |
| `blink.0.info.connection` | boolescher Wert | `true`, wenn der Adapter eine gültige Sitzung zur Blink-Cloud hat. |
| `blink.0.info.account_id` | Zeichenkette    | Blink-Konto-ID.                                                    |

---

## Kamera-Datenpunkte

Jede Kamera erhält einen eigenen Kanal `blink.0.cameras.<CamID>` mit den folgenden Unterstrukturen.

### `info` – Stammdaten

| Datenpunkt                      | Typ          | Beschreibung                                                        |
| ------------------------------- | ------------ | ------------------------------------------------------------------- |
| `info.name`                     | Zeichenkette | Anzeigename aus der Blink-App (z. B. "Driveway", "Patio").          |
| `info.network_id`               | Nummer       | Network-ID, zu der die Kamera gehört.                               |
| `info.serial`                   | Zeichenkette | Seriennummer der Kamera.                                            |
| `info.type`                     | Zeichenkette | Kameramodell / Blink-API-Typ (`camera`, `owl`, `mini`, `doorbell`). |
| `info.account_id`               | Zeichenkette | Zugehörige Blink-Konto-ID.                                          |
| `info.model`                    | Zeichenkette | Gemeldetes Kameramodell.                                            |
| `info.product_type`             | Zeichenkette | Gemeldeter Blink-Produkttyp.                                        |
| `info.live_view_classification` | Zeichenkette | Vom Adapter ermittelte LiveView-Klassifizierung.                    |

### `status` – Aktueller Sensorstatus

| Datenpunkt                     | Typ             | Beschreibung                                                                                                              |
| ------------------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `status.armed`                 | boolescher Wert | Kamera scharfgeschaltet (folgt dem Netzwerkmodus).                                                                        |
| `status.battery`               | Nummer          | Batteriespannung in Volt (Einheit `V`). `null` bei Modellen ohne Batterie.                                                |
| `status.battery_raw`           | Nummer          | Roher Sensorwert vor der Umrechnung.                                                                                      |
| `status.battery_text`          | Zeichenkette    | Lesbarer Hinweis, z. B. `not available` bei Modellen ohne Batterie.                                                       |
| `status.battery_volt`          | Nummer          | Batteriespannung in Volt (Einheit `V`).                                                                                   |
| `status.temperature`           | Nummer          | Temperatur am Kamerasensor in °C (Einheit `°C`).                                                                          |
| `status.temperature_f`         | Nummer          | Temperatur in °F (Einheit `°F`).                                                                                          |
| `status.temperature_text`      | Zeichenkette    | Temperatur als formatierter Text, z. B. `not available` bei Modellen ohne Sensor.                                         |
| `status.wifi_strength`         | Nummer          | Wi-Fi-Signalstärke in dBm (Einheit `dBm`).                                                                                |
| `status.motion_detect_enabled` | boolescher Wert | Bewegungserkennung der Kamera aktiviert/deaktiviert (nur lesbare Anzeige; zum Ändern `commands.motion_detect` verwenden). |
| `status.last_update`           | Zeichenkette    | Zeitstempel der letzten Statusaktualisierung (ISO-Format).                                                                |

#### Smarte Erkennung (nur mit aktivem Blink-Abonnement)

Ermittelt aus dem **neuesten Cloud-Clip** der Kamera:

| Datenpunkt                   | Typ             | Beschreibung                                                            |
| ---------------------------- | --------------- | ----------------------------------------------------------------------- |
| `status.smart_detection`     | boolescher Wert | Mindestens ein Treffer der smarten Erkennung im letzten Clip vorhanden. |
| `status.smart_detection_raw` | Zeichenkette    | Roher Nutzdatensatz der smarten Erkennung (JSON, gekürzt).              |
| `status.detection_type`      | Zeichenkette    | Kommagetrennte Liste der erkannten Typen.                               |
| `status.motion_source`       | Zeichenkette    | Auslöser für den Clip: `pir`, `cv_motion` usw.                          |
| `status.person_detected`     | boolescher Wert | Person erkannt.                                                         |
| `status.vehicle_detected`    | boolescher Wert | Fahrzeug erkannt.                                                       |
| `status.animal_detected`     | boolescher Wert | Tier erkannt.                                                           |
| `status.package_detected`    | boolescher Wert | Paket erkannt.                                                          |

### `battery` – Erweiterter Batteriestatus

Dient dazu, wiederholte Benachrichtigungen zu vermeiden.

| Datenpunkt            | Typ             | Beschreibung                                                                                           |
| --------------------- | --------------- | ------------------------------------------------------------------------------------------------------ |
| `battery.low`         | boolescher Wert | Batterie ist kritisch niedrig.                                                                         |
| `battery.warningSent` | boolescher Wert | Für die aktuelle Phase niedriger Batteriestand wurde bereits eine Warnung ausgegeben (Deduplizierung). |
| `battery.lastMessage` | Zeichenkette    | Text der zuletzt gesendeten Warnung bei niedrigem Batteriestand (z. B. über Pushover/Telegram).        |
| `battery.lastWarning` | Zeichenkette    | Zeitstempel der letzten Warnung bei niedrigem Batteriestand (ISO).                                     |

### `live` – Snapshot und Live-Stream

| Datenpunkt           | Typ             | Beschreibung                                                                                         |
| -------------------- | --------------- | ---------------------------------------------------------------------------------------------------- |
| `live.file`          | Zeichenkette    | Absoluter Pfad des neuesten Snapshots auf dem Datenträger.                                           |
| `live.image_base64`  | Zeichenkette    | Snapshot als Base64-Zeichenkette (zur direkten Einbettung in VIS ohne Dateizugriff).                 |
| `live.image_url`     | Zeichenkette    | Mit Cache-Busting versehene URL des Live-JPEG, das im ioBroker-Storage für VIS abgelegt ist.         |
| `live.mime_type`     | Zeichenkette    | MIME-Typ des Snapshots (z. B. `image/jpeg`).                                                         |
| `live.timestamp`     | Zeichenkette    | Bestätigter Aufnahmezeitpunkt des aktuellen Blink-Vorschaubilds, sofern verfügbar; andernfalls leer. |
| `live.stream_active` | boolescher Wert | MJPEG-Snapshot-Stream wird abgefragt.                                                                |
| `live.stream_url`    | Zeichenkette    | URL des MJPEG-Snapshot-Streams.                                                                      |
| `live.mode`          | Zeichenkette    | Aktueller Modus der LiveView-Sitzung.                                                                |
| `live.active`        | boolescher Wert | `true`, solange eine native LiveView-Sitzung (`commands.start_live`) läuft.                          |
| `live.url`           | Zeichenkette    | Aktuelle Wiedergabe-URL; natives HLS kann eine relative WebExtension-URL verwenden.                  |
| `live.expires_at`    | Zeichenkette    | Ablaufzeitpunkt der aktuellen nativen LiveView-Sitzung (ISO).                                        |
| `live.last_error`    | Zeichenkette    | Letzter Fehler der nativen LiveView-Sitzung, sofern vorhanden.                                       |
| `live.session_id`    | Zeichenkette    | ID der aktuellen nativen LiveView-Sitzung.                                                           |
| `live.backend`       | Zeichenkette    | Backend, über das die native LiveView-Sitzung bereitgestellt wird.                                   |
| `live.unsupported`   | boolescher Wert | LiveView für diese Kamera als nicht unterstützt eingestuft.                                          |

### `video` – Aktuelles Video

Das neueste verfügbare Video der Kamera. Cloud- und unterstützte lokale Speicheraufnahmen werden je nach Verfügbarkeit verarbeitet.

| Datenpunkt                 | Typ             | Beschreibung                                                                                 |
| -------------------------- | --------------- | -------------------------------------------------------------------------------------------- |
| `video.file`               | Zeichenkette    | Absoluter Pfad der MP4-Datei (`<CamID>_latest.mp4`).                                         |
| `video.timestamp`          | Zeichenkette    | Zeitstempel des Videoinhalts (ISO).                                                          |
| `video.id`                 | Zeichenkette    | Eindeutige Clip-ID aus der Blink-API.                                                        |
| `video.size`               | Nummer          | Dateigröße in Bytes.                                                                         |
| `video.ready`              | boolescher Wert | Die Datei wurde erfolgreich heruntergeladen und ist abspielbar.                              |
| `video.lastError`          | Zeichenkette    | Letzter Download-Fehler. `""` = ok, andernfalls eine Meldung wie `no video available`.       |
| `video.snapshot_url`       | Zeichenkette    | VIS-URL eines JPEG-Bildes, das aus der heruntergeladenen Bewegungsaufnahme extrahiert wurde. |
| `video.snapshot_timestamp` | Zeichenkette    | Zeitpunkt, zu dem das Bewegungs-JPEG erzeugt wurde (ISO).                                    |

### `video.history.0` … `video.history.9` – Ring-Galerie

Jede Kamera hat **10 Slots** mit den 10 neuesten Clips. **Slot 0 = neuester Clip**, Slot 9 = ältester. Bei jedem neuen Clip rotieren die Slots automatisch (der älteste fällt heraus).

| Datenpunkt                    | Typ          | Beschreibung                                                                                                                         |
| ----------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `video.history.<N>.file`      | Zeichenkette | Absoluter Pfad der MP4-Datei (`<CamID>_history_<N>.mp4`). Der Dateiname ist pro Slot konstant, daher bleiben die URLs in VIS stabil. |
| `video.history.<N>.id`        | Zeichenkette | Eindeutige Clip-ID aus der Blink-API.                                                                                                |
| `video.history.<N>.timestamp` | Zeichenkette | Zeitstempel des Clip-Inhalts (ISO).                                                                                                  |
| `video.history.<N>.source`    | Zeichenkette | Quelle des Clips: `cloud` oder `local_storage`. Leer, wenn der Slot nicht belegt ist.                                                |

### `commands` – Trigger-Datenpunkte

Wird auf `true` gesetzt → die Aktion wird ausgeführt, der Adapter setzt sich automatisch auf `false` zurück. (`commands.motion_detect` ist die einzige Ausnahme - es handelt sich um einen dauerhaften Ein-/Aus-Schalter, nicht um einen selbstzurücksetzenden Trigger.)

| Datenpunkt               | Typ             | Aktion                                                                                                                      |
| ------------------------ | --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `commands.snapshot`      | boolescher Wert | Fordert einen neuen Schnappschuss an (gespeichert als Base64-Zustand).                                                      |
| `commands.snapshot_file` | Zeichenkette    | Nur lesbar: absoluter Pfad der zuletzt gespeicherten Schnappschussdatei, wird nach jedem Schnappschuss automatisch gesetzt. |
| `commands.fetch_video`   | boolescher Wert | Lädt die neueste verfügbare Cloud- oder lokale Speicheraufnahme herunter.                                                   |
| `commands.live_request`  | boolescher Wert | Startet die temporäre MJPEG-Schnappschuss-Stream-Abfrage.                                                                   |
| `commands.start_live`    | boolescher Wert | Startet das native LiveView mit einem verfügbaren Backend. Streaming-Abhängigkeiten können erforderlich sein.               |
| `commands.stop_live`     | boolescher Wert | Beendet die native LiveView-Sitzung, die über `commands.start_live` gestartet wurde.                                        |
| `commands.motion_detect` | boolescher Wert | Schaltet die Bewegungserkennung der Kamera um (dauerhafter Schalter, kein selbstzurücksetzender Trigger).                   |
| `commands.clear_session` | boolescher Wert | Löscht die Authentifizierungssitzung (bei Anmeldeproblemen).                                                                |

#### Bewegungserkennung bei Dunlin-Kameras (v0.2.5)

Bei unterstützten Dunlin-Kameras wie der Blink Pan 2K schreiben Sie `true` oder
`false` mit `ack=false` in `blink.0.cameras.<CamID>.commands.motion_detect`.
Der Adapter bestätigt den Befehl erst, nachdem die gewünschte Einstellung anhand aktueller Daten der aktuellen Blink-API überprüft wurde. Der schreibgeschützte Datenpunkt `status.motion_detect_enabled` zeigt die bestätigte Einstellung an.
Änderungen, die in der Blink-App vorgenommen werden, werden während der regulären Abfrage synchronisiert.
Ist der aktuelle Status vorübergehend nicht verfügbar, bleibt der zuletzt bestätigte Zustand erhalten; ein veralteter Legacy-Status wird nicht als Ersatz verwendet.
Dieser Schalter steuert die Bewegungserkennung der Kamera, nicht den Scharfschaltstatus des gesamten Blink-Systems.

---

## Sync-Modul / Netzwerk

Jedes Sync-Modul erhält einen eigenen Kanal `blink.0.sync.<NetID>`. **Hinweis:** Der Zustandspfad verwendet die `network_id`, nicht die tatsächliche Geräte-ID des Sync-Moduls.

### `info` – Stammdaten

| Datenpunkt    | Typ          | Beschreibung                  |
| ------------- | ------------ | ----------------------------- |
| `info.name`   | Zeichenkette | Netzwerkname (z. B. "Home").  |
| `info.serial` | Zeichenkette | Seriennummer des Sync-Moduls. |

### `status` – Zustand

| Datenpunkt           | Typ             | Beschreibung                                                                    |
| -------------------- | --------------- | ------------------------------------------------------------------------------- |
| `status.armed`       | boolescher Wert | Netzwerk scharf geschaltet (aktiviert die Bewegungserkennung an allen Kameras). |
| `status.last_update` | Zeichenkette    | Zeitstempel der letzten Aktualisierung (ISO).                                   |

### `commands` – Trigger

| Datenpunkt       | Typ             | Aktion                                                                                                           |
| ---------------- | --------------- | ---------------------------------------------------------------------------------------------------------------- |
| `commands.armed` | boolescher Wert | Schaltet das gesamte Netzwerk scharf (`true`) oder unscharf (`false`). Betrifft alle Kameras in diesem Netzwerk. |

---

## Dateistruktur im Schnappschuss-Verzeichnis

Typischer Linux-Standard für `blink.0`: `/opt/iobroker/iobroker-data/blink/`.

Zusätzliche Instanzen verwenden eigene instanzspezifische Verzeichnisse.

| Datei                     | Beschreibung                                                             |
| ------------------------- | ------------------------------------------------------------------------ |
| `<CamID>_latest.mp4`      | Neuestes Video der Kamera (siehe `video.file`).                          |
| `<CamID>_history_<N>.mp4` | Verlaufs-Slot `N` der Kamera (`video.history.<N>.file`).                 |
| `<CamID>_snapshot.jpg`    | Letzter Schnappschuss, sofern über `commands.snapshot_file` gespeichert. |

Dateinamen sind **pro Slot konstant**, der Inhalt ändert sich bei der Rotation. Für die Einbettung im Web sollte ein Cache-Buster im Query-String (`?t={timestamp}`) verwendet werden, damit der Browser die neue Datei tatsächlich neu lädt.

---

### Optionales Video-Archiv

Der Adapter kann heruntergeladene MP4-Clips in ein separates Archivverzeichnis kopieren, zum Beispiel einen eingebundenen NAS-Pfad. Das Archiv ist optional und standardmäßig deaktiviert.

Die Archiveinstellungen werden in der Admin-Oberfläche des Adapters konfiguriert:

- `Enable video archive`: aktiviert das Kopieren heruntergeladener MP4-Clips in das Archivverzeichnis.
- `Archive directory`: absoluter Pfad für die archivierten MP4-Dateien, zum Beispiel `/opt/iobroker/iobroker-data/blink-archive`.
- `Create camera subfolders`: erstellt pro Kamera einen eigenen Archiv-Unterordner.
- `Maximum archive clips per camera in grid`: beibehaltene Archiv-Konfigurationseinstellung. Die Kalendernavigation ist paginiert.

Ist das Archiv aktiviert, übernimmt der Adapter zusätzlich vorhandene lokale MP4-Dateien aus dem aktuellen Videozustand und dem Videoverlauf nachträglich in das Archiv. Die Kamera-Übersicht zeigt archivierte Clips unter der Navigationsschaltfläche `Archive`, sortiert nach Clip-Zeitstempel und ohne Duplikate anhand der Clip-ID.

### Archiv-Kalender (v0.0.44)

Die optionale Blink-Weboberfläche bietet einen Kalender zum Durchsuchen archivierter Aufnahmen. Öffnen Sie die Ansicht **Archiv** einer Kamera, um auf deren Aufnahmen zuzugreifen.

- Blättern Sie zwischen den Monaten, um Aufnahmen zu finden.
- Tage mit archivierten Videos sind hervorgehoben.
- Wählen Sie einen Tag aus, um dessen Aufnahmen anzuzeigen.
- Durchsuchen Sie die Aufnahmen mit den Video-Navigationselementen.
- Wechseln Sie zwischen den Seiten, wenn ein Tag viele Aufnahmen enthält.
- Kehren Sie zum Kalender oder zur aktuellen Kameraansicht zurück.

Der native Archiv-Kalender ermöglicht das seitenweise Durchsuchen des verfügbaren Archivs.

![Archiv-Kalender-Dialog (zugeschnitten; Kameraname unkenntlich gemacht).](../../../en/adapterref/iobroker.blink/docs/screenshots/10-archive-calendar.png)

_Archiv-Kalender-Dialog (zugeschnitten; Kameraname unkenntlich gemacht)._

Archivierte MP4-Dateien erhalten für neu gespeicherte Aufnahmen kürzere Namen. Ein Beispiel ist:

`2026-11-28_20-36-35+0100_2091871_e0dca3cb_7713308626263669000.mp4`

Der Dateiname enthält den lokalen Aufnahmezeitstempel mit UTC-Offset, die Kamera-ID, einen gekürzten SHA-256-Hash und die Video-ID.

Der Adapter verwendet intern den vollständigen Inhalts-Hash für Duplikatprüfungen. Bestehende lange Archiv-Dateinamen bleiben weiterhin unterstützt und müssen nicht umbenannt werden.

Schreibvorgänge im Archiv verwenden exklusive Dateierstellung und Reservierungsmarker, um das Überschreiben vorhandener Videos oder das Bereitstellen unvollständiger Kopien zu verhindern. Schlägt ein Schreibvorgang fehl, können eine unvollständige Datei und ihr Reservierungsmarker zur Diagnose erhalten bleiben. Solche Dateien dürfen nicht ungeprüft gelöscht werden.

Das Archivverzeichnis kann sich auf eingebundenem Netzwerkspeicher befinden, sofern der ioBroker-Prozess die notwendigen Berechtigungen besitzt.

### Veraltete Grid-Aktualisierungen (bis v0.0.45)

Die automatische Installation und Aktualisierung des früheren JavaScript-basierten Video-Grids waren Funktionen älterer Adapterversionen.

Version 0.1.0 verwendet stattdessen die native WebExtension.
Siehe die Upgrade-Anleitung unten.

Die folgenden Archivstatus-Datenpunkte werden unter `blink.0.archive` angelegt:

| Zustand               | Typ             | Beschreibung                                                         |
| --------------------- | --------------- | -------------------------------------------------------------------- |
| `archive.enabled`     | boolescher Wert | Zeigt an, ob das Archiv in der Adapterkonfiguration aktiviert ist.   |
| `archive.available`   | boolescher Wert | Zeigt an, ob das Archivverzeichnis aktuell beschreibbar ist.         |
| `archive.directory`   | Zeichenkette    | Zeigt das konfigurierte Archivverzeichnis an.                        |
| `archive.lastFile`    | Zeichenkette    | Quell-MP4-Datei, die zuletzt für die Archivierung verarbeitet wurde. |
| `archive.lastTarget`  | Zeichenkette    | Zielpfad im Archiv der zuletzt erfolgreich kopierten MP4-Datei.      |
| `archive.lastSuccess` | Zeichenkette    | Zeitstempel der letzten erfolgreichen Archivkopie.                   |
| `archive.lastError`   | Zeichenkette    | Letzte Archivfehlermeldung, falls vorhanden.                         |

## Die Archivstatus-Datenpunkte sind nur lesbare Statusanzeigen. Ändern Sie die Archiveinstellungen in der Adapterkonfiguration, anstatt in diese Datenpunkte zu schreiben.

## Tipps für die VIS-Integration

Für eine **Live-Vorschau** in VIS:

```
{cameras.1754227.video.file}      → absolute path
{cameras.1754227.video.timestamp} → use for cache-busting
{cameras.1754227.video.ready}     → if false, show a "no video" hint
{cameras.1754227.video.lastError} → if non-empty, show as error status
```

Für die **Verlaufsgalerie** die Abfrage-Slots 0–9 einzeln abfragen:

```
{cameras.1754227.video.history.0.file}
{cameras.1754227.video.history.0.timestamp}
{cameras.1754227.video.history.0.source}
... through slot 9
```

`source = "cloud"` bedeutet, dass der Clip direkt aus der Blink-Cloud stammt (schnell, kein Upload vom Stick).
`source = "local_storage"` bedeutet, dass der Clip vom USB-Stick des Sync Module 2 über die Cloud hochgeladen wurde.

### Snapshots in VIS und Telegram (v0.0.40)

Live-Snapshots werden als JPEG-Dateien im ioBroker-Speicher abgelegt.
Verwenden Sie `blink.0.cameras.<CamID>.live.image_url` in einem VIS-Bild-Widget.
Die URL enthält einen Parameter zur Umgehung des Caches.

Ein Snapshot wird erst dann als neu akzeptiert, wenn sich sowohl die Thumbnail-URL als auch der JPEG-Inhalt geändert haben. `live.timestamp` enthält die bestätigte Aufnahmezeit, sofern verfügbar, andernfalls bleibt es leer.

Für heruntergeladene Bewegungsaufnahmen extrahiert der Adapter ein JPEG-Bild mit `ffmpeg` und veröffentlicht es über `blink.0.cameras.<CamID>.video.snapshot_url`.

`video.snapshot_timestamp` gibt an, wann das JPEG erzeugt wurde, nicht unbedingt, wann das Originalvideo aufgenommen wurde.

Bewegungsbenachrichtigungen können optional das JPEG als Telegram-Foto enthalten. Diese Option wird in den Adaptereinstellungen konfiguriert. Schlägt die Bildextraktion fehl, bleiben die Benachrichtigungen unabhängig vom Foto erhalten.

### Abfrage des lokalen Speichers (v0.0.40)

Bei USB-Sticks des Sync Module 2 und microSD-Karten des Sync Module XR werden die Manifestdaten innerhalb desselben Abfragezyklus für alle Kameras wiederverwendet.

HTTP-409-Antworten, die anzeigen, dass ein Manifestbefehl noch ausgeführt wird, werden in Intervallen von fünf Sekunden abgefragt, mit einem Timeout von 60 Sekunden. HTTP-409-Antworten "System is busy" werden separat über eine Abkühlzeit behandelt.

Der Cloud-Videozugriff bleibt als Ausweichlösung verfügbar.

Wiederholte "busy"-Meldungen bei Live-Snapshots werden pro Kamera auf eine INFO-Meldung innerhalb von zehn Minuten begrenzt. Weitere Meldungen werden auf DEBUG-Ebene protokolliert, bis ein erfolgreicher Snapshot die Begrenzung zurücksetzt.

## Anmerkungen

- Batteriewarnungen werden über die `battery.*`-Datenpunkte behandelt.
- Kameras ohne eingebaute Batterien sind von Batteriewarnungen ausgenommen.
- MJPEG-Snapshot-Streams und die native LiveView sind getrennte Mechanismen.
- Natives HLS setzt eine korrekt konfigurierte WebExtension voraus.
- Smart Detection hängt von der Kamera und dem Blink-Cloud-Dienst ab.
- Streaming und Videoverarbeitung hängen von lokalen Systemkomponenten ab.
- Der Ressourcenbedarf hängt von der Anzahl der Kameras und der gleichzeitigen Streams ab.

## Linux-Abhängigkeiten für Streaming

Die Linux-Systempakete sind in `io-package.json` deklariert, damit ioBroker die Abhängigkeiten installieren kann.

Falls benötigte Komponenten weiterhin fehlen, installieren Sie diese manuell auf Debian oder Ubuntu:

```bash
sudo apt update
sudo apt install ffmpeg \
  python3 \
  python3-gi \
  gir1.2-gstreamer-1.0 \
  gir1.2-gst-plugins-base-1.0 \
  gir1.2-gst-plugins-bad-1.0 \
  gstreamer1.0-tools \
  gstreamer1.0-plugins-base \
  gstreamer1.0-plugins-good \
  gstreamer1.0-plugins-bad \
  gstreamer1.0-nice
```

Die automatische Installation der Systempakete hängt von der Umgebung und deren Berechtigungen ab.

Fehlende Streaming-Komponenten können LiveView oder die Videoverarbeitung einschränken. Grundlegende Kamerafunktionen sind so ausgelegt, dass sie unabhängig von optionalen Streaming-Funktionen arbeiten.

Bei Docker-Installationen müssen die Pakete innerhalb der Umgebung verfügbar sein, in der der Adapter läuft.

## Systemdiagnose

Öffnen Sie die Instanzeinstellungen von Blink und wählen Sie **Systemdiagnose**. Die Adapterinstanz muss laufen.

Die Diagnose umfasst:

- Node.js und WebSocket-Unterstützung.
- Python und PyGObject.
- GStreamer und die benötigten Streaming-Elemente.
- WebRTC, ICE / Nice und HLS-Sink.
- FFmpeg und FFprobe.
- Berechtigungen des HLS-Verzeichnisses.
- Bereitschaft der Dunlin LiveView.
- Fehlende Komponenten und benötigte Linux-Pakete.

Wählen Sie **Erneut prüfen**, um die Diagnose zu aktualisieren.

![Beispiel einer Systemdiagnose aus einem Pre-Release-Build. Die Versionen der Abhängigkeiten können von der finalen Version abweichen.](../../../en/adapterref/iobroker.blink/docs/screenshots/07-system-diagnostics.png)

_Beispiel einer Systemdiagnose aus einem Pre-Release-Build. Die Versionen der Abhängigkeiten können von der finalen Version abweichen._

## Integriertes Blink-Kamera-Dashboard

Version 0.1.0 stellt eine native Weboberfläche über ioBroker web bereit.

Das Dashboard umfasst Kamera-Vorschauen, verfügbare LiveView-Streams, den Videoverlauf, Archivaufnahmen und LiveView-Steuerelemente.

### Konfiguration

1. Installieren und konfigurieren Sie den ioBroker-Web-Adapter.
2. Öffnen Sie die Instanzeinstellungen von Blink.
3. Wählen Sie **Webzugriff**.
4. Wählen Sie eine Web-Instanz, die auf demselben Host läuft.
5. Konfigurieren Sie den Sicherheitsmodus.
6. Einstellungen speichern.

Verwenden Sie den Instanz-Link in der ioBroker-Admin oder öffnen Sie das Dashboard über die gewählte Web-Instanz.

Beispiel für eine korrekt konfigurierte Trusted-LAN-Verbindung:

`http://192.168.1.10:8082/blink.0/`

Weitere Instanzen verwenden `/blink.1/`, `/blink.2/` usw.

Eine leere Auswahl der Web-Instanz deaktiviert die WebExtension. Platzhalter-Zuweisungen werden nicht unterstützt.

### Geschützter Modus (empfohlen)

Der Standardmodus setzt voraus:

- HTTPS ist in der gewählten Web-Instanz aktiviert.
- Authentifizierung ist aktiviert.
- Eine authentifizierte Administratorsitzung.

![Geschützter Modus (deutsche Oberfläche). Die folgende Warnung bezieht sich auf den alternativen Trusted-LAN-Modus.](../../../en/adapterref/iobroker.blink/docs/screenshots/05-protected-mode.png)

_Geschützter Modus (deutsche Oberfläche). Die folgende Warnung bezieht sich auf den alternativen Trusted-LAN-Modus._

### Trusted-LAN-Modus

Trusted LAN erlaubt den Zugriff aus einem konfigurierten privaten IPv4-Netzwerk ohne Authentifizierung.

| Einstellung             | Beispiel          |
| ----------------------- | ----------------- |
| Web-Instanz             | web.0             |
| Sicherheitsmodus        | Trusted LAN       |
| LAN-Webadresse          | 192.168.1.10:8082 |
| Erlaubtes IPv4-Netzwerk | 192.168.1.0/24    |

Die gewählte Web-Instanz muss HTTP ohne Authentifizierung verwenden. Adresse und Port müssen mit dieser Instanz übereinstimmen.

**Warnung:** HTTP ist unverschlüsselt. Geräte im erlaubten Netzwerk können Aufnahmen, Live-Streams und Steuerelemente ohne Anmeldung abrufen.

Setzen Sie den Trusted-LAN-Zugriff niemals dem öffentlichen Internet aus.

![Trusted-LAN-Konfiguration (tatsächliche Netzwerkeinstellungen geschwärzt; siehe das Beispiel oben).](../../../en/adapterref/iobroker.blink/docs/screenshots/06-trusted-lan-mode.png)

_Vertrauenswürdiges LAN-Netzwerk (tatsächliche Netzwerkeinstellungen geschwärzt; siehe das Beispiel oben)._

### Einbettung in lokale Visualisierungen (v0.1.1)

Das integrierte Blink-Dashboard kann mithilfe eines iframes in lokale Visualisierungen eingebettet werden, einschließlich VIS1, VIS2 und AURA, sofern dort die iframe-Einbettung unterstützt wird.

Die plattformübergreifende Einbettung (Cross-Origin) ist ausschließlich als optionale Erweiterung des vertrauenswürdigen LAN-Modus verfügbar und standardmäßig deaktiviert.

So aktivieren Sie sie:

1. Konfigurieren und überprüfen Sie den vertrauenswürdigen LAN-Modus.
2. Aktivieren Sie **Einbettung in lokale Visualisierungen (iframe) erlauben**.
3. Geben Sie den exakten HTTP-Origin der vertrauenswürdigen Visualisierung ein.
4. Speichern Sie die Adapterkonfiguration.

Beispielkonfiguration:

| Einstellung                         | Beispiel                            |
| ----------------------------------- | ----------------------------------- |
| Blink-Dashboard                     | <http://192.168.1.10:8082/blink.0/> |
| Erlaubtes IPv4-Netzwerk             | 192.168.1.0/24                      |
| iframe-Einbettung erlauben          | Ermöglicht                          |
| Erlaubter Origin der Visualisierung | <http://192.168.1.20:8080>          |

Beispiel für die HTML-Einbindung:

```html
<iframe
    src="http://192.168.1.10:8082/blink.0/"
    style="width: 100%; height: 800px; border: 0;"
    title="Blink camera dashboard">
</iframe>
```

Der erlaubte Origin der Visualisierung muss HTTP verwenden und eine private IPv4-Adresse innerhalb des konfigurierten vertrauenswürdigen LAN-Netzwerks sein. Geben Sie nur den Origin an, nicht den vollständigen Pfad der Visualisierungsseite.

Platzhalter, öffentliche IP-Adressen und Hostnamen werden nicht unterstützt. Eine HTTPS-Visualisierung, die ein HTTP-Dashboard einbettet, kann durch die Mixed-Content-Beschränkungen des Browsers blockiert werden.

Es sollten nur vertrauenswürdige Visualisierungen zugelassen werden, da das eingebettete Dashboard auch Kamerasteuerungen bereitstellt.

Alle übergeordneten Frames müssen die Einbettungsrichtlinie des Dashboards erfüllen. Visualisierungen sollten den Referrer für plattformübergreifende Navigationen nicht unterdrücken, wenn Browser Fetch-Metadata-Header senden.

Die bestehenden LAN-Beschränkungen, die Instanzisolierung, die CORS-Beschränkungen und die Autorisierungsprüfungen für Kamera-APIs bleiben in Kraft. Der geschützte Modus behält seine ursprünglichen Einbettungsbeschränkungen bei.

Der oben gezeigte Screenshot des vertrauenswürdigen LAN-Modus zeigt die Konfiguration, bevor die optionalen iframe-Einstellungen mit Version 0.1.1 eingeführt wurden.

## Native Blink-Web-Komponenten

Version 0.2.0 enthält zwei native ioBroker-Web-Komponenten direkt im Blink-Adapter. Sie wurden mit AURA 1.26.0 (Web-Adapter 9.7.0 und Admin 8.3.15) getestet. Andere Visualisierungen müssen die Host-Schnittstelle für ioBroker-Web-Komponenten unterstützen, einschließlich der Methoden für den Zugriff auf Datenpunkte und Dateien; die Kompatibilität mit anderen Hosts wurde nicht einzeln überprüft. Ein iframe oder ein separater Blink-Widget-Adapter ist nicht erforderlich. Das bestehende Blink-Dashboard bleibt verfügbar.

### Verfügbare Widgets

| AURA-Widget                           | Komponenten-Tag    | Konfiguration                                                                                |
| ------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| Blink-Kamera / Blink Einzelkamera     | `iob-blink-camera` | Wählen Sie ein Kameragerät aus, z. B. `blink.0.cameras.<cameraId>`                           |
| Blink-Kamera-Grid / Blink Kamera-Grid | `iob-blink-grid`   | Wählen Sie eine Blink-Instanz aus, z. B. `blink.0`; maximale Spaltenanzahl 1-6 (Standard: 3) |

Beide Widgets können ein gespeichertes Kamerabild, den Kameranamen, die Batteriespannung (sofern verfügbar) und optional einen Zeitstempel des Bildes anzeigen. Das Grid passt sich der verfügbaren Breite an. Verwenden Sie das Symbol oben rechts in einer Vorschau für die Vollbildansicht, sofern der Browser dies unterstützt.

Die Widgets abonnieren vorhandene ioBroker-Datenpunkte, wählen das neueste gültige gespeicherte Live-Thumbnail oder Bewegungsbild aus und können ein gespeichertes Base64-JPEG als Ersatz verwenden. Beim Öffnen fordern sie nicht automatisch neue Schnappschüsse an, laden keine neuen Clips herunter und starten keinen Kamerastream. Eine leere Vorschau bedeutet, dass kein verwendbares gespeichertes Bild verfügbar ist oder das Lesen fehlgeschlagen ist.

### Einrichtung von AURA

1. Installieren Sie Blink in Version 0.2.0 oder aktualisieren Sie es und wählen Sie eine vorhandene Blink-Instanz aus.
2. Öffnen Sie den AURA-Visualisierungseditor und fügen Sie ein Web-Komponenten-Widget hinzu. Wählen Sie **Blink-Kamera** oder **Blink-Kamera-Grid** aus den verfügbaren Komponenten.
3. Wählen Sie für die Einzelkamera das Kameragerät aus. Für das Grid wählen Sie die Blink-Instanz und die gewünschte maximale Spaltenanzahl.
4. Optional können Sie **Zeitstempel des Bildes anzeigen** aktivieren. Vorschauen verwenden die bestehenden Datenpunkt- und Dateiberechtigungen der ioBroker-Visualisierung.
5. Konfigurieren Sie für **Videos**, **Archiv** und **LiveView** den unten beschriebenen Medienzugriff und tragen Sie in jedem Widget die **Blink-Web-Adapter-Adresse für Videos** ein. Speichern Sie die Visualisierung und kehren Sie in den Anzeigemodus zurück.

Wenn die Komponenten nach einem Adapter-Update nicht erscheinen, laden Sie die Visualisierung neu (teilweise ist ein vollständiger Browser-Neustart erforderlich). Die Erkennung und das Laden der Widgets übernimmt der Visualisierungs-Host.

### Lokaler Medien- und LiveView-Zugriff in AURA

Das folgende Beispiel verwendet HTTP auf einem vertrauenswürdigen lokalen Host, mit getrennten Ports für den ausgewählten Web-Adapter von Blink und für AURA:

| Einstellung                     | Beispiel                            |
| ------------------------------- | ----------------------------------- |
| AURA-Visualisierungs-Origin     | `http://192.168.1.10:8095`          |
| Blink-Web-Adapter-Origin        | `http://192.168.1.10:8082`          |
| Vorhandenes Blink-Dashboard     | `http://192.168.1.10:8082/blink.0/` |
| Vertrauenswürdiges LAN-Netzwerk | `192.168.1.0/24`                    |

Verwenden Sie Ihre tatsächlichen Adressen und Ports. Wenn die Visualisierung auf einem anderen Host läuft, geben Sie dessen eigenen exakten HTTP-Origin ein. Der Origin besteht aus Schema, Adresse und Port, wie sie der Browser anzeigt; er ist nicht die vollständige Seiten-URL, keine `/#/view/...`-Route und kein Dashboard-Pfad.

1. Konfigurieren und überprüfen Sie in den Blink-Instanzeinstellungen unter **Web-Zugriff** die ausgewählte Web-Instanz und den Modus **Vertrauenswürdiges LAN** wie oben beschrieben.
2. Aktivieren Sie **Native Widgets: Zugriff auf gespeicherte Videos erlauben** (_Native Widgets: Zugriff auf gespeicherte Videos erlauben_).
3. Geben Sie den exakten **Zulässige Widget-Visualisierungsadresse** (_Zulässige Widget-Visualisierungsadresse_) ein: in diesem Beispiel `http://192.168.1.10:8095`.
4. Nur wenn LiveView benötigt wird, aktivieren Sie zusätzlich **Native Widgets: LiveView erlauben** (_Native Widgets: LiveView erlauben_).
5. Speichern Sie die Adaptereinstellungen. Setzen Sie in jedem AURA-Widget **Blink-Web-Adapter-Adresse für Videos** (_Blink Web-Adapter-Adresse für Videos_) auf `http://192.168.1.10:8082`. Hängen Sie `/blink.0/` nicht an; das Widget erstellt seinen Pfad selbst anhand der ausgewählten Kamera oder Instanz.
6. Laden Sie die Visualisierung neu und testen Sie die Medienschaltflächen im Anzeigemodus.

Der native Medienzugriff erfordert nicht die separate iframe-Einstellung. Die beiden Medienberechtigungen des Widgets sind standardmäßig deaktiviert und ändern den bestehenden geschützten Modus nicht. Der Cross-Origin-Medienzugriff ist auf den konfigurierten HTTP-Origin innerhalb des konfigurierten privaten IPv4-LANs beschränkt. Hostnamen, öffentliche IP-Adressen, Wildcard-Origins und beliebige Medienpfade werden für dieses Trusted-LAN-Setup nicht unterstützt. Eine HTTPS-Seite kann eine HTTP-Medienquelle aufgrund der Mixed-Content-Beschränkungen des Browsers blockieren.

**Sicherheit:** Aktivieren Sie diese Optionen nur in einem wirklich vertrauenswürdigen lokalen Netzwerk. Trusted LAN verwendet unverschlüsseltes HTTP ohne Authentifizierung; jedes Gerät, das durch die Netzwerkrichtlinie zugelassen ist, kann auf das freigegebene Blink-Dashboard und die Kamerafunktionen zugreifen. Der erlaubte Origin des Widgets beschränkt Cross-Origin-Medienanfragen im Browser, ersetzt aber keine Netzwerkisolation oder Authentifizierung. Leiten Sie diese Ports niemals ins Internet weiter und stellen Sie sie nicht über einen öffentlichen Reverse-Proxy bereit. Der optionale Widget-Zugriff ist auf der HTTP-API schreibgeschützt; er gewährt keine zusätzlichen Berechtigungen zur Kamerasteuerung. Start und Stopp werden über den bestehenden ioBroker-Socket und die Datenpunktberechtigungen der Visualisierung geschrieben.

### Verwendung des Blink-Kamera-Rasters in ioBroker.aura

Wenn Sie das Blink-Kamera-Raster als Web-Komponente in ioBroker.aura einbetten, aktivieren Sie die direkte Interaktion mit der Komponente.

1. Öffnen Sie das Aura-Dashboard im Bearbeitungsmodus.
2. Bearbeiten Sie das Blink-Kamera-Raster-Widget.
3. Setzen Sie **Click on the component** auf **Component** statt auf **Off**.
4. Speichern Sie die Widget-Konfiguration und verlassen Sie den Bearbeitungsmodus.
5. Laden Sie das Dashboard bei Bedarf neu.

In der deutschen Benutzeroberfläche wählen Sie unter **Klick auf die Komponente** die Option **Komponente** aus.

Ist die Interaktion deaktiviert, kann Aura das Scrollen und Mausklicks innerhalb des Kamera-Rasters verhindern, auch wenn die Kamerabilder korrekt angezeigt werden.

Diese Option wurde in Aura-Version 0.112.0 eingeführt.

### Einstellungen des Kamera-Rasters (v0.2.2)

Das Kamera-Raster unterstützt eine konfigurierbare maximale Höhe in Pixeln. Der Wert `0` behält das bisherige automatische Höhenverhalten bei. Bei großen Installationen können Sie eine Begrenzung wie `600` oder `800` Pixel festlegen, um vertikales Scrollen innerhalb der verfügbaren Rasterhöhe zu ermöglichen.

Kamerakarten werden automatisch nach ihren angezeigten Namen sortiert, einschließlich einer natürlichen numerischen Reihenfolge.

Das Raster zeigt bis zu 64 Kameras an. Gespeicherte Vorschaubilder können über den Socket-Dateitransport der Visualisierung oder unterstützte HTTP-Dateipfade mit gleichem Origin geladen werden.

### Verwendung der Widgets

- **LiveView:** Öffnen Sie den Live-Dialog und drücken Sie anschließend ausdrücklich auf **LiveView starten**, um eine unterstützte Kamera zu starten. Der Player verwendet das mitgelieferte HLS.js, wo unterstützt, und native HLS als Fallback. Er kann auch einen bereits aktiven Stream anzeigen. Geben Sie der Kamera Zeit, die Verbindung aufzubauen. Drücken Sie **LiveView stoppen**, um den Stream zu beenden; das Schließen des Dialogs beendet nur die Ansicht. Das bestehende Sitzungs-Timeout des Adapters gilt weiterhin. Keine Kamera startet automatisch, und kein Startbefehl wird automatisch wiederholt.
- **Videos:** Durchsuchen und Abspielen der vorhandenen Videoverlauf-Aufnahmen der ausgewählten Kamera (bis zu zehn Plätze). Dabei wird kein weiterer Clip aus der Blink Cloud abgerufen.
- **Archiv:** Durchsuchen Sie aufgezeichnete Tage im Kalender, wählen Sie einen Tag aus und spielen Sie archivierte MP4-Clips ab. Große Tage sind paginiert. Aktivieren Sie zuerst das optionale Videoarchiv des Adapters und stellen Sie sicher, dass dessen Verzeichnis für ioBroker lesbar ist.
- **Vollbild:** Vergrößern Sie das aktuell sichtbare gespeicherte Bild über das Overlay-Symbol. Das gespeicherte Vorschaubild bleibt von einem aktiven Live-Stream unterscheidbar.

LiveView hängt von der Kamerakompatibilität, der Streaming-Konfiguration des Adapters, den vorhandenen Linux-Streaming-Abhängigkeiten, soweit erforderlich, und der HLS-/Media-Source-Unterstützung des Browsers ab. Nicht für jede Kamera verfügbar. Siehe [LiveView und Kamerakompatibilität](#liveview-and-camera-compatibility). Die Live-Wiedergabe startet stummgeschaltet, um die Autoplay-Richtlinien der Browser zu berücksichtigen; verwenden Sie die eigenen Steuerelemente des Videos, um den Ton dort einzuschalten, wo verfügbar.

### Fehlerbehebung

- **Kein Bild:** Prüfen Sie, ob die Kamera ein gespeichertes Bild besitzt und die Visualisierung die Berechtigung hat, die entsprechenden Datenpunkte und Dateien zu lesen. Warten Sie auf das erste Bild und laden Sie nach einem Update des Adapters neu.
- **Medienzugriff nicht verfügbar:** Prüfen Sie den Web-Adapter-Origin des Widgets, den genauen erlaubten Origin der Visualisierung, die relevanten Blink-Medienberechtigungen und das Trusted-LAN-Netzwerk. Lassen Sie das optionale Archiv nur dann aktiviert, wenn es benötigt und konfiguriert ist.
- **LiveView nicht verfügbar:** Vergewissern Sie sich, dass LiveView für diese Kamera im Blink-Dashboard funktioniert, dass die zusätzliche LiveView-Berechtigung des Widgets aktiviert ist und dass der Visualisierungsbenutzer die Datenpunkte `commands.start_live` und `commands.stop_live` der Kamera schreiben kann.
- **Verbindung unterbrochen oder Wiedergabefehler:** Stellen Sie sicher, dass der Browser online ist (auch in den Netzwerkeinstellungen der Entwicklerwerkzeuge), geben Sie der Kamera Zeit, den Start abzuschließen, und prüfen Sie den angezeigten Wiedergabe-Fehlercode. Vorübergehende Statusfehler können erneut versucht werden, Kamerabefehle werden jedoch nicht wiederholt. Das ursprüngliche Dashboard kann verwendet werden, um einen laufenden Stream zu stoppen, falls das Widget dies nicht kann.
- **Langsamer Archivzugriff:** Große Archive und eingebundener Netzwerkspeicher können die Ladezeit des Kalenders und der Clip-Liste verlängern; das Widget erlaubt für Archivabfragen ein längeres Timeout als für den Videoverlauf.

## LiveView und Kamerakompatibilität

Native Streaming-Backends sind IMMI, RTSPS/HLS und Dunlin WebRTC.

Die Auswahl des Backends hängt von den verfügbaren Kamera- und Sitzungsinformationen ab.

Die Verfügbarkeit von LiveView hängt vom Kameramodell, der Firmware, den Antworten der Blink-Cloud und den installierten Systemkomponenten ab.

Nicht alle Kamerageneration stellen einen kompatiblen Stream bereit.

Verwenden Sie `commands.start_live` und `commands.stop_live`.

Zur Fehlerbehebung prüfen Sie:

- `info.model`
- `info.product_type`
- `info.live_view_classification`
- `live.active`
- `live.backend`
- `live.mode`
- `live.unsupported`
- `live.last_error`
- `live.url`

`HLS_PLAYBACK_ROUTE_UNAVAILABLE` zeigt eine nicht verfügbare oder ungültige HLS-Veröffentlichungskonfiguration an.

`UNPUBLISHED_CLOUD_SESSION_CLEANUP_INCOMPLETE` zeigt an, dass die Bereinigung einer nicht veröffentlichten Cloud-Sitzung nicht bestätigt werden konnte.

Nicht unterstütztes LiveView bedeutet nicht unbedingt, dass Schnappschüsse, Kamerastatus oder Videodownloads nicht verfügbar sind.

## Upgrade von Version 0.0.45 oder früher

Die native WebExtension ersetzt das bisherige JavaScript-basierte Raster.

Das Legacy-Skript `script.js.common.blink-video-url-server` wird für das neue Dashboard nicht mehr benötigt.

Es wird vom Adapter nicht mehr automatisch installiert oder aktualisiert.

1. Sichern Sie Ihre Konfiguration und angepassten Hilfsskripte.
2. Installieren Sie Version 0.1.0 oder neuer über den ioBroker Admin, sofern verfügbar.
3. Konfigurieren Sie die neue WebExtension unter **Webzugriff**.
4. Prüfen Sie die **Systemdiagnose**.
5. Überprüfen Sie das Dashboard, bevor Sie das alte Hilfsskript deaktivieren.

Löschen Sie angepasste Skripte oder archivieren Sie Aufnahmen nicht blind.

Die bisherigen Standardpfade für Schnappschüsse und Archive von `blink.0` bleiben erhalten. Bestehende Archivdateinamen werden weiterhin unterstützt.

Prüfen Sie bestehende VIS-Integrationen und aktualisieren Sie gegebenenfalls alte Raster-URLs.

## Mehrere Blink-Adapter-Instanzen

Jede Instanz verwendet eine eigene Sitzungsverwaltung, eigene Streaming-Prozesse, eigene Ports, eigene Datenverzeichniskonfiguration und eigene Dashboard-Namensräume.

Die ursprünglichen Standardpfade bleiben für `blink.0` erhalten. Zusätzliche Instanzen verwenden standardmäßig eigene Verzeichnisse.

| Beispiel | Streaming-Port | Interner HLS-Port |
| -------- | -------------: | ----------------: |
| blink.0  |           8089 |              8090 |
| blink.1  |           8091 |              8092 |
| blink.2  |           8093 |              8094 |

Setzen Sie die entsprechende Portkonfiguration auf `0`, damit der Port automatisch zugewiesen wird.

Der Adapter prüft auf konfliktierende Konten, Verzeichnisse und Ports.

Teilen Sie keine beschreibbaren Datenverzeichnisse zwischen Instanzen. Interne HLS-Ports sind nicht für den öffentlichen Zugriff vorgesehen.

## HAFTUNGSAUSSCHLUSS

Alle Produkt- und Firmennamen bzw. Logos sind Marken™ oder eingetragene Marken® ihrer jeweiligen Inhaber. Deren Verwendung impliziert keine Zugehörigkeit zu oder Billigung durch diese bzw. mit ihnen verbundene Tochtergesellschaften. Dieses persönliche Projekt wird in der Freizeit gepflegt und verfolgt keine geschäftlichen Ziele. Blink ist eine Marke der Amazon Technologies, Inc..

## Changelog

Older entries are available in CHANGELOG_OLD.md.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.2.5 (2026-12-28)

- Fixed motion detection status and control for Dunlin cameras, including Blink Pan 2K ([#85](https://github.com/Pischleuder1/ioBroker.blink/issues/85)).
- Verify motion commands against fresh modern API data before acknowledgement and serialize command/poll updates per camera.
- Preserve the last confirmed motion status when modern API data is unavailable; do not fall back to stale legacy values for Dunlin.
- Fixed false-negative runtime diagnostics caused by a removed adapter working directory after an update.
- Updated transitive dependency resolutions for Axios and node-forge in the development lockfile.
- Added regression tests for motion status, command coordination and runtime probe working directories.

### 0.2.4 (2026-12-25)

- Keep the seven latest news entries in io-package.json and preserve older notes here.
- Use explicit Node.js imports and allow patch updates for ws within 8.23.x.
- Limit the environment inherited by LiveView workers and improve timer cleanup.

### 0.2.3 (2026-12-21)

- Unified encrypted session and pending 2FA storage in ioBroker database states on Linux, Windows and macOS.
- Added secure migration from supported protected file-based authentication caches.
- Added controlled removal of successfully migrated cache files without changing directory permissions.
- Added restrictive database ACL validation for reading, writing and clearing authentication contexts.
- Prevented repeated migration or reactivation of consumed authentication contexts.
- Added an explicit authentication reset option with automatic PIN and reset-request cleanup.
- Prevented authentication and polling when secure cache initialization or reset fails.
- Decoupled authentication initialization from HLS directory initialization.
- Added 52 automated regression tests.
- Verified persistence across complete restarts of isolated ioBroker JSONL databases.
- Extended integration-test coverage for actual adapter reset operations and JS-Controller 8.0.2.

### 0.2.2 (2026-12-20)

- Added an optional maximum height for the native camera grid.
- Added natural camera-name sorting, including numeric names and name changes.
- Preserved existing camera cards and subscriptions during sorting.
- Added a direct same-origin snapshot path fallback after HTTP 404 from webfs.
- Retained JPEG validation, image size limits, redirect protection and authorization safeguards.
- Preserved the existing socket file transport and widget settings.
- Added 35 automated regression tests.
- Verified scrolling and sorting with 64 simulated cameras in AURA and snapshot fallback behavior in a simulated 35-camera installation.

### 0.2.1 (2026-12-19)

- Fixed two-factor authentication continuity across adapter restarts.
- Added encrypted storage for pending authentication contexts.
- Prevented repeated PIN verification and concurrent authentication requests within one API client.
- Added protection against stale PINs without a matching authentication context.
- Preserved compatibility with existing protected session caches.
- Updated semver dependencies in the development lockfile.

### 0.2.0 (2026-12-19)

- Added native single-camera and camera-grid web components for ioBroker visualizations, verified in AURA 1.26.0.
- Added responsive grid columns, automatic stored-image updates, timestamps, battery information and fullscreen image viewing.
- Added camera-specific LiveView with explicit start and stop, video-history playback, and archive calendar with paginated recordings.
- Added opt-in, exact-origin read-only access to local video history, archive and active LiveView media in Trusted LAN mode; widget media and LiveView access are disabled by default.
- Kept the visualization's existing ioBroker state permissions for LiveView commands and retained the protected dashboard, iframe option and existing streaming backends.
- Improved initial image loading and HLS player initialization, bounded read-only status polling after transient connection errors, and playback diagnostics.
- Extended automated widget, media-access and security regression coverage; verified native widget playback and archive access in AURA.
- Preserved existing camera polling, snapshot processing, video storage, archive formats and adapter dependencies.

### 0.1.2 (2026-12-17)

- Fixed false LiveView session invalidation during concurrent polling
  when authentication remains unchanged.
- Improved IMMI process termination by waiting for the worker and its
  process group to stop before allowing reuse.
- Coordinated concurrent IMMI stop requests.
- Added safe cleanup of generated HLS files in verified camera
  directories after confirmed process termination.
- Preserved unrelated files and existing video archives.
- Prevented late IMMI startup after a stop request or adapter shutdown.
- Prevented further scheduled polling, snapshot timers and camera
  synchronization after shutdown begins.
- Improved handling of automatic adapter restarts after 2FA login.
- Added 56 automated regression tests.
- Verified process-group termination and HLS cleanup using isolated
  Linux test workers.

### 0.1.1 (2026-12-16)

- Added optional iframe embedding for trusted local visualizations.
- Added explicit local visualization origin configuration.
- Preserved existing security defaults and API access restrictions.
- Added 31 automated iframe security regression tests.
- Verified iframe behavior with Firefox ESR using isolated test servers.

### 0.1.0 (2026-12-15)

- Added native IMMI, RTSPS/HLS and Dunlin WebRTC backends.
- Introduced the native ioBroker WebExtension.
- Replaced automatic installation of the legacy JavaScript grid helper.
- Added an integrated camera dashboard with history and archive navigation.
- Added protected HTTPS and configurable Trusted LAN access.
- Added runtime diagnostics and Linux system dependencies.
- Added an Admin instance link to the dashboard.
- Added model, product type and LiveView classification states.
- Improved multi-instance isolation, directory handling and port allocation.
- Improved session management, error handling and session cleanup.
- Updated WebSocket and transitive npm dependencies to address
  reported security vulnerabilities.
- Improved TypeScript, ESLint and JSDoc compatibility.
- Enabled JavaScript regression tests in GitHub CI.
- Validated installation and startup on Linux, Windows and macOS
  with Node.js 22, 24 and 26.
- Added successful integration testing with JS-Controller 7.2.5.
- Fixed timezone-dependent archive calendar tests.
- Updated installation, migration and troubleshooting documentation.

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
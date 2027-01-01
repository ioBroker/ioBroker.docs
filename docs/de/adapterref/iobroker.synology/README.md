---
chapters: {"pages":{"en/adapterref/iobroker.synology/README.md":{"title":{"en":"ioBroker Synology adapter"},"content":"en/adapterref/iobroker.synology/README.md"},"en/adapterref/iobroker.synology/docs/en/template.md":{"title":{"en":"2FA"},"content":"en/adapterref/iobroker.synology/docs/en/template.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.synology/README.md
title: ioBroker Synology-Adapter
hash: Fh+NpXRdwElWBgsz0A3GDjpHsQb6xu1vkbX3V+JvwxE=
---
![Logo](../../../en/adapterref/iobroker.synology/admin/synology.png)

![Anzahl der Installationen](https://iobroker.live/badges/synology-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.synology.svg)
![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/ioBroker.synology/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/synology/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.synology.svg)

# ioBroker Synology-Adapter

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Beschreibung

Der Treiber ermöglicht es Ihnen, Daten zu empfangen und Ihren Synology NAS-Server zu verwalten.

### 2FA-Einstellungen

Wenn Sie 2FA in DSM6/7 verwenden, finden Sie Anweisungen [hier](/#/docs/adapterref/iobroker.synology/docs/en/template.md). Nach dem ersten abgelehnten TOTP-Code versucht der Adapter die Anmeldung einmal erneut mit einem neuen Code. Wird auch der erneute Versuch abgelehnt, meldet der Adapter den Authentifizierungsfehler und beendet das Polling.

### Kompatibilität

Dieser Adapter benötigt Node.js 24 oder neuer. DSM 5 wird nicht mehr unterstützt, da die aktuellen Synology-API-Definitionen nur DSM 6 und DSM 7 umfassen. Vorhandene DSM-5-Einstellungen werden nicht automatisch geändert; konfigurieren Sie eine unterstützte DSM-Version, bevor Sie den Adapter starten.

### Neustart und Herunterfahren

Der Adapter nutzt dafür ab Version 2.1.4 SSH. Bitte stellen Sie daher den SSH-Port in den Adaptereinstellungen ein. Sie finden ihn in den Synology-Einstellungen.![Grafik](https://user-images.githubusercontent.com/6681528/161436776-bd04b0c6-cfb2-47ab-9bee-7ea700575bbb.png)![Grafik](https://user-images.githubusercontent.com/6681528/161436897-174f3396-c2bb-4248-b91c-707005f7d2a8.png)

### sendMethod

Sie können jeden Befehl (jede Methode) senden, indem Sie das sendMethod-Objekt festlegen. Zum Beispiel: Das Abrufen der SurveillanceStation-Informationen ist eine getInfo-Methode ohne zusätzliche Parameter.

`{"method": "getInfo", "params": {}}`

### Geräte-Manager-Kamera-Vorschauen

Surveillance-Station-Kameras werden im ioBroker-Geräte-Manager als schreibgeschützte Karten angezeigt. Admin 8.3.30 oder neuer (Device-Manager-GUI-Komponenten 10.2.0+) zeigt periodisch aktualisierte Schnappschüsse und eine vergrößerte Kameraansicht an. Ältere Admin-Versionen unterstützen die kamerspezifische Karte und Ansicht nicht; der Adapter behält ansonsten seine bestehende Anforderung an die Admin-Version bei. Bilder werden über den authentifizierten Surveillance-Station-Client angefordert und im Arbeitsspeicher zurückgegeben, ohne NAS-Links oder Sitzungs-IDs offenzulegen. Kann eine H.265-Kamera kein natives JPEG liefern, verwendet der Adapter einen bedarfsgesteuerten FFmpeg-Reader, der skalierte JPEGs im Arbeitsspeicher bereitstellt (FFmpeg muss auf dem ioBroker-Host installiert sein). Die vergrößerte Ansicht verwendet denselben Stream, während sie Frames anfordert, sowohl für H.264 als auch für H.265. H.264-Karten verwenden weiterhin native Schnappschüsse; häufige Anfragen der vergrößerten Ansicht aktivieren den optionalen RTSP-Reader, wobei auf native Schnappschüsse zurückgegriffen wird, wenn er nicht verfügbar ist. Der Adapter begrenzt die gleichzeitige Dekodierung: Höchstens zwei Vorschau-Reader laufen gleichzeitig, und jeder gibt bis zu vier JPEGs pro Sekunde mit einer Breite von maximal 1280 Pixeln aus. Der Stream wird nach 1,5 Sekunden ohne Anfragen gestoppt. H.265-Karten aktualisieren sich alle vier Sekunden; natives H.264 behält sein bestehendes Intervall. Der bestehende Befehl `getSnapshot` speichert Schnappschüsse weiterhin wie bisher. Dies ist eine Schnappschuss-Vorschau, kein Live-Audio-/Video-Streaming. Nur für die H.265-Konvertierung versucht der Adapter zunächst einen vom NAS bereitgestellten fragmentierten Live-MP4-WebSocket-Kompatibilitätstransport, um RTSP-Reassemblierungsartefakte zu vermeiden. Er verwendet denselben authentifizierten NAS-Ursprung, normalisiert null- bzw. wiederholte MP4-Zeitfelder und fällt automatisch auf den bestehenden RTSP-Pfad zurück, wenn DSM oder der Stream dieses optionale Format nicht unterstützt. Fehlgeschlagene Prüfungen werden erst nach fünf Minuten erneut versucht. H.264 und gespeicherte Schnappschüsse bleiben unverändert. H.265-Vorschauen verwerfen Pakete, die als beschädigt markiert sind, fordern strikte Dekodierung an und überspringen die Frame-Duplizierung bei fehlenden Zeitstempeln. Das zuletzt dekodierte JPEG wird nur weiterverwendet, solange es aktuell ist.

### Installieren von FFmpeg

FFmpeg wird auf dem **ioBroker-Host, auf dem dieser Adapter läuft**, benötigt, nicht auf dem Synology-NAS oder dem Browser-Gerät. Es ist für die H.265-Konvertierung erforderlich, wenn die native Schnappschuss-API kein JPEG liefern kann, und beschleunigt die optionale Vorschau in der vergrößerten H.264-Ansicht. Native H.264-Schnappschüsse funktionieren auch ohne FFmpeg.

- **Linux (einschließlich Raspberry Pi):** Der Adapter deklariert die Linux-Betriebssystemabhängigkeit `ffmpeg`, damit der [Controller von ioBroker](https://github.com/ioBroker/ioBroker.js-controller#operating-system-package-management) sie während einer normalen Installation oder Aktualisierung des Adapters installieren kann, sofern der unterstützte Paketmanager und die Berechtigungen dies zulassen. Auf gehärteten oder manuell verwalteten Debian/Ubuntu-Systemen kann ein Administrator, falls die Abhängigkeit nicht installiert wurde, `sudo apt update && sudo apt install ffmpeg` verwenden. Auf anderen Linux-Distributionen verwenden Sie deren unterstützten Paketmanager und das passende FFmpeg-Paket von der [FFmpeg-Download-Seite](https://ffmpeg.org/download.html). Gewähren Sie dem Adapter keine zusätzlichen Berechtigungen.
- **Offizielles ioBroker-Docker-Image:** Fügen Sie in den Umgebungseinstellungen Ihres Container-Managers `PACKAGES=ffmpeg` hinzu (hängen Sie `ffmpeg` an einen vorhandenen, durch Leerzeichen getrennten Wert von `PACKAGES` an). In Compose fügen Sie `PACKAGES: "ffmpeg"` unter dem ioBroker-Dienst im Abschnitt `environment` hinzu. Erstellen Sie den Container mit Ihrem vorhandenen persistenten Volume und Ihrer bestehenden Konfiguration neu. Siehe die [offiziellen Umgebungsvariablen des Docker-Images](https://docs.buanet.de/iobroker-docker-image/docs/). Die Installation von FFmpeg nur auf dem Docker-Host reicht nicht aus.
- **macOS:** Verwenden Sie einen macOS-Build von der [FFmpeg-Download-Seite](https://ffmpeg.org/download.html), der zu Ihrer CPU-Architektur passt, oder Ihren bevorzugten Paketmanager. Stellen Sie sicher, dass sein ausführbares Verzeichnis im PATH des ioBroker-Dienstes liegt, nicht nur im PATH des interaktiven Terminals.
- **Windows:** Laden Sie einen Windows-Build von der [FFmpeg-Download-Seite](https://ffmpeg.org/download.html) herunter, entpacken Sie ihn in einen dauerhaften Ordner und fügen Sie dessen `bin`-Verzeichnis zum PATH hinzu, der vom ioBroker-Dienst verwendet wird (Windows-Systemeigenschaften → Umgebungsvariablen). Starten Sie den ioBroker-Dienst neu, um den aktualisierten PATH zu übernehmen.

Bei manuellen Installationen prüfen Sie, ob `ffmpeg -version` unter dem Konto bzw. der Umgebung funktioniert, die ioBroker verwendet, und starten Sie ioBroker danach neu, falls sich dessen PATH geändert hat. Der Adapter lädt keine Binärdateien herunter und führt auch keine privilegierten Installationsbefehle selbst aus.

**Systemzustand:** `ffmpegMissing` ist eine Warnung, wenn ein angefragter H.265-Schnappschuss FFmpeg benötigt und die ausführbare Datei nicht gefunden werden kann. Installieren Sie FFmpeg wie oben beschrieben; eine aktualisierte Zustandsprüfung entfernt die Warnung automatisch, sobald die ausführbare Datei gefunden wurde. Eine fehlende ausführbare Datei erzeugt keinen Health-Befund, wenn nur native Schnappschüsse verwendet werden oder wenn eine H.264-Vorschau erfolgreich auf ihr natives JPEG zurückfällt.

### Kontrolle

**commands.reboot** - NAS neu starten

**commands.wake** - Wake-on-LAN an NAS senden

**commands.shutdown** - NAS herunterfahren

_**SurveillanceStation.cameras.{NAMECAM}**_ :

- aktiviert – Aktueller Status und Kamera aktivieren/deaktivieren
- linkSnapshot – URL für den Snapshot

_**SurveillanceStation.HomeMode.status\_on**_ - Aktueller Status und Aktivierung/Deaktivierung des Heimmodus

_**SurveillanceStation.getSnapshotCamera**_ - Erzeugt einen Schnappschuss anhand der Kameranummer; die Datei wird in einem Verzeichnis gespeichert. `...iobroker-data\synology_0\snapshotCam_2.jpg`

_**AudioStation.players.{PLAYERID}**_ :

- Wiedergabe, Pause, Stopp, nächster Titel, vorheriger Titel – Wiedergabesteuerung (Taste, nur wahr)
- Wiederholung - Wiederholungssteuerung (Aus, Alle, Einzeln)
- Zufallswiedergabe - Zufallswiedergabe steuern (ein-/ausschalten)
- Lautstärke - Lautstärke des Fernabspielgeräts (0-100)
- Suchfunktion - Steuerung der Wiedergabesuche (0-100)
- Wiedergabeordner - Fügt Titel aus dem Ordner zur Wiedergabeliste hinzu (z. B. Ordner-ID). `dir_5816`)
- play\_track - Spielt einen Titel anhand seiner ID ab (z. B. `music_120847`)
- current\_play - Steuerung und Status des aktuell abgespielten Titels anhand seiner Nummer in der Wiedergabeliste (z. B. `14`)

_**HyperBackup**_ :

- taskCount – Anzahl der konfigurierten Hyper Backup-Aufgaben
- listTasks – JSON-Array mit der ID, dem Namen, dem aktuellen Status und dem Fortschritt jeder Aufgabe sowie den letzten/nächsten Sicherungszeiten, dem letzten Ergebnis und, falls verfügbar, Fehlerdetails.
- tasks.{DSM-ID} – Schreibgeschützter Kanal pro Aufgabe, benannt nach der Aufgabe auf dem NAS, mit ihrer ID und separaten Zuständen für die verfügbaren Aufgabenwerte. Numerische IDs werden direkt verwendet (z. B. `tasks.3`); nicht-numerische IDs werden sicheren Bereichen zugeordnet `id_<hex>` Kanalsegmente, während die ursprüngliche ID erhalten bleibt `id` Bundesstaat. Die Anzeigenamen der Bundesstaaten lauten: `Task ID`, `Task name`, `Backup status`, `Task state`, `Current backup progress`, `Last backup time`, `Next scheduled backup`, `Last backup result`, `Last backup error`, `Last backup error code`, Und `Last backup progress details`; `last_bkp_time` Und `next_bkp_time` Verwenden Sie die `date` Rolle für datumsabhängige ioBroker-Anzeige.

Der Hyper Backup-Status ist schreibgeschützt. Der Adapter fragt das DSM ab. `SYNO.Backup.Task` Die API verwaltet die zusammenfassenden Statusinformationen parallel zu den dynamischen Aufgabenkanälen. Die Kanäle werden nach jeder gültigen Aufgabenlistenantwort synchronisiert, auch bei leeren Listen; fehlerhafte Listen lösen keine Bereinigung aus. Temporäre Statusfehler einzelner Aufgaben erhalten die bestehenden Statuswerte. Das Feld „Letzter Fortschritt“ wird, wenn möglich, aus dem JSON-kodierten Wert von DSM dekodiert.

_**DownloadStation**_ :

- aktive Aufgabe – Anzahl unvollständiger Downloads
- listTasks – ein Array mit unvollständigen Downloads
- schedule\_enabled, schedule\_enabled - Status und Steuerung geplanter oder sofortiger Downloads
- add\_hash\_download - zu Hash-Downloads hinzufügen (z. B. `8BD3CAD02FC9ECB661A12378414FA310D3F3FE03`)
- add\_url\_download – Download-URL oder Magnet-Link hinzufügen
- Ordner - Der Ordner, in den heruntergeladen werden soll. Dieser muss vor dem Hinzufügen des Downloads festgelegt werden, andernfalls wird der Download im Standardordner gespeichert.
- pause\_task, resume\_task – Download anhalten und fortsetzen. (z. B.) `dbid_170` oder `170` oder `all`)

### Messagebox

```
sendTo('synology.0', 'getSnapshot', {camId: 2}, (res) => {
    if(res) sendTo('telegram.0', {text: res, caption: 'caption for image'});
});
```

`sendTo('synology.0', 'help', {}, (res) => ...)` beantwortet `{ help, commands }`: eine Beschreibung aller Nachrichten und Datenpunkte für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren sowie die Liste aller Befehle, wobei jeder Befehl mit `write: true` gekennzeichnet ist, sofern er über die Rückgabe von Informationen hinaus eine Wirkung hat.

`sendTo('synology.0', 'getHealth', {lang: 'en'}, (res) => ...)` gibt die aktuellen Befunde zum Installationszustand zurück oder ein leeres Array, wenn keine zutreffen.

## Entwicklung

Verwenden Sie Node.js 24 oder neuer. Nach `npm ci` führen Sie `npm run lint` aus, um die gemeinsamen ioBroker-Oxlint/Oxfmt-Regeln zu prüfen, `npm run format`, um die Formatierung anzuwenden, und `npm test`, um die Typprüfung, den Build und die Tests auszuführen. Führen Sie `npm run test:integration` für den isolierten ioBroker-Integrationstest aus. Der Compiler wird durch die gemeinsame Ox-Konfiguration bereitgestellt (TypeScript 7.1).

## Changelog
### **WORK IN PROGRESS**
- (@Voodoo2man) Migrated development linting and formatting to the shared ioBroker Ox configuration and TypeScript 7.1.

### 4.3.0 (2026-12-23)
- (@Voodoo2man) Added read-only Surveillance Station camera previews to Device Manager.
- (@Voodoo2man) Declared the Linux FFmpeg dependency, documented installation on other platforms and added a Health finding for missing FFmpeg.

### 4.2.1 (2026-11-28)
- (@Voodoo2man) Removed invalid defaults from object-valued command states.
- (@Voodoo2man) Automatically requested a fresh TOTP code after the first authentication rejection and reported a subsequent rejection.

### 4.2.0 (2026-11-22)
- (@Voodoo2man) Updated syno to 3.2.0 with native per-login OTP, preserved session-safe 2FA handling, and corrected object defaults and startup delays.
- (GermanBluefox) Added a help message describing supported adapter messages and commands.
- (GermanBluefox) Fixed VideoStation DTV routing and invalid getSnapshot request handling.

### 4.1.0 (2026-10-31)
- (@Voodoo2man) Reduced 2FA first-start delays by reusing station sessions and skipping disabled or unavailable optional APIs.
- (@Voodoo2man) Added Hyper Backup
- (@Voodoo2man) Corrected object state defaults and sendMethod input handling.

### 4.0.0 (2026-10-24)
- (@Voodoo2man) Added remaining free capacity for each storage volume.
- (@Voodoo2man) Corrected Surveillance Station camera status mapping.
- (GermanBluefox) Fixed crash when polling interval is stored as string (#559)
- (@Voodoo2man) Corrected adapter state defaults and polling interval handling.
- (@Voodoo2man) Migrated Synology API access to the published syno library, retained automatic 2FA and adapter APIs, and required Node.js 24; DSM 5 support was removed.
- (@Voodoo2man) Raised the minimum Admin and js-controller versions.

[Older changelogs can be found there](https://github.com/iobroker-community-adapters/ioBroker.synology/blob/master/CHANGELOG_OLD.md)

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2021-2023 instalator <vvvalt@mail.ru>, ioBroker Community-Developers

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
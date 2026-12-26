---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.blustream-mfp/README.md
title: ioBroker.blustream-mfp
hash: EXc4jVee/OsALjbdywE4GBW9duYd54QU33prbAMjGQE=
---
# ioBroker.blustream-mfp

![NPM-Version](https://img.shields.io/npm/v/iobroker.blustream-mfp.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.blustream-mfp.svg)
![Anzahl der Installationen](https://iobroker.live/badges/blustream-mfp-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/blustream-mfp-stable.svg)
![NPM](https://nodei.co/npm/iobroker.blustream-mfp.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/AlanSRU/ioBroker.blustream-mfp/workflows/Test%20and%20Release/badge.svg)

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Informationen und Anweisungen zum Deaktivieren der Fehlerberichterstattung finden Sie in der [Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 unterstützt.

## Blustream AV Switcher-Adapter für ioBroker

Steuern Sie die AV-Präsentationsmischer der Blustream AMF/MFP/WMF-Serie über eine serielle RS232- oder IP/Telnet-Verbindung.

### Unterstützte Geräte

| Modell        | Beschreibung                                         | Verbindung  |
| ------------- | ---------------------------------------------------- | ----------- |
| **AMF42AU**   | 4x2 Erweiterter Multi-Format-Umschalter              | IP (Telnet) |
| **MFP62**     | 6x2 4K Multi-Format Präsentationsumschalter          | IP (Telnet) |
| **MFP72**     | 4x2 Multi-Format-Präsentationsumschalter             | RS232 / IP  |
| **MFP112**    | 5x2 Multi-Format-Präsentationsumschalter mit HDBaseT | IP (Telnet) |
| **WMF51**     | Wireless Media Presenter                             | IP (Telnet) |
| **WMF72**     | Drahtloser Medienpräsentator mit Dual-Display        | IP (Telnet) |
| **C66 / C88** | 6x6 / 8x8 Contractor HDBaseT Matrix                  | RS232 / IP  |

**Erweiterter Funktionsumfang (v0.5.3) – Routing, Ausgangsfreigabe, PoC und Voreinstellungen:**

| Familie               | Modelle                                                                                  | Typ                                                      |
| --------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Auftragnehmer C (CSC) | C44-KIT, C44CS-KIT, C66CS, C88CS                                                         | HDBaseT-Matrix                                           |
| HMXL                  | HMXL42ARC, HMXL44CS, HMXL44ARC, HMXL66ARC, HMXL88ARC, HMXL88-V2                          | HDBaseT-Matrix                                           |
| HMX 18G               | HMX44-18G-KIT, HMX88-18G                                                                 | HDBaseT 3.0 Matrix                                       |
| Platin (PLA)          | PLA88CS, PLA88ARC-V2, PLA88L-V2                                                          | HDBaseT-Matrix                                           |
| Pro / Custom-Pro      | PRO48HBT70(CS), PRO88HBT70CS, PRO88HDMI-V2, PRO16HBT70CS, CUSTOMPRO-HUB, CUSTOMPRO-HUB16 | HDBaseT-Matrix (bis zu 16x16 / modular)                  |
| CMX (HDMI)            | CMX42CS, CMX44CS-V2, CMX44AB, CMX88CS, CMX88AB                                           | HDMI-Matrix                                              |
| MX (HDMI)             | MX22AB-8K, MX44AB-V2                                                                     | HDMI-Matrix                                              |
| SW-Rangierlokomotiven | SW41HDBT, SW41AB-V2, SW41AB-8K, SW42DA, SW21AB-V2, SW21AB-V3                             | HDMI / HDBaseT-Umschalter                                |
| Videowand / Multiview | MX44VW, MX44AVW, MV41                                                                    | Modus/Routing/Blende/MV-Audio + HDMI/VGA-Eingangsauswahl |
| USB / KVM             | MX44KVM                                                                                  | USB-Host↔Geräte-Routing + Voreinstellungen               |

Diese Familien erhalten außerdem **EDID-Management** (alle Matrizen), **CEC-Steuerung** (HMX-18G, SW41HDBT) und **Audio** (HMX-18G Audiomatrix; Pro-Matrix Audio-Einbettung/Stummschaltung). CMX/MX-Audio folgt dem Videoausgang (keine separate Steuerung). **Die STATUS-Rückmeldung (Auslesen) wird für jede Familie mit fester Breite analysiert** – Routing, Ausgabefreigabe, PoC, CEC, EDID, Audiomatrix, Netzwerk, Videowandmodus und SW42DA Dante Master-Audio – basierend auf realen Geräteaufzeichnungen. Der MX44KVM hat sein eigenes Antwortformat, aus dem Host-Routing, GPIO-Modi und USB-Kaskadierung ausgelesen werden (seine Netzwerktabelle nicht). Die einzige Ausnahme ist **MV41** , dessen STATUS-Header keine Spaltentrennzeichen haben. Noch nicht unterstützt: **AMF41W** (separate Linux-CLI-API), **MFP31** und **SW12USB** (Dokumentation nicht verfügbar); MX44AVW erweitertes PIP/Rotation und MV41 sind vorläufig. Siehe `MODEL-EXPANSION-PLAN.md` Die

Weitere Informationen zu Blustream-Produkten finden Sie unter [Blustream](https://www.blustream.co.uk/) .

## Anforderungen

- Node.js 22 oder neuer
- js-controller 6.0.11 oder neuer
- admin 7.6.20 oder neuer

## Installation

Installieren Sie den Adapter über die ioBroker-Admin-Oberfläche (Adapter → suchen Sie nach "blustream").

## Konfiguration

### Verbindungseinstellungen

Der Adapter unterstützt zwei Verbindungstypen:

#### IP-Verbindung (Telnet)

- **IP-Adresse** : Die IP-Adresse Ihres Blustream-Geräts
- **Port** : TCP-Port (Standard: 23 für Telnet)
- **Telnet-IAC-Aushandlung** : Aktivieren Sie diese Option, wenn Ihr Gerät die Telnet-Protokollaushandlung verwendet.

#### RS232-Serielle Verbindung

- **Serielle Schnittstelle** : Pfad zum seriellen Gerät (z. B. `/dev/ttyUSB0` unter Linux, `COM3` (unter Windows)
- **Baudrate** : Serielle Übertragungsgeschwindigkeit (typischerweise 57600 für MFP-Serien)

### Gerätemodell

Wählen Sie Ihr spezifisches Blustream-Gerätemodell aus dem Dropdown-Menü aus. Der Adapter konfiguriert die verfügbaren Zustände und Steuerelemente automatisch entsprechend den Funktionen des ausgewählten Modells.

### Umfragen

- **Abfrageintervall** : Wie oft das Gerät auf Statusaktualisierungen abgefragt werden soll (in Millisekunden, Standardwert: 30000)
- **Wiederverbindungsintervall**: Wartezeit vor dem ersten Wiederverbindungsversuch, nachdem die Verbindung verloren wurde (in Millisekunden, Standard: 10000). Solange das Gerät nicht erreichbar bleibt, verdoppelt sich die Wartezeit, bis zu maximal 5 Minuten

## Staaten und Kontrollen

Der Adapter erzeugt Zustände dynamisch basierend auf dem ausgewählten Gerätemodell. Häufige Zustände sind:

### Information (`info.*`)

- `info.connection` - Geräteverbindungsstatus
- `info.model` - Gerätemodellkennung

### Befehle (`commands.*`)

- `commands.raw` - Sende Rohbefehle an das Gerät
- `commands.getStatus` - Aktuellen Gerätestatus anfordern

### Ausgangssteuerung (`output.*`)

- `output.X.source` - Eingangsquelle für Ausgang X auswählen
- `output.X.enabled` - Ausgang X aktivieren/deaktivieren
- `output.X.videoMute` - Videoausgang X deaktivieren

### Audio (`audio.*`)

- `audio.volume` - Master-Lautstärkepegel
- `audio.mute` - Master-Stummschaltung

### Systemsteuerung (`system.*`)

- `system.power` - Ein-/Ausschalten
- `system.beep` - Signalton für die Aktivierungs-/Deaktivierungstaste
- Und je nach Gerätemodell noch weitere...

### Netzwerkeinstellungen (`network.*`)

- `network.dhcp` - DHCP aktivieren/deaktivieren
- `network.ip` - Geräte-IP-Adresse
- `network.gateway` - Gateway-Adresse
- `network.subnet` - Subnetzmaske

## Merkmale nach Modell

| Besonderheit      | AMF42AU | MFP62 | MFP72 | MFP112 | WMF51 | WMF72 | C66 | C88 |
| ----------------- | ------- | ----- | ----- | ------ | ----- | ----- | --- | --- |
| Netzwerksteuerung | Ja      | Ja    | -     | Ja     | Ja    | Ja    | Ja  | Ja  |
| RS232-Steuerung   | -       | -     | Ja    | -      | -     | -     | Ja  | Ja  |
| Matrix-Routing    | -       | -     | -     | -      | -     | -     | Ja  | Ja  |
| CEC-Kontrolle     | Ja      | -     | -     | -      | -     | -     | -   | -   |
| Mikrofon          | Ja      | Ja    | -     | -      | -     | -     | -   | -   |
| Voreinstellungen  | Ja      | -     | -     | -      | -     | -     | Ja  | Ja  |
| Bildkontrolle     | Ja      | -     | -     | -      | -     | -     | -   | -   |
| WLAN-Steuerung    | -       | -     | -     | -      | Ja    | Ja    | -   | -   |
| Multiview         | -       | -     | -     | -      | Ja    | Ja    | -   | -   |
| HDBaseT           | -       | -     | -     | Ja     | -     | -     | Ja  | Ja  |
| PoC (pro Ausgang) | -       | -     | -     | -      | -     | -     | Ja  | Ja  |

## Nachrichten für Skripte und KI-Agenten

Der Adapter beantwortet die Nachricht `help` (`sendTo('blustream-mfp.0', 'help', {})`) mit einer englischen Beschreibung des Adapters und seiner Zustände für KI-Agenten (z. B. pi-agent) und Skriptautoren. Die Antwort listet außerdem alle Befehle auf, jeweils mit `write`, das angibt, ob der Befehl etwas verändert. `help` ist der einzige Befehl: Das Gerät wird über die oben genannten Datenpunkte gesteuert.

## Fehlerbehebung

### Verbindungsprobleme

1. **IP-Verbindung fehlgeschlagen** : Überprüfen Sie IP-Adresse und Port. Stellen Sie sicher, dass keine Firewall die Verbindung blockiert. Deaktivieren Sie die Telnet-IAC-Aushandlung, falls Ihr Gerät diese nicht unterstützt.

2. **RS232-Verbindung fehlgeschlagen** : Überprüfen Sie den Pfad und die Baudrate der seriellen Schnittstelle. Stellen Sie sicher, dass Sie die Berechtigung für den Zugriff auf die serielle Schnittstelle besitzen (unter Linux fügen Sie Ihren Benutzer der entsprechenden Gruppe hinzu). `dialout` Gruppe).

3. **Befehle funktionieren nicht** : Einige Geräte benötigen eine kurze Verzögerung zwischen den Befehlen. Der Adapter handhabt dies automatisch mithilfe einer Befehlswarteschlange.

### Debug-Modus

Aktivieren Sie die Debug-Protokollierung in der ioBroker-Administration, um die detaillierte Kommunikation mit dem Gerät anzuzeigen:

1. Gehe zu Instanzen
2. Klicken Sie auf die Adapterinstanz.
3. Protokollierungsstufe auf "Debug" setzen

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->
### 0.5.7 (2026-12-24)
* (Alan Paris) Added error reporting via Sentry (can be switched off, see README)
* (Alan Paris) Updated @iobroker/adapter-core to 3.5.0, which is tested with js-controller 8
* (Alan Paris) Added the message "help": a description of the adapter and its states for AI agents (e.g. pi-agent), and common.supportedMessages.help
* (@GermanBluefox) In serial mode, the used serial port is reported to js-controller 8, which warns when a port is used twice
* (Alan Paris) info.connection now shows whether the device answers: it turns false after 2 unanswered STATUS polls, e.g. when a switcher behind an IP-to-RS232 converter is switched off
* (Alan Paris) Reconnecting backs off up to 5 minutes while the device is unreachable, and an outage is logged once instead of every 10 seconds
* (Alan Paris) Fixed: with a polling interval over 30 seconds the connection was cut and rebuilt every 30 seconds
* (Alan Paris) Changing the device model no longer deletes the history and logging settings (common.custom) and Alexa/Google names (common.smartName) of the states
* (Alan Paris) Corrected roles: audio.preMuteVolume and the SW42DA audio.volume are value.volume, input.N.edidCopyFrom is readable

### 0.5.6 (2026-10-15)
* (Alan Paris) MFP: mute now works on firmware without a MUTE command. MFP72 FW 2.06 answers "MUTE ON" with "[ERROR]Command not found" and has no Mute column in STATUS, while FW 2.11 has both; the adapter now detects this per unit from its own STATUS. Without native mute it mutes by storing the volume (new state `audio.preMuteVolume`) and sending `VOL 00`, and unmute restores it. Raising the volume while muted clears the mute. Units with native mute are unchanged

### 0.5.5 (2026-09-27)
* (Alan Paris) MFP72/MFP112: zoom-out and overscan read back as the correct step. A device value such as "4%" was stored as 4 (which means 8%) instead of 2, so any non-zero setting showed double its value in the dropdown (10%–16% were out of range and showed no label); unrecognised values now leave the state unchanged

### 0.5.4 (2026-09-27)
* (Alan Paris) MFP72/MFP112: output mode, scaler resolution and frequency mode are now read back from the STATUS reply. The devices pad short cells with two tabs, which shifted every later column, so these states stayed empty (or, on the MFP112, frequency mode showed the resolution). Resolution and frequency are also read from the MFP72's `ScalerAudio` row, and the MFP72 no longer writes output-enable states it does not have
* (Alan Paris) Maintenance: updated `@iobroker/testing` to 6.x and `@iobroker/adapter-core` to 3.4.3, added Node.js 26 to the test matrix, and completed a missing Ukrainian translation

### 0.5.3 (2026-08-03)
* (Alan Paris) Added support for 39 further Blustream models, taking the total to 47: the HDBaseT matrices (C-series and C-CS, HMXL, HMX-18G, PLA/Platinum, Pro and Custom-Pro, up to 16x16), the HDMI matrices (CMX/MX), the SW-series HDMI and HDBaseT switchers, the video-wall and multi-view processors (MX44VW, MX44AVW, MV41) and the MX44KVM USB/KVM matrix
* (Alan Paris) Routing, output enable, PoC and preset recall now follow each model's own command form, so the differing firmware families (spaced `OUT 01 FR 04` versus `OUT01FR04`, the three PoC verbs, single-output switches without an output index) are each addressed correctly
* (Alan Paris) Added per-input EDID management on all matrices, CEC actions on the HMX-18G and SW41HDBT, the HMX-18G audio matrix, Pro-Matrix audio embedding, video-wall mode and bezel compensation, and USB routing on the MX44KVM
* (Alan Paris) Device status read-back is now parsed per model family from the fixed-width STATUS/INSTA/OUTSTA/CTRLSTA/AUDSTA tables, matching columns by header name so power, routing, output enable, PoC, CEC, EDID, audio, network and video-wall values are reflected in the states. Unrecognised tables are ignored rather than guessed at
* (Alan Paris) Added the device command references and the captured status replies used to build the parser under `protocols/`, plus unit tests that replay every capture
* (Alan Paris) Pre-release review fixes: EDID commands now use each model's own spacing (the CMX/MX matrices document only the unspaced form); command confirmations naming an output the model does not have no longer create a stray state; status replies whose divider is prefixed by the device prompt (MX44VW/MX44AVW) no longer stall the command queue or grow the captured-response buffer without limit; a status column reported as `N/A` now leaves its state untouched instead of writing "off"; and stopping the instance no longer schedules a reconnect after shutdown

## License

MIT License

Copyright (c) 2026 Alan Paris <alan.paris@scottish.rugby>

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
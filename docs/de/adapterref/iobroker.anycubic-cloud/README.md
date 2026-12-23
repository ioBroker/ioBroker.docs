---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.anycubic-cloud/README.md
title: ioBroker.anycubic-cloud
hash: quXWsL1c+9WnjghXrmVGpdTqp8u44temtqMjoLndIJg=
---
# ioBroker.anycubic-cloud

![NPM-Version](https://img.shields.io/npm/v/iobroker.anycubic-cloud.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.anycubic-cloud.svg)
![Testen und Veröffentlichen](https://github.com/hwiedermann/ioBroker.anycubic-cloud/actions/workflows/test-and-release.yml/badge.svg)

[Deutsche Anleitung](docs/de/README.md)

## Beschreibung

Liest den Status von Anycubic-3D-Druckern und der ACE-Pro-/ACE-2-Pro-Filamentbox aus der Anycubic-Cloud: Druckauftrag, Temperaturen, Lüfter, ACE-Slots und den Filamentverbrauch pro Slot; bei einem Kobra X zusätzlich die im Druckkopf eingebauten Kanäle. Der Adapter ist nur lesend und sendet keine Befehle an den Drucker.

Außerdem kann er

- **Telegram-Benachrichtigungen** senden (Druck beendet, abgebrochen, Fehler, pausiert, Token-Probleme, Token läuft bald ab, Verbindung während eines Drucks verloren),
- rechtzeitig vor Ablauf des **Slicer-Tokens** warnen (Log, `info.tokenExpiring`, Telegram) und die verbleibenden Tage in den Einstellungen anzeigen,
- die **rohen Cloud-Nachrichten** zur Fehlersuche aufzeichnen und als anonymisierte ZIP-Datei herunterladen.

Getestet mit einem [Kobra S1](https://www.anycubic.com/products/kobra-s1-combo) und einem ACE 2 Pro (Hersteller: [Anycubic](https://www.anycubic.com) ). Andere Modelle, die mit der Anycubic-App kompatibel sind, sollten ebenfalls funktionieren; Feedback ist willkommen.

> \[!WARNUNG] Inoffiziell. Anycubic bietet keine öffentliche API. Der Adapter verwendet dieselben Cloud-Anfragen wie Anycubic Slicer Next und lädt die Anmeldeinformationen und Zertifikate der Anwendung zur Laufzeit aus dem Open-Source-Projekt [anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) . Sollte Anycubic seine Cloud ändern, funktioniert der Adapter möglicherweise nicht mehr.

Der Drucker muss mit der Anycubic-Cloud verbunden sein. Im LAN-Modus ist er nicht erreichbar.

## Installation

Der Adapter befindet sich im **latest**-Repository von ioBroker. Öffnen Sie im Admin "Adapter", suchen Sie nach "anycubic" und installieren Sie ihn (das latest-Repository muss in den Systemeinstellungen ausgewählt sein; der Adapter ist im stabilen Repository noch nicht enthalten).

Voraussetzungen: Node.js 22.19 oder neuer, js-controller 6.0.11 oder neuer, Admin 7.6.20 oder neuer.

## Konfiguration

Die Instanzeinstellungen haben drei Reiter: **Allgemein** (Token und Intervalle), **Benachrichtigungen** (Telegram) und **Rohdaten** (Aufzeichnung zur Fehlersuche). Layout und Texte funktionieren auf dem Desktop und auf dem Smartphone.

### Allgemein

Der Reiter beginnt mit kurzen Hinweisen (nur lesend, Cloud-Verbindung nötig, Token nötig) und einer Schaltfläche zur unten stehenden Token-Anleitung.

| Einstellung             | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Slicer-Token            | Zugriffstoken für Anycubic Slicer Next, siehe unten                                                                                                                                                                                                                                                                                                                                                                               |
| REST-Resynchronisierung | Intervall für die vollständige Resynchronisierung via REST in Minuten (Standardwert 10)                                                                                                                                                                                                                                                                                                                                           |
| Token-Warnung           | Tage vor Ablauf (1–90, Standard 14), wenn `info.tokenExpiring` gesetzt ist: Eine Warnung wird im Protokoll ausgegeben und, falls aktiviert, eine Telegram-Nachricht gesendet; die Prüfung erfolgt stündlich während der Laufzeit. Außerhalb des Warnzeitraums wird die verbleibende Gültigkeit beim Start als Info protokolliert. Darunter wird die verbleibende Gültigkeit des Tokens in Tagen angezeigt (`info.tokenDaysLeft`). |

### Benachrichtigungen

Der Reiter "Benachrichtigungen" sendet Nachrichten über eine Telegram-Instanz. Es wird nichts gesendet, bis eine Telegram-Instanz ausgewählt ist; bis dahin sind die Schalter ausgegraut, zeigen aber bereits ihre Standardwerte an. Jedes Ereignis hat einen eigenen Schalter und wird einmalig gemeldet; die Texte folgen der Systemsprache von ioBroker.

| Ereignis                                                                                                                                                            | Standard |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Druck beendet (Datei, Dauer, verbrauchtes Filament)                                                                                                                 | An       |
| Druck abgebrochen (Datei, Fortschritt)                                                                                                                              | An       |
| Druckfehler (Datei, Meldung des Druckers)                                                                                                                           | An       |
| Druck pausiert, nicht durch den Benutzer (Datei, Grund)                                                                                                             | aus      |
| Token-Problem (keine Verbindung zur Cloud), mit Entwarnung, sobald die Verbindung wieder besteht                                                                    | An       |
| Token läuft bald ab: einmal beim Eintritt in den Warnzeitraum (siehe "Token-Warnung") und erneut 3 Tage vorher, mit dem Ablaufdatum                                 | An       |
| Verbindung zum Drucker während eines Drucks verloren, mit Entwarnung, sobald er wieder erreichbar ist; das Ausschalten des Druckers im Leerlauf wird nicht gemeldet | aus      |

### Rohdaten-Aufzeichnung

Der Reiter "Rohdaten" kann jede Nachricht der Anycubic-Cloud unverändert aufzeichnen. Das hilft bei der Analyse von Fehlern und bei der Unterstützung von Druckermodellen, die der Adapter noch nicht gut kennt (zum Beispiel der Kobra X oder ein zweites ACE).

- Eine Datei pro Tag im Datenordner der Instanz (`iobroker-data/anycubic-cloud.0/raw/`); die neuesten 7 Tage werden aufbewahrt, ältere werden gelöscht. Eine Tagesdatei ist auf 5 MB begrenzt.
- Die Aufzeichnung schaltet sich genau 7 Tage nach dem Einschalten selbst aus; was aufgezeichnet wurde, bleibt erhalten. Mit "Fortlaufend aufzeichnen" läuft sie weiter, und die 7 Tage rotieren fortlaufend.
- Nachrichten werden im Speicher gesammelt und einmal pro Minute geschrieben, sodass die Aufzeichnung nur wenige Schreibzugriffe verursacht, auch auf einem Raspberry Pi mit SD-Karte.
- **Was aufgezeichnet wird:** Druckerstatus und Fehlercodes, Temperaturen, Lüfter, Licht, ACE-Slots (Material, Farbe, Restmenge), Druckfortschritt, Schichten und Zeiten, Firmware- und Slicer-Versionen, WLAN-Signalstärke; zusätzlich die Seriennummer, der Drucker-Schlüssel, Netzwerkadressen sowie die Namen Ihrer Druckdateien und Modelle.
- **Rohdaten herunterladen, anonymisiert** packt die Tage in eine ZIP-Datei (Datum und Uhrzeit im Dateinamen) und entfernt alles Persönliche: Seriennummer, Drucker-Schlüssel, Druckername, Netzwerkadressen, Kontodaten und Links werden gelöscht, Datei- und Modellnamen werden durch neutrale Platzhalter ersetzt (`file1.gcode`, `model1`), Vorschaubilder werden weggelassen, Drucker werden nummeriert (`printer1` …). Was der Drucker tut, bleibt erhalten, denn das braucht die Analyse.
- **Rohdaten herunterladen, vollständig** ist nur dafür gedacht, Ihre eigenen Daten einzusehen. Sie enthält die Seriennummer, den Drucker-Schlüssel, Netzwerkadressen und die Namen Ihrer Dateien und Modelle: bitte niemals veröffentlichen.

Zur Unterstützung: Schalten Sie die Aufzeichnung ein, lassen Sie den Fehler auftreten oder einen Druck laufen, laden Sie dann die anonymisierte Datei herunter und laden Sie sie im [Test-Thread im ioBroker-Forum](https://forum.iobroker.net/topic/85723/) hoch oder hängen Sie sie an ein [GitHub-Issue](https://github.com/hwiedermann/ioBroker.anycubic-cloud/issues/new) mit einer kurzen Beschreibung an.

### Erhalt des Tokens

Anycubic bietet keine API-Anmeldung mit Benutzername und Passwort an. Der Adapter verwendet das Zugriffstoken, das Anycubic Slicer Next nach der Anmeldung speichert. Es ist etwa 90 Tage gültig.

> \[!TIP]
> **Seit Dezember 2026 deutlich einfacher:** Aktuelle Slicer-Versionen (geprüft mit 2.0.0.7) schreiben das Token in ihre Debug-Protokolle. Das aktuelle `get-token.ps1` liest es von dort, daher ist **in den meisten Fällen keine Dump-Datei mehr nötig**: Starten Sie den Slicer, melden Sie sich an, führen Sie das Skript aus und fügen Sie das Token ein. Die Dump-Datei ist nur der Ersatzweg.

Unter Windows erledigt das Skript [`tools/get-token.ps1`](https://github.com/hwiedermann/ioBroker.anycubic-cloud/blob/main/tools/get-token.ps1)
die Arbeit. Es ist nicht Teil des npm-Pakets, laden Sie es von GitHub herunter. Es spricht Deutsch auf einem deutschen
Windows und sonst Englisch.

1. Starten Sie Anycubic Slicer Next und melden Sie sich an (der Drucker muss dort erscheinen).
2. Führen Sie `powershell -ExecutionPolicy Bypass -File .\get-token.ps1` aus (oder klicken Sie mit der rechten Maustaste und wählen Sie "Mit PowerShell ausführen").
3. Das Skript führt Sie durch drei Schritte und fragt nach, wenn es Ihre Mitwirkung braucht:
   - **Token finden:** Das Skript liest zuerst die Slicer-Konfiguration, dann die Debug-Protokolle des Slicers (`%APPDATA%\AnycubicSlicerNext\log\debug_*.log`). Aktuelle Slicer-Versionen (geprüft mit 2.0.0.7) schreiben das Token dort im Klartext, und das Skript übernimmt das neueste Token, das noch gültig ist. Nur wenn beides kein Token enthält, erklärt das Skript, wie eine Dump-Datei erstellt wird (Task-Manager, Reiter "Details", Rechtsklick auf `AnycubicSlicerNext.exe`, "Speicherabbild erstellen"), und wartet darauf. Es findet die Datei in `%TEMP%` und zeigt ihr Alter an: Verwenden Sie nur eine Dump-Datei, die nach Ihrer letzten Anmeldung im Slicer erstellt wurde.
   - **Online prüfen (optional, Enter = ja):** Das Skript meldet sich einmal bei der Anycubic-Cloud an, so wie der Adapter es bei jedem Start tut, damit Sie sofort wissen, ob das Token funktioniert. Dazu lädt es die Zugangsdaten der Slicer-App aus dem PyPI-Paket `anycubic-cloud-api`, genau wie der Adapter. Das Token wird nur an Anycubic gesendet. Können PyPI oder die Cloud nicht erreicht werden, teilt das Skript dies deutlich mit und fragt, ob das Token ungeprüft kopiert werden soll.
   - **Kopieren:** Das Token wird in die Zwischenablage kopiert. Fügen Sie es in die Instanzeinstellungen ein.
4. Wenn Sie eine Dump-Datei erstellt haben, löschen Sie sie anschließend, denn sie enthält Ihre Slicer-Anmeldung.

Das Skript ist nicht signiert, daher fragt Windows möglicherweise nach einer Bestätigung (`Unblock-File .\get-token.ps1` oder
"Weitere Informationen, Trotzdem ausführen"). Es liest große Dump-Dateien (mehrere GB) blockweise ein.

Ohne das Skript: Ältere Slicer-Versionen speichern das Token im Klartext in
`%APPDATA%\AnycubicSlicerNext\AnycubicSlicerNext.conf` (`anycubic_cloud.access_token`). In einer Dump-Datei
ist das Token eine lange Zeichenkette, die mit `eyJ` beginnt und zwei Punkte enthält. Eine Dump-Datei enthält das Token oft mehrfach, teilweise abgeschnitten oder gefolgt von anderen Zeichen; nur eine Kopie, deren letzter Teil (die Signatur) genau 342, 512 oder 683 Zeichen lang ist, ist vollständig.

### Token abgelehnt

Das Protokoll zeigt dann `token exchange rejected` und `info.status` ist `token rejected`; `info.tokenExpiring` ist ebenfalls
gesetzt. Holen Sie sich wie oben beschrieben ein neues Token und nutzen Sie die Online-Prüfung des Skripts.

Im Dezember 2026 wurde dies beim Slicer 2.0.0.7 gemeldet, obwohl das Token nicht abgelaufen war (#49). Die
Ursache war das damalige Token-Skript: Aus einer Dump-Datei dieser Slicer-Version konnte es eine Kopie mit
zusätzlichen Zeichen am Ende auswählen. Laden Sie das aktuelle `tools/get-token.ps1` herunter und führen Sie es erneut aus.

Die Cloud kann auch ein Token ablehnen, das noch nicht abgelaufen ist (im Dezember 2026 beobachtet); auch hier hilft ein frisches Token. `info.tokenCertificate` zeigt das Zertifikat, mit dem das Token signiert ist. Solange das Token abgelehnt wird oder die Verbindung unterbrochen bleibt, wiederholt der Adapter die Warnung stündlich im Protokoll.

## Staaten

Ein Gerät pro Drucker, benannt nach seiner Cloud-ID.

| Zustand                                                        | Beschreibung                                                                                                                                                                                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `status`                                                       | Leerlauf, Herunterladen, Prüfen, Nivellieren, Aufheizen, Drucken, Anhalten, Fortsetzen, Abgeschlossen, Stoppen, Angehalten, Fehler                                                                                             |
| `online`, `busy`, `model`, `firmware`, `firmwareUpdate`        | Druckerinformationen                                                                                                                                                                                                           |
| `unreachable`                                                  | Invertiert zu `online` (Rolle `indicator.maintenance.unreach`), damit vis und iot den Online-Zustand erkennen                                                                                                                  |
| `light`, `lightBrightness`                                     | Kammerlicht (das Hauptlicht; ein zweites Licht vom Typ 3, die Kamera-LED des Kobra 3 V2, wird ignoriert)                                                                                                                       |
| `job.*`                                                        | Datei, Fortschritt, verbleibende und verstrichene Zeit, Schichten, Filament (mm, g, geplant), Start, Ende, Pausengrund                                                                                                         |
| `temperature.*`                                                | Düse und Bett, Strom und Ziel                                                                                                                                                                                                  |
| `fan.*`                                                        | Teilekühlung, Zusatzlüfter und ACE-Lüfter                                                                                                                                                                                      |
| `ace.*`                                                        | Temperatur, Luftfeuchtigkeit, aktiver Schlitz, Trocknung                                                                                                                                                                       |
| `ace.slotN.*`                                                  | Farbe, Material, SKU, verbleibende Menge in %. `manual` ist wahr für Spulen, die von Hand ohne RFID eingegeben wurden; sie haben keinen Restwert. Dasselbe gilt für Drucker, die bei jeder RFID-Spule 0 % melden (Kobra 3 V2). |
| `head.*`, `head.slotN.*`                                       | Nur Kobra X: die vier im Druckkopf eingebauten Kanäle, mit aktivem Slot und denselben Slot-Werten wie beim ACE. Ist ein ACE angeschlossen, ist Kanal 4 der ACE-Zuführung. Wird nur angelegt, wenn der Drucker sie meldet.      |
| `usage.last`, `usage.history`                                  | Verbrauchtes Filament pro Slot für den letzten Druck und die letzten 30 Drucke (JSON)                                                                                                                                          |
| `event.finished`                                               | wahr, wenn ein Druckvorgang abgeschlossen ist, falsch, wenn der nächste beginnt                                                                                                                                                |
| `message.*`                                                    | Letzte Fehlermeldung oder Benachrichtigung vom Drucker                                                                                                                                                                         |
| `ai.*`                                                         | KI-Überwachung des Druckers (aktiviert, Empfindlichkeit), sofern der Drucker sie unterstützt                                                                                                                                   |
| `statistics.*`, `storage.usedPercent`                          | Summen des Druckers (Drucke, Druckzeit, Material) und belegter Speicher                                                                                                                                                        |
| `info.connection`, `info.status`, `info.lastMessage`           | Verbindung zur Cloud, Status des Adapters (z. B. `connected`, `token rejected`), Zeitpunkt der letzten MQTT-Nachricht                                                                                                          |
| `info.messageCounts`                                           | Anzahl der MQTT-Nachrichten pro Typ seit dem Start (JSON), hilft bei der Fehlersuche                                                                                                                                           |
| `info.tokenExpiry`, `info.tokenDaysLeft`, `info.tokenExpiring` | Ablauf des Tokens                                                                                                                                                                                                              |
| `info.rawRecording`, `info.rawSince`                           | Status der Rohdaten-Aufzeichnung (aus / bis … / dauerhaft) und ihr Beginn                                                                                                                                                      |
| `info.tokenCertificate`                                        | Zertifikat (kid), mit dem das Token signiert ist                                                                                                                                                                               |

Der Drucker sendet Temperaturen oft nur, solange die App oder der Slicer geöffnet ist; andernfalls werden die Werte durch den REST-Resync aktualisiert.
Endet ein Druck, während der Adapter offline ist oder neu startet, wird das Ende beim nächsten Resync aus der Projektliste der Cloud übernommen, sodass `status`, `event.finished` und die Nutzung nachgezogen werden. Die Temperatur und Luftfeuchtigkeit des ACE werden ausschließlich über MQTT gelesen: Die REST-Antwort liefert dafür feste Werte.
Auf einem Kobra X folgt der aktive Slot den Filamentwechseln, die der Drucker während eines Drucks meldet. Der eigene Wert der Cloud veraltet während eines Drucks und wird nur verwendet, bis der Drucker einen Wert gemeldet hat. Weitere ACE-Einheiten über die erste hinaus werden noch nicht ausgelesen.

### Nicht unterstützt

- Steuerung des Druckers (Pause, Stopp, Licht, Trocknung). Möglich über die Cloud, aber noch nicht implementiert.
- Kamerabilder. Die Cloud bietet nur einen Livestream, keine Schnappschüsse.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.2 (2026-12-20)

- (hwiedermann) Light: some printers report a second light (Kobra 3 V2: type 3, which switches with the camera, most likely its LED). `light` and `lightBrightness` now follow only the main light; before they switched with the camera. Kobra S1 unchanged
- (hwiedermann) Fans: `fan.auxiliary` and `fan.ace` are also taken from the printer's report about once a minute, because the Kobra 3 V2 sends them only there. A fan message without these values no longer empties them
- (hwiedermann) ACE slots: a printer that reports 0 % for every RFID spool (Kobra 3 V2) has no real measurement, so `remaining` stays empty instead of showing 0 %. As soon as a unit reports a value above 0 (Kobra S1), 0 % is shown as it comes
- (hwiedermann) Raw data: the day file gets a marker line when the recording starts and stops (adapter start or stop, end of the 7 days), so a gap can be told from a quiet time
- (hwiedermann) Dependencies: mqtt 5.17.0

### 0.4.1 (2026-12-15)

- (hwiedermann) Settings page tidied up: the sections of each tab sit in frames, the notifications are split into two columns ("Print" and "Connection and token"), the three notes on the first tab are one info box
- (hwiedermann) The token field is a password field now, so the token no longer shows in plain text (for example on screenshots)
- (hwiedermann) Raw data: the note about the automatic switch-off after 7 days only shows when continuous recording is off
- (hwiedermann) The description in the adapter list names Anycubic printers in general, with ACE Pro and ACE 2 Pro, instead of only the Kobra S1
- (hwiedermann) The news in the update dialog are listed one change per line, also for 0.3.6 to 0.4.0

### 0.4.0 (2026-12-13)

- (hwiedermann) Telegram notifications: new tab "Notifications" with the Telegram instance and one switch per event (print finished, aborted, error, paused not by the user, token problem with all-clear, token expires soon, connection lost during a print with all-clear); texts in all ioBroker languages; nothing is sent without a selected instance
- (hwiedermann) Raw recording: new tab "Raw data" records the cloud messages, one file per day, the newest 7 days kept; switches itself off after 7 days unless "continuous" is set; download as ZIP, anonymized for sharing in the forum or on GitHub (no serial number, keys, network data, file or model names), or complete for your own use; the tab lists what the data contains
- (hwiedermann) Kobra X: the channels built into the print head are read as `head.*` (slots, active slot), also without an ACE; the active slot follows the filament changes reported during a print instead of the value that freezes after the first changes; progress updates without task ID are applied to the running job
- (hwiedermann) The log message for a rejected token now asks for the current `tools/get-token.ps1` from GitHub, since older versions could pick a damaged copy of the token
- (hwiedermann) The token expiry is now checked hourly, not only at start: `info.tokenDaysLeft` and `info.tokenExpiring` stay current and the warning comes even if the adapter runs for weeks; a token that expires while running stops the connection like an expired token at start; outside the warning window the remaining validity is logged once at start as info
- (hwiedermann) Admin: tabs with icons, notes as short lines in normal font size, a prominent button to the token guide, layout for phone and desktop; the remaining validity of the token in days is shown below the token warning, which now goes up to 90 days
- (hwiedermann) New state `<printer>.unreachable` (role `indicator.maintenance.unreach`), the inverse of `online`, so vis and iot detect the printer's online/offline status; the deprecated `online` (role `indicator.reachable`) stays for compatibility (#48)
- (hwiedermann) A print that ends while the adapter is offline or restarting (missed MQTT messages) is now closed on the next poll: the final result is read from the project list, so `status`, `event.finished` and the filament usage catch up instead of the job staying stuck on "printing"
- (hwiedermann) New state `info.tokenCertificate` shows the certificate (kid) the slicer token is signed with; this helps tell a certificate change on the cloud side apart from an expired token
- (hwiedermann) While a rejected/expired token or a long connection loss lasts, the warning with the fix hint is repeated once an hour instead of only once, so it is not missed in the log
- (hwiedermann) `tools/get-token.ps1`: reads the token from the slicer debug logs (`%APPDATA%\AnycubicSlicerNext\log\debug_*.log`), where newer slicer versions write it in clear text, so a dump file is only needed as a fallback; takes the newest still-valid token across all logs
- (hwiedermann) `tools/get-token.ps1`: picks only a complete token (exact signature length); with Slicer 2.0.0.7 it could take a copy with extra characters, which the cloud rejected (#49)
- (hwiedermann) `tools/get-token.ps1`: optional online check of the token, guided steps, German or English by system language, no longer fails on dump files over 2 GB

### 0.3.8 (2026-12-06)

- (hwiedermann) Kobra X: the ACE 2 Pro is read instead of the channels built into the print head (#43)
- (hwiedermann) Target temperatures are no longer cleared by messages that do not contain them (reported for Kobra 3 V2)
- (hwiedermann) A token rejected by the cloud is reported clearly (log error, `info.status` = `token rejected`, `info.tokenExpiring`), also while running: after 15 min without MQTT connection the login is checked
- (hwiedermann) `tools/get-token.ps1` reads large dump files block by block instead of running out of memory, and picks the complete token if a dump holds cut-off copies

### 0.3.7 (2026-10-31)

- (hwiedermann) Printer IDs from the cloud are restricted to letters, digits, `-` and `_`, every other character becomes `_`
- (hwiedermann) Adapter requires Node.js >= 22.19.0 now

### 0.3.6 (2026-10-27)

- (hwiedermann) Requests to the Anycubic cloud and to PyPI time out after 30 s instead of waiting indefinitely
- (hwiedermann) Printer IDs from the cloud are cleaned of forbidden characters before they are used as object IDs

### 0.3.5 (2026-10-08)

- (hwiedermann) ACE humidity no longer jumps to a fixed cloud value (e.g. 22 %) with every REST resync, only MQTT reports the real value

## License

GPL-3.0-or-later, see [LICENSE](LICENSE) and [COPYING](COPYING). Based on findings of the
[anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) project (GPL-3.0).

Copyright (c) 2026 Hendrik <iobroker@hwiedermann.de>
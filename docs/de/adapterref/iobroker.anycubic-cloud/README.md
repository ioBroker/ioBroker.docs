---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.anycubic-cloud/README.md
title: ioBroker.anycubic-cloud
hash: bdxLVRCADofzo/dugLu/UpDg6J7k9j8r33gYcl7kQF4=
---
# ioBroker.anycubic-cloud

![NPM-Version](https://img.shields.io/npm/v/iobroker.anycubic-cloud.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.anycubic-cloud.svg)
![Testen und Release](https://github.com/hwiedermann/ioBroker.anycubic-cloud/actions/workflows/test-and-release.yml/badge.svg)

[Deutsche Anleitung](docs/de/README.md)

## Beschreibung

Liest den Status von Anycubic 3D-Druckern und der ACE Pro Filamentbox aus der Anycubic Cloud: Druckauftrag, Temperaturen, Lüfter, ACE-Steckplätze und das pro Steckplatz verwendete Filament. Der Adapter ist schreibgeschützt und sendet keine Befehle an den Drucker.

Getestet mit einem [Kobra S1](https://www.anycubic.com/products/kobra-s1-combo) und einem ACE 2 Pro (Hersteller: [Anycubic](https://www.anycubic.com) ). Andere Modelle, die mit der Anycubic-App kompatibel sind, sollten ebenfalls funktionieren; Feedback ist willkommen.

> \[!WARNUNG] Inoffiziell. Anycubic bietet keine öffentliche API. Der Adapter verwendet dieselben Cloud-Anfragen wie Anycubic Slicer Next und lädt die Anmeldeinformationen und Zertifikate der Anwendung zur Laufzeit aus dem Open-Source-Projekt [anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) . Sollte Anycubic seine Cloud ändern, funktioniert der Adapter möglicherweise nicht mehr.

Der Drucker muss mit der Anycubic-Cloud verbunden sein. Im LAN-Modus ist er nicht erreichbar.

## Installation

Der Adapter ist noch nicht im ioBroker-Repository enthalten. Installieren Sie ihn über npm:

```bash
iobroker url iobroker.anycubic-cloud
```

Voraussetzungen: Node.js 22.19 oder neuer, js-controller 6.0.11 oder neuer, Admin 7.6.20 oder neuer.

## Konfiguration

| Einstellung             | Beschreibung                                                                            |
| ----------------------- | --------------------------------------------------------------------------------------- |
| Slicer-Token            | Zugriffstoken für Anycubic Slicer Next, siehe unten                                     |
| REST-Resynchronisierung | Intervall für die vollständige Resynchronisierung via REST in Minuten (Standardwert 10) |
| Token-Warnung           | Tage vor Ablauf, wenn `info.tokenExpiring` ist eingestellt (Standardwert 14)            |

### Erhalt des Tokens

Anycubic bietet keine API-Anmeldung mit Benutzername und Passwort an. Der Adapter verwendet das Zugriffstoken, das Anycubic Slicer Next nach der Anmeldung speichert. Es ist etwa 90 Tage gültig.

Unter Windows erledigt das Skript [`tools/get-token.ps1`](https://github.com/hwiedermann/ioBroker.anycubic-cloud/blob/main/tools/get-token.ps1)
die Arbeit. Es ist nicht Teil des npm-Pakets, laden Sie es von GitHub herunter. Es spricht Deutsch auf einem deutschen
Windows und sonst Englisch.

1. Starten Sie Anycubic Slicer Next und melden Sie sich an (der Drucker muss dort erscheinen).
2. Führen Sie `powershell -ExecutionPolicy Bypass -File .\get-token.ps1` aus (oder klicken Sie mit der rechten Maustaste und wählen Sie "Mit PowerShell ausführen").
3. Das Skript führt Sie durch drei Schritte und fragt nach, wenn es Ihre Mitwirkung braucht:
   - **Token finden:** Das Skript liest die Konfiguration des Slicers. Neuere Slicer-Versionen verschlüsseln sie; dann erklärt das Skript, wie Sie eine Dump-Datei erstellen (Task-Manager, Registerkarte "Details", Rechtsklick auf
     `AnycubicSlicerNext.exe`, "Abbilddatei erstellen") und wartet darauf. Es findet die Datei in `%TEMP%` und
     zeigt ihr Alter an: Verwenden Sie nur eine Dump-Datei, die nach Ihrer letzten Anmeldung im Slicer erstellt wurde.
   - **Online prüfen (optional, Enter = ja):** Das Skript meldet sich einmal bei der Anycubic-Cloud an, so wie der Adapter es bei jedem Start tut, damit Sie sofort wissen, ob das Token funktioniert. Dazu lädt es die Zugangsdaten der Slicer-App aus dem PyPI-Paket `anycubic-cloud-api`, genau wie der Adapter. Das Token wird nur an Anycubic gesendet. Können PyPI oder die Cloud nicht erreicht werden, teilt das Skript dies deutlich mit und fragt, ob das Token ungeprüft kopiert werden soll.
   - **Kopieren:** Das Token wird in die Zwischenablage kopiert. Fügen Sie es in die Instanzeinstellungen ein.
4. Löschen Sie die Dump-Datei anschließend, da sie Ihre Slicer-Anmeldung enthält.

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

## Staaten

Ein Gerät pro Drucker, benannt nach seiner Cloud-ID.

| Zustand                                                        | Beschreibung                                                                                                                                                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `status`                                                       | Leerlauf, Herunterladen, Prüfen, Nivellieren, Aufheizen, Drucken, Anhalten, Fortsetzen, Abgeschlossen, Stoppen, Angehalten, Fehler                                      |
| `online`, `busy`, `model`, `firmware`, `firmwareUpdate`        | Druckerinformationen                                                                                                                                                    |
| `light`, `lightBrightness`                                     | Kammerlicht                                                                                                                                                             |
| `job.*`                                                        | Datei, Fortschritt, verbleibende und verstrichene Zeit, Schichten, Filament (mm, g, geplant), Start, Ende, Pausengrund                                                  |
| `temperature.*`                                                | Düse und Bett, Strom und Ziel                                                                                                                                           |
| `fan.*`                                                        | Teilekühlung, Zusatzlüfter und ACE-Lüfter                                                                                                                               |
| `ace.*`                                                        | Temperatur, Luftfeuchtigkeit, aktiver Schlitz, Trocknung                                                                                                                |
| `ace.slotN.*`                                                  | Farbe, Material, Artikelnummer, Restbetrag in %. `manual` Dies trifft auch auf Spulen zu, die ohne RFID-Chip manuell eingegeben wurden; sie haben keinen Restwert mehr. |
| `usage.last`, `usage.history`                                  | Verbrauchtes Filament pro Slot für den letzten Druck und die letzten 30 Drucke (JSON)                                                                                   |
| `event.finished`                                               | wahr, wenn ein Druckvorgang abgeschlossen ist, falsch, wenn der nächste beginnt                                                                                         |
| `message.*`                                                    | Letzte Fehlermeldung oder Benachrichtigung vom Drucker                                                                                                                  |
| `info.tokenExpiry`, `info.tokenDaysLeft`, `info.tokenExpiring` | Ablauf des Tokens                                                                                                                                                       |

Der Drucker sendet Temperaturdaten häufig nur, solange die App oder der Slicer geöffnet ist; andernfalls werden die Werte durch die REST-Synchronisierung aktualisiert. Die ACE-Temperatur und -Luftfeuchtigkeit werden ausschließlich über MQTT abgerufen: Die REST-Antwort liefert hierfür feste Werte.

### Nicht unterstützt

- Steuerung des Druckers (Pause, Stopp, Licht, Trocknung). Möglich über die Cloud, aber noch nicht implementiert.
- Kamerabilder. Die Cloud bietet nur einen Livestream, keine Schnappschüsse.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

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

### 0.3.4 (2026-10-08)

- (hwiedermann) ACE temperature no longer drops to a fixed cloud value (e.g. 30 °C) with every REST resync, only MQTT reports the real value
- (hwiedermann) Printer is shown online again right after waking up from sleep (`lastWill/onlineReport` with state `online`)

## License

GPL-3.0-or-later, see [LICENSE](LICENSE) and [COPYING](COPYING). Based on findings of the
[anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) project (GPL-3.0).

Copyright (c) 2026 Hendrik <iobroker@hwiedermann.de>
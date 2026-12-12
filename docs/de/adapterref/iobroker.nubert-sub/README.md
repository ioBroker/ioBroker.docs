---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.nubert-sub/README.md
title: ioBroker.nubert-sub
hash: SkIfT0qNo0LFUqCqi0o/vdawaZspf5pEPvsE/KNuZyY=
---
![Logo](../../../en/adapterref/iobroker.nubert-sub/admin/nubert-sub.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.nubert-sub.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.nubert-sub.svg)
![Testen und Release](https://github.com/Smallfeuer/ioBroker.nubert-sub/workflows/Test%20and%20Release/badge.svg)

# ioBroker.nubert-sub

Steuerung eines **Nubert X-Sub**-Subwoofers über ioBroker per Bluetooth LE.
Hersteller: [Nubert electronic GmbH](https://www.nubert.de/).

> **Inoffizielles Projekt.** Nicht verbunden mit, empfohlen oder unterstützt von Nubert electronic GmbH.
> „Nubert“ und „X-Sub“ sind Marken ihrer jeweiligen Inhaber und werden hier nur verwendet, um zu beschreiben,
> mit welchem Gerät dieser Adapter funktioniert. Die Nutzung erfolgt auf eigene Gefahr.

**[Deutsche Anleitung](https://github.com/Smallfeuer/ioBroker.nubert-sub/blob/main/docs/de/README.md)**

## Merkmale

| Zustand                          | Typ         | Beschreibung                                                                                  |
| -------------------------------- | ----------- | --------------------------------------------------------------------------------------------- |
| `power`                          | boolean, rw | an (`true`) / Standby (`false`); das Ausschalten weckt zuerst den Subwoofer auf (siehe unten) |
| `level`                          | number, rw  | Pegel in dB, −15 … +6                                                                         |
| `lowpass`                        | number, rw  | Tiefpassfrequenz in Hz, 35 … 140 (Schritte zu 5 Hz)                                           |
| `phase180`                       | boolean, rw | Phase 0° / 180°                                                                               |
| `input`                          | number, rw  | Eingang: `0` = AUX, `1` = Wireless                                                            |
| `autoPower`                      | boolean, rw | Automatisches Einschalten: schaltet sich ein, sobald ein Signal ankommt                       |
| `led`                            | number, rw  | LED-Licht: `0` = normal, `1` = automatisch gedimmt, `2` = automatisch aus                     |
| `roomEq`                         | boolean, ro | Raum-EQ aktiv                                                                                 |
| `refresh`                        | Taste       | Status jetzt auslesen                                                                         |
| `firmware`, `lastReply`, `error` | string, ro  | Diagnose                                                                                      |
| `raw`                            | string, rw  | Rohe Hex-Bytes senden (nur für Experten)                                                      |
| `info.connection`                | boolean, ro | Sub erreichbar (letzte Verbindung erfolgreich) - Instanzstatus grün/rot                       |
| `bleConnected`                   | boolean, ro | BLE-Verbindung gerade geöffnet (nur für einige Sekunden pro Befehl)                           |

**Ausschalten bei automatischer Einschaltung:** Nach etwa 20 Minuten ohne Eingangssignal geht der Subwoofer in den Schlafmodus. Im Schlafmodus ignoriert er einen Ausschaltbefehl (er bestätigt ihn zwar, spielt aber beim nächsten Signal wieder ab) und meldet denselben Status wie "aus". Der Adapter schaltet den Subwoofer daher zuerst ein und etwa 3 s später wieder aus, sofern nicht sein eigener letzter Befehl bereits ausgeschaltet hat. Die LED leuchtet dabei kurz auf.

Der Sub akzeptiert **nur eine BLE-Verbindung**. Der Adapter verbindet sich bei Bedarf und trennt die Verbindung einige
Sekunden nach der letzten Aktivität, sodass die X-Remote-App dazwischen weiterhin genutzt werden kann.
Der Status wird beim Start, direkt nach dem Einschalten und einmal nach dem letzten Befehl ausgelesen (Standard: 60 s).
Es findet kein periodisches Abfragen statt.

## Einrichtungsanleitung

### 1. Anforderungen

- Linux mit **BlueZ** und einem Bluetooth-LE-Adapter (integriert oder USB-Dongle), in einer Entfernung von etwa 10 m zum Sub
- ioBroker mit js-controller ≥ 6, Node.js ≥ 22

Prüfen Sie auf dem ioBroker-Rechner:

```bash
bluetoothctl show        # must list a controller with "Powered: yes"
```

| Plattform                      | Was zu tun                                                                                                                                                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Raspberry Pi OS**            | Meist nichts. Wenn `bluetoothctl show` die Meldung _No default controller available_ ausgibt: `sudo rfkill unblock bluetooth && sudo systemctl enable --now bluetooth`                                                                     |
| **Debian / Ubuntu**            | `sudo apt install bluez && sudo systemctl enable --now bluetooth`                                                                                                                                                                          |
| **Proxmox VM**                 | Reichen Sie den USB-Dongle an die VM durch: `qm set <vmid> -usb1 host=<vendor>:<product>` (IDs von `lsusb` auf dem Host). Verwenden Sie den Dongle nicht gleichzeitig auf dem Host. Installieren Sie in der VM BlueZ wie oben beschrieben. |
| **Docker** _(ungetestet)_      | BlueZ läuft auf dem Host. Binden Sie den System-D-Bus in den Container ein: `-v /run/dbus:/run/dbus:ro`                                                                                                                                    |
| **Proxmox LXC** _(ungetestet)_ | Wie bei Docker: BlueZ auf dem Host, `/run/dbus` per Bind-Mount in den Container einbinden                                                                                                                                                  |

Wenn das Log `org.freedesktop.DBus.Error.AccessDenied` anzeigt, erlauben Sie dem ioBroker-Benutzer die Nutzung von BlueZ:

```bash
sudo usermod -aG bluetooth iobroker
iobroker restart
```

### 2. Adapter installieren

Installieren Sie ihn im ioBroker-Admin: **Adapter** → nach „nubert-sub“ suchen → installieren, anschließend eine Instanz hinzufügen.
(Solange der Adapter neu ist, ist er im Repository „latest“ verfügbar.)

### 3. Konfigurieren

1. Stellen Sie sicher, dass der Sub eingeschaltet ist und die **X-Remote-App nicht verbunden ist** (schließen Sie sie auf dem Telefon).
2. Öffnen Sie die Instanzeinstellungen und drücken Sie **Search sub (10 s)**.
   Die Adresse des nächstgelegenen Nubert-Geräts wird automatisch eingetragen und gespeichert.
3. Alternativ können Sie die Adresse manuell eingeben. Sie finden sie mit `bluetoothctl` → `scan le` → Zeile _nubert X-Sub_.

Weitere Einstellungen: Bluetooth-Adapter (leer = Standard, z. B. `hci1` für einen zweiten Dongle),
Verzögerung beim Zurücklesen des Status, Leerlaufzeit bis zur Trennung.

### 4. Status- und Fehlermeldungen

- **Instanzstatus** („connected to device or service“): grün, solange der Sub erreichbar ist,
  rot nach dem Start oder nachdem ein Befehl nicht verbunden werden konnte (5 Versuche).
- Datenpunkt ** `error` **: Text des letzten Fehlers, nach dem nächsten Erfolg wieder leer.
- **Log**: `error` = Sub oder Bluetooth-Adapter nicht erreichbar, `warn` = einzelner Befehl fehlgeschlagen,
  `info` = Start, Suchergebnisse, Verbindungsaufbau benötigte mehrere Versuche, `debug` = alle gesendeten/empfangenen Bytes.
- Es gibt keinen automatischen Wiederholversuch im Hintergrund; der nächste Befehl oder `refresh` versucht es erneut.

### 5. Fehlerbehebung

| Symptom                                                | Ursache / Abhilfe                                                                                                                                                             |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _sub not reachable (… attempts; …)_                    | Schließen Sie die X-Remote-App (solange sie verbunden ist, ist der Sub unsichtbar), prüfen Sie Stromversorgung und Entfernung.                                                |
| _Search sub_: nichts gefunden                          | Sub ohne Strom, App verbunden oder zu weit entfernt.                                                                                                                          |
| _Bluetooth adapter … not available_                    | Kein Controller: siehe Schritt 1, oder falscher Name im Feld „Bluetooth adapter“.                                                                                             |
| Kernel-Log `command 0x200c tx timeout`, Adapter-Resets | Bekanntes Problem bei Realtek-RTL8761B-Dongles. Der Adapter versucht es erneut; ein Dongle mit einem anderen Chip (Intel, CSR, Broadcom) vermeidet das Problem.               |
| Das Schalten dauert mehrere Sekunden                   | Der erste Verbindungsversuch wurde von BlueZ abgebrochen (`le-connection-abort-by-local`); der Adapter versucht es nach 1 s erneut. Aktivieren Sie das Debug-Log für Details. |

## Protokoll

Die Protokolldetails wurden zu Interoperabilitätszwecken ermittelt. Siehe auch die unabhängigen
Projekte [nubertctl](https://github.com/trougnouf/nubertctl) und
[nubert-bluetooth](https://www.npmjs.com/package/nubert-bluetooth).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.8 (2026-12-05)
- Switching off now also works when the sub is asleep (auto power, no signal): the adapter wakes it first, then switches it off

### 0.4.7 (2026-11-30)
- New states `input` (AUX / Wireless), `autoPower` and `led` (normal / auto dim / auto off)
- Status read-back now also covers input, auto power and LED mode
- Switching on/off waits 5 s after a new connection (the sub sometimes confirmed but ignored an immediate power command)
- Fixed a D-Bus match rule leak (dbus-next never removed its match rules; after about 500 connections BlueZ refused new ones)
- Updated `@iobroker/testing` to 6.3.4, removed the German alias `an` for boolean values

### 0.4.6 (2026-11-18)
- All 11 languages for the name of `info.connection` (object check E6001)
- Timer settings also limited in code (read-back 5 to 600 s, idle 2 to 300 s)
- "Search sub": error text translated via admin i18n instead of an own language switch
- README: link to the manufacturer

### 0.4.5
- Type checking (tsconfig, `npm run check`), admin >= 7.6.20
- Clean shutdown without "delay called" warning
- Dependabot: auto-merge of patch/minor updates after all checks passed
- Older changelog moved to CHANGELOG_OLD.md

### 0.4.3
- Object names in all ioBroker languages; role of `bleConnected` is now `indicator`

### 0.4.2
- Fixes from the ioBroker repository check: adapter timers instead of plain setTimeout, current dependencies, tests with Node.js 26, German guide moved to docs/de

### 0.4.1
- Release via npm trusted publishing (no tokens)

### 0.4.0
- Translations (11 languages), icon, automatic tests, npm release

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Smallfeuer <small@dclu.de>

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
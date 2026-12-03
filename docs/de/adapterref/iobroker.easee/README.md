---
chapters: {"pages":{"en/adapterref/iobroker.easee/README.md":{"title":{"en":"ioBroker.easee"},"content":"en/adapterref/iobroker.easee/README.md"},"en/adapterref/iobroker.easee/docs/bluetooth.md":{"title":{"en":"Bluetooth connection"},"content":"en/adapterref/iobroker.easee/docs/bluetooth.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.easee/README.md
title: ioBroker.easee
hash: weOTWdemWltBenawvu/jXUS66LDzUWEYhgCRFfoPc7E=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.easee.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.easee.svg)
![Anzahl der Installationen (aktuellste)](https://iobroker.live/badges/easee-installed.svg)
![Anzahl der Installationen (stable)](https://iobroker.live/badges/easee-stable.svg)
![NPM](https://nodei.co/npm/iobroker.easee.png?downloads=true)

<img src="admin/Readme.png" alt="Logo" width="538">

# IoBroker.easee
> [!IMPORTANT] > Dieser Adapter kann nicht von GitHub installiert werden

## Easee-Adapter für ioBroker
Adapter zum Verbinden von [Easee Wallboxen](https://easee.com/).

## Anforderungen
- Node.js 22.19.0 oder neuer
- ioBroker js-controller 7.2.2 oder neuer
- ioBroker Admin 8.3.15 oder neuer

## Hilfe
### Verbindungsmodus
Die Cloud ist der Standardverbindungsmodus. Wählen Sie in den Adaptereinstellungen **Easee Cloud** oder **Bluetooth (local)** aus. Der Cloud-Modus verwendet Ihr Easee-Konto. Klicken Sie in den Verbindungseinstellungen des Adapters auf das **+** neben den Easee-Cloud-Zugangsdaten, um direkt ein **Custom login/password**-Zugangsdatum hinzuzufügen. Sie können eines auch unter **Admin Settings → Credentials** hinzufügen. Wählen Sie es aus, speichern Sie die Einstellungen und starten Sie den Adapter neu. Vorhandene Easee-Cloud-Zugangsdaten werden nicht automatisch übernommen. Geben Sie sie in den zentralen Credentials-Einstellungen erneut ein.
Die alten Werte in der Adapterkonfiguration bleiben bis zur ersten erfolgreichen Cloud-Anmeldung erhalten und werden danach gelöscht. Der Bluetooth-Modus verbindet sich direkt mit den Ladegeräten, die im Device Manager auf dem Tab Connection konfiguriert sind. Verwenden Sie ihn, um lokale Ladegeräte hinzuzufügen, zu bearbeiten und zu entfernen. Der Bluetooth-Modus meldet sich nicht bei der Cloud an und wechselt auch nicht automatisch in die Cloud. Geben Sie für jedes Ladegerät die Seriennummer und die Bluetooth-PIN ein (nicht das Passwort Ihres Easee-Kontos). Speichern Sie anschließend die Einstellungen und starten Sie den Adapter neu. Ein optionaler Name dient nur als ioBroker-Bezeichnung. Die PIN wird verschlüsselt in der Adapterkonfiguration gespeichert.

Bluetooth muss auf dem Gerät aktiviert sein, auf dem ioBroker läuft, und ioBroker muss die Nutzung seines Bluetooth-Adapters erlauben. Der Tab **Erweiterte Bluetooth-Funktionen** zeigt den Bluetooth-Status und bietet eine optionale Suche nach Easee-Ladestationen in der Nähe an.
Ein Suchergebnis bestätigt, dass ein Gerät erkannt wurde, garantiert aber keine Verbindung und konfiguriert die Ladestation nicht. Geben Sie die Seriennummer und die Bluetooth-PIN im **Geräte-Manager** ein. Wenn die Verbindung fehlschlägt, prüfen Sie die Reichweite und die Verfügbarkeit der Ladestation und schließen Sie andere Bluetooth-Anwendungen. Der Bluetooth-Modus stellt keine Informationen bereit, die nur in der Cloud verfügbar sind, etwa Standortpreise, Ladesitzungsverlauf oder Details zu Autorisierungstoken. Es werden nur Datenpunkte angezeigt, die vom gewählten Verbindungsmodus unterstützt werden; vom Adapter angelegte Datenpunkte, die nicht unterstützt werden, werden nach dem Moduswechsel entfernt. Informationen zur Einrichtung, Kompatibilität und Fehlerbehebung finden Sie unter [Bluetooth-Anleitung](/#/docs/adapterref/iobroker.easee/docs/bluetooth.md).

### Ladegerätstatus und -steuerung
`<chargerId>.status.chargerOpMode` zeigt den aktuellen Ladezustand an. Der Objektbrowser in Admin kennzeichnet Ladegeräte als online oder offline: im Cloud-Modus mit `<chargerId>.status.isOnline`, im Bluetooth-Modus mit `<chargerId>.info.bluetoothConnection`.

| Wert | Datenpunkt |
| ---: | --- |
| 0 | Offline |
| 1 | Nicht verbunden |
| 2 | Wartet auf den Start |
| 3 | Laden |
| 4 | Pausiert oder abgeschlossen |
| 5 | Fehler |
| 6 | Bereit zum Laden |
| 7 | Warten auf Authentifizierung |
| 8 | Authentifizierung beenden |

Im Cloud-Modus stellt Easee möglicherweise nach einer Ladesitzung ein Autorisierungs-Token in `status.authToken` bereit. Wenn das Token mit einem Schlüssel in Ihrem Easee-Konto übereinstimmt, zeigt `status.authTokenName` den Namen des Schlüsselinhabers an, andernfalls wird `unknown` angezeigt. Beide Zustände bleiben leer, bis ein Token verfügbar ist.

Im Cloud-Modus schreiben Sie einen neuen Namen in `<chargerId>.name`, um ein Ladegerät umzubenennen. Ihr Easee-Konto benötigt die Berechtigung, Ladegeräte am Standort zu ändern.

`config.dynamicCircuitCurrentP1`-`P3` legen das aktuelle Limit für jede Phase fest. Im Cloud-Modus aktualisieren Sie alle Phasenwerte gemeinsam. Der Bluetooth-Modus liest vor dem Anwenden einer Änderung die übrigen Phasenwerte aus und lehnt die Änderung ab, wenn diese nicht verfügbar sind.

Das Abfragen der Cloud-Sitzung erfolgt standardmäßig automatisch. Sie können in Admin für jede Ladestation ein eigenes Intervall festlegen. Sehr kurze Intervalle werden angepasst, um übermäßige Anfragen zu vermeiden.

### Nachrichten für Skripte und KI-Agenten
`sendTo("easee.0", "help", {})` beantwortet eine Beschreibung des Adapters für KI-Agenten (z. B. pi-agent) und Skriptautoren: `{ help, commands }`, wobei `commands` jede Nachricht auflistet, mit `write: true`, falls sie etwas verändert.

## Danksagungen
Dieser Adapter wäre ohne die großartige Arbeit von @Newan (https://github.com/Newan) nicht möglich gewesen, der frühere Versionen dieses Adapters entwickelt hat.

## Spende
[![](https://www.paypalobjects.com/de_DE/DE/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=L55UBQJKJEUJL)

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 4.2.0 (2026-11-29)
- (Voodoo2man) Updated the ioBroker testing dependency to 6.3.4.
- (Voodoo2man) Added automatic Linux BlueZ pairing for configured chargers, including after a configuration restore, and removed their bonds when deleted.

### 4.1.2 (2026-11-28)
- (Voodoo2man) Migrated Easee Cloud login settings to central Credentials; existing users must re-enter them once.
- (Voodoo2man) Raised the minimum supported Admin version to 8.3.15.

### 4.1.1 (2026-11-22)
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 4.1.0 (2026-11-19)
- (Voodoo2man) Added online/offline indicators for chargers in the Admin object browser.
- (Voodoo2man) Improved cleanup of Bluetooth connections that complete while the adapter shuts down.

### 4.0.1 (2026-11-15)
- (Voodoo2man) Fixed repository-checker findings and improved automatic Bluetooth binding selection, timer cleanup, and bounded shutdown handling (up to 10 seconds).
- (Voodoo2man) Limited the displayed charging power to two decimal places in the Device Manager card.

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2025 Newan <info@newan.de>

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
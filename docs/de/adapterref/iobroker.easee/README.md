---
chapters: {"pages":{"en/adapterref/iobroker.easee/README.md":{"title":{"en":"ioBroker.easee"},"content":"en/adapterref/iobroker.easee/README.md"},"en/adapterref/iobroker.easee/docs/bluetooth.md":{"title":{"en":"Bluetooth connection"},"content":"en/adapterref/iobroker.easee/docs/bluetooth.md"},"en/adapterref/iobroker.easee/skills/easee-bluetooth-troubleshooting/SKILL.md":{"title":{"en":"Easee Bluetooth troubleshooting"},"content":"en/adapterref/iobroker.easee/skills/easee-bluetooth-troubleshooting/SKILL.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.easee/README.md
title: ioBroker.easee
hash: H0wZG/7gTfuDeHYj884/MDTqLcYxj108urzEm5WsqPI=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.easee.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.easee.svg)
![Anzahl der Installationen](https://iobroker.live/badges/easee-stable.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/easee-installed.svg)
![Anzahl der Installationen (stabil)](https://iobroker.live/badges/easee-stable.svg)
![NPM](https://nodei.co/npm/iobroker.easee.png?downloads=true)

<img src="admin/Readme.png" alt="Logo" width="538">

# ioBroker.easee

> \[!IMPORTANT] Dieser Adapter kann nicht von GitHub installiert werden.

## EASEE-Adapter für ioBroker

Adapter zum Anschluss [von Easee-Wanddosen](https://easee.com/) .

## Anforderungen

- Node.js 22.19.0 oder neuer
- ioBroker js-controller 7.2.5 oder neuer
- ioBroker Admin 8.3.15 oder neuer

## Helfen

### Verbindungsmodus

Die Cloud ist der Standardverbindungsmodus. Wählen Sie in den Adapter-Einstellungen **Easee Cloud** oder **Bluetooth (lokal)** aus. Der Cloud-Modus verwendet Ihr Easee-Konto. Klicken Sie in den Verbindungseinstellungen des Adapters auf das **+** neben den Easee-Cloud-Zugangsdaten, um direkt ein Credential mit **Benutzerdefinierter Login/Passwort** hinzuzufügen. Sie können eines auch unter **Admin-Einstellungen → Credentials** anlegen. Wählen Sie es aus, speichern Sie die Einstellungen und starten Sie den Adapter neu. Vorhandene Easee-Cloud-Zugangsdaten werden nicht automatisch übernommen; geben Sie sie in den zentralen Credentials-Einstellungen erneut ein. Die alten Werte in der Adapterkonfiguration bleiben erhalten, bis die erste erfolgreiche Cloud-Anmeldung erfolgt, und werden danach gelöscht. Im Bluetooth-Modus verbindet sich der Adapter direkt mit den Ladegeräten, die im Geräte-Manager auf dem Tab Verbindung konfiguriert sind. Verwenden Sie diesen, um lokale Ladegeräte hinzuzufügen, zu bearbeiten und zu entfernen. Der Bluetooth-Modus meldet sich nicht bei der Cloud an und wechselt auch nicht automatisch in die Cloud. Geben Sie für jedes Ladegerät die Seriennummer und die Bluetooth-PIN ein (nicht Ihr Easee-Kontopasswort), speichern Sie die Einstellungen und starten Sie den Adapter neu. Ein optionaler Name ist nur eine ioBroker-Bezeichnung. Die PIN wird verschlüsselt in der Adapterkonfiguration gespeichert. Der Tab Verbindung speichert für jeden Verbindungsmodus ein eigenes Abfrageintervall (10 bis 86.400 Sekunden; Standard: 30 Sekunden). Bluetooth übernimmt das Cloud-Intervall nicht; bestehende Bluetooth-Installationen verwenden 30 Sekunden, bis ein Bluetooth-Intervall gespeichert wird.

Bluetooth muss auf dem Gerät aktiviert sein, auf dem ioBroker läuft, und ioBroker muss die Berechtigung haben, den Bluetooth-Adapter dieses Geräts zu verwenden. Der Reiter **Erweiterte Bluetooth-Funktionen** zeigt den Bluetooth-Status und bietet eine optionale Suche nach Easee-Ladestationen in der Nähe. Ein Suchergebnis bestätigt, dass ein Gerät erkannt wurde, garantiert aber weder eine Verbindung noch eine Konfiguration der Ladestation. Geben Sie deren Seriennummer und Bluetooth-PIN im Geräte-Manager ein. Wenn die Verbindung fehlschlägt, prüfen Sie die Reichweite und die Verfügbarkeit der Ladestation und schließen Sie andere Bluetooth-Clients. Der Bluetooth-Modus stellt keine Informationen bereit, die nur in der Cloud verfügbar sind, etwa Strompreise des Standorts, Ladehistorie oder Details zu Autorisierungstoken. Es werden nur Datenpunkte angezeigt, die vom gewählten Verbindungsmodus unterstützt werden. Vom Adapter erstellte Datenpunkte, die im neuen Modus nicht unterstützt werden, werden nach dem Moduswechsel entfernt. Die Einrichtung, Kompatibilität und Fehlerbehebung finden Sie im [Bluetooth-Leitfaden](/#/docs/adapterref/iobroker.easee/docs/bluetooth.md).

Wenn andere Adapter auf demselben Host ebenfalls Bluetooth verwenden, kann der Adapter den Controller gemeinsam nutzen, indem er ihn über den Adapter [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) anspricht, statt ihn selbst zu öffnen. Wählen Sie dazu auf dem Tab **Erweiterte Bluetooth-Funktionen** als Bluetooth-Verbindungsmethode **Über ble-gateway-Adapter** und wählen Sie die Gateway-Instanz aus. **Automatisch** bevorzugt ein aktiviertes Gateway mit einem lokalen Bluetooth-Controller auf demselben Host und wartet, falls es vorübergehend offline ist; andernfalls wird die übliche plattformspezifische Anbindung verwendet. Bei mehreren geeigneten Gateways wählen Sie die bevorzugte Instanz aus und behalten dabei die Einstellung Automatisch bei. Für eine zuverlässige vollständige GATT-Erkennung verwenden Sie ble-gateway 0.5.1 oder neuer. Dauerhaftes BlueZ-Bonding erfordert ble-gateway 0.6.0 oder neuer, wobei `enableBonding` **Dauerhaftes BLE-Bonding aktivieren** in den Gateway-Einstellungen eingeschaltet sein muss (standardmäßig ausgeschaltet). Ein belegtes oder nicht unterstütztes Gateway-Bonding verhindert keinen gewöhnlichen GATT-Verbindungsversuch. Was dies für Easee-Ladegeräte bedeutet, erfahren Sie unter [Bluetooth über ble-gateway](/#/docs/adapterref/iobroker.easee/docs/bluetooth.md#bluetooth-through-ble-gateway).

### Ladestatus und Bedienelemente

`<chargerId>.status.chargerOpMode` zeigt den aktuellen Ladezustand an. Der Objektbrowser des Admins kennzeichnet Ladegeräte im Cloud-Modus mit `<chargerId>.status.isOnline` als online oder offline, im Bluetooth-Modus mit `<chargerId>.info.bluetoothConnection`. Die Bluetooth-Instanz meldet nur dann verbunden (`info.connection`), wenn mindestens ein Ladegerät konfiguriert ist und alle konfigurierten Ladegeräte verbunden sind. Der Cloud-Modus stellt außerdem `<chargerId>.status.unreach` bereit, das das Gegenteil von `isOnline` ist (`true`, wenn das Ladegerät offline oder nicht erreichbar ist).

| Wert | Zustand                       |
| ---: | ----------------------------- |
|    0 | Offline                       |
|    1 | Getrennt                      |
|    2 | Warten auf den Start          |
|    3 | Laden                         |
|    4 | Angehalten oder abgeschlossen |
|    5 | Fehler                        |
|    6 | Bereit zum Aufladen           |
|    7 | Warten auf Authentifizierung  |
|    8 | Authentifizierung beenden     |

Im Cloud-Modus kann Easee nach einer Ladesitzung ein Autorisierungstoken bereitstellen. `status.authToken` Wenn das Token mit einem Schlüssel in Ihrem Easee-Konto übereinstimmt, `status.authTokenName` zeigt den Namen des Schlüsselbesitzers an; andernfalls zeigt es `unknown` Beide Zustände bleiben so lange leer, bis ein Token verfügbar ist.

Im Cloud-Modus einen neuen Namen eingeben `<chargerId>.name` Um ein Ladegerät umzubenennen, benötigen Sie in Ihrem Easee-Konto die Berechtigung, Ladegeräte auf der Website zu ändern.

`config.dynamicCircuitCurrentP1` –`P3` Legen Sie für jede Phase den aktuellen Grenzwert fest. Im Cloud-Modus werden alle Phasenwerte gleichzeitig aktualisiert. Im Bluetooth-Modus werden die anderen Phasenwerte vor der Anwendung einer Änderung ausgelesen und diese verworfen, falls diese nicht verfügbar sind.

Die Abfrage der Cloud-Sitzung erfolgt standardmäßig automatisch. Sie können im Adminbereich für jedes Ladegerät ein separates Intervall festlegen; sehr kurze Intervalle werden angepasst, um übermäßige Anfragen zu vermeiden.

### Nachrichten für Skripte und KI-Agenten

`sendTo("easee.0", "help", {})` liefert eine Beschreibung des Adapters für KI-Agenten (z. B. pi-agent) und Skriptautoren: `{ help, commands }`, wobei `commands` jede Nachricht mit `write: true` auflistet, sofern sie etwas verändert.

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von @Newan ( <https://github.com/Newan> ) nicht möglich gewesen, der frühere Versionen dieses Adapters entwickelt hat.

## Spende

[![](https://www.paypalobjects.com/de_DE/DE/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick\&hosted_button_id=L55UBQJKJEUJL)

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (@Voodoo2man) Avoided failed Bluetooth handshakes by retrying gateway links with an insufficient negotiated MTU.
- (@GermanBluefox) Added "Via ble-gateway adapter" as a Bluetooth connection method: the adapter shares the Bluetooth controller through a ble-gateway instance and then loads neither Noble nor dbus-next. Automatic now prefers an enabled local gateway.
- (@Voodoo2man) Improved gateway connection stability, service discovery validation, notification setup, handshake timing and reconnection after gateway restarts.
- (@Voodoo2man) Added automatic and guided Bluetooth bonding with BlueZ D-Bus and compatible BLE gateways, including administrator-group access and clearer connection diagnostics.
- (@Voodoo2man) Requires js-controller 7.2.5 or newer for authenticated administrator access.

### 4.2.1 (2026-12-12)
- (@Voodoo2man) Added a Cloud-only indicator for chargers that are offline or unreachable.
- (@Voodoo2man) Added a separate poll interval for Bluetooth mode and report the instance as connected only when all configured chargers are connected.

### 4.2.0 (2026-11-29)
- (@Voodoo2man) Updated the ioBroker testing dependency to 6.3.4.
- (@Voodoo2man) Added automatic Linux BlueZ pairing for configured chargers, including after a configuration restore, and removed their bonds when deleted.

### 4.1.2 (2026-11-28)
- (@Voodoo2man) Migrated Easee Cloud login settings to central Credentials; existing users must re-enter them once.
- (@Voodoo2man) Raised the minimum supported Admin version to 8.3.15.

### 4.1.1 (2026-11-22)
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 4.1.0 (2026-11-19)
- (@Voodoo2man) Added online/offline indicators for chargers in the Admin object browser.
- (@Voodoo2man) Improved cleanup of Bluetooth connections that complete while the adapter shuts down.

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
---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.hm-rega/README.md
title: ioBroker HomeMatic ReGaHSS-Adapter
hash: xyEavZNatnmzGMND26nTfPiWTY6usjsU4SNTsLjAP8U=
---
![Logo](../../../en/adapterref/iobroker.hm-rega/admin/homematic.png)

![Anzahl der Installationen](https://iobroker.live/badges/hm-rega-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.hm-rega.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/ioBroker.hm-rega/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/hm-rega/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.hm-rega.svg)

# ioBroker HomeMatic ReGaHSS-Adapter

Verbindet die HomeMatic CCU "Logic Layer" ("ReGaHSS") mit ioBroker.

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Homematic

> Homematic ist das Smart-Home-System von eQ-3. Es steuert viele verschiedene Funktionen in einem Haus oder einer Wohnung mit einfachen oder komplexen Szenarien.

> Die Geräte umfassen Produkte zur Steuerung von Licht, Rollläden und Heizung, Gefahrenmelder, Sicherheitssensoren sowie Produkte zur Messung von Wetterdaten. Die Funkkommunikation vereinfacht die Nachrüstung. In Neubauten können kabelgebundene Buskomponenten verwendet werden.

[Quelle](https://www.eq-3.de/produkte/homematic.html)

## Adapter Homematic ReGaHSS

Dieser Adapter verbindet sich mit der Homematic-Logikschicht „ReGaHSS“ ( **Residential** **Gateway** ). Er synchronisiert Klartextnamen, Systemvariablen, Räume, Funktionen und Programme zwischen Homematic und ioBroker.

Wenn Sie mehr als eine CCU mit ioBroker verbinden möchten, installieren und konfigurieren Sie für jede CCU eine Instanz dieses Adapters.

Zusammen mit diesem Adapter wird auch eine Instanz des Adapters „hm-rpc“ installiert. Konfigurieren und aktivieren Sie diese Instanz zuerst.

Eine Instanz dieses Adapters kann bis zu fünf verschiedene Instanzen des Homematic-RPC-Adapters verwalten. Jeder Dienst benötigt seine eigene RPC-Instanz:

- rfd (Funkdienst der CCU für die Standardkomponenten)
- hs485d (verdrahtet) (für die verdrahteten Buskomponenten)
- CUxD (zusätzliche Software, die eine universelle Schnittstelle bereitstellt)
- Homematic IP (Komponenten mit IP-Unterstützung)
- Virtuelle Geräte

## Zweck

Dieser Adapter hält die HomeMatic CCU-Variablen mit ioBroker synchron und ermöglicht es, HomeMatic CCU-Programme von ioBroker aus zu starten.

Der Adapter kann auch als „Migrationshilfe“ verwendet werden: Sie können Geräte- und Kanalnamen, Räume, Funktionen und Favoriten von der CCU nach ioBroker kopieren. Dies funktioniert nur in eine Richtung. Änderungen in ioBroker werden bei der nächsten Synchronisierung überschrieben. Deaktivieren Sie diese Optionen daher nach der ersten Synchronisierung.

## Anforderungen

- Homematic-Gateway (CCU/CCU2/CCU3 …) **oder** ein Funkmodul mit geeigneter Software (piVCCU, RaspberryMatic oder ähnliches)
- Mindestens eine Instanz des Adapters hm-rpc, die bereits installiert und konfiguriert ist.

## Installation

Installieren Sie eine Instanz des Adapters in der ioBroker-Administrationsoberfläche. Nach Abschluss der Installation öffnet sich das Konfigurationsfenster automatisch.

Erstellen und konfigurieren Sie die Instanz des hm-rpc-Adapters, die zusammen mit diesem Adapter installiert wurde, bevor Sie diesen Adapter konfigurieren. Falls Sie weitere Dienste benötigen, erstellen Sie auch die zusätzlichen hm-rpc-Instanzen.

## Konfiguration

![Auswahlmenü](../../../en/adapterref/iobroker.hm-rega/media/settings-tabs.png)

_Auswahlmenü oben_

Das Auswahlmenü oben ist in drei Bereiche unterteilt:

### Bereich „Allgemeine Einstellungen“

![Allgemeine Einstellungen](../../../en/adapterref/iobroker.hm-rega/media/settings-general.png)

_Allgemeine Einstellungen_

Die Grundeinstellungen werden in diesem Bereich vorgenommen.

Geben Sie die IP-Adresse der CCU ein. Die Liste des Feldes bietet die CCU-Adressen Ihrer hm-rpc-Instanzen an, daher konfigurieren Sie zuerst hm-rpc. Sie können außerdem das Wiederverbindungsintervall ändern (Standard: 30 Sekunden).

![Zuordnung der RPC-Instanzen](../../../en/adapterref/iobroker.hm-rega/media/settings-interfaces.png)

_Zuordnung der RPC-Instanzen_

Aktivieren Sie danach die benötigten Dienste und verbinden Sie jeden Dienst mit der passenden hm-rpc-Instanz. Die Liste bietet nur die hm-rpc-Instanzen mit dem passenden Modul (z. B. das Modul „HomeMatic IP“ für den Dienst HomeMatic IP) und derselben CCU-Adresse an. Falls die Instanz von hm-rega nicht läuft, kann die hm-rpc-Instanz manuell eingegeben werden.

**Umfragen**

Wenn das Polling aktiviert ist, liest der Adapter die ReGaHSS-Daten in regelmäßigen Abständen von der CCU. Das Intervall wird in Sekunden im Feld „Intervall (s)“ eingestellt. Wählen Sie kein zu kurzes Intervall, da zu viele Anfragen die CCU zum Absturz bringen können.

**Auslösen**

Um die Anzahl der Anfragen von ioBroker an die ReGaHSS zu verringern, kann die CCU die Daten auch bei Änderungen senden. Verwenden Sie dafür eine virtuelle Taste der CCU, die in einem CCU-Programm geschaltet wird. Standardmäßig ist dies die Taste `BidCoS-RF.50.PRESS_SHORT` (virtueller Schlüssel 50 der CCU, kurzer Tastendruck), z. B. betätigt durch ein CCU-Programm, wenn sich eine Systemvariable ändert. hm-rpc meldet den Tastendruck, und hm-rega liest anschließend sofort die Systemvariablen und Programme aus.

Der Auslöser kann jeder ioBroker-Datenpunkt sein, entweder als vollständige Datenpunkt-ID eingegeben oder über den Objektauswähler gewählt, z. B. `hm-rpc.0.BidCoS-RF.50.PRESS_SHORT`, ein virtueller Schlüssel des HmIP-RCV oder `0_userdata.0.trigger`. Jede Änderung dieses Datenpunkts (mit oder ohne Bestätigung) startet das Lesen. Die verkürzte Form ohne Instanz (`BidCoS-RF.50.PRESS_SHORT` oder `BidCoS-RF:50.PRESS_SHORT`) wird weiterhin unterstützt: Sie wird an die rfd-Instanz angehängt, wenn sie mit `BidCoS-RF` beginnt, andernfalls an die kabelgebundene Instanz, die aktiviert sein muss.

### Bereich "Synchronisieren"

![Synchronisieren](../../../en/adapterref/iobroker.hm-rega/media/settings-sync.png)

_Synchronisieren_

Hier definieren Sie, welche Informationen von der CCU an ioBroker kopiert werden. Der Adapter erstellt die entsprechenden Objekte und Zustände in ioBroker.

- **DutyCycle**: zeigt den Duty Cycle (in %) an. Er wird beim Start des Adapters gelesen; um ihn regelmäßig zu aktualisieren, setzen Sie daneben das „Intervall (s)“ (0 = keine zyklische Aktualisierung).
- **Variablen**: kopiert die Systemvariablen von der CCU, mit **unsichtbaren Variablen** auch die versteckten (siehe FAQ).
- **Programme** : Kopiert die Programmnamen aus der CCU
- **Namen** : Kopiert die Klartextnamen der Datenpunkte aus der CCU.
- **Favoriten** : Kopiert die Favoriten und listet sie auf.
- **Räume** : Kopiert die Räume und listet sie auf.
- **Funktionen** : Kopiert die Funktionen und listet sie auf.

### Bereich „Zusätzliche Einstellungen“

![Zusätzliche Einstellungen](../../../en/adapterref/iobroker.hm-rega/media/settings-additional.png)

_Zusätzliche Einstellungen_

Hier legen Sie fest, ob https (eine verschlüsselte Verbindung) verwendet werden muss. Wenn https aktiviert ist, müssen Sie den Benutzernamen und das zugehörige Passwort eingeben. Die Ports der ReGaHSS-API („Rega-Port“) und der Weboberfläche werden nur im _Expertenmodus_ angezeigt.

Sobald alle Einstellungen vorgenommen sind, schließen Sie die Konfigurationsseite mit der Schaltfläche „Speichern und schließen“ unterhalb der Einstellungen. Der Adapter wird beendet und die Instanz mit den neuen Werten neu gestartet.

### Beispiel

![Instanz und Signal](../../../en/adapterref/iobroker.hm-rega/media/44785b82964bcdc198565b1681787dc0.png)

_Instanz und Signal_

Die erstellten Instanzen finden Sie im Bereich „ _Instanzen_ von ioBroker“. Links zeigt eine Ampel an, ob der Adapter aktiviert und mit der CCU verbunden ist.

Wenn Sie den Mauszeiger über ein Symbol bewegen, erhalten Sie detaillierte Informationen.

### Objekte des Adapters

Der Bereich _Objekte_ zeigt alle Werte und Informationen, die der Adapter von der CCU liest, in einer Baumstruktur an.

Die Objekte hängen von Ihrer individuellen Installation ab. Deshalb werden hier nur die allgemeinen Objekte beschrieben, die für alle Benutzer gleich sind.

![Ordnerstruktur](../../../en/adapterref/iobroker.hm-rega/media/c24d8382beda4c970093097959080524.png)

_Ordnerstruktur_

Die ersten Ordner (normalerweise eine numerische ID) enthalten die Programme der CCU.

Die Ordner CCU und info enthalten die grundlegenden Informationen des Gateways, einschließlich des Duty Cycle in Prozent (sofern dieser aktiviert ist).

Am Ende werden die im CCU erstellten Variablen aufgelistet.

## Häufig gestellte Fragen

### Welche Alarmzustände werden im Geräteobjekt erstellt?

Staaten, die mit einem `_ALARM` werden vom ReGa-Adapter erstellt, um Servicemeldungen darzustellen. Der Alarm hat drei verschiedene Zustände.

`_NO ALARM_` Das bedeutet, dass für diesen Zustand keine Servicemeldung vorliegt. Sobald eine Servicemeldung erscheint, ändert sich der Zustand. `_ALARM_` Der Zeitpunkt des Alarms auf der CCU wird im Zeitstempel „Zuletzt geändert“ des Status gespeichert (`state.lc`).

Wenn Sie den Status in ioBroker ändern, wird der Alarm auf der CCU bestätigt und die Servicemeldung verschwindet. Der Alarmstatus in ioBroker ändert sich zu `_ACKNOWLEDGED_` Es enthält weiterhin den Zeitpunkt des Alarms im Zeitstempel „Zuletzt geändert“ und den Zeitpunkt der Bestätigung im Zeitstempel des Zustands (`state.ts`).

### Ich besitze einen HomeMatic CCU2/CCU3. Wie kann ich ihn zu den Adaptereinstellungen hinzufügen?

Geben Sie die IP-Adresse Ihrer CCU in den Adaptereinstellungen ein und dann

- Aktivieren Sie "rfd" für die normalen HomeMatic-Geräte.
- Aktivieren Sie „HomeMatic IP“, wenn Sie HomeMatic IP-Geräte verwenden.
- Aktivieren Sie "Virtuelle Geräte", wenn Sie in HomeMatic Gruppen verwenden (z. B. wenn Sie mehrere Thermostate zu einer Gruppe zusammenfassen).

### Ich habe in HomeMatic Räume oder andere Einstellungen geändert, aber die Änderungen sind in ioBroker nicht sichtbar.

Starten Sie die hm-rega-Instanz neu, zum Beispiel mit der Neustart-Schaltfläche von hm-rega.x in der Spalte „Aktionen“ auf der Registerkarte „Instanzen“.

Warten Sie etwa 10 bis 20 Sekunden und überprüfen Sie dann die Registerkarte „Enums“ und die Objekte (`enum.xxx` (Der Expertenmodus muss aktiviert sein.) Falls die Änderungen weiterhin nicht sichtbar sind, starten Sie ioBroker neu. Anschließend sind die Änderungen in ioBroker verfügbar.

### Wie kann ich die versteckten (unsichtbaren) Variablen, beispielsweise des HMIP-PSM, synchronisieren?

Ab Version 2.4.0 können versteckte Variablen synchronisiert werden. Öffnen Sie die Einstellungen von hm-rega. Auf dem Tab „Synchronisieren“ finden Sie die entsprechende Option. `Invisible variables` wenn die Option `variables` ist aktiviert.

### Ich möchte meine eigenen Skripte auf der CCU von ioBroker aus ausführen. Ist das möglich?

Seit Version 2.3.0 können Sie mit dem Befehl Ihre eigenen Skripte auf der CCU ausführen. `sendTo` Die

Beispielsweise können Sie die Betriebszeit Ihrer CCU mit diesem Skript auslesen:

```javascript
const upTimeScript = `
    string stderr;
    string stdout;
    system.Exec("cat /proc/uptime | awk '// { printf $1/3600 }'", &stdout, &stderr);
    WriteLine(stdout);`;

sendTo('hm-rega.0', upTimeScript, res => {
    log(JSON.stringify(res), 'info');
});
```

### Die Weboberfläche meiner CCU verwendet einen anderen Port als die Standard-HTTP/HTTPS-Ports, und es kann keine Verbindung hergestellt werden. Wie kann ich einen anderen Port konfigurieren?

Dies ist ein seltener Fall, daher wird die Einstellung nur im _Expertenmodus_ angezeigt. Aktivieren Sie den Expertenmodus in der Administration, um die Option zu finden. `Web interface port` auf der Registerkarte „Zusätzliche Einstellungen“. Sie können den Port auch in der Befehlszeile ändern:

```bash
iob set hm-rega.0 --webinterfacePort 8765
```

Um wieder die Standardports zu verwenden, geben Sie Folgendes ein: `443` oder `80` gemäß Ihrem Protokoll oder geben Sie Folgendes ein: `0` zur automatischen Auswahl.

### Meine ReGa-API verwendet nicht Port 8181 (HTTPS: 48181). Kann ich den Adapter trotzdem verwenden?

Ja. Aktivieren Sie den _Expertenmodus_ in der Administrationsoberfläche, dann können Sie die Option einstellen. `Rega port` auf der Registerkarte „Zusätzliche Einstellungen“.

Sie können den Port auch in der Befehlszeile ändern: `iob set hm-rega.<instance> --homematicPort <port>`

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 6.3.0 (2026-12-27)
* (@GermanBluefox) The polling trigger can now be any full state ID (#826)
* (@GermanBluefox) Replaced the outdated screenshots of the instance settings in the documentation (#768)
* (@GermanBluefox) Devices whose interface no longer exists on the CCU (e.g. leftovers of deleted CUxD devices) and their channels are skipped: they aborted the script, so no device names, rooms, functions or favorites were read at all (`Cannot parse answer for devices`) (#793, #414)

### 6.2.0 (2026-12-12)
* (@GermanBluefox) Admin >= 7.6.20 is required now
* (@GermanBluefox) Fixed `401 Unauthorized` with HTTPS and CCU authentication: since 6.0.0 the instance settings stored username and password unencrypted, but the adapter decrypted them. They are now encrypted by the admin and decrypted by js-controller (`encryptedNative`), credentials stored unencrypted are encrypted on the next start. If the CCU still answers with 401, enter username and password again (#813)
* (@GermanBluefox) The state values are read again when a datapoint of the CCU delivers an ENUM text like `STATE_NOT_AVAILABLE` (e.g. unused channels of the HmIP-FALMOT-C12): such an answer could not be parsed, so no values were read at all (#673)
* (@GermanBluefox) Names and texts of system variables that contain "nan" or "inf" (e.g. "Finanzen") are no longer corrupted
* (@GermanBluefox) Logic and string system variables get no `min`/`max` anymore, existing ones are cleaned up (#491)
* (@GermanBluefox) Added the Ukrainian translation of the instance settings and adjusted the layout of the settings for very small and very large screens

### 6.1.0 (2026-09-22)
* (iobroker-bot) Adapter requires node.js >= 22.19.0 now.
* (@GermanBluefox) Removed prepare script
* (@GermanBluefox) Merged the English documentation into README.md and removed the docs folder
* (@GermanBluefox) The values of the device datapoints read from the CCU are converted to the type of the hm-rpc state (e.g. `STATE_NOT_AVAILABLE` of an ENUM to its index), values that cannot be converted are not written anymore. This removes the warnings "has to be type number but received type string" (hm-rpc #803, #1342, #1358)
* (@GermanBluefox) If hm-rpc deletes a device (e.g. during a firmware update), the adapter recreates the `*_ALARM` objects of the service messages instead of writing states without objects until the next restart (hm-rpc #1200)
* (@GermanBluefox) Write-only datapoints of hm-rpc, like `SET_STATE` of CUxD devices, do not get a value from the CCU anymore (hm-rpc #803)

### 6.0.0 (2026-08-15)
* (bluefox) migrated the adapter to TypeScript
* (bluefox) migrated the configuration dialog to JSON config (requires admin 6.17.14 or newer)
* (bluefox) the ports of the ReGaHSS API and of the web interface can now be configured in the expert mode
* (bluefox) required js-controller 5.0.19

### 5.1.0 (2024-08-29)
* (@foxriver76) added notification if devices are low on battery

## License
The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>  
Copyright (c) 2014 hobbyquaker

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
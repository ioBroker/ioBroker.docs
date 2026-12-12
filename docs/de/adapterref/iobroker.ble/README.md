---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ble/README.md
title: ioBroker.ble
hash: xChQCE08flKdbJb1QjajwfmFATiqX/pKFNm+aZ1twcQ=
---
![Testen und Release](https://github.com/iobroker-community-adapters/ioBroker.ble/actions/workflows/test-and-release.yml/badge.svg)
![Anzahl der Installationen](https://iobroker.live/badges/ble-stable.svg?break_cache=1)

<img src="admin/ble.png" height="48" />

# ioBroker.ble

Überwachen Sie Bluetooth Low Energy (BLE)-Beacons und protokollieren Sie deren Informationen. Aktuell werden nur die Daten der _beworbenen_ Dienste aufgezeichnet. Mit der nRF Connect App (Dienstdaten-UUIDs) können Sie die beworbenen Dienste überwachen. Das Verbinden und Lesen/Schreiben von Dienstmerkmalen wird in einer zukünftigen Version unterstützt.

## Installation

Dieser Adapter benötigt zusätzliche Bibliotheken zum Kompilieren. Ausführliche Anweisungen finden Sie unter <https://github.com/sandeepmistry/noble#prerequisites> . Auf Raspberry Pi und ähnlichen Geräten sollte dies funktionieren: `sudo apt-get install bluetooth bluez libbluetooth-dev libudev-dev libcap2-bin`

Wenn der Adapter startet, aber keine Verbindung zu Ihrem Bluetooth-Gerät herstellt, überprüfen Sie bitte Folgendes: `info.driverState` Status in ioBroker. Wenn es so ist `unauthorized` Du musst geben `node` zusätzliche Berechtigungen. Unter Linux ist dies ganz einfach wie

```bash
sudo setcap cap_net_raw+eip $(eval readlink -f `which node`)
```

was erfordert `libcap2-bin` muss installiert werden.

## Konfiguration

Wählen Sie zuerst die **Bluetooth-Quelle** aus, von der die BLE-Advertisements stammen:

- **Bluetooth-Adapter dieses Hosts**: Der Adapter scannt selbst. Wählen Sie den **Bluetooth-Adapter** (Dongle) in der Liste aus: Sie zeigt den Namen, die MAC-Adresse und den Bus (USB/UART) jedes Adapters an und markiert einen Adapter, den bereits eine andere Instanz verwendet (⚠, benötigt js-controller 8). Der Adapter wird anhand seiner MAC-Adresse gespeichert, die - anders als die Nummer `hciX` - nach einem Neustart nicht wechselt. Der Adapter meldet den verwendeten Bluetooth-Adapter an js-controller 8, der warnt, wenn er doppelt verwendet wird.
- **Geteilt mit anderen Adaptern (ble-gateway)**: Immer nur ein Programm kann gleichzeitig mit einem Bluetooth-Adapter scannen. Wenn andere Adapter ebenfalls Bluetooth benötigen (z. B. victron-ble, mopeka), installieren Sie den Adapter [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway): Er besitzt den Bluetooth-Adapter und teilt die empfangenen Advertisements mit allen angemeldeten Adaptern. Wählen Sie seine Instanz unter **ble-gateway-Instanz** aus.
- **Scan-Server auf einem anderen Computer**: Ein anderer Computer scannt mit seinem eigenen Bluetooth-Adapter und sendet die Advertisements über das Netzwerk, siehe [Scannen auf einem anderen Computer](#scanning-on-another-computer).

Einstellungen älterer Versionen funktionieren weiterhin: Die Quelle wird aus ihnen abgeleitet. Eine neue Instanz verwendet eine laufende ble-gateway-Instanz desselben Hosts, falls vorhanden.

Wählen Sie unter **Plugins** die Plugins aus, die die Daten Ihrer Geräte dekodieren (siehe unten); sie fügen ihre Dienste selbst hinzu. Plugins, die nicht in der Liste stehen, etwa `mi-flora`, können unter **Weitere Plugins** eingetragen werden. Einstellungen älterer Versionen listen alle Plugins als Text auf: Die Plugins aus der Liste werden dorthin einmalig übernommen. Geben Sie unter **Überwachte Dienste** die UUIDs weiterer beworbener Dienste ein, die Sie aufzeichnen möchten (wie in der App nRF Connect zu finden), oder `*` für alle.

### Geräte

Der Reiter **Geräte** der Einstellungen listet die aufgezeichneten Geräte mit ihrer Signalstärke und ihren Werten auf. Dort können sie umbenannt und gelöscht werden.
**Nach Geräten suchen** empfängt für einige Sekunden alle Geräte in Reichweite - nicht nur die überwachten Dienste - und listet die neuen mit Name, MAC-Adresse, Signalstärke, Diensten, Hersteller und dem Plugin auf, das ihre Daten versteht. Die ausgewählten Geräte werden sofort angelegt; falls nötig, werden ihre Dienste zu den überwachten Diensten hinzugefügt und ihr Plugin wird aktiviert (der Adapter startet dann neu).

### Scannen auf einem anderen Computer

Der Scanprozess des Adapters kann als Server auf einem anderen Computer mit Bluetooth laufen, z. B. einem Raspberry Pi in der Nähe der Geräte. Kopieren Sie [`bin/blerp.js`](https://github.com/iobroker-community-adapters/ioBroker.ble/blob/master/bin/blerp.js) aus diesem Repository auf diesen Computer, installieren Sie daneben die Bluetooth-Bibliothek und starten Sie ihn:

```bash
npm install @stoprocent/noble
node blerp.js --listenPort 8734 --hciDevice 0
```

Wählen Sie dann in den Einstellungen **Scan-Server auf einem anderen Computer** aus und tragen Sie seine Adresse als `host:port` ein, z. B. `192.168.1.20:8734`. Der Adapter sendet die überwachten Dienste an den Server und verbindet sich erneut, wenn die Verbindung abbricht. Server älterer Versionen scannen nach den Diensten ihrer Kommandozeile (`-s fe95 ...`).

## Plugin-System

Der Adapter unterstützt Erweiterungen über Plugins. Diese definieren, welche angebotenen Dienste abgehört werden sollen und wie die Daten übersetzt werden. Die Plugin-Struktur ist in <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/plugin.ts> definiert, und ein Beispiel für ein funktionierendes Plugin finden Sie hier: <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/_default.ts>

Falls Sie ein Gerät besitzen, das speziell kodierte Informationen über Werbung sendet, können Sie gerne einen Pull Request mit einem neuen Plugin dafür erstellen.

### Unterstützte Plugins

- `"xiaomi"` Alle Xiaomi Bluetooth-Sensoren, einschließlich
  - [Pflanzensensor für Flower Care](https://xiaomi-mi.com/sockets-and-sensors/xiaomi-huahuacaocao-flower-care-smart-monitor/)
  - [Mijia Temperatur- und Feuchtigkeitssensor](https://www.banggood.com/Xiaomi-Mijia-Bluetooth-Thermometer-Hygrometer-with-LCD-Screen-Magnetic-Suction-Wall-Stickers-p-1232396.html?cur_warehouse=USA)
  - [Mückenschutzmittel](https://www.aliexpress.com/item/32883859984.html)
- `"mi-flora"` Ursprüngliches Plugin für den Pflanzensensor zur Blumenpflege, jetzt unter folgendem Namen: `"xiaomi"`
- `"ruuvi-tag"` [Ruuvi Tag](https://tag.ruuvi.com/) Multisensor mit Firmware-Versionen v1 und v2. **Ungetestet, bitte geben Sie Feedback!**
- `"bthome"` Sensoren, die das [BTHome](https://bthome.io) -Protokoll verwenden. Dies ist derzeit auf folgende Systeme beschränkt: `v2` Überarbeitung des Protokolls und unterstützt keine verschlüsselten Pakete.

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von @AlCalzone (<https://github.com/alcalzone>) nicht möglich gewesen, der die früheren Versionen dieses Adapters erstellt hat.

## Changelog
<!--
	Placeholder for next release:
	### __WORK IN PROGRESS__
-->
### 1.0.0 (2026-12-11)
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation
- (GermanBluefox) Fixed issues reported by repository checker (#988)
- (GermanBluefox) The advertisements can be received through the [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) adapter, so the bluetooth adapter can be shared with other adapters
- (GermanBluefox) The used Bluetooth adapter (HCI device) is reported to js-controller 8, which warns when it is used twice
- (GermanBluefox) The settings page uses JSON config now; the React page and its dependencies were removed
- (GermanBluefox) Updated dependencies, among them @stoprocent/noble 2, yargs 18, ESLint 10 and TypeScript 6
- (GermanBluefox) The settings start with the Bluetooth source (this host, ble-gateway or a scan server on another computer) and show only the fields it needs
- (GermanBluefox) The Bluetooth adapter is selected from a list with its name, MAC address and bus, and is stored by its MAC address
- (GermanBluefox) The plugins are selected from a list that tells which devices they understand; further ones can be entered as text
- (GermanBluefox) New tab "Devices": lists the recorded devices and scans for new ones in range, which can be added with one click
- (GermanBluefox) The connection to the scan server on another computer is restored after it was lost, and the server scans for the monitored services of the adapter

### 0.14.1 (2025-02-09)
* Fixed compatibility issues with newer OS and Node.js versions (#874)

### 0.14.0 (2023-12-11)
* **BREAKING:** Dropped support for Node.js 16 and below
* Add support for the BTHome v2 protocol (unencrypted packets only)

### 0.13.4 (2023-07-06)
* Very experimental support for scanning on a remote host (#793)
* Another attempt at updating `noble`. Hopefully this version works now...

### 0.13.3 (2023-02-05)
* Updated `noble` again. This should fix the automatic rebuild after Node.js upgrades and the previous performance issues.

## License
The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2025 AlCalzone <d.griesel@gmx.net>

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
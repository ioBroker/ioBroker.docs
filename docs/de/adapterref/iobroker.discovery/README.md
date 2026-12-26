---
chapters: {"pages":{"en/adapterref/iobroker.discovery/README.md":{"title":{"en":"ioBroker Discover Adapter"},"content":"en/adapterref/iobroker.discovery/README.md"},"en/adapterref/iobroker.discovery/DEVELOPMENT.md":{"title":{"en":"Development Guide"},"content":"en/adapterref/iobroker.discovery/DEVELOPMENT.md"},"en/adapterref/iobroker.discovery/doc/en/DEVELOPMENT.md":{"title":{"en":"Extending discovery"},"content":"en/adapterref/iobroker.discovery/doc/en/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.discovery/README.md
title: ioBroker Discover Adapter
hash: KNOnIzNSqFgtzLNKS6shnEQovutPOEgYRV00ONZ5FVk=
---
![Logo](../../../en/adapterref/iobroker.discovery/admin/discovery.png)

![Anzahl der Installationen](https://iobroker.live/badges/discovery-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.discovery.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/iobroker.discovery/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/discovery/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.discovery.svg)

# ioBroker Discover Adapter

**Geräte mit allen bekannten Methoden aufspüren.**

Dies ist ein spezieller Adapter, der versucht, alle vom iobroker-Host aus erreichbaren Geräte zu finden. Aktuell unterstützt er die Erkennung per Ping und UPnP (seriell ist geplant).

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Tatsächlich unterstützt

### Automatisch erkannt

- Agent DVR
- Air-Q
- Android TV / Google TV, inkl. NVIDIA SHIELD (androidtv)
- Autodarts
- Awtrix 3 / Awtrix Light
- Bambu Lab 3D-Drucker
- Beckhoff PLC
- Blackmagic ATEM-Switcher
- BleBox
- Bluetooth-LE-Sensoren: BTHome (z. B. Shelly BLU), Xiaomi MiBeacon, RuuviTag (ble)
- Blustream Präsentationsumschalter, HDBaseT/HDMI-Matrizen und Videowandprozessoren (blustream-mfp)
- Bosch Smart Home
- Bose Soundtouch
- Broadlink
- BSBLan
- CAN-Bus (SocketCAN-Schnittstelle)
- Chromecast
- Creality 3D-Drucker
- CUL / culfw (Seriennummer)
- Daikin Klimaanlage
- deConz
- Denon /Marantz
- Deye Wechselrichter-Datensammler
- DoorBird
- DS18B20 1-Wire-Sensoren
- Dune HD
- e3dc-rscp
- Easee-Ladestationen, über Bluetooth (easee)
- ebus
- ekey
- Elero USB-Transmitter (Serielle 38400)
- Elgato Key Light
- Embryo
- Energiemanager (E.ON/Solarwatt)
- enet (Jung)
- Enigma2 / OpenWebif
- EnOcean-Gateway (Seriennummer 57600)
- Epson-Projektoren mit ESC/VP.net (epson-esc-vp21)
- Epson Stylus PX830
- ESPHome
- evcc
- Faikout / Faikin Klimaanlagen-Module (faikout)
- Fakeroku (Harmonie)
- Feller Zeptrion
- FHEM
- FireTV
- Fregatte
- FRITZ!Box-Sicherheit (fb-guard)
- Fritzdect
- Fronius
- Frontier\_silicon
- Vollständiger Kiosk-Browser
- G-Homa-Stecker
- GoodWe Wechselrichter
- Govee (LAN-API)
- Harmonie
- Heos
- Home Assistant
- HomeKit-Zubehör, das noch nicht gekoppelt ist, über Bluetooth (homekit-controller)
- Homematic CCU (hm-rpc, hm-rega)
- openccu-lite (hm-rpc im openccu-lite-Modus, eine Instanz pro Schnittstelle; in den Einstellungen koppeln)
- Homepilot
- HomeWizard Energie
- Hoymiles HMS Wechselrichter (Hoymiles)
- HP-lio
- Huawei SUN2000 (sun2000, sun2000-modbus)
- Hyperion.NG
- iiyama ProLite-Displays
- IKEA-DIRIGERA-Hub (dirigera)
- InfluxDB
- Iometer
- IPP/IPPS-Netzwerkdrucker (ipp)
- Janitza GridVis
- Jellyfin-Medienserver (jellyfin)
- Keba KeContact P30
- KLF-200
- KNX-IP-Gateways mit Tunneling (knx)
- Kodi
- LaMetric
- LGTV
- Lightify
- Loxone
- Lupusec
- Luxtronik Wärmepumpensteuerung
- MARO Model 1 Espressomaschine (maro)
- Matter (mDNS sowie Geräte, die auf die Inbetriebnahme über Bluetooth warten)
- MAX! Würfel
- MAX! CUL (Seriennummer)
- McLighting
- MegaD
- Mitsubishi Heavy Industries Klimaanlage (WF-RAC)
- Mi Home Smarthome
- Miele
- Miele Cloud-Service
- Miele\@Haushaltsgeräte, lokal (miele-lokal)
- Mikrotik
- MiLight-Brücke (v6)
- Mi-Home-Saugroboter von Xiaomi, Roborock, Dreame und Viomi (mihome-vacuum)
- Möhlenhoff Alpha 2 Fußbodenheizungs-Basisstation (alpha2)
- MPD
- Musiccast
- myDlink
- Mysensors USB/Seriell (9600, 38400, 57600, 115200)
- myvbus
- nanoleaf Lichtpaneele / Leinwand
- Netzwerkwerkzeuge
- NSPanel Lovelace-Benutzeroberfläche
- Nubert-Subwoofer, über Bluetooth (nubert-sub)
- Nuki erweitert
- Nuki2
- Nuss
- Onkyo
- ONVIF-Kameras
- OpenDTU für Hoymiles-Wechselrichter (opendtu, wenn mDNS in OpenDTU aktiviert ist)
- OpenEPaperLink-Access-Points (openepaperlink)
- OpenHAB
- OpenKNX
- OpenWA WhatsApp REST-Server (openwa, auf dem Standardport 2785)
- OPNsense-Firewalls (opnsense, Web-GUI auf dem HTTPS-Port 443)
- pfSense-Firewalls (pfsense, Web-GUI auf dem HTTPS-Port 443)
- Philips Hue
- Pi-hole
- Klingeln
- PlayStation 4 / 5
- Plex
- Proxmox
- Pylontech / Pytes Batterien (Seriennummer 115200)
- Reolink-Kameras
- Resol / VBus
- RFLink (Seriell 57600 Baud)
- Samsung-Fernseher mit Tizen (samsung\_tizen)
- Samsung TV
- Schwörer VentCube
- Shelly
- Siegenia
- Sigenergy
- SIKU / Oxxify Intelligente Belüftung (RV V2 UDP-Protokoll, nur Werks-PIN)
- Sky Q / Sky+HD Set-Top-Boxen (Sky-Fernbedienung)
- SMA SEMP-Gateway (Sunny Home Manager)
- Sma-em
- Smappee
- Intelligente Zählerleseköpfe (SML)
- Snapmaker U1 (snapmaker-u1)
- Solakon ONE
- Solarlog
- Sonnen
- sonnenCharger
- Sonoff / Tasmota
- Sonos
- Sony Bravia
- SQL (MySQL, MSSQL, PostgreSQL)
- SqueezeboxRPC
- Stiebel-Eltron/Tecalor ISG (plus)
- Sungrow-Hybrid-Wechselrichter hinter einem WiNet-S/WiNet-S2-Modul (sungrow-local)
- Synology
- Theben CONEXA 3.0 Smart-Meter-Gateway (conexa)
- TP-Link Tapo
- TR-064
- Trådfri
- UPnP
- ValloxMV
- Victron GX
- VictronCerbo
- Viessmann (via vcontrold)
- Volumio
- WattCycle-Batterien, über Bluetooth (wattcycle)
- Wifilight
- Drahtloser M-Bus (Amber Stick)
- WitMotion-Sensoren: über Bluetooth gefunden, über USB ausgelesen (witmotion)
- WLED
- Yamaha
- Yeelight
- Zigbee-Koordinatoren (Serie)
- Zigbee2MQTT

### Werden als zusätzliche Adapter angeboten

- Wolke
- eCharts (werden angeboten, wenn ein Verlaufsadapter vorhanden ist)
- Verlauf (falls keine SQL- oder InfluxDB-Datenbank gefunden wurde)
- Info (iQontrol)
- IoT
- Jarvis
- JavaScript
- SQL (SQLite)
- Vis 2
- Web

## Wenn der Adapter keine IPs findet ...

Der Adapter pingt das Netzwerk der IP-Adresse des aktuellen Hosts (xyz1..255) an. Zusätzlich werden UPnP und mDNS zur IP-Adresserkennung verwendet.\
&#x20;Falls nicht alle IPs gefunden werden, überprüfen Sie bitte, ob der iobroker-Benutzer ausführen kann. `/bin/ping` Sie können ausführen `sudo setcap cap_net_raw+p /bin/ping` um fehlende Funktionen/Berechtigungen hinzuzufügen.

## Bluetooth

Die Methode **ble** lauscht 30 Sekunden lang, was die Bluetooth-LE-Geräte in der Umgebung des Hosts senden, und schlägt die Adapter für die erkannten Geräte vor - mit deren MAC-Adresse, sofern der Adapter eine speichert.

- Wenn eine Instanz von **ble-gateway** läuft, lauscht der Scan über diese: Das Gateway besitzt den Controller und teilt ihn mit allen Adaptern, die ihn anfordern.
- Andernfalls öffnet der Scan den Controller des Hosts selbst (`hci0` unter Linux) mit dem optionalen Paket `@stoprocent/noble`, in einem eigenen Prozess - jedoch nur dann, wenn kein anderer Adapter diesen Controller belegt, da das Öffnen den Controller unter diesem Adapter zurücksetzt. js-controller 8 führt die Liste, wer ihn belegt; bei einer älteren Version zählen die laufenden Instanzen von ble, mopeka, victron-ble und wattcycle.
- Unter Linux benötigt Node die Capability `cap_net_raw` dafür. Der ioBroker-Installer vergibt sie; nach einem Update von Node.js, das nicht über `iob nodejs-update` erfolgt ist, vergibt `iob fix` sie erneut.
- Die Methode gehört nicht zu den Standardeinstellungen des geplanten Scans. Wählen Sie sie dort aus, wenn Sie sie verwenden möchten.

## Todo

- artnet? (Bluefox)
- B-Control-Em? (Bluefox)
- cul / maxcul (Bluefox)
- Foobar200 (Installateur)
- Fritzbox (ruhr70)
- km200 (frankjoke)
- megaesp (ausHaus)
- modbus (Bluefox)
- mqtt/mqtt-client (Bluefox)
- owfs (Bluefox)
- rpi2 (falls ioBroker auf dem Raspberry Pi läuft)
- rwe-smarthome (PArns)
- s7 (Bluefox)
- Smartmeter (Apollon77)
- unifi (jens-maus)
- Wolf (lächelnder Jack)
- xs1 (frankjoke)

## Instanzeinstellungen

Die Instanz verfügt über einen Einstellungsdialog mit zwei Registerkarten. **Die Registerkarte „Einstellungen“** enthält eine Schaltfläche _„Jetzt scannen“_ , den Live-Status eines laufenden Scans (Fortschritt, gefundene Geräte, vorgeschlagene Adapter) und alle darunter stehenden Informationen; die Registerkarte **„Geräte“** listet die vom letzten Scan gefundenen Geräte auf.

Der Dialog ist neu. Eine Installation, die eingerichtet wurde, bevor er existierte, behält ihn bei. `adminUI.config: "none"` Da js-controller dieses verschachtelte Feld bei einer Aktualisierung nicht übernimmt, werden die Objekte des Adapters beim Start selbst repariert und protokolliert. Sollte die Schaltfläche „Einstellungen“ danach immer noch fehlen, laden Sie die Admin-Seite neu.

## Geplanter Scan

Standardmäßig sucht der Adapter nur, wenn er im Admin-Dialog dazu aufgefordert wird. In den Instanzeinstellungen kann er stattdessen selbstständig suchen: Aktivieren Sie **„Scan nach Zeitintervall ausführen“** , legen Sie das Intervall fest und wählen Sie die zu verwendenden Methoden aus. Wenn Sie keine Methode auswählen, werden alle Methoden verwendet. Fünf Minuten ist das kürzeste zulässige Intervall. Der erste geplante Scan startet zwei Minuten nach dem Start des Adapters, sodass ein Host während des Bootvorgangs nicht gescannt wird.

Ein Scan, der über den Entdeckungsdialog gestartet wird, gewinnt immer – wenn gerade ein Scan läuft, wenn der Timer auslöst, wird dieser Durchgang übersprungen und der nächste erfolgt im regulären Intervall.

## Geräte im Objektbaum

Nach jedem abgeschlossenen Scan wird unten angezeigt, was gefunden wurde. `discovery.0.devices`, ein Kanal pro Gerät:

| Zustand     | Bedeutung                                                         |
| ----------- | ----------------------------------------------------------------- |
| `address`   | IP-Adresse, serielle Schnittstelle oder MAC-Adresse (Bluetooth)   |
| `name`      | Hostname, mDNS-Name oder was auch immer das Gerät angekündigt hat |
| `type`      | Wie es gefunden wurde: `ip`, `upnp`, `mdns`, `serial`, `ble`, ... |
| `source`    | Die Methode, die dies gemeldet hat                                |
| `suggested` | Die Adapter, die dieses Gerät erkannten                           |
| `lastSeen`  | Zeitpunkt des Scans, der es gefunden hat                          |

`discovery.0.lastScan` Speichert den Zeitpunkt des letzten abgeschlossenen Scans. Die Baumstruktur zeigt diesen Scan und nicht den Verlauf: Geräte, die nicht wieder auftauchen, werden entfernt, sodass keine veralteten Daten zurückbleiben. Das vollständige Ergebnis, einschließlich der vorgeschlagenen Instanzkonfigurationen, bleibt an seinem ursprünglichen Ort. `system.discovery` Objekt.

## Entwicklung

Ihr Gerät wurde nicht gefunden? Wie Sie die Erkennung für einen Adapter hinzufügen, ist in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.discovery/DEVELOPMENT.md) beschrieben.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 5.10.1 (2026-12-21)
* (brewtalist) Detect the MARO Model 1 espresso machine from its `_maro._tcp` mDNS announcement, confirmed by a TLS handshake against the MARO Root CA, and propose one maro instance per machine with its address filled in - the API token is entered in the instance settings

### 5.10.0 (2026-12-17)
* (hacki11) Discover Mitsubishi Heavy Industries WF-RAC units via `_beaver._tcp` and add them to new or existing mhi-wfrac device lists
* (AlanSRU) Detect OPNsense firewalls from the login page of their web GUI (https on port 443, title and theme path) and propose an opnsense instance with the address filled in, switched off until the API key is entered in its settings. A firewall answering on several addresses (CARP VIPs) is proposed once, recognised by its certificate
* (AlanSRU) Detect pfSense firewalls from the login page of their web GUI (https on port 443, the pfSense script and login form) and propose a pfsense instance with the address filled in, switched off until the REST API package is installed and the API key is entered in its settings. A firewall answering on several addresses (CARP VIPs) is proposed once, recognised by its certificate
* (ThorstenBoettler) Detect OpenWA WhatsApp REST servers from their public, read-only `GET /api/health/ready` answer on port 2785 and propose the openwa adapter with the server URL filled in - the session is asked in the dialog, the API key is entered in the instance settings
* (GermanBluefox) KNX: find the gateways with a KNXnet/IP search request to 224.0.23.12, as openknx does, instead of a connect request to 255.255.255.255 - Linux refused that with `EACCES` on every scan, and where it went out it would have opened a tunnel on every gateway. The detection had been switched off by an early callback and proposes knx instances again, one per gateway that offers tunnelling (#504)

### 5.9.0 (2026-12-17)
* (GermanBluefox) Detect vacuum robots of Xiaomi, Roborock, Dreame and Viomi from their `_miio._udp` mDNS announcement and propose one mihome-vacuum instance per robot, with address and model filled in - the token comes from the Xiaomi Cloud login in the instance settings
* (GermanBluefox) Detect Samsung TVs with Tizen (2016 and newer) from their Samsung UPnP answer, confirmed with a read-only `GET /api/v2/` on port 8001, and propose one samsung_tizen instance per TV with address, protocol, port and MAC address filled in - pairing is done in the instance settings

### 5.8.0 (2026-12-12)
* (Flyor) Detect FRITZ!Box routers from their UPnP description and propose the fb-guard adapter, with the address filled in
* (ChristianPeymann) Detect Theben CONEXA 3.0 gateways via their HTTPS/Digest fingerprint and propose a conexa instance with the gateway address prefilled
* (Azador) Detect Epson projectors from their answer to the ESC/VP.net connect request on port 3629 and propose one epson-esc-vp21 instance per projector
* (@slimline33) Detect OpenEPaperLink access points from a read-only `GET /sysinfo` on port 80 (they announce nothing via mDNS or SSDP) and propose one openepaperlink instance with the access points in `native.aps`
* (typhosj) Detect the IKEA DIRIGERA hub from its `_ihsp._tcp` mDNS announcement and propose one dirigera instance per hub, with its address filled in - pairing is done in the instance settings

### 5.7.0 (2026-12-12)
* (typhosj) Detect GoodWe inverters with the WiFi/LAN dongle 2.0 over Modbus TCP (port 502) when they stay silent on UDP 8899 (#527)
* (GermanBluefox) New discovery method "ble": it listens 30 s to Bluetooth LE advertisements - through ble-gateway if one runs, else with the controller of the host when no other adapter holds it - and proposes ble (BTHome, Xiaomi, RuuviTag), wattcycle, homekit-controller, matter, easee, nubert-sub and witmotion for the devices it recognises
* (GermanBluefox) Victron Cerbo GX: the address is proposed in `mqttHost`, where the adapter reads it, and a configured instance is recognised - it was `host`, so an existing instance got a second proposal
* (GermanBluefox) A Shelly the user renamed is recognised whichever name it announces first: it answers with the given name and with its original `shelly...` one side by side, and only the first was looked at
* (GermanBluefox) No more "extension" of a configured shelly, esphome, wled, sonoff, ipp, ... instance with every device the scan found: these adapters find their devices themselves, and applying it changed nothing - it only stood in the list and in the badge of the discovery button. A Matter device waiting to be commissioned is still offered next to a configured matter instance
* (GermanBluefox) The device table names the proposed adapter for every device of a shared proposal (shelly, esphome, wled, sonoff, matter, the Bluetooth devices, ...) - it did only for the first one, the further devices were listed in the proposal but showed none
* (GermanBluefox) The number of devices found is written once more at the end of the search, so that a method that reports its devices only at its end (ble) is not shown with none
* (GermanBluefox) Updated packages, among them node-ssdp 6: the UPnP search runs with one client now, which also receives the announcements on port 1900, and ends with a warning when that port cannot be bound

## License

The MIT License (MIT)

Copyright (c) 2017-2026, Denis Haev ak Bluefox <dogafox@gmail.com>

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
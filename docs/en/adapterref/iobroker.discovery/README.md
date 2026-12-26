---
chapters: {"pages":{"en/adapterref/iobroker.discovery/README.md":{"title":{"en":"ioBroker Discover Adapter"},"content":"en/adapterref/iobroker.discovery/README.md"},"en/adapterref/iobroker.discovery/DEVELOPMENT.md":{"title":{"en":"Development Guide"},"content":"en/adapterref/iobroker.discovery/DEVELOPMENT.md"},"en/adapterref/iobroker.discovery/doc/en/DEVELOPMENT.md":{"title":{"en":"Extending discovery"},"content":"en/adapterref/iobroker.discovery/doc/en/DEVELOPMENT.md"}}}
---
![Logo](admin/discovery.png)
# ioBroker Discover Adapter

![Number of Installations](http://iobroker.live/badges/discovery-installed.svg)
![Number of Installations](http://iobroker.live/badges/discovery-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.discovery.svg)](https://www.npmjs.com/package/iobroker.discovery)

![Test and Release](https://github.com/ioBroker/iobroker.discovery/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/discovery/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.discovery.svg)](https://www.npmjs.com/package/iobroker.discovery)
**Detect devices with all known methods.**

This is a special adapter that tries to find all possible devices that can be reachable from the iobroker host.
Just now it can detect via ping, UPnP (serial planned).

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** 
For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Actually supported

### Automatically Discovered

- Agent DVR
- Air-Q
- Android TV / Google TV, incl. NVIDIA SHIELD (androidtv)
- Autodarts
- Awtrix 3 / Awtrix Light
- Bambu Lab 3D printers
- Beckhoff PLC
- Blackmagic ATEM switchers
- BleBox
- Bluetooth LE sensors: BTHome (e.g. Shelly BLU), Xiaomi MiBeacon, RuuviTag (ble)
- Blustream presentation switchers, HDBaseT/HDMI matrices and video-wall processors (blustream-mfp)
- Bosch Smart Home
- Bose Soundtouch
- Broadlink
- BSBLan
- CAN bus (SocketCAN interface)
- Chromecast
- Creality 3D printers
- CUL / culfw (Serial)
- Daikin climate control
- deConz
- Denon /Marantz
- Deye inverter data collector
- DoorBird
- DS18B20 1-Wire sensors
- Dune HD
- e3dc-rscp
- Easee chargers, over Bluetooth (easee)
- ebus
- ekey
- Elero USB Transmitter (Serial 38400)
- Elgato Key Light
- Emby
- energymanager (E.ON/Solarwatt)
- enet (Jung)
- Enigma2 / OpenWebif
- EnOcean gateway (Serial 57600)
- Epson projectors with ESC/VP.net (epson-esc-vp21)
- Epson Stylus PX830
- ESPHome
- evcc
- Faikout / Faikin air-conditioner modules (faikout)
- Fakeroku (harmony)
- Feller zeptrion
- FHEM
- FireTV
- Frigate
- FRITZ!Box security (fb-guard)
- Fritzdect
- Fronius
- Frontier_silicon
- Fully Kiosk Browser
- G-Homa plugs
- GoodWe inverters
- Govee (LAN API)
- Harmony
- Heos
- Home Assistant
- HomeKit accessories that are not paired yet, over Bluetooth (homekit-controller)
- Homematic CCU (hm-rpc, hm-rega)
- openccu-lite (hm-rpc in openccu-lite mode, one instance per interface; pair it in its settings)
- Homepilot
- HomeWizard Energy
- Hoymiles HMS inverters (hoymiles)
- HP-lio
- Huawei SUN2000 (sun2000, sun2000-modbus)
- Hyperion.NG
- iiyama ProLite displays
- IKEA DIRIGERA hub (dirigera)
- InfluxDB
- IOmeter
- IPP/IPPS network printers (ipp)
- Janitza GridVis
- Jellyfin media servers (jellyfin)
- Keba KeContact P30
- KLF-200
- KNX IP gateways with tunnelling (knx)
- Kodi
- LaMetric
- LGTV
- Lightify
- Loxone
- Lupusec
- Luxtronik heat pump controller
- MARO Model 1 espresso machine (maro)
- Matter (mDNS, and devices waiting to be commissioned over Bluetooth)
- MAX! Cube
- MAX! CUL (Serial)
- McLighting
- MegaD
- Mitsubishi Heavy Industries Air-Conditioner (WF-RAC)
- Mi Home Smarthome
- Miele
- Miele Cloud Service
- Miele@home appliances, local (miele-local)
- Mikrotik
- MiLight bridge (v6)
- Mi Home vacuum robots of Xiaomi, Roborock, Dreame and Viomi (mihome-vacuum)
- Möhlenhoff Alpha 2 floor heating base station (alpha2)
- Mpd
- Musiccast
- myDlink
- Mysensors USB/Serial (9600, 38400, 57600, 115200)
- myvbus
- nanoleaf Light Panels / Canvas
- Net Tools
- NSPanel Lovelace UI
- Nubert subwoofers, over Bluetooth (nubert-sub)
- Nuki extended
- Nuki2
- Nut
- Onkyo
- ONVIF cameras
- OpenDTU for Hoymiles inverters (opendtu, when mDNS is switched on in OpenDTU)
- OpenEPaperLink access points (openepaperlink)
- OpenHAB
- OpenKNX
- OpenWA WhatsApp REST server (openwa, on its default port 2785)
- OPNsense firewalls (opnsense, web GUI on https port 443)
- pfSense firewalls (pfsense, web GUI on https port 443)
- Philips HUE
- Pi-hole
- Ping
- PlayStation 4 / 5
- Plex
- Proxmox
- Pylontech / Pytes batteries (Serial 115200)
- Reolink cameras
- Resol / VBus
- RFLink (Serial 57600baud)
- Samsung TVs with Tizen (samsung_tizen)
- SamsungTV
- Schwörer VentCube
- Shelly
- Siegenia
- Sigenergy
- SIKU / Oxxify Smart ventilation (RV V2 UDP protocol, factory PIN only)
- Sky Q / Sky+HD set-top boxes (sky-remote)
- SMA SEMP gateway (Sunny Home Manager)
- Sma-em
- Smappee
- Smart meter reading heads (SML)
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
- Sungrow hybrid inverters behind a WiNet-S/WiNet-S2 module (sungrow-local)
- Synology
- Theben CONEXA 3.0 Smart Meter Gateway (conexa)
- TP-Link Tapo
- TR-064
- Trådfri
- UPnP
- ValloxMV
- Victron GX
- VictronCerbo
- Viessmann (via vcontrold)
- Volumio
- WattCycle batteries, over Bluetooth (wattcycle)
- Wifilight
- Wireless M-Bus (Amber stick)
- WitMotion sensors: seen over Bluetooth, read over USB (witmotion)
- WLED
- Yamaha
- Yeelight
- Zigbee coordinators (Serial)
- Zigbee2MQTT

### Offered as additional adapters

- Cloud
- eCharts (offered when a History adapter is present)
- History (if no SQL or InfluxDB found)
- Info (iQontrol)
- IoT
- Jarvis
- JavaScript
- SQL (SQLite)
- Vis 2
- Web

## If the adapter cannot find IPs ...

The adapter pings the network of the IP of the current host (x.y.z.1..255). Additionally, UPnP and mDNS are used to detect IPs.  
If not all IPs are found then please check that the iobroker user can execute `/bin/ping`. 
You can execute `sudo setcap cap_net_raw+p /bin/ping` to add missing capabilities/permissions.

## Bluetooth

The method **ble** listens for 30 seconds to what the Bluetooth LE devices around the host
advertise, and proposes the adapters for the devices it recognises - with their MAC address filled
in where the adapter keeps one.

- If an instance of **ble-gateway** runs, the scan listens through it: the gateway owns the
  controller and shares it with every adapter that asks.
- Otherwise the scan opens the controller of the host itself (`hci0` on Linux) with the optional
  package `@stoprocent/noble`, in a process of its own - but only when no other adapter holds that
  controller, because opening it resets the controller under that adapter. js-controller 8 keeps
  the list of who holds it; with an older one, the running instances of ble, mopeka, victron-ble
  and wattcycle count.
- On Linux, node needs the capability `cap_net_raw` for it. The ioBroker installer grants it; after
  an update of Node.js that did not go through `iob nodejs-update`, `iob fix` grants it again.
- The method is not one of the defaults of the scheduled scan. Pick it there to have it.

## Todo

- artnet? (Bluefox)
- B-Control-Em? (Bluefox)
- cul / maxcul (Bluefox)
- Foobar200 (Instalator)
- fritzbox (ruhr70)
- km200 (frankjoke)
- megaesp (ausHaus)
- modbus (Bluefox)
- mqtt/mqtt-client (Bluefox)
- owfs (Bluefox)
- rpi2 (if ioBroker runs on Raspberry)
- rwe-smarthome (PArns)
- s7 (Bluefox)
- smartmeter (Apollon77)
- unifi (jens-maus)
- wolf (smiling-jack)
- xs1 (frankjoke)

## Instance settings

The instance has a settings dialog with two tabs. **Settings** carries a *Start a scan now* button, the live state of
a running scan (progress, devices found, adapters proposed) and everything below; **Devices** lists what the last scan
found.

The dialog is new. An installation that was set up before it existed keeps `adminUI.config: "none"` in its objects,
because js-controller does not carry that nested field over on an update - the adapter repairs it itself at start-up
and logs it. If the settings button is still missing afterwards, reload the admin page.

## Scheduled scan

By default, the adapter only searches when the discovery dialog in admin asks it to. In the
instance settings it can be told to search on its own instead: switch on **Run a scan on a
timer**, set the interval and pick the methods it should use. Nothing picked means every
method. Five minutes is the shortest interval accepted, and the first scheduled scan starts
two minutes after the adapter does, so a booting host is left alone.

A scan started from the discovery dialog always wins - if one is running when the timer fires,
that turn is skipped and the next one comes at the regular interval.

## Devices in the object tree

Every finished scan writes what it found below `discovery.0.devices`, one channel per device:

| State        | Meaning                                                       |
|--------------|---------------------------------------------------------------|
| `address`    | IP address, serial port or MAC address (Bluetooth)            |
| `name`       | Host name, mDNS name or whatever the device announced         |
| `type`       | How it was found: `ip`, `upnp`, `mdns`, `serial`, `ble`, ...  |
| `source`     | The method that reported it                                   |
| `suggested`  | The adapters that recognised this device                      |
| `lastSeen`   | Time of the scan that found it                                |

`discovery.0.lastScan` holds the time of the last finished scan. The tree shows that scan and
not a history: a device that does not turn up again is removed, so nothing stale is left
behind. The full result, including the proposed instance configurations, stays where it was -
in the `system.discovery` object.

## Development

Your device is not found? How to add the detection for an adapter is described in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.discovery/DEVELOPMENT.md).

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
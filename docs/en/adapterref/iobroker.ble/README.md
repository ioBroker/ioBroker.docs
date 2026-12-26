<img src="admin/ble.png" height="48" />

# ioBroker.ble

[![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.ble/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/iobroker-community-adapters/ioBroker.ble/actions/workflows/test-and-release.yml)

Monitor Bluetooth Low Energy (BLE) beacons and record their information. 
Currently, only recording *advertised* service data is supported. You can monitor which services are advertised by using the nRF Connect app (service data UUIDs).
Connecting and reading/writing service chararcteristics will be supported in a future version.

## Installation
![Number of Installations](http://iobroker.live/badges/ble-installed.svg?break_cache=1) ![Number of Installations](http://iobroker.live/badges/ble-stable.svg?break_cache=1)

This adapter needs additional libraries to compile. See https://github.com/sandeepmistry/noble#prerequisites for detailed instructions.
On Raspberry Pi and similar, this should do it: `sudo apt-get install bluetooth bluez libbluetooth-dev libudev-dev libcap2-bin`

If the adapter starts but won't connect to your bluetooth hardware, please check the `info.driverState` state in ioBroker. If it is `unauthorized`, you need to give `node` additional permissions. For Linux, this is as simple as
```bash
sudo setcap cap_net_raw+eip $(eval readlink -f `which node`)
```
which requires `libcap2-bin` to be installed.

### Building from source
The compiled `build/` directory is not tracked in Git. Build the adapter from a source checkout with `npm ci` followed by `npm run build`. Published npm packages include the compiled files; installing directly from GitHub is disabled with `common.nogit`.

## Configuration
First select the **Bluetooth source**, where the BLE advertisements come from:

* **Bluetooth adapter of this host**: the adapter scans itself. Select the **Bluetooth adapter** (dongle) in the list: it shows the name, the MAC address and the bus (USB/UART) of each adapter, and marks an adapter that another instance uses already (⚠, needs js-controller 8). The adapter is stored by its MAC address, which - unlike the number `hciX` - does not change after a reboot. The adapter reports the used Bluetooth adapter to js-controller 8, which warns when it is used twice.
* **Shared with other adapters (ble-gateway)**: only one program can scan with a Bluetooth adapter at a time. If other adapters need Bluetooth too (e.g. victron-ble, mopeka), install the [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) adapter: it owns the Bluetooth adapter and shares the received advertisements with all subscribed adapters. Select its instance in **ble-gateway instance**.
* **Scan server on another computer**: another computer scans with its own Bluetooth adapter and sends the advertisements over the network, see [Scanning on another computer](#scanning-on-another-computer).
* **None, only advertisements from apps and other adapters**: the instance does not scan itself and records only what is delivered to it, see [Advertisements from apps and other adapters](#advertisements-from-apps-and-other-adapters).

Settings of older versions keep working: the source is derived from them. A new instance uses a running ble-gateway instance of the same host, if there is one.

In **Plugins**, select the plugins that decode the data of your devices (see below); they add their services themselves. Settings of older versions list the plugins as text: they move into the list once, `mi-flora` becomes `xiaomi`. In **Monitored services**, enter the UUIDs of further advertised services you want to record (as found in the nRF Connect app), or `*` for all.

### Devices
The tab **Devices** of the settings lists the recorded devices with their signal strength and values. They can be renamed and deleted there.
**Scan for devices** receives all devices in range for a few seconds - not only the monitored services - and lists the new ones with their name, MAC address, signal strength, services, manufacturer and the plugin that understands their data. The selected devices are created right away; if they need it, their services are added to the monitored services and their plugin is switched on (the adapter restarts then).

### Scanning on another computer
The scan process of the adapter can run as a server on another computer with Bluetooth, e.g. a Raspberry Pi closer to the devices. Copy [`bin/blerp.js`](https://github.com/iobroker-community-adapters/ioBroker.ble/blob/master/bin/blerp.js) from this repository to that computer, install the Bluetooth library next to it and start it:
```bash
npm install @stoprocent/noble
node blerp.js --listenPort 8734 --hciDevice 0
```
Then select **Scan server on another computer** in the settings and enter its address as `host:port`, e.g. `192.168.1.20:8734`. The adapter sends the monitored services and the company identifiers of the plugins that read manufacturer data (e.g. `ruuvi-tag`) to the server and connects again when the connection is lost. Servers of older versions scan for the services of their command line (`-s fe95 ...`) only and do not receive devices that send manufacturer data only; update `blerp.js` for those.

### Advertisements from apps and other adapters
Apps and other adapters can deliver the advertisements they received to the adapter - whatever Bluetooth source is selected, so a phone or a wall tablet can add the devices next to it to those the host receives. The [ioBroker.visu](https://play.google.com/store/apps/details?id=com.iobroker.visu) app for Android does it with **Forward Bluetooth to ioBroker.ble** (settings, tab Others), through the local web adapter and only while it is connected to the installation locally, never through the cloud.

The message is `gateway:advertisements`, the same as that of ioBroker.ble2, so one sender serves both adapters:
```js
sendTo('ble.0', 'gateway:advertisements', {
    gatewayId: 'kitchen-tablet', // 1 to 64 letters, digits, "_", "-" or "."
    items: [
        {
            address: 'a4:c1:38:12:34:56',
            rssi: -67,
            addressType: 'public', // optional: "public" | "random"
            connectable: false, // optional
            data: 'AgEGExYaGFY0EjjBpOQIrBEaC1sBBQoLCUFUQ18xMjM0NTY=', // the raw advertisement, base64
        },
    ],
});
// answers { error: null, result: { accepted, rejected } }
```
`data` is the advertisement as it was received - its AD structures, optionally followed by those of the scan response - so the sender does not need to know what the plugins read from it. At most 500 items per message. A sender is identified by its instance and `gatewayId`, e.g. `web.0:kitchen-tablet` for the app, and named in the log when it starts and when it stops delivering. The monitored services select the devices as they do for every other source, and **Scan for devices** lists the delivered ones as well.

## Plugin system
The adapter supports extension via plugins. Those define which advertised services should be listened to and how to translate the data. The plugin structure is defined in https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/plugin.ts and an example of a working plugin is defined here https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/_default.ts

If you have any device transmitting specially encoded information via advertisements, feel free to create a PR with a new plugin for that.

### Supported plugins
* `"xiaomi"`: All xiaomi bluetooth sensors, including 
  * [Flower Care plant sensor](https://xiaomi-mi.com/sockets-and-sensors/xiaomi-huahuacaocao-flower-care-smart-monitor/)
  * [Mijia Temperature and Humidity sensor](https://www.banggood.com/Xiaomi-Mijia-Bluetooth-Thermometer-Hygrometer-with-LCD-Screen-Magnetic-Suction-Wall-Stickers-p-1232396.html?cur_warehouse=USA)
  * [Mosquito Repellent](https://www.aliexpress.com/item/32883859984.html)
* `"ruuvi-tag"`: [Ruuvi Tag](https://tag.ruuvi.com/) multisensor with firmware versions v1 and v2. **Untested, please give feedback!** 
* `"eddystone"`: [Eddystone](https://github.com/google/eddystone) beacons (service data `feaa`): UID, URL, unencrypted TLM and EID frames.
* `"switchbot"`: SwitchBot Meter-family temperature, humidity, and battery advertisements (`fd3d` or `0d00`).
* `"mi-scale"`: Xiaomi Mi Scale V1 and V2 (service data `181d` and `181b`): weight and whether the value is stabilized.
* `"mopeka"`: Mopeka Pro Check LPG tank sensors (standard sensor type `0x03`). `accelerationX` and `accelerationY` show the tilt measured by the accelerometer in g; the range ends at about ±0.125 g (±7 degrees). Which axis points where depends on how the sensor is mounted.
* `"govee"`: Govee H5072 and H5075 thermometers (temperature, humidity, battery) from the manufacturer data `ec88`.
* `"atc"`: Temperature, humidity, battery level and voltage from unencrypted ATC1441 and PVVX Custom advertisements (`181a`).
* `"magicswitchbot"`: Battery level and password status from MagicSwitchBot advertisements (manufacturer data, company identifier `0x0502`). The device can be switched with the command `runMagicSwitchBotAction`, see [Controlling devices](#controlling-devices).
* `"igrill"`: Discovers the Weber iGrill mini by its advertised 128-bit service UUID. Enable **Allow creation of devices without advertised data** and **Accept new devices** to record the first advertisement. The advertisement provides identity and RSSI only; temperatures are not read.
* `"cycling-power"`: Sensors with the Cycling Power service (`1818`), see [Cycling power](#cycling-power). Enable **Allow creation of devices without advertised data** if the sensor sends no data.
* `"parrot"`: Parrot Flower Power plant sensors, see [Parrot Flower Power](#parrot-flower-power). Enable **Allow creation of devices without advertised data** if the sensor sends no data.
* `"comet-blue"`: Eurotronic Comet Blue thermostats: read temperatures and change setpoints, see [Controlling devices](#controlling-devices).
* `"bthome"`: Sensors using the [BTHome](https://bthome.io) protocol. For now this is limited to the `v2` revision of the protocol and does not support encrypted packets.
* `"qingping"`: Qingping temperature and humidity sensors that broadcast their values as service data with the UUID `fdcd` (temperature, humidity, battery).

For Mopeka, select the plugin `mopeka` and switch on **Accept new devices** while the sensor is discovered. The sensor sends manufacturer data only; the plugin asks for it explicitly, so it is received although the services are filtered. Many other devices use the same company identifier (`0x0059`, Nordic Semiconductor); they are not recorded, because a device that passes the filter only through its manufacturer data is recorded only by a plugin that understands it. With a scan server on another computer, `blerp.js` must be up to date for this.

The plugin creates `levelRaw` (uncalibrated ultrasonic reading), `temperature` (°C), `batteryVoltage` (V), `battery` (CR2032 estimate) and `readingQuality` (0: no valid echo, 1: low, 2: medium, 3: high). A reading with quality 0 clears the raw level to `null`; battery and temperature still update. Converting the raw reading to fill percentage, volume or weight requires calibration for the tank and its contents. The standard Pro Check layout is verified against [ESPHome](https://github.com/esphome/esphome/blob/dev/esphome/components/mopeka_pro_check/mopeka_pro_check.cpp) and [mopeka-iot-ble](https://github.com/Bluetooth-Devices/mopeka-iot-ble/blob/main/src/mopeka_iot_ble/parser.py). Other Mopeka sensor types are not handled by this plugin.

For a Govee H5072 or H5075, select the plugin `govee`. The thermometers send their measurement as manufacturer data with the company identifier `0xec88`, followed by an Apple iBeacon block that has no sensor values. The plugin asks for that manufacturer data explicitly. While the plugin is enabled, the scan reports the advertisements and scan responses of all devices separately (`NOBLE_REPORT_ALL_HCI_EVENTS` of noble), also when all services are monitored, so the iBeacon scan response cannot replace the measurement. A scan server on another computer needs an up-to-date `blerp.js` for this. Scanners that deliver only the last manufacturer block (e.g. some other Bluetooth backends) cannot provide the measurement.

With the pvvx firmware, choose **ATC1441** or **PVVX (Custom)** in the firmware settings and select the plugin `atc`. These formats carry temperature, humidity and battery in the same packet. The scanner must expose the Bluetooth MAC address and forward the service data `181a`. The plugin `xiaomi` stays available for the MiBeacon mode, where a battery packet can arrive separately from temperature and humidity.

#### Encrypted Xiaomi MiBeacon devices
To read authenticated Xiaomi MiBeacon v4 or v5 advertisements, select the plugin **Xiaomi** and enter the 32-digit hexadecimal bindkey in the settings of the device (gear icon in the tab **Devices**). Use the bindkey assigned when the sensor was paired or configured. The bindkey is stored encrypted in the device object. Without a bindkey, encrypted advertisements are ignored. Bindkeys entered in the settings of earlier versions are moved to the devices.

For thermometers that send MiBeacon v2 or v3, enter the 24-digit Xiaomi bindkey. These firmware versions send the readings encrypted but without an authentication tag, so the adapter checks the structure of the packet and accepts only temperature, humidity and battery readings within their normal ranges. Contact and other events are not decoded from v2 and v3 frames; the only exception are the button events of the Yeelight dimmers (see below).

The Xiaomi Door and Window Sensor 2 (MCCGQ02HL) publishes `contactOpen` and `doorLeftOpen` from its contact events. It sends them encrypted, so it needs its bindkey. A packet that carries only the status does not contain the door state.

The Yeelight dimmers YLKG07YL and YLKG08YL publish presses and rotations as `dimmerAction`; rotations also set `dimmerSteps`. Enter the hexadecimal bindkey of the device: the 24-digit key for the original MiBeacon v3 dimmers. Newer YLYKQ-0004 and YLYKQ-0005 dimmers send authenticated MiBeacon v5 frames and accept either a 32-digit key or a 24-digit key, which the adapter extends for v5.

#### Devices that are no longer received
The state `rssi` keeps the last value when a device is gone. With the setting **Reset RSSI after inactivity [s]** it is set to 0 when nothing was received from the device for this time. The next advertisement writes the signal strength again at once. Choose a time that is clearly longer than the interval in which the device sends.

#### Presence detection
In the tab **Devices**, the gear icon of a device opens its settings. If **Presence detection** is switched on, the device gets the state `present`. Every received packet raises a score by one, the score falls again while nothing is received. The device is present once the score reaches **Packets until present** (default 3), and absent when the score has fallen to zero, at the latest **Time without packets until absent** (default 60 s) after the last packet. Choose values that fit how often your device sends. After a restart of the adapter every device starts as absent.

#### Battery of the Mi Flora
The plant sensor does not send its battery level, the adapter has to connect to it. Switch on **Read battery once a day** in the settings of the device (gear icon in the tab **Devices**). The state `battery` is then updated once a day while the sensor is received; after a failed attempt the adapter tries again after 15 minutes. This needs the Bluetooth source ble-gateway.

#### Cycling power
Power sensors (crank arms, pedals, smart trainers) only send their values over a connection. Select the plugin **Cycling Power**, record the sensor and switch on **Measure cycling power** in its settings (gear icon in the tab **Devices**). While the sensor is received, the adapter connects and writes the instantaneous power to `cyclingPower`. After 10 s without a value it disconnects. This needs the Bluetooth source ble-gateway.

#### Parrot Flower Power
The sensor only hands out its values over a connection. Select the plugin **Parrot Flower Power**, record the sensor and switch on **Read values every 15 minutes** in its settings (gear icon in the tab **Devices**). The adapter then writes `moisture`, `temperature`, `sunlight` (daily light integral) and `battery`; after a failed attempt it tries again after 5 minutes. This needs the Bluetooth source ble-gateway.

#### Deleting old devices
In the tab **Devices**, **Delete old devices** removes all devices that were not received for a number of days (default 30), after asking for confirmation. Devices that are assigned to a room, function or other enum, and devices whose states have settings of another adapter (e.g. history), are kept. A device that is renamed only is not kept.

#### Clock of the LYWSD02
The clock can be set by hand (see [Controlling devices](#controlling-devices)) or automatically once a day: switch on **Set the clock automatically** in the settings of the device (gear icon in the tab **Devices**). The adapter sets the time of its host when the clock is received, does so again when daylight saving time begins or ends, tries again after 15 minutes if that fails and records the time in `lastTimeSync`. The clock only supports time zones with a whole number of hours: in others the adapter logs one warning and does not connect. The setting appears for devices that were recognized as LYWSD02 by their data; the plugin **Xiaomi** and the Bluetooth source ble-gateway are needed.

#### Clock of thermometers with pvvx firmware
**Set the clock automatically** is also available for thermometers with the [pvvx firmware](https://github.com/pvvx/ATC_MiThermometer), for models that can show the time. The adapter checks the firmware over the connection, sets the local time of its host and records it in `lastTimeSync`. The thermometer knows no time zones: when daylight saving time begins or ends, the clock is set again as soon as the thermometer is received. The Bluetooth source ble-gateway is needed, and a thermometer with a PIN code cannot be reached.

The setting appears for devices of the plugin `atc`, and for devices of the plugin **BTHome** that advertise the default name of the firmware (e.g. `ATC_123456` with the end of the MAC address). It does not appear for a renamed thermometer that sends BTHome, or in the MiBeacon mode: switch it to **PVVX (Custom)** and select the plugin `atc` until the device was received once.

#### Controlling devices
Some plugins can control devices. They connect to the device through the [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) adapter, so the Bluetooth source has to be **Shared with other adapters (ble-gateway)**. ble-gateway connects with the Bluetooth adapter of its host or with a remote radio that supports connections. The commands answer `{ result }` or `{ error }`.

**SwitchBot Bot** (plugin `switchbot`):

```js
sendTo('ble.0', 'switchBot', { address: 'AA:BB:CC:11:22:33', action: 'press' }, answer => {
    log(JSON.stringify(answer)); // { result: { action: 'press' } } or { error: '...' }
});
```

The actions are `press`, `on`, `off` and `stop`. Bots protected with a password are not supported.

**LYWSD02 clock** (plugin `xiaomi`):

```js
sendTo('ble.0', 'syncLywsd02Clock', { address: 'AA:BB:CC:11:22:33' }, answer => {
    log(JSON.stringify(answer)); // { result: { time: 1767323045000 } } or { error: '...' }
});
```

Sets the clock of a Xiaomi LYWSD02 with factory firmware to the time and time zone of the ioBroker host. Time zones with half hours are not supported by the device. The adapter does not do this on its own, call it from a script with a schedule, for example once a day.
**Comet Blue thermostats** (plugin `comet-blue`):

```js
sendTo('ble.0', 'readCometBlue', { address: 'AA:BB:CC:11:22:33', pin: '0' }, answer => {
    log(JSON.stringify(answer)); // { result: { temperature: 21.5, manualSetpoint: 18, ecoSetpoint: 17, comfortSetpoint: 20, battery: 77 } }
});
sendTo('ble.0', 'setCometBlueSetpoints', { address: 'AA:BB:CC:11:22:33', pin: '0', manualSetpoint: 20.5 });
```

`pin` is the PIN of the thermostat as a string (`'0'` if none was set). The setpoints `manualSetpoint`, `ecoSetpoint` and `comfortSetpoint` accept 8 to 28 °C in steps of 0.5; only the given ones change. The values are read on demand and not stored in states.

**MagicSwitchBot** (plugin `magicswitchbot`):

```js
sendTo('ble.0', 'runMagicSwitchBotAction', { address: 'AA:BB:CC:11:22:33', action: 'push', pin: '123456' }, answer => {
    log(JSON.stringify(answer)); // { result: { action: 'push' } } or { error: '...' }
});
```

The actions are `on`, `off` and `push`. `pin` is the six-digit PIN of the device, leave it out if no PIN is set. The answer arrives when the device has accepted the action. Commands for the same device run one after the other.

#### Encrypted BTHome devices
To read encrypted BTHome v2 advertisements, select the plugin **BTHome** and enter the bindkey in the settings of the device (gear icon in the tab **Devices**). The bindkey has 32 hexadecimal digits and can also be entered in the UUID notation used by BTHome tools. The bindkey is stored encrypted in the device object. Bindkeys entered in the settings of earlier versions are moved to the devices.

The adapter authenticates each packet (AES-128-CCM, see the [BTHome specification](https://bthome.io/encryption/)) and accepts only packets with a higher counter than the last one. The counter is kept in memory and starts again after a restart. Devices without a bindkey keep sending unencrypted data as before. For a device with a bindkey, unencrypted and unauthenticated packets are ignored. The scanner has to provide the real Bluetooth MAC address of the device.

#### Xiaomi LYWSD03MMC temperature and humidity monitor
The stock firmware sends encrypted Xiaomi measurements. For passive readings without a bindkey, flash the custom firmware [ATC_MiThermometer](https://github.com/pvvx/ATC_MiThermometer) and configure it to send unencrypted BTHome v2.

1. Check the hardware revision of the sensor against the device list of the ATC_MiThermometer project. Follow its instructions for that revision, including any special steps for the first update.
2. On a device with Bluetooth, open the [TelinkMiFlasher](https://pvvx.github.io/ATC_MiThermometer/TelinkMiFlasher.html) in a browser that supports Web Bluetooth. Connect to the thermometer and follow the [firmware update instructions](https://github.com/pvvx/ATC_MiThermometer#flashing-or-updating-the-firmware-ota).
3. Reconnect in the flasher after the sensor has restarted. Set the advertising type to **BTHome v2**, leave the advertising encryption disabled and save the settings.
4. In the settings of the instance, select the plugin **BTHome** and save. Switch on **Accept new devices** (or use **Scan for devices** in the tab Devices) and wait for the next advertisement of the sensor. The adapter creates the states for temperature, humidity and battery under the Bluetooth address of the sensor.

Keep the sensor close to the scanner while it is being recorded.

## Credits
This adapter would not have been possible without the great work of @AlCalzone (https://github.com/alcalzone), who created the previous releases of this adapter.

## Changelog
<!--
	Placeholder for next release:
	### __WORK IN PROGRESS__
-->
### __WORK IN PROGRESS__
- (SimonFischer04) The clock of thermometers with pvvx firmware can be set automatically once a day, switched on per device. This clock and the one of the LYWSD02 are also set when daylight saving time begins or ends
- (SimonFischer04) The clock of the LYWSD02 can be set automatically once a day, switched on per device
- (SimonFischer04) Removed the setting **Further plugins**: all plugins are in the list, `mi-flora` became `xiaomi`
- (SimonFischer04) `info.driverState` shows `driverError` when the Bluetooth driver cannot be loaded, and the log names Node.js version and platform
- (SimonFischer04) Added the plugin `cycling-power`: instantaneous power of cycling power sensors through ble-gateway (#376)
- (SimonFischer04) Added the plugin `parrot`: values of the Parrot Flower Power through ble-gateway (#53)
- (SimonFischer04) Delete devices that were not received for a long time, in the tab **Devices** (#306)
- (SimonFischer04) The message `The value of "offset" is out of range` of the Bluetooth library is logged as debug instead of error (#697)
- (SimonFischer04) Bindkeys of Xiaomi and BTHome sensors are set per device in the tab **Devices**; entries of the former tables are taken over
- (SimonFischer04) Read the battery of the Mi Flora plant sensor through ble-gateway, switched on per device (#106)
- (SimonFischer04) Optional reset of the RSSI to 0 for devices that are no longer received (#757)
- (SimonFischer04) Presence detection per device, set up in the tab **Devices**: state `present` (#29)
- (SimonFischer04) `xiaomi`: set the clock of the LYWSD02 through ble-gateway (`syncLywsd02Clock`) (#259)
- (SimonFischer04) Added the plugin `comet-blue`: read and set the temperatures of Comet Blue thermostats through ble-gateway (#21)
- (SimonFischer04) `mopeka`: tilt of the sensor (`accelerationX`, `accelerationY`) (#890)
- (SimonFischer04) `switchbot` controls the SwitchBot Bot through ble-gateway (`switchBot`: press, on, off, stop) (#366)

### 1.3.0 (2026-12-18)
- (SimonFischer04) Plugins can offer commands that control devices through ble-gateway; `magicswitchbot` switches the MagicSwitchBot (`runMagicSwitchBotAction`: on, off, push) (#533)

### 1.2.0 (2026-12-17)
- (SimonFischer04) Xiaomi: soil moisture values above 100 % (faulty readings of the Flower Care) are ignored and no longer overwrite the last valid value (#395)
- (GermanBluefox) A device that passes the service filter only through its manufacturer data is recorded only by a plugin that understands it, not as raw data by the default plugin
- (SimonFischer04) Added the plugin `mopeka` for Mopeka Pro Check LPG tank sensors (raw level, temperature, battery) (#890)
- (SimonFischer04) Added the plugin `govee` for the Govee thermometers H5072 and H5075 (temperature, humidity, battery); while the plugin is enabled, the scan reports advertisements and scan responses separately, so their manufacturer data is kept when a scan response with iBeacon data follows (#862)
- (SimonFischer04) Xiaomi: a status-only or incomplete frame no longer hides the following measurements of the same device for an hour, e.g. the MiBeacon mode of the pvvx firmware; a device stays recognized for an hour after its last valid event (#750)
- (SimonFischer04) Added the plugin `atc` for thermometers with the ATC1441 or PVVX Custom format of the pvvx firmware (temperature, humidity, battery, battery voltage) (#750)
- (SimonFischer04) Added the plugin `magicswitchbot` for MagicSwitchBot devices: battery level and password status from the advertisements (#533)
- (SimonFischer04) Xiaomi: button and rotation events of the Yeelight YLKG07YL and YLKG08YL dimmers (`dimmerAction`, `dimmerSteps`), including short 24-digit bindkeys for MiBeacon v5 (#52)
- (SimonFischer04) Added the plugin `igrill`: the Weber iGrill mini is recognized by its advertised service (temperatures are not read yet) (#165)
- (SimonFischer04) Xiaomi: thermometers that send encrypted MiBeacon v2 or v3 (24-digit bindkey) are decoded: temperature, humidity and battery (#371)
- (SimonFischer04) BTHome: encrypted BTHome v2 advertisements are decoded with a bindkey per device (setting **BTHome bindkeys**)
- (SimonFischer04) Plugins can ask for the manufacturer data of a company identifier although services are monitored (local scan, scan server, ble-gateway and pushed advertisements); the Ruuvi Tag formats 3 and 5, which carry no service, are received again, and a valid frame is no longer hidden by an earlier unrelated frame of the same device (#377)
- (SimonFischer04) Xiaomi: authenticated MiBeacon v4 and v5 advertisements are decoded with a bindkey per device (setting **Xiaomi MiBeacon bindkeys**); the Xiaomi Door and Window Sensor 2 reports `contactOpen` and `doorLeftOpen` (#459, #371)
- (SimonFischer04) Xiaomi: advertisements with optional I/O capabilities (e.g. the LYWSD02) are decoded correctly, truncated advertisements no longer produce partial values (#365)
- (SimonFischer04) Xiaomi: when a scan result contains several MiBeacon frames, the latest value of each measurement is used (#518)
- (SimonFischer04) The compiled `build/` directory is no longer tracked in Git (`common.nogit` is set); build from source with `npm ci` and `npm run build`
- (SimonFischer04) Added the plugin `eddystone` for Eddystone beacons (UID, URL, TLM and EID frames) (#655)
- (SimonFischer04) Added the plugin `switchbot` for SwitchBot Meter thermometers (temperature, humidity, battery) (#694)
- (SimonFischer04) Added the plugin `mi-scale` for the Xiaomi Mi Scale V1 and V2 (#148, #398)
- (SimonFischer04) Documented how to set up the Xiaomi LYWSD03MMC with the ATC_MiThermometer firmware and BTHome v2

### 1.1.0 (2026-12-16)
- (GermanBluefox) Apps and other adapters can deliver BLE advertisements via `sendTo` (`gateway:advertisements`, the message of ble2), in addition to the Bluetooth source; the ioBroker.visu app for Android does it while it is connected locally
- (GermanBluefox) New Bluetooth source "None": the instance records only advertisements that apps and other adapters deliver
- (XHunter74) Added the plugin `qingping` for Qingping temperature and humidity sensors
- (GermanBluefox) BTHome: the object IDs 0x55 to 0x67 are read (e.g. signed counts, power and current, direction, precipitation, light level, volume storage), as well as the button events `hold_press` and `hold_release` (#875)
- (GermanBluefox) BTHome: an unknown object ID no longer discards the whole advertisement; the values before it are recorded
- (GermanBluefox) BTHome: states with spaces or brackets in their name (e.g. `distance_mm`, `uv_index`, `battery_charging`) get their values now; the empty old states (e.g. `distance (mm)`) can be deleted
- (GermanBluefox) BTHome: values are rounded to the precision of the protocol (25.06 instead of 25.060000000000002)
- (GermanBluefox) Xiaomi: the mosquito repellent reports whether it is switched on (`switch`) and what is left of its tablet (`consumable`); the old states `unknown_0x1012` and `unknown_0x1013` can be deleted (#754)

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
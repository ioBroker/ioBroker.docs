<img src="admin/wattcycle.png" width="100" />

# ioBroker.wattcycle

Reads WattCycle / XDZN BLE batteries (TDT protocol, characteristics fff1/fff2/fffa, "HiLink" auth) into ioBroker.

## Features

- Continuously polls a configurable list of batteries via BLE.
- Per-battery states for SoC, voltage, current, power, capacity, cycles, MOSFET/PCB/cell temperatures, individual cell voltages.
- Built-in BLE scan from the admin UI to discover MAC addresses of nearby devices.
- Configurable poll interval, gap between batteries and Bluetooth (HCI) adapter.
- Device manager: every battery as a card with SOC, connection, charge/discharge state, voltage, power and temperature; details with all cells; scan, add, edit, enable/disable and delete batteries.
- Tile for the `devices` app and a widget for `vis-2`, modelled after the WattCycle app (SOC arc, charge state, voltage, current, power, temperature, health and cells).

## Visualisation

### Devices app

Add a custom widget of the type **WattCycle battery** and select a battery device (`wattcycle.0.batteries.<name>`) or `wattcycle.0.total` for the sum of all batteries.

- `1x1` – SOC arc and charge state
- `2x½` – battery bar with voltage, current and power
- `2x1` – SOC arc together with voltage, current, power and temperature

A click on the tile opens a dialog with everything: health, cells and temperatures.

### vis-2

The widget set **WattCycle batteries** contains the widget **Battery**. Select the battery device in its settings. The layout follows the size of the widget (bar, compact, wide or full view) or can be fixed in the settings. A click on the smaller layouts opens the full view.

### Web components

The battery is also a web component (`common.webComponents`, [`@iobroker/web-components`](https://github.com/ioBroker/web-components)), so Aura, admin and every other host of web components can show it:

- `<iob-wattcycle-battery>` (**WattCycle battery**) – the same views as the vis-2 widget: the SOC arc with the charge state, a battery bar, the SOC arc with voltage, current, power and temperature, or everything with health, cells and temperatures. A click on the smaller views opens everything in a dialog of the host.

Settings:

- **Battery** – a battery device (`wattcycle.<n>.batteries.<name>`) or `wattcycle.<n>.total` for the sum of all batteries
- **Name** – empty: the name of the device
- **Layout** – automatic (by size), compact, bar, wide or full
- **Open details on click**

The devices app offers its own tile **WattCycle battery** instead of the web component of the same name.

### Device manager

The tab **Device manager** in the instance settings (or the device manager of admin) shows all configured batteries and the total.

## Configuration

Open the admin UI and on the **Main settings** tab choose:
- **BLE source** — *Direct (own controller)*: the adapter opens a Bluetooth controller itself.
  *Via ble-gateway*: the batteries are read through the
  [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) adapter, which owns the
  controller and shares it with other BLE adapters (e.g. mopeka). Only one program can use a
  controller at a time, so use the gateway when several BLE adapters run on the same host.
- **Bluetooth adapter** — the controller, selected by its MAC address (direct mode only).
- **BLE gateway instance** — e.g. `ble-gateway.0` (gateway mode only).
- **Polling interval (ms)** — interval between full poll cycles.
- **Gap between batteries (ms)** — pause between consecutive battery reads in one cycle.
- **Scan duration (ms)** — how long the BLE scan runs.

On the **Batteries** tab press **Scan for BLE devices**, then copy MAC addresses of your batteries into the table below and assign each one a name.

## States

For every configured battery the following states are created under `wattcycle.<instance>.batteries.<name>`:

| State                  | Type    | Unit | Description                              |
|------------------------|---------|------|------------------------------------------|
| `soc`                  | number  | %    | State of charge                          |
| `voltage`              | number  | V    | Pack voltage                             |
| `current`              | number  | A    | Current (signed, charge positive)        |
| `power`                | number  | W    | Voltage × current                        |
| `remaining_ah`         | number  | Ah   | Remaining capacity                       |
| `total_ah`             | number  | Ah   | Total capacity                           |
| `design_ah`            | number  | Ah   | Design capacity                          |
| `cycles`               | number  |      | Cycle count                              |
| `cell_spread_mv`       | number  | mV   | Difference between highest/lowest cell   |
| `mos_temp`             | number  | °C   | MOSFET temperature                       |
| `pcb_temp`             | number  | °C   | PCB temperature                          |
| `cells_v`              | string  |      | JSON array of cell voltages (V)          |
| `cell_temps`           | string  |      | JSON array of cell temperatures (°C)     |
| `product.model_or_fw`  | string  |      | Model / firmware string                  |
| `product.manufacturer` | string  |      | Manufacturer string                      |
| `product.serial`       | string  |      | Serial number                            |
| `lastUpdate`           | number  |      | Timestamp of last successful read        |
| `reachable`            | boolean |      | True if last read succeeded              |
| `lastError`            | string  |      | Error from last failed read              |

In addition, an aggregate device `wattcycle.<instance>.total` is created (assumes parallel topology):

| State                       | Type   | Unit | Aggregation     |
|-----------------------------|--------|------|-----------------|
| `soc`                       | number | %    | average         |
| `soc_min`                   | number | %    | minimum         |
| `soc_max`                   | number | %    | maximum         |
| `voltage`                   | number | V    | average         |
| `voltage_min`               | number | V    | minimum         |
| `voltage_max`               | number | V    | maximum         |
| `current`                   | number | A    | sum             |
| `power`                     | number | W    | sum             |
| `remaining_ah`              | number | Ah   | sum             |
| `total_ah`                  | number | Ah   | sum             |
| `design_ah`                 | number | Ah   | sum             |
| `cycles_avg`                | number |      | average         |
| `cell_spread_mv_max`        | number | mV   | maximum         |
| `mos_temp_max`              | number | °C   | maximum         |
| `pcb_temp_max`              | number | °C   | maximum         |
| `count`                     | number |      | reachable count |
| `lastUpdate`                | number |      | aggregate ts    |

## Messages

```js
// Force an immediate poll cycle
sendTo('wattcycle.0', 'pollNow', null, res => console.log(res));

// Run a BLE scan
sendTo('wattcycle.0', 'scan', { duration: 8000 }, res => console.log(res.devices));
```

## Requirements

- Linux with BlueZ (`apt install bluez libbluetooth-dev`).
- Adapter must be allowed to access the HCI socket (typically run as root or with `setcap`).
- Bluetooth adapter must support Bluetooth 5.0 (LE long range).

## Changelog

<!--
   Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**
-->
### 2.2.0 (2026-11-28)
* (@GermanBluefox) The Bluetooth controller is registered as used with js-controller 8, so other adapters (e.g. bluetooth-player) leave it alone. Controllers that other instances use are marked in the list and give a warning
* (@GermanBluefox) New option **BLE source**: the batteries can be read through the ble-gateway adapter, so wattcycle can share one Bluetooth controller with other BLE adapters. A connect that fails while the link is being set up is retried once right away
* (@GermanBluefox) Fixed: the Bluetooth adapter configured by MAC was sometimes not found (HCI sockets were closed twice)
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 2.1.0 (2026-11-08)
* (@GermanBluefox) Added the web component `<iob-wattcycle-battery>` for Aura and other hosts (`common.webComponents`)

### 2.0.4 (2026-11-03)
* (@GermanBluefox) Restored the restriction of the adapter to Linux and macOS

### 2.0.3 (2026-11-02)
* (@GermanBluefox) Updated packages
* (@GermanBluefox) Ignore in totals batteries that have not been read for more than an hour

### 2.0.2 (2026-10-28)
* (@GermanBluefox) Fixed the missing translations of the widget set, the widget name and the help in vis-2
* (@GermanBluefox) Replaced the wrong telegram context in the Copilot instructions and stopped the template check from creating duplicate issues (#70)
* (@GermanBluefox) Updated packages

## License

MIT License

Copyright (c) 2026 bluefox <dogafox@gmail.com>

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
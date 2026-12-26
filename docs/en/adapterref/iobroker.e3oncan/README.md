---
chapters: {"pages":{"en/adapterref/iobroker.e3oncan/README.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.md"},"en/adapterref/iobroker.e3oncan/lib/data-points.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/lib/data-points.md"},"en/adapterref/iobroker.e3oncan/README.de.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.de.md"},"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md":{"title":{"en":"Raw-Gateway-API (open3e-esp32 ↔ ioBroker.e3oncan)"},"content":"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md"}}}
---
![Logo](admin/e3oncan_small.png)
# ioBroker.e3oncan

[![NPM version](https://img.shields.io/npm/v/iobroker.e3oncan.svg)](https://www.npmjs.com/package/iobroker.e3oncan)
[![Downloads](https://img.shields.io/npm/dm/iobroker.e3oncan.svg)](https://www.npmjs.com/package/iobroker.e3oncan)
![Number of Installations](https://iobroker.live/badges/e3oncan-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/e3oncan-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.e3oncan.png?downloads=true)](https://nodei.co/npm/iobroker.e3oncan/)

**Tests:** ![Test and Release](https://github.com/MyHomeMyData/ioBroker.e3oncan/workflows/Test%20and%20Release/badge.svg)

## e3oncan adapter for ioBroker

> **Note:** Navigation links in this document work best when viewed [on GitHub](https://github.com/MyHomeMyData/ioBroker.e3oncan#readme). Relative links to other documents (e.g. [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md)) also open on GitHub.

> Eine deutsche Version dieser Dokumentation ist verfügbar: [README.de.md](/#/docs/adapterref/iobroker.e3oncan/README.de.md)

## Table of contents

- [Overview](#overview)
- [What's new in v1.5.0](#whats-new-in-v150)
- [What's new in v1.4.0](#whats-new-in-v140)
- [What's new in v1.3.0](#whats-new-in-v130)
- [What's new in v1.2.0](#whats-new-in-v120)
- [Quick start](#quick-start)
- [Configuration guide](#configuration-guide)
  - [Step 1 – CAN adapter](#step-1--can-adapter)
  - [Alternative: open3e-esp32 gateway](#alternative-open3e-esp32-gateway)
  - [Step 2 – Device scan and energy meter detection](#step-2--device-scan-and-energy-meter-detection)
  - [Step 3 – Data point scan](#step-3--data-point-scan)
  - [Step 4 – Assignments and schedules](#step-4--assignments-and-schedules)
- [Bus guard](#bus-guard)
- [Bus topology analysis and plant profile](#bus-topology-analysis-and-plant-profile)
- [e3oncan datapoints tab](#e3oncan-datapoints-tab)
- [Reading data points](#reading-data-points)
- [Writing data points](#writing-data-points)
- [Raw interface of the gateway](#raw-interface-of-the-gateway)
- [Data points and metadata](#data-points-and-metadata)
- [Energy meters](#energy-meters)
  - [E380 data and units](#e380-data-and-units)
  - [E3100CB data and units](#e3100cb-data-and-units)
- [FAQ and limitations](#faq-and-limitations)
- [Donate](#donate)
- [Changelog](#changelog)

---

## Overview

Viessmann E3 series devices (One Base ecosystem) exchange a large amount of data over the CAN bus. This adapter taps into that communication and makes the data available inside ioBroker.

Two modes of operation work independently and can be combined:

| Mode | Description |
|---|---|
| **Collect** | Passively listens on the CAN bus and extracts data in real time as devices exchange it. No requests are sent. Ideal for fast-changing values such as energy flow. |
| **UDSonCAN** | Actively reads and writes data points using the UDS protocol (Universal Diagnostic Services over CAN). Required for setpoints, schedules, and data not broadcast spontaneously. |

Which modes are available depends on your device topology. See the [device topology discussion](https://github.com/MyHomeMyData/ioBroker.e3oncan/discussions/34) for details. For inspiration on what you can do with the adapter, see the [use cases discussion](https://github.com/MyHomeMyData/ioBroker.e3oncan/discussions/35).

> Important parts of this adapter are based on the [open3e](https://github.com/open3e) project.
> A Python-based collect-only implementation using MQTT is available at [E3onCAN](https://github.com/MyHomeMyData/E3onCAN).

---

## What's new in v1.5.0

- **Bus guard:** The adapter sends no requests while another device is programming a control unit (commissioning, software update), e.g. on the internal CAN bus of Vitocal 200-A ie. The function is the same as in open3e and open3e-esp32. It is switched on by default; the state is shown in `info.busguard`, the settings are on the **CAN Adapter** tab. With the gateway, the gateway's own bus guard is shown and used. See [Bus guard](#bus-guard).
- **Names of heating circuits** (DIDs 627–634) are decoded in any length up to 40 bytes, also after renaming in ViCare, and can be written. On some devices (e.g. Vitodens) these names were stored as raw `06xx_DeviceSpecific` data points so far. They are switched on adapter start to `06xx_CentralHeating…CircuitName` - **please check scripts using the old names**. Details see [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md#v150-2026-12-05).
- Further changes see [Changelog](#changelog).

---

## What's new in v1.4.0

- **Plant profile:** After a data point scan, the topology view (**Topology** button on the datapoints page) starts with a profile of the plant: heat generator, control units, refrigerant circuit or boiler, sensors, domestic hot water, buffer, electric heater, energy storage system, heating circuits and the actuators and sensors listed by the device itself. The profile is also stored as JSON in `info.plantProfile`. See [Bus topology analysis and plant profile](#bus-topology-analysis-and-plant-profile).
- **Data points** updated to the current open3e state; DID 1238 now lists the actuators and sensors fitted to a device.

---

## What's new in v1.3.0

- **Scan status line:** Device scan and data point scan run in the background. A status line below the scan buttons shows progress and the final result, in green on success and in red on failure. The device scan saves the list of devices itself; reload the page (F5) to see it. This also fixes an empty device list after a gateway scan with admin 7.8.25 or newer.
- **Gateway configuration:** The MQTT broker field is now called *MQTT broker used by the gateway* and defaults to `mqtt://localhost`.
- **Data points and enumerations** updated to the current open3e state; the texts of `OpStates` were corrected.
- **Datapoints tab**: saving no longer clears the descriptions of the schedules in the configuration

---

## What's new in v1.2.0

### Only an ESP32 on the CAN bus, everything over TCP/IP

With the [open3e-esp32](https://github.com/boonkerz/open3e-esp32) gateway, the Viessmann CAN bus needs only an ESP32 with a CAN transceiver. The ioBroker host needs no CAN adapter: it communicates with the gateway completely over TCP/IP, through the gateway's REST API (UDS reads and writes) and an MQTT broker (passively received frames). The adapter's functionality stays the same: device and data point scan, Collect, energy meters, schedules and writes. Writes additionally require *Raw write* to be enabled on the gateway. Local CAN adapters keep working unchanged. Setup is described in [Alternative: open3e-esp32 gateway](#alternative-open3e-esp32-gateway).

### Raw interface for external decoders

The gateway exposes raw UDS data and raw CAN frames for software that decodes them on its own. In gateway mode the adapter uses this path; the meaning of the bytes stays with ioBroker's own codec. See [Raw interface of the gateway](#raw-interface-of-the-gateway).

### Gateway health and self-healing

The connection state follows the gateway's own health. If the gateway becomes unhealthy, the log says whether the broker or the CAN bus is at fault, and the connection is marked as down. When the gateway recovers, the adapter restarts itself to reconnect.

---

## Quick start

**Prerequisites**

- A USB-to-CAN or CAN adapter connected to the external or internal CAN bus of your Viessmann E3 device.
- A Linux-based host system (only Linux is supported).
- The CAN adapter is up and visible in the system, e.g. as `can0` (verify with `ifconfig`).
- Refer to the [open3e project wiki](https://github.com/open3e/open3e/wiki/020-Inbetriebnahme-CAN-Adapter-am-Raspberry) for CAN adapter setup details.

> **Important:** Make sure no other UDSonCAN client (e.g. open3e) is running while setting up this adapter for the first time. Parallel UDS communication will cause errors in both applications.

**First-time setup – at a glance**

1. Install the adapter and open its configuration dialog.
2. Configure your CAN adapter(s) on the **CAN Adapter** tab and save.
3. Scan for E3 devices on the **List of UDS Devices** tab.
4. Scan for data points on the **List of Data Points** tab (takes up to 5 minutes).
5. Set up read schedules on the **Assignments** tab and save.

The detailed steps are described in the [Configuration guide](#configuration-guide) below.

---

## Configuration guide

### Step 1 – CAN adapter

Open the adapter configuration dialog and go to the **CAN Adapter** tab.

- Enter the name of your CAN interface (default: `can0`).
- Check **Connect to adapter** for each interface you want to use.
- Press **SAVE**. The adapter instance will restart and connect to the CAN bus.

If you have a second CAN bus (e.g. internal bus), configure it as the second adapter here. A second **Assignments** tab will appear once the second adapter is configured.

### Alternative: open3e-esp32 gateway

Instead of a local CAN adapter, a bus can be read through an [open3e-esp32](https://github.com/boonkerz/open3e-esp32) gateway. Set **Connection type** to *open3e-esp32 gateway* for that bus and fill in:

- **Gateway REST URL**, e.g. `http://open3e-esp32.local`
- **MQTT broker used by the gateway**, e.g. `mqtt://localhost`, and the **MQTT base topic**. Enter the same broker that is set in the gateway's settings, often the MQTT adapter of ioBroker. The base topic must match the gateway's own `mqtt.baseTopic` setting (default `open3e`).

  > **Note:** `localhost` only works from the adapter's point of view, if the broker runs on the ioBroker host. In the gateway's own settings, enter the network address of that host instead. With `localhost` there, the gateway would look for the broker on itself.
- **MQTT username and password**, if the broker needs them.

On every start the adapter tells the gateway which CAN IDs to relay raw. The list is derived from the energy meters and the Collect IDs of your devices, so you don't configure it on the gateway.

The gateway needs open3e-esp32 version 0.2.0 or newer. That version provides the raw API version 1 this adapter expects, and the adapter logs the firmware version it finds at each start.

Rules for gateway mode:

- **The gateway's own data point selection (Datenpunkte tab) is independent of ioBroker's.** Configure the data points to read and their schedules in ioBroker as usual; open3e-esp32 polls and publishes its own selection to its own decoded MQTT topics at the same time, and the two don't interfere. The one setting the adapter does manage on the gateway is the relayed raw CAN ID list (see above): a change made there by hand in the gateway's web UI stays only until the next adapter restart.
- **Writing data points requires Rohes Schreiben on the gateway.** In gateway mode every write goes through the gateway's raw write path. Enable **Rohes Schreiben freigeben** under the gateway's **Settings → Bus** tab, next to *Schreiben freigeben*. The adapter never sets this switch itself, because it bypasses the open3e data point checks.
- **Only one master may talk on a bus.** Don't run another open3e instance, for example on a Raspberry Pi, on the same bus.

### Step 2 – Device scan and energy meter detection

Go to the **List of UDS Devices** tab and press the **Scan** button.

- The scan runs in the background and takes from a few seconds (local CAN bus) to about two minutes (gateway). Progress and result are shown in the **Scan status** line below the button.
- When the scan is done, the adapter saves the list of devices to the configuration itself, and the instance restarts. Reload the page (F5) to see the list in the open configuration dialog. If nothing changed, nothing is saved. The final result in the scan status is shown in green, or in red if the scan failed or found no device.
- All E3 devices found on the bus are listed. You can rename devices in the second column — these names are used as identifiers in ioBroker's object tree. Press **SAVE** after renaming.

> During the device scan, the adapter also reads the device's data format configuration (data point 382), including temperature units (°C or °F) and date/time formats. This is stored and used during subsequent data point scans.

**Energy meter detection**

While the device scan runs, the adapter passively listens on the CAN bus for broadcasts from E380 and E3100CB energy meters. No additional scan time is needed — detection happens in parallel. The result is stored and shown:

- In the adapter configuration dialog (**List of UDS Devices** tab) as a text summary.
- In the **e3oncan datapoints** page as individual cards for each detected meter type (see [below](#e3oncan-datapoints-tab)).

### Step 3 – Data point scan

Go to the **List of Data Points** tab, press **Start scan …** and confirm with **OK**.

> **Be patient** – the scan may take up to 5 minutes. It runs in the background; progress and result are shown in the **Scan status** line below the button.

What the scan does:
- Discovers all available data points for each device.
- Adds metadata (description, unit, read/write access) to each data point object.
- Sets physical units based on the device format configuration found in step 2.
- Creates the full object tree for each device in ioBroker.
- Detects Collect-capable devices by passively listening for their time broadcasts on the CAN bus (no extra scan time needed — runs in parallel). A pin icon appears in the device card header of the **e3oncan datapoints** page for each detected device.

This step is not strictly mandatory for read-only use, but it is **strongly recommended** – and **required** if you want to write to any data point.

> **Restart after the scan if you plan to write.** A data point newly discovered by this scan is recorded on disk right away, but the running adapter instance keeps using the data point dictionary it loaded at startup until it restarts. Writing to a data point the scan *just* found will fail with an "Encoding of data failed" error until you restart the adapter once. Data points that were already known before the scan are unaffected.

**Save data point values to object tree during scan**

By default the scan also writes the current value of each data point into the object tree (`json`, `raw`, `tree` states). You can adjust the behavior using the option **Save data point values ​​in the object tree during scan** above the scan button. If this option is disabled, the adapter updates values and metadata for already existing data point objects, but does not create new ones – those are created automatically the first time data is received after the scan.

This option is useful if you want to avoid a large number of state writes during the scan (e.g. on systems with many devices). If you previously ran a scan with values stored and now want a clean slate, you can safely delete any device's `json`, `raw`, or `tree` sub-objects from the ioBroker object tree — the adapter will recreate them automatically when it next receives data. **Note:** Deleting a large number of objects at once causes ioBroker to fire many internal events simultaneously, which can briefly spike RAM usage. Delete in small batches if your system is under memory pressure.

> **Note on history adapters:** Deleting objects does **not** delete the historical data stored by a history adapter (History, InfluxDB, SQL). The recorded values remain in the adapter's backend and reappear in charts once the state ID is re-created. However, the history subscription configuration (the "enabled" flag on the object) is lost when an object is deleted and must be re-enabled manually on the new object.

> **Warning:** Never delete the `info` channel (e.g. `e3oncan.0.info`). It holds scan results, energy meter detection, delays, active flags, bus topology summaries, and the CAN connection state. Deleting it will cause loss of configuration that cannot be automatically recovered.

**Bus topology analysis**

After the scan completes, the adapter automatically generates a bus topology summary and a plant profile and stores them in the `info` channel: `info.topology` (JSON), `info.plantProfile` (JSON) and `info.topologyHtml` (HTML). See [Bus topology analysis and plant profile](#bus-topology-analysis-and-plant-profile) below for details.

After the scan, browse and manage the discovered data points using the **e3oncan datapoints** page (see [below](#e3oncan-datapoints-tab)).

### Step 4 – Assignments and schedules

The recommended way to configure read schedules and per-device Collect mode is the **e3oncan datapoints** page (see [below](#e3oncan-datapoints-tab)).

**Energy meters**

If the device scan detected E380 or E3100CB energy meters, a card for each detected meter appears in the **e3oncan datapoints** page. Activate collecting with the **Collect** toggle on the card. Use the **Delay (s)** field to set the minimum interval between value updates in ioBroker. The default of 5 seconds is recommended — energy meters transmit more than 20 values per second, and setting this to 0 will put significant load on ioBroker.

Press **Save & Close** when done. Check the object tree to verify that data is being collected.

---

## Bus guard

The identifier of a UDS request on the CAN bus says which device is addressed, not who is asking. On the internal CAN bus of some devices (e.g. Vitocal 200-A ie), the controller of the system talks UDS to the other units itself. During commissioning and software updates it opens sessions, starts routines, resets units and downloads data to them. A request of the adapter in the middle of such a transfer reaches the same receiver and may disturb it.

The bus guard watches all diagnostic messages on the UDS bus (CAN IDs `0x680`–`0x6FF`) and keeps the adapter quiet:

- **Programming of a control unit** (session change, reset, routine, download by another device): nothing is sent until the bus has been free of such messages for the **hold time** (default 10 minutes). Each further message of this kind extends the hold. Cyclic reads are skipped, not caught up later. Writes are refused with a warning in the log. A device scan or data point scan is aborted; the list of devices and the data points of the last complete scan are kept unchanged.
- **Ordinary requests of another device**: before the adapter sends a request to the same device, it waits for a gap of 150 ms, at most 1.5 s.

The guard is switched on by default, also on the external bus, where it normally never becomes active. It can be switched off and the hold time can be changed on the **CAN Adapter** tab. After the start of the adapter, it listens for 2 s before the first request; before a scan it must have listened for at least 10 s. A hold survives a restart of the adapter.

The state is shown in `info.busguard`: `state` (`free`/`hold`), the service and CAN ID that caused the hold (`sid`, `id`), `since`, `until`, `remaining` and counters. Press `info.busguard.release` to end a hold early when you know the commissioning run is over. The next programming message starts a new hold.

With an **open3e-esp32 gateway** the gateway's own bus guard protects the bus. The adapter shows its state in `info.busguard` and forwards `release` to the gateway. Requests refused by the gateway are treated the same way as above.

The bus guard is the same as in open3e and open3e-esp32 (same classification and parameters). One difference: the adapter waits for a gap only after traffic to the device it is about to address, because it reads several devices in parallel. Even with the bus guard, it is still recommended to stop the adapter during commissioning or a software update: the guard cannot foresee the first message of such a run.

## Bus topology analysis and plant profile

After the data point scan, the adapter analyses all bus topology data collected during the scan, derives a profile of the plant and stores the result in three states in the `info` channel:

| State | Role | Content |
|---|---|---|
| `info.topology` | `json` | Structured JSON: list of UDS-accessible devices and all topology elements, deduplicated across all topology matrices |
| `info.plantProfile` | `json` | Structured JSON: plant profile (see below) |
| `info.topologyHtml` | `html` | Rendered HTML: plant profile, then the tables of devices and topology elements, color-coded by bus type, with a **UDS** badge on devices that are also UDS-accessible |

The **Topology** button on the [e3oncan datapoints page](#e3oncan-datapoints-tab) shows `info.topologyHtml`.

**Plant profile**

The plant profile describes the configuration of the plant: heat generator (heat pump or gas condensing boiler, with nominal capacity), the role of each control unit, refrigerant circuit or boiler, flow and pressure sensor, diverter valve, domestic hot water, circulation pump, buffer, solar, electric heater, energy storage system (e.g. Vitocharge VX3: inverter and battery), heating circuits and the actuators and sensors the device lists in DID 1238. An energy storage system on a CAN bus of its own also gets a profile.

It is derived from which data points the scan found and from their values at scan time, for example a sensor that answers with status `not_available` is not fitted. This works with and without saving data point values during the scan. A scan limited to selected data points keeps the previous profile. The detection rules follow the plant view of [open3e-esp32](https://github.com/boonkerz/open3e-esp32) by boonkerz.

**Displaying the HTML table**

The easiest way to display the topology in ioBroker is to use a dashboard tool that can render HTML states:

- **jarvis**: Add a **stateHTML** widget → select `e3oncan.x.info.topologyHtml`.
- **vis / vis2**: Add a **basic – String (unescaped)** or **HTML** widget → select `e3oncan.x.info.topologyHtml`.

> **Note:** The `info.topology` and `info.topologyHtml` states may be too large for the standard ioBroker admin state editor dialog to display. This is a known limitation of the admin UI for large string states. The states are written correctly and can be consumed normally by scripts and widgets.

---

## e3oncan datapoints tab

The **e3oncan datapoints** page is the primary place for browsing data points and configuring UDSonCAN read schedules and per-device Collect mode. It opens in a new browser tab when you click the **Datapoints** link button in the adapter's instance row in the ioBroker admin instances view.

**Browsing data points**

All devices and any detected energy meters are shown as expandable cards, starting collapsed so you get an overview of your whole system at a glance. Click a card header to expand it. The search box filters by name or ID, and matching cards are expanded automatically.

If a data point scan has not been performed yet for a device, a warning banner is shown at the top of the page as a reminder. If a scan has been done but the Collect auto-detection introduced in v1.x has not yet run, an info banner recommends running a new data point scan. This hint can be permanently dismissed per instance with the **Don't show again** button.

**Device cards**

Each device card lists its data points with ID, name, codec, and schedule settings. The Collect toggle and min. update time appear in the card header. If Collect traffic from the device was detected during the data point scan, a green pin icon is shown in the card header as a confirmation. If any data points are scheduled, a green **N scheduled** badge appears — click it to expand the card and show only the scheduled data points. Click the badge again to remove the filter; clicking the card header removes the filter and collapses or fully expands the card, depending on whether the badge had opened it.

**Energy meter cards**

If energy meters were detected during the device scan (see [Step 2](#step-2--device-scan-and-energy-meter-detection)), a card for each detected meter appears at the top of the page. Use the **Collect** toggle to activate data collection, and the **Delay (s)** field to set the minimum interval between value updates in ioBroker.

**Scheduling**

For each data point you can:
- Check **On start** – the data point is read once when the adapter starts.
- Enter an **Interval (s)** – the data point is read repeatedly at that interval.

Both options can be combined. Use the schedule filter (All / On Start / Interval) to quickly focus on already-scheduled data points.

**Topology**

The **Topology** button in the toolbar opens the plant profile and the bus topology in a modal dialog. Both are generated automatically after each data point scan (see [Bus topology analysis and plant profile](#bus-topology-analysis-and-plant-profile)). The button is disabled until topology data is available.

**Saving**

Press **Save** to apply your changes without closing the tab. **Save & Close** saves and closes the tab, returning you to the instances view. **Discard & Close** closes the tab without saving — no adapter restart is triggered. An **Unsaved changes** badge appears whenever there are pending changes.

> **Note:** When saving, the schedules for all devices shown in this tab are rebuilt from the current UI state. Schedules for devices not listed here (e.g. added directly in the adapter configuration dialog) are preserved unchanged. If the same device has schedules in both places, the datapoints tab wins on save. Duplicate entries are removed automatically.

---

## Reading data points

Data points are read automatically according to the schedules you configured. Values appear in ioBroker's object tree under the device name, organised into `json`, `raw` and `tree` sub-objects with human-readable names and metadata.

**Reading a specific data point on demand**

You can request any data point at any time by editing the state `e3oncan.0.<DEVICE>.cmnd.udsReadByDid` and entering a list of data point IDs, for example `[3350, 3351, 3352]`. If the data point is available on the device, the value will appear in the object tree and can be used in read schedules.

The numerical scan range is currently limited (e.g. 256–3338 in version 0.11.0). Use `udsReadByDid` to probe data points outside this range.

---

## Writing data points

Writing is intentionally simple: change the value of the corresponding state in ioBroker and save it **without** checking the `Acknowledged` (ack) checkbox. The adapter detects the unacknowledged write and sends it to the device.

About 2.5 seconds after writing, the adapter reads the data point back from the device and stores the confirmed value. If the state is not acknowledged after this, check the adapter log for error details.

**Whitelist of writable data points**

Writing is restricted to data points on a whitelist, stored at:

```
e3oncan.0.<DEVICE>.info.udsDidsWritable
```

You can extend the list by editing this state. Save it **without** checking `Acknowledged`.

Some data points cannot be changed even if whitelisted – the device will return a negative response. The adapter then retries with an alternative service (internal CAN bus only). Always verify write operations by checking whether the value was acknowledged.

---

## Raw interface of the gateway

The open3e-esp32 gateway offers two raw paths for software that decodes CAN data on its own:

- **REST:** `GET /api/rawread` returns the unmodified UDS response bytes for up to 10 data point IDs per request. `POST /api/rawwrite` sends raw value bytes with service `0x2E`, and only while *Rohes Schreiben freigeben* is enabled on the gateway.
- **MQTT:** CAN IDs listed in the gateway's `rawCanIds` setting are published unchanged to `<base topic>/raw/<id-hex>`, as `{"dlc": 8, "data": "21fa01b3...", "ts": 1725455669123}`.

Neither path uses the open3e codec or the data point database, so nothing is decoded or validated on the gateway. In gateway mode, ioBroker.e3oncan uses this interface, and its own codec decides what the bytes mean. Protocol details and the scan endpoints are in [docs/raw-gateway-api.md](/#/docs/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md).

## Data points and metadata

For detailed information about how data points are structured, how variant data points and metadata work, and how temperature/date/time formats are handled, please refer to [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md).

---

## Energy meters

Energy meters are detected automatically during the device scan. No manual configuration is needed. The adapter assigns a state name in ioBroker's object tree based on where each meter was found:

| Channel | CAN address | State name |
|---|---|---|
| UDS CAN | 98 | `e380` |
| UDS CAN | 97 | `e380_97` |
| 2nd CAN | 98 | `e380_98` |
| 2nd CAN | 97 | `e380_97` |

`e380` (without suffix) is used for CAN address 98 on the UDS CAN channel to preserve backward compatibility with existing installations. `e3100cb` is always used for the E3100CB.

The collect delay (default 5 s) can be adjusted per meter type in the **e3oncan datapoints** page. Changes take effect after the adapter restarts.

### E380 data and units

Up to two E380 energy meters are supported. Data point IDs depend on the device's CAN address:

- **CAN address 97:** data points with even IDs
- **CAN address 98:** data points with odd IDs

| ID | Data | Unit |
|---|---|---|
| 592, 593 | Active Power L1, L2, L3, Total | W |
| 594, 595 | Reactive Power L1, L2, L3, Total | var |
| 596, 597 | Absolute Current L1, L2, L3; cosPhi | A, — |
| 598, 599 | Voltage L1, L2, L3; Frequency | V, Hz |
| 600, 601 | Cumulated Import, Export | kWh |
| 602, 603 | Total Active Power, Total Reactive Power | W, var |
| 604, 605 | Cumulated Import | kWh |

### E3100CB data and units

| ID | Data | Unit |
|---|---|---|
| 1385_01 | Cumulated Import | kWh |
| 1385_02 | Cumulated Export | kWh |
| 1385_03 | State: −1 = feed-in / +1 = supply | — |
| 1385_04 | Active Power Total | W |
| 1385_08 | Active Power L1 | W |
| 1385_12 | Active Power L2 | W |
| 1385_16 | Active Power L3 | W |
| 1385_05 | Reactive Power Total | var |
| 1385_09 | Reactive Power L1 | var |
| 1385_13 | Reactive Power L2 | var |
| 1385_17 | Reactive Power L3 | var |
| 1385_06 | Current, Absolute L1 | A |
| 1385_10 | Current, Absolute L2 | A |
| 1385_14 | Current, Absolute L3 | A |
| 1385_07 | Voltage L1 | V |
| 1385_11 | Voltage L2 | V |
| 1385_15 | Voltage L3 | V |

---

## FAQ and limitations

**Why use Collect and UDSonCAN together?**

Collect gives you real-time data for everything the devices exchange among themselves – fast-changing values like energy flow, and slowly changing values like temperatures, all updated the moment they change. UDSonCAN lets you access data that is not broadcast spontaneously, typically setpoints and configuration values. Combining both gives you the most complete and up-to-date picture of your system.

**Which devices support Collect mode?**

At present, the collect protocol is known for:
- Vitocal / HPMUMASTER (Collect ID `0x693`, internal CAN bus)
- Vitocharge VX3 and Vitoair / EMCUMASTER (Collect ID `0x451`, external and internal CAN bus)

The Collect CAN IDs are assigned automatically based on the UDS device name during the device scan. A device not listed above will not have a Collect ID assigned automatically; it can be entered manually in the adapter configuration.

**Can I use open3e at the same time?**

Yes, with conditions. If you only use Collect mode in this adapter, open3e can run alongside it without any restrictions. If you use UDSonCAN here, do not run open3e for the same devices simultaneously – this causes sporadic communication errors in both applications.

**The adapter stopped working after a Node.js upgrade. What do I do?**

From adapter version 1.0.3, the native CAN module (socketcan) uses N-API and no longer requires rebuilding after a Node.js upgrade. If you are running an older version, upgrade the adapter first. If the problem persists after upgrading, please open an issue.

**What is different from the open3e project?**

- Direct integration into ioBroker: configuration via dialogs, data visible directly in the object tree.
- Real-time Collect mode in addition to UDSonCAN.
- Writing data is simpler: just change a state value and save without acknowledging.
- No MQTT required (though MQTT is of course available via normal ioBroker configuration).
- 64-bit integer encoding for writes is limited to values below 2^52 (4,503,599,627,370,496). Decoding works correctly over the full 64-bit range.

**Can I request data points outside the scan range?**

Yes. Edit the state `e3oncan.0.<DEVICE>.cmnd.udsReadByDid` and enter a list of data point IDs, e.g. `[3350, 3351, 3352, 3353]`. Available data points will appear in the object tree and can be used in read schedules. Unavailable data points produce a "Negative response" message in the log.

---

## Donate

<a href="https://www.paypal.com/donate/?hosted_button_id=WKY6JPYJNCCCQ"><img src="https://raw.githubusercontent.com/MyHomeMyData/ioBroker.e3oncan/main/admin/bluePayPal.svg" height="40"></a>  
If you enjoyed this project — or just feeling generous, consider buying me a beer. Cheers! :beers:

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.5.1 (2026-12-18)
* (MyHomeMyData) Update of list of data points for E3 devices to version 20261212 (common): noise reduction (DIDs 2540 and 1439–1445) is decoded and can be written, compressor speed statistics added to DID 2369, details see [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md#v151). The tree objects of these data points and of DID 2370 are recreated on adapter start - pls. check scripts using the fields `Unknown…` or the raw values
* (MyHomeMyData) Fix: the end time 24:00 of a time schedule was shown as 00:00:00, and writing the schedule back changed it to 0:00 on the device

### 1.5.0 (2026-12-05)
* (MyHomeMyData) Names of heating circuits (DIDs 627–634) are decoded in any length up to 40 bytes, also after renaming in ViCare. So far, such names were stored as raw `DeviceSpecific` data points on some devices (e.g. Vitodens). Devices with fixed length (40 bytes) keep it, values are padded when writing. Existing installations are switched on adapter start: states `06xx_DeviceSpecific` are replaced by `06xx_CentralHeating…CircuitName` - pls. check scripts using the old names. Details see [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md#v150-2026-12-05)
* (MyHomeMyData) Data point scan removes outdated variant definitions of a device when the device matches the common definition
* (MyHomeMyData) Data points with variable length are not written using service 0x77
* (MyHomeMyData) Update of list of data points for E3 devices to versions 20261128 (common) and 20261127 (variants): circuit names 627–634 and DIDs 873, 875, 876 (hygiene program of the ViCare app) are marked as writable (`rw`), details see [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md#v150-2026-12-05)
* (MyHomeMyData) Text data points (e.g. circuit names) containing a NUL character are not written
* (MyHomeMyData) Gateway: a device scan that did not complete (e.g. the gateway restarted during its scan) is reported as failed, incl. the reset reason reported by the gateway; the list of devices is not changed. Short periods without answer of the gateway (up to 30 s) are tolerated
* (MyHomeMyData) Bus guard: no requests while another device is programming a control unit (commissioning, software update), e.g. on the internal CAN bus of Vitocal 200-A ie. Same function as in open3e and open3e-esp32; state in `info.busguard`, settings on the CAN Adapter tab. With the gateway, its own bus guard is shown and used. Details see [Bus guard](#bus-guard)
* (MyHomeMyData) Fix: invalid data point numbers (e.g. typo `[627.628,629]` in `cmnd.udsReadByDid`, or in the list of data points of a schedule) created states with an empty folder name. Such commands are ignored now with a warning; invalid entries of a schedule are skipped
* (MyHomeMyData) Fix: with the gateway, a data point scan was reported as stopped (no progress for 10 s) when the scan result of the gateway contained no data points for a device
* (MyHomeMyData) Fix: after a data point scan, writing was refused ("Writing not allowed") until the adapter was restarted

### 1.4.0 (2026-11-25)
* (MyHomeMyData) Plant profile: the data point scan derives the configuration of the plant (heat generator, control units, sensors, actuators, heating circuits, energy storage system) and shows it in the topology view; also stored as JSON in info.plantProfile. Detection rules after open3e-esp32 by boonkerz
* (MyHomeMyData) Update of list of data points for E3 devices to version 20261124 (common); DID 1238 is decoded as list of the actuators and sensors of a device, details see [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md#v140-2026-11-25)
* (MyHomeMyData) Update of enumerations: new device DCIOU
* (MyHomeMyData) Dependency updates (mqtt 5.16.1)

### 1.3.0 (2026-11-17)
* (MyHomeMyData) Device scan and data point scan run in the background; progress and result are shown in a new scan status line below the scan buttons (states info.scanStatus and info.scanStatusHtml), the result in green on success and in red on failure. Fixes an empty device list after a device scan with admin 7.8.25 or newer, which drops answers after 30 s (ioBroker.admin#3737)
* (MyHomeMyData) The device scan saves the list of devices to the configuration itself, and restarts the instance
* (MyHomeMyData) Only one scan can run at a time
* (MyHomeMyData) Gateway: the MQTT broker field is now labelled "MQTT broker used by the gateway" and defaults to mqtt://localhost; the old default suggested a broker on the gateway itself
* (MyHomeMyData) Update of list of data points for E3 devices to version 20261101 (common) and 20261022 (variant)
* (MyHomeMyData) Update of enumerations to version 20261116; the values of OpStates were corrected (open3e#145)
* (MyHomeMyData) Datapoints tab: saving no longer clears the descriptions of the schedules in the configuration

### 1.2.0 (2026-10-15)
* (MyHomeMyData) Added open3e-esp32 gateway as optional connection type per CAN bus (REST for UDS, MQTT for passively received frames)
* (MyHomeMyData) Gateway: device and data point scan run on the gateway's scan engine, with progress in the log
* (MyHomeMyData) Gateway: energy meters and Collect devices are detected as on a local bus
* (MyHomeMyData) Gateway: relayed CAN IDs are configured automatically on each start
* (MyHomeMyData) Gateway: connection state follows the gateway's health; the adapter restarts itself when the gateway recovers
* (MyHomeMyData) Requires Node.js 22.22.2 or newer, or Node.js 24.15 or newer. The adapter is tested with Node.js 22, 24 and 26
* (MyHomeMyData) Fixed the connection state after a reconnect during the device scan: a local CAN bus that stops afterwards is now reported and sets the connection state to disconnected

### Older versions

Older changelog entries are available in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2024-2026 MyHomeMyData <juergen.bonfert@gmail.com>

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
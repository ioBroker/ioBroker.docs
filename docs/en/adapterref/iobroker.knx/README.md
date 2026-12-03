![Logo](admin/knx.png)

# ioBroker.knx

[![NPM version](http://img.shields.io/npm/v/iobroker.knx.svg)](https://www.npmjs.com/package/iobroker.knx)
[![Downloads](https://img.shields.io/npm/dm/iobroker.knx.svg)](https://www.npmjs.com/package/iobroker.knx)

[![NPM](https://nodei.co/npm/iobroker.knx.png?downloads=true)](https://nodei.co/npm/iobroker.knx/)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.**
For more details and for information how to disable the error reporting see
[Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!
Sentry reporting is used starting with js-controller 3.0.
The developer is not able to get any further special information about the system/config/user/environment.
In case no license is found, the adapter version and host ID are also reported.

#### Table of contents

* [Description](#description)
* [Requirements](#requirements)
* [License requirements](#license-requirements)
* [Features](#features)
* [Quick Start & Installation](#quick-start--installation)
* [How to Use — Step-by-Step Guide](#how-to-use--step-by-step-guide)
    * [1. Install & Activate the License](#1-install--activate-the-license)
    * [2. Configure Gateway & KNX IP Secure](#2-configure-gateway--knx-ip-secure)
    * [3. Import ETS Project (`.knxproj`) & Review Dialog](#3-import-ets-project-knxproj--review-dialog)
    * [4. Objects, Flags & Data Point Types (DPT)](#4-objects-flags--data-point-types-dpt)
    * [5. GA-Tools: Properties, Multiselect, Status-Actuator & Direct Control](#5-ga-tools-properties-multiselect-status-actuator--direct-control)
    * [6. Direct Link: Connect KNX with Foreign ioBroker States](#6-direct-link-connect-knx-with-foreign-iobroker-states)
    * [7. Best Practices & Troubleshooting](#7-best-practices--troubleshooting)
* [Planned features](#planned-features)
* [Changelog](#changelog)

## Description

* **English:** This adapter connects ioBroker to standard KNX/IP gateways — including **KNX IP Secure (TCP Tunneling)** — and imports `.knxproj` project files exported from ETS (ETS 4 through ETS 6.4+). It automatically creates the group address object tree, assigns devices to rooms, detects actuator/status pairs, and lets you link KNX group addresses directly with any other ioBroker adapter.
* **Deutsch:** [Ausführliche bebilderte Anleitung auf Deutsch (How-to-Use)](https://github.com/ioBroker/ioBroker.knx/blob/master/docs/de/README.md)
* **Русский:** [Установка и базовая настройка адаптера](https://github.com/ioBroker/ioBroker.knx/blob/master/docs/ru/README.md)

> **Important:** Starting with KNX Adapter Version 2.x, licensing is managed via [https://iobroker.net](https://iobroker.net/). Always keep `js-controller` and `admin` up to date.
>
> **Before you begin:** Make sure every communication object in your ETS project has a valid DPT assigned and devices are placed in your building structure.

## Requirements

* **Node.js** `>= 22.19.0`
* **ioBroker.admin** `>= 7.6.20`
* **ioBroker.js-controller** `>= 6.0.11`

Without these minimum versions, the adapter cannot be installed or may not operate properly.

## License requirements

* **Up to 500 data points:** Free of charge — no registration or license key required.
* **More than 500 data points:** Requires a yearly or permanent license from [https://iobroker.net/www/pricing](https://iobroker.net/www/pricing).

To use this adapter in ioBroker, you must accept the source code license ([CC-NC-BY](#license)).

## Features

* **KNX/IP Tunneling & KNX IP Secure (TCP Tunneling):** Full support for standard UDP tunneling and encrypted KNX IP Secure with `.knxkeys` ETS keyring import (credentials stored AES-192-CBC encrypted).
* **ETS 4 – ETS 6.4+ `.knxproj` Import:** Imports plain and **password-protected** ETS project files (works reliably over both HTTPS and plain HTTP).
* **Interactive ETS Import Review Dialog:** Detects missing/invalid DPTs, missing flags, and duplicate IDs before writing objects, offers bit-size-filtered DPT suggestions, bulk quick-fixes, and applies changes via **hot-reload without restarting the adapter**.
* **Non-blocking Startup Synchronization:** Reads initial values of `R`+`W` group addresses in the background without blocking adapter readiness or live telegrams.
* **ETS-like Object Structure & Room Assignment:** Automatically builds the GA hierarchy and assigns devices into rooms (ideal for VIS / MobileUI / Material).
* **Automatic Actuator–Status Detection:** Heuristically pairs actuator GAs and status GAs and keeps both synchronized.
* **GA-Tools:** Powerful web UI to inspect and batch-edit GA properties, flags, DPTs, actuator–status relations, and test bus communication via **Direct Control**.
* **Direct Link Engine (KNX ↔ Foreign ioBroker States):** Link any non-KNX ioBroker state (Zigbee, Homematic, Shelly, Hue, WLED, weather sensors, time/date, etc.) directly with a KNX GA — **even when a Status-GA relation is already configured** — including direction control, **DPT1 Toggle (switch on/off)**, value inversion, min/max scaling, type conversions (RGB, Date/Time, 14-byte strings), `GroupValueRead` responses, and echo/loop protection.
* **100% Local:** No cloud or internet connection required during operation.

## Quick Start & Installation

1. Open the ioBroker Admin UI and navigate to the **Adapters** tab.
2. Search for **KNX** (`iobroker.knx`) and click **Install (+)**.
3. Once the instance (`knx.0`) is created, the adapter configuration page opens automatically.

---

## How to Use — Step-by-Step Guide

### 1. Install & Activate the License

> If your ETS project uses **500 or fewer group addresses**, you can skip this step and jump straight to [Step 2](#2-configure-gateway--knx-ip-secure).

On first start, the adapter displays your current license status and Host ID:

* **(1)** Your **System / Host ID** (required when creating a license on `iobroker.net`).
* **(2)** Click here to open the license dialog.

![License first start](docs/pictures/knxV2-first-start-mod.jpg)

You have two ways to add your license:

* **(1)** Fetch your license directly online from your `iobroker.net` account, **or**
* **(2)** Paste a license key you generated manually on [https://iobroker.net](https://iobroker.net/).

![Install license options](docs/pictures/knxV2-2-1-Install-License-mod.jpg)

When using online retrieval **(1)**, enter your `iobroker.net` credentials:

![Online license login](docs/pictures/knxV2-2-2-Install-License-online-mod.jpg)

Select the license assigned to your Host ID:

![Select online license](docs/pictures/knxV2-2-3-Install-License-online-mod.jpg)

Confirm and save the dialog — the adapter now unlocks the licensed number of data points:

![Save applied license](docs/pictures/knxV2-2-4-Install-License-online-mod.jpg)

---

### 2. Configure Gateway & KNX IP Secure

Open the **CONFIGURATION** tab of your `knx.0` instance to configure the KNX gateway connection, optional KNX IP Secure settings, and ETS project upload:

![KNX Adapter Configuration & KNX IP Secure](docs/pictures/knx-config-secure-import.jpg)

#### Standard Gateway Settings

| # | Field | Description |
|---|---|---|
| **(1)** | **KNX Gateway IP** | IPv4 address of your KNX/IP interface or router (e.g., `192.168.1.20`). |
| **(2)** | **KNX Gateway Port** | Port of the KNX/IP gateway (default: `3671`). |
| **(3)** | **Physical KNX address** | Individual KNX address used by this ioBroker instance (e.g., `1.1.250`). **Important:** This must **not** be the physical address of the gateway itself, and must **not** end in `.0`! |
| **(4)** | **KNX packages per second** | Rate limit for outgoing KNX telegrams (default: `20`–`25`, max recommended `40`). Lower this value if your gateway disconnects under heavy bus load. |
| **(5)** | **local ioBroker IP** | Local network interface IP to bind to (`0.0.0.0` binds to all interfaces; select a specific LAN IP on multi-homed hosts or Docker setups). |
| **(6)** | **loglevel** | Adapter log verbosity (`Info` for normal operation; switch to `Debug` / `Silly` for troubleshooting). |
| **(11)** | **KNX adapter licensing** | Displays your Host ID, license validity, and active datapoint count vs. limit. |
| **(12)** | **GA-TOOLS** | Switches to the [GA-Tools](#5-ga-tools-properties-multiselect-status-actuator--direct-control) management view. |

#### KNX IP Secure (TCP Tunneling)

If your KNX/IP interface uses **KNX IP Secure**, enable and configure it directly in the **KNX IP Secure** card:

* **(7) Enable KNX IP Secure (TCP Tunneling):** Activates encrypted KNX IP Secure tunneling over TCP (port `3671`).
* **(8) IMPORT `.KNXKEYS` FILE:** Click to upload the `.knxkeys` keyring exported from ETS (ETS → Project → Export Security Keyring). Enter the keyring password when prompted.
  * The adapter automatically reads the **Interface**, available **Tunneling Users**, **User ID**, **User Password**, and **Tunneling Individual Address** (and selects a valid tunneling slot automatically).
  * **Important:** Always select a **Tunneling User** (`User ID >= 2`), **not** the Commissioning User (`User ID = 1`), unless explicitly required by your gateway.
  * All sensitive credentials (passwords / keys) are stored **AES-192-CBC encrypted** in ioBroker.

> Click **Save** at the bottom of the configuration page to apply your gateway settings.

---

### 3. Import ETS Project (`.knxproj`) & Review Dialog

In the **upload KNX project file** card (see screenshot above):

* **(9) only import new datapoints:**
  * **Checked (default):** Keeps existing ioBroker KNX objects, custom flags, status relations, and Direct Links intact; only adds newly discovered group addresses.
  * **Unchecked:** Recreates existing group address objects from the `.knxproj` file as well.
* **(10) Drag & Drop / File Selector:** Drop your `.knxproj` export from **ETS 4, ETS 5, or ETS 6 (up to ETS 6.4+)** here, or click to select it.
  * **Password-protected `.knxproj` files** are fully supported — a password prompt will appear automatically (works over both HTTPS and plain HTTP).

#### ETS Import Review & Correction Dialog

Before objects are written to ioBroker, the adapter validates every parsed group address (DPT presence & bit-size compatibility against the ETS communication object size, Read/Write flags, and duplicate Object IDs). Whenever issues are detected, the **ETS Import Review & Correction** dialog opens automatically:

![ETS Import Review and Correction Dialog](docs/pictures/knx-import-review-dialog.jpg)

* **Summary Chips (top):** Quickly filter or spot the total object count, missing/invalid DPTs, missing flags, or duplicate IDs.
* **Smart Bit-Size-Filtered DPT Dropdown:** When a GA has a missing or incompatible DPT, the dropdown automatically restricts choices to DPTs that match the **exact bit length** of the ETS communication object (e.g., *1-Bit DPTs only*: `DPT1.001 — Switch`, `DPT1.002 — Boolean`, `DPT1.008 — Up/Down`).
* **Bulk Quick-Fix Buttons:**
  * **Make duplicate IDs unique** — automatically disambiguates colliding object IDs.
  * **Enable missing Read/Write flags** — sets sensible defaults for objects missing flags.
  * **Deselect unresolved** — skips rows that still have unresolved errors so you can import all valid objects cleanly.
* **Apply changes & import:** Writes the selected objects into ioBroker and **hot-reloads the running adapter automatically — no manual restart required!**
* **Non-blocking Startup Sync:** After connecting (or hot-reloading), the adapter reads initial values for GAs with both Read and Write capabilities in the background without blocking normal KNX operation.

---

### 4. Objects, Flags & Data Point Types (DPT)

#### Object Tree
Under `knx.0`, the adapter mirrors your ETS group address hierarchy (Main Group → Middle Group → Group Address). Devices are also mapped into rooms according to your ETS building structure.

#### How ETS Flags Map to ioBroker Flags

During import, the adapter analyzes all Communication Object References (COR) connected to each group address and translates KNX flags into ioBroker `common.read` / `common.write` flags:

| KNX Read (`R`) | KNX Write (`W`) | KNX Transmit (`T`) | ioBroker `read` | ioBroker `write` | Behavior |
|:---:|:---:|:---:|:---:|:---:|---|
| – | – | – | – | – | Value is updated passively on `GroupValue_Read` / bus traffic |
| `x` | – | – | `x` | `x` | Writing any value to this state triggers a KNX `GroupValue_Read` |
| – | `x` | – | – | `x` | Writing to this state sends a KNX `GroupValue_Write` to the bus |
| – | – | `x` | `x` | – | State is updated when the bus sends `GroupValue_Response` / `Write` |
| `x` | – | `x` | `x` | `x` | Receives bus updates **and** allows triggering a `GroupValue_Read` |

#### Automatic Status–Actuator Detection
ETS exports do not explicitly store which Status GA belongs to which Actuator GA. During import, the adapter heuristically matches pairs whose names contain `"status"` / `"state"` (or similar) with >90% name similarity and compatible DPTs.
*Tip: Use consistent naming in ETS, e.g. `GF Living Ceiling Light Switch` and `GF Living Ceiling Light Switch Status`.*

#### Data Point Types (DPT)
All standard KNX Association DPTs are supported (`DPT1` through `DPT232` and beyond), including:
* **Single values & strings:** e.g. `DPT1.001` (Boolean switch), `DPT5.001` (0–100%), `DPT9.001` (°C float), `DPT16.001` (14-byte text), `DPT10`/`DPT11`/`DPT19` (Time/Date/DateTime).
* **Composite / multi-field DPTs:** e.g. `DPT3.007` (Dimming Control: 1-bit direction + 3-bit step count, formatted as `"0,5"`), `DPT232.600` (RGB color as `#RRGGBB` or `[r, g, b]`).

---

### 5. GA-Tools: Properties, Multiselect, Status-Actuator & Direct Control

Switch to the **GA-TOOLS** tab **(12)** to inspect, modify, link, and test group addresses without re-importing your ETS project.

#### Inspect & Edit Single GA Properties

![GA-Tools Properties](docs/pictures/knxV2-3-6-GATools-mod.jpg)

1. **GA Tree & Selection:** Browse or filter your group addresses.
2. **Selected GA Name:** Displays the full ioBroker object ID and GA number.
3. **ioBroker Flags:** Toggle `read` / `write` / `autoread` flags directly.
4. **DPT Selector:** Change or assign the KNX Datapoint Type (e.g., if a GA had no DPT in ETS).
5. **Recognized Actuator GA** / **6. Recognized Status GA:** Shows detected or manually linked actuator/status counterparts.

#### Batch Edit with Multiselect

Select multiple group addresses (without existing relations) to modify shared properties (such as flags or DPT) in one step:

![GA-Tools Multiselect](docs/pictures/knxV2-3-4-GATools-mod.jpg)

1. Multiple selected GAs.
2. Properties available for batch editing.
3. Properties locked during multiselect (e.g., individual relations).

#### Manage State–Actuator Relations

View or remove an existing Status–Actuator link:

![GA-Tools view/remove relation](docs/pictures/knxV2-3-2-GATools-mod.jpg)

1. Shows the currently paired Actuator GA and Status GA.
2. Click to delete the relation if it was mismatched.

To create a new Status–Actuator relation manually, select the GA **(1)**, click the link button **(2)**, and choose the matching counterpart GA from the tree dialog **(3)**:

![GA-Tools create relation](docs/pictures/knxV2-3-5-GATools-mod.jpg)

#### Direct Control (Live Bus Testing)

Each selected group address in GA-Tools also provides a **Direct Control** accordion:
* **Read from Bus (`GroupValue_Read`):** Sends an immediate read request to the KNX bus and displays the live response value and timestamp.
* **Write to Bus (`GroupValue_Write`):** Sends a test value directly to the KNX bus (e.g., toggle a `DPT1.001` switch or write a `DPT5.001` dimming percentage) without leaving the Admin UI — ideal for commissioning and verifying DPTs.

---

### 6. Direct Link: Connect KNX with Foreign ioBroker States

**Direct Link** bridges any KNX group address with any non-KNX ioBroker state (e.g., Zigbee buttons, Homematic switches, Shelly relays, Philips Hue / WLED lights, Sonos players, weather stations, or time/date adapters) **without writing JavaScript or Blockly rules**.

![Direct Link Architecture & Data Flow](docs/pictures/knx-directlink-flow.jpg)

Key capabilities of the Direct Link engine:
* **Full Coexistence with Status-GA / Actuator-GA Relations:** You can attach a Direct Link to a KNX actuator GA **even when that GA is already paired with a Status GA**!
* **Automatic `GroupValue_Read` Answers:** When a KNX device sends a `GroupValue_Read` on a linked GA (direction `both` or `toKnx`), the adapter automatically responds with the current foreign ioBroker state value.
* **Echo & Loop Protection:** Prevents feedback loops between KNX and foreign adapters (including alias objects and DPT9 float rounding tolerance).

#### Configuring a Direct Link in GA-Tools

![GA-Tools Direct Link Configuration](docs/pictures/knx-gatools-directlink.jpg)

1. **(1) Select the KNX Group Address** in the left tree (linked GAs are marked with a link icon).
2. **(2) State–Actuator Relation (optional):** A linked Status GA (e.g., `1/1/11`) can remain active right alongside Direct Link — and is automatically used as the current state reference when **Toggle** mode is enabled!
3. **(3) Target ioBroker State:** Click the browse icon (magnifying glass) to pick any foreign ioBroker state from the object browser:

![Direct Link Object Browser](docs/pictures/knxV2-3-8-GATools-DirectLink-mod.jpg)

   Select the desired non-KNX state **(1)** and confirm with **OK (2)**.

4. **(4) Direction:** Choose which way values flow:
   * **Bidirectional (`both`):** Changes in KNX update the foreign state, and changes in the foreign state are sent to KNX.
   * **Only ioBroker -> KNX (`toKnx`):** Only forwards foreign ioBroker state updates to the KNX bus (ideal for buttons, sensors, weather, or time sync).
   * **Only KNX -> ioBroker (`fromKnx`):** Only forwards KNX telegrams to the foreign ioBroker state (ideal for KNX wall switches controlling Hue/Shelly/Sonos).
5. **(5) Direct Link Options:** Fine-tune behavior with the toggle switches and click **SAVE** (or **DELETE** to remove the link).

#### Complete Reference of Direct Link Options

| Option | Available for | Default | Description |
|---|---|---|---|
| **Direction** | All DPTs | `Bidirectional` | `both` (KNX ↔ ioBroker), `toKnx` (ioBroker → KNX), or `fromKnx` (KNX → ioBroker). |
| **Initial sync on start/connection** | All DPTs | `Off` | Synchronizes the initial value automatically once the adapter starts and connects to the KNX gateway. |
| **Send repeated identical values** | All DPTs | `Off` | Forwards events even when the new value equals the previous value (essential for stateless pushbuttons like Zigbee `single_click` that always emit `true`). |
| **Only confirmed values (`ack=true`)** | All DPTs | `Off` | Processes only acknowledged state updates (`ack=true`) from the foreign adapter and ignores unacknowledged command states (`ack=false`). |
| **Toggle (switch on/off)** | `DPT1.*` (1-bit) when direction includes `toKnx` | `Off` | On every incoming foreign trigger, reads the current state of the **linked Status GA** (or the GA itself if no Status GA is linked) and sends the **inverted** boolean (`true → false`, `false → true`) to KNX. |
| **Invert value** | `DPT1.*` / numeric DPTs | `Off` | Inverts boolean values (`true ↔ false`) or mirrors numeric ranges (`min ↔ max`). |
| **Scale min/max range** | Numeric DPTs (e.g. `DPT5`, `DPT7`, `DPT9`) | `Off` | Linearly rescales values between the foreign state's `common.min`/`common.max` (e.g. `0..255`) and the KNX DPT range (e.g. `0..100%`). |

#### Supported Foreign State Types & Automatic Conversions

| Foreign ioBroker `common.type` | Automatic Conversion with KNX DPT |
|---|---|
| `boolean` | Maps directly to `DPT1.*` (and `0`/`1` for numeric DPTs); supports **Invert** and **Toggle**. |
| `number` | Maps to `DPT5`, `DPT6`, `DPT7`, `DPT8`, `DPT9`, `DPT12`, `DPT13`, `DPT14`, `DPT17`, `DPT18`, `DPT20`; optional **min/max linear scaling** & **Invert**; `> 0` / `0` for `DPT1.*`. |
| `string` | Maps to `DPT16.*` (14-byte ASCII/ISO-8859-1 text), `DPT232.600` (RGB hex strings `#RRGGBB`), `DPT10`/`DPT11`/`DPT19` (ISO date/time strings), or parses numeric/boolean strings (`"true"`, `"on"`, `"42.5"`). |
| `array` / `object` / `mixed` | Supports RGB arrays `[r, g, b]` / `{r, g, b}` for `DPT232.600`, `Date` / timestamps for `DPT10`/`DPT11`/`DPT19`, and generic values for `mixed` states. |
| `file` | Not supported (filtered out automatically). |

#### Practical Direct Link Recipes

* **Zigbee / Homematic Wireless Pushbutton → Toggle KNX Light (with Status GA):**
  1. Ensure your KNX Actuator GA (e.g. `1/1/10`, `DPT1.001`) has its Status GA (`1/1/11`) linked in **State–Actuator Relation**.
  2. In **Direct Link**, select the button event state (e.g. `zigbee.0.xxxx.single_click`).
  3. Set **Direction** = `Only ioBroker -> KNX`.
  4. Enable **Send repeated identical values** (so consecutive `true` clicks always trigger).
  5. Enable **Only confirmed values (`ack=true`)** and **Toggle (switch on/off)**.
  6. Result: Every button press reads the actual KNX light status (`1/1/11`) and switches the light reliably ON or OFF!
* **Philips Hue / WLED Dimmer (`0..255`) ↔ KNX Dimmer (`DPT5.001`, `0..100%`):**
  1. Select the KNX `DPT5.001` GA and link the Hue/WLED brightness state.
  2. Set **Direction** = `Bidirectional` and enable **Scale min/max range**.
  3. Result: `0..255` and `0..100%` convert seamlessly in both directions without echo loops.
* **Weather Station Temperature → KNX Display (`DPT9.001`):**
  1. Select the KNX outdoor temperature GA (`DPT9.001`) and link the weather sensor state.
  2. Set **Direction** = `Only ioBroker -> KNX` and enable **Initial sync on start/connection**.
  3. Result: KNX room controllers receive temperature updates automatically and can also query the temperature anytime via `GroupValue_Read`.

---

### 7. Best Practices & Troubleshooting

* **Clean ETS project first:** Assign valid DPTs to every communication object and avoid special characters `",./;&%$§[]"` in GA names.
* **Consistent GA naming:** Name actuator and status GAs uniformly (e.g. `GF Living Light Switch` & `GF Living Light Switch Status`) so automatic pairing works out of the box.
* **Physical address rule:** The configured **Physical KNX address** must **not** equal the KNX/IP gateway's own physical address and must **not** end in `.0` (important when using line couplers).
* **KNX IP Secure issues:** Verify that you selected a **Tunneling User (`User ID >= 2`)**, not the Commissioning User (`User ID = 1`), that your gateway supports KNX IP Secure TCP Tunneling on port `3671`, and that the `.knxkeys` file matches the currently programmed ETS security configuration.
* **Bus load / disconnects:** Keep **KNX packages per second** at or below `40` (typically `15`–`25` for older gateways). If the gateway drops connections during startup, lower the package rate.
* **Gateway reachability:** If the KNX/IP gateway is unreachable, the adapter retries connecting automatically. Set **loglevel** to `Debug` in the Configuration tab to inspect connection or telegram details in the ioBroker log.

## Planned features

* ESF import
* GA-Mon bus monitoring tool

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog

### 2.0.50 (2026-11-29)

* **KNX IP Secure (TCP Tunneling):** added full KNX IP Secure support including `.knxkeys` ETS keyring import, tunneling user selection, and AES-192-CBC encrypted credential storage
* **ETS Import Review & Correction Dialog:** added interactive pre-import validation with bit-size-filtered DPT suggestions, bulk quick-fixes, hot-reload without adapter restart, and non-blocking background startup synchronization for RW states
* **Direct Link Overhaul:**
  * Direct Link can now coexist with Status-GA / Actuator-GA relations
  * added direction control (`both`, `toKnx`, `fromKnx`), initial sync, repeated-value forwarding, `ack=true` filter, value inversion, min/max linear scaling, multi-type conversions (RGB, Date/Time, 14-byte strings), and echo/loop protection
  * added **Toggle (switch on/off)** option for `DPT1.*` group addresses (reads linked Status-GA or own state and sends inverted value on trigger)
* **GA-Tools Direct Control:** added live Read/Write testing directly inside GA-Tools
* migrated backend and admin UI codebase to TypeScript
* fixed KNX telegram Repeat flag (`R`) and Priority bits in `easy-knx` (prevents repeated-flag telegrams and
  system-priority bus congestion since v2.0.31) (#357, #353)
* fixed KNXnet/IP disconnect request handling and disconnect channel ID logging (#375)
* fixed Direct Link state selection in GA-Tools (`SimpleTreeView` item selection & alias object hierarchy) and prevented
  endless state update loops with alias states (#374, #334)
* fixed password-protected ETS6 project import over plain HTTP (pure-JS PBKDF2-SHA256 fallback when
  `window.crypto.subtle` is unavailable) (#434)
* fixed crash on startup/read when a linked foreign state is missing or `null` and added GA/state name to warning logs
  (#382)
* fixed crash/dropped writes when `state.from` is `undefined` (#364)
* improved large ETS project import performance (`syncObjects` batch lookup), error reporting, and reliable adapter
  restart after import (#377)
* fixed crash of the ETS project import (DOMParser mimeType, @xmldom/xmldom 0.9) (#424, #412)
* fixed crash of the ETS project import for projects without group addresses and for some incomplete DPTs
* a failing ETS project import no longer terminates the adapter
* fixed: a second ETS project import without adapter restart contained the group addresses of the previous import
* fixed invalid common.min/max for boolean states (ETS 4 projects)
* added Node.js 26 to CI test workflow and verified Node.js 26 compatibility (#401)
* updated illustrated How-to-Use documentation (English `README.md` and German `docs/de/README.md`)
* maintenance and dependency updates

### 2.0.41 (2026-08-09)

* maintenance and dependency updates

### 2.0.40 (2026-04-05)

* fixed connection state response handling

### 2.0.39 (2026-04-05)

* added support for ETS 6.4.1
* bug fixing
* dependency updates

### 2.0.38 (2026-03-01)

* 0

### 2.0.37 (2026-02-20)

* dependency updates
* bug fix in adapter configuration

### 2.0.35 (2026-02-05)

* dependency updates
* bug fixing in GA-Tools
* feature enhancements in GA-Tools

### 2.0.33 (2025-06-22)

* unstable knx-connection problem solved

### 2.0.31 (2025-05-22)

* updated the adapter import schema for ETS 6.3.1
* nodejs >= 22 is required

### 2.0.30 (2024-12-22)

* fixed GUI errors, starting redesign GA-Tools

### 2.0.29 (2024-12-11)

* updated the adapter import schema for ETS 6.3.0
* nodejs >= 20 is required

### 2.0.28

* Update license related data and fix package version

### 2.0.27 (02.05.2024)

* updated the adapter import schema for ETS 6.2.2
* fixed UTF-8 error

### 2.0.26 (28.03.2024)

* updated the adapter import schema for ETS 6.2.1
* nodejs >= 18 is required

### 2.0.25 (03.03.2024)

* updated the adapter import schema for ETS 6.2.0
* small bug-fixes

### 2.0.24 (24.11.2023)

* updated the adapter import schema for ETS 6.1.1

### 2.0.23 (11.10.2023)

* corrected wrong GW Port after adapter upgrade
* allow self-defined values for min and max
* some small other fixes

### 2.0.22 (04.07.2023)

* added import specification, solved problems in GaTools

### 2.0.21 (17.06.2023)

* fixed license handling

### 2.0.20 (16.06.2023)

* fixed license handling with js-controller Version > 5

### 2.0.19 (29.05.2023)

* added ETS V6.1.0 import
* required node version >= 16.13.1

### 2.0.18 (08.04.2023)

* fixed send-delay
* small changes

### 2.0.17 (14.10.2022)

* added ETSv6.0.6 import
* major changes in Adapter Config UI
* fixed change of port settings for LAN-GW

### 2.0.16 (04.09.2022)

* added ETSv6.0.5 import

### 2.0.15 (02.06.2022)

* fixed import error with extrem large KNX catalogue files
* fixed unrecognized connection breaks

### 2.0.14 (08.04.2022)

* added ETSv6.0.4 (override 6.0.3)
* small bugfixes

### 2.0.13 (12.03.2022)

* added ETSv5.7.7 import
* fixed "unknown value" bug
* some other small fixes

### 2.0.12 (25.02.2022)

* fixed handling of undefined DP
* updated the data point types
* fix warning with incompatible DPT in future
* the biggest issue of all: I get shocked because of the war in Ukraine. My thoughts are with the people of Ukraine, I
  am infinitely sorry for what is happening to them and their country. It is an inhuman shame.
* can't fix it, but I appeal to everyone: Be neighbors and not enemies. Respect the other and do not fight yourselves.

### 2.0.11

* fixed password handling for projects from upgraded ETS

### 2.0.10

* import of ETS6.0.2 projects **ETS6.0.1 not possible**
* bugfixes

### 2.0.9

* import password protected project files
* bug fixes

### 2.0.8

* fixed bug with unackn write
* fixed bug in linkedState

### 2.0.7

* fixed bug with unable to write on KNX

### 2.0.6

* fixed problem on ETSv6 import
* many small bugfixes
* implemented GA-Tools directLink feature

### 2.0.5

* fixed problem on ETSv4 import
* corrected some messages
* corrected DPT14.x min and max range

### 2.0.4

* fixed DPT9.xxx calculation
* implemented date-and-time DPT19.00x
* fixed confusing "no license error"
* small bugfixes

### 2.0.3 (2021-12-04)

* fixed counting 1st Datapoint
* automaticly remove old V1 license", preventing confusion after upgrade from V1 to V2

### 2.0.1

* fixed problem with license acceptance

### 2.0.0 (2021-11-15) **Major release**

* Breaking change! => new license is neccessary V1 Licenses will not work => V1 business Licenses can changed to V2
* complete refactoring of knx-admin
* added Tool for handling GA in knx-admin
* fixed many bugs (in knx-stack, on importing ETS Projects, reconnect and timeouts)
* added new datapoint types
* added import till ETS V6
* changed license management

### 1.0.46 (2021-03-23)

* New admin GUI

### 1.0.45 (2021_03_22)

* import of ETS v5.7.5 projects

### 1.0.44 (2021_01_22)

* fixed act and state handling
* added some new datapoint types
* fix facility and room recognition and device allocation

### 1.0.42 (2020_09_03)

* Fixed problem with missing index_m.html

### 1.0.41

* fixed bug on GroupValue_Response event
* corrected connection to Gira GW

### 1.0.40

* fixed some import errors for ETS 5.7.x
* fixed bug on GroupValue_Response event

### 1.0.39

* fixed import error

### 1.0.38

* fixed some bugs on import
* show warning if import-file is password protected

### 1.0.37 (2010-01-31)

* update for ETS 5.7.3 import

### 1.0.36 (2019-10-16)

* some bugs fixed

### 1.0.35 (2019-09-15)

* fixed permanent reconnects, if no traffic on knx-bus

### 1.0.34 (2019-09-15)

* changes on importer for detecting project-id

### 1.0.33 (2019-09-12)

* fixed bug while writing to bus
* added units to states
* fixed "read/write of undefined" error

### 1.0.32 (2019-09-03)

* updated importer for ETS V5.7.2, some changes in KNX-stack state-machine

### 1.0.31

* some fixes on ETS5.7.2 importer
* small changes in knx-stack statemachine
* added (again) phys address to admin config dialog
* fixed bug in deviceTree generation

### 1.0.30

* new Importer for ETS5.7.2 knxproj files
* extended accepted Data point types
* new adapter configuration menu
* implemented a switch for the user to decide to use "true" and "false" or "0" or "1" for binary values
* fixed bug in GroupValue_Read
* implemented a selector for local network interface for KNX to Gateway communication
* extended State Object for later features
* fixed some small other bugs

### 1.0.20

* fixed bug in handling KNX-data packages, which occurs periodical reconnects
* fixed bug in KNX-project file upload procedure

### 1.0.19

* reverted to true/false handling for DPT1.x

### 1.0.18

* fixed upload issue with ETS5.6.x project files
* switched values for "boolean" from 1 and 0 to true false
* fixed recognition of role set for DPT1.x to switch
* fixed DPT16.xxx writing to KNX-Bus with values < 14Byte

### 1.0.17 (2018-08-16)

* Better state processing
* Add configurable package rate
* corrected Bug in "import only new objects"

### 1.0.15 (2018-07-18)

* change ChID on reconnect
* on Startup read wait for response of State channel or timeout

### 1.0.13 (2018-07-04)

* elimination of special signs while importing
* small bug-fixes

### 1.0.12 (2018-06-19)

* reduced and sorted log output
* small bug-fixes
* NEW Feature: request State/Val of stateObject from KNX-Bus

### 1.0.11 (2018-05-27)

* fixed DPT1 correcting value problem
* fixed reconnect problem
* other small optimizations and fixes

### 1.0.10 (2018-05-04)

* closing local port in case of undefined connection state
* added advanced debug-level via adapter-config
* many fixes

### 1.0.9 (2018-04-29)

* changed to state-wise processing
* fixed "disconnect-request"
* changed connection handling with knxd
* many small fixes

### 1.0.8 (2018-04-04)

* modified package queue
* fixed ACK if sending to KNX-Bus
* many small fixes

### 1.0.7 (2018-03-16)

* fixed Adapter-lock while uploading projects

### 1.0.6 (2018-03-11)

* fixed connection problem
* corrected package counter

### 1.0.5 (2018-03-01)

* fixed empty objects, related to DPT1 (error message \[object Object\] unknown Input value)
* fixed path variable
* fixed bug with GA's containing a "/" in the name (on proj-import)
* start implementing crosswise property update on corresponding DPT (on proj-import)

### 1.0.4 (2018-02-27)

* schema update for room enumeration coming up with ETS 5.6

### 1.0.2 (2018-02-27)

* kleine Fehler beseitigt

### 1.0.1 (2018-02-26)

* fixed certificate error

### 1.0.0 (2018-02-25)

* substitution of used KNX-stack with own from scratch build stack
* implemented full scale of DPT according to "System Specifications, Interworking, Datapointtypes" from KNX Association
* hardening connection handling for tunneling connections
* upgrade Adapter-configuration Interface to be ready with Admin3
* removed "Delay Slider" because of the new knx-stack
* many other small changes
* fixed post-comma values to scale-value of DPT
* implemented "add" mode for knx project upload (existing Objects stay as they are, only new Objects where added)

### 0.8.6 (2017-06-17)

* some small bug-fixes
* insert slider to set a sendDelay for slow KNX/LAN Gateways to prevent connection loss

### 0.8.5 (2017-06-05)

* project loader rebuild, dpt13-fix

### 0.8.3 (2017-04-24)

* added act channel update of corresponding state
* fix bug in state-vis update
* optimized knxproj upload

### 0.8.2 (2017-02-26)

* implemented device-config parsing from knxproj
* better choice of state/val of DP objects

### 0.8.1 (2017-02-06)

* fixed DPT1 switch problem

### 0.8.0 (2017-02-xx) comming soon

### 0.7.3 (2016-12-22)

* (chefkoch009) more DPT's are supported
* faster Startup
* implemented generation of room list with device dependencies

### 0.7.2 (2016-11-20)

* (chefkoch009) added necessary dependencies

### 0.7.1 (2016-11-19)

* (chefkoch009) Support standard KNX/LAN Gateways.

### 0.7.0 (2016-10-13)

* (chefkoch009) Support of project export

### 0.6.0 (2016-07-20)

* (chefkoch009) redesign

### 0.5.0

* (vegetto) include vis widget

#### 0.4.0

* (bluefox) fix errors with grunt

#### 0.2.0

* (bluefox) initial release

## Many thanks for support and help

* bluefox
* foxriver76

## License

The CC-NC-BY License (CC-NC-BY)

Copyright (c) 2016-2026 K.Ringmann info@punktnetzwerk.net

THE WORK IS PROVIDED UNDER THE TERMS OF THIS CREATIVE
COMMONS PUBLIC LICENSE ("CCPL" OR "LICENSE"). THE WORK IS PROTECTED BY
COPYRIGHT AND/OR OTHER APPLICABLE LAW. ANY USE OF THE WORK OTHER THAN AS
AUTHORIZED UNDER THIS LICENSE OR COPYRIGHT LAW IS PROHIBITED.

BY EXERCISING ANY RIGHTS TO THE WORK PROVIDED HERE, YOU ACCEPT AND AGREE
TO BE BOUND BY THE TERMS OF THIS LICENSE. TO THE EXTENT THIS LICENSE MAY
BE CONSIDERED TO BE A CONTRACT, THE LICENSOR GRANTS YOU THE RIGHTS
CONTAINED HERE IN CONSIDERATION OF YOUR ACCEPTANCE OF SUCH TERMS AND
CONDITIONS.

Read full license text in [LICENSE](https://github.com/ioBroker/ioBroker.knx/blob/master/LICENSE)
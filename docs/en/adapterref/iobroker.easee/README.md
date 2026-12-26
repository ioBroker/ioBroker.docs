---
chapters: {"pages":{"en/adapterref/iobroker.easee/README.md":{"title":{"en":"ioBroker.easee"},"content":"en/adapterref/iobroker.easee/README.md"},"en/adapterref/iobroker.easee/docs/bluetooth.md":{"title":{"en":"Bluetooth connection"},"content":"en/adapterref/iobroker.easee/docs/bluetooth.md"}}}
---
<img src="admin/Readme.png" alt="Logo" width="538">

# ioBroker.easee

[![NPM version](http://img.shields.io/npm/v/iobroker.easee.svg)](https://www.npmjs.com/package/iobroker.easee)
[![Downloads](https://img.shields.io/npm/dm/iobroker.easee.svg)](https://www.npmjs.com/package/iobroker.easee)
![Number of Installations](http://iobroker.live/badges/easee-stable.svg)
![Number of Installations (latest)](http://iobroker.live/badges/easee-installed.svg)
<!-- ![Number of Installations (stable)](http://iobroker.live/badges/easee-stable.svg) -->

[![NPM](https://nodei.co/npm/iobroker.easee.png?downloads=true)](https://nodei.co/npm/iobroker.easee/)

> [!IMPORTANT]
> This adapter cannot be installed from github

## easee adapter for ioBroker

Adapter to connect [Easee Wallboxes](https://easee.com/).

## Requirements

- Node.js 22.19.0 or newer
- ioBroker js-controller 7.2.2 or newer
- ioBroker Admin 8.3.15 or newer

## Help

### Connection mode

Cloud is the default connection mode. Choose **Easee Cloud** or
**Bluetooth (local)** in the adapter settings. Cloud mode uses your Easee
account. In the adapter's Connection settings, click the **+** next to Easee
Cloud credentials to add a **Custom login/password** credential directly. You
can also add one under **Admin Settings → Credentials**. Select it, save the
settings, and restart the adapter. Existing Easee Cloud credentials are
not migrated automatically; re-enter them in the central Credentials settings.
The old adapter-config values are kept until the first successful Cloud login,
then cleared. Bluetooth mode connects directly to
chargers configured in the Device Manager on the Connection tab. Use it to add,
edit, and remove local chargers; Bluetooth mode does not log in to Cloud or
switch to Cloud automatically. Enter each charger's serial number and Bluetooth
PIN (not your Easee account password), then save the settings and restart the
adapter. An optional name is only an ioBroker label. The PIN is stored
encrypted in the adapter configuration. The Connection tab stores a separate poll
interval for each connection mode (10 to 86,400 seconds; default: 30 seconds).
Bluetooth never inherits the Cloud interval; existing Bluetooth installations
use 30 seconds until a Bluetooth interval is saved.

Bluetooth must be enabled on the device running ioBroker, and ioBroker must be
allowed to use its Bluetooth adapter. The **Advanced Bluetooth functions** tab
shows Bluetooth status and offers an optional search for nearby Easee chargers.
A search result confirms that a device was detected, but does not guarantee a
connection or configure the charger; enter its serial number and Bluetooth PIN
in the Device Manager. If connection fails, check the range and charger
availability, and close other Bluetooth clients. Bluetooth mode does not
provide Cloud-only information such as site prices, session history, or
authorization token details. Only datapoints supported by the selected
connection mode are exposed; unsupported adapter-created datapoints are removed
after switching modes. For setup, compatibility, and troubleshooting, see the
[Bluetooth guide](/#/docs/adapterref/iobroker.easee/docs/bluetooth.md).

### Charger status and controls

`<chargerId>.status.chargerOpMode` shows the current charging state. The Admin
object browser marks chargers online or offline using
`<chargerId>.status.isOnline` in Cloud mode or
`<chargerId>.info.bluetoothConnection` in Bluetooth mode. The Bluetooth instance
reports connected (`info.connection`) only when at least one charger is
configured and all configured chargers are connected. Cloud mode also exposes
`<chargerId>.status.unreach` as the inverse of `isOnline` (`true` when the charger
is offline or unreachable).

| Value | State |
| ---: | --- |
| 0 | Offline |
| 1 | Disconnected |
| 2 | Waiting to start |
| 3 | Charging |
| 4 | Paused or completed |
| 5 | Error |
| 6 | Ready to charge |
| 7 | Waiting for authentication |
| 8 | Ending authentication |

In Cloud mode, Easee may provide an authorization token after a charging
session in `status.authToken`. When the token matches a key in your Easee account,
`status.authTokenName` shows the key owner's name; otherwise it shows
`unknown`. Both states remain empty until a token is available.

In Cloud mode, write a new name to `<chargerId>.name` to rename a charger. Your
Easee account must have permission to change chargers on the site.

`config.dynamicCircuitCurrentP1`–`P3` set the current limit for each phase. In
Cloud mode, update all phase values together. Bluetooth mode reads the other
phase values before applying a change and rejects it if they are unavailable.

Cloud session polling is automatic by default. You can set a separate interval
per charger in Admin; very short intervals are adjusted to avoid excessive
requests.

### Messages for scripts and AI agents

`sendTo("easee.0", "help", {})` answers a description of the adapter for AI
agents (e.g. pi-agent) and script authors: `{ help, commands }`, where
`commands` lists every message with `write: true` if it changes something.

## Credits

This adapter would not have been possible without the great work of @Newan (https://github.com/Newan), who developed former releases of this adapter.

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 4.2.1 (2026-12-12)
- (Voodoo2man) Added a Cloud-only indicator for chargers that are offline or unreachable.
- (Voodoo2man) Added a separate poll interval for Bluetooth mode and report the instance as connected only when all configured chargers are connected.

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

## Donation
[![](https://www.paypalobjects.com/de_DE/DE/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=L55UBQJKJEUJL)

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
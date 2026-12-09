---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
---
# Direct local poll of Pulse data

_Part of the [ioBroker.tibberlink documentation](/#/adapters/tibberlink)._

To make it work, you need to modify the web interface of the Bridge to remain permanently enabled.
marq24 provides an excellent step-by-step description of how to do this (for his Home Assistant integration, but the Bridge preparation is identical):

📖 **[Tibber Bridge preparation guide](https://github.com/marq24/ha-tibber-pulse-local/blob/main/preparation.md)** (see also the [project overview](https://github.com/marq24/ha-tibber-pulse-local)).

If everything works correctly, the meter data is written to ioBroker states at the configured poll interval (default 2 seconds).

## Bridge firmware endpoints

Tibber Bridge firmware around `1794-…` renamed the local HTTP JSON paths:

| Purpose | Legacy | New (FW ≥1794) |
| --- | --- | --- |
| Raw meter telegram | `/data.json?node_id=N` | `/node_data.json?node_id=N` |
| Metrics / meter_mode | `/metrics.json?node_id=N` | `/node_metrics.json?node_id=N` |

The adapter tries the new paths first and falls back to the legacy ones on HTTP 404, so both firmware generations keep working. See also [ha-tibber-pulse-local#129](https://github.com/marq24/ha-tibber-pulse-local/discussions/129) and issue #947.

Firmware ≥1794 also **restructured** the metrics JSON: the former `node_status` / `hub_attachments` objects were replaced by `node`, `ir` and `hub`, and `node_uptime_ms` was renamed to `node_uptime` (still in milliseconds). The adapter handles the renamed uptime and writes the states under the new tree. The old `PulseInfo.node_status.*` / `PulseInfo.hub_attachments.*` states become orphans; the adapter prunes any PulseInfo state that has not been updated for more than 14 days (and removes the empty folders) automatically on startup, so no manual cleanup is required.

The Pulse only reports new metrics every 5 minutes, so the adapter polls the metrics endpoint (and writes `PulseInfo`) on start and then every 5 minutes, instead of every minute. Raw meter data is still written at the configured poll interval (default 2 seconds).

The adapter also reads `/status.json` and `/nodes.json` on start and every 5 minutes. These paths have no legacy names. If a Bridge firmware does not provide them (HTTP 404), the adapter remembers that, does not request them again, and does not warn. Other errors (for example when the Bridge is unreachable) are only logged at debug level; the data and metrics polls already report outages.

## Bridge info and node ID check

The answers of `/status.json` and `/nodes.json` are written under `LocalPulse.<n>.BridgeInfo`:

| State | Role | Content |
| --- | --- | --- |
| `firmware_esp`, `firmware_efr` | `info.firmware` | Bridge firmware (Wi-Fi / radio part) |
| `wifi_rssi` | `value.rssi` (dBm) | Wi-Fi signal of the Bridge |
| `cloud_connected` | `indicator.reachable` | Bridge connected to the Tibber cloud (needed for the live feed and the Tibber app) |
| `uptime_ms` | `value.interval` (ms) | Time since the last Bridge restart |
| `ota_update_running` | `indicator.working` | Bridge firmware update running |
| `node_available` | `indicator.reachable` | Configured Pulse is paired with the Bridge and currently reachable |

These states are created when the Bridge returns the corresponding data. They make it easier to tell a local problem from a cloud problem, for example when local meter data is fine but the live feed is missing because the Bridge lost its cloud connection.

If the node ID in the instance settings is not in the Bridge's node list, the adapter logs a clear warning once and lists the paired node IDs. When the node is found again, an info message is logged. A wrong node ID is a common setup problem and otherwise only shows up as missing data.

## Supported meter modes

The Tibber Bridge reports a `meter_mode` for the attached grid meter. The adapter supports both telegram
encodings used by common meters:

| `meter_mode` | Encoding | Example meters |
| --- | --- | --- |
| 1 | Plain OBIS text | ZPA GH305 |
| 3 | Binary SML | ISKRA, EasyMeter, EMH, EFR |
| 4 | Plain OBIS text (or binary SML on some EMH meters) | eBZ DD3 |
| 5 | Plain OBIS text | eBZ |

If your meter reports a different mode or does not update, please open an issue with the raw HEX telegram
from the debug log. Full technical details: [../info/PulseMeterModes.md](/#/docs/adapterref/iobroker.tibberlink/info/PulseMeterModes.md).
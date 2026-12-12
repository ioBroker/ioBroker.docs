![Logo](admin/signifylights.png)
# ioBroker.signifylights

[![NPM version](https://img.shields.io/npm/v/iobroker.signifylights.svg)](https://www.npmjs.com/package/iobroker.signifylights)
[![Downloads](https://img.shields.io/npm/dm/iobroker.signifylights.svg)](https://www.npmjs.com/package/iobroker.signifylights)
![Number of Installations](https://iobroker.live/badges/signifylights-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/signifylights-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.signifylights.png?downloads=true)](https://nodei.co/npm/iobroker.signifylights/)

**Tests:** ![Test and Release](https://github.com/disaster123/ioBroker.signifylights/workflows/Test%20and%20Release/badge.svg)

## signifylights adapter for ioBroker

Signify Lights adapter for all Types of Signify WLAN lights like WIZ, Philips WLAN and many more...

Questions and discussion here: https://forum.iobroker.net/topic/69656/test-adapter-signifylights

### DISCLAIMER

This project is NOT affiliated with, funded, or in any way associated with WIZ, Signify
or Philips. All brand and product names are trademarks or registered trademarks of their respective holders. 
Reference to a company or a product name does not imply approval or recommendation of 
that company or product to the exclusion of others.

## WiZ verified local control

For devices that require signed UDP writes, configure the signing key for their WiZ home:

1. In the WiZ app, select the home and open **Settings → Integrations → Local integrations**. Generate the home export link and open it in your own browser to download the JSON. The link expires after 15 minutes. Local communication must be enabled under the home's **Security** settings. You can keep **Only verified controls** enabled for devices that support signing. [WiZ Local integrations help](https://faq.wizconnected.com/hc/en/7-wiz-v2/faq/1178-local-integrations/)
2. Open the downloaded JSON locally and copy only the value of `udp_signing_key`, exactly 32 hexadecimal characters. Keep the export link, JSON and key private. Never include them in logs, screenshots or support requests.
3. In the ioBroker instance's **Main settings**, paste the key into **WiZ home 1 UDP signing key**. In the device address table, select **WiZ home 1** under **UDP signing** for each device that needs signed writes using that key. Save the settings and keep the ioBroker host clock synchronized, for example with NTP.

Existing devices and rows set to **Unsigned** use legacy writes. For a second WiZ home, use the second password field and select **WiZ home 2** for its devices. Each device address should appear once. Both keys use ioBroker's encrypted and protected native settings. The device table stores only the home selection. For more than two homes, use additional instances on separate hosts or bind each instance to a distinct local IPv4 address. Every instance binds UDP ports 38899 and 38900, and a wildcard bind (`0.0.0.0`) conflicts with other instances on the same host.

Signing applies to `setPilot`. Reads and registration use their existing UDP format. Each send attempt generates a fresh signature. A signed write completes only when the adapter verifies the HMAC over the reply's compact `result` or `error` object. An authenticated rejection stops retries. If the home key is wrong, even the bulb's rejection may fail verification. Check the selected home, key, firmware and host clock when diagnosing timeouts or rejections. Retries always use signing. [pywizlight signing reference](https://github.com/sbidy/pywizlight/pull/216) · [Firmware and reply format](https://github.com/sbidy/pywizlight/issues/213)

Signed writes omit the request ID and run one at a time per device. After retries or exhaustion of a write that sent a datagram, the adapter waits one second before sending the next write so delayed replies can drain. It discards authenticated replies whose bulb timestamp is more than five seconds older than the command's first send. This allows for clock skew and the timestamp's one-second resolution. A delayed reply that arrives after the drain and falls within the accepted timestamp range can still match a later write.

The queue holds up to 16 commands per device, including the active write. A pending slider update can replace the adjacent pending update for the same control. Waiting commands expire individually after 10 seconds. A dependent command is skipped if its preceding color or scene command failed or expired. At capacity, a new power-off command can displace the last waiting command. The active write keeps its position.

Hue and individual-channel commands prepare their payload at the front of the signed queue and reuse it on retries. If required channels are unknown, the command shares a fresh readback and waits up to 3.5 seconds, within its original expiry. It is skipped if the channels remain unknown. Commands whose prerequisites failed still stay skipped. Successful color writes can inform the next command privately. Displayed RGB, HSV, HSL, hex and hue come from reported channels only. A scene or temperature change clears the previous color context, and partial reports can fill in channels within the same mode.

On a signed lamp in confirmed white mode, writing a single `led.r`, `led.g` or `led.b` switches to RGB with a complete RGB-only command. The other channels start from the last complete RGB color known to the running adapter, or zero when no RGB color is remembered. This memory is not persisted across adapter restarts. In RGB mode, individual channel changes preserve the other known channels; incomplete or unknown RGB states still require a readback. Writing `led.temp` or the supported white channels switches back to white mode.

The adapter schedules an unsigned `getPilot` readback after an authenticated success or an unconfirmed color write that sent a datagram. This works with polling and registration disabled. If a status push conflicts with the current color during the one-second guard after a color write, the adapter withholds its color fields and schedules one reconciliation read after the guard. Other status fields still update immediately. Readbacks share one outstanding request per device and run alongside regular polls. If reconciliation fails, subsequent dependent commands need a new observation, and displayed color stays at the last accepted report.

The adapter uses the write revision and the poll's first send time to screen out older color snapshots. WiZ reports can omit the request ID and mode fields, so delayed reports within the same revision and unreported mode changes can still be ambiguous.

An authenticated success or rejection confirms that the lamp is online. If a signed command was sent and retries run out, the adapter marks the lamp offline only when it received no traffic from that device on either WiZ port during the command. An invalid signature is reachability evidence only and cannot complete the write.

## UDP response diagnostics

Device rejections (including Invalid params `-32602`, Security error `-32605`, and
`success: false`) stop retries only for a matched request and do not mark the lamp
offline or acknowledge the requested write. Logs contain the source IP/port,
known method, error code and a standard error description. Arbitrary device error
messages and payloads are omitted because they may contain credentials.

Replies without an ID normally require a unique pending request with the same
source IP, port and method. Ambiguous concurrent requests are retained, and (except
for getPilot snapshots) remain ineligible for id-less matching until they leave
the queue. Explicit IDs take priority; the legacy getPilot request ID `0` remains
a wildcard only when no exact ID matches. Other explicit ID mismatches never
complete a request.

A successful getPilot snapshot can satisfy all equivalent pending ID `0` polls
and updates the read states once. An id-less snapshot leaves any nonzero-ID polls
pending when wildcard polls are present. Rejections still require a unique match.
Sequential legacy ID-less requests and rapid polling have no cooldown, including
after rejections or retry exhaustion. Delayed or duplicated ID-less UDP replies cannot
be distinguished from fresh replies to a later request with identical metadata;
this inherent limitation also applies after retries and adapter restarts.

Traffic from an expected source IP/port establishes endpoint reachability for
pending requests already sent on the current address assignment, separately from
method-specific receipt tracking. Unmatched and malformed traffic from that
endpoint can establish reachability while the requests remain pending. A change
of address or ownership clears the previous assignment's reachability evidence.
The source-port guard recognizes WiZ ports 38899 and 38900 and explicitly pending
destinations. Command replies still have to match their request. The adapter
silently ignores exact `test` connectivity probes and treats `firstBeat` as a
passive announcement.
A `syncPilot` push from an unexpected port can update reported state when its IP
and MAC match the current address assignment. The adapter learns the MAC from a
successful, correlated `getPilot` or `getSystemConfig` reply. A change of address
or ownership clears the learned MAC until an ordinary read succeeds on the new
assignment. Matching the IP and MAC from unsigned UDP provides only a plausibility
check. Legacy replies with identical wire metadata can still be indistinguishable
after a move or restart. An accepted off-port push leaves reachability and pending
requests untouched and receives no acknowledgement.
Dropped traffic from unexpected ports is logged at debug level with a rate limit
and safe packet metadata. True silence retains the existing retry and offline behavior.
Each device runs one regular status poll at a time. The first unanswered poll
that exhausts its retries logs a warning, including at startup. Further
unanswered polls during the same outage log at debug level. A validated device
response or status push logs recovery once at info level and keeps an older
poll from marking the device offline. Command and protocol failures retain
their diagnostic logging.

## Changelog
### **WORK IN PROGRESS**
- (disaster123) Added optional HMAC-signed local control for newer WiZ firmware, with protected signing keys and per-device home selection.
- (disaster123) Improved UDP response diagnostics and handling of device rejections, missing request IDs and false offline states.
- (disaster123) Added ordered signed writes and state readback, including switching between white and RGB modes using individual color channels.
- (disaster123) Reduced WiZ startup log noise and accepted validated status pushes from unexpected UDP ports. (#153)
- (disaster123) Log one periodic status polling warning per device outage and an info message on recovery. (#158)
- (disaster123) Removed the upper limit on scene IDs for new and existing devices so they can use scenes such as 201. (#160)

### 1.0.2 (2026-09-13)
- (disaster123) Hue changes now preserve the current saturation and brightness.
- (disaster123) Corrected configuration defaults and improved handling of missing device states.
- (disaster123) Replaced the UUID dependency with Node.js built-in UUID generation.
- (disaster123) Updated development tools and made type checks and regression tests mandatory in CI.

### 1.0.1 (2026-09-12)
- (iobroker-bot) Adapter requires node.js >= 22 now.
- (iobroker-bot) Adapter requires js-controller >= 6.0.11 now.

### 1.0.0 (2025-04-27)
* signifylights is now stable
* replaced the old device specific code with generic code
  to automatically support new devices without the need to get added

### 0.4.5 (2025-04-21)
* fix minimum deps

### 0.4.4 (2025-04-21)
* fix minimum deps

## License
MIT License

Copyright (c) 2025-2026 disaster123 <stefan-iobroker@prie.be>

originally developed by Copyright (c) 2022 nxtstep <privat@konzeptplus.net>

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
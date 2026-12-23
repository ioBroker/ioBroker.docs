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

## Setup

The native configuration requires **ioBroker Admin 7.6.20 or newer**.

1. In the WiZ app, select the home and enable **Local communication** under **Settings → Security**. For unsigned control, allow **All controls**. **Only verified controls** requires signing for writes.
2. Reserve an IPv4 address for each lamp in your router. Open the instance configuration in ioBroker and add each lamp manually under **Devices**. You can also use a hostname that resolves to IPv4 from the adapter host. Use one address per lamp. The form checks for repeated addresses and equivalent hostname spelling. DNS aliases for the same lamp can still look like different entries.
3. New instances listen on all IPv4 interfaces (`0.0.0.0`), poll every 30 seconds, and leave push registration off. Save and start the instance. Existing instances keep their configured values, including their push registration setting.
4. To check a lamp, open its device editor and select **Test UDP connection**. It uses the address currently in that device row, including unsaved edits, and the instance's **saved** bind address. Save and apply bind changes before testing them. The test sends one read-only `getPilot` to UDP 38899 from a separate ephemeral port and waits up to 2.5 seconds, including address resolution. A matching reply confirms reachability from the adapter process. It leaves the lamp and adapter states untouched and cannot verify signed writes. Legacy replies can omit the request ID, so the test also checks the source IP, source port and reply method. Start a stopped instance in **Admin → Instances** to run this test.

### Connection and push updates

- In **Connection**, leave the wildcard bind unless the adapter needs to use a specific local interface. The running instance lists its own IPv4 interfaces, including on a remote ioBroker host or inside a container. Choose the interface that reaches the lamps or enter the bind address manually. Selecting an interface fills the form so you can review or override the values before saving.
- To use push updates, enable **Register devices for push updates**. Choose an interface or manually set the IPv4 address and MAC the lamps should use (12 hexadecimal digits, with or without colon separators). A Docker bridge may expose only container addresses. For NAT or bridged containers, enter the reachable advertised IPv4/MAC, forward inbound UDP 38900 to the adapter, and bind to a local address inside the container or to `0.0.0.0`. Keep push off if the lamps cannot route back to the adapter.
- Allow UDP 38899 to the lamps and replies from them, including to the temporary port used by the test. For push, also allow inbound UDP 38900 to the adapter. Check VLAN routing, Wi-Fi client isolation and firewalls on the host that runs the adapter.
- Set the polling interval to `0` to disable periodic polling. The adapter can still send startup reads. **Advanced** contains the online-state expiry and signed reply clock skew tolerance.

## WiZ verified local control

For devices that require signed UDP writes, configure the signing key for their WiZ home:

1. In the WiZ app, select the home and open **Settings → Integrations → Local integrations**. Generate the home export link and open it in your own browser to download the JSON. The link expires after 15 minutes. Local communication must be enabled under the home's **Security** settings. You can keep **Only verified controls** enabled for devices that support signing. [WiZ Local integrations help](https://faq.wizconnected.com/hc/en/7-wiz-v2/faq/1178-local-integrations/)
2. Open the downloaded JSON locally and copy only the value of `udp_signing_key`, exactly 32 hexadecimal characters. Keep the export link, JSON and key private. Never include them in logs, screenshots or support requests.
3. In the ioBroker instance's **Devices** tab, paste the key into **WiZ home 1 UDP signing key**. In the device editor, select **WiZ home 1** under **UDP signing** for each device that needs signed writes using that key. Save the settings and keep the ioBroker host clock synchronized, for example with NTP.

Existing devices and rows set to **Unsigned** use legacy writes. For a second WiZ home, use the second password field and select **WiZ home 2** for its devices. Each device address should appear once. Both keys use ioBroker's encrypted and protected native settings. Each device row stores only the home selection. For more than two homes, use additional instances on separate hosts or bind each instance to a distinct local IPv4 address. Every instance binds UDP ports 38899 and 38900, and a wildcard bind (`0.0.0.0`) conflicts with other instances on the same host.

Signing applies to `setPilot`. Reads and registration use their existing UDP format. Each send attempt generates a fresh signature. A signed write completes only when the adapter verifies the HMAC over the reply's compact `result` or `error` object. An authenticated rejection stops retries. If the home key is wrong, even the bulb's rejection may fail verification. Check the selected home, key, firmware and host clock when diagnosing timeouts or rejections. Retries always use signing. [pywizlight signing reference](https://github.com/sbidy/pywizlight/pull/216) · [Firmware and reply format](https://github.com/sbidy/pywizlight/issues/213)

Signed writes omit the request ID and run one at a time per device. After retries or exhaustion of a write that sent a datagram, the adapter waits one second before sending the next write so delayed replies can drain.

In the instance's **Advanced** tab, **Signed reply clock skew tolerance (s)** controls how many whole seconds a bulb timestamp may be older than the command's first send. The default is **60 seconds** for new instances and existing configurations without the setting. Invalid saved values also fall back to 60 seconds. A value of `0` permits same-second and later timestamps only. The adapter warns for each authenticated reply it discards for exceeding the tolerance, with the measured difference, the configured tolerance, and a hint to check time synchronization and instance settings. A higher tolerance accommodates bulbs with slower clocks and widens the window in which a delayed or replayed authenticated reply can match a later write.

The queue holds up to 16 commands per device, including the active write. A pending slider update can replace the adjacent pending update for the same control. Waiting commands expire individually after 10 seconds. A dependent command is skipped if its preceding color or scene command failed or expired. At capacity, a new power-off command can displace the last waiting command. The active write keeps its position.

Hue and individual-channel commands prepare their payload at the front of the signed queue and reuse it on retries. If required channels are unknown, the command shares a fresh readback and waits up to 3.5 seconds, within its original expiry. It is skipped if the channels remain unknown. Commands whose prerequisites failed still stay skipped. Successful color writes can inform the next command privately. Displayed RGB, HSV, HSL, hex and hue come from reported channels only. A scene or temperature change clears the previous color context, and partial reports can fill in channels within the same mode.

On a signed lamp in white or scene mode, writing a single `led.r`, `led.g` or `led.b` switches to static RGB with a complete RGB-only command. The other channels start from the last confirmed complete static RGB color, or zero when none is known. A hue write during a scene uses the remembered static RGB for saturation and brightness. If the scene remains active and there is no remembered RGB, the adapter skips the hue write. In static RGB mode, incomplete or unknown companion channels still require a readback.

On a signed lamp in scene mode, writing `led.c` (cold white) or `led.w` (warm white) sends both white channels. The companion comes from the last confirmed complete static white pair, or starts at zero when none is known. A valid scene exit also includes the last confirmed complete static RGB triple, when available, using the same mixed-color fields as a static white edit. Without a remembered RGB triple, the command carries only the white pair. Outside scene mode, individual white edits still use the current static channel context and request a readback if the companion is unknown. Mixed-color scene exits have been verified with simulated replies and await physical lamp verification. [Hardware report](https://github.com/disaster123/ioBroker.signifylights/issues/156#issuecomment-7597320600) · [pywizlight white and RGBWW setters](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/pywizlight/bulb.py#L200-L238)

If an individual channel edit during a scene would produce an all-zero RGB triple or white pair, the adapter leaves the scene running and requests a readback. For white edits, this check uses only the white pair, even when RGB is remembered. A zero channel value can still leave the scene if at least one companion in the same group is nonzero. Static-mode channel edits keep their existing behavior. [Hardware report](https://github.com/disaster123/ioBroker.signifylights/issues/156#issuecomment-7596537512)

Writing `led.sceneId = 0` on a signed lamp always sends a static color command. The adapter reapplies a usable current static color when available, including black if the lamp reported scene zero or a signed static write succeeded. Otherwise it restores the latest reusable setting, which can be a non-black pure RGB color, a positive white temperature, or a confirmed warm/cold white pair. If it has no reusable setting, it sends RGB `[255, 255, 255]` when accepted reports or authenticated writes have established RGB capability. Otherwise it sends 3000 K. The adapter has no verified per-device temperature range, so a lamp with unknown capabilities may reject that fallback. Color and RGB capability are remembered in memory per configured device, across scene changes and until adapter restart. Replacing a physical lamp at the same configured address can leave older evidence in memory. Dependent writes require an authenticated success, and the reported scene and color update through readback.

An explicit scene ID takes precedence over color fields. While a scene is known to be active, status pushes and ambiguous RGB readbacks that omit the scene ID retain the scene context. A fresh query can establish static white without a scene ID if it reports white-only channels or a positive color temperature with absent or all-zero RGB, and carries no positive effect speed or rhythm preset. A scene that omits its ID and effect markers can still resemble static white. The adapter publishes scene IDs only when the lamp reports them. [pywizlight UDP examples](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/README.md#example-udp-requests)

The issue report for ESP24_SHRGB_01 firmware 1.38.0 shows Ocean accepting scene 1, a red channel write failing because companion channels were unknown, bare scene 0 returning `-32602`, and a valid temperature write returning the lamp to reported scene 0. pywizlight's scene list excludes zero, and its static RGB and temperature builders supply color fields to `setPilot`. The WiZ Pro cloud API also lists positive scene IDs for control and shows scene zero in a static temperature status report. The reporter subsequently confirmed that scene zero and individual RGB writes worked on the testing branch, and reproduced the unknown-companion error with a white channel. The reporter then confirmed white-channel exits and reproduced a device rejection on all-zero edits. The all-zero handling and rejection readback are covered by simulated UDP tests and await physical verification. The cause of the earlier intermittent channel failures remains unverified. [Issue #156](https://github.com/disaster123/ioBroker.signifylights/issues/156) · [Hardware follow-up](https://github.com/disaster123/ioBroker.signifylights/issues/156#issuecomment-7593664231) · [pywizlight scene IDs](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/pywizlight/scenes.py#L8-L52) · [pywizlight command builder](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/pywizlight/bulb.py#L184-L274) · [WiZ Pro API](https://docs.pro.wizconnected.com/#light-state-input)

The adapter schedules an unsigned `getPilot` readback after an authenticated success, an authenticated color rejection, or an unconfirmed color write that sent a datagram. Readback acknowledges channel datapoints supplied by the lamp, including reported values of zero. This works with polling and registration disabled. If a status push conflicts with the current color during the one-second guard after a color write, the adapter withholds its color fields and schedules one reconciliation read after the guard. Other status fields still update immediately. Readbacks share one outstanding request per device and run alongside regular polls. If reconciliation fails, subsequent dependent commands need a new observation, and displayed color stays at the last accepted report.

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
### 2.0.1 (2026-12-13)

- (disaster123) Log extra successful WiZ UDP replies from configured devices at debug level when no sent request for that method is pending. This includes extra status replies after a polling retry.

### 2.0.0 (2026-12-12)

- (disaster123) **Upgrade:** Instance settings move to native JSON Config in ioBroker Admin 7.6.20 or newer. Existing device addresses and connection settings carry over. New instances poll every 30 seconds with push registration disabled. Enable it under **Connection** if you rely on push updates, for example when recreating an instance. The setup includes adapter-host interface selection, localized validation and a read-only UDP connection test. (#166)
- (disaster123) Added optional signed local writes for WiZ devices that require verified controls. In **Devices**, enter the UDP signing key for the device's WiZ home and select that home in the device row. Device rows without a signing selection default to **Unsigned**. Signed writes run in order, verify device replies, and use configurable reply clock tolerance and color state readback. (#151, #154)
- (disaster123) Individual RGB and white channel controls can switch signed lamps from scenes to static colors. A single RGB channel edit can also switch a signed lamp from white to static RGB. **Color (scene 0)** restores a static setting or uses a fallback color, and all-zero channel edits leave an active scene running. Mixed-color scene exits that restore remembered RGB still await physical lamp verification. (#156)
- (disaster123) Improved matching for legacy UDP replies without request IDs and handling for device rejections and validated status pushes. Periodic polling logs one warning per device outage and an info message on recovery. (#147, #153, #158)
- (disaster123) Removed the scene ID upper limit for new and existing device states, enabling scenes such as 201. (#160)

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
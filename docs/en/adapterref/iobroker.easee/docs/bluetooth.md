---
chapters: {"pages":{"en/adapterref/iobroker.easee/README.md":{"title":{"en":"ioBroker.easee"},"content":"en/adapterref/iobroker.easee/README.md"},"en/adapterref/iobroker.easee/docs/bluetooth.md":{"title":{"en":"Bluetooth connection"},"content":"en/adapterref/iobroker.easee/docs/bluetooth.md"},"en/adapterref/iobroker.easee/skills/easee-bluetooth-troubleshooting/SKILL.md":{"title":{"en":"Easee Bluetooth troubleshooting"},"content":"en/adapterref/iobroker.easee/skills/easee-bluetooth-troubleshooting/SKILL.md"}}}
---
# Bluetooth connection

Bluetooth mode connects the adapter directly to configured Easee chargers. It
is separate from Easee Cloud: it does not use Cloud login, discover chargers
from your account, or switch to Cloud automatically. Use Cloud mode for site
information and charging-session history.

Bluetooth compatibility depends on the charger, firmware, and ioBroker host.
Easee's published requirements list firmware 316 or newer for three-phase
chargers and firmware 60 or newer for Easee One. These are Easee's prerequisites
and do not guarantee compatibility with every setup. Firmware updates may also
affect Bluetooth support.

## Before you start

- Have the charger's serial number and Bluetooth PIN ready. The PIN is not your
  Easee account password. You can find or recover the PIN using the
  [Easee support guide](https://support.easee.com/hc/en-gb/articles/4856383404177-Easee-charger-PIN-code-find-or-recover-the-PIN).
- Keep the charger close to the computer or device running ioBroker. The host
  must have Bluetooth enabled and allow ioBroker to use it.
- Make the charger available for Bluetooth. Easee says holding the charger
  button for at least five seconds opens a ten-minute window; Bluetooth can
  also be enabled in its app. See
  [Easee: Using Bluetooth](https://support.easee.com/hc/en-gb/articles/19270172294161-Using-Bluetooth)
  and [Bluetooth in the Installer App](https://support.easee.com/hc/en-gb/articles/19160690698513-Bluetooth-in-the-Installer-App)
  for model-specific instructions.
- A charger may allow only one local connection at a time. Close the Easee app
  or other Bluetooth connections while setting up the adapter.

## Setup

Use the Device Manager on the **Connection** tab to add, edit, and remove local
chargers.

1. Select **Bluetooth (local)** in the adapter settings.
2. On the **Connection** tab, add each charger in the Device Manager with its ID
   or serial number and Bluetooth PIN. An optional name is only an ioBroker
   label; it does not rename the charger.
3. Save the settings and restart the adapter to apply the charger list. The PIN
   is stored encrypted in the adapter configuration. Do not include it in logs
   or support requests.
4. Keep the ioBroker host within range while the adapter connects.

To add or remove chargers later, use the Device Manager on the **Connection**
tab, then save the settings and restart the adapter. Existing Bluetooth
configuration remains usable; you do not need to re-enter stored PINs.

## Bluetooth status and search

The **Advanced Bluetooth functions** tab shows whether the host Bluetooth
adapter is available, the selected connection method, and whether a search can
start. Make sure Bluetooth is enabled on the device running ioBroker and that
ioBroker can access it. Manual search is optional; use **Search for nearby Easee
chargers** to look for nearby devices. A search runs for up to 30 seconds. Its
results show detected names, identifiers and diagnostic details, but are only
suggestions: they are not added automatically and do not replace the charger ID
or PIN entered on the **Connection** tab. Finding an advertisement confirms
that the host can detect the charger; it does not guarantee that a connection
can be established. Likewise, an adapter state of `poweredOn` only reports that
the host Bluetooth adapter is on.

If a charger is not found, check that it is powered, in range, and available for
Bluetooth. A missing search result does not necessarily mean Bluetooth is
disabled; also check the host's Bluetooth permissions and, for Linux or Docker,
access to the host Bluetooth adapter. If the adapter finds the charger but
cannot connect, verify the configured serial number and PIN, and make sure
another phone or adapter is not already using the charger. A charger may allow
only one local connection at a time.

On Linux with the BlueZ D-Bus binding, the adapter automatically requests
operating-system-level pairing for a configured charger before opening its GATT
link. A freshly verified, unique saved charger is paired first, its temporary pairing connection is released, and it is rediscovered and connected. Already bonded chargers are not disconnected or paired again. If only a
charger name is available, the adapter attempts normal GATT without initiating
unverified pairing. When several BlueZ controllers know a charger, the
controller selected by Noble is used; otherwise only an unambiguous active
or bonded entry is accepted. This pairing is separate from the Easee Bluetooth PIN entered in
the adapter settings and is limited to the charger whose advertised name exactly
matches its configured serial number. The adapter re-establishes the bond when a
restored charger configuration first connects; the operating-system bond itself
is not included in an ioBroker backup. When using BlueZ D-Bus, removing a
charger from the configuration also removes its matching BlueZ bond when BlueZ
exposes it as paired. Automatic pairing is not available with Raw HCI.

### Persistent Bluetooth bonding (Linux)

Bluetooth discovery, the radio link, Bluetooth security, and Easee's PIN
handshake are distinct stages. A discovered charger is not necessarily
connected. `Unknown Connection Identifier (0x02)`, `Disconnected 62` (HCI
0x3E), or `le-connection-abort-by-local` during connection can occur before
GATT or authentication; they do not prove a wrong PIN or absent bond. Check
range, charger availability and competing Bluetooth clients. Wi-Fi/Bluetooth
coexistence on 2.4 GHz may affect some hosts, but 5 GHz is not a guaranteed fix.
Do not change Wi-Fi or disconnect remote access automatically.

An ATT error `Insufficient Authentication (0x05)` during the first HELLO write
indicates that Bluetooth security is required. This is separate from the
configured Easee PIN. Pairing establishes Bluetooth security; bonding means
that the operating system persists the keys across reconnects and restarts.

When exactly one charger is configured and disconnected, an authenticated
member of the ioBroker administrator group can use **Check Bluetooth bond**
and **Pair saved Bluetooth charger** on **Advanced Bluetooth functions**.
The second button requires confirmation. The adapter requires js-controller
7.2.5 or newer to receive authenticated user information. With a gateway,
enable persistent bonding in its settings
(`enableBonding`, off by default) and use version 0.6.0 or newer. The
adapter searches for a fresh advertisement with the configured serial number
and either the Easee service UUID or company identifier 3118 (unpaired chargers
may advertise only the latter), checks for a bond first, and preserves existing paired or
bonded devices. It does not change host permissions. On BlueZ D-Bus and
compatible local BLE gateways, automatic pairing before the GATT connection
and the explicit pairing button use scoped system pairing for that charger
alone. Existing bonds are preserved. If pairing is disabled, **Temporarily
allow pairing** briefly enables it on the controller that owns the verified
charger, using a controller-side timeout of 45 seconds and restoring the
previous settings afterward. This option is enabled by default; disable it if
the host must not change its pairing mode. It never uses sudo, changes
discoverability, or changes the default pairing agent. If the system denies
this operation, enable pairing manually on the controller host. On Linux
Docker installations this requires access to the host BlueZ system D-Bus and
its normal permissions; on Windows, macOS, direct Raw HCI, or gateways without
persistent pairing support this Linux-specific operation is not used.
If the controller is busy, wait and retry. Controllers/backends without a
supported persistent bonding API report that manual setup is needed. The
status is a snapshot, not an assurance of a working Easee connection.

If manual pairing is required, use a terminal **on the Linux host that owns
the Bluetooth controller**, not on an unrelated ioBroker host. Stop the Easee
instance and any gateway/scanners that actually use that controller, with the
operator's permission, before testing. Close the Easee phone app. On BlueZ:

```text
sudo bluetoothctl
agent NoInputNoOutput
default-agent
pairable on
scan le
```

Identify the charger by its configured name and matching Easee service UUID or
manufacturer ID 3118; use its
actual address in place of `CHARGER_MAC`. Stop scanning, then pair:

```text
scan off
pair CHARGER_MAC
info CHARGER_MAC
```

Confirm the correct charger if BlueZ requests it. Check `Paired: yes` and
`Bonded: yes`. If it was already bonded, do not remove or re-pair it. Restore
`pairable off` if it was originally off, disconnect the test connection with
`disconnect CHARGER_MAC`, and `quit`. Restart only the adapters that you
stopped. Use the direct **BlueZ D-Bus** binding for a charger requiring a
persistent operating-system bond if the gateway cannot exchange authenticated
GATT traffic. Raw Noble does not itself persist or manage BlueZ bonds; depending
on the kernel and BlueZ stack, a previously stored bond can still work through
a gateway. A successful pairing persists across host reboot, but a separate
radio link failure can still occur on a later reconnect.

`sudo` in the manual procedure is only needed if the operator lacks the
necessary local BlueZ permission. Never grant broad privileges to the adapter
or enable pairing indefinitely. For maintainers, see the repository's
[Bluetooth troubleshooting skill](/#/docs/adapterref/iobroker.easee/skills/easee-bluetooth-troubleshooting/SKILL.md).

**Automatic** prefers an enabled gateway with a local controller on the same
ioBroker host. Remote-only gateways are not selected automatically. If none
is eligible, on Linux it uses BlueZ D-Bus and falls back to **Raw HCI** if Noble cannot resolve `dbus-next`
and its HCI backend is available. On macOS and Windows, Automatic selects the
platform binding; on FreeBSD it uses Raw HCI. Choose the binding in the adapter
settings; `NOBLE_BINDINGS` environment overrides are not used. The adapter also
offers **BlueZ D-Bus** and **Raw HCI** explicitly for troubleshooting in the
**Advanced Bluetooth functions** tab. Raw HCI may require
extra host permissions and can conflict with other Bluetooth apps or scanners;
leave it on Automatic unless you need to troubleshoot a specific setup. Linux
and Docker installations may need access to the host Bluetooth adapter. If an
explicit BlueZ D-Bus selection reports that Noble cannot resolve `dbus-next`,
reinstall the adapter with its runtime dependencies. Adapter-state, binding,
scanning, and intermediate connection-failure details are logged at debug
level. Each configured charger gets at most three scan/connect attempts (the
initial attempt plus two retries). The adapter logs one info-level `connecting`
state and, on success, `connected`; a successful connection resets the retry
count. If all three attempts fail, one error is logged and automatic retries
for that charger stop until the adapter is restarted. A disconnect after a
successful connection starts a new three-attempt cycle.

## Bluetooth through ble-gateway

Several Bluetooth adapters on one host compete for the same Bluetooth
controller. The [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway)
adapter owns the controller and shares it with other adapters. To use it,
install and start a ble-gateway instance, then select **Via ble-gateway
adapter** as the **Bluetooth connection method** on the **Advanced Bluetooth
functions** tab and choose the **BLE gateway instance** (default
`ble-gateway.0`). **Automatic** prefers the configured gateway if enabled on
the same host and using a local controller, otherwise the eligible gateway
with the lowest instance number. Remote-only gateways remain available for
explicit selection.
A temporarily offline enabled gateway is awaited, not bypassed with direct Bluetooth.
The **Preferred BLE gateway instance** selector is shown only when multiple eligible local
gateways are enabled, and defaults to the first instance. The saved connection
method remains Automatic; explicit transport settings do not change. Use ble-gateway 0.5.1 or newer for reliable full GATT discovery,
including the corrected encryption-request retry behavior. Persistent bonding
requires ble-gateway 0.6.0 or newer with `enableBonding` enabled (off by default).

With the gateway selected, the adapter opens no Bluetooth controller itself and
loads neither Noble nor `dbus-next`. It asks the gateway for advertisements
with the Easee service UUID or the charger's serial number as its name (the
manual search also asks for Easee's manufacturer ID 3118) and lets the gateway
connect to the charger. The adapter uses normal full GATT discovery without
service or characteristic selectors in the connection request. It strictly
checks that each of the four required characteristics occurs exactly once
under the Easee service. A missing characteristic in that service or a
duplicate within it causes the connection attempt to fail before the handshake.
An earlier targeted-discovery workaround is no longer needed with the
corrected gateway: a gateway maintainer reproduced the shifted ATT responses in
Noble when a pending request was repeated on encryption changes, and fixed
retries to occur only after a rejected request. The selector-free connection
succeeded in a Raspberry Pi hardware retest with the gateway encryption-request retry fix (released in 0.5.1) and Easee 4.2.1 PR #155 base `80867fa`, with only the connection
selectors removed. Other hardware and firmware combinations were not tested
in that retest.
The Bluetooth status shows whether the gateway instance
is running, not the state of its controller; see the gateway's own states for
that. Connections wait for the gateway: it connects to one device at a time for
all its client adapters, so the adapter allows up to 100 seconds for a charger
connection instead of 15. When the gateway stops, open charger connections are
reported as lost; when it runs again, chargers that used up their three
attempts meanwhile get new ones, even if a failed attempt was still in progress
when the gateway restarted. Notification setup and handshake writes account for
the gateway's sequential GATT processing. The client closes a connection whose
successful reply arrives after the request timed out. The gateway has no
individual connect cancellation command; replies delayed beyond the bounded
callback grace period, or after the adapter process stops, still depend on the
gateway's owner cleanup or a subsequent reconnect.

Limits of the gateway path:

- **Persistent pairing on compatible gateways.** If the gateway advertises the
  optional `gattBonding` feature, the adapter can request a scoped system bond
  before connecting to a freshly discovered local charger. The exact configured
  serial and Easee service or company ID must match. Existing bonds are retained;
  if another local GATT connection makes bonding busy, the adapter continues
  with ordinary GATT rather than exhausting connection attempts. The manual
  pairing button still reports that the gateway is busy and can be retried
  later. The existing temporary-pairing setting also applies to this request. Older
  gateways (including read-only `gattBondingStatus`) retain the existing GATT path;
  use direct BlueZ D-Bus to establish a persistent bond if required. The
  gateway's Raw HCI stack reacts to the
  charger's "insufficient authentication" error by pairing without a stored
  bond ("Just Works") and repeating the request, on every connection. This is
  the same mechanism the adapter's own **Raw HCI** setting relies on. A charger
  or firmware that requires Secure Connections or MITM-protected pairing, or
  that refuses to pair again with a device it has bonded before, cannot be used
  through some raw-HCI setups; older versions may report only a timeout while setting
  up notifications or during the first handshake write. Newer gateways can
  propagate an explicit ATT authentication error.
- **ATT MTU.** The first handshake message is 330 bytes and fits one write
  only with an ATT MTU of at least 333. As with **Raw HCI**, the adapter
  requests an ATT MTU of 333 when it asks the gateway to connect. ble-gateway
  0.2.0 and newer uses the smaller of 333 and the charger's MTU and reports it
  back; the adapter writes the negotiated MTU to the debug log. If a reported
  MTU is below 333, the adapter closes that link and attempts one bounded
  reconnect before the handshake. If the new link still reports too small an
  MTU, the adapter reports the problem instead of attempting a prepared write.
  Older gateways that do not report an MTU retain their previous behavior: they ignore the
  request, take the charger's MTU unclamped (so the handshake may be sent as
  an oversized write) and report a rejected write only as a timeout.
- **Notifications.** A subscription enables notifications through the CCCD
  descriptor. If a charger firmware exposes none, ble-gateway 0.2.0 and newer
  reports "attribute not found", and the adapter then listens without it, as
  it does with **Raw HCI**. Older gateways only time out there, and the
  connection attempt fails.

Actual compatibility depends on firmware and host. If a charger needs a
persistent bond and the gateway does not support pairing, use direct
**BlueZ D-Bus**. Include a sanitized stage/error
summary and version information when reporting a failure.

## What is available in Bluetooth mode

Bluetooth mode provides charger status, power, energy, and electrical
readings. The Device Manager card for each charger also shows its current
charging power (kW) and Bluetooth signal strength (dBm). It can change the
charger and circuit current limits, phase mode, permanent cable lock, and LED
brightness. Pause, resume, and reboot controls are also available. Changing
the phase mode takes effect only after the charger is turned off and on again.

When changing `config.dynamicCircuitCurrentP1`–`P3`, provide all three phase
values together. The adapter does not send the change if it cannot determine
the other phase values.

Bluetooth mode does not provide Cloud-only information such as site prices,
charging-session history, or authorization-token owner names. Smart-charging
and smart-button settings, charger renaming, Wi-Fi password changes, and
Cloud-only start/stop controls are also unavailable. Bluetooth datapoints use the
configured charger serial number; if that differs from the Cloud charger ID,
their datapoint paths will differ.

Only datapoints supported by the selected connection mode are exposed. When the
mode changes, stale adapter-created datapoints that are unsupported in the new
mode are removed; supported datapoints and unrelated custom objects are left
untouched.

## If you contact support

Enable adapter debug logging and include only the log lines for one connection
attempt. Remove charger serial numbers, Bluetooth addresses, PINs, account
credentials, and other private values before sharing logs. Never send a
Bluetooth PIN or account password.

## Attribution

Bluetooth support is based on publicly available information from the
independent [easee-ble project](https://github.com/parrel/easee-ble/tree/bec7b061fc8199cd150dbb8bbce5ed5112145ede)
and [Home Assistant Easee integration](https://github.com/parrel/ha-easee-ble/tree/9973cec92660ecd791a9809eb06361bd5b535f1b). They are not affiliated with Easee; their MIT license texts are available in the respective projects ([easee-ble license](https://github.com/parrel/easee-ble/blob/bec7b061fc8199cd150dbb8bbce5ed5112145ede/LICENSE)).
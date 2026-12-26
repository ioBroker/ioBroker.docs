---
BADGE-npm version: https://img.shields.io/npm/v/iobroker.hueemu
BADGE-stable: https://iobroker.live/badges/hueemu-stable.svg
BADGE-Installations: https://iobroker.live/badges/hueemu-installed.svg
BADGE-npm downloads: https://img.shields.io/npm/dt/iobroker.hueemu
BADGE-Test and Release: https://github.com/krobipd/ioBroker.hueemu/actions/workflows/test-and-release.yml/badge.svg
BADGE-Node: https://img.shields.io/badge/node-%3E%3D22-brightgreen
BADGE-TypeScript: https://img.shields.io/badge/TypeScript-strict-blue
BADGE-License: https://img.shields.io/badge/license-MIT-green
BADGE-Sentry: https://img.shields.io/badge/error%20reporting-Sentry-362d59?logo=sentry&logoColor=white
BADGE-Ko-fi: https://img.shields.io/badge/Ko--fi-Support-ff5e5b?style=for-the-badge&logo=ko-fi
BADGE-PayPal: https://img.shields.io/badge/Donate-PayPal-blue.svg?style=for-the-badge
---
# hueemu — a Philips Hue bridge for devices that only speak Hue

This adapter makes ioBroker look like a **Philips Hue Bridge** (a v2 bridge, model
BSB002) on your local network. Anything that can control Hue lights through the Hue
API — a Logitech Harmony hub, an older Echo, a wall panel, an abandoned dashboard app —
sees the lights you published and switches them. Clients that search the network via
SSDP (Alexa, Harmony) find the bridge by themselves; any other client is given its IP
address. Behind each of those "lights" sits an ioBroker state of your choosing.

It is the counterpart to a real bridge: instead of Philips hardware answering, your
ioBroker instance does — and the lights it offers can be anything the object tree
knows, from a Zigbee bulb to a KNX dimmer to a relay in a heating controller.

> **If your voice assistant supports Matter, use the [Matter adapter](https://github.com/ioBroker/ioBroker.matter) instead.**
> Current Alexa, Google Home and Apple Home devices all speak Matter, which is the
> better path in every respect. This adapter exists for clients that have no Matter
> option and will never get one.

## Requirements

- Node.js 22 or newer
- js-controller 7.2.5 or newer
- admin 8.3.5 or newer
- The client and the ioBroker host on the **same local network**

## Setting it up

### 1. Create the instance

Install the adapter and create one instance. The instance is created **stopped**:
choose the Host / IP address and the port (steps 2 and 3) first, then start it. It
listens on port 8080 unless you choose another one.

### 2. Host / IP address

Leave **Host / IP** on `0.0.0.0` ("[IPv4] 0.0.0.0 - Listen on all IPs"). The bridge then
listens in every network of your ioBroker host and tells each client the host's address in
that client's network — it never picks one address by itself.

Set a concrete address only if the bridge should serve **one network only**: it then
listens and answers there alone. The list is ioBroker's own and shows every IPv4 address of
the host, also 127.0.0.1 — chosen, only the ioBroker host itself reaches the bridge.

### 3. Port

`8080` is the default and works with a Harmony hub.

**Alexa needs port 80, and newer Echo devices also try HTTPS on 443.** For Alexa set
**Port** to `80`; for a newer Echo also switch **Use HTTPS** on and set **HTTPS Port**
to `443`. A port below 1024 needs the right to bind it — the ioBroker installer grants
that to Node.js on Linux; if the log says the port cannot be bound, that right is
missing.

**HTTPS** is an option for that one case, and it is your matter:

- HTTPS is only for newer Echos, which also try port 443 — so the HTTPS port must be
  `443`.
- The Harmony uses HTTP only, as do the network announcement and older Echos: switching
  HTTPS on gains the Harmony nothing, and HTTP always keeps running.
- HTTPS protects nothing here: the Echo does not check the certificate, and HTTP stays
  open beside it.

With **Use HTTPS** on, the bridge takes the certificate chosen in the certificate
fields from ioBroker (system settings → Certificates; ioBroker's own pair if you choose none,
Let's Encrypt collections of the acme adapter as an option). A certificate ioBroker
does not hold, or HTTPS without an HTTPS port, stops the instance with a notification
until you fix the settings. If an earlier version served HTTPS, the update switches
**Use HTTPS** on once by itself.

**Trust X-Forwarded-\* headers** stays off unless the adapter sits behind a reverse
proxy you trust that strips client-supplied forwarding headers. It only changes which
client address the debug log shows.

**Deleting datapoints** — when the adapter no longer provides a datapoint (a light deleted
on its card, an object of an earlier version), it deletes it. **Delete datapoints with
recording** (on) decides whether that also goes for a datapoint you record (history, sql,
influxdb); off, it stays and the log counts it. **Delete the recorded data too** (off, shown
with the first option) has each recording instance delete its data first.

### 4. Publish your lights

Open the **Devices** tab. Each card is one light the bridge offers.

**Automatically** — click **Search lights**. The adapter looks through your object
tree for things that behave like lights (a switch, a dimmer, a color-temperature
lamp, a color lamp) and shows what it found as a checklist. Tick the ones you want;
only those are added. Anything it found but could not map is counted in the message
afterwards, so nothing disappears silently.

**By hand** — click **Add light**, give it a name, pick a light type and point each
field at an ioBroker state with the object browser.

| Light type              | What the client sees                       |
| ----------------------- | ------------------------------------------ |
| **On/Off**              | on and off (shown as a dimmable light)     |
| **Dimmable**            | on/off and brightness                      |
| **Color Temperature**   | on/off, brightness, warm–cool white        |
| **Color**               | on/off, brightness, full color             |
| **Color without white** | on/off, brightness, color, no white slider |

A lamp with color but no white temperature, a light strip for example, is set to
**Color without white** by hand; the search offers every color lamp as **Color**.

Every light keeps its number for good: deleting or reordering lights changes nothing
for the others, so Alexa's routines keep pointing at the lamps they were set up with.
A change in the cards takes effect at once, without a restart.
A light may point at a datapoint that no device confirms — one from `0_userdata`, a
script or a visualisation — and the bridge follows every change of it just the same.

### 5. Pair the client

A client may only connect after you open the pairing window — this is the equivalent
of pressing the button on a real bridge.

1. In ioBroker **Objects**, set `hueemu.0.startPairing` to `true`
2. Within **50 seconds**, start the device search in your client
3. A new entry under `hueemu.0.clients.` confirms the pairing

**Alexa (older Echo):** Alexa app → Devices → `+` → Philips Hue → **Philips Hue V1**.
Let only one Echo search if you have several. First-generation Echo devices no longer
support this path. Alexa handles at most 49 lights per bridge — with more, it finds
none. Use one emulated bridge per Alexa account: two instances announce their lights
under the same identifiers and Alexa mixes them up.

**Harmony:** MyHarmony desktop software → Devices → Add Device → Scan for devices (or
Lighting → Philips Hue).

## Value scales — what to check when a color looks wrong

ioBroker adapters store the same value in different units. A hue is kept in degrees
(0–360) by one adapter and in the Hue-native 0–65535 by another; a color temperature
is Kelvin here and mired there; a brightness is a percentage or a raw 0–254.

The adapter reads the unit and the value range from the state it binds and settles the
scale itself at every start — for lights the search found AND for lights you added by
hand, and it applies to reading and writing alike. Where a state says nothing about its
unit or its range — which happens, for instance, with the Zigbee adapter's color
temperature — the adapter falls back to reading the value itself, and writes it back
the same way it read it.

So if a light responds but shows the wrong color, the wrong white tone or jumps to
full brightness, open its card and set the scale by hand — "Automatic (from the
datapoint)" is the setting that lets the adapter decide:

- **Brightness / Saturation** — `Percent (0..100)` for a typical `level.dimmer`,
  `Normalized (0..1)`, `Raw (1..254 Hue)` for a source that already uses Hue's own
  range, or `Byte (0..255)`
- **Hue** — `Degrees (0..360)` for a normal ioBroker color state, `Native (no conversion)`
  for 0–65535
- **Color temperature** — `Kelvin` for a state holding values like 2700–6500,
  `Native (no conversion)` for mired (roughly 153–500), `Percent (0..100, 0 = cold)` for
  a state that runs from coldest to warmest in percent

A scale you set belongs to the state it was set for: bind another state in the card and
leave the scale as it is, and it goes back to "Automatic" — pick a scale in the same step
to keep one.

## Lights that have no on/off state

Some dimmers offer only a brightness state and no separate switch — a HomeMatic dimmer
channel is the common example. Those work: the brightness carries on/off. A source
value of 0 reads as off, anything above it as on. Switching off writes 0; switching on
writes full brightness, because a source sitting at 0 no longer knows what it used to be.

## What ends up in the object tree

```
hueemu.0.
├── info/
│   ├── connection — whether the bridge is answering Hue clients
│   └── error      — why it is not (empty while everything works)
├── startPairing   — opens the pairing window for 50 seconds (button)
├── disableAuth    — accept every request without pairing (switch)
├── clients/       — one entry per paired client
│   └── <model>-<xxxx> — the device type that client paired with; xxxx are the last four characters of its key, which stays in the instance data folder
└── lights/        — the lights the bridge offers
    └── <n>        — one light, named as on its card; n is its Hue light number
```

`info.connection` is the quick answer to "is it running at all?". A start can fail for
reasons the instance list does not show. An error from the system — the port already
taken, for example — then appears in `info.error` as it is; for a problem the adapter
diagnoses itself (no port set, no usable network address) `info.error` shows `Unknown`
and the log carries the explanation.

A paired client is removed by deleting its entry under `hueemu.0.clients` — its key
stops working at once.

Hue clients see a light as not reachable while the state that switches it — without one,
its brightness state — does not exist (deleted, or a typo in the card), and for a light
bound to no state at all. A missing color state alone leaves it reachable. A light deleted
under `hueemu.0.lights` is gone from the bridge at once, like one deleted on its card.

`disableAuth` is a maintenance aid, not a setting to leave on: with it every device on
your network can control your lights without pairing, and every request to pair is
granted.

## Ports the adapter uses

| Port | Protocol | What for                       | Configurable                        |
| ---- | -------- | ------------------------------ | ----------------------------------- |
| 8080 | TCP      | the Hue API itself (Alexa: 80) | yes — clients learn it via SSDP     |
| 1900 | UDP      | discovery, so clients find you | no — fixed by the UPnP standard     |
| —    | TCP      | optional HTTPS (Alexa: 443)    | yes, off unless **Use HTTPS** is on |

## Troubleshooting

**The client does not find the bridge.** Check that UDP port 1900 is not blocked
between client and ioBroker host, and that both are on the same network segment — a
guest network or a separate VLAN will not work without extra routing: the bridge answers
only clients in a network the ioBroker host itself is part of. For Alexa, see port 80 and
HTTPS 443 above.

**Pairing fails.** `startPairing` must be `true` **before** you start the search in the
client, and the window is only 50 seconds. A client that pairs by asking for a key
closes the window again — that is what a real bridge does too; a client that is
admitted while it looks up lights leaves it open until the 50 seconds are over.

**A light appears but does not react.** Check that the state you bound is actually
writable. A status state (a sensor mirroring what a device reports) can be read but not
written, so the light will show a value and ignore every command.

**A light shows the wrong color or brightness.** See "Value scales" above.

**Going back to an older version** is not supported. Version 1.19.0 and older keep the
bridge identity and the lights in the instance settings and find neither in their new
places: they create a new identity, so every client has to search for the bridge and
pair again, and they offer no lights until you add them anew. Below 1.18.0 the older version also no longer finds the listen address under its
new key and numbers the lights anew, so Alexa sees different lamps.

**You come from the old `createLight` setup.** Your lights are converted automatically
on the first start, without a restart. Nothing to do by hand. Worth doing
afterwards: the old approach used adapter-internal states as go-betweens, which needed
a script to drive the real device. You can now point each light straight at the device
state and drop that script.

## Privacy

The adapter speaks only to devices on your own network; it has no cloud connection and
sends nothing to the internet on its own.

Error reporting via Sentry is active by default; what it sends and how to switch it off is described in the [Sentry section of the main README](https://github.com/krobipd/ioBroker.hueemu/blob/main/README.md#sentry--error-reporting).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 2.0.0 (2026-11-20) — stable

- New: Two new options decide whether a vanished datapoint you record is deleted and whether its recorded data goes too.
- Changed: The bridge now answers only clients in its own networks, with a chosen address only those in that network.
- Changed: Saving the settings can no longer reset the bridge identity.
- Changed: A damaged identity file stops the start with an error.
- Changed: The lights moved from the settings into the object tree (lights) — a change in the device manager takes effect without a restart.
- Changed: A paired client's object is now named after its device type, e.g. clients.harmony-hub-ac37; every pairing stays.
- Improved: The keys of paired clients no longer show in the object tree.
- Changed: An alias on a paired client's object follows it to the new object.
- Changed: Going back to 1.19.0 or older is not supported — that version creates a new bridge identity and finds no lights.
- Changed: The undocumented /health route is gone.
- Changed: Pairing has no limit any more — every device that asks within the 50 seconds is paired.
- Fixed: A text switch (e.g. EIN/AUS) that a client switched on is now read back as on.
- Fixed: A light bound to another datapoint no longer keeps the old datapoint's scale.
- Fixed: A client's pairing date no longer changes with every rename or object update.
- Fixed: A UDN or MAC that is not text no longer stops the start.
- Fixed: A stray write to one of the adapter's read-only datapoints is no longer confirmed.
- Fixed: Opening the device manager right after the instance started no longer fails.
- Fixed: A new instance shows "Unknown" as the reason until its first start instead of an empty text.
- Fixed: A bridge that cannot start, for example on a taken port, now ends with an error and js-controller restarts it.
- New: A wrong setting, for example an invalid port, stops the instance with a notification in the admin — it starts again when you save the settings.
- Changed: Listening on all addresses, the bridge now works in every network of the host.
- Fixed: A message the adapter does not know (sendTo from a script) now gets an error answer instead of none.
- New: Light type "Color without white".
- Improved: A chosen address the host does not have no longer stops the bridge — it listens on every address and warns once.
- Improved: The settings always open on the first tab, Configuration.
- Changed: HTTPS is switched on with the new option "Use HTTPS" and takes a certificate ioBroker holds instead of its own; an HTTPS port set before keeps HTTPS on.

### 1.19.0 (2026-09-25) — stable

- Fixed: With an HTTPS port the instance no longer restarts endlessly — the certificate key is now really stored encrypted, and a key that does not fit its certificate is replaced.
- Fixed: Clients that send no or another content type (phue, curl) can pair and switch again instead of getting error 901 from the bridge.
- Fixed: The number of a deleted light is never handed out again, not even the highest one — Alexa no longer mistakes a new lamp for the old one.
- New: Color temperature in percent (e.g. tradfri) and brightness from 0 to 255 are recognized and converted, and both can be chosen by hand on the light's card.
- Improved: Values are fitted to the target datapoint — clamped to its range, never written into a read-only state, and a text switch gets its own ON/OFF.
- Fixed: Switching off with a brightness in the same command now stays off for every light, and a group the bridge does not have no longer switches all lights.
- Fixed: Deleting a paired client in the admin now revokes its access at once instead of only at the next restart of the instance.
- Improved: The light search also finds relays and dimmers assigned to the function Light, and offers a lamp with a device and channel level only once.
- Fixed: openHAB's Hue binding can read the bridge again (time stamps in the bridge's format), and a color set by hue and saturation is shown as such in apps.

### 1.18.0 (2026-09-15) — stable

- Changed: The listen address and port are now stored under the standard keys the admin's port-conflict check reads — another adapter set to the bridge's port is warned before it collides.
- Improved: Your configured Host / IP address survives the update unchanged — nothing to re-enter, and the bridge keeps listening where it did before.
- Fixed: Every light now keeps its number for good — deleting or reordering a light no longer shifts the others, so Alexa keeps switching the lamp it was set up with (numbered once, one restart).
- Fixed: A light whose datapoint is written by a script, vis or 0_userdata now follows every change — the bridge used to ignore values no device had confirmed.
- Fixed: A dimmer without an on/off state is no longer offered and stored again on every "Search lights" run, and a light named by a translated object name is offered under that name instead of its id.
- Fixed: Two lights bound to the same datapoint get two separate cards — deleting the second one used to remove the first.
- Fixed: A client that pairs while the bridge is still loading its client list no longer risks being refused until the next restart.
- Fixed: A light whose datapoint was deleted now reports itself unreachable with default values instead of serving the last value it had seen.
- Changed: A state attribute no Hue light has is answered with the bridge's own error 6 instead of a success — for single lights and groups alike.

### 1.17.1 (2026-09-07)

- Improved: The switch that turns off authentication now warns what it really does — every client on the network is then served without a key and can pair itself.

### 1.17.0 (2026-09-06)

- Fixed: Brightness and saturation left on "Auto" are now written in the unit the datapoint really uses — a percent dimmer no longer receives Hue values like 127 or 254.
- Fixed: The scale of a light added by hand is now determined from the datapoint as well, exactly like a light found by the search.
- Fixed: A pairing that could not be stored is no longer reported as successful — the client retries instead of losing access at the next restart.
- Fixed: A client key is now checked exactly as it was issued; a key that merely resembles a paired one is rejected.
- New: The instance now shows in the object tree whether the bridge is answering, and why not when it is not.
- Fixed: On a host with Docker or a VPN, the automatically announced address is now the real network address instead of a virtual one.
- Fixed: A light whose configured datapoint does not exist is reported as unreachable instead of pretending to work.
- Fixed: Edit and delete in the devices tab always act on the light you clicked, even when the list changed in the meantime.
- Improved: The first start after this update completes the scales of lights added earlier — if it finds anything to complete, the instance restarts once.

## License

MIT License

Copyright (c) 2020-2021 Christopher Holomek <holomekc.github@gmail.com>  
Copyright (c) 2026 krobi <krobi@power-dreams.com>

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

---

_Developed with assistance from Claude.ai_
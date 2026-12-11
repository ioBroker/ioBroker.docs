<img src="admin/teltonika.svg" height="100px"/>

# ioBroker Teltonika

![Number of Installations](http://iobroker.live/badges/teltonika-installed.svg)
![Number of Installations](http://iobroker.live/badges/teltonika-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.teltonika.svg)](https://www.npmjs.com/package/iobroker.teltonika)

![Test and Release](https://github.com/ioBroker/ioBroker.teltonika/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/teltonika/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.teltonika.svg)](https://www.npmjs.com/package/iobroker.teltonika)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

This adapter reads data from Teltonika routers via MQTT and from Teltonika devices via SNMP.

Routers connect to the adapter themselves over MQTT. Devices without an MQTT publisher — the TSW managed
switches, for example — are polled over SNMP instead; enter them under the SNMP tab, or let the network scan
find them. A router that offers both is only ever read once, over SNMP.

Over MQTT it can read the following information: 
- temperature ('RUT2', 'RUT9', 'RUTX', 'RUT3', 'RUT1', 'TRB2', 'TRB5', 'OTD', 'RUTM', 'RUTC')
- signal strength
- mobile operator
- network state
- connection type (2G/3G/4G/5G)
- wan IP address
- uptime
- name
- digital input 1 ('RUT9')
- digital input 2 ('RUT9')
- analog input ('RUT9', 'TRB2', 'TRB141')
- pin 2 status ('TRB2')
- pin 3 status ('RUT1', 'RUT2', 'RUT9', 'RUTX', 'RUT3', 'TRB1', 'TRB2', 'TRB5', 'RUTM')
- pin 4 status ('RUT1', 'RUT2', 'RUT9', 'RUTX', 'RUT3', 'TRB1', 'TRB2', 'TRB5', 'RUTM')

## Usage
Steps:
- Start the instance first
- Go to your router and open MQTT settings
  ![Settings](img/settings.png)
  - Enable MQTT publisher
  - Set the MQTT broker address to the address of your ioBroker instance
  - Set the MQTT broker port. Important: the default port of this adapter is 1885 to not interfere with other MQTT adapters
  - Save the settings
  - Some routers need a restart to apply the settings
- After some time, the data points will be created in the adapter instance

**Notice**: tested is only with `RUTC` and `TSW202` devices.

### Login and credentials
With *User* and *Password* set on the MQTT tab, a router has to log in with them (in the MQTT publisher settings
of the router). A refused login is logged once as a warning per router: the router tries again every few seconds
for as long as it runs, so the repeats are logged at debug level only, until it logs in successfully.

Instead of entering a login in the adapter, it can be taken from the central credential storage of ioBroker
(admin 7.9.0 or newer, *Settings → Credentials*): select a credential with login and password under *Credential*
on the MQTT tab, and per device under *Web credential* on the SNMP tab for the Web API. One credential can serve
several devices and instances, and admin lists which instances use it. When it is changed, the instance restarts
with the new login. A credential that cannot be read — deleted, or without a login — is logged as an error: the
MQTT server is then not started, as it would accept every router without a password, and the Web API of that
device stays off.

### SNMP
Devices that offer no MQTT publisher are read over SNMP:
- Enable the SNMP agent on the device under *Services → SNMP → SNMP Settings* and set a read-only community
- In the adapter, open the *SNMP* tab, enter an address range and press *Scan*, or add the device by hand
- Supported today are the `RUTC` and `TSW2` families. Other models fall back to the values every Teltonika
  device shares (serial, name, uptime, CPU); to read them fully, download the MIB from the device under
  *SNMP System Summary*, drop it into `MIBs/` and run `npm run generate-oids`

Beside the values listed above, SNMP also provides per-port statistics on switches (link, speed, duplex,
transferred bytes and rates) and the named digital inputs and outputs of a router.

It also reads the IPv4 addresses of every device, routers and switches alike, from the standard IP-MIB:
- `<device>.lan` — the address in the local network, next to `wan`, which only ever holds the address of the
  modem. It is the address of the LAN bridge (`br-lan` on a router, `br0.1` on a TSW switch).
- `<device>.addresses.<interface>` — one state per interface, loopback left out. On a router with a wired WAN
  this is the only place its address shows up (`addresses.wan`), the modem appears as `qmimux0` or similar.

IPv6 is not available this way: the devices leave the IP-MIB table that would carry it empty.

Four further branches are available but switched **off** by default, because they expose the location of the
device and identifiable clients, and because they change on every poll:
- *GPS position* — latitude, longitude, accuracy, satellites and fix time
- *Wi-Fi radios and networks* — radio state and channel, and per SSID the encryption, mode and client count
- *Hotspot sessions* — the IP, user and authorisation state of each session
- *Wi-Fi client list* — `<device>.wifiClients.count` and `<device>.wifiClients.list`, the latter holding the MAC
  address and SSID of every associated station as JSON

Only the count and that one JSON state: a channel per MAC address would leave every phone that ever joined the
network behind in the object tree. For the devices that matter, use presence below — it needs no branch.

### Presence
Each row of the *Presence* tab is a person - like the adapter fb-checkpresence - with one or more MAC addresses
separated by commas (a phone and a watch, or the addresses one phone uses in two networks) and an optional
group. The person is present while one of the polled routers reports one of its addresses as associated to its
Wi-Fi. The object tree is the same as in ioBroker.tr-064, so the widgets of both adapters read it alike:

```
teltonika.<n>.presence.persons.<name>.present                    boolean
teltonika.<n>.presence.persons.<name>.lastArrival / lastDeparture number  — ms, 0 = not known yet
teltonika.<n>.presence.persons.<name>.presentSince / absentSince number  — minutes, 0 in the other state
teltonika.<n>.presence.persons.<name>.presentToday / absentToday number  — minutes since midnight
teltonika.<n>.presence.persons.<name>.history                    json    — last comings and goings, newest first
teltonika.<n>.presence.persons.<name>.devices                    string  — the addresses seen within the grace period
teltonika.<n>.presence.persons.<name>.lastSeen / router / ssid           — the last sighting
teltonika.<n>.presence.present / allPresent                      boolean — anybody / everybody at home
teltonika.<n>.presence.presentCount / absentCount / presentNames / absentNames / json
teltonika.<n>.presence.groups.<group>.*                                  — the same for the persons of one group
teltonika.<n>.presence.guests.present / count / names / json             — stations of the *Guest SSIDs*
teltonika.<n>.presence.unknown.present / count / names / json            — stations nobody watches (option)
```

The channel of a person points to its `present` state in `common.statusStates.onlineId`, so admin shows the
person as online or offline in the object tree, like a device.

The departure is the last sighting, not the end of the grace period. The first reading after the setup is no
event: `lastArrival` and `lastDeparture` stay 0 until the person comes or leaves for the first time. Times, sums
and history survive a restart. For a longer history, switch on a history instance (history, sql, influxdb) for
`present` - the widgets read the events from there.

Only the configured persons get states of their own; guests and unknown stations are only a count and one JSON
list, so the tree does not keep every visitor's address - which is also why presence works without switching
the *Wi-Fi client list* on.

The addresses do not have to be typed: **Read connected devices** asks every configured SNMP device for its
association list and appends what is not listed yet, as inactive rows named `client_<last three octets>`. The
log then names each station with its SSID and says whether its address is a random one — that is how a phone
is told from a printer, because iOS and Android make up a *locally administered* address per network while a
printer or a TV answers with the one burnt into it. Rename the rows that matter, tick *Active*, delete the
rest. The button talks to the running instance, so start it first.

Three things to know before building automations on it:
- **Enter the MAC address the router shows**, under *Status → Wireless*, not the one printed on the phone.
  Phones use a separate random address per network. It is stable as long as the network stays known to them,
  and changes again once the network is forgotten and rejoined.
- A phone drops out of the association list while it sleeps and reappears seconds later. A sighting therefore
  counts for the **grace period** (180 s by default, or per row), so leaving is noticed that late and arriving
  immediately. Below about a minute the states start to flicker.
- It is read over **SNMP only**. The MQTT publisher of a router answers a fixed set of parameters that does not
  include its clients, so a router that only connects over MQTT reports no presence.

### Switching ports
Fill in a *write community* for a device and its ports become switchable through `<device>.ports.<name>.enabled`.
Left empty, the adapter only reads and the state is created without the write flag.

The switch rides on `ifAdminStatus` of the standard IF-MIB, because the Teltonika MIB exposes nothing writable
at all.

A port only becomes switchable when its name matches exactly one interface. On a TSW202 that covers every port,
since both tables say `port1`…`port8`. A RUTC reports four ports named `LAN` against interfaces `lan1`…`lan4`,
which cannot be paired with any certainty, so only its `WAN` port is switchable.

### Port names
The channel of a port is named after the description set on the device (*Port settings → Description* on a
TSW switch), so `ports.port1` reads "Camera mast" in the object tree and in the widgets. It comes over SNMP
(`ifAlias`), no web login needed, and follows when the description changes on the device; deleted there, the
channel goes back to the port name. A name given in ioBroker is never overwritten. Like switching, this needs
the port matched to its interface, so a RUTC names its `WAN` port only.

### Switching PoE
SNMP cannot reach PoE: the devices answer with no objects under the POWER-ETHERNET-MIB. It goes through the
**Web API** of the device instead, which needs the login of the WebUI — fill in *Web password* (and
*Web user*, if it is not `admin`) for the device, or select a *Web credential* (see
[Login and credentials](#login-and-credentials)). Each port with PoE then gets three states, read on every poll:
- `<device>.ports.<name>.poe` — the PoE output, switchable
- `<device>.ports.<name>.poeActive` — a device draws power. `false` while `poe` is on means nothing PoE-powered
  is plugged in, an uplink for instance.
- `<device>.ports.<name>.poePower` — the power drawn, in W

Without a password the Web API is never contacted and no PoE state is created. The SFP cages have no PoE and get
none of them.

- The adapter talks HTTPS to the device and accepts its self-signed certificate, since the device creates that
  certificate itself.
- The Web API exists from TSW firmware 1.4 on. Use an account with the rights to change the port settings.
- A wrong password or an unreachable WebUI is logged once; the SNMP values of the device are not affected.

### Network map
The tab *Network* of the instance settings shows which device is connected where, as a graph or as a table: the
router, the switches below it and every device at its switch port or in its Wi-Fi, with host name, IP and MAC
address and the manufacturer. The devices of the persons of the tab *Presence* are marked, and a person's device
that is not there is listed as well. The view is the one of the mesh topology of ioBroker.tr-064.

Everything comes over SNMP from the configured devices, read when the tab asks (every 30 seconds while it is open):

- the ARP table of the router names the devices of the LAN with their IP address, and its DNS server their names;
- the address table of a TSW switch says behind which port a device was seen (BRIDGE-MIB). A device hangs at the
  port that sees the fewest addresses, leaving out the ports that lead to the router - so a chain router -> switch
  -> switch comes out right, and several devices at one port are behind an unmanaged switch;
- the Wi-Fi stations of a router or access point come with their SSID.

A device alone at a port gets the name of the port if it has no host name, so naming the ports in the WebUI of the
switch (*Port names* below) names the cameras too. A device that only the ARP cache of the router still knows is
shown as disconnected. Teltonika reports no band and no signal of a Wi-Fi station over SNMP, so neither is shown.
The same answer is available to scripts as the message `network`.

### Widgets for the device manager
Three components are registered for the *devices* adapter:

- **Teltonika devices** — every router and switch of an instance as a tile: reachability, a strip showing the
  link state of each port, and for a router the operator, connection type and signal. Clicking opens the full
  detail with the front panel, the digital inputs and outputs, and the WAN addresses.
- **Teltonika ports** — the front panel of a single device on its own tile, with link, speed, duplex and
  transferred bytes per port. Ports are drawn the way they are printed on the hardware: odd numbers on the
  upper row, even below, fibre cages in their own group. The device is picked from a dropdown that the adapter
  fills, and clicking the tile opens the same detail dialog for that one device.
- **Teltonika person** — one person of the presence detection, chosen by name, with photo or icon, the texts and
  colours of the settings, since when and the last arrival and departure; a click opens the comings and goings.

A router additionally shows its **WAN interfaces** as mwan3 tracks them: name, failover status (`online`,
`standby`, `notracking`), whether the interface is enabled, and for how long it has been up. Note that the
address column of the WebUI has no counterpart here — over SNMP mwan3 reports the hosts it pings to judge a
link, not the address the interface holds. The addresses themselves are in `<device>.addresses`, named after
the network device (`wan`, `qmimux0`) rather than the mwan3 interface (`wan`, `mob1s1a1`).

Where a write community is configured, a port can be switched from the panel. A port whose PoE output is on
carries a yellow bolt, faint while nothing draws power, and its tooltip names the power drawn; that needs the
web login (see *Switching PoE*), because SNMP reports no PoE at all. The detail then lists the PoE ports with
their description and power, each with a switch — in the *Teltonika ports* widget only where switching is
allowed in its settings, like the ports themselves.
The tile and the detail show the LAN address next to the WAN address, and a WAN interface its own address
where the network device carries the same name (`wan`).

The widgets discover devices from the object tree rather than the adapter configuration, because MQTT routers
announce themselves and SNMP devices appear on their first poll.

### Widgets for vis-2
The device views and the presence are available as a widget set for **vis-2** (set *Teltonika*):

- **Teltonika devices** — all devices of an instance, shown as a summary (devices online, port strips), as one
  tile per device, or with the full detail of every device right inside the widget. Clicking the summary or a
  tile opens the detail dialog.
- **Teltonika ports** — the front panel of one device, picked from a list of the instance's devices, or its full
  detail inside the widget.
- **Person** — one person, chosen by its name. Icon, picture and text for present and for absent are free to
  choose, as well as the colours. It shows since when the person is at home or away, when it came and left the last
  time, the sums of today and - if the widget is high enough - the last comings and goings. They come from a history
  instance (history, sql, influxdb) if one logs `present`, otherwise from the state `history` of the adapter. A
  button in the header of the history downloads the comings and goings of the set days as a CSV file which Excel
  opens directly (UTF-8, `;` as separator, `,` in English and Chinese); the option *Show Excel export* hides it.
- **Presence** — the persons, optionally of one group, only the present ones or the present ones first, with since
  when they are at home or away, and the number of guests.

Switching ports and PoE from the widgets is off by default and has to be enabled in the widget's settings.

### Web components
The four vis-2 widgets also exist as web components (`@iobroker/web-components`), listed in
`common.webComponents`, for hosts like Aura, vis-2, admin and ioBroker.devices: `<iob-teltonika-devices>`,
`<iob-teltonika-ports>`, `<iob-teltonika-person>` and `<iob-teltonika-presence>`. Each one is a single module in
`admin/webcomponents/` next to its manifest; React comes from the host. They take the colors of the host's theme,
fit their content to the box they are given, and write nothing while the host is in edit mode. The person is chosen
as the channel `teltonika.<n>.presence.persons.<name>`, and a click on it shows the comings and goings in a dialog
of the host. The person component has the same Excel export as the vis-2 widget, in its history and in the
dialog. The sources are in `src-webcomponents/` (`npm run build:wc`).

### Messages for scripts and AI agents
`sendTo('teltonika.0', 'help', {})` answers `{ help, commands }`: a description of all messages (`presence`,
`teltonika:getDevices`, `teltonika:getWifiClients`, `network`, `scan`) and of the states to switch (ports and PoE), written
for AI agents (e.g. ioBroker.pi-agent) and script authors; `commands` lists every message with `write: true` if it
changes something.

### Traps
The adapter can listen for SNMP traps. Enable it under the *SNMP* tab and point the device at this host under
*Services → SNMP → Trap Settings*. Note that port 162 is privileged on Linux, so a higher port may be needed.

Each notification appears as `<device>.traps.<name>` holding the time it last arrived, and `<device>.traps.last`
names the most recent one. Most Teltonika notifications declare no payload — of the seven a RUTC defines, only
`signalChangeNotification` carries anything — so a trap is recorded and then triggers an immediate poll of that
device, which is where the actual values come from. A TSW202 defines no traps at all.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
## Changelog
### 1.4.0 (2026-12-10)
* (@GermanBluefox) User and password of the MQTT server and the web login of every SNMP device can be taken from the central credential storage of ioBroker (Settings → Credentials). Requires admin 7.9.0 or newer
* (@GermanBluefox) A router with a wrong MQTT login is reported once as a warning; its retries every few seconds are logged at debug level only, so they no longer flood the log
* (@GermanBluefox) The channel of a person (`presence.persons.<name>`) shows the person as online or offline in the object tree of admin (`common.statusStates.onlineId`)
* (@GermanBluefox) Widget "Person" (vis-2) and the web component `<iob-teltonika-person>`: the comings and goings can be exported as a CSV file for Excel, like in ioBroker.tr-064
* (@GermanBluefox) Added the message "help": a description of all messages and switchable states for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the tab "Network" to the instance settings: the router, the switches and every device at its switch port or in its Wi-Fi, as a graph or a table (ARP, BRIDGE-MIB and Wi-Fi stations over SNMP), like the mesh topology of ioBroker.tr-064; also as the message "network"
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 1.3.0 (2026-11-08)
* (@GermanBluefox) Added the web components `<iob-teltonika-devices>`, `<iob-teltonika-ports>`, `<iob-teltonika-person>` and `<iob-teltonika-presence>` (`@iobroker/web-components`) for Aura, vis-2, admin and other hosts

### 1.2.0 (2026-11-02)
* (@GermanBluefox) Added the LAN address of every SNMP device as `<device>.lan`, and all its IPv4 addresses per interface under `<device>.addresses`, read from the IP-MIB
* (@GermanBluefox) Added switching PoE per port (`<device>.ports.<name>.poe`) over the Web API of the device, with whether a device draws power (`poeActive`) and how much (`poePower`), for devices with a web password configured (the user defaults to `admin`)
* (@GermanBluefox) Port channels are named after the description set on the device (`ifAlias`), unless renamed in ioBroker
* (@GermanBluefox) The widgets show the LAN address, the address of a WAN interface, the port descriptions and a bolt on ports with PoE on; the device detail lists the PoE ports with a switch each

### 1.1.2 (2026-10-14)
* (@GermanBluefox) The occupied ports - MQTT (TCP) and, if enabled, the SNMP trap receiver (UDP) - are reported to js-controller 8 (`registerUsedResource`)

### 1.1.1 (2026-10-14)
* (@GermanBluefox) Added presence detection like fb-checkpresence: a person with the MAC addresses of its devices and an optional group becomes `presence.persons.<name>` with present, last arrival and departure, since when, the sums of the day and the last comings and goings; groups, guests (by SSID) and unknown stations are summarised
* (@GermanBluefox) Added the widgets "Person" (one person, chosen by name, with free icons, pictures, texts and colours, last arrival and departure and the comings and goings) and "Presence" (list of the persons) for vis-2, and "Teltonika person" for ioBroker.devices
* (@GermanBluefox) Added the optional Wi-Fi client list, with the MAC address and SSID of every associated station as JSON
* (@GermanBluefox) Added a button that fills the presence table from the devices currently connected to the routers, named after the host name the router knows or the manufacturer of the MAC address
* (@GermanBluefox) Fixed the log being flooded with `received pubrel ... for unknown messageId`: a QoS 2 release is now always answered, which is what stops the router from repeating it
* (@GermanBluefox) Removed the `retransmitInterval` and `retransmitCount` settings, which were read and never used, and gave an unreleased QoS 2 message an expiry instead of keeping it for the life of the connection
* (@GermanBluefox) Fixed the build: the type declarations of net-snmp were missing, so 1.1.0 was never published

## License

The MIT License (MIT)

Copyright (c) 2025-2026, bluefox <dogafox@gmail.com>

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
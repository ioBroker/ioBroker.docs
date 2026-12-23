[![Logo](https://github.com/AlanSRU/ioBroker.opnsense/blob/main/admin/opnsense.png)](https://opnsense.org)

# ioBroker.opnsense

[![NPM version](https://img.shields.io/npm/v/iobroker.opnsense.svg)](https://www.npmjs.com/package/iobroker.opnsense)
[![Downloads](https://img.shields.io/npm/dm/iobroker.opnsense.svg)](https://www.npmjs.com/package/iobroker.opnsense)
![Number of Installations](https://iobroker.live/badges/opnsense-installed.svg)

**Tests:** ![Test and Release](https://github.com/AlanSRU/ioBroker.opnsense/workflows/Test%20and%20Release/badge.svg)

## OPNsense adapter for ioBroker

Monitors and controls an [OPNsense®](https://opnsense.org/) firewall through the API built into OPNsense. No plugin is
needed on the firewall. One adapter instance talks to one firewall; add an instance per firewall, including each node of an
HA pair.

What it gives you:

- **System**: version, update available (with a daily update check), CPU usage, load, memory, swap, disk and mbuf usage,
  temperature, uptime
- **Interfaces**: link state, addresses, MAC, media, line rate, byte/packet/error counters and live receive/send rates in bit/s
- **Gateways**: online state, latency, standard deviation, packet loss
- **Services**: running state of every service, optionally with start, stop and restart buttons
- **Network and presence**: DHCP leases (Dnsmasq and Kea) and the ARP table merged into a host list, DHCP pool usage;
  presence devices with a debounced `present` flag, last-seen time and a Wake-on-LAN button
- **VPN**: OpenVPN servers (connected clients) and clients, WireGuard tunnels and peers, IPsec tunnels
- **CARP**: enable and maintenance-mode switches, master/backup state per CARP virtual IP
- **Firewall**: rules, optionally with an on/off switch (applied immediately), aliases
- **Control**: optional reboot and shutdown buttons
- **Scripts**: `sendTo` commands for Wake-on-LAN, services, rules, aliases and the host list

OPNsense is a registered trademark of Deciso B.V. This adapter is a community project and is not affiliated with or endorsed
by Deciso B.V. or the OPNsense project. The logo is the official OPNsense logo, used unmodified under the
[OPNsense trademark policy](https://opnsense.org/legal-guidelines/).

## Requirements

- OPNsense 26.7 or newer (developed and tested against 26.7.10)
- For Wake-on-LAN: the **os-wol** plugin (System > Firmware > Plugins)
- Node.js 22 or newer, js-controller 6.0.11 or newer, admin 7.8.23 or newer

## Setting up the firewall

1. Create a dedicated user for ioBroker under **System > Access > Users**. It does not need a login shell or a password you
   know (tick "Generate a scrambled password").
2. Give it the privileges for the features you use (**Effective privileges** on the user, or a group). Read-only use:

   | Feature | Privilege |
   |---|---|
   | Connection check, system status (always needed) | Lobby: Dashboard |
   | Version and update information | System: Firmware |
   | CPU usage | Diagnostics: System Activity |
   | Interfaces | Status: Interfaces, Reporting: Traffic |
   | Gateways | System: Gateways |
   | Services (also start/stop/restart) | Status: Services |
   | DHCP leases and pools | Services: Dnsmasq DNS/DHCP: Settings and/or Services: DHCP: Kea(v4) |
   | ARP table, presence | Diagnostics: ARP Table |
   | Presence probing | Diagnostics: Ping |
   | CARP (also the switches) | Interfaces: Virtual IPs: Status |
   | WireGuard / OpenVPN / IPsec | VPN: WireGuard: Status / Status: OpenVPN / Status: IPsec |
   | Firewall rules (also the switch) | Firewall: Rules [new] |
   | Aliases | Firewall: Aliases |
   | Adding/removing alias entries | Diagnostics: PF Table IP addresses |
   | Wake-on-LAN | Services: Wake on LAN |
   | Reboot and shutdown | Diagnostics: Reboot System, Diagnostics: Halt system |

   Missing privileges do not break the adapter: it logs once which endpoint was refused and keeps the rest running.
   Several of these privileges also allow changes on the firewall (OPNsense does not separate read and write for most
   pages), so give the user only what you use.
3. Edit the user, and under **API keys** click **+**. The browser downloads a file with the key and the secret; the secret is
   shown only this once.

## Setting up the adapter

### Connection

| Setting | Meaning |
|---|---|
| Firewall address | IP address or host name of the OPNsense web interface |
| Protocol / Port | Usually HTTPS on 443. Plain HTTP sends the API credentials unencrypted; avoid it. |
| Certificate check | **Trust only this certificate fingerprint** (default) works with OPNsense's self-signed certificate and still detects a different server. **Verify with trusted CAs** needs a certificate from a public or locally trusted CA whose name matches the address. **Do not verify** is insecure and only meant for testing. |
| Certificate fingerprint | SHA-256 fingerprint of the firewall's certificate. **Read certificate fingerprint** fills it in; compare it with **System > Trust > Certificates** on the firewall before saving. When the firewall's certificate is renewed, read it again. |
| API key / API secret | From the file the firewall downloaded when you created the key |
| Request timeout | Time limit for a single API call (2–60 s) |

**Test connection** checks the values in the form before you save them.

### Data

The adapter polls in four groups, each with its own interval:

| Group | Default | Range |
|---|---|---|
| Interfaces and gateways | 10 s | 5–3600 s |
| System, services, VPN, CARP | 30 s | 10–3600 s |
| DHCP leases, ARP, presence | 60 s | 15–3600 s |
| Versions, rules, aliases | 300 s | 60–86400 s |

All API calls run one after another, and each group waits for its previous run to finish, so a slow firewall is never flooded.
Commands (switches, buttons, script commands) go ahead of waiting status queries; more than 20 waiting commands are refused.
Each feature can be switched off; its objects are then deleted when the adapter starts, except where a state has history or
other custom settings (the log says which). Switching off **Read DHCP leases and ARP table** also deletes the presence devices, with
the names you gave them. Firewall rules and aliases are off by default; with **Only rules whose description contains**
you can limit the rules to the ones you tagged, for example with `[iob]` in their description.

**Check for firmware updates once a day** (on by default) asks the firewall to contact its package mirror, unless the firewall
or someone else already checked within the last day. Without a check, OPNsense does not know whether an update exists, and
`system.updateAvailable` stays empty. The check needs the "System: Firmware" privilege.

### Network and presence

- **Read DHCP leases and ARP table** fills the `network` folder with counts and a JSON host list. Dnsmasq and Kea
  are supported. For every DHCP range it also reports the pool size, the active leases in
  it and the utilization in percent (`network.dhcp.<interface>`).
- **Presence devices**: one row per device you want to track, with a name, the MAC address and optionally the OPNsense
  interface (`lan`, `opt1`, …) for Wake-on-LAN. Unticking **Active** pauses a device but keeps its objects (and their history
  settings); deleting the row removes them.
- **Create a device for every host seen** adds a device for every MAC the firewall knows. Names you give these devices in the
  objects view are kept.
- **Keep present after last sighting** avoids false "away" events when a phone sleeps for a moment.
- **Probe presence devices before reporting them away** (on by default): when a device on the presence list is no longer
  seen, the firewall pings its last address for a few seconds, at most three devices per network poll, taking turns when
  more are waiting. A device that is still
  there answers (at least the firewall's ARP request, even if it ignores pings) and stays present. Needs the "Diagnostics:
  Ping" privilege and a grace period longer than the network poll interval. The ping jobs are named "ioBroker presence probe (opnsense.0)"
  and removed again right away.

A device counts as seen when it has a live entry in the firewall's ARP table. FreeBSD keeps ARP entries for up to 20 minutes,
so a device that leaves can take that long to be reported absent. A device that comes back is seen as soon as it sends traffic
through the firewall.

Objects of things that disappear from the firewall (a removed gateway, peer, DHCP range or presence row) are deleted, except
when history or another custom setting is configured on one of them: those stay, and the log says so once per start.

### Control

- **Allow starting, stopping and restarting services** creates the service buttons (off by default). Services OPNsense marks
  as essential (for example the web GUI or the packet filter) only get a restart button.
- **Allow switching firewall rules on and off** makes `firewall.rules.<uuid>.enabled` a writable switch and allows the
  `setRuleEnabled` script command (off by default). Without it the rules are shown read-only.
- **Allow adding and removing alias entries** allows the `aliasAddEntry` and `aliasRemoveEntry` script commands (off by
  default). The alias objects are read-only either way.
- **Allow reboot and shutdown of the firewall** creates `control.reboot` and `control.halt` (off by default). Anyone who may
  write states in ioBroker can then take your network down.

## Security

- **Certificate pinning.** In the default mode the adapter completes the TLS handshake without CA validation (OPNsense's
  certificate is self-signed), then compares the certificate's SHA-256 fingerprint with the one you saved. Only if they match
  exactly is the socket handed to the HTTP layer, so the API credentials are never sent to a server that fails the check.
  "Read certificate fingerprint" opens a connection that only reads the certificate and sends nothing.
- **Credentials** (API key and secret) are stored encrypted and are hidden from other adapters. They are never logged.
- **Least privilege.** Give the API user only the privileges for the features you use (see the table above).

## Objects

| Object | Content |
|---|---|
| `info.connection` | Firewall reachable and API answering. Turns false after two failed calls in a row. |
| `system.*` | `version`, `versionName`, `updateAvailable`, `latestVersion`, `updateStatus`, `updateNeedsReboot`, `lastUpdateCheck`, `hostname`, `osVersion`, `cpuModel`, `cpuUsage`, `load1/5/15`, `memoryUsage`, `memoryTotal`, `swapUsage`, `diskUsage`, `mbufInUse`, `temperature` (only if the box has a sensor), `uptime` (s), `uptimeText` |
| `interfaces.<id>.*` | `up`, `status`, `enabled`, `description`, `device`, `ipv4`, `subnetv4`, `ipv6`, `subnetv6`, `mac`, `mtu`, `media`, `lineRate`, `gateway`, `rxBytes`, `txBytes`, `rxRate`, `txRate` (bit/s), packets, errors, `collisions` |
| `gateways.<name>.*` | `online` (and its inverse `unreachable`), `status`, `statusText`, `latency` (ms), `latencyStdDev`, `packetLoss` (%), `address`, `monitorIp` |
| `services.<id>.*` | `running`, `description`, buttons `start`, `stop`, `restart`. Services with several instances get the instance in their id, for example `dpinger_WAN_DHCP`. |
| `network.*` | `leaseCount`, `arpCount`, `onlineCount`, `hosts` (JSON) |
| `network.dhcp.<interface>.*` | `size`, `used`, `free`, `utilization` (%) of the DHCP pools |
| `devices.<mac>.*` | `present` (and its inverse `unreachable`), `lastSeen`, `ip`, `hostname`, `mac`, `interface`, `leaseEnds`, button `wake` |
| `vpn.openvpn.servers.server<id>.*` | `description`, `running`, `clientCount`, `clients` (JSON) |
| `vpn.openvpn.clients.client<id>.*` | `connected` (and its inverse `unreachable`), `state`, `connectedSince`, `virtualAddress`, `remoteHost`, byte counters |
| `vpn.wireguard.<tunnel>.*` | `up`, `device`, `listenPort`, `peerCount`, `connectedPeers`, and `peers.<key>.connected` / `unreachable` / `latestHandshake` / `endpoint` / `allowedIps` / byte counters |
| `vpn.ipsec.<name>.*` | `connected` (and its inverse `unreachable`), `description`, `localAddress`, `remoteAddress`, `version`, `installedFor` (s), byte counters |
| `carp.*` | switches `enabled` and `maintenanceMode`, `demotion`; `vips.<if>_vhid<n>.master` / `status` / `address` (only on firewalls with CARP) |
| `firewall.rules.<uuid>.*` | `enabled` (a switch when switching is allowed), `description`, `interface`, `action`, `direction`, `uuid`. Only rules you created (Firewall > Rules); automatic and legacy rules are left out. |
| `firewall.aliases.<name>.*` | `entries` (JSON), `entryCount`, `resolvedCount`, `type`, `enabled`, `description`. Only aliases you created. |
| `control.reboot`, `control.halt` | Only when allowed in the settings |

Values the firewall does not report are left out rather than filled with placeholders.

## Script commands

All commands answer with `{ result }` or `{ error }`.

```js
// Wake a host (the interface is optional when the MAC is in a lease, the ARP table or the presence list)
sendTo('opnsense.0', 'wakeOnLan', { mac: 'aa:bb:cc:dd:ee:ff', interface: 'lan' }, res => log(JSON.stringify(res)));

// Restart a service; `service` is the key under services.* or the OPNsense service id
sendTo('opnsense.0', 'serviceAction', { service: 'unbound', action: 'restart' }, res => log(JSON.stringify(res)));

// Switch a firewall rule by its UUID (Firewall > Rules) and apply
sendTo('opnsense.0', 'setRuleEnabled', { uuid: '39a2eb3c-ce3f-4d0c-9280-e827e8b940d3', enabled: true }, res => log(JSON.stringify(res)));

// Add an address to, or remove it from, a host or network alias (takes effect at once)
sendTo('opnsense.0', 'aliasAddEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));
sendTo('opnsense.0', 'aliasRemoveEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));

// Current host list (MAC, IP, host name, interface, online)
sendTo('opnsense.0', 'getHosts', {}, res => log(JSON.stringify(res.result)));
```

`setRuleEnabled` needs **Firewall rules** and **Allow switching firewall rules on and off** turned on in the instance
settings, the alias commands need **Firewall aliases** and **Allow adding and removing alias entries**, and
`serviceAction` needs service control; otherwise they answer with an error.
`setRuleEnabled` only acts on rules the adapter lists under `firewall.rules`, so rules excluded by "Only rules whose
description contains" cannot be switched.

## Known limitations

- **Switching a rule applies all pending rule changes.** The adapter calls OPNsense's filter apply, which also applies
  rule edits saved in the web interface but not yet applied. Apply or revert those there first. Alias entry changes
  are not affected.
- **At most 9999 entries per list.** OPNsense answers firewall rule, ARP, DHCP lease and service queries with at most
  9999 rows when no page size is given, so beyond that the adapter sees only the first 9999. The alias commands are not
  affected: they read the whole alias table.
- **ISC DHCP leases are not read.** On OPNsense 26.x ISC DHCP is a plugin whose lease API the adapter does not use yet;
  Dnsmasq and Kea are supported. The ARP table still shows ISC clients.
- **Wake-on-LAN needs the os-wol plugin**, and the interface must have a static IPv4 address (OPNsense computes the broadcast
  address from it).
- **Alias changes from scripts** go into the live firewall table and the alias content. They are meant for host and network
  aliases; URL tables and GeoIP aliases are refreshed by the firewall itself.
- **Presence relies on what the firewall sees.** Leaving is reported once the firewall's ARP entry has expired (up to
  20 minutes) plus the grace period.
- **One firewall per instance.** For an HA pair, add one instance per node; each reports its own CARP state.
- Endpoints a firewall does not offer (plugin not installed, missing privilege) are skipped and logged once, and tried again
  every 30 minutes.

## Troubleshooting

| Log message | Cause |
|---|---|
| `Authentication failed` | Wrong key or secret, or the user was disabled. |
| `The API user lacks the privilege "Lobby: Dashboard"` | The adapter needs this privilege to check the connection. |
| `Certificate fingerprint mismatch` | The firewall's certificate changed (renewed or replaced) or another device answers at that address. Read and check the fingerprint again. |
| `TLS check failed` | "Verify with trusted CAs" is selected but the certificate is self-signed or issued for another name. |
| `The API user may not read …` | The API user lacks the privilege for that endpoint. The rest keeps working. |
| `… is not available on this firewall` | A feature needs a plugin that is not installed, for example os-wol. |

Repeated identical errors are logged once; the adapter keeps retrying with growing pauses (up to 5 minutes) and logs when
the connection is back.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.2 (2026-12-17)

- (Alan Paris) A failed lease or ARP query no longer drops or renames hosts in `network.hosts`, in the `getHosts` answer or in the Wake-on-LAN lookup: they keep what the last complete poll knew.

### 0.3.1 (2026-12-16)

- (Alan Paris) With certificate fingerprint checking, a connection or TLS handshake that gets no answer now ends after
  the request timeout. Before, it could hold up all polling and commands.
- (Alan Paris) A failed first request (for example a wrong API key or certificate fingerprint) no longer logs
  "Connected to OPNsense" and briefly sets `info.connection`.
- (Alan Paris) A failed network query no longer writes wrong values: without the ARP table the online count and host
  list keep their last values, and after a failed lease query the lease count and DHCP pools do, instead of dropping
  to 0 or being removed.
- (Alan Paris) Rule switching (state and `setRuleEnabled`) acts only on rules the adapter lists. Rules kept for their
  history settings, or excluded by the description filter, are refused.
- (Alan Paris) Names you give to folders and states in the admin are kept on restart.
- (Alan Paris) Two entries with similar names can no longer end up with the same object id.
- (Alan Paris) Roles: `running` states use `indicator`, the WireGuard listen port uses `value`.
- (Alan Paris) README: switching a rule applies all pending rule changes.

### 0.3.0 (2026-12-12)

- (Alan Paris) **Breaking:** the script commands `aliasAddEntry` / `aliasRemoveEntry` need the new setting "Allow adding
  and removing alias entries" (off by default)
- (Alan Paris) The alias commands read the whole alias table, so removing an entry also works on tables with more than
  9999 entries
- (Alan Paris) README: lists of more than 9999 entries are a known limitation

### 0.2.0 (2026-12-12)

- (Alan Paris) **Breaking:** switching firewall rules, by state or by script, needs the new setting "Allow switching
  firewall rules on and off" (off by default); without it the rules are read-only. The script commands
  `setRuleEnabled` and `aliasAddEntry` / `aliasRemoveEntry` also need "Firewall rules" or "Firewall aliases" turned on
- (Alan Paris) Service control is off by default for new instances
- (Alan Paris) "Test connection" and "Read certificate fingerprint" answer only the admin, and the test never sends the
  saved API key and secret to another host
- (Alan Paris) Rule and CARP switches accept only true or false; commands run one at a time
- (Alan Paris) Presence: a failed ARP query no longer reports devices away, a ping answer from an address now used by
  another device is ignored, and auto-tracked hosts that disappear turn absent
- (Alan Paris) Presence probes take turns when more devices wait than one poll can probe
- (Alan Paris) A failed startup is logged and retried after a minute instead of leaving the adapter half started
- (Alan Paris) Replies over 32 MiB are refused; ping jobs are labelled per instance
- (Alan Paris) Commands go ahead of waiting status queries, and at most 20 may wait
- (Alan Paris) A rule change is read back after applying; a rule that did not change is reported and its switch reset
- (Alan Paris) CodeQL code scanning
- (Alan Paris) New `unreachable` states (role `indicator.maintenance.unreach`) next to `present`, `online` and
  `connected`, as the type detector expects

### 0.1.0 (2026-12-03)

- (Alan Paris) Initial release: system and update status, interfaces, gateways, services, DHCP/ARP host list and presence,
  OpenVPN, WireGuard, IPsec, CARP, firewall rules and aliases, Wake-on-LAN, optional reboot/shutdown

## License

MIT License

Copyright (c) 2026 Alan Paris <alan.paris@scottish.rugby>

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
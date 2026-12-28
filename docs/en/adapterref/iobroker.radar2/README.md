---
chapters: {"pages":{"en/adapterref/iobroker.radar2/README.md":{"title":{"en":"radar2 network and bluetooth availability"},"content":"en/adapterref/iobroker.radar2/README.md"},"en/adapterref/iobroker.radar2/docs/test-matrix.md":{"title":{"en":"Validation of the TypeScript migration and network/Bluetooth changes"},"content":"en/adapterref/iobroker.radar2/docs/test-matrix.md"}}}
---
![Logo](admin/radar2.png)

# radar2 network and bluetooth availability

[![GitHub license](https://badgen.net/github/license/iobroker-community-adapters/ioBroker.radar2)](https://github.com/iobroker-community-adapters/ioBroker.radar2/blob/master/LICENSE)
[![Downloads](https://badgen.net/npm/dm/iobroker.radar2)](https://www.npmjs.com/package/iobroker.radar2)
[![GitHub commits](https://badgen.net/github/commits/iobroker-community-adapters/ioBroker.radar2)](https://github.com/iobroker-community-adapters/ioBroker.radar2/commits/master/)
[![GitHub last commit](https://badgen.net/github/last-commit/iobroker-community-adapters/ioBroker.radar2)](https://github.com/iobroker-community-adapters/ioBroker.radar2/commits/master/)
[![GitHub open issues](https://badgen.net/github/open-issues/iobroker-community-adapters/ioBroker.radar2)](https://github.com/iobroker-community-adapters/ioBroker.radar2/issues)

**Version:**

[![NPM version](https://badgen.net/npm/v/iobroker.radar2)](https://www.npmjs.com/package/iobroker.radar2)
![Current version in stable repository](https://iobroker.live/badges/radar2-stable.svg)
![Number of Installations](https://iobroker.live/badges/radar2-installed.svg)

**Tests:**

[![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.radar2/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/iobroker-community-adapters/ioBroker.radar2/actions/workflows/test-and-release.yml)

<!--
## Sentry
**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.**
For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.
-->

## ioBroker radar2 visibility testing for network and bluetooth devices, HP printers, UWZ-warnings and ECB-currencies

This adapter tries to find the devices specified on the network or with bluetooth. It also shows the current external IP of the network, can read ink status of HP printers and also Weather warnings from UWZ for several european countries. It also can read daily currency exchange rates from ECB.

It works by:

* Using arp-scan and ping to lookup devices on the network with IPv4 und IPv6!
* Listening to dhcp messages which announces new devices coming to the network.
* It works on multiple interfaces which mean iof your system has Wlan and lan on different networks it can see both lans.
* Normal Bluetooth and Bluetooth LE is supported
* HP-printer ink-status
* European central bank currency exchange for Euero
* UWZ Weather warnings for the area where ioBroker is set to
* Uses arp-scan and ping on network as only expernal programs, everything else is internal to nodejs.
* The adapter works also without root rights but some configuration actions are required before installation
* Each item can now configured with individual time before it goes away or it can be disabled as well.

For existing installations, Radar2 retains ink-level monitoring for compatible HP printers. For dedicated printer monitoring across IPP-compatible brands and models, we recommend the [ioBroker.ipp adapter](https://github.com/Voodoo2man/ioBroker.ipp), which supports printer status, supplies and page counters where the printer exposes these attributes.

If you put a `-` at the end of a name the device will not be counted in the _notHere or _isHere.

If IP-address starts with 'http' radar2 will interpret it as an URL/web address and tries to read a page from the server, this can be used to test availability of web servers (like for example http://iobroker.net). In case of https it can happen that the server is not accessible if he does not have updated security keys!

To use UWZ you need to have your location configured in ioBroker.Admin!
If the value of max messages is >0 the each warning will be written in a separate state, otherwisde they will be combined.
You can also set if you want to use long warning text but all info is available in short one as well.

European Central Bank currencies can be seen here: `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` 

### Find devices in the settings

In the running Radar2 instance, open **Devices** and use **Search network devices** or **Search Bluetooth devices**. Each search opens a separate dialog with its own result table, showing the observed name and IP/MAC addresses or Bluetooth address, plus the discovery source. Mark one or more rows (or select all filtered, unconfigured results) and click **Add selected** to close the dialog and append editable rows. Closing without adding does not change settings. Already configured addresses are marked and cannot be selected again. Review the rows and save normally to start monitoring. Existing rows and unsaved edits are preserved; addresses already in the list are not added twice. Manual entry remains possible for devices or services that cannot be discovered. A device row must contain at least a name or an address; fill in or delete empty rows before saving, including rows containing only whitespace. Existing entries are never removed automatically.

The adapter's discovery cache is process-local and expires after five minutes. Normal Save does not persist discovery results. In the normal discovery dialog, the temporary results live only in its component state and are not included in Admin settings exports. Enabling or saving unknown-device states is not required. Refresh uses the existing permitted ARP configuration (IPv4 LAN discovery; unavailable if valid ARP arguments or the executable are missing; an explicit search can use configured ARP arguments even when the legacy knownIPs list disables periodic ARP), bounded local BLE scans, or existing BLE Gateway advertisements. Automatic scans remain serialized; if a scan is already running, refresh later for the latest results. Discovery works with an empty list: the instance stays idle until you explicitly search; a configured BLE Gateway is used through a temporary subscription instead of opening the local HCI controller. A disabled instance must first be started. Network discovery does not sweep arbitrary IPv6 subnets; IPv6 addresses are offered when observed through existing network mechanisms. Classic Bluetooth l2ping checks known addresses only, not nearby-device inquiry. Bluetooth devices using changing private addresses might not be suitable for permanent presence monitoring. Devices that are offline, not advertising, outside the local network or radio range, or inaccessible to the permitted scanner may not appear.

Network discovery uses the host's configured DNS servers to enrich already observed local IP addresses with available reverse-DNS (PTR) hostnames. Meaningful names reported by the devices themselves are retained. The hostname can differ from a custom display label in the router's interface; Radar2 does not log in to the router or read its private device registry. Missing or unavailable reverse DNS falls back to the observed name or address, and does not change presence monitoring or existing configured device names.

### Bluetooth usage

Radar2 supports Bluetooth Low Energy (BLE) and classic Bluetooth presence detection:

- Direct BLE: Noble (optional native Node.js dependency) or the legacy Linux `hcitool lescan` command.
- Classic Bluetooth: the Linux `l2ping` command.

Prefix a BLE-only MAC address with `!` in the device configuration to exclude it from classic Bluetooth scanning. Direct Noble support depends on the platform and compatible controller/driver; hcitool and l2ping require the legacy Linux tools. Configure only the scan method(s) needed for your installation.

Alternatively BT-LE devices can be received through the [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) adapter: it owns the Bluetooth stick and shares it with other adapters, so Radar2 does not need a stick of its own. In **Network & Bluetooth**, choose **Automatic** to use an enabled BLE Gateway on the same ioBroker host. When multiple eligible local instances exist, a previously saved eligible automatic preference is used, otherwise the first instance is chosen; remote and disabled instances are not considered for automatic routing. Select a specific enabled BLE Gateway in the same dropdown for manual routing. The selected gateway is resolved on Radar2 startup; restart Radar2 after enabling, disabling or moving a gateway instance. If the selected gateway is starting or temporarily offline, Radar2 waits for it instead of competing for the local BLE controller. If ownership cannot be checked, BLE scanning remains suspended; classic Bluetooth checks can still run. With no enabled local gateway, automatic mode uses the existing hcitool scanner when an HCI controller is listed, otherwise the existing Noble path.

Existing configured sources preserve the previous behavior exactly (including an explicitly selected remote, disabled or unavailable gateway, hcitool/Noble selection and adapter ID). The legacy hcitool/Noble selection is visible in Admin Expert mode. The single Bluetooth source dropdown lists enabled BLE Gateway instances and the running instance’s Linux HCI controllers without scanning or changing permissions. Automatic prefers an eligible local gateway; Previous local Bluetooth selection uses the historical `-1` ID without a gateway. Refresh after connecting a controller. If a previously configured source or inventory is unavailable, the saved source is retained until explicitly changed. The controller adds missing native defaults during upgrades, so the existing-settings mode is deliberately the default for new and upgraded installations; select Automatic explicitly to opt in. The dropdown shows the previous source without changing it: explicitly choosing a source updates the corresponding native configuration, while unrelated settings and the saved automatic gateway preference remain intact. Normal BT devices are still found with l2ping. The exclusion list for Bluetooth addresses is shown only when saving unknown Bluetooth devices is enabled; it does not change monitoring of configured devices.

For multiple local Bluetooth controllers, select the desired hci controller. Previous local Bluetooth selection uses the first available controller.
In de same adapter you can use only one device, if you want to scan multiple devices you need to use differennt adapter(s or instances).

## Installation

Radar2 uses the operating system's ping utility for IP presence detection (IPv4 and IPv6); no native Node.js raw-socket module is required. On Debian, Ubuntu and Raspberry Pi OS, ioBroker can install `iputils-ping` as a system dependency. If automatic installation is unavailable, install it with your distribution's package manager (on RPM-based systems the package is generally called `iputils`). Windows and macOS include their own ping utilities. Missing or unusable ping utilities are reported in the log and System Health when IP detection is configured.

For the official [ioBroker Docker image](https://github.com/buanet/ioBroker.docker), add `iputils-ping` to the space-separated `PACKAGES` environment variable in the container configuration and recreate the container if needed. Keep any existing list of packages and the persistent ioBroker volume. Ping must be executable by the ioBroker service user. MAC discovery with arp-scan additionally requires appropriate network access to the local LAN; container networking can limit this independently of ping.

Install only the optional Linux utilities needed for your configured detection methods. For example, on Debian/Ubuntu/Raspberry Pi OS:

```bash
# Optional IPv4 MAC discovery and file-capability management
sudo apt-get install arp-scan libcap2-bin
# Optional classic Bluetooth or legacy hcitool scanning
sudo apt-get install bluez
```

System ping does not require adding file capabilities to Node.js or to the ARP neighbor-table utility. For direct Noble BLE scanning, the required privileges and native driver setup depend on the platform and selected Noble transport; consult the [Noble documentation](https://github.com/stoprocent/noble) and the host security policy. Do not blanket-grant Linux network-administration capabilities to Node.js. Alternatively, use the BLE gateway to share a controller. The adapter does not automatically grant privileges at startup.

The instance settings use the native Admin interface, with four tabs for configured devices, network and Bluetooth, intervals and services, and diagnostics and permissions. Existing device lists and address formats remain compatible. In Diagnostics & permissions, use **Check permission** to display the last detected permission status and **Repair … permission** only if a repair is required. The instance must be running; repair still requires explicit confirmation.

For classic Bluetooth, Radar2 detects a missing socket permission from `l2ping` and reports it in the log and System Health (on Admin versions supporting adapter health). If this happens, open the Radar2 instance settings and click **Repair Bluetooth permission**. Confirm the change. The repair grants only `CAP_NET_RAW` to the root-owned system `l2ping` executable, on the host running that instance. It requires the authenticated built-in Admin user, js-controller 7.2.5 or newer with authenticated Admin messaging, Linux, and an existing non-interactive sudo permission. No rights are changed during startup. The next successful Bluetooth scan verifies whether the issue is resolved. Existing file capabilities are not overwritten. If the repair is unavailable (for example on a hardened or containerized installation), ask your host administrator to check the security policy. On a suitable Linux host, the administrator can manually grant the minimum capability only after verifying the root-owned, non-writable system executable and its parent directories and confirming that the file has no existing capabilities. For example, use the actual trusted absolute system path on that host:

```bash
getcap /usr/bin/l2ping
# Only if the verified executable is here and getcap produces no output:
sudo setcap cap_net_raw=ep /usr/bin/l2ping
```

When using the legacy BLE scanner (hcitool), a local privilege error is also reported in System Health as `hcitoolPermission`. In **Diagnostics & permissions**, under System permissions, select **Repair hcitool permission** and confirm. The same authenticated-admin, trusted-system-binary, existing-capabilities and non-interactive-sudo safeguards apply. The repair grants only `CAP_NET_ADMIN` and `CAP_NET_RAW` to hcitool, not to Node.js or hciconfig; no rights are changed during startup. The next positively started BLE scan verifies recovery. I/O errors or unavailable Bluetooth controllers are not treated as missing privileges. Noble and BLE gateway do not require this repair. Radar2 ends its native scans with SIGINT before stopping or restarting and no longer powers the Bluetooth controller down and up for each legacy BLE scan. Do not run independent raw-HCI scanners concurrently on the same controller. An I/O error after an interrupted scan is not a permission problem: first check for competing or stale scans. See [hcitool troubleshooting](/#/docs/adapterref/iobroker.radar2/docs/test-matrix.md#hcitool-troubleshooting-and-safe-recovery) for the verified recovery procedure.

Classic Bluetooth detection may require this again after a BlueZ package update; BLE gateway and IP-only detection do not require it. If you update node or other system tools the relevant permissions above may need to be restored.

On Windows (and maybe osx) there is no arp-scan which means that only ping will be used but no IP-mac addresses can be scanned!

On Osx also bluetooth may not work at all!

After installation setup adapter config, you can remove the demo line items.

### Special information for arp-scan:

When an enabled ARP scan reports that it cannot open a capture socket, the log and System Health show a missing permission. In the Radar2 settings, under **System permissions**, select **Repair ARP scan permission** and confirm. The same safeguards as the Bluetooth repair apply; arp-scan must be built with libcap support (as available in arp-scan 1.10.0 and newer). Radar2 grants only the permitted `CAP_NET_RAW` capability to the verified system binary. This allows arp-scan itself to enable the capability only while opening sockets. No existing file capabilities are overwritten. If the repair is unavailable, the host administrator can check the permission and, when no capability was previously set, use the [upstream documented capability](https://github.com/royhills/arp-scan/blob/master/NEWS.md) only on an administrator-verified, root-owned, non-writable system executable in trusted parent directories. The path is distribution-dependent; for example:

```bash
getcap /usr/sbin/arp-scan
# Only if the verified executable is here and getcap produces no output:
sudo setcap cap_net_raw=p /usr/sbin/arp-scan
```

A successful scan returning zero devices is not a permission error. Normal IP ping continues if ARP capture lacks permission.

There is a standard command line `-lgq --retry=5 --timeout=400` defined which would scan on all IPv4 interfaces all 254 addresses if it won't answer within 400ms it would retry 5 times!
If you need to scan s specific interface only you can add for example ` --interface=br0` but normally bridge interfaces are used now rightfully, but still in docker environments iot might be necessary.The repeat=5 can be changed to 6 or 7 for better detection, above 7 I did not find improvement! The same is with the timeout, above 500 I could not find any improvement. 

### Tip for those moving from radar to radar2-adapter or from machine one to another machine

* If you move radar adapters you can easily copy whole device list or settings by
* - Go in admin to objects and enable expert mode
* - Look for an object tree which is called `system.adapter.radar.0` (where `0` is the instance, if you had multiple instgances select the right one)
* - On the very right of this line is a buttom with a pencil, click on it
* - On the window you get select NATIVE
* - you should see then the config fields, select the content of the 'devices' field and copy it to the clipboard
* - do the same on destination machine selecting `system.adapter.radar2.0` in Admin/objects and go here also to NATIVE.
* - Delete the text in the 'devices' field and past in the old ones from clipboard
* - save the changes

This methodology of moving settings is working also between systems but may not work if other adapter has different structure. The device list is the same for radar and radar2, the only difference is that in radar2 you can have multiple ip addresses/entry separated by ','.

## Important/Wichtig

* The adapter requires Node.js >= 22.19.0, js-controller >= 7.2.5 and Admin >= 8.3.5.
* Adapter may not be available to use bluetooth and arp-scan on osx, only ping ror ip which cannot detect IP mac adresses!
* Adapter may have problems with bluetooth on windows as well, also arp-scan is not available on windows, will use only ping then which cannot detect IP mac adresses!.

## Differences to radar-Adapter

Radar2 sets devices which are seen immediately when they become visible, for new ip's even before the scan starts again.
Radar2 uses nodejs-libraries to find bluetooth devices but it can run now also in user space from iobroker and does not need to get root access (see below installation requirements).
You can configure more than one IP (now IPv4 AND IPv6) address or host address (not URL's) in same line which allows you to ping on multiple ways to devices.
`arp-scan` is used to look for mac adresses, it will run (if not specified differently in it's command line) on all network interfaces which has external IPv4, so it will not detect devices based on mac addresses on IPv6, but it will now detect devices on wireless and fixed networks at the same time!

Availability of devices is handled differently. Each device will get a `_lasthere` state updated with current date & time whenever it is seen. At the end of each scan the adapter check all lasthere entries if they are older than the current time - the configured minutes of absence. Devecies which never have been here will also not have a `_lasthere` state! 

Website monitoring, ECB currency groups and legacy HP ink monitoring are added with the dedicated Website, Currency and HP printer buttons on the **Devices** tab. Their separate combined list below the device table provides modal editing and deletion. The external IP, weather-warning and printer polling intervals are under **Scan intervals**. Existing entries in the Devices table continue to work unchanged. With the adapter running, click **Move existing service settings** on the Devices tab when shown, confirm, inspect the new service list and save normally. The conversion changes the open settings dialog only, retains original names, object IDs, timing and metadata, and does not write or restart the adapter until you save. Duplicate IDs, mixed MAC/Bluetooth service entries, malformed URLs and conflicting fields prevent conversion; the original setup is retained.

For new websites, enter a name and HTTP(S) URLs (comma-separated if needed); an away delay of -1 uses the global setting, 0 disables monitoring, and positive values override the delay in minutes. Choose countries/currencies in the multi-select of named ECB groups. New groups are active and can be removed rather than disabled. Previously disabled groups remain disabled until you explicitly apply their editor and save the settings; the editor explains that applying reactivates them. Opening or canceling their editor, editing other entries, or saving unrelated settings does not reactivate them. The options reflect the [ECB reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) published on 24 December 2026. Old non-published currency codes remain visible and are not deleted; the ECB suspended RUB rates on 1 March 2022. Existing comma-delimited lists display as individual selections without changing the saved configuration; editing a selection stores only the selected currency codes. New service migrations automatically create the individual selections. Nothing is persisted until the normal Save action. For new groups and legacy HP printers the usual ECB-/HP- ID prefix is derived internally; names do not need a manually entered prefix. Existing groups retain their exact IDs. Currency states hold the target currency amount per 1 EUR, with the corresponding ISO currency code (such as USD, CHF or GBP) as the unit. Existing compatible ECB rate states receive missing units without resetting their values, history or explicitly customized units. Currency and external IP checks retain the same interval. Use the dedicated ipp adapter for new printer integrations. Legacy HP polling continues to work, with the original minimum interval of 100 minutes. New installations start with empty service tables rather than fictitious ECB and HP examples; upgrading does not add duplicate sample entries.
The mac address vendor resolution is now done internally and not via the web. Only on adapter start file lib/vendor.json is loaded, if this file gets older than 31 days then a new version is downloaded from web - ONLY at adapter start!

The bluetooth part have been updated in a way that you can define the bluetooth device to be used (0,1, ... default: -1=first). In this way you can use multiple BT sticks to run multiple adapters like BLE and radar2 on the same device (bluetooth LE drivers for one device cannot be accessed by multiple programs at the same time).

If ip addresses or bluetooth devices  are found which you did not specify in your device list they will be shown in unknown IP and BT lists and a state will be generated for each of them. In this way you can identify people loggingh into your network or ned devices which can be integrated.
If you do not want to get them listed as unknown put them into the respective known IP/BT lists in adapter config.

Also new is that intervals for HP-Printer, ECB-, UWZ- and normal scans can be defined separately.

## Breaking change: migration of states with child objects (next release)

**Before upgrading, create an ioBroker backup and review scripts, aliases, visualization widgets, scenes, history settings and other integrations that reference the old parent states.** A state must be a leaf in the ioBroker object tree. Radar2 formerly stored both a value and children at the same object ID. The next release converts those parent objects into channels at the **same object IDs**, retaining the existing child IDs. The values previously stored directly at the parent IDs are now available at the following states. Direct reads and subscriptions to the former parent states **must be adapted**.

| Former value-bearing state (example instance 0) | State to use after upgrading |
| --- | --- |
| `radar2.0.MyPhone` | `radar2.0.MyPhone._here` (already existed; identical presence flag) |
| `radar2.0._ExternalNetwork` | `radar2.0._ExternalNetwork.ip` |
| `radar2.0._uIPs` | `radar2.0._uIPs.list` |
| `radar2.0._uBTs` | `radar2.0._uBTs.list` |
| `radar2.0.ECB-Rates` | `radar2.0.ECB-Rates.date` |
| `radar2.0.HP-Printer` | `radar2.0.HP-Printer.lastUpdate` |
| `radar2.0.HP-Printer.ink` | `radar2.0.HP-Printer.ink.summary` |

The actual device names depend on your configured device list. The existing `_lastHere`, `_here`, `_nHere`, `_whatHere`, `lastChanged`, individual unknown-IP/Bluetooth entries, currency and cartridge-state IDs, as well as `_allHere`, `_isHere`, `_notHere`, `_nHere` and weather-warning states, remain unchanged. The payload formats also remain unchanged. For example, replace `getState('radar2.0.MyPhone')` with `getState('radar2.0.MyPhone._here')` and update any subscriptions to the old value-bearing parent.

On startup, Radar2 migrates recognized legacy parent objects in place, initializes a missing replacement state from the former value, and keeps any already existing replacement state and custom settings. Missing custom settings are copied only where permissions allow; conflicts are logged and the previous settings and value remain in the channel's native migration record. The channel's object permissions are limited to the intersection of its former object and state permissions to protect that record. A newly created replacement state inherits the former ACL; existing replacement-state permissions are never broadened. Migration is restart-safe and never recursively deletes a device or child object. Unrecognized or protected legacy objects and conflicting replacement objects are left for manual review; the affected scan category or device is skipped if its hierarchy cannot be prepared. Historical records stored by logging adapters under the former IDs are **not relocated** automatically. Scripts, aliases, VIS projects, scenes and history queries are **not rewritten** automatically. Check these references and logging settings before and after the upgrade, and update them yourself where necessary. When a device is removed from the saved configuration, Radar2 removes its recognized adapter-owned states and channels at the next startup. Disabled, temporarily unreachable and still-configured devices are retained. The adapter does not recursively remove unknown, manually maintained, protected or conflicting objects; these may leave a channel for manual review. Historical records and external references are not rewritten; check System Health for missing references after removing a device. Existing personalized object names are preserved, while former automatic IDs-as-names are replaced with meaningful names.

## Device Manager

Open the ioBroker Admin **Devices** page and select the Radar2 instance. Radar2 lists valid configured network/Bluetooth presence monitors and HTTP(S) reachability monitors, using their existing object IDs and names. Compact cards identify the monitor category and show a single translated presence/reachability status based on `_here` and the existing `_lastHere` timestamp as a single-line native indicator. The details show the configured methods and `_whatHere`. Disabled monitors are shown as disabled without a stale presence status. Cards appear after the first scan completes; refresh the Devices page if opened during adapter startup. Weather, exchange-rate, printer and unknown-device discovery data are not represented as presence monitors.

The cards are read-only and use the states already maintained by normal Radar2 scans. There is no additional scanning, state creation or configuration change. To add, edit or remove a monitor, use the normal Radar2 instance configuration (linked in the details). This avoids conflicting edits to the same device list.

## Development

The Node.js adapter backend is written in TypeScript. Run `npm ci`, `npm run build`, `npm run check`, `npm run lint` and `npm test` locally. To rebuild the discovery-dialog component, run `npm ci --prefix src-admin` and `npm run build:admin`. The small GUI API 2 federated component reuses Admin’s React/MUI/GUI modules and its generated files are included in a fingerprinted `admin/discovery/<build-id>/` directory. The build updates all schema references to the same module URL and remote name to avoid stale caches after installing a different build with the same adapter version. Use `npm run test:integration` for tests in an isolated ioBroker controller. A build creates JavaScript in `build/`, which is used by ioBroker at runtime. Use `npm pack` after a successful build to generate a test installation archive. Real Bluetooth, printer and LAN tests require compatible hardware and a suitable test network. See the [validation and hardware test matrix](/#/docs/adapterref/iobroker.radar2/docs/test-matrix.md) for the development candidate, including the verified permission repair, restart behavior and remaining test coverage.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (Voodoo2man) Simplified Bluetooth source selection with an automatic mode, detected local controllers and BLE Gateway instances while preserving existing configurations.
- (Voodoo2man) Refreshed the adapter icon.
- (Voodoo2man) Simplified device editing with one labeled Add device button below the list without a duplicate settings view and prevented saving empty device rows.
- (Voodoo2man) Added country and currency selection for ECB groups, preserving existing and historical currency codes and removing the redundant per-group enable control.
- (Voodoo2man) Added dedicated website, currency and legacy printer dialogs and a combined additional-services list on the Devices tab, with optional, non-destructive configuration conversion.
- (Voodoo2man) Replaced the legacy settings page with the native Admin JSONConfig interface.
- (Voodoo2man) Added read-only Device Manager cards and live presence information for configured monitors.
- (Voodoo2man) Added searchable network and Bluetooth device discovery in settings, with automatic address population and a bounded on-demand search for an empty instance.
- (Voodoo2man) **BREAKING CHANGE:** Corrected the object hierarchy: former parent states are now channels, with their values moved to child states. References to the former parent states in scripts, aliases, VIS, scenes and history configurations must be updated; see the migration table above. Existing leaf IDs remain unchanged.
- (Voodoo2man) Migrated the adapter backend to TypeScript and gave the data points meaningful localized names while preserving personalized names.
- (Voodoo2man) Preserved existing child values, settings and legacy migration information, and safely removed adapter-owned objects of devices deleted from the configuration.
- (Voodoo2man) Added System Health findings and administrator-triggered repairs for missing classic Bluetooth, legacy hcitool BLE and ARP scan socket permissions.
- (Voodoo2man) Replaced the outdated native ping dependency with system ping and added diagnostics for missing or unusable ping utilities, including Docker setup guidance.
- (Voodoo2man) Made network discovery more robust with bounded requests and non-overlapping scans, and updated vulnerable dependencies.
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now

### 2.5.0 (2026-11-23)
- (GermanBluefox) BT-LE devices can be received through the ble-gateway adapter, which shares one Bluetooth stick with other adapters
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now
- (copilot) Adapter requires admin >= 7.7.22 now

### 2.4.0 (2025-08-24)
* (Apollon77) Only execute arpscan if there are IPs configured
* (mcm1957) Adapter requires admin >= 7.6.17 now
* (mcm1957) 'debug:' logs are recorded with level 'debug' now [#391].
* (mcm1957) Several issues reported by adapter checker have been fixed.
* (mcm1957) Dependencies have been updated

### 2.3.1 (2025-08-16)
* (Apollon77) Updates dependencies

### 2.3.0 (2025-05-14)
* (speebreaker12) Deprecated 'delObject' call have been replaced to meet current standards.
* (mcm1957) Adapter requires node.js 20, js-controller >= 6.0.11 and admin >= 7.4.10 now
* (mcm1957) Dependencies have been updated

### 2.2.0 (2024-04-13)
* (mcm1957) Adapter requires node.js 18 and js-controller >= 5 now
* (mcm1957) Dependencies have been updated

Older release notes: CHANGELOG_OLD.md.

## License

The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2018-2023, frankjoke <frankjoke@hotmail.com>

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
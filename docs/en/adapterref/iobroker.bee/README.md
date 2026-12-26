![Logo](admin/bee.svg)

# ioBroker.bee

Fleet agent for ioBroker. It connects a delivered ioBroker system (in a house, a radio station in the mountains, a vehicle, a machine in the field, …) to a **beekeeper** fleet server: it reports the inventory, receives the desired version profile and converges the system to it, locally and at the right time.

> Prototype. The server (beekeeper) is a separate, closed product. This adapter only reports, reads, executes and verifies; it holds no secrets besides its own device certificate.

## How it works

1. **Enrollment.** The factory image contains the enrollment URL and a one-time token bound to the asset (the managed installation). On first start the agent sends the token and the system UUID and receives its own device certificate. The token is used up.
   **To another asset or tenant:** create an enrollment token for the target asset in the portal and enter it in the settings (tab *Enrollment*). The agent notices the other token, enrolls anew and connects as a new device of the target asset; revoke the old device in the portal of the old asset. Deleting and adding the instance alone is not enough: js-controller keeps `iobroker-data/bee.0/`, and without another token the agent connects with the certificate stored there.
2. **Control channel.** MQTT over TLS with the device certificate, to the platform's own broker. The broker certificate may come from the platform CA (handed out at enrollment) or from a public CA such as Let's Encrypt; for the latter the agent uses the public root certificates shipped with Node.js. Heartbeat and Last Will report online status, the inventory is sent completely on connect and as a diff afterwards, all payloads gzip-compressed. Keepalive and heartbeat are configurable to keep mobile data low.
3. **Desired state instead of commands.** The server publishes the desired profile as a retained message. A system that was offline for months reads the current profile, not a backlog of orders.
4. **Reconciliation.** The agent compares the profile with the installed versions and plans install, upgrade, downgrade (and removal only when the server asks for it on return to managed mode). It never touches adapters that are not in the profile.
5. **Preflight.** Emergency stop, dependencies of the target versions (`io-package.json` of the target version, `engines.node`), free space, maintenance window and configurable conditions on ioBroker states (installation not in use, battery charged, no roaming, vehicle standing, …). Conditions that change by themselves mean *waiting*, everything that needs a human means *blocked*.
6. **Execution.** A detached runner process performs backup (`iobroker backup`) and the steps (`iobroker add/upgrade/del`) one by one. It survives restarts of the adapter, including the update of the agent itself, which always comes last. A new major line of Node.js comes right after the backup, see below.
7. **Verification.** Versions must match, all enabled daemon instances of the changed adapters must be alive, and no new errors may appear in their log during the observation time. Otherwise the agent rolls back the changed adapters to their previous versions and reports *blocked*. A blocked job is not repeated until the fleet manager releases a new attempt.

### Node.js

The profile names the major line of Node.js (e.g. `22`). If this system runs an older one, the plan starts with a step `node`. Never downwards: a newer Node.js than in the profile stays. Within a major line Node.js is updated with the OS updates.

The update stops ioBroker, so the agent cannot do it itself. It starts `scripts/node-update.sh` as root in a systemd unit of its own (`sudo -n systemd-run`, allowed by the installer of ioBroker), so stopping ioBroker does not end it. The script

1. stops the ioBroker service, points the NodeSource source (`/etc/apt/sources.list.d/nodesource.sources` or `.list`) to the new line and installs the newest `nodejs` of it, with the capabilities the old binary had (ports below 1024, raw sockets),
2. starts ioBroker and waits for the verdict of the agent: under the new Node.js the agent checks that every instance that ran before runs again (at least 10 minutes, or the start timeout if longer) and then writes `node-verdict.json`,
3. without a positive verdict in time it stops ioBroker, puts the source back, installs the old package again and starts ioBroker.

Afterwards the runner continues with the adapters. A failed adapter later rolls back the adapters, Node.js stays. If the old version came back, the job is *blocked* with the reason. Adapters with native modules are rebuilt by js-controller when they start.

Preflight blocks with a reason unless all of this holds: Linux, ioBroker runs as a systemd service, sudo without password for `systemd-run` (not with `--hardened`), Node.js is `/usr/bin/node` of the package `nodejs` from NodeSource, architecture amd64 or arm64, `nodejs` not on hold, a recent backup outside the device (a fleet backup of the last 2 days, or BackItUp not older than its interval and a day), and no installed package (js-controller, adapters that the job does not change) excludes the new line in `engines.node`.

With the fleet backup on (`fleetBackup` in the desired state, since 0.9.0) the job first asks for a fleet backup of right now: once preflight passed, it reports *waiting* with `wantsBackup`, the fleet management sends the command `backup` (reason change), and the job starts after the upload. A fleet backup of the last hour does too. While it may still come, no other backup is needed; without one in 10 minutes, or if it fails, the rule above holds.

Limits: a power loss while the script works leaves the system as far as the script got; the agent then reports *blocked* and `node-update.log` tells where it stopped.

### Behaviour without server

- **Unknown means self-stop.** If the server explicitly rejects the device (unknown token, revoked certificate), the agent writes the reason to `bee.0.info.status`, raises a notification and terminates. It does not keep knocking.
- **Network errors are no reason to stop.** Without connection the distance between attempts grows up to a daily rhythm. Jobs that were started continue and report later.

### Managed and self-managed

If the owner installs adapters that are not part of the profile, the agent reports them, stops automatic updates and informs the owner via an ioBroker notification. The fleet manager sees the installation in the deviation list and can bring it back to managed mode (removing the own adapters or tolerating them as exceptions).

An asset can also run without profile (mode `free`, set in the fleet management for installations that are too different for a profile). The agent then gets no profile and changes nothing by itself; versions are installed with the command `adapter`. Every version of the agent handles this like an asset without profile.

### Remote access to admin, vis-2, the console, KNX, devices and web interfaces in the network

A technician of the fleet manager can open admin or vis-2 of the system from the fleet management, without ioBroker.pro and without open ports on the device:

1. The server sends the job `tunnel` over MQTT with a one-time ticket, the kind (admin or vis-2), the technician, the purpose and the end of the session (at most 4 hours).
2. The agent checks that the tunnel URL belongs to its own server (same host as enrollment or broker, `wss://` only) and opens an outgoing WebSocket to it.
3. The server carries the connections of the technician's browser through this WebSocket. The agent connects them to an enabled admin instance (or web instance for vis-2, only with vis-2 installed) on this host and nowhere else. It reports these instances with port, HTTPS and login mode in the inventory; with several, the technician chooses one, and the agent accepts only one from its own list.

The owner can switch off each kind in the tab *Remote access*; the agent then refuses the session and the fleet management shows why. Running sessions are visible in `info.remoteAccess`. After a connection loss the agent reconnects until the session expires, also across restarts of the adapter. The server ends the session early when the technician ends it or the device is revoked.

**Console.** Off until the owner allows it (*Allow the console*), and only on Linux with `script` of util-linux (part of every Debian). Then every terminal the technician opens in the browser is a login shell on this system, as the user ioBroker runs as (usually `iobroker`), started in the ioBroker directory. No native module: `script` gives the shell a pseudo terminal, `stty` sets the size of its window. At most 4 shells per session; when the session or the connection ends, the shells get SIGHUP. `info.remoteAccessBy` shows how many shells are open. Whatever the shell may do beyond the rights of that user belongs in a sudo allow list for single commands, not in a general sudo. Note that the list the ioBroker installer writes (`/etc/sudoers.d/iobroker`) contains `apt`, `apt-get` and `dpkg` without password, which makes the console effectively root on a standard installation. Systems installed with `--hardened` have no sudo; there the OS updates below do not work either.

**KNX for ETS.** Off until the owner allows it (*Allow ETS to reach the KNX gateway*). A technician can then program the KNX installation with ETS from afar: the program bee-knx (Windows, downloaded in the fleet management) offers a KNXnet/IP interface on 127.0.0.1:3671 of the technician's PC, the server carries it to the agent, and the agent connects to the KNX/IP gateway set in the tab, and to nothing else in this network. Without a gateway set, it takes the one of an instance of knx or openknx. The connection to the gateway is TCP or UDP (*Automatic*: TCP if the gateway answers within 2 seconds, otherwise UDP; for UDP the agent puts its own address into the frames, as the gateway must answer to it). At most 4 tunnels per session; when the session ends, the agent closes the tunnels to the gateway.

**Devices in the network.** Off until the owner allows it (*Allow devices in the network to be reached*). A technician can then program a controller in this network with its own tool, e.g. a LOGO! with LOGO!Soft Comfort or an S7 with TIA Portal: the fleet management keeps a list of devices per installation, bee-knx on the technician's PC offers each one on an address of its own (`127.0.0.<n>`, same ports), and every connection of the tool reaches the agent as one stream naming its port. The agent connects only to private addresses in the *allowed networks* (empty: the own subnets of this system), never to this system itself, and only on the *allowed ports* (empty: any). Further KNX gateways from the list of the fleet management need *Allow ETS to reach the KNX gateway* and an address in the allowed networks. At most 16 connections at a time; when the session ends, they are closed.

**Web interfaces in the network.** The owner lists devices of this network whose web interface the fleet management may open in the browser, in the table *Web interfaces in the network* (tab *Remote access*): a name and the address as `IP:port`, e.g. `Router | 192.168.0.1`, `Inverter | 192.168.0.20:8080`, `Camera | https://192.168.0.30`. Without port 80; `https://` or port 443 means HTTPS (the certificate of the device is not checked). A host name of the network works too. Only private addresses (10.x, 172.16-31.x, 192.168.x, 169.254.x) or this system itself (127.0.0.1, e.g. Node-RED on port 1880); a host name must resolve to one of them. At most 32 lines; a line is the consent, an empty table offers nothing, and lines that cannot be used are named in the log. The agent reports the names with address, port and HTTPS in the inventory; the technician opens a device by its name as admin, and the server names only the device, never an address: the agent connects to the address of its own table and nowhere else. The device asks for its own login.

### AI access (MCP)

An integrator connects their AI (Claude Code, Cursor, ...) to the fleet management by MCP. The fleet management passes requests of that AI on to the MCP server of ioBroker (package `@iobroker/mcp-server`), which the agent runs in its own process, only:

- if the owner allows it in the tab *Remote access* (*Allow the AI access*, off by default), with Node.js 22.19 or newer;
- with the rights set there: the AI runs as the chosen ioBroker user (`admin` by default) and only reads, unless the owner also allows writing states (`set_state`) or changing objects and files. Controlling instances, installing adapters, scripts and `sendTo` are never offered;
- while a person opened an AI session for this system in the fleet management, with purpose and duration. Every request carries the session with its end, so the agent knows it after its own restart too, and refuses it after the end.

The MCP server starts with the first request and stops when the last session ended. Results longer than 512 KB are cut. Running AI sessions show in `info.remoteAccessBy` (`KI: <person>, <purpose> (bis HH:MM)`). The fleet management keeps every call in its audit log.

### Commands from the fleet management

From the asset detail a technician (permission `operate`) can start, stop and restart instances on this host, restart ioBroker, and install updates of operating system packages. The agent answers on the topic `reply`; the fleet management logs who did what.

- Instances: the same way admin does it, through the instance object (`common.enabled`, or rewriting it for a restart). Only instances of this host; `bee` itself can be restarted but not stopped from afar.
- Restart of ioBroker: host command `restartController` of js-controller.
- OS updates: js-controller (6 and newer, Linux) lists upgradeable packages (`apt list --upgradeable`) on every update of the repository, admin triggers that daily, and writes them to `system.host.<host>.osPackageUpdates`. The agent reports this list in the inventory, together with `/var/run/reboot-required`, and on request passes the chosen packages to the host command `upgradeOsPackages`, which runs apt (with sudo if ioBroker does not run as root). Packages that js-controller did not list are refused.
- Adapter version (since 0.2.6, permission `assign`): installs one version of one adapter right away, from npm or from a package of the own server (checked like the packages of a job), like an installation from admin: `iobroker upgrade <adapter>@<version>` (with `--force` downwards), `iobroker add` for a new adapter, `iobroker url` for a package. Only for an asset without desired profile in managed mode (otherwise the next job would turn it back; there the version is changed in the profile or set for the asset), never js-controller, without backup. It runs with the detached runner of the jobs under its own file (`adapter-runner.json`), so it survives the restart of the agent when the agent updates itself; the answer then comes from the new process. The emergency stop stops it too.
- Fleet backup (command `backup`, since 0.7.0): the fleet management starts it once a day, or a technician with *Jetzt sichern*. The agent runs `iobroker backup` (the archive stays as one of its three own backups) and hashes the configuration in it: the objects without time stamps and author, the host objects without their hardware facts, without `system.repositories` and `system.licenses`, plus `iobroker.json` and the files (vis-2 projects); not the states and not the data folders of instances. If a daily run finds the same hash as the last backup in the fleet, it only reports *unchanged*. Otherwise it encrypts the archive with the key of the asset that comes with the request (AES-256-GCM; the agent does not keep the key) and uploads it part by part to the presigned addresses of the request, straight into the storage (https only). A part that fails is tried again with growing pauses until the addresses expire. No job starts during the backup, and the backup does not start during a job or another command. A fleet backup of the last 2 days counts as backup outside the device for the Node.js update.
- Restore of a fleet backup (command `restore`, since 0.8.0, permission `assign` in the portal, also onto a new device after a swap): the agent downloads the encrypted file from the presigned address of the request (https only; a broken connection goes on where it stood), checks size and SHA-256, decrypts it with the key of the request and checks that the backup has the instance of the agent. It makes `iobroker backup` of the state of now (one of its three own backups) to go back to, writes `restore.json` with its own settings into its data folder (not part of a backup) and starts `scripts/restore.sh` as root in a systemd unit of its own, like the Node.js update. The script
  1. stops ioBroker and puts `node_modules` aside as hard links (seconds, no space), with `package.json`, `package-lock.json` and `iobroker.json`: `iobroker restore` uninstalls every adapter, the agent too,
  2. runs `iobroker restore <archive>` as the user of ioBroker (`--force` if the backup comes from an older js-controller; a newer one is refused),
  3. puts `node_modules` back: the installed versions stay, adapters of the backup that are missing are installed by js-controller when it starts, afterwards the jobs bring the versions to the profile,
  4. starts ioBroker and waits up to 20 minutes for the verdict of the agent (`restore-verdict.json`). After the restart the agent first writes its settings from before back (token of this device, consents of the owner; js-controller restarts the instance), then gives a positive verdict once it reaches the fleet management, and answers the command with the instances that do not run yet,
  5. without a positive verdict it plays the backup of the state before in the same way, with `iobroker.json` from before.

  Needs Linux, ioBroker as systemd service, sudo without password for `systemd-run` and a single host; the agent offers the command only then. The output of the script is in `restore.log` in the data folder of the instance.
- Nothing of this while a job (update) is running, and one command at a time.
- Log files: the agent lists the files in the directories of the file transports of `iobroker.json` (`iobroker-data/iobroker.json`, found as js-controller finds it; without a file transport `log` below the ioBroker directory; only `*.log` and `*.gz`, no symbolic links like `iobroker.current.log`), and on request uploads one of them to its own server, compressed with gzip (a `.gz` file as it is), with the one-time ticket of the request and at most 50 MB compressed. The upload URL must belong to the server of the enrollment or the broker. This works also during a job, one upload at a time.
- Configuration of an instance (command `config`, since 0.12.0): for links where admin is too slow. The portal reads the instance object once (without `ts`, `from` and `user`) and keeps it; the person edits it there, and only the changes come back, each with the value the portal saw. The agent refuses all of them if one of these values is no longer what is on the device, or if a change goes outside `common` and `native` or to the name, version or origin of the instance. Secrets (`encryptedNative` and `protectedNative`, also in tables) never leave the device: the portal gets a mask that names where the secret is, and a mask that comes back becomes the stored secret again, even if its row of a table moved. A new value of `encryptedNative` is encrypted with the system secret, as admin does it. The agent reads the object through the view of the instances, since `getForeignObject` leaves out `protectedNative` and a write of that would delete the secrets. js-controller restarts the instance after the write. The settings of `bee` itself are the consent of the owner: the portal can read them, never change them. Reading works also during a job; writing not, and one command at a time.

### Vendor repository

Since 0.13.0. If the portal switches it on for the group of the system, the agent enters the adapter repository of the vendor into the system settings of ioBroker:

- It is the first row of the repositories in admin and active. In `common.activeRepo` it is the last one, because js-controller merges the active repositories in that order and the last one wins: the versions of the vendor have priority over those of stable and beta, adapters that are only there stay visible. The first active repository also decides about automatic upgrades of adapters, so they stay as they were.
- When somebody moves, deletes or deactivates the row, the agent sets it again, at most 20 times an hour and not during the emergency stop.
- A row that the owner made for the same address is used and never deleted. The row of the agent is removed when the portal switches it off; if it was the only active one, stable becomes active.

### Slow links: measuring often, sending rarely

Since 0.12.0. In the portal the fleet manager sets per asset how it is connected (*Verbindungsart*: normal, Mobilfunk, Funk) and with it how often the agent measures each group of values and how often it sends them; the portal proposes values per kind and they can be changed. They come with the desired state. Without them the agent behaves as before: a heartbeat at the interval of the instance (tab *Advanced*), no samples.

- **Measuring.** Every group (system: uptime, load, CPU since the sample before, free memory, errors in the log since the sample before; disk: free space, writes to the SD card; temperature; position; signal; own values) has its own interval. The agent measures a group at whole multiples of its interval on its clock (every 15 min: at :00, :15, :30, :45), so the groups fall on the same times. A new position is kept only after a move of the distance set in the portal; the first one always.
- **Keeping.** The samples are kept in `samples.jsonl` in the data folder, also across a restart and while the link is down: one line appended per sample time (at most one a minute) and per message sent, the file written anew only once most of its lines are history (SD cards). At most 20 000 times are kept; the oldest go first and the next message says how many were lost.
- **Sending.** Every *send* interval (also on whole multiples on the clock) the state message carries the samples since the one before, column by column with the decimals of each field and gzip-compressed, at most 1440 times per message: after a long time offline several messages one after the other. A sample leaves the file only once the broker acknowledged the message (QoS 1); a message that does not arrive is sent again with the next one. On connect the agent sends the values of now and the samples that are due (those up to the last send time); the rest waits for the next send time. Alerts of the monitoring rules, results, replies and the inventory go at once as before.
- **What the owner decides.** The position (tab *Position*) and the own values (tab *Own values*) are recorded only while the owner allows them in the instance: a position or a value measured before and switched off since is no longer sent. The inventory tells the fleet management which own values there are (key, name, unit), whether the position is allowed, whether a signal state is set, and which settings the agent follows now.
- **Own values.** A table of states (e.g. the voltage of a battery, the level of a tank) with name, unit, decimals (2 by default) and key: the key names the value in the fleet management and is made from the name if empty; keep it when renaming, so that the history stays together. Numbers only, `true` and `false` count as 1 and 0, anything else as no value. At most 20.
- **Traffic.** Every state message (with and without the settings) reports the bytes since the message before: those of the agent itself, counted on its TCP connections (MQTT including TLS handshakes and records, the tunnels of the remote access, the uploads and downloads of logs, backups and packages; not the headers of TCP and IP), and on Linux those of the whole system from `/proc/net/dev` without `lo`, `docker*`, `veth*`, `br-*` and `virbr*`. A counter that went back (a reboot, an interface made anew) gives no value of the system for that period. The counters start again only when the message went out.
- **Keepalive and TLS.** The keepalive of MQTT in the settings replaces the one of the instance; when it changes, the agent disconnects regularly once the messages in flight are acknowledged and connects again (messages meanwhile wait). On a reconnect the agent offers the TLS session of the connection before (kept in memory only), so the handshake needs no certificates: a few hundred bytes instead of a few kilobytes, if the broker keeps its sessions long enough. Its own HTTPS requests reuse their TLS sessions the same way.

### Offline update from a USB stick

Since 0.13.0. For systems without internet, or with a link too slow for an update: on the page of a profile the portal builds a folder `beekeeper-update` with everything the chosen systems need (the npm packages of the adapters with all dependencies, those of the versions installed now for the way back, packages of the server, Node.js from NodeSource, js-controller and the updates of the operating system if needed), signed by the fleet management. Extract it onto a USB stick (FAT32, exFAT, NTFS or ext4; at the top or one folder below) and plug it in.

- **Finding.** Every 30 seconds the agent looks for `beekeeper-update/manifest.json` on the mounted file systems below `/media`, `/run/media` and `/mnt`. If a new USB or removable device is not mounted, it mounts it read-only below `iobroker-data/bee.0/stick/` (`sudo mount`, as the installer of ioBroker allows it unless installed with `--hardened`; otherwise mount it yourself) and unmounts it again when done.
- **Checking.** The certificate of the signature must be issued by the CA of the enrollment and be meant for code signing (no device certificate is); the signature covers the list of all files with their SHA-256. The folder must be of this tenant and name this device. A modified, foreign or unsigned folder is ignored and reported.
- **Deciding.** The stick brings the desired state of the system. If it is the profile the agent has already, the stick only supplies the packages. If it is newer than the desired state the agent knows, the agent takes it; an older one is not used. Over radio the agent reports the stick with its next heartbeat, and the fleet management then releases the profile that waits for it, so only the desired state goes over the link.
- **Copying.** The agent copies what this system needs into `iobroker-data/bee.0/offline/<id>/` (checking every file against the signed list and the free space first), then reports *the stick can be pulled* and unmounts it. The copy goes once the job is done.
- **Updating.** The job runs as usual (backup, operating system, Node.js, js-controller, adapters, verification, rollback of the adapters on failure), without the maintenance window. npm gets the packages from a registry that the agent serves from the copy on 127.0.0.1 only; adapters are installed with `iobroker url iobroker.<name>@<version>`, so the repository of ioBroker is not needed. Node.js is installed from the `.deb` files of the copy.
- **Operating system** only from a stick, if the folder was built with it: the newer versions of the Debian packages of this system from its own apt sources (the agent reports the installed packages, the holds and the sources in the inventory), plus the packages they need besides; not `nodejs` (that is the step for Node.js) and nothing on hold. The step comes right after the backup and before Node.js, and only if a package of the stick is newer than the installed one. The script `os-update.sh` (started with `sudo systemd-run`, ioBroker keeps running) gives apt the source of the stick alone, with lists of its own in `os-apt/`, so the sources of the system and their lists stay as they are. It runs `apt-get update`, then a simulation of `apt-get full-upgrade`: if apt fails or would remove a package, nothing changes and the job is *blocked*. Then it checks that every file is there (`--download-only`, again nothing changes if one is missing) and installs without questions (changed configuration files stay, new recommended packages stay out). There is no way back: apt cannot install the versions before, and a failed adapter later rolls back the adapters only. If the installation fails half way, the script runs `dpkg --configure -a` once and the job is *blocked* with the errors of apt. A new kernel (or the firmware of the Raspberry Pi, or `/run/reboot-required`) needs a restart: if the folder allows it, the system restarts one minute after the job (done or blocked), and after the restart the agent reports the kernel before and after (log and notification). Needs sudo without password for `systemd-run` (not with `--hardened`), systemd and Debian (not Docker).
- **js-controller** only from a stick, only upwards and only with one host: the script `controller-update.sh` (started with `sudo systemd-run`, like the update of Node.js) stops ioBroker, installs the version with npm as the owner of the ioBroker directory, starts ioBroker and waits for the verdict of the agent: the new version runs and all instances that ran before run again. Otherwise it installs the version before from the copy. Needs systemd (not Docker).
- **Result.** The states `offline.*` and the notification *Offline update* say what happened; the fleet management gets the result with the next connection. A stick that was used once (done or failed) is not used again; a new folder is needed.
- **Limits.** Packages that run a script on installation (native modules) work offline only with binaries in the package or with build tools on the system (npm then takes the headers of Node.js from `/usr/include/node`). After an update of Node.js from the stick, a native module without N-API must be built again; js-controller does that on its own, but loads the headers of Node.js from the internet for it, so without internet the instance does not start, and the update of Node.js goes back. The updates of the operating system must fit the sources the system had when the folder was built.

## Configuration

| Tab | Setting | Meaning |
| --- | --- | --- |
| Enrollment | Enrollment URL, token | from the factory image or the fleet manager; the URL is preset to `https://beekeeper.one`, the token is stored encrypted |
| | comment | free text shown in the fleet management next to the installation, e.g. `Womo Mercedes KA-1525`; sent on enrollment and with the inventory. It helps to recognize the installation but proves nothing: the identity is the device certificate |
| Maintenance window | start, end | daily window for updates, may span midnight (e.g. 22:00–05:00) |
| | conditions | table of `state operator value`, e.g. `victron.0.soc >= 50`, `modem.0.roaming == false`, `presence.0.home == false` |
| | minimum free space | for download, unpacking and backup |
| Monitoring | rules | table of label, state, "reports when" (`<`, `<=`, `>`, `>=`, `==`, `!=` or "no update for (min)"), value, severity and delay, e.g. `victron.0.voltage < 11,5`, warning, 60 s: the fleet management shows a deviation while the condition holds longer than the delay, and notifies as set there |
| Own values | values | table of name, state, unit, decimals and key (empty by default): values of this system the fleet management records and shows in the portal, only while listed here and only as often as the portal sets it for the kind of link, see above |
| Advanced | heartbeat, check interval, MQTT keepalive | trade-off between reaction time and mobile data; heartbeat and keepalive apply while the portal sets nothing for the kind of link of the asset, see above |
| | observation after update, start timeout | verification of a rollout |
| | backup before every update | only disable for tests |
| Position | position for the fleet management | off by default. *From the system settings*: latitude and longitude of ioBroker (a fixed place). *From states*: read with every heartbeat, e.g. of a router with GPS; the latitude and the longitude in two states, or both in one (`48.1374, 11.5755`, JSON `{"lat", "lon"}`, GeoJSON). The fleet management shows the asset on a map and keeps each position as long as the other operating values (30 days by default) for the route. Switched off again, it deletes the position and the route with the next heartbeat, and positions measured but not sent yet are not sent; a GPS without fix keeps the last position. With settings of the portal for the kind of link, positions are measured as often as set there, see above |
| Remote access | allow admin, allow vis-2 | whether the fleet manager may open the interface remotely (both allowed by default) |
| | allow the console | a shell on this system for the fleet manager (off by default, Linux only) |
| | allow ETS to reach the KNX gateway, KNX/IP gateway, connection | KNX for ETS (off by default), see above; the gateway as IP or host with `:port`, empty: from the adapter knx or openknx |
| | allow devices in the network to be reached, allowed networks, allowed ports | devices in the network (off by default), see above; networks as `192.168.0.0/24` or single addresses, ports as `102, 10005` |
| | web interfaces in the network | table of name and `IP:port` (empty by default), see above, e.g. `Router`, `192.168.0.1` |
| | allow the AI access, user, write states, change objects | the MCP server of ioBroker for an AI of the fleet manager (off by default; reading only unless allowed), see above |

## States

| State | Meaning |
| --- | --- |
| `info.connection` | connected to the beekeeper broker |
| `info.status` | readable status, including the reason of a rejection |
| `info.deviceId`, `info.assetId` | identity assigned by the server |
| `info.mode`, `info.profile`, `info.onTarget` | managed/self, desired profile, system matches it |
| `job.state`, `job.detail`, `job.steps` | current or last job |
| `control.halted` | emergency stop of the fleet is active |
| `control.refresh`, `control.check` | buttons: send inventory, check desired state now |
| `offline.state`, `offline.detail`, `offline.id`, `offline.profile` | update folder on a USB stick: what the agent does with it (checked, copying, ready to pull, running, done, failed) |
| `info.remoteAccess`, `info.remoteAccessBy` | remote access or AI access running now, and by whom with which purpose (`keiner` if none; scripts should use `info.remoteAccess`) |

Files in `iobroker-data/bee.0/`: `device.json` (certificate and key, mode 0600), `desired.json`, `job.json`, `runner.json`, `runner.log` (complete CLI output of all jobs), `tunnels.json` (running remote access sessions, resumed after a restart), `samples.jsonl` (samples not sent yet, see above), and for an update of Node.js `node-update.sh` (copy of the script), `node-status.json`, `node-verdict.json` and `node-update.log` (complete output of the script); for an update of js-controller the same with `controller-`. From a USB stick: `offline.json` (what the agent did with which folder), `offline/<id>/` (the copy, removed after the job) and `stick/` (mount points of sticks the agent mounted itself); for the operating system `os-update.sh` (copy of the script), `os-status.json`, `os-update.log` (complete output of apt), `os-apt/` (the lists of apt while the script runs, removed afterwards) and `os-reboot.json` (a restart after the job, read and removed after it).

## Not in this version

Updates of js-controller and of the whole operating system as part of a job through the fleet over the network (from a USB stick only, see above; single packages with the command for OS updates), vis-2 project distribution, recording of console sessions, signed artifacts. See the concept of the beekeeper project.

## Development

```bash
npm install
npm run build
npm test          # unit tests of planner, preflight and diff
```

`src/lib/protocol.ts` and `src/lib/tunnel.ts` are shared with the server and must stay identical to `beekeeper-server/src/protocol.ts` and `beekeeper-server/src/tunnel.ts`.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.13.0 (2026-12-21)

- Offline update from a USB stick: the agent finds a signed folder of the fleet management (mounting the stick read-only if needed), copies what the system needs and runs the update from a local package source, also of Node.js and js-controller; over radio the stick releases the waiting profile
- Updates of the operating system from a USB stick: the inventory reports the Debian packages, holds and apt sources (once, then only changes); the job installs the newer packages of the stick right after the backup with `apt-get full-upgrade` from the source of the stick alone, after a simulation (nothing is removed, nothing changes if a package is missing), and restarts the system after the job for a new kernel if the stick allows it
- Vendor repository: if the portal switches it on for the group, the agent keeps the repository of the vendor as the first row of the repositories in admin, active and with priority over stable and beta, and removes it again when it is switched off

### 0.12.0 (2026-12-06)

- A profile may keep or remove the adapters that are not in it (desired state `others`): the agent then no longer reports them as installed by the owner
- The fleet management can read and change the configuration of instances (command `config`), for links where admin is too slow: secrets stay on the device, and the settings of bee only the owner changes
- Slow links: the agent measures as often and sends as rarely as the portal sets it for the kind of link of the asset (normal, mobile, radio), keeps the samples in a file until the broker has them and sends them packed; without these settings nothing changes
- Own values: states of the owner (tab Own values) the fleet management records and shows in the portal
- Every state message reports the bytes of the agent and of the system since the one before
- MQTT reconnects resume the TLS session (short handshake), and a new keepalive from the portal reconnects without losing a message

### 0.11.0 (2026-11-29)

- Position for the map of the fleet management, if the owner allows it (tab Position): from the system settings of ioBroker or from states, e.g. of a router with GPS

### 0.10.0 (2026-11-28)

- The heartbeat reports the use of the CPU: all cores together, the mean since the heartbeat before

### 0.9.0 (2026-11-28)

- With the fleet backup on, an update of Node.js asks the fleet management for a fleet backup right before it and starts after the upload; without one, the rule for a recent backup outside the device holds as before

### 0.8.0 (2026-11-28)

- Restore of a fleet backup from the portal, also onto a new device after a swap: download, check and decrypt on the device, a backup of the state of now, `iobroker restore` in a systemd unit of its own with the installed software kept, the settings of bee kept, and back to the state before if the agent does not come back

### 0.7.0 (2026-11-28)

- Fleet backup: once a day `iobroker backup`, encrypted on the device and uploaded straight into the storage of the fleet management, only when the configuration changed (hash of objects, `iobroker.json` and files, without states); a current fleet backup counts as backup outside the device for the Node.js update

## License

Copyright (c) 2026 ioSofting GmbH <iosofting@gmail.com>

Licensed under [CC BY-NC-ND 4.0](https://github.com/ioSofting/ioBroker.bee/blob/main/LICENSE) (Creative Commons Attribution-NonCommercial-NoDerivatives 4.0
International). Commercial use, in particular with the fleet management [Beekeeper](https://beekeeper.one), needs a contract
with ioSofting GmbH.
---
chapters: {"pages":{"en/adapterref/iobroker.winctrl/README.md":{"title":{"en":"ioBroker.winctrl"},"content":"en/adapterref/iobroker.winctrl/README.md"},"en/adapterref/iobroker.winctrl/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.winctrl/DEVELOPMENT.md"}}}
---
# ioBroker.winctrl

Control Windows PCs from ioBroker through the separate WinCtrl Windows companion application.

This adapter sends configured action triggers to the companion's HTTP command server.
The Windows companion executes the action and returns its result to ioBroker.
Actions may contain Windows-side Blockly plans, for example to start an application,
control a window, send keyboard input or operate a media player.

One adapter instance can control several Windows PCs. Each PC has its own address,
port, token and data points.

## Project status

The current release is 0.2.5. The matching Windows companion is listed on the
[companion releases page](https://github.com/ZockerFloh7/winctrl-companion/releases).

## Requirements

- Node.js 22.19.0 or newer, as declared by this adapter's package.json.
- An ioBroker installation compatible with the adapter's dependencies.
- Install the Windows companion application from the [companion releases page](https://github.com/ZockerFloh7/winctrl-companion/releases) (WinCtrl Companion 0.1.2 or newer for PC search).
- Network access from the ioBroker host to the command-server port of each PC.
- A configured command-server token on each PC.

The adapter may run on a different machine from the Windows PCs, including an ioBroker
container. Configure each PC's reachable IP address or hostname; do not use
127.0.0.1 unless the command server is actually reachable through the adapter host's
loopback interface.

## Prepare a Windows companion

Do this on every PC:

1. Install and start the compatible WinCtrl Windows application.
2. Configure its command-server address, port and a new authentication token.
3. Create an action and assign a trigger such as /netflix.
4. Enable the action. Disabled actions cannot be invoked by their HTTP trigger.
5. If the companion's IP whitelist is enabled, allow the source IP seen for your
   ioBroker host. Token authentication remains necessary.
6. Test the Windows action locally before triggering it from ioBroker.

Desktop automation requires the appropriate interactive Windows session. Actions may
not work as expected on a locked desktop, secure prompts or applications with different
privilege levels. Validate each action on the intended Windows PC.

## Install the adapter

For a locally built development package:

1. Run npm pack in the adapter source directory.
2. Install the resulting .tgz file through the ioBroker Admin custom-source file installer.
3. Create an instance.

Do not install the Windows application's update ZIP as an ioBroker adapter package.

## Add a PC

The PCs are added in the ioBroker **Device Manager** tab ("Devices"), not in the instance
settings. Open the devices tab, expand the winctrl instance and press **Add PC**.

| Field | Meaning |
| --- | --- |
| Name | Name shown in ioBroker and used for the data point prefix |
| IP address or hostname | Windows PC address, without http://, port or path |
| Port | Command-server TCP port; default 8085 |
| Token | The exact token configured in the Windows companion |

### Search PCs in the network

Press **Search PCs** in the devices tab instead of **Add PC**. The adapter first asks
for a network. Enter your LAN network, for example `192.168.2` or `192.168.2.0/24`.
The adapter then sends a UDP probe directly to each address in that network and lists
every WinCtrl companion that answers. The search dialog also has a **Search port
(UDP)** field. It defaults to 8085 and is remembered with the network. Use a different
port only when the search answers on another UDP port, for example through a Docker
port mapping. The companion always listens on UDP port 8085 inside Windows.
Pick a PC from the list, enter its token and optionally a name. Leave the name field
empty to use the PC name from the answer. Address and port come from the answer. The
last network and search port are remembered.

Leave the network field empty to use a broadcast search instead. Broadcast only works
when the ioBroker host is in the same network segment. With bridge networking in Docker,
enter your LAN network; the direct (unicast) scan works through the Docker NAT, and no
host networking or UDP port mapping is needed.

The search needs:

- WinCtrl Companion 0.1.2 or newer (UDP discovery, command server bound to 0.0.0.0),
- inbound UDP port 8085 allowed in Windows Firewall on the PC (the installer rule in
  WinCtrl Companion 0.1.3 or newer covers all network profiles; older installers cover
  private and domain networks only),
- for the scan: the LAN network entered in the search dialog (one /24 or a smaller range;
  up to 1024 addresses per search).

The answer contains only the computer name, the command-server port and the companion
version. The token is never sent by the search; you always enter it by hand. If the
command server is bound to 127.0.0.1, discovery is off and the PC must be added by hand.

Each row in the device list shows the connection state. The actions on a row are
**Fetch the last screenshot**, **Edit settings** and **Remove**. Removing a PC deletes its
data points and its stored screenshot.

The device list is stored in the state `winctrl.0.devices`. The name becomes the data
point prefix: a PC named `Office` gets the data points `winctrl.0.office.*`. Renaming is
not possible after adding; add a new PC and remove the old one instead.

### Update from 0.0.x

Older versions stored one PC in the instance settings. On the first start, the adapter
moves this PC into the device list. The old data points `winctrl.0.command` and so on
are no longer used; scripts must use the new paths, for example
`winctrl.0.<pc>.command`.

## Data points

Every PC has its own set. Replace winctrl.0 with your instance ID and `office` with the
device name, in lower case letters with underscores instead of spaces.

| Data point | Type | Writable | Meaning |
| --- | --- | --- | --- |
| info.connection | boolean | no | true while at least one configured PC answers the connection check |
| office.command | string | yes | Action trigger to execute, e.g. netflix, /media/pause or /text_einfuegen?text=Hallo%20Welt |
| office.status | number | no | 0 = failed, 1 = request running, 2 = success |
| office.response | string | no | Action return value on success, otherwise a diagnostic message |
| office.httpStatus | number | no | HTTP response code; 0 if no response code was recorded |
| office.lastError | string | no | Last execution error; cleared when a new execution starts |
| office.lastCommand | string | no | Last normalized trigger prepared for sending |
| office.info.connection | boolean | no | Last observed reachability/authentication result |
| office.screenshot.fetch | boolean (button) | yes | Fetch the last screenshot from this PC now |
| office.screenshot.file | string | no | Stored screenshot in the ioBroker file storage, e.g. winctrl.0/office.png |
| office.screenshot.time | number | no | Capture time of the stored screenshot (ms since epoch) |
| office.screenshot.error | string | no | Last screenshot fetch error; empty after a successful fetch |

httpStatus = 0 can also occur before a request is sent, for example when trigger validation
fails. It is not exclusively a network-timeout indicator.

## Execute an action

Write a trigger to the command data point of the PC with ack=false.

Example using the ioBroker JavaScript adapter:

```javascript
setState('winctrl.0.office.command', 'netflix', false);
```

The adapter normalizes the trigger to /netflix. It sets status to 1 while waiting
for the HTTP response, then sets status to 2 on success or 0 on failure.
Read response for the action's returned string. An explicitly returned empty string
remains empty and is not replaced with OK.

Use the Windows companion's return-value block to provide a result from its Blockly plan.
Writing a command is an execution request; the acknowledged command value is not proof
that the action succeeded. Inspect status, response and lastError.

### Pass parameters

Append parameters as a query string to the trigger:

```javascript
setState('winctrl.0.office.command', '/text_einfuegen?text=Hallo%20Welt', false);
```

In the Windows action, read each value with the companion's "Parameter" block and the
same name, for example `text`. The companion parses the query string; see its README
for details. The normalized trigger with the parameters is stored in `lastCommand`.

The path part follows the same rules as before: letters, digits, `/`, `-` and `_`.
`/ping` and `/screenshot/last` remain reserved, also with parameters.

The adapter sends the query string to the companion. Spaces and non-ASCII letters
work as written in the middle of a value. Encode values with `encodeURIComponent`
when they contain `&`, `#`, `%` or spaces at the start or end:

```javascript
const text = 'Hallo & Grüße';
setState('winctrl.0.office.command', `/text_einfuegen?text=${encodeURIComponent(text)}`, false);
```

## Screenshots

Requires WinCtrl Companion 0.0.4 or newer, with the "Screenshot speichern" block and the
/screenshot/last endpoint. Older companions answer with "does not support screenshots";
update the companion on the PC in that case.

1. Create a Windows action, e.g. with the trigger screenshot, that uses the block
   "Screenshot speichern".
2. Execute it as usual:

```javascript
setState('winctrl.0.office.command', 'screenshot', false);
```

When the action has saved a new screenshot, the companion reports this in its response.
The adapter then fetches the image from /screenshot/last and stores it in the ioBroker
file storage as winctrl.0/office.png (.jpg or .bmp depending on the format chosen on the
PC). This happens before status becomes 2, so the file is already updated when a script
reacts to status = 2. screenshot.file and screenshot.time are updated afterwards.

Press screenshot.fetch or use the device manager action to fetch the last screenshot
manually, e.g. after restarting the adapter. Fetch errors are reported in
screenshot.error and do not change the result of the action itself.

Reading the image in a JavaScript adapter script:

```javascript
on({ id: 'winctrl.0.office.screenshot.time', change: 'any' }, () => {
    const file = getState('winctrl.0.office.screenshot.file').val; // e.g. winctrl.0/office.png
    const [id, ...rest] = file.split('/');
    readFile(id, rest.join('/'), (error, data) => {
        if (error) {
            return log(`Screenshot: ${error}`, 'warn');
        }
        log(`Screenshot: ${data.length} bytes`);
    });
});
```

The image is always overwritten; only the last screenshot of each PC is kept. Fetches time
out after 30 seconds, and images larger than 50 MB are rejected. /screenshot/last is
reserved and cannot be submitted as a command.

## Execution behavior and limits

- Execution requests have a fixed 600-second timeout, including reading the response body.
- This limit also applies to otherwise healthy long-running Windows actions.
- A timeout or adapter shutdown does not guarantee that a Windows action has stopped.
- Failed requests are not retried automatically, to avoid duplicate execution.
- One execution request is handled at a time per PC. Commands for the same PC received
  while busy are rejected with a log warning, not queued. Other PCs are not affected.
- Do not use a rejected additional command to infer a result from the active request's
  data points: those data points still describe the active request.
- A Windows busy response (HTTP 409) fails the new request because it was not started.
- status = 1 means that this adapter is waiting for a response. It is not independent
  confirmation of the Windows worker's current state.
- After restarting during an observed running request, the adapter reports that the
  previous result is unknown. It does not resume observing that Windows job.
- /ping is reserved for connection checks and cannot be submitted as a command.

## Connection monitoring

A connection check runs during startup and is scheduled every 30 seconds for each PC.
Its own timeout is 4 seconds. New checks are skipped while an execution request or
another ping of the same PC is active.

The companion should provide an authenticated /ping endpoint. The adapter recognizes its
Pong response. It also supports one specific legacy WinCtrl JSON 404 response for older
companions without a native ping endpoint; arbitrary HTTP 404 responses are not accepted.

The instance data point `info.connection` is true while at least one configured PC
answers the connection check. It is false when no PC answers or no PC is configured.

The PC data point `info.connection` is the latest observation, not a persistent
connection or a guarantee that the next action will succeed. An execution failure can
still leave it true when an authenticated WinCtrl response was received.

## Security

- HTTP is unencrypted: token and command traffic are not protected in transit.
- Use a trusted LAN or VPN; do not expose a command server through an Internet port forward.
- Use the companion's IP whitelist and appropriate Windows firewall rules.
- The device list, including each token, is stored in the state `winctrl.0.devices` in the
  ioBroker object database. ioBroker administrators and adapters with object access can
  read it. It is not encrypted. Protect ioBroker backups accordingly, or use a dedicated
  ioBroker user for the device manager.
- Rotate any token accidentally shared in a log, screenshot, repository or support request.
- Actions can start applications, send input and close windows. Review plans before enabling
  them. Closing windows may affect unsaved work.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| No PC in the device list | Add one in the device manager tab ("Devices"). |
| Search finds no PC | Check that the command server uses 0.0.0.0, the PC is in the same network, Windows Firewall allows UDP port 8085, and you entered the right network and search port. With bridge networking in Docker, enter your LAN network; broadcast does not work across Docker NAT. |
| HTTP 401 or 403 | Check both the token and the Windows companion's IP whitelist. The current adapter uses a generic authentication message for these response codes. |
| Unknown or disabled action | Check the trigger spelling and whether the Windows action is enabled. |
| HTTP 409 | Another Windows action is running; the new action was not started. |
| Request timeout | Check connectivity and action duration. The Windows action may still be running; do not blindly retry. |
| Invalid JSON response | Check the host, port and compatible companion protocol; ensure the request is reaching WinCtrl. |
| Window not found | Check the title and Windows session, or wait for the window before operating on it. |
| screenshot.error: companion does not support screenshots | Update the WinCtrl companion on the PC. |
| screenshot.error: no screenshot available | No action with the screenshot block has run on the PC yet. |

## Development

See [DEVELOPMENT.md](/#/docs/adapterref/iobroker.winctrl/DEVELOPMENT.md) for contributor information.

See the repository's issue tracker for bug reports. Never include tokens in reports.

## Changelog
### 0.2.5

- (ZockerFloh7) Command data point supports trigger parameters, e.g. `/text_einfuegen?text=Hallo%20Welt`.
- (ZockerFloh7) PC search accepts a custom name and a custom UDP search port.
- (ZockerFloh7) Added unit tests for the PC search flow and device data point creation.

### 0.2.4

- (ZockerFloh7) PC search now uses the adapter's own timers. Documentation for PC search with Docker and Windows Firewall is corrected.

### 0.2.3

- (ZockerFloh7) PC search can be started again without changing the remembered network.

### 0.2.2

- (ZockerFloh7) Instance connection state: `info.connection` is now true while at least one configured PC answers.

### 0.2.1

- (ZockerFloh7) PC search without broadcast: enter a network (for example 192.168.2) in the search dialog. The adapter then queries each address directly over UDP. This also works when ioBroker runs in Docker with bridge networking. The last network is remembered.

### 0.2.0

- (ZockerFloh7) Search PCs in the local network: the device manager sends a UDP probe on port 8085, lists every WinCtrl companion that answers and adds the selected PC. The token is still entered by hand. Requires WinCtrl Companion 0.1.2 or newer, a command server on 0.0.0.0 and inbound UDP port 8085 in Windows Firewall.

### 0.1.0

- (ZockerFloh7) Multiple Windows PCs per instance: add, edit and remove PCs in the device manager. Each PC gets its own data points and its own screenshot file. The PC from the old instance settings is taken over automatically.

### 0.0.7

- (ZockerFloh7) Compact mode is supported (`common.compact: true`). The adapter can run inside the js-controller process and needs less memory.

### 0.0.6

- (GermanBluefox) Screenshots: fetched automatically after an action that took one, or manually with screenshot.fetch, and stored in the ioBroker file storage. This requires WinCtrl Companion 0.0.4 or newer; older companions answer with "does not support screenshots".
- (@GermanBluefox) The port of the Windows client (`native.port`) is no longer listed by js-controller 8 as a port used by the instance (`common.declareUsedResources: false`)

### 0.0.5

- (ZockerFloh7) Translated state names, descriptions and log messages to English.
- (ZockerFloh7) Moved development notes to DEVELOPMENT.md.
- (ZockerFloh7) Fixed responsive widths in the admin configuration.

### 0.0.4

- (ZockerFloh7) Updated dependencies, metadata and CI configuration for ioBroker repository submission.
- (ZockerFloh7) Configured npm trusted publishing.

### 0.0.3 — public test release

- Token-authenticated HTTP action requests.
- Execution status and returned values.
- Connection monitoring and separate HTTP/error diagnostic data points.
- Fixed execution-request timeout and basic automated checks.

Older entries can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 ZockerFloh7 <zockerfloh7@posteo.de>

See [LICENSE](https://github.com/ZockerFloh7/ioBroker.winctrl/blob/main/LICENSE) for the full license text.
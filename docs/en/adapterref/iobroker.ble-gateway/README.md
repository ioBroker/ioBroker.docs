<img src="admin/ble-gateway.png" width="100" />

# ioBroker.ble-gateway

A central BLE gateway for ioBroker. Exactly **one** controller can be owned per process, so this adapter owns the Bluetooth (HCI) controller, scans passively, and **shares BLE advertisement packets** with any number of other adapters over the ioBroker message bus.

Other adapters subscribe with a packet filter (MAC, service UUID, name prefix, manufacturer id), receive matching advertisements as `blePacket` messages, and unsubscribe on stop. **No controller is opened until the first adapter subscribes.**

## How it works

```
  some-adapter.0 ──subscribe{macs:[…]}──▶ ┌───────────────┐
  other-adapter.0 ─subscribe{uuid:[…]}──▶ │ ble-gateway.0 │──noble──▶ HCI controller
                                           │ owns the BLE  │   (passive scan)
  some-adapter.0  ◀──── 'blePacket' ────── │   controller  │
  other-adapter.0 ◀──── 'blePacket' ────── └───────────────┘
```

- First subscription → controller is opened and continuous scanning starts.
- Last subscription gone → scanning stops (controller goes idle).
- If a subscriber dies without unsubscribing, the gateway notices via its
  `system.adapter.<id>.alive` state and drops its subscriptions automatically.
- If the controller drops off (USB dongles sometimes re-enumerate after a
  firmware hang, often under a new `hciX`) and is not back within 15 s, the
  gateway restarts itself and opens the controller by its MAC again. Clients
  re-subscribe automatically.
- If the scan delivers no advertisement for 60 s, only the scan is restarted,
  and less and less often while nothing is heard (at most every 15 minutes): a
  place with few devices is no error. The gateway restarts itself only if the
  controller refuses to scan again after such a restart, or does not answer it.

- Adapters that need to **talk** to a device (connect, read, write, notify) use
  the [GATT proxy](#gatt-proxy): the gateway holds the connection on their
  behalf. Connects run one at a time. The scan pauses once per GATT session
  (several connects in a row share one pause) and resumes 1.5 s after the last
  connection closed — or after 15 s at the latest, so long-lived connections do
  not starve the advertisement subscribers. Toggling the scan around every
  single connect made cheap USB controllers (Realtek RTL8761B) crash.

## Configuration

On the **Main settings** tab choose the **Bluetooth adapter** by MAC address
(BD_ADDR — stable across reboots, unlike the `hciX` numbering), or **None** to
use only remote radios and receivers of other adapters (see below) — then the
gateway needs no Bluetooth on the host at all. The **Diagnostics** tab offers a one-shot scan to verify the
controller and a status button showing active subscriptions and radios.

On Linux, **Enable persistent BLE bonding** is an explicit opt-in (off by
default). With it off, the gateway keeps its existing in-process Bluetooth
controller and does not advertise the `gattBonding` capability. Enable it only
if a subscribing adapter needs Bluetooth pairing. It runs the local raw HCI
controller in an isolated worker so BlueZ can temporarily take over for an
authorized pairing request. It does not affect remote radios.

## Remote radios

An app can scan for the gateway: ioBroker.visu for Android does it while it is
connected locally. Its advertisements reach the subscribers like those of the
own controller, with `radio` naming where they came from (`"local"` for the own
controller). The app talks to the gateway through the socket of the web adapter
it is logged in to — no port, login or certificate of its own:

```
  app ── clientSubscribe('ble-gateway.0', 'radio', hello) ──▶ web.0 ──▶ js-controller ──▶ uiClientSubscribe
      ◀─ { accepted: true, heartbeat: 60000, token, radioId } ───────────
  app ── the same clientSubscribe every heartbeat / 3 ──▶ (answered by js-controller: "clientSubscribe")
  app ── sendTo('ble-gateway.0', 'radio:advertisements', { token, items }) ──▶
      ◀─ { ok: true, accepted, rejected } | { error, code: 'UNREGISTERED' | 'INVALID_PAYLOAD' }
  ble-gateway.0 ── sendToUI({ clientId, data: { op: 'bye', … } }) ──▶ app (socket event im)
```

- `hello` is `{ id, name?, device?, app? }`; `id` is the radio's stable id
  (1–64 letters, digits, `_`, `-`, not `local`). Every app arrives as `web.N`,
  so the `token` says which radio a message is from.
- An item is `{ address, rssi, addressType?, connectable?, data }`, `data` the
  raw AD structures in base64 (advertisement and scan response concatenated) —
  the item of ioBroker.ble's `gateway:advertisements`. At most 500 per message.
- js-controller handles the subscription for the adapter: the first
  `clientSubscribe` of a socket reaches the gateway, which answers with the
  token; the renewals every `heartbeat / 3` are answered by js-controller
  itself, without a result (the socket hands the app the bare string
  `"clientSubscribe"`), and only restart its heartbeat timer — the token stays
  good. A radio goes when its socket closes, when it unsubscribes, and when a
  heartbeat passes without a renewal. `UNREGISTERED` means: register again
  (the gateway was restarted); a socket that gets the bare string to its first
  registration unsubscribes and subscribes again.
- `radios.<id>.connected` shows each radio, `info.radios` how many are
  connected. With **None**, `info.connection` is true while at least one is.

### GATT through a remote radio

A radio can connect devices for the gateway too — the commands of the
[GATT proxy](#gatt-proxy) then run on the tablet. Two sides have to agree:

- the app offers it: its `hello` carries `gatt: true`, a `key` (16–128 letters,
  digits, `_`, `-`; the app's own secret, made once), `maxConnections`
  (1–16, default 4) and, if it knows the operation of that name,
  `writeAndSubscribe: true` (0.4.0, see below);
- the user of the gateway allows it: `radios.<id>.allowGatt` (created with the
  radio, `false` at first). The gateway keeps a hash of the key in the radio's
  object; a radio that registers under the same id with another key loses the
  approval again, so a second device that takes over the id gets nothing.

`gattConnect` picks who connects: `radio: "local"` or the id of a radio, or,
without `radio`, by what was heard in the last 30 s — the own controller if it
heard the device, unless an allowed radio heard it at least 10 dB louder; else
the radio that heard it loudest; else the own controller as before. A tablet is
the less dependable link, so the devices the host reaches stay on the host.
Without a controller of its own the gateway waits up to `discoverTimeoutMs` for
an allowed radio to hear the device. The answer names it in
`radio`; `getStatus` lists every connection with its `radio`. The radio's link
works like the own one — the owner gets `gattNotify` and `gattDisconnected` the
same way, and the gateway closes a radio's connections when the radio goes, when
`allowGatt` is withdrawn and when their owner stops.

Between gateway and app, through the same socket:

```
  ble-gateway.0 ── sendToUI({ op: 'connect', req, address, connectTimeoutMs, mtu? }) ──▶ app
  ble-gateway.0 ── sendToUI({ op: 'write' | 'subscribe' | …, req, conn, characteristic, service?, … }) ──▶ app
  app ── sendTo('ble-gateway.0', 'radio:result', { token, req, ok: true, conn?, characteristics?, mtu?, data?, descriptors? }) ──▶
      or { token, req, error }       ◀─ { ok: true } | { error, code: 'STALE' } (nothing waits for it any more)
  app ── sendTo('ble-gateway.0', 'radio:notify', { token, conn, service, characteristic, data }) ──▶
  app ── sendTo('ble-gateway.0', 'radio:disconnected', { token, conn, reason }) ──▶
  ble-gateway.0 ── sendToUI({ op: 'gatt', allowed }) ──▶ app            allowGatt changed
```

**`writeAndSubscribe`** (0.4.0) is what Matter devices need. It is one operation:

```
  { op: 'writeAndSubscribe', req, conn, characteristic, service?, data /* HEX */, withoutResponse: false,
    subscribeCharacteristic, subscribeService? }
```

The app writes `data` to `characteristic`, waits for the write response, enables
the notifications or indications of `subscribeCharacteristic` at once and then
answers with one `radio:result`. It does not ask the gateway in between. On
Android: `writeCharacteristic`, in `onCharacteristicWrite` without delay
`setCharacteristicNotification(…, true)` and `writeDescriptor` of `2902`
(`ENABLE_INDICATION_VALUE` where the characteristic only indicates), in
`onDescriptorWrite` the result. Values may come before that and are sent as
`radio:notify` right away. The gateway sends the operation only to an app that
said `writeAndSubscribe: true`; it does not replace it by a write and a
subscribe.

`conn` is the app's number of a connection, `req` the gateway's number of a
request; `gattAllowed` in the answer to the registration says whether the
radio may connect devices at that moment. An app that gets `STALE` to the
result of a `connect` drops the link it made.

## Receivers of other adapters

An adapter that receives advertisements through hardware of its own — ESPHome
Bluetooth proxies, Shelly devices — can deliver them to the gateway with
`gateway:advertisements`:

```js
sendTo('ble-gateway.0', 'gateway:advertisements', {
    gatewayId: 'proxy-og',              // the receiver within your instance: 1–64 letters, digits, "_", "-", "."
    items: [{                           // at most 500
        address: 'a4:c1:38:12:34:56',
        addressType: 'public',          // or 'random' or 'unknown' (default)
        rssi: -67,
        data: '<base64>',               // raw AD structures, optionally followed by those of the scan response
        connectable: true               // optional
    }]
}, res => console.log(res));
// { ok: true, accepted: 1, rejected: 0 }     rejected = invalid items, skipped
// { error: '…', code: 'INVALID_PAYLOAD' }    nothing was taken
```

- There is no registration: a receiver exists from its first message on. Its
  name is `<instance>:<gatewayId>`, e.g. `esphome.0:proxy-og`; subscribers find
  it in `radio`.
- Send `items: []` when nothing was received for a while (every 30 s is fine):
  a receiver without a message for 60 s is offline. When its instance stops, it
  is offline at once.
- `gateways.<id>.connected` shows each receiver. In the object id `.` and `:`
  become `_` (`esphome_0_proxy-og`); a `gatewayId` with `_` or unusual dots gets
  a hash appended, so that `a.b` and `a_b` do not share an object. The channel's
  name is the full id. `getStatus` lists the receivers in `gateways`, with the
  number of `advertisements` and `duplicates`.
- A packet that several receivers hear is delivered once, see
  [below](#receiving-packets--blepacket-gateway--your-adapter).
- These receivers do not connect devices (GATT) yet.

## Message protocol (for adapter authors)

Send these from your adapter with `this.sendTo('ble-gateway.0', command, payload, cb)`.

### `subscribe`
```js
sendTo('ble-gateway.0', 'subscribe', {
    subscriptionId: 'sensors',          // unique per subscriber; re-using replaces
    filter: {
        macs: ['aa:bb:cc:dd:ee:ff'],    // lowercased MACs (most common)
        serviceUuids: ['fff0'],         // any of these, advertised or as service data (short or long form)
        namePrefixes: ['Govee'],        // localName startsWith (case-insensitive)
        manufacturerId: 0x004c          // company id (first 2 bytes of mfg data, LE)
    },
    minIntervalMs: 0                    // optional throttle per address and company id; 0 = all
}, res => console.log(res));           // { ok: true, controller: {…} }
```
All filter criteria are AND-combined; within a list the match is OR. An empty
filter matches **every** device (a warning is logged).

The gateway registers the subscription before it waits for its Bluetooth
controller. When an `unsubscribe` or a new `subscribe` with the same id arrives
in that time, the answer is `{ error: 'Unsubscribed or replaced while subscribing' }`
and the subscription stays removed or replaced.

### `unsubscribe`
```js
sendTo('ble-gateway.0', 'unsubscribe', { subscriptionId: 'sensors' }); // one
sendTo('ble-gateway.0', 'unsubscribe', {});                            // all of mine
```

### `gattBondingStatus` (local Linux + BlueZ)

```js
sendTo('ble-gateway.0', 'gattBondingStatus', {address: 'aa:bb:cc:dd:ee:ff'}, result => console.log(result));
// {ok: true, paired: true, bonded: true}, or {error: '...', code: 'BONDING_UNAVAILABLE'}
```

This optional feature reads the operating system's pairing status on the selected
local controller using `busctl`. An unknown device, unavailable BlueZ service,
missing property, or inaccessible system bus is reported as unavailable, not
unpaired. It does not scan or connect to a device, pair it, or change settings.

### `gattBond` (optional local Linux + BlueZ)

```js
sendTo('ble-gateway.0', 'gattBond', {
    address: 'aa:bb:cc:dd:ee:ff',
    name: 'Exact advertised name', // optional
    confirm: true,
    allowTemporaryPairable: false, // true only when explicitly authorized by the user
}, result => console.log(result));
// {ok: true, paired: true, bonded: true, newlyBonded: true}
```

Check `getStatus.features` for `gattBonding` and enable persistent BLE bonding
in the gateway's Main settings if needed. This is not supported on remote
radios, HCI user-channel controllers, or hosts without the optional BlueZ D-Bus
dependency. The caller must receive a recent matching local advertisement and
obtain explicit user consent before requesting pairing. Existing persistent
bonds are returned without interruption or changes. New pairing is only possible
when no local GATT connections or pending local controller work exist, and BlueZ
has no external discovery or connection on that controller. Local passive scan
subscriptions remain registered but pause briefly while the isolated raw HCI
worker releases the controller; remote radios and suppliers continue unaffected.

Pairing uses a short-lived BlueZ agent scoped to exactly the selected peripheral.
There is no automatic pairing, default agent, sudo, removal of bonds, or WLAN
change. The temporary, bounded pairable window is only enabled when explicitly
requested, and the previous settings are restored. An unknown device is verified
by a fresh local BlueZ discovery. A successfully verified persistent bond is
reported as successful even if another BlueZ client starts scanning or connects
a different device during pairing. Once the gateway has verified its own
cleanup, it waits in the background for the controller to become idle and then
resumes local operation without interrupting the other client. Local
subscriptions are retained and remote radios remain available. If the local
controller is still waiting after approximately five minutes, the gateway logs
a warning explaining why local scanning and GATT are paused; automatic recovery
continues without interrupting other BlueZ clients.

If the gateway cannot verify teardown of its own pairing or worker, it reports
`BONDING_RECOVERY_REQUIRED` and keeps the local controller blocked until the host
is checked and the gateway restarted. Allow up to 120 seconds for the
request/reply. On an unsupported host or with bonding disabled, use the
operating system's Bluetooth tools explicitly.

### `getStatus`
```js
sendTo('ble-gateway.0', 'getStatus', null, res => console.log(res));
// { features: ['gattWriteAndSubscribe'], controller: {hciId, powerState, scanning}, subscribers, subscriptions: [...] }
// `features` (0.4.0): commands that older gateways do not know. They do not answer an unknown command.
```

### Receiving packets — `blePacket` (gateway → your adapter)
Implement a `message` handler in your adapter. Binary fields arrive as **HEX strings**:
```js
{
    subscriptionId: 'sensors',
    address: 'aa:bb:cc:dd:ee:ff',
    addressType: 'public',
    rssi: -67,
    ts: 1717000000000,
    radio: 'local',                            // or the id of the remote radio that heard it (0.3.0),
                                               // or 'esphome.0:proxy-og' for a receiver of another adapter
    receivers: [                               // all that heard the device in the last 30 s, strongest first
        { radio: 'esphome.0:proxy-og', rssi: -58, ts: 1717000000000 },
        { radio: 'local', rssi: -67, ts: 1717000000000 }
    ],
    connectable: true,
    localName: 'Govee_1234',
    txPowerLevel: -59,
    serviceUuids: ['fff0'],
    manufacturerData: '4c000215...',          // HEX
    serviceData: [{ uuid: 'fff0', data: '...' }] // data = HEX
}
```

**Several receivers, one packet**: the first copy is delivered at once; the same
packet from another receiver within 1 s is dropped. That holds for all receivers
alike — the own controller, remote radios and receivers of other adapters. The
signals are not lost: `receivers` of the next packet has them. A receiver that
hears a packet again delivers it again, because the device repeated it. Name,
UUIDs, service data and manufacturer data have to be equal. noble does not hand
out the bytes the own controller received, and adds what earlier packets of the
device said (e.g. the name). Where that makes a difference, the packet counts as
another one and goes out as well.

**Several manufacturer data blocks**: some devices send more than one, a Govee
H5075 its measurement and an iBeacon. Each block is delivered as a packet of its
own in `manufacturerData`, with everything else the advertisement says (name,
UUIDs, service data) in each of them. The own controller reports an advertisement
and its scan response one after the other for the same reason
(`NOBLE_REPORT_ALL_HCI_EVENTS` of noble). Only if both blocks are in the
advertisement itself, noble keeps just the last one.

## GATT proxy

Every connection belongs to the instance that opened it; only that instance can
use it, and the gateway closes all its connections when it stops (its `alive`
state turns false) or sends `unsubscribe {}`. Binary values are **HEX strings**,
UUIDs may be short (`fff1`) or long. Every command answers `{ ok: true, … }` or
`{ error: '…' }`.

| Command               | Payload                                                              | Answer                                                   |
|-----------------------|----------------------------------------------------------------------|----------------------------------------------------------|
| `gattConnect`         | `{ address, discoverTimeoutMs?, connectTimeoutMs?, mtu?, radio?, writeAndSubscribe? }` | `{ ok, connectionId, address, characteristics[], mtu, radio }` |
| `gattSubscribe`       | `{ connectionId, characteristic, service?, passive? }`               | `{ ok }`                                                 |
| `gattUnsubscribe`     | `{ connectionId, characteristic, service? }`                         | `{ ok }`                                                 |
| `gattWrite`           | `{ connectionId, characteristic, service?, data, withoutResponse? }` | `{ ok }`                                                 |
| `gattWriteAndSubscribe` | `{ connectionId, characteristic, service?, data, withoutResponse?, subscribeCharacteristic, subscribeService? }` | `{ ok }` |
| `gattRead`            | `{ connectionId, characteristic, service? }`                         | `{ ok, data }`                                           |
| `gattDescriptors`     | `{ connectionId, characteristic, service? }`                         | `{ ok, descriptors[] }`                                  |
| `gattReadDescriptor`  | `{ connectionId, characteristic, service?, descriptor }`             | `{ ok, data }`                                           |
| `gattWriteDescriptor` | `{ connectionId, characteristic, service?, descriptor, data }`       | `{ ok }`                                                 |
| `gattDisconnect`      | `{ connectionId }`                                                   | `{ ok }`                                                 |

- `gattConnect` waits until the device advertises (`discoverTimeoutMs`, default
  15 s), then connects (`connectTimeoutMs`, default 15 s) and discovers all
  services. `characteristics` lists `{ serviceUuid, uuid, properties }`.
  Allow about 45 s for the answer.
- **MTU**: `mtu` (23…517) is the ATT MTU to request, default 256. The link gets
  the smaller of it and the device's MTU; the answer's `mtu` reports the result.
  A `gattWrite` with `withoutResponse` carries at most `mtu - 3` bytes (longer
  data is refused); a longer write request is sent as a long write (prepared
  writes). Gateways before 0.2.0 do not report `mtu`.
- `service` is only needed when a characteristic UUID exists in several services.
- `passive: true` only listens to the notifications of the characteristic,
  without writing its CCCD — for devices that notify without one. A normal
  `gattSubscribe` on such a characteristic fails with
  `ATT error 0x0a (attribute not found)`, so a client can retry with `passive`.
- `gattWriteAndSubscribe` (0.4.0) writes, waits for the write response and then
  enables the notifications or indications of `subscribeCharacteristic`, all in
  one step next to the radio. Nothing gets in between, neither another command
  of the connection nor the message bus. Handshakes whose answer comes as an
  indication need that, such as Matter's BTP (write C1, subscribe C2): with two
  commands the device answers, or gives up, before the subscription is there. A
  value may arrive as `gattNotify` before the command is answered. Give
  `writeAndSubscribe: true` to `gattConnect` if the connection needs it: remote
  radios whose app cannot do it are passed over then.
- `gattDescriptors` lists the descriptor UUIDs of a characteristic (e.g.
  `["2902", "2901"]`); `descriptor` may be short or long.
- An error response of the device (e.g. *write not permitted*) fails the command
  at once with `ATT error 0x03 (write not permitted) on …`, instead of a timeout.
  If a device requires authentication, authorization or encryption, the local
  raw-HCI binding still attempts encryption and repeats the request as before.
  If a failed native connection later completes and is adopted by the local
  raw-HCI worker, an explicit MTU requested for that exact address is retained
  for a short window. The negotiated MTU is still limited by the peer.
  If link encryption cannot complete the operation, the original ATT error is reported
  instead of a generic timeout. A successful retry is not affected.
  Some devices require persistent Bluetooth pairing. Use the explicitly
  authorized `gattBond` feature when available, or pair the device through the
  operating system. The gateway does not initiate pairing automatically.
- If a late link that the gateway takes over was opened with a smaller MTU than `gattConnect`
  requests, the gateway closes it and connects once more. It keeps the link if
  the device itself is the limit, or if no `mtu` was given.

Pushed by the gateway to the owner (no answer expected):

```js
// notification of a subscribed characteristic
'gattNotify'       { connectionId, service, characteristic, data /* HEX */ }
// the link dropped without gattDisconnect (device out of range, ...)
'gattDisconnected' { connectionId, address, reason }
```

## Client helper

`src/lib/ble-gateway-client.ts` is a small, dependency-free helper you can **copy
into your own adapter**. It handles subscribe/unsubscribe, converts HEX back to
`Buffer`, and automatically re-subscribes if the gateway restarts (it watches
`system.adapter.ble-gateway.0.alive`, so `stateChange` must be forwarded to
`handleStateChange()`). If the gateway is not running yet, subscriptions are sent
as soon as it starts; open GATT connections are reported via `onDisconnect` when
it stops. An optional third constructor argument `onConnectionChange(connected)`
tells you when the gateway confirmed a subscription or went away.
Its timeouts run on the adapter's own `setTimeout`/`clearTimeout`, which
js-controller clears when the adapter stops; a mock adapter in your unit tests
needs these two methods as well.
Use one client per gateway in an adapter, and do not send `subscribe` to the
gateway yourself next to it: the gateway knows the subscriptions by adapter
instance, and the client unsubscribes every subscription it receives packets
for but does not know.

```ts
import { BleGatewayClient } from './lib/ble-gateway-client';

class MyAdapter extends Adapter {
    private ble = new BleGatewayClient(this);

    constructor(options) {
        super({ ...options,
            message:     obj         => { if (!this.ble.handleMessage(obj)) { /* your commands */ } },
            stateChange: (id, state) => this.ble.handleStateChange(id, state),
            unload:      cb          => this.ble.destroy().finally(cb),
            ready:       ()          => this.onReady(),
        });
    }

    async onReady() {
        await this.ble.subscribe('sensors', { macs: ['aa:bb:cc:dd:ee:ff'] }, packet => {
            this.log.info(`${packet.address} rssi=${packet.rssi} ${packet.manufacturerData?.toString('hex')}`);
        });
    }
}
```

GATT through the helper:

```ts
const conn = await this.ble.gattConnect('aa:bb:cc:dd:ee:ff', { mtu: 333 });
try {
    this.log.debug(`MTU ${conn.mtu}`); // e.g. 247 if the device offers no more
    await conn.subscribe('fff1', data => this.log.info(`notify ${data.toString('hex')}`));
    await conn.write('fff2', Buffer.from('0102', 'hex'));
    const value = await conn.read('2a19');
    const name = await conn.readDescriptor('fff1', '2901');
} finally {
    await conn.disconnect();
}
```

`conn.subscribe(characteristic, onData, { service, passive })` also takes the
service UUID as plain string, like before.

The helper also provides typed `gattBondingStatus(address)` and
`gattBond(address, options)` methods. Use them only for the selected local
device; a new bond requires a recent matching local advertisement and explicit
user consent. Unsupported gateways reject these operations with
`BONDING_UNAVAILABLE` without attempting pairing.

```ts
const status = await this.ble.gattBondingStatus('aa:bb:cc:dd:ee:ff');
if (!status.paired && !status.bonded && userConfirmedPairing) {
    await this.ble.gattBond('aa:bb:cc:dd:ee:ff', {
        confirm: true,
        allowTemporaryPairable: false,
    });
}
```

## States

| State                | Type    | Description                              |
|----------------------|---------|------------------------------------------|
| `info.connection`    | boolean | Bluetooth scanning, active GATT connection, or remote source with no local controller |
| `info.subscribers`   | number  | Number of subscribed adapters            |
| `info.subscriptions` | string  | JSON list of active subscriptions        |
| `info.connections`   | number  | Open GATT connections                    |
| `info.radios`        | number  | Connected remote radios                  |
| `radios.<id>.connected` | boolean | A remote radio is registered          |
| `radios.<id>.allowGatt` | boolean | The radio may connect devices (set by the user) |
| `gateways.<id>.connected` | boolean | A receiver of another adapter delivers advertisements |

## Requirements

- Linux with BlueZ (`apt install bluez libbluetooth-dev`) or macOS.
- Node.js ≥ 22.19.0.
- The adapter must be allowed to access the HCI socket (typically run as root or with `setcap`).

## Changelog
<!--
   Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**
-->
### 0.6.0 (2026-12-29)
* (@Voodoo2man) Added opt-in persistent BLE bonding for compatible clients on Linux, with automatic recovery after external Bluetooth activity and the existing in-process controller as the default. Preserved explicitly requested MTUs on late native connections.
* (@GermanBluefox) The adapter no longer restarts itself where few Bluetooth devices are around: a silent scan is restarted at growing intervals, and the adapter only if the controller refuses to scan or does not answer (#80)
* (@GermanBluefox) `gattConnect` connects once more if it takes over an open link with a smaller MTU than requested; before, long writes could fail, e.g. the handshake of an Easee charger (#81)
* (@GermanBluefox) A subscription without a filter is no longer logged as a warning, only at debug level (#83)

### 0.5.2 (2026-12-28)
* (@GermanBluefox) New logo: the adapter used the logo of the wattcycle adapter by mistake

### 0.5.1 (2026-12-27)
* (@Voodoo2man) Kept the connection indicator active during established GATT connections even without scanning.
* (@GermanBluefox) The connection indicator turns green again when a lost Bluetooth controller is back; before, it stayed red until the next subscription
* (@GermanBluefox) GATT on the own controller: a request is no longer sent twice when the link becomes encrypted while it is pending; the answers were then assigned to the wrong requests, and the service discovery listed characteristics under a wrong service (seen with an Easee charger)
* (@SimonFischer04) The own controller delivers an advertisement and its scan response separately; before, the manufacturer data of the scan response replaced the one of the advertisement (e.g. the measurement of a Govee H5075). Subscribers without `minIntervalMs` get two to three times as many packets; set it if you do not need every one

### 0.5.0 (2026-12-26)
* (GermanBluefox) `@stoprocent/bluetooth-hci-socket`, which is loaded directly to read the controller list, is declared as an optional dependency (#57)
* (@SimonFischer04) Other adapters (e.g. for ESPHome Bluetooth proxies) can deliver the advertisements they receive with `gateway:advertisements`. Subscribers get them with `blePacket.radio` = `<instance>:<gatewayId>`. New states `gateways.<id>.connected`
* (@SimonFischer04) A packet that several receivers hear (own controller, remote radios, receivers of other adapters) is delivered only once. `blePacket.receivers` has the signal of all of them
* (@SimonFischer04) An advertisement with several manufacturer data blocks (e.g. Govee H5075: measurement and iBeacon) is delivered as one `blePacket` per block; before, all but the last block were lost. `minIntervalMs` applies per address and company id, so one block does not hold back the other

### 0.4.1 (2026-12-22)
* (@Apollon77) Fixed a scan subscription that stayed active when the `unsubscribe` arrived while the `subscribe` waited for the Bluetooth controller
* (@Apollon77) Fixed a failed `subscribe` that put back a subscription whose own `subscribe` had not finished
* (@Apollon77) Fixed the client throwing on an invalid gateway message, and a subscription that kept sending packets after the client removed it

Older changes are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 bluefox <dogafox@gmail.com>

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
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
  firmware hang, often under a new `hciX`) and is not back within 15 s, or the
  scan stops delivering advertisements even after a restart of the scan, the
  gateway restarts itself and opens the controller by its MAC again. Clients
  re-subscribe automatically.

- Adapters that need to **talk** to a device (connect, read, write, notify) use
  the [GATT proxy](#gatt-proxy): the gateway holds the connection on their
  behalf. Connects run one at a time. The scan pauses once per GATT session
  (several connects in a row share one pause) and resumes 1.5 s after the last
  connection closed — or after 15 s at the latest, so long-lived connections do
  not starve the advertisement subscribers. Toggling the scan around every
  single connect made cheap USB controllers (Realtek RTL8761B) crash.

## Configuration

On the **Main settings** tab choose the **Bluetooth adapter** by MAC address
(BD_ADDR — stable across reboots, unlike the `hciX` numbering). The
**Diagnostics** tab offers a one-shot scan to verify the controller and a status
button showing active subscriptions.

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
    minIntervalMs: 0                    // optional throttle per address; 0 = all
}, res => console.log(res));           // { ok: true, controller: {…} }
```
All filter criteria are AND-combined; within a list the match is OR. An empty
filter matches **every** device (a warning is logged).

### `unsubscribe`
```js
sendTo('ble-gateway.0', 'unsubscribe', { subscriptionId: 'sensors' }); // one
sendTo('ble-gateway.0', 'unsubscribe', {});                            // all of mine
```

### `getStatus`
```js
sendTo('ble-gateway.0', 'getStatus', null, res => console.log(res));
// { controller: {hciId, powerState, scanning}, subscribers, subscriptions: [...] }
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
    connectable: true,
    localName: 'Govee_1234',
    txPowerLevel: -59,
    serviceUuids: ['fff0'],
    manufacturerData: '4c000215...',          // HEX
    serviceData: [{ uuid: 'fff0', data: '...' }] // data = HEX
}
```

## GATT proxy

Every connection belongs to the instance that opened it; only that instance can
use it, and the gateway closes all its connections when it stops (its `alive`
state turns false) or sends `unsubscribe {}`. Binary values are **HEX strings**,
UUIDs may be short (`fff1`) or long. Every command answers `{ ok: true, … }` or
`{ error: '…' }`.

| Command               | Payload                                                              | Answer                                                   |
|-----------------------|----------------------------------------------------------------------|----------------------------------------------------------|
| `gattConnect`         | `{ address, discoverTimeoutMs?, connectTimeoutMs?, mtu? }`           | `{ ok, connectionId, address, characteristics[], mtu }`  |
| `gattSubscribe`       | `{ connectionId, characteristic, service?, passive? }`               | `{ ok }`                                                 |
| `gattUnsubscribe`     | `{ connectionId, characteristic, service? }`                         | `{ ok }`                                                 |
| `gattWrite`           | `{ connectionId, characteristic, service?, data, withoutResponse? }` | `{ ok }`                                                 |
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
- `gattDescriptors` lists the descriptor UUIDs of a characteristic (e.g.
  `["2902", "2901"]`); `descriptor` may be short or long.
- An error response of the device (e.g. *write not permitted*) fails the command
  at once with `ATT error 0x03 (write not permitted) on …`, instead of a timeout.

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

## States

| State                | Type    | Description                              |
|----------------------|---------|------------------------------------------|
| `info.connection`    | boolean | Controller open and scanning             |
| `info.subscribers`   | number  | Number of subscribed adapters            |
| `info.subscriptions` | string  | JSON list of active subscriptions        |
| `info.connections`   | number  | Open GATT connections                    |

## Requirements

- Linux with BlueZ (`apt install bluez libbluetooth-dev`) or macOS.
- Node.js ≥ 22.19.0.
- The adapter must be allowed to access the HCI socket (typically run as root or with `setcap`).

## Changelog
<!--
   Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**
-->
### 0.2.1 (2026-12-02)
* (@GermanBluefox) The settings page is translated into all languages (the translation files held texts of another adapter)
* (@GermanBluefox) The controller is passed to noble directly instead of through the environment variable `NOBLE_HCI_DEVICE_ID`
* (@GermanBluefox) All timers run on the adapter's `setTimeout`/`setInterval`/`delay`, so js-controller clears them when the adapter stops. The client helper uses the adapter's `setTimeout`/`clearTimeout` too

### 0.2.0 (2026-12-02)
* (@GermanBluefox) GATT proxy: `gattConnect` accepts the MTU to request and reports the negotiated MTU, which is now the smaller of both sides (noble took the device's MTU, so larger writes were sent in one packet and long reads ended too early)
* (@GermanBluefox) GATT proxy: new commands `gattDescriptors`, `gattReadDescriptor` and `gattWriteDescriptor`, and `gattSubscribe` with `passive` for devices that notify without a CCCD
* (@GermanBluefox) GATT proxy: an error response of the device fails the command at once instead of after a timeout; an "Invalid PDU" response no longer blocks the connection, and a failed long write is cancelled instead of committing the parts already sent
* (@GermanBluefox) 16-bit UUIDs below 0x1000 are reported with leading zeros (`00ff` instead of `ff`)
* (@GermanBluefox) Name prefixes of a subscription filter are compared case-insensitively as documented; before, a prefix with capital letters (e.g. `Govee`) never matched

### 0.1.3 (2026-11-28)
* (@GermanBluefox) The Bluetooth controller is registered as used with js-controller 8, so other adapters (e.g. bluetooth-player) leave it alone. Controllers that other instances use are marked in the list and give a warning

### 0.1.2 (2026-11-23)
* (@GermanBluefox) Updated packages

### 0.1.1 (2026-11-23)
* (@GermanBluefox) Corrected the translations of the 0.1.0 release notes; releases are published to npm with trusted publishing now.

### 0.1.0 (2026-11-23)
* (@GermanBluefox) Initial version — passive advertisement gateway with message-based subscribe/unsubscribe.
* (@GermanBluefox) GATT proxy: other adapters can connect, read, write and receive notifications through the gateway.
* (@GermanBluefox) Fixed: the configured controller MAC was sometimes not found (HCI sockets were closed twice), and concurrent subscribers could start the scan twice.
* (@GermanBluefox) The gateway recovers by itself when the controller drops off or the scan stops delivering advertisements.
* (@GermanBluefox) Packets carry the `connectable` flag, and the `serviceUuids` filter also matches service data UUIDs (needed by the ble adapter).
* (GermanBluefox) Replaced the telegram project context in the Copilot instructions and fixed the duplicate-issue check of the Copilot template workflow (#51)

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
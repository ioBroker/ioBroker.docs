---
chapters: {"pages":{"en/adapterref/iobroker.espresense/README.md":{"title":{"en":"ioBroker.espresense"},"content":"en/adapterref/iobroker.espresense/README.md"},"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md":{"title":{"en":"Protocol nlui-ble, version 1"},"content":"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md"}}}
---
# Protocol nlui-ble, version 1

Specification for firmware that turns a device into a Bluetooth Low Energy receiver of the ioBroker adapter
[espresense](/#/adapters/espresense). It is written to be implemented from this file alone, by a person or by an AI.

- **Status:** experimental. Version 1 may still get optional fields; anything that breaks a device gets a new version.
- **Needs:** version 2.2.0 of the adapter or newer, with *Receivers with their own firmware* switched on in the tab
  *Advanced*. The NSPanels (Tasmota driver) speak the same protocol over their own connection.
- **Secured by tests:** every example, table of fields and test vector in this file is checked against the adapter by
  `src/lib/panel-protocol.test.ts`. A change of this file without a change of the adapter fails there, and the other way
  round.

The words MUST, SHOULD and MAY are meant as in RFC 2119.

## 1. Roles

| Role | Who | Does |
|---|---|---|
| **scanner** | the device with your firmware | listens to BLE advertising, counts and reports raw signal levels per address |
| **adapter** | ioBroker.espresense | decides which addresses are reported, recognises the devices behind them, filters, smooths, calculates distances and rooms |

The scanner never needs to know what a device is. It gets no keys. The keys of phones with changing addresses (iPhones)
come from enrolling them at an ESPresense node: an installation with scanners alone recognises only devices with a
fixed identity, e.g. beacons. If your firmware can identify devices itself, you do
not need this protocol: publish `espresense/devices/<device id>/<node>` as an ESPresense node does.

## 2. Transport

- MQTT 3.1.1, the broker the ESPresense nodes use (the one built into the adapter, or the user's). QoS 0 for everything.
  The last will is not a message of this protocol: it goes to the device's own topic (`info.lwt`) with any QoS, the
  adapter subscribes it with QoS 0.
- Topic: `nlui-ble/<id>/<kind>`. The prefix is fixed.
- `<id>`: exactly 12 lower case hex characters that never change for the device and are unique on the broker, usually
  the Wi-Fi MAC without separators. The adapter ignores every other form.
- Payload: compact JSON in UTF-8, **at most 1000 bytes per message** in both directions. What does not fit MUST be
  split into several messages of the same kind.
- A receiver MUST ignore fields it does not know. A scanner MUST NOT process a `cfg` with another `v` than 1.
- Exactly one adapter controls a scanner. Two controllers on one broker overwrite each other's `cfg`.

| Kind | Direction | Retained | When |
|---|---|---|---|
| `info` | scanner → adapter | yes | on every MQTT connection |
| `new` | scanner → adapter | no | an address needs a decision |
| `rssi` | scanner → adapter | no | every `iv` ms while there is something to report |
| `stat` | scanner → adapter | no | every 60 s, and at once when `on` changes |
| `cfg` | adapter → scanner | yes | at the start of the adapter, on changes, on a new connection |
| `rule` | adapter → scanner | no | decisions, asked for or not |

The scanner subscribes `nlui-ble/<id>/cfg` and `nlui-ble/<id>/rule`. With an access control list it needs write access
to its four kinds and read access to these two.

## 3. Common values

- **Address key `a`:** string of 13 characters: the BLE address as 12 lower case hex characters, most significant byte
  first (the order in which addresses are usually displayed), followed by one digit for the address type:
  `0` public, `1` random, `2` public identity, `3` random identity.
- **Epoch `e`:** positive integer assigned by the adapter, it only grows. A new epoch means: all decisions have to be
  asked for again.
- **RSSI:** integer in dBm as measured, without any correction.
- **Payload of a packet:** the AD structures as received, as lower case hex without separators: the advertising data,
  followed by the scan response if the scanner scans actively. At most 62 bytes.

## 4. Scanner to adapter

### 4.1 `info`

<!-- example:info -->
```json
{"v":1,"mac":"d8132a4b26cc","ip":"192.168.1.112","name":"Hall","model":"my-speaker","lwt":"speaker_hall/tele/LWT","fw":"1.0.0","boot":1734600000,"slots":128}
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `v` | integer | yes | version of the protocol, `1`. The adapter ignores a scanner with another value |
| `mac` | string | no | the `<id>` again, not evaluated |
| `name` | string | no | name of the device; the proposal for the name of its room |
| `ip` | string | no | IP address, only shown |
| `model` | string | no | kind of the device, at most 32 characters, shown as firmware of the receiver. The NSPanels send `drv` (version of their driver) instead and count as `nspanel` |
| `lwt` | string | no | full topic of the last will of the device. Its payloads MUST be exactly `Online` and `Offline` (as Tasmota). Without it an outage is noticed after 150 s without a message |
| `fw` | string | no | version of the firmware, only shown |
| `boot` | integer | no | any number that changes with every start of the device; lets the adapter notice a restart |
| `slots` | integer | no | size of the address table |
| `adv` | integer | no | `1`: the device can send its own beacon, see 8 |

### 4.2 `new`

<!-- example:new -->
```json
{"e":7,"d":[["4c11223344551",-67,"02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5"]]}
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `e` | integer | yes | epoch of the `cfg` in use |
| `d` | array | yes | entries `[a, rssi, payload]`: address key, level of this packet, payload of the packet |

Rules for the scanner:

1. An address is reported for the first time when at least `cfg.hits` packets were seen and at least one of them had
   `cfg.minrssi` or more.
2. Every new **form** (see 6) of an address is reported once, at most 4 forms per address and epoch, also after a
   decision was made.
3. Without a decision the scanner asks again after 5, 15 and 60 seconds, then every 5 minutes.
4. At most 10 entries per second over all addresses.

### 4.3 `rssi`

<!-- example:rssi -->
```json
{"e":7,"iv":1000,"d":[["4c11223344551",9,-67,120]]}
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `e` | integer | yes | epoch of the `cfg` in use |
| `iv` | integer | no | the interval in use in ms, default 1000 |
| `d` | array | yes | entries `[a, n, median, age]` |

| Entry | Type | Meaning |
|---|---|---|
| `a` | string | address key |
| `n` | integer | packets since the last report of this address |
| `median` | integer | median of their RSSI values in dBm. With an even number of values the mean of the two middle ones, rounded down (-67 and -68 give -68) |
| `age` | integer | milliseconds since the last packet, measured when the message is sent |

Rules for the scanner:

1. Only addresses with the decision *report* and at least one packet since their last report.
2. If `d` would be empty, nothing is sent.
3. Quiet mode: if the median differs by at most 2 dB from the last one reported for this address, the scanner MAY wait
   up to `cfg.quiet` ms; `n` and `median` then cover the whole time.
4. `n` counts all packets. The median MAY be taken from the latest of them only (the Tasmota driver keeps 32).
5. Readings collected while the MQTT connection was lost are dropped, not sent later with a larger `age`: `n` starts
   again with the connection.

### 4.4 `stat`

<!-- example:stat -->
```json
{"up":86400,"heap":92000,"adv":5321,"lost":0,"used":41,"rep":5,"on":1,"e":7}
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `up` | integer | no | seconds since the start. A value lower than the last one tells the adapter that the device restarted |
| `on` | integer | yes | `1` scanning, `0` not scanning (no `cfg`, `cfg.on` = 0, or paused by the device itself) |
| `heap` | integer | no | free memory in bytes |
| `adv` | integer | no | packets received since the last `stat` |
| `lost` | integer | no | packets dropped since the last `stat` |
| `used` | integer | no | slots of the address table in use |
| `rep` | integer | no | addresses with the decision *report* |
| `e` | integer | no | epoch of the `cfg` in use. Recommended: without it the adapter only knows that its `cfg` arrived when `new` or `rssi` comes |
| `tx` | integer | no | bursts of the own beacon the controller accepted since the last `stat`, see 8 |
| `win` | integer | no | share of the time in percent the scanner really listens, if it is not `cfg.win`. Not evaluated, for diagnosis |

## 5. Adapter to scanner

### 5.1 `cfg`

<!-- example:cfg -->
```json
{"v":1,"e":7,"on":1,"win":75,"iv":1000,"quiet":3000,"minrssi":-95,"hits":2,"forget":150}
```

<!-- table:cfg -->
| Field | Type | Default | Range | Meaning |
|---|---|---|---|---|
| `v` | integer | – | 1 | version of the protocol |
| `e` | integer | – | ≥ 1 | epoch |
| `on` | integer | 0 | 0/1 | `0` = do not scan |
| `win` | integer | 75 | 50–100 | share of the time in percent the scanner listens; a hint, see rule 5 |
| `iv` | integer | 1000 | 500–10000 | interval of the `rssi` messages in ms |
| `quiet` | integer | 3000 | `iv`–10000 | longest interval in quiet mode in ms |
| `minrssi` | integer | -95 | -100 to -40 | filter for new addresses in dBm |
| `hits` | integer | 2 | 1–10 | packets before a new address is reported |
| `forget` | integer | 150 | 30–3600 | forget an address after this many seconds without a packet |
| `adv` | integer | 0 | 0, 2–3600 | seconds between two beacons, `0` = do not send; only sent to a scanner with `info.adv` = 1 |

Rules for the scanner:

1. A missing field has its default. A value outside its range is limited to the range, not rejected.
2. **Without a `cfg` since its start the scanner MUST NOT scan.** It MUST NOT store `cfg` in flash: the broker delivers
   the retained message after every connection. A lost MQTT connection does not take the `cfg` away: the scanner keeps
   the last one until a new one arrives. A `cfg` with an empty payload (the retained message was deleted) counts as
   `on` = 0.
3. `cfg` with only `v`, `e` and `on` = 0 switches the scanner off.
4. A `cfg` with a new `e`: see 7.2.
5. `win` is a hint. A scanner MAY listen for a lower share if its radio needs it, e.g. a chip that shares one radio
   between Wi-Fi and BLE and loses packets above 50 %. It SHOULD then report the share it really uses as `stat.win`.

### 5.2 `rule`

<!-- example:rule -->
```json
{"e":7,"r":[["4c11223344551",1,0],["7a99887766551",0,3600]]}
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `e` | integer | yes | epoch these decisions belong to. The scanner MUST drop the whole message if it is not the epoch of its `cfg` |
| `r` | array | yes | entries `[a, action, ttl]` |

| Entry | Type | Meaning |
|---|---|---|
| `a` | string | address key |
| `action` | integer | `1` report, `0` ignore, `2` send all forms of this address once more (the decision stays as it is) |
| `ttl` | integer | seconds until the scanner asks again for this address; `0` = the decision holds as long as the address is known |

A later decision replaces an earlier one. The adapter MAY decide without being asked. A `rule` for an address the scanner
does not know is ignored.

## 6. The form of a packet

A device can send different packets in turn, e.g. an iBeacon and its name. The adapter needs to see each kind once, but
not every packet with a new counter in it. Two packets have the same form if the following is equal for all their AD
structures, in the order of the packet:

- the AD type, and
- for manufacturer data (`0xFF`): the company id and the byte after it (3 bytes); for an iBeacon (data starts with
  `4c 00 02 15`) the first 24 bytes instead: also UUID, major and minor, but not the power byte,
- for service data: the UUID, i.e. 2 bytes for `0x16`, 4 for `0x20`, 16 for `0x21`,
- for every other type nothing but the type.

A length of 0 ends the packet. A cut off packet is evaluated with what is left of it. How the scanner stores a form is
its own business, e.g. as a hash of these bytes.

Reference in JavaScript, `test/scanner-form.js`:

<!-- code:form -->
```js
function formOf(hex) {
    const bytes = Buffer.from(hex, 'hex');
    const parts = [];
    let pos = 0;
    while (pos + 1 < bytes.length && bytes[pos] !== 0) {
        // the length counts the type byte; a cut off packet ends with what is left
        const field = Math.min(bytes[pos], bytes.length - pos - 1);
        const type = bytes[pos + 1];
        const data = bytes.subarray(pos + 2, pos + 1 + field);
        let want = 0;
        if (type === 0xff) {
            // company id and the byte after it; for an iBeacon also UUID, major and minor, not the power byte
            const iBeacon = data.length >= 4 && data.subarray(0, 4).toString('hex') === '4c000215';
            want = iBeacon ? 24 : 3;
        } else if (type === 0x16) {
            want = 2; // service data, 16 bit UUID
        } else if (type === 0x20) {
            want = 4; // 32 bit UUID
        } else if (type === 0x21) {
            want = 16; // 128 bit UUID
        }
        parts.push(`${type.toString(16)}:${data.subarray(0, want).toString('hex')}`);
        pos += 1 + field;
    }
    return parts.join(' ');
}
```

Test vectors: `a` and `b` are payloads, `same` tells whether they have the same form.

<!-- vectors:form -->
```json
[
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002aa", "same": true, "why": "iBeacon: the power byte does not count"},
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeefe00010002c5", "same": false, "why": "iBeacon: another UUID"},
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeeff00030002c5", "same": false, "why": "iBeacon: another major"},
    {"a": "02011a1aff4c00021500112233445566778899aabbccddeeff00010002c5", "b": "02011a1aff4c00021500112233445566778899aabbccddeeff00010004c5", "same": false, "why": "iBeacon: another minor"},
    {"a": "02011a07ff4c0010050111", "b": "02011a07ff4c00100502ff", "same": true, "why": "manufacturer data: changing readings"},
    {"a": "02011a07ff4c0010050111", "b": "02011a07ff4c000c050111", "same": false, "why": "manufacturer data: the byte after the company id"},
    {"a": "05ff59000102", "b": "05ff5a000102", "same": false, "why": "manufacturer data: another company id"},
    {"a": "05161a180102", "b": "05161a180909", "same": true, "why": "service data, 16 bit UUID: changing readings"},
    {"a": "05161a180102", "b": "05161b180102", "same": false, "why": "service data: another 16 bit UUID"},
    {"a": "0720aabbccdd0102", "b": "0720aabbccdd0304", "same": true, "why": "service data, 32 bit UUID: changing readings"},
    {"a": "0720aabbccdd0102", "b": "0720aabbccde0102", "same": false, "why": "service data: another 32 bit UUID"},
    {"a": "122100112233445566778899aabbccddeeff01", "b": "122100112233445566778899aabbccddeeff02", "same": true, "why": "service data, 128 bit UUID: changing readings"},
    {"a": "122100112233445566778899aabbccddeeff01", "b": "122100112233445566778899aabbccddee0001", "same": false, "why": "service data: another 128 bit UUID"},
    {"a": "02011a0409414243", "b": "02011a0409444546", "same": true, "why": "a name counts only as its type"},
    {"a": "02011a0409414243", "b": "02011a", "same": false, "why": "one more AD structure"},
    {"a": "02011a", "b": "02011a0000", "same": true, "why": "a zero length ends the packet"},
    {"a": "1f", "b": "", "same": true, "why": "cut off: a length without a type"},
    {"a": "02ff", "b": "", "same": false, "why": "cut off: a type without data still counts"}
]
```

## 7. Behaviour of the scanner

### 7.1 States of the device

| State | Condition | Scans | Sends |
|---|---|---|---|
| no configuration | no `cfg` since the start of the device | no | `info`, `stat` with `on` 0 |
| off | `cfg.on` = 0, or a `cfg` with an empty payload | no | `info`, `stat` with `on` 0 |
| scanning | `cfg.on` = 1 | yes | `info`, `stat` with `on` 1, `new`, `rssi` |

On every MQTT connection: publish the last will state and `info`, subscribe `cfg` and `rule`. A restart empties the
address table; everything is asked again. Readings and questions collected before `cfg.on` = 0 arrived MAY still be
sent; the adapter evaluates them.

### 7.2 States of an address

| State | Entered by | The scanner |
|---|---|---|
| undecided | first packets passed the filter of 4.2 | asks with `new`, repeated as in 4.2, reports no `rssi` |
| report | `rule` with action 1 | reports `rssi` |
| ignore | `rule` with action 0 | reports nothing |

| Event | Effect |
|---|---|
| `ttl` of a decision ran out | the decision stays in effect, the address is asked again with `new` |
| `rule` with action 2 | all forms of the address are sent with `new` once more |
| `cfg` with a new epoch | every address keeps its decision for now and goes on being reported without a gap, but is asked again; `new` and `rssi` carry the new epoch at once. An address that gets no new decision keeps the old one and is asked again as in 4.2 |
| no packet for `cfg.forget` seconds | the address and its decision are forgotten |
| the table is full | replace ignored addresses first, then undecided ones, each time the one not seen for the longest time. An address with the decision *report* is never replaced by an undecided one |
| the MQTT connection is lost | the scanner goes on scanning with its `cfg` and its decisions. Readings of that time are dropped (4.3). With the new connection it MAY ask its open questions again at once |
| the adapter is offline | nothing changes: the scanner reports by its decisions and keeps asking at the slow rate |

## 8. Own beacon (optional)

A scanner that can also send announces `info.adv` = 1. If `cfg.adv` is greater than 0 and the scanner is scanning, it
sends every `cfg.adv` seconds (each interval varied by up to ±10 %, so that several devices do not send in step) a burst
of 3 advertising packets about 20 ms apart, or as close as the controller accepts (before Bluetooth 5.0 that is 100 ms):

- iBeacon format, not connectable, with the fixed public address of the device,
- UUID `6e6c7569-2d62-6c65-2d70-616e656c7631` for all devices,
- major = bytes 3 and 4 of `<id>`, minor = bytes 5 and 6 (the last 8 hex characters),
- power byte -59, not evaluated.

The other receivers hear it, and the adapter writes the level between the receivers from it. Scanning MUST NOT suffer.

## 9. What the adapter does (for orientation)

- It answers `info` with `cfg`. If `cfg` is not confirmed by a message with the current epoch, it sends it again, not
  retained, after 10, 20, 40 … seconds, at most every 5 minutes.
- It decides by the devices chosen in its settings: a chosen device gets `[a, 1, 0]`, a recognised one that is not chosen
  `[a, 0, 0]`, an address it cannot recognise `[a, 0, 3600]`.
- It sets a new epoch at its start and when devices or keys change.
- A scanner is offline with the payload `Offline` on its `lwt` topic, or after 150 s without any message. Its last
  readings stay valid for 60 s.
- Switching the scanner off in the settings sends `cfg` with `on` = 0, retained.

### Example of a session

`at` is the time in seconds. The adapter is set up with the iBeacon `00112233-4455-6677-8899-aabbccddeeff`, major 1,
minor 2 as its only chosen device, and started at epoch 1800000000. The last step shows the repetition of `cfg` after a message
with an old epoch.

<!-- vectors:session -->
```json
[
    {"at":0,"from":"scanner","kind":"info","payload":{"v":1,"mac":"d8132a4b26cc","ip":"192.168.1.112","name":"Hall","model":"my-speaker","lwt":"speaker_hall/tele/LWT","fw":"1.0.0","boot":1734600000,"slots":128}},
    {"at":0,"from":"adapter","kind":"cfg","retained":true,"payload":{"v":1,"e":1800000000,"on":1,"win":75,"iv":1000,"quiet":3000,"minrssi":-95,"hits":2,"forget":150}},
    {"at":0,"from":"scanner","kind":"new","payload":{"e":1800000000,"d":[["c000000000011",-67,"1aff4c00021500112233445566778899aabbccddeeff00010002c5"],["c000000000021",-70,"03095456"],["7a99887766551",-80,"020106"]]}},
    {"at":0,"from":"adapter","kind":"rule","retained":false,"payload":{"e":1800000000,"r":[["c000000000011",1,0],["c000000000021",0,0],["7a99887766551",0,3600]]}},
    {"at":1,"from":"scanner","kind":"rssi","payload":{"e":1800000000,"iv":1000,"d":[["c000000000011",9,-67,120]]}},
    {"at":2,"from":"scanner","kind":"stat","payload":{"up":60,"heap":92000,"adv":5321,"lost":0,"used":3,"rep":1,"on":1,"e":1800000000}},
    {"at":20,"from":"scanner","kind":"new","payload":{"e":1799999995,"d":[["c000000000031",-60,"020106"]]}},
    {"at":20,"from":"adapter","kind":"cfg","retained":false,"payload":{"v":1,"e":1800000000,"on":1,"win":75,"iv":1000,"quiet":3000,"minrssi":-95,"hits":2,"forget":150}}
]
```

## 10. Checklist for a firmware

- [ ] `<id>` is 12 lower case hex characters and never changes
- [ ] `info` is published retained on every connection, with `v` = 1
- [ ] the last will publishes exactly `Offline`, and `Online` is published on connection, both to the topic in `info.lwt`
- [ ] no scanning before the first `cfg` after a start, and `cfg` is not stored in flash
- [ ] values of `cfg` outside their range are limited, missing ones have their default
- [ ] address keys have 13 characters: address, most significant byte first, then the type digit
- [ ] the forms of section 6 pass all test vectors
- [ ] `new` only after `hits` packets and one of at least `minrssi`; repeated after 5, 15, 60 s, then every 5 minutes
- [ ] `rssi` only for the decision *report*, with count, median and age
- [ ] a `rule` of another epoch is dropped
- [ ] a new epoch keeps the old decisions until new ones arrive
- [ ] no message is longer than 1000 bytes
- [ ] `stat` every 60 s and at once when `on` changes, best with `e`

## 11. Limits of version 1

- One decision and one series of readings per address: a beacon that sends several iBeacon ids under one address cannot
  be separated.
- The prefix `nlui-ble` and the payloads `Online`/`Offline` are fixed.
- Nothing removes a scanner: its retained `info` and the retained `cfg` stay on the broker until someone deletes them
  (publish an empty retained message to both topics).
- On the connection of the adapter nothing is encrypted. No keys are sent, but the addresses and signal levels of the
  devices are.
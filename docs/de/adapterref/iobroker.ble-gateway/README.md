---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ble-gateway/README.md
title: ioBroker.ble-gateway
hash: tN0bAY/KBIuIVtVpeTopb6DzeCewHzyfCKaCHeAGjpU=
---
<img src="admin/ble-gateway.png" width="100" />

# ioBroker.ble-gateway

Ein zentrales BLE-Gateway für ioBroker. Pro Prozess kann genau **ein** Controller belegt werden, daher besitzt dieser Adapter den Bluetooth-(HCI-)Controller, scannt passiv und **teilt BLE-Advertisement-Pakete** über den ioBroker-Nachrichtenbus mit beliebig vielen anderen Adaptern.

Andere Adapter abonnieren mit einem Paketfilter (MAC, Service-UUID, Namenspräfix, Hersteller-ID), erhalten passende Advertisements als `blePacket`-Nachrichten und kündigen das Abonnement beim Beenden wieder. **Der Controller wird erst geöffnet, wenn der erste Adapter ein Abonnement anlegt.**

## So funktioniert es

```
  some-adapter.0 ──subscribe{macs:[…]}──▶ ┌───────────────┐
  other-adapter.0 ─subscribe{uuid:[…]}──▶ │ ble-gateway.0 │──noble──▶ HCI controller
                                           │ owns the BLE  │   (passive scan)
  some-adapter.0  ◀──── 'blePacket' ────── │   controller  │
  other-adapter.0 ◀──── 'blePacket' ────── └───────────────┘
```

- Erstes Abonnement → Controller wird geöffnet und kontinuierliches Scannen startet.

- Letztes Abonnement entfällt → Scannen wird gestoppt (Controller wird inaktiv).

- Stirbt ein Abonnent, ohne sich abzumelden, bemerkt das Gateway dies über seinen `system.adapter.<id>.alive`-Zustand und entfernt dessen Abonnements automatisch.

- Fällt der Controller weg (USB-Dongles werden nach einem Firmware-Hänger manchmal neu enumeriert, oft unter einer neuen `hciX`) und ist er nicht innerhalb von 15 s zurück, oder liefert der Scan auch nach einem Neustart des Scans keine Advertisements mehr, startet sich das Gateway selbst neu und öffnet den Controller erneut über seine MAC-Adresse. Clients abonnieren automatisch erneut.

- Adapter, die mit einem Gerät **kommunizieren** müssen (verbinden, lesen, schreiben, Benachrichtigungen empfangen), nutzen den [GATT-Proxy](#gatt-proxy): Das Gateway hält die Verbindung in deren Auftrag. Verbindungsaufbauten laufen nacheinander. Das Scannen pausiert einmal pro GATT-Sitzung (mehrere Verbindungen hintereinander teilen sich eine Pause) und wird 1,5 s nach dem Schließen der letzten Verbindung wieder aufgenommen, spätestens jedoch nach 15 s, damit langlebige Verbindungen die Advertisement-Abonnenten nicht aushungern. Das Umschalten des Scans bei jeder einzelnen Verbindung hat günstige USB-Controller (Realtek RTL8761B) zum Absturz gebracht.

## Konfiguration

Wählen Sie auf der Registerkarte **Haupteinstellungen** den **Bluetooth-Adapter** über seine MAC-Adresse (BD\_ADDR - bleibt nach Neustarts stabil, anders als die `hciX`-Nummerierung). Die Registerkarte **Diagnose** bietet einen einmaligen Scan zur Überprüfung des Controllers sowie eine Schaltfläche mit dem Status der aktiven Abonnements.

## Nachrichtenprotokoll (für Adapterentwickler)

Senden Sie diese Nachrichten aus Ihrem Adapter mit `this.sendTo('ble-gateway.0', command, payload, cb)`.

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

Alle Filterkriterien sind per UND verknüpft; innerhalb einer Liste gilt ODER. Ein leerer Filter passt auf **jedes** Gerät (es wird eine Warnung protokolliert).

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

### Pakete empfangen - `blePacket` (Gateway → Ihr Adapter)

Implementieren Sie in Ihrem Adapter einen `message`-Handler. Binäre Felder kommen als **HEX-Zeichenketten** an:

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

## GATT-Proxy

Jede Verbindung gehört der Instanz, die sie geöffnet hat; nur diese Instanz kann sie nutzen. Das Gateway schließt alle Verbindungen einer Instanz, wenn diese beendet wird (ihr `alive`-Zustand wird false) oder wenn `unsubscribe {}` gesendet wird. Binärwerte sind **HEX-Zeichenketten**, UUIDs dürfen kurz (`fff1`) oder lang sein. Jeder Befehl antwortet mit `{ ok: true, … }` oder `{ error: '…' }`.

| Befehl                | Payload                                                              | Antwort                                                 |
| --------------------- | -------------------------------------------------------------------- | ------------------------------------------------------- |
| `gattConnect`         | `{ address, discoverTimeoutMs?, connectTimeoutMs?, mtu? }`           | `{ ok, connectionId, address, characteristics[], mtu }` |
| `gattSubscribe`       | `{ connectionId, characteristic, service?, passive? }`               | `{ ok }`                                                |
| `gattUnsubscribe`     | `{ connectionId, characteristic, service? }`                         | `{ ok }`                                                |
| `gattWrite`           | `{ connectionId, characteristic, service?, data, withoutResponse? }` | `{ ok }`                                                |
| `gattRead`            | `{ connectionId, characteristic, service? }`                         | `{ ok, data }`                                          |
| `gattDescriptors`     | `{ connectionId, characteristic, service? }`                         | `{ ok, descriptors[] }`                                 |
| `gattReadDescriptor`  | `{ connectionId, characteristic, service?, descriptor }`             | `{ ok, data }`                                          |
| `gattWriteDescriptor` | `{ connectionId, characteristic, service?, descriptor, data }`       | `{ ok }`                                                |
| `gattDisconnect`      | `{ connectionId }`                                                   | `{ ok }`                                                |

- `gattConnect` wartet, bis das Gerät wirbt (`discoverTimeoutMs`, Standard 15 s), verbindet sich dann (`connectTimeoutMs`, Standard 15 s) und ermittelt alle Services. `characteristics` listet `{ serviceUuid, uuid, properties }` auf. Für die Antwort sollten etwa 45 s eingeplant werden.
- **MTU**: `mtu` (23…517) ist die anzufragende ATT-MTU, Standard 256. Die Verbindung verwendet den kleineren Wert aus dieser und der MTU des Geräts; die Antwort `mtu` meldet das Ergebnis. Ein `gattWrite` mit `withoutResponse` transportiert höchstens `mtu - 3` Byte (längere Daten werden abgelehnt); ein längerer Schreibauftrag wird als Long Write (vorbereitete Schreibvorgänge) gesendet. Gateways vor 0.2.0 melden `mtu` nicht.
- `service` wird nur benötigt, wenn eine Characteristic-UUID in mehreren Services vorkommt.
- `passive: true` hört nur auf die Benachrichtigungen der Characteristic, ohne deren CCCD zu schreiben - für Geräte, die ohne CCCD benachrichtigen. Ein normales `gattSubscribe` auf einer solchen Characteristic schlägt mit `ATT error 0x0a (attribute not found)` fehl, daher kann ein Client mit `passive` erneut versuchen.
- `gattDescriptors` listet die Descriptor-UUIDs einer Characteristic auf (z. B. `["2902", "2901"]`); `descriptor` darf kurz oder lang sein.
- Eine Fehlerantwort des Geräts (z. B. _Schreiben nicht erlaubt_) lässt den Befehl sofort mit `ATT error 0x03 (write not permitted) on …` fehlschlagen, statt bis zum Timeout zu warten.

Vom Gateway an den Besitzer gesendet (es wird keine Antwort erwartet):

```js
// notification of a subscribed characteristic
'gattNotify'       { connectionId, service, characteristic, data /* HEX */ }
// the link dropped without gattDisconnect (device out of range, ...)
'gattDisconnected' { connectionId, address, reason }
```

## Client-Helfer

`src/lib/ble-gateway-client.ts` ist ein kleiner, abhängigkeitsfreier Helfer, den Sie **in Ihren eigenen Adapter kopieren** können. Er übernimmt das Abonnieren und Abmelden, wandelt HEX-Werte zurück in `Buffer` um und abonniert automatisch erneut, falls das Gateway neu startet (er überwacht `system.adapter.ble-gateway.0.alive`, daher muss `stateChange` an `handleStateChange()` weitergeleitet werden). Ist das Gateway noch nicht gestartet, werden Abonnements gesendet, sobald es startet; offene GATT-Verbindungen werden beim Stoppen über `onDisconnect` gemeldet. Ein optionales drittes Konstruktorargument `onConnectionChange(connected)` informiert Sie, wenn das Gateway ein Abonnement bestätigt oder nicht mehr verfügbar ist. Seine Timeouts laufen auf dem eigenen `setTimeout`/`clearTimeout` des Adapters, die js-controller beim Beenden des Adapters löscht; ein Mock-Adapter in Ihren Unit-Tests benötigt daher diese beiden Methoden ebenfalls.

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

GATT über den Helfer:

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

`conn.subscribe(characteristic, onData, { service, passive })` akzeptiert außerdem wie bisher die Service-UUID als einfache Zeichenkette.

## Staaten

| Zustand              | Typ             | Beschreibung                       |
| -------------------- | --------------- | ---------------------------------- |
| `info.connection`    | boolescher Wert | Controller öffnen und Scannen      |
| `info.subscribers`   | Nummer          | Anzahl der abonnierten Adapter     |
| `info.subscriptions` | Zeichenkette    | JSON-Liste der aktiven Abonnements |
| `info.connections`   | Nummer          | Offene GATT-Verbindungen           |

## Anforderungen

- Linux mit BlueZ (`apt install bluez libbluetooth-dev`) oder macOS.
- Node.js ≥ 22.19.0.
- Der Adapter muss Zugriff auf den HCI-Socket haben (in der Regel durch Ausführung als Root oder mit `setcap`).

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
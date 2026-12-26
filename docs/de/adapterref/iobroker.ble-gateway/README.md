---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ble-gateway/README.md
title: ioBroker.ble-gateway
hash: tav5VHyOcB/kdLHd2IKIri9X3GoCRPmMUGsAPiCZu5M=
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

Wählen Sie auf dem Reiter **Haupteinstellungen** den **Bluetooth-Adapter** über seine MAC-Adresse aus
(BD\_ADDR - bleibt nach Neustarts stabil, anders als die `hciX`-Nummerierung),
oder **Keiner**, um nur Remote-Funkgeräte und Empfänger anderer Adapter zu verwenden (siehe unten). Dann benötigt das
Gateway überhaupt kein Bluetooth auf dem Host. Der Reiter **Diagnose** bietet einen einmaligen Scan, um den
Controller zu überprüfen, sowie eine Statusschaltfläche, die aktive Abonnements und Funkgeräte anzeigt.

## Entfernte Funkgeräte

Eine App kann nach dem Gateway suchen: ioBroker.visu für Android tut dies, während sie lokal verbunden ist. Ihre Advertisements erreichen die Abonnenten wie die des eigenen Controllers, wobei `radio` angibt, woher sie stammen (`"local"` für den eigenen Controller). Die App kommuniziert mit dem Gateway über den Socket des Web-Adapters, bei dem sie angemeldet ist - ohne eigenen Port, eigene Anmeldedaten oder eigenes Zertifikat:

```
  app ── clientSubscribe('ble-gateway.0', 'radio', hello) ──▶ web.0 ──▶ js-controller ──▶ uiClientSubscribe
      ◀─ { accepted: true, heartbeat: 60000, token, radioId } ───────────
  app ── the same clientSubscribe every heartbeat / 3 ──▶ (answered by js-controller: "clientSubscribe")
  app ── sendTo('ble-gateway.0', 'radio:advertisements', { token, items }) ──▶
      ◀─ { ok: true, accepted, rejected } | { error, code: 'UNREGISTERED' | 'INVALID_PAYLOAD' }
  ble-gateway.0 ── sendToUI({ clientId, data: { op: 'bye', … } }) ──▶ app (socket event im)
```

- `hello` ist `{ id, name?, device?, app? }`; `id` ist die stabile ID des Funkgeräts (1-64 Buchstaben, Ziffern, `_`, `-`, nicht `local`). Jede App kommt als `web.N` an, sodass die `token` angibt, von welchem Funkgerät eine Nachricht stammt.
- Ein Eintrag besteht aus `{ address, rssi, addressType?, connectable?, data }`, `data` den rohen AD-Strukturen in Base64 (Advertisement und Scan Response aneinandergehängt) - dem Eintrag von `gateway:advertisements` des ioBroker.ble. Maximal 500 pro Nachricht.
- Der js-controller übernimmt die Abonnementverwaltung für den Adapter: Das erste `clientSubscribe` eines Sockets erreicht das Gateway, das mit dem Token antwortet; die Erneuerungen alle `heartbeat / 3` werden vom js-controller selbst beantwortet, ohne Ergebnis (der Socket übergibt der App lediglich die nackte Zeichenkette `"clientSubscribe"`), und starten nur den Heartbeat-Timer neu - das Token bleibt gültig. Ein Funkgerät wird entfernt, wenn sein Socket geschlossen wird, wenn es sich abmeldet und wenn ein Heartbeat ohne Erneuerung verstreicht. `UNREGISTERED` bedeutet: erneut registrieren (das Gateway wurde neu gestartet); ein Socket, der bei seiner ersten Registrierung die nackte Zeichenkette erhält, meldet sich ab und abonniert erneut.
- `radios.<id>.connected` zeigt jedes Funkgerät an, `info.radios` gibt an, wie viele verbunden sind. Bei **Keiner** ist `info.connection` so lange wahr, wie mindestens eines verbunden ist.

### GATT über ein entfernt es Funkgerät

Ein Funkgerät kann auch Geräte für das Gateway verbinden - die Befehle des [GATT-Proxys](#gatt-proxy) laufen dann auf dem Tablet. Zwei Seiten müssen einander zustimmen:

- Die App bietet dies an: Ihr `hello` enthält `gatt: true`, einen `key` (16-128 Buchstaben, Ziffern, `_`, `-`; das eigene Geheimnis der App, einmal erzeugt), `maxConnections` (1-16, Standard 4) und, falls sie die Operation dieses Namens kennt, `writeAndSubscribe: true` (0.4.0, siehe unten);
- Der Benutzer des Gateways erlaubt es: `radios.<id>.allowGatt` (zusammen mit dem Funkgerät erstellt, anfangs `false`). Das Gateway speichert einen Hash des Schlüssels im Objekt des Funkgeräts; ein Funkgerät, das sich mit derselben ID, aber einem anderen Schlüssel registriert, verliert die Freigabe wieder, sodass ein zweites Gerät, das die ID übernimmt, nichts erhält.

`gattConnect` legt fest, wer verbindet: `radio: "local"` oder die ID eines Funkgeräts oder, ohne `radio`, anhand dessen, was in den letzten 30 s empfangen wurde - der eigene Controller, wenn er das Gerät gehört hat, es sei denn, ein erlaubtes Funkgerät hat es mindestens 10 dB lauter gehört; andernfalls das Funkgerät, das es am lautesten gehört hat; andernfalls wie bisher der eigene Controller. Ein Tablet ist die weniger verlässliche Verbindung, daher bleiben die Geräte, die der Host erreicht, beim Host.
Ohne eigenen Controller wartet das Gateway bis zu `discoverTimeoutMs` darauf, dass ein erlaubtes Funkgerät das Gerät hört. Die Antwort nennt es in `radio`; `getStatus` listet jede Verbindung mit ihrem `radio` auf. Die Verbindung eines Funkgeräts funktioniert wie die eigene - der Besitzer erhält `gattNotify` und `gattDisconnected` auf dieselbe Weise, und das Gateway schließt die Verbindungen eines Funkgeräts, wenn dieses verschwindet, wenn `allowGatt` zurückgezogen wird und wenn ihr Besitzer aufhört.

Zwischen Gateway und App, über denselben Socket:

```
  ble-gateway.0 ── sendToUI({ op: 'connect', req, address, connectTimeoutMs, mtu? }) ──▶ app
  ble-gateway.0 ── sendToUI({ op: 'write' | 'subscribe' | …, req, conn, characteristic, service?, … }) ──▶ app
  app ── sendTo('ble-gateway.0', 'radio:result', { token, req, ok: true, conn?, characteristics?, mtu?, data?, descriptors? }) ──▶
      or { token, req, error }       ◀─ { ok: true } | { error, code: 'STALE' } (nothing waits for it any more)
  app ── sendTo('ble-gateway.0', 'radio:notify', { token, conn, service, characteristic, data }) ──▶
  app ── sendTo('ble-gateway.0', 'radio:disconnected', { token, conn, reason }) ──▶
  ble-gateway.0 ── sendToUI({ op: 'gatt', allowed }) ──▶ app            allowGatt changed
```

** `writeAndSubscribe` ** (0.4.0) ist das, was Matter-Geräte benötigen. Es handelt sich um eine einzige Operation:

```
  { op: 'writeAndSubscribe', req, conn, characteristic, service?, data /* HEX */, withoutResponse: false,
    subscribeCharacteristic, subscribeService? }
```

Die App schreibt `data` nach `characteristic`, wartet auf die Schreibantwort, aktiviert sofort die Benachrichtigungen oder Indikationen von `subscribeCharacteristic` und antwortet anschließend mit einer einzigen `radio:result`. Dazwischen fragt sie das Gateway nicht an. Unter Android: `writeCharacteristic`, in `onCharacteristicWrite` ohne Verzögerung `setCharacteristicNotification(…, true)` und `writeDescriptor` von `2902` (`ENABLE_INDICATION_VALUE`, sofern die Charakteristik nur Indikationen sendet), in `onDescriptorWrite` das Ergebnis. Werte können davor eintreffen und werden sofort als `radio:notify` gesendet. Das Gateway sendet die Operation nur an eine App, die `writeAndSubscribe: true` gemeldet hat; es ersetzt sie nicht durch einen Schreibvorgang und ein Abonnement.

`conn` ist die Nummer einer Verbindung der App, `req` die Nummer einer Anfrage des Gateways; `gattAllowed` in der Antwort auf die Registrierung gibt an, ob das Funkmodul in diesem Moment Geräte verbinden darf. Eine App, die `STALE` als Ergebnis eines `connect` erhält, trennt die von ihr selbst aufgebaute Verbindung.

## Empfänger anderer Adapter

Ein Adapter, der Advertisements über eigene Hardware empfängt - ESPHome-Bluetooth-Proxies, Shelly-Geräte -, kann sie
mit `gateway:advertisements` an das Gateway weiterleiten:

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

- Eine Registrierung ist nicht erforderlich: Ein Empfänger existiert ab seiner ersten Nachricht. Sein
  Name ist `<instance>:<gatewayId>`, z. B. `esphome.0:proxy-og`; Abonnenten finden
  ihn in `radio`.
- Senden Sie `items: []`, wenn eine Zeit lang nichts empfangen wurde (alle 30 s sind passend).
  Ein Empfänger ohne Nachricht für 60 s gilt als offline. Wenn seine Instanz gestoppt wird, ist er sofort offline.
- `gateways.<id>.connected` zeigt jeden Empfänger an. In der Objekt-ID werden `.` und `:`
  zu `_` (`esphome_0_proxy-og`); ein `gatewayId` mit `_` oder ungewöhnlichen Punkten erhält
  einen angehängten Hash, damit `a.b` und `a_b` kein Objekt teilen. Der Name des
  Kanals ist die vollständige ID. `getStatus` listet die Empfänger in `gateways` auf, mit der
  Anzahl der `advertisements` und `duplicates`.
- Ein Paket, das mehrere Empfänger hören, wird einmal zugestellt, siehe
  [unten](#receiving-packets--blepacket-gateway--your-adapter).
- Diese Empfänger verbinden Geräte (GATT) noch nicht.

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
    minIntervalMs: 0                    // optional throttle per address and company id; 0 = all
}, res => console.log(res));           // { ok: true, controller: {…} }
```

Alle Filterkriterien sind per UND verknüpft; innerhalb einer Liste gilt ODER. Ein leerer Filter passt auf **jedes** Gerät (es wird eine Warnung protokolliert).

Das Gateway registriert das Abonnement, bevor es auf seinen Bluetooth-Controller wartet. Trifft in dieser Zeit ein `unsubscribe` oder ein neues `subscribe` mit derselben ID ein, lautet die Antwort `{ error: 'Unsubscribed or replaced while subscribing' }`, und das Abonnement bleibt entfernt bzw. ersetzt.

### `unsubscribe`

```js
sendTo('ble-gateway.0', 'unsubscribe', { subscriptionId: 'sensors' }); // one
sendTo('ble-gateway.0', 'unsubscribe', {});                            // all of mine
```

### `getStatus`

```js
sendTo('ble-gateway.0', 'getStatus', null, res => console.log(res));
// { features: ['gattWriteAndSubscribe'], controller: {hciId, powerState, scanning}, subscribers, subscriptions: [...] }
// `features` (0.4.0): commands that older gateways do not know. They do not answer an unknown command.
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

**Mehrere Empfänger, ein Paket**: Die erste Kopie wird sofort zugestellt; dasselbe
Paket von einem anderen Empfänger innerhalb von 1 s wird verworfen. Das gilt für alle Empfänger
gleichermaßen - den eigenen Controller, Remote-Funkgeräte und Empfänger anderer Adapter. Die
Signale gehen nicht verloren: `receivers` des nächsten Pakets enthält sie. Ein Empfänger, der
ein Paket erneut hört, liefert es erneut aus, weil das Gerät es wiederholt hat. Name,
UUIDs, Service-Daten und Herstellerdaten müssen gleich sein. noble gibt die Bytes, die der
eigene Controller empfangen hat, nicht heraus und ergänzt, was frühere Pakete des
Geräts mitgeteilt haben (z. B. den Namen). Wenn dies einen Unterschied macht, zählt das Paket
als ein anderes und wird ebenfalls ausgeliefert.

**Mehrere Herstellerdaten-Blöcke**: Manche Geräte senden mehr als einen Block, ein Govee
H5075 seine Messung und einen iBeacon. Jeder Block wird als eigenes Paket in `manufacturerData`
zugestellt, mit allem anderen, was das Advertisement sagt (Name,
UUIDs, Service-Daten), in jedem davon. Vom eigenen Controller gibt noble nur
einen Block heraus, den letzten: Der des Scan-Responses ersetzt den des Advertisements.

## GATT-Proxy

Jede Verbindung gehört der Instanz, die sie geöffnet hat; nur diese Instanz kann sie nutzen. Das Gateway schließt alle Verbindungen einer Instanz, wenn diese beendet wird (ihr `alive`-Zustand wird false) oder wenn `unsubscribe {}` gesendet wird. Binärwerte sind **HEX-Zeichenketten**, UUIDs dürfen kurz (`fff1`) oder lang sein. Jeder Befehl antwortet mit `{ ok: true, … }` oder `{ error: '…' }`.

| Befehl                  | Payload                                                                                                          | Antwort                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `gattConnect`           | `{ address, discoverTimeoutMs?, connectTimeoutMs?, mtu?, radio?, writeAndSubscribe? }`                           | `{ ok, connectionId, address, characteristics[], mtu, radio }` |
| `gattSubscribe`         | `{ connectionId, characteristic, service?, passive? }`                                                           | `{ ok }`                                                       |
| `gattUnsubscribe`       | `{ connectionId, characteristic, service? }`                                                                     | `{ ok }`                                                       |
| `gattWrite`             | `{ connectionId, characteristic, service?, data, withoutResponse? }`                                             | `{ ok }`                                                       |
| `gattWriteAndSubscribe` | `{ connectionId, characteristic, service?, data, withoutResponse?, subscribeCharacteristic, subscribeService? }` | `{ ok }`                                                       |
| `gattRead`              | `{ connectionId, characteristic, service? }`                                                                     | `{ ok, data }`                                                 |
| `gattDescriptors`       | `{ connectionId, characteristic, service? }`                                                                     | `{ ok, descriptors[] }`                                        |
| `gattReadDescriptor`    | `{ connectionId, characteristic, service?, descriptor }`                                                         | `{ ok, data }`                                                 |
| `gattWriteDescriptor`   | `{ connectionId, characteristic, service?, descriptor, data }`                                                   | `{ ok }`                                                       |
| `gattDisconnect`        | `{ connectionId }`                                                                                               | `{ ok }`                                                       |

- `gattConnect` wartet, bis das Gerät wirbt (`discoverTimeoutMs`, Standard 15 s), verbindet sich dann (`connectTimeoutMs`, Standard 15 s) und ermittelt alle Services. `characteristics` listet `{ serviceUuid, uuid, properties }` auf. Für die Antwort sollten etwa 45 s eingeplant werden.
- **MTU**: `mtu` (23…517) ist die anzufragende ATT-MTU, Standard 256. Die Verbindung verwendet den kleineren Wert aus dieser und der MTU des Geräts; die Antwort `mtu` meldet das Ergebnis. Ein `gattWrite` mit `withoutResponse` transportiert höchstens `mtu - 3` Byte (längere Daten werden abgelehnt); ein längerer Schreibauftrag wird als Long Write (vorbereitete Schreibvorgänge) gesendet. Gateways vor 0.2.0 melden `mtu` nicht.
- `service` wird nur benötigt, wenn eine Characteristic-UUID in mehreren Services vorkommt.
- `passive: true` hört nur auf die Benachrichtigungen der Characteristic, ohne deren CCCD zu schreiben - für Geräte, die ohne CCCD benachrichtigen. Ein normales `gattSubscribe` auf einer solchen Characteristic schlägt mit `ATT error 0x0a (attribute not found)` fehl, daher kann ein Client mit `passive` erneut versuchen.
- `gattWriteAndSubscribe` (0.4.0) schreibt, wartet auf die Schreibantwort und aktiviert danach die Benachrichtigungen oder Indikationen von `subscribeCharacteristic`, alles in einem Schritt direkt am Funkmodul. Dazwischen kommt nichts, weder ein weiterer Befehl der Verbindung noch der Nachrichtenbus. Handshakes, deren Antwort als Indikation kommt, benötigen das, etwa Matters BTP (C1 schreiben, C2 abonnieren): Bei zwei separaten Befehlen antwortet das Gerät oder gibt auf, bevor das Abonnement steht. Ein Wert darf als `gattNotify` eintreffen, bevor der Befehl beantwortet ist. Setzen Sie `writeAndSubscribe: true` auf `gattConnect`, falls die Verbindung das benötigt: Dann werden entfernte Funkmodule übergangen, deren App das nicht kann.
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

`src/lib/ble-gateway-client.ts` ist ein kleiner, abhängigkeitsfreier Helfer, den Sie **in Ihren eigenen Adapter kopieren** können. Er übernimmt Subscribe und Unsubscribe, wandelt HEX zurück in `Buffer` um und abonniert automatisch erneut, wenn das Gateway neu startet (er überwacht `system.adapter.ble-gateway.0.alive`, daher muss `stateChange` an `handleStateChange()` weitergeleitet werden). Läuft das Gateway noch nicht, werden Abonnements gesendet, sobald es startet; offene GATT-Verbindungen werden beim Stoppen über `onDisconnect` gemeldet. Ein optionales drittes Konstruktor-Argument `onConnectionChange(connected)` meldet, wann das Gateway ein Abonnement bestätigt hat oder nicht mehr verfügbar ist. Seine Timeouts laufen über die eigenen `setTimeout`/`clearTimeout` des Adapters, die js-controller beim Stoppen des Adapters löscht; ein Mock-Adapter in Ihren Unit-Tests benötigt diese beiden Methoden ebenfalls. Verwenden Sie pro Gateway in einem Adapter genau einen Client und senden Sie `subscribe` nicht selbst zusätzlich an das Gateway: Das Gateway kennt die Abonnements pro Adapter-Instanz, und der Client meldet jedes Abonnement ab, zu dem er Pakete erhält, das er aber nicht kennt.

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

| Zustand                   | Typ             | Beschreibung                                                   |
| ------------------------- | --------------- | -------------------------------------------------------------- |
| `info.connection`         | boolescher Wert | Controller öffnen und Scannen                                  |
| `info.subscribers`        | Nummer          | Anzahl der abonnierten Adapter                                 |
| `info.subscriptions`      | Zeichenkette    | JSON-Liste der aktiven Abonnements                             |
| `info.connections`        | Nummer          | Offene GATT-Verbindungen                                       |
| `info.radios`             | Nummer          | Verbundene entfernte Funkmodule                                |
| `radios.<id>.connected`   | boolescher Wert | Ein entferntes Funkmodul ist registriert                       |
| `radios.<id>.allowGatt`   | boolescher Wert | Das Funkmodul darf Geräte verbinden (vom Benutzer eingestellt) |
| `gateways.<id>.connected` | boolescher Wert | Ein Empfänger eines anderen Adapters liefert Advertisements    |

## Anforderungen

- Linux mit BlueZ (`apt install bluez libbluetooth-dev`) oder macOS.
- Node.js ≥ 22.19.0.
- Der Adapter muss Zugriff auf den HCI-Socket haben (in der Regel durch Ausführung als Root oder mit `setcap`).

## Changelog
<!--
   Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (GermanBluefox) `@stoprocent/bluetooth-hci-socket`, which is loaded directly to read the controller list, is declared as an optional dependency (#57)
* (@SimonFischer04) Other adapters (e.g. for ESPHome Bluetooth proxies) can deliver the advertisements they receive with `gateway:advertisements`. Subscribers get them with `blePacket.radio` = `<instance>:<gatewayId>`. New states `gateways.<id>.connected`
* (@SimonFischer04) A packet that several receivers hear (own controller, remote radios, receivers of other adapters) is delivered only once. `blePacket.receivers` has the signal of all of them
* (@SimonFischer04) An advertisement with several manufacturer data blocks (e.g. Govee H5075: measurement and iBeacon) is delivered as one `blePacket` per block; before, all but the last block were lost. `minIntervalMs` applies per address and company id, so one block does not hold back the other

### 0.4.1 (2026-12-22)
* (@Apollon77) Fixed a scan subscription that stayed active when the `unsubscribe` arrived while the `subscribe` waited for the Bluetooth controller
* (@Apollon77) Fixed a failed `subscribe` that put back a subscription whose own `subscribe` had not finished
* (@Apollon77) Fixed the client throwing on an invalid gateway message, and a subscription that kept sending packets after the client removed it

### 0.4.0 (2026-12-21)
* (@GermanBluefox) GATT proxy: new command `gattWriteAndSubscribe` writes a characteristic and subscribes to another one on the write response, in one step on the own controller and in the app of a remote radio. Matter devices need it for their handshake (BTP). `getStatus` lists it in `features`, `gattConnect` accepts `writeAndSubscribe` to pass over radios that cannot do it
* (@GermanBluefox) `unsubscribe` without a subscription id also closes the GATT connections made through remote radios

### 0.3.0 (2026-12-17)
* (@GermanBluefox) Remote radios: apps (ioBroker.visu for Android) register through the web adapter's socket and deliver the advertisements they receive; subscribers get them like those of the own controller, `blePacket.radio` names the radio
* (@GermanBluefox) New Bluetooth adapter setting "None": the gateway uses only remote radios and needs no Bluetooth on the host
* (@GermanBluefox) `getStatus` lists the remote radios; new states `info.radios` and `radios.<id>.connected`
* (@GermanBluefox) GATT through remote radios: a radio that offers it and that the user allowed (`radios.<id>.allowGatt`) connects devices for the gateway; `gattConnect` keeps a device the own controller hears on it unless a radio hears it 10 dB louder, takes a radio where the own controller does not hear it, or the one named in `radio`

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
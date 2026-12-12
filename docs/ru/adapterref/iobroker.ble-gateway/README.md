---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ble-gateway/README.md
title: ioBroker.ble-gateway
hash: tN0bAY/KBIuIVtVpeTopb6DzeCewHzyfCKaCHeAGjpU=
---
<img src="admin/ble-gateway.png" width="100" />

# ioBroker.ble-gateway

Центральный BLE-шлюз для ioBroker. Один процесс может владеть только **одним** контроллером, поэтому этот адаптер владеет Bluetooth-контроллером (HCI), выполняет пассивное сканирование и **передает пакеты BLE-рекламы** любому количеству других адаптеров через шину сообщений ioBroker.

Другие адаптеры подписываются с фильтром пакетов (MAC, UUID службы, префикс имени, manufacturer id), получают подходящие рекламные пакеты в виде сообщений `blePacket` и отписываются при остановке. **Контроллер не открывается, пока не появится первая подписка.**

## Как это работает

```
  some-adapter.0 ──subscribe{macs:[…]}──▶ ┌───────────────┐
  other-adapter.0 ─subscribe{uuid:[…]}──▶ │ ble-gateway.0 │──noble──▶ HCI controller
                                           │ owns the BLE  │   (passive scan)
  some-adapter.0  ◀──── 'blePacket' ────── │   controller  │
  other-adapter.0 ◀──── 'blePacket' ────── └───────────────┘
```

- Первая подписка → контроллер открывается и начинается непрерывное сканирование.

- Последняя подписка снята → сканирование останавливается (контроллер переходит в простой).

- Если подписчик завершился, не отписавшись, шлюз замечает это по его состоянию `system.adapter.<id>.alive` и автоматически удаляет его подписки.

- Если контроллер пропадает (USB-адаптеры иногда повторно перечисляются после зависания прошивки, часто под новым `hciX`) и не возвращается в течение 15 с, либо сканирование перестает доставлять рекламные пакеты даже после перезапуска сканирования, шлюз перезапускает себя и снова открывает контроллер по его MAC-адресу. Клиенты подписываются повторно автоматически.

- Адаптерам, которым нужно **взаимодействовать** с устройством (подключаться, читать, записывать, получать уведомления), следует использовать [GATT-прокси](#gatt-proxy): шлюз удерживает соединение от их имени. Подключения выполняются по одному. Сканирование приостанавливается один раз на сеанс GATT (несколько подключений подряд используют одну паузу) и возобновляется через 1,5 с после закрытия последнего соединения либо не позднее чем через 15 с, чтобы долгоживущие соединения не лишали подписчиков рекламы возможности получать данные. Переключение сканирования при каждом отдельном подключении приводило к сбоям дешевых USB-контроллеров (Realtek RTL8761B).

## Конфигурация

На вкладке **Main settings** выберите **Bluetooth-адаптер** по MAC-адресу (BD\_ADDR - он стабилен после перезагрузки, в отличие от нумерации `hciX`). На вкладке **Diagnostics** доступны разовое сканирование для проверки контроллера и кнопка статуса, показывающая активные подписки.

## Протокол сообщений (для авторов адаптеров)

Отправляйте эти сообщения из своего адаптера с помощью `this.sendTo('ble-gateway.0', command, payload, cb)`.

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

Все критерии фильтра объединяются по И, а внутри списка совпадение проверяется по ИЛИ. Пустой фильтр подходит для **всех** устройств (в журнал записывается предупреждение).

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

### Получение пакетов - `blePacket` (шлюз → ваш адаптер)

Реализуйте обработчик `message` в своем адаптере. Бинарные поля приходят в виде **HEX-строк**:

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

## GATT-прокси

Каждое соединение принадлежит экземпляру, который его открыл; использовать его может только этот экземпляр. Шлюз закрывает все его соединения при остановке (его состояние `alive` становится false) либо по команде `unsubscribe {}`. Бинарные значения передаются как **HEX-строки**, UUID может быть коротким (`fff1`) или полным. Каждая команда отвечает `{ ok: true, … }` или `{ error: '…' }`.

| Командование          | Полезная нагрузка                                                    | Отвечать                                                |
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

- `gattConnect` ждет, пока устройство начнет рекламу (`discoverTimeoutMs`, по умолчанию 15 с), затем подключается (`connectTimeoutMs`, по умолчанию 15 с) и обнаруживает все службы. `characteristics` выводит список `{ serviceUuid, uuid, properties }`. Для ответа закладывайте около 45 с.
- **MTU**: `mtu` (23…517) - это запрашиваемый ATT MTU, по умолчанию 256. Соединение получает меньшее из запрошенного значения и MTU устройства; в ответе `mtu` указывается результат. `gattWrite` с `withoutResponse` передает не более `mtu - 3` байт (более длинные данные отклоняются); более длинный запрос записи отправляется как длинная запись (prepared writes). Шлюзы до версии 0.2.0 не сообщают `mtu`.
- `service` нужен только тогда, когда UUID характеристики встречается в нескольких службах.
- `passive: true` только слушает уведомления характеристики, не записывая ее CCCD - для устройств, которые отправляют уведомления без него. Обычный `gattSubscribe` для такой характеристики завершается ошибкой `ATT error 0x0a (attribute not found)`, поэтому клиент может повторить запрос с `passive`.
- `gattDescriptors` возвращает UUID дескрипторов характеристики (например, `["2902", "2901"]`); `descriptor` может быть коротким или полным.
- Ответ с ошибкой от устройства (например, _write not permitted_) сразу завершает команду с `ATT error 0x03 (write not permitted) on …`, без ожидания до тайм-аута.

Шлюз отправляет владельцу следующие сообщения (ответа не требуется):

```js
// notification of a subscribed characteristic
'gattNotify'       { connectionId, service, characteristic, data /* HEX */ }
// the link dropped without gattDisconnect (device out of range, ...)
'gattDisconnected' { connectionId, address, reason }
```

## Вспомогательный клиент

`src/lib/ble-gateway-client.ts` - небольшой вспомогательный модуль без внешних зависимостей, который можно **скопировать в свой адаптер**. Он выполняет подписку и отписку, преобразует HEX обратно в `Buffer` и автоматически подписывается повторно, если шлюз перезапустился (он отслеживает `system.adapter.ble-gateway.0.alive`, поэтому `stateChange` необходимо передавать в `handleStateChange()`). Если шлюз еще не запущен, подписки отправляются сразу после его старта; открытые GATT-соединения передаются через `onDisconnect` при остановке шлюза. Необязательный третий аргумент конструктора `onConnectionChange(connected)` сообщает, когда шлюз подтвердил подписку или был отключен. Его тайм-ауты работают на собственных `setTimeout`/`clearTimeout` адаптера, которые js-controller очищает при остановке адаптера; mock-адаптер в ваших модульных тестах должен реализовывать эти два метода.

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

GATT через вспомогательный клиент:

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

`conn.subscribe(characteristic, onData, { service, passive })` также принимает UUID службы в виде обычной строки, как и раньше.

## Штаты

| Состояние            | Тип        | Описание                            |
| -------------------- | ---------- | ----------------------------------- |
| `info.connection`    | логический | Открытие контроллера и сканирование |
| `info.subscribers`   | число      | Количество подписанных адаптеров    |
| `info.subscriptions` | нить       | JSON-список активных подписок       |
| `info.connections`   | число      | Открытые GATT-соединения            |

## Требования

- Linux с BlueZ (`apt install bluez libbluetooth-dev`) или macOS.
- Node.js ≥ 22.19.0.
- Адаптеру должен быть разрешён доступ к сокету HCI (обычно запуск от имени root или с `setcap`).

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
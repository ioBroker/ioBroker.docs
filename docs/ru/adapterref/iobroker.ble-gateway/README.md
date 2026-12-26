---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ble-gateway/README.md
title: ioBroker.ble-gateway
hash: tav5VHyOcB/kdLHd2IKIri9X3GoCRPmMUGsAPiCZu5M=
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

На вкладке **Основные настройки** выберите **Bluetooth-адаптер** по MAC-адресу
(BD\_ADDR - стабилен после перезагрузок, в отличие от нумерации `hciX`), либо **Нет**, чтобы
использовать только удалённые радиомодули и приёмники других адаптеров (см. ниже) - тогда
шлюзу не нужен Bluetooth на хосте. Вкладка **Диагностика** предлагает разовое сканирование для
проверки контроллера и кнопку состояния, которая показывает активные подписки и радиомодули.

## Удалённые радиомодули

Приложение может искать шлюз: ioBroker.visu для Android делает это при локальном подключении. Его рекламные пакеты доходят до подписчиков так же, как и пакеты собственного контроллера, при этом `radio` указывает, откуда они пришли (`"local"` для собственного контроллера). Приложение обращается к шлюзу через сокет веб-адаптера, в который оно вошло, — собственный порт, логин или сертификат не нужны:

```
  app ── clientSubscribe('ble-gateway.0', 'radio', hello) ──▶ web.0 ──▶ js-controller ──▶ uiClientSubscribe
      ◀─ { accepted: true, heartbeat: 60000, token, radioId } ───────────
  app ── the same clientSubscribe every heartbeat / 3 ──▶ (answered by js-controller: "clientSubscribe")
  app ── sendTo('ble-gateway.0', 'radio:advertisements', { token, items }) ──▶
      ◀─ { ok: true, accepted, rejected } | { error, code: 'UNREGISTERED' | 'INVALID_PAYLOAD' }
  ble-gateway.0 ── sendToUI({ clientId, data: { op: 'bye', … } }) ──▶ app (socket event im)
```

- `hello` равен `{ id, name?, device?, app? }`; `id` — стабильный идентификатор радиомодуля (1–64 буквы, цифры, `_`, `-`, но не `local`). Каждое приложение приходит как `web.N`, поэтому `token` показывает, с какого радиомодуля пришло сообщение.
- Элемент — это `{ address, rssi, addressType?, connectable?, data }`, `data` необработанные структуры AD в base64 (рекламный пакет и ответ на сканирование, объединённые вместе) — элемент `gateway:advertisements` ioBroker.ble. Не более 500 в одном сообщении.
- Подпиской для адаптера занимается сам js-controller: первый `clientSubscribe` сокета доходит до шлюза, который отвечает токеном; продления, которые приходят каждые `heartbeat / 3`, js-controller обрабатывает сам, без результата (сокет передаёт приложению голую строку `"clientSubscribe"`), и лишь перезапускает свой таймер heartbeat — токен остаётся действительным. Радиомодуль отключается, когда закрывается его сокет, когда он отписывается и когда heartbeat проходит без продления. `UNREGISTERED` означает: зарегистрироваться заново (шлюз был перезапущен); сокет, который получает голую строку при первой регистрации, отписывается и подписывается снова.
- `radios.<id>.connected` показывает каждый радиомодуль, `info.radios` — сколько их подключено. При **Нет** значение `info.connection` истинно, пока подключён хотя бы один.

### GATT через удалённый радиомодуль

Радиомодуль может подключать устройства и для шлюза — команды [GATT-прокси](#gatt-proxy) тогда выполняются на планшете. Две стороны должны договориться:

- приложение предлагает это: его `hello` содержит `gatt: true`, `key` (16–128 букв, цифр, `_`, `-`; собственный секрет приложения, создаётся один раз), `maxConnections` (1–16, по умолчанию 4) и, если оно знает операцию с этим именем, `writeAndSubscribe: true` (0.4.0, см. ниже);
- пользователь шлюза разрешает это: `radios.<id>.allowGatt` (создаётся вместе с радиомодулем, при первом подключении — `false`). Шлюз хранит хеш ключа в объекте радиомодуля; радиомодуль, который регистрируется под тем же идентификатором с другим ключом, теряет одобрение, так что второе устройство, перехватившее идентификатор, ничего не получает.

`gattConnect` выбирает, кто подключается: `radio: "local"` или идентификатор радиомодуля либо, без `radio`, по тому, что было услышано за последние 30 с — собственный контроллер, если он услышал устройство, если только разрешённый радиомодуль не услышал его хотя бы на 10 дБ громче; иначе тот радиомодуль, который услышал его громче всех; иначе собственный контроллер, как и раньше. Планшет — менее надёжное соединение, поэтому устройства, до которых хост может достучаться, остаются на хосте. Если у шлюза нет собственного контроллера, он ждёт до `discoverTimeoutMs`, пока разрешённый радиомодуль услышит устройство. В ответе это указывается в `radio`; `getStatus` перечисляет все подключения с их `radio`. Соединение радиомодуля работает так же, как собственное — владелец получает `gattNotify` и `gattDisconnected` тем же способом, а шлюз закрывает подключения радиомодуля, когда он отключается, когда `allowGatt` отзывается и когда останавливается их владелец.

Между шлюзом и приложением, через тот же сокет:

```
  ble-gateway.0 ── sendToUI({ op: 'connect', req, address, connectTimeoutMs, mtu? }) ──▶ app
  ble-gateway.0 ── sendToUI({ op: 'write' | 'subscribe' | …, req, conn, characteristic, service?, … }) ──▶ app
  app ── sendTo('ble-gateway.0', 'radio:result', { token, req, ok: true, conn?, characteristics?, mtu?, data?, descriptors? }) ──▶
      or { token, req, error }       ◀─ { ok: true } | { error, code: 'STALE' } (nothing waits for it any more)
  app ── sendTo('ble-gateway.0', 'radio:notify', { token, conn, service, characteristic, data }) ──▶
  app ── sendTo('ble-gateway.0', 'radio:disconnected', { token, conn, reason }) ──▶
  ble-gateway.0 ── sendToUI({ op: 'gatt', allowed }) ──▶ app            allowGatt changed
```

** `writeAndSubscribe` ** (0.4.0) необходима устройствам Matter. Это одна операция:

```
  { op: 'writeAndSubscribe', req, conn, characteristic, service?, data /* HEX */, withoutResponse: false,
    subscribeCharacteristic, subscribeService? }
```

Приложение записывает `data` в `characteristic`, ждёт ответа на запись, сразу включает уведомления или индикации `subscribeCharacteristic` и затем отвечает одним `radio:result`. Между этим оно не обращается к шлюзу. В Android: `writeCharacteristic`, в `onCharacteristicWrite` без задержки `setCharacteristicNotification(…, true)` и `writeDescriptor` из `2902` (`ENABLE_INDICATION_VALUE`, если характеристика только индицирует), в `onDescriptorWrite` — результат. Значения могут прийти раньше и отправляются как `radio:notify` сразу. Шлюз отправляет операцию только тому приложению, которое сказало `writeAndSubscribe: true`; он не заменяет её записью и подпиской.

`conn` — это номер подключения приложения, `req` — номер запроса шлюза; `gattAllowed` в ответе на регистрацию показывает, может ли радио в данный момент подключать устройства. Приложение, которое получает `STALE` в качестве результата `connect`, разрывает созданное им соединение.

## Приёмники других адаптеров

Адаптер, который получает рекламные пакеты через собственное оборудование - Bluetooth-прокси ESPHome,
устройства Shelly, - может передавать их шлюзу с помощью `gateway:advertisements`:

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

- Регистрация не требуется: приёмник существует с первого же сообщения. Его
  имя - `<instance>:<gatewayId>`, например `esphome.0:proxy-og`; подписчики находят
  его в `radio`.
- Отправляйте `items: []`, когда давно ничего не получено (подойдёт каждые 30 с):
  приёмник без сообщения в течение 60 с считается offline. Когда его экземпляр останавливается, он сразу
  переходит в offline.
- `gateways.<id>.connected` показывает каждый приёмник. В идентификаторе объекта `.` и `:`
  превращаются в `_` (`esphome_0_proxy-og`); `gatewayId` с `_` или необычными точками
  получает добавленный хеш, чтобы `a.b` и `a_b` не использовали один объект. Имя
  канала - полный идентификатор. `getStatus` перечисляет приёмники в `gateways` с
  количеством `advertisements` и `duplicates`.
- Пакет, который слышат несколько приёмников, доставляется однократно, см.
  [ниже](#receiving-packets--blepacket-gateway--your-adapter).
- Эти приёмники пока не подключают устройства (GATT).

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
    minIntervalMs: 0                    // optional throttle per address and company id; 0 = all
}, res => console.log(res));           // { ok: true, controller: {…} }
```

Все критерии фильтра объединяются по И, а внутри списка совпадение проверяется по ИЛИ. Пустой фильтр подходит для **всех** устройств (в журнал записывается предупреждение).

Шлюз регистрирует подписку до того, как дождется своего Bluetooth-контроллера. Если за это время приходит `unsubscribe` или новый `subscribe` с тем же идентификатором, ответом будет `{ error: 'Unsubscribed or replaced while subscribing' }`, и подписка остается удаленной или замененной.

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

### Получение пакетов - `blePacket` (шлюз → ваш адаптер)

Реализуйте обработчик `message` в своем адаптере. Бинарные поля приходят в виде **HEX-строк**:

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

**Несколько приёмников, один пакет**: первая копия доставляется сразу; тот же
пакет от другого приёмника в течение 1 с отбрасывается. Это относится ко всем приёмникам
одинаково - собственному контроллеру, удалённым радиомодулям и приёмникам других адаптеров. Сигналы
при этом не теряются: `receivers` следующего пакета содержит их. Приёмник, который
слышит пакет повторно, доставляет его снова, потому что устройство его повторило. Имя, UUID, service data и
manufacturer data должны совпадать. noble не передаёт байты, полученные собственным контроллером, и
добавляет то, что говорили предыдущие пакеты устройства (например, имя). Там, где это что-то меняет, пакет считается
другим и отправляется тоже.

**Несколько блоков manufacturer data**: некоторые устройства отправляют более одного блока, например Govee
H5075 - свои измерения и iBeacon. Каждый блок доставляется в `manufacturerData` как отдельный
пакет, а всё остальное, что сообщает рекламный пакет (имя, UUID, service data), входит в каждый из них. От собственного
контроллера noble передаёт только один блок, последний: блок из scan response заменяет блок из advertisement.

## GATT-прокси

Каждое соединение принадлежит экземпляру, который его открыл; использовать его может только этот экземпляр. Шлюз закрывает все его соединения при остановке (его состояние `alive` становится false) либо по команде `unsubscribe {}`. Бинарные значения передаются как **HEX-строки**, UUID может быть коротким (`fff1`) или полным. Каждая команда отвечает `{ ok: true, … }` или `{ error: '…' }`.

| Командование            | Полезная нагрузка                                                                                                | Отвечать                                                       |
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

- `gattConnect` ждет, пока устройство начнет рекламу (`discoverTimeoutMs`, по умолчанию 15 с), затем подключается (`connectTimeoutMs`, по умолчанию 15 с) и обнаруживает все службы. `characteristics` выводит список `{ serviceUuid, uuid, properties }`. Для ответа закладывайте около 45 с.
- **MTU**: `mtu` (23…517) - это запрашиваемый ATT MTU, по умолчанию 256. Соединение получает меньшее из запрошенного значения и MTU устройства; в ответе `mtu` указывается результат. `gattWrite` с `withoutResponse` передает не более `mtu - 3` байт (более длинные данные отклоняются); более длинный запрос записи отправляется как длинная запись (prepared writes). Шлюзы до версии 0.2.0 не сообщают `mtu`.
- `service` нужен только тогда, когда UUID характеристики встречается в нескольких службах.
- `passive: true` только слушает уведомления характеристики, не записывая ее CCCD - для устройств, которые отправляют уведомления без него. Обычный `gattSubscribe` для такой характеристики завершается ошибкой `ATT error 0x0a (attribute not found)`, поэтому клиент может повторить запрос с `passive`.
- `gattWriteAndSubscribe` (0.4.0) выполняет запись, дожидается ответа на запись, а затем включает уведомления или индикации `subscribeCharacteristic`, и все это одним шагом рядом с радио. Ничто не вклинивается между: ни другая команда этого соединения, ни шина сообщений. Это необходимо для рукопожатий, ответ на которые приходит в виде индикации, например BTP в Matter (запись в C1, подписка на C2): при двух отдельных командах устройство ответит или откажется раньше, чем подписка будет установлена. Значение может прийти как `gattNotify` еще до ответа на команду. Если соединению это нужно, передайте `writeAndSubscribe: true` в `gattConnect`: удаленные радио, чье приложение не умеет этого делать, в таком случае будут пропущены.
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

`src/lib/ble-gateway-client.ts` — небольшой вспомогательный модуль без зависимостей, который вы можете **скопировать в свой собственный адаптер**. Он выполняет подписку и отписку, преобразует HEX обратно в `Buffer` и автоматически повторно подписывается, если шлюз перезапускается (он отслеживает `system.adapter.ble-gateway.0.alive`, поэтому `stateChange` необходимо передавать в `handleStateChange()`). Если шлюз еще не запущен, подписки отправляются сразу после его старта; открытые GATT-соединения передаются через `onDisconnect` при его остановке. Необязательный третий аргумент конструктора `onConnectionChange(connected)` сообщает вам, когда шлюз подтвердил подписку или отключился. Его таймауты работают на собственных `setTimeout`/`clearTimeout` адаптера, которые js-controller очищает при остановке адаптера; мок-адаптеру в ваших модульных тестах нужны также эти два метода.
Используйте один клиент на один шлюз в адаптере и не отправляйте `subscribe` на шлюз самостоятельно параллельно с ним: шлюз знает подписки по экземпляру адаптера, а клиент отписывается от всех подписок, для которых получает пакеты, но которые сам не знает.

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

| Состояние                 | Тип        | Описание                                                   |
| ------------------------- | ---------- | ---------------------------------------------------------- |
| `info.connection`         | логический | Открытие контроллера и сканирование                        |
| `info.subscribers`        | число      | Количество подписанных адаптеров                           |
| `info.subscriptions`      | нить       | JSON-список активных подписок                              |
| `info.connections`        | число      | Открытые GATT-соединения                                   |
| `info.radios`             | число      | Подключенные удаленные радио                               |
| `radios.<id>.connected`   | логический | Удаленное радио зарегистрировано                           |
| `radios.<id>.allowGatt`   | логический | Радио может подключать устройства (задается пользователем) |
| `gateways.<id>.connected` | логический | Приёмник другого адаптера доставляет рекламные пакеты      |

## Требования

- Linux с BlueZ (`apt install bluez libbluetooth-dev`) или macOS.
- Node.js ≥ 22.19.0.
- Адаптеру должен быть разрешён доступ к сокету HCI (обычно запуск от имени root или с `setcap`).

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
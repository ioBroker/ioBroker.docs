---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ble-gateway/README.md
title: ioBroker.ble-gateway
hash: NT7RQ6qlEA39lGm9H+PQRU7B16LyV1OoeNNum5oCaqc=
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

- Если контроллер отключается (USB-донглы иногда повторно перечисляются после зависания прошивки, часто под новым `hciX`) и не возвращается в течение 15 с, шлюз перезапускается сам и открывает контроллер по его MAC-адресу. Клиенты повторно подписываются автоматически.

- Если сканирование не получает ни одного объявления в течение 60 с, перезапускается только сканирование, причём всё реже, пока ничего не слышно (не чаще одного раза в 15 минут): место с малым количеством устройств не является ошибкой. Шлюз перезапускается сам только в том случае, если контроллер отказывается снова начать сканирование после такого перезапуска или не отвечает на него.

- Адаптерам, которым нужно **взаимодействовать** с устройством (подключаться, читать, записывать, получать уведомления), следует использовать [GATT-прокси](#gatt-proxy): шлюз удерживает соединение от их имени. Подключения выполняются по одному. Сканирование приостанавливается один раз на сеанс GATT (несколько подключений подряд используют одну паузу) и возобновляется через 1,5 с после закрытия последнего соединения либо не позднее чем через 15 с, чтобы долгоживущие соединения не лишали подписчиков рекламы возможности получать данные. Переключение сканирования при каждом отдельном подключении приводило к сбоям дешевых USB-контроллеров (Realtek RTL8761B).

## Конфигурация

На вкладке **Основные настройки** выберите **Bluetooth-адаптер** по MAC-адресу
(BD\_ADDR - стабилен после перезагрузок, в отличие от нумерации `hciX`), либо **Нет**, чтобы
использовать только удалённые радиомодули и приёмники других адаптеров (см. ниже) - тогда
шлюзу не нужен Bluetooth на хосте. Вкладка **Диагностика** предлагает разовое сканирование для
проверки контроллера и кнопку состояния, которая показывает активные подписки и радиомодули.

В Linux опция **Enable persistent BLE bonding** включается явно (по умолчанию выключена). Когда она выключена, шлюз сохраняет имеющийся внутрипроцессный Bluetooth-контроллер и не объявляет возможность `gattBonding`. Включайте её, только если подписывающемуся адаптеру нужно Bluetooth-сопряжение. Тогда локальный контроллер raw HCI работает в изолированном рабочем процессе, чтобы BlueZ мог временно перехватить управление для авторизованного запроса на сопряжение. Удалённые радиомодули это не затрагивает.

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

### `gattBondingStatus` (локальный Linux + BlueZ)

```js
sendTo('ble-gateway.0', 'gattBondingStatus', {address: 'aa:bb:cc:dd:ee:ff'}, result => console.log(result));
// {ok: true, paired: true, bonded: true}, or {error: '...', code: 'BONDING_UNAVAILABLE'}
```

Эта необязательная функция считывает статус сопряжения, который операционная система хранит для выбранного локального контроллера, с помощью `busctl`. Неизвестное устройство, недоступная служба BlueZ, отсутствующее свойство или недоступная системная шина сообщаются как недоступные, а не как несопряжённые. Функция не сканирует и не подключается к устройству, не выполняет сопряжение и не меняет настройки.

### `gattBond` (необязательно, локальный Linux + BlueZ)

```js
sendTo('ble-gateway.0', 'gattBond', {
    address: 'aa:bb:cc:dd:ee:ff',
    name: 'Exact advertised name', // optional
    confirm: true,
    allowTemporaryPairable: false, // true only when explicitly authorized by the user
}, result => console.log(result));
// {ok: true, paired: true, bonded: true, newlyBonded: true}
```

Проверьте `getStatus.features` на наличие `gattBonding` и при необходимости включите persistent BLE bonding в основных настройках шлюза. Это не поддерживается на удалённых радиомодулях, контроллерах HCI user-channel и на хостах без необязательной зависимости BlueZ D-Bus. Вызывающая сторона должна получить свежее совпадающее локальное объявление и получить явное согласие пользователя до запроса сопряжения. Существующие постоянные связки возвращаются без прерывания и изменений. Новое сопряжение возможно только тогда, когда нет локальных GATT-соединений и ожидающих локальных операций с контроллером, а BlueZ не имеет внешнего обнаружения или соединения на этом контроллере. Локальные подписки на пассивное сканирование остаются зарегистрированными, но на короткое время приостанавливаются, пока изолированный рабочий процесс raw HCI освобождает контроллер; удалённые радиомодули и поставщики продолжают работать без изменений.

Сопряжение использует краткоживущий агент BlueZ, ограниченный только выбранным периферийным устройством. Автоматического сопряжения, агента по умолчанию, sudo, удаления связок и изменения WLAN не предусмотрено. Временное ограниченное окно доступности для сопряжения включается только по явному запросу, а предыдущие настройки восстанавливаются. Неизвестное устройство проверяется свежим локальным обнаружением BlueZ. Успешно проверенная постоянная связка сообщается как успешная, даже если другой клиент BlueZ начинает сканирование или подключает другое устройство во время сопряжения. Когда шлюз проверит собственную очистку, он в фоновом режиме ожидает, пока контроллер освободится, и затем возобновляет локальную работу, не прерывая другого клиента. Локальные подписки сохраняются, удалённые радиомодули остаются доступными. Если локальный контроллер всё ещё ожидает примерно через пять минут, шлюз записывает в журнал предупреждение с объяснением, почему локальное сканирование и GATT приостановлены; автоматическое восстановление продолжается без прерывания других клиентов BlueZ.

Если шлюз не может подтвердить очистку собственного сопряжения или рабочего процесса, он сообщает `BONDING_RECOVERY_REQUIRED` и продолжает блокировать локальный контроллер, пока хост не будет проверен и шлюз не будет перезапущен. На ответ на запрос отводится до 120 секунд. На неподдерживаемом хосте или при отключённом bonding используйте средства Bluetooth операционной системы явно.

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

**Несколько блоков данных производителя**: некоторые устройства передают более одного такого блока, например Govee H5075 передаёт свои измерения и iBeacon. Каждый блок доставляется как отдельный пакет в `manufacturerData`, при этом всё остальное, что сообщает реклама (имя, UUID, service data), включается в каждый из них. Собственный контроллер также сообщает рекламу и её scan response одну за другой по той же причине (`NOBLE_REPORT_ALL_HCI_EVENTS` в noble). Только если оба блока находятся в самой рекламе, noble сохраняет лишь последний из них.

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
- Ответ об ошибке от устройства (например, _write not permitted_) немедленно завершает команду с `ATT error 0x03 (write not permitted) on …`, вместо тайм-аута. Если устройство требует аутентификации, авторизации или шифрования, локальная привязка raw-HCI всё равно пытается включить шифрование и повторяет запрос, как и раньше. Если неудачное нативное соединение позже завершается и перехватывается рабочим процессом raw-HCI, явно запрошенный MTU для этого точного адреса сохраняется на короткое время. Согласованный MTU всё равно ограничивается пиром. Если шифрование канала не может завершить операцию, сообщается исходная ошибка ATT, а не общий тайм-аут. Успешная повторная попытка на это не влияет. Некоторым устройствам требуется постоянное Bluetooth-сопряжение. Используйте явно авторизованную функцию `gattBond`, когда она доступна, или выполните сопряжение устройства через операционную систему. Шлюз не инициирует сопряжение автоматически.
- Если поздно установленное соединение, которое шлюз перехватывает, было открыто с меньшим MTU, чем запрошенный `gattConnect`, шлюз закрывает его и подключается ещё раз. Он сохраняет соединение, если ограничение накладывает само устройство, или если `mtu` не был указан.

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

Помощник также предоставляет типизированные методы `gattBondingStatus(address)` и `gattBond(address, options)`. Используйте их только для выбранного локального устройства; новая связка требует свежего совпадающего локального объявления и явного согласия пользователя. Неподдерживаемые шлюзы отклоняют эти операции с `BONDING_UNAVAILABLE`, не выполняя сопряжение.

```ts
const status = await this.ble.gattBondingStatus('aa:bb:cc:dd:ee:ff');
if (!status.paired && !status.bonded && userConfirmedPairing) {
    await this.ble.gattBond('aa:bb:cc:dd:ee:ff', {
        confirm: true,
        allowTemporaryPairable: false,
    });
}
```

## Штаты

| Состояние                 | Тип        | Описание                                                                                           |
| ------------------------- | ---------- | -------------------------------------------------------------------------------------------------- |
| `info.connection`         | логический | Сканирование Bluetooth, активное GATT-соединение или удалённый источник без локального контроллера |
| `info.subscribers`        | число      | Количество подписанных адаптеров                                                                   |
| `info.subscriptions`      | нить       | JSON-список активных подписок                                                                      |
| `info.connections`        | число      | Открытые GATT-соединения                                                                           |
| `info.radios`             | число      | Подключенные удаленные радио                                                                       |
| `radios.<id>.connected`   | логический | Удаленное радио зарегистрировано                                                                   |
| `radios.<id>.allowGatt`   | логический | Радио может подключать устройства (задается пользователем)                                         |
| `gateways.<id>.connected` | логический | Приёмник другого адаптера доставляет рекламные пакеты                                              |

## Требования

- Linux с BlueZ (`apt install bluez libbluetooth-dev`) или macOS.
- Node.js ≥ 22.19.0.
- Адаптеру должен быть разрешён доступ к сокету HCI (обычно запуск от имени root или с `setcap`).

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
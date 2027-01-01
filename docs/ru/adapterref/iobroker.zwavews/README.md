---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.zwavews/README.md
title: ioBroker.zwavews
hash: pY/VALaBqB/bY7jTnHin3B2N+aJoh+Zu2MnEMtB8bB4=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.zwavews.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.zwavews.svg)
![Количество установок](https://iobroker.live/badges/zwavews-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/zwavews-stable.svg)
![NPM](https://nodei.co/npm/iobroker.zwavews.png?downloads=true)
![Тестирование и выпуск](https://github.com/arteck/ioBroker.zwavews/workflows/Test%20and%20Release/badge.svg)
![CodeQL](https://github.com/arteck/ioBroker.zwavews/actions/workflows/codeql.yml/badge.svg?branch=main)

<img src="admin/zwavews.png" width="200" />

# ioBroker.zwavews

**Тесты:**

## Адаптер zwave-WS для ioBroker

Он `zwavews` адаптер подключает[`zwave-js-ui`](https://zwave-js.github.io/zwave-js-ui/#/) В ioBroker создаются соответствующие точки данных для устройств, значений и статусов. Это позволяет удобно использовать устройства Z-Wave в визуализациях, логике и автоматизации.

Адаптер запускает [ioBroker.type-detector](https://github.com/ioBroker/ioBroker.type-detector) для поддерживаемых состояний значений отдельно для каждой конечной точки (endpoint) Z-Wave. Определенные типы сохраняются в объекте устройства в `native.typeDetector`, а результаты для конкретных конечных точек - в `native.typeDetectorEndpoints`. `native.commandClasses` перечисляет классы команд, представленные значениями узла, но сами эти значения не сохраняет. Определение обновляется после инициализации узла и после событий value-add, value-remove или metadata. Его статус записывается в `native.typeDetectorStatus`: `ok`, `no-values`, `stale` (неполная или противоречивая информация), `read-error` или `error`. Устаревшие или неудачные результаты нельзя считать актуальными.

Определение не меняет существующие роли состояний; известная роль может временно использоваться для определения, если состояние имеет общую роль `state`. Для новых состояний роли выводятся из доступных метаданных. Ранее созданная роль `button.stop.blind` для значения `restorePrevious` некорректна, она записывается в журнал как предупреждение, но автоматически не изменяется. Классификация носит эвристический характер: в частности, направление и масштабирование уровня у жалюзи требуют проверки для конкретного устройства.

Новые состояния значений доступны для записи, только если это разрешено метаданными устройства; явно доступное только для чтения значение, поддерживаемое определением типа, также исправляет право записи у существующего соответствующего состояния, не меняя его роль. Метаданные, пришедшие после неполного события значения, заполняют начальные свойства состояния, только если они не редактировались вручную. Конфликтующие сохраненные метаданные сохраняются, а определение помечается как устаревшее.

### Функции

- **Связь в реальном времени** : мгновенно получает обновления значений и статусов устройства через WebSocket.
- **Автоматическое обнаружение** : автоматически создает и обновляет структуру устройства и состояния в ioBroker. `zwave-js-ui` узлы.
- **Управление устройством** : Просматривайте уровень заряда батареи, состояние подключения и подробные показатели устройства прямо из интерфейса ioBroker.
- **Обновление прошивки** : Отслеживайте ход обновления прошивки непосредственно через журналы и состояния адаптера.
- **Управление состоянием** : Отправляйте команды и обновляйте значения непосредственно через дерево объектов ioBroker.
- **Поддержка WebSocket** : Вы можете подключиться к `zwave-js-ui` с использованием WebSocket.

## Документация по адаптеру

Необходимо установить zwave-js-ui (возможно перенести устройства zwave2 в zwave-js-ui. Скопируйте файл кэша JSON из /opt/iobroker/iobroker-data/zwave2/ в каталог хранилища Z-Wave JS UI, затем запустите zwave-js-ui) и активировать связь WS.<br> Переключиться с адаптера Z-Wave 2 очень просто, поскольку вся информация хранится на координаторе.<br> Для повторного считывания данных с устройств с батарейным питанием достаточно один раз активировать zwave-js-ui или выполнить миграцию с zwave2.<br>

<img width="1444" height="740" alt="grafik" src="https://github.com/user-attachments/assets/876a81d3-04ab-43c6-914e-86772d0188e1" />
<p></p>

Активируйте настройки WS-сервера в `zwave-js-ui` Для этого мы используем настройки Home Assistant:

<img width="1887" height="479" alt="grafik" src="https://github.com/user-attachments/assets/6ed8cf36-2d91-435f-91d7-86e430bb0c6c" />

## Включение новых устройств

1. Выберите безопасность в `info.inclusion_security` (необязательно). Выбор применяется к одному включению, после чего возвращается к `default`. Неизвестное значение или изменение во время открытого включения не принимается: предыдущий выбор записывается обратно.

| Значение   | Стратегия                                                                                                                           |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `default`  | S2, если устройство его поддерживает, S0 только для устройств, которым он необходим (например, дверные замки), иначе без шифрования |
| `s2`       | S2, если устройство его поддерживает, иначе без шифрования (устройство без S2 не включается с S0)                                   |
| `s0`       | S0, если устройство его поддерживает, также для устройства с S2, иначе без шифрования                                               |
| `insecure` | без шифрования                                                                                                                      |

2. Установите `info.inclusion` в значение `true` и переведите устройство в режим включения.
3. Если устройство запрашивает PIN-код, введите первые 5 цифр его DSK в `info.inclusion_pin`.

`info.inclusion_message` описывает происходящее простым текстом. `info.inclusion_state` содержит то же самое в формате JSON с фиксированными значениями для скриптов и пользовательских интерфейсов:

| Поле        | Ценности                                                                                                                                                                                                                            |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `v`         | версия этого формата: 1                                                                                                                                                                                                             |
| `step`      | `idle`, `open` (устройства могут присоединиться), `securing` (устройство найдено, ключи обмениваются), `pin` (Z-Wave JS ожидает PIN-код). Следующее включение может начаться в `idle`, в том числе пока устройство еще опрашивается |
| `security`  | выбор текущего или последнего включения                                                                                                                                                                                             |
| `endsAt`    | окончание открытого включения (мс), 0 = без обратного отсчета (`open` со значением 0: открыто вне этого адаптера или оставлено открытым из-за потери соединения и закрывается)                                                      |
| `dsk`       | при `pin`: DSK без первых 5 цифр                                                                                                                                                                                                    |
| `end`       | чем завершился последний запуск или включение: `none` (еще выполняется или устройство найдено), `stopped`, `timeout`, `aborted`, `failed`, `refused`, `disconnected`                                                                |
| `endReason` | при `refused`: `busy`, `sending_off` (`info.sendMessageAllowed`), `not_connected`, `error`                                                                                                                                          |
| `devices`   | последние 10 устройств, сначала самые новые                                                                                                                                                                                         |

| Поле устройства                 | Ценности                                                                                                                                                                                                                                                       |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node`, `id`                    | номер узла и идентификатор объекта, например 12 и `nodeID_012`                                                                                                                                                                                                 |
| `step`                          | `found`, `secured` (присоединено), `reading` (опрос), `ready` (опрос завершен, объекты созданы), `failed`. Если последняя попытка опроса завершилась неудачей, пока адаптер не подключен, устройство остается в `reading`, пока Z-Wave JS снова не опросит его |
| `chosen`                        | выбор, с которым оно было включено (`default`, если неизвестен, например, включено другим контроллером)                                                                                                                                                        |
| `security`                      | `s2_access`, `s2_auth`, `s2_unauth`, `s0`, `none`, пусто = еще неизвестно                                                                                                                                                                                      |
| `securityError`                 | пусто, или причина, по которой обмен ключами не удался: `cancelled`, `no_keys`, `no_callbacks`, `timeout`, `wrong_parameters`, `device_cancelled`, `wrong_pin`, `wrong_level`, `s0_downgrade`, `unknown`                                                       |
| `error`                         | при `failed`: `not_secured` (Z-Wave JS не опрашивает устройство после неудачного обмена ключами S2: исключите его и включите снова), `not_reachable`, `attempts` (все попытки опроса завершились неудачей), `disconnected`                                     |
| `foundAt`, `joinedAt`, `doneAt` | время в мс, 0 = еще не было                                                                                                                                                                                                                                    |

## Удаление устройств

Две команды удаляют устройство из сети Z-Wave, для скриптов и пользовательских интерфейсов:

```js
sendTo('zwavews.0', 'startRemoval', { node: 13, mode: 'button' }, answer => log(JSON.stringify(answer)));
sendTo('zwavews.0', 'stopRemoval', {}, answer => log(JSON.stringify(answer)));
```

| `mode`   | Что происходит                                                                                                                                                                                                                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `button` | Z-Wave JS ждёт, пока устройство будет переведено в режим исключения (обычно нажатием его кнопки), в течение 120 секунд. **Любое** устройство, переведённое в режим исключения, покидает сеть, в том числе не то, которое `node`                         |
| `gone`   | для сломанного или потерянного устройства: Z-Wave JS удаляет его из контроллера, если оно не отвечает. Не используйте её для работающего батарейного устройства: оно находится в спящем режиме и тоже не отвечает. `stopRemoval` не может её остановить |

Если Z-Wave JS больше не знает об узле, оба режима лишь удаляют его оставшиеся объекты.

Ответ приходит в течение 5 секунд: `{ ok: true }` (запущено или остановлено, результат придёт в `info.removal_state`) или `{ ok: false, error }` (ничего не запущено, `info.removal_state` не изменён):

| `error`         | Причина                                                                                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `busy`          | выполняется включение или другое удаление либо Z-Wave JS занят. Пока выполняется удаление, включение также отклоняется как `busy`. Для `stopRemoval`: выполняется удаление с режимом `gone` |
| `sending_off`   | `info.sendMessageAllowed` выключен (не относится к `stopRemoval`)                                                                                                                           |
| `not_connected` | нет соединения с Z-Wave JS                                                                                                                                                                  |
| `controller`    | узлом является сам контроллер                                                                                                                                                               |
| `bad_request`   | `node` или `mode` отсутствует или указан неверно                                                                                                                                            |
| `error`         | Z-Wave JS отказал или не ответил вовремя                                                                                                                                                    |

`info.removal_state` возвращает текущее или последнее удаление в виде JSON с фиксированными значениями:

| Поле                                  | Ценности                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `v`                                   | версия этого формата: 1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `step`                                | `idle`, `open` (режим `button`: Z-Wave JS ждёт устройство), `removing` (режим `gone`: выполняется)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `node`, `mode`                        | из команды                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `startedAt`, `endsAt`                 | время в мс; `endsAt` равно 0, если исключение не открыто                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `end`                                 | как завершилось: `none` (ещё выполняется или так и не запускалось), `removed` (узел удалён, его объекты удалены), `other` (покинул сеть другой узел: его объекты сохранены, помечены как удалённые, со статусом `dead`), `answers` (режим `gone`: устройство всё ещё отвечает), `not_failed` (режим `gone`: контроллер не помечает устройство как неисправное), `nothing` (Z-Wave JS завершил исключение без удаления узла: обычно устройство принадлежит другой сети или исключение остановила другая программа), `stopped`, `timeout`, `disconnected` (соединение потеряно или адаптер перезапущен: запустите его снова, чтобы выяснить, покинул ли узел сеть), `failed` |
| `removed`, `removedId`, `removedName` | узел, покинувший сеть: номер, идентификатор объекта и его имя до этого; 0 и пусто, если ни один узел не покинул сеть                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

## Changelog
### **WORK IN PROGRESS**
* (DutchmanNL) add the removal of a device from the Z-Wave network (commands `startRemoval` and `stopRemoval`, state `info.removal_state`), see [Removal of devices](#removal-of-devices)
* (DutchmanNL) fix "node removed" event (read the fields Z-Wave JS sends): a node that left the network is marked as deleted again, with status `dead`

### 2.0.1 (2026-12-26)
* (DutchmanNL) add a security choice for the next inclusion (`info.inclusion_security`: default, S2, S0, unencrypted) and the state of the inclusion and its devices as JSON with fixed values (`info.inclusion_state`)

### 2.0.0 (2026-12-25)
* (arteck) add typeDetector functions

### 1.2.1 (2026-12-23)
* (DutchmanNL) add inclusion of new devices: switch `info.inclusion` (open for 240 seconds, then closes itself; a refused stop is repeated; one the adapter opened is closed at once if it is still open after a lost connection or an adapter restart, end time in `info.inclusion_deadline`), countdown `info.inclusion_timeout`, messages `info.inclusion_message` (opened, closed, security classes, PIN, device joined, interview), S2 PIN via `info.inclusion_pin` (cleared at adapter start); security classes and PIN are answered only for an inclusion the adapter opened
* (DutchmanNL) fix "node added", "grant security classes" and "validate dsk and enter pin" events (read the fields Z-Wave JS sends); create `info.inclusion_status` and `info.exclusion_status`
* (DutchmanNL) fix: a reconnect to Z-Wave JS no longer fakes key presses or scene events: stateless values (metadata `stateful: false`: Central Scene keys, Scene Activation, the Basic and Multilevel Switch event) are created but no longer written with their fallback (0 = KeyPressed, scene 1); only a value notification writes them

### 1.2.0 (2026-11-15)
* (arteck) fix https://github.com/arteck/ioBroker.zwavews/issues/123
* (arteck) fix eventData

### 1.1.0 (2026-08-20)
* (arteck) fix reconnect ws
* (arteck) add re-interview button
* (arteck) fix admin

## License

MIT License

Copyright (c) 2026 Arthur Rupp <arteck@outlook.com>,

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
---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.opcua/README.md
title: Адаптер ioBroker OPC-UA
hash: /iSouUL14Kqsi9RPw17oyXOARzwdxwalweWcAeHL7yQ=
---
![Логотип](../../../en/adapterref/iobroker.opcua/admin/opcua.png)

![Количество установок](https://iobroker.live/badges/opcua-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.opcua.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.opcua.svg)
![Тестирование и выпуск](https://github.com/ioBroker/ioBroker.opcua/actions/workflows/test-and-release.yml/badge.svg)
![NPM](https://nodei.co/npm/iobroker.opcua.png?downloads=true)

# Адаптер ioBroker OPC-UA

Адаптер работает либо как **клиент OPC UA** (он подключается к ПЛК или другому серверу OPC UA и зеркалирует выбранные переменные как состояния ioBroker), либо как **сервер OPC UA** (он публикует состояния ioBroker для клиентов OPC UA, таких как SCADA-системы, Node-RED или UaExpert). Режим выбирается в настройках.

## Клиент

### Связь

- Введите URL конечной точки сервера, например `opc.tcp://192.168.1.10:4840`.
- **Найти конечные точки** запрашивает у сервера, какие режимы безопасности, политики и типы входа он предлагает. Щелкните по строке, чтобы перенять её настройки безопасности.
- **Проверить подключение** выполняет однократное подключение с введенными настройками (экземпляр должен быть запущен) и показывает название и версию сервера либо причину ошибки.
- Аутентификация: анонимная, имя пользователя и пароль или сертификаты ioBroker.
- Если сертификаты не выбраны, адаптер создает собственный самоподписанный сертификат (в папке данных экземпляра, `pki/own`). Если сервер отклоняет подключение, добавьте этот сертификат в доверенные на сервере.
- **Автоматически доверять неизвестным сертификатам** (по умолчанию включено): если эта опция отключена, неизвестный сертификат сервера сохраняется в `pki/rejected`, а подключение отклоняется. Переместите файл в `pki/trusted/certs`, чтобы доверять ему.
- После потери соединения адаптер автоматически переподключается и восстанавливает сеанс и подписку.

### Выбор переменных

На вкладке **Клиент** отображается адресное пространство сервера. Установите флажок у переменной, чтобы создать для неё состояние ioBroker. Переменные с дочерними элементами (члены структуры, свойства вроде единицы измерения) можно раскрыть. Узел также можно добавить по его ID узла, например `ns=3;s="DB_Data"."Value"`.

Для каждой переменной адаптер считывает тип данных, уровень доступа, описание, инженерную единицу и диапазон и создает состояние с соответствующими `type`, `role`, `unit`, `min`, `max`, `read` и `write`.

### Ценности

- Значения поступают по подписке, а не опросом.
- Структуры (например, UDT контроллеров S7-1500) отображаются в виде JSON и также могут записываться в виде JSON.
- Массивы отображаются как массивы JSON.
- Статус OPC UA записывается как качество `q` состояния: значение с плохим качеством сохраняет последнее значение с `q` = `0x41` (или `0x42`, если устройство не подключено, `0x84` при отказе датчика, `0x44` при отказе устройства), а неопределенное значение получает `q` = `0x40`.
- При потере соединения всем состояниям присваивается `q` = `0x42`.
- Чтобы отправить значение на сервер, запишите его с `ack=false`. Если сервер принимает значение, состояние подтверждается с `ack=true` (можно отключить). Если сервер отказывает, в журнал записывается предупреждение с причиной.

### Настройки подписки

| Параметр            | По умолчанию | Описание                                                                                                          |
| ------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------- |
| Интервал публикации | 1000 мс      | Как часто сервер отправляет накопленные изменения                                                                 |
| Интервал выборки    | 100 мс       | Как часто сервер внутренне считывает значения                                                                     |
| Размер очереди      | 10           | Сколько изменений на переменную сервер хранит между двумя публикациями                                            |
| Мертвая зона        | никто        | `absolute`: передавать только изменения больше значения, `percent`: в процентах от диапазона EU. Только для чисел |
| Временная метка     | местный      | `local`: время получения в ioBroker, `source`: временная метка ПЛК, `server`: временная метка сервера OPC UA      |

Интервал выборки, размер очереди и мертвую зону можно задать для каждой переменной в `native` её объекта: `samplingInterval`, `queueSize`, `deadbandType` (`none`, `absolute` или `percent`) и `deadbandValue`.

### Использование в скриптах

Клиент предлагает следующие команды с `sendTo`. Узел можно указать по его ID узла или по ID его состояния ioBroker.

```js
// read one or several nodes
sendTo('opcua.0', 'read', 'ns=3;s="DB_Data"."Temperature"', result => {
    // {nodeId, value: {dataType, value}, statusCode: {value, name}, q, sourceTimestamp, serverTimestamp}
    log(JSON.stringify(result));
});
sendTo('opcua.0', 'read', ['ns=2;i=1001', 'ns=2;i=1002'], results => log(JSON.stringify(results)));

// write a value (the data type is read from the server, if not given)
sendTo('opcua.0', 'write', { nodeId: 'ns=2;i=1001', value: 42 }, result => {
    if (result.error) {
        log(`Cannot write: ${result.error}`, 'warn');
    }
});
// write a structure as JSON
sendTo('opcua.0', 'write', { nodeId: 'ns=3;s="DB_Data"."Recipe"', value: { speed: 10, name: 'test' } });

// call a method
sendTo('opcua.0', 'call', { objectId: 'ns=2;s=Machine', methodId: 'ns=2;s=Machine.Start', inputArguments: [1, 'auto'] }, result => {
    // {statusCode, outputArguments: [...]}
    log(JSON.stringify(result));
});

// read the history of a variable (if the server keeps it)
sendTo('opcua.0', 'history', { nodeId: 'ns=2;i=1001', start: Date.now() - 3600000, end: Date.now(), count: 100 }, result => {
    // {result: [{val, ts, q}, ...]}
    log(JSON.stringify(result));
});

// browse the address space
sendTo('opcua.0', 'browse', 'ns=0;i=85', result => log(JSON.stringify(result.list)));

// subscribe a node (creates the state) or unsubscribe it
sendTo('opcua.0', 'add', { nodeId: 'ns=2;i=1001' });
sendTo('opcua.0', 'del', { nodeId: 'ns=2;i=1001' });
```

Каждая команда отвечает `{error: 'text'}`, если она завершилась ошибкой.

## Сервер

Сервер публикует все состояния, которые соответствуют маскам, например `javascript.0.*, hm-rpc.0.*`. URL: `opc.tcp://<host>:<port>/UA/<name>` (порт по умолчанию 4840).

- Адресное пространство повторяет структуру объектов ioBroker (папка `IOBroker`, затем по одной папке на экземпляр, например `javascript.0`). ID узла переменной: `ns=1;s=<state ID>`.
- Поддерживаемые типы: число (`Double`), строка, логический тип и JSON (как строка). Публикуются имя, описание, единица измерения и диапазон состояния (для чисел с единицей или диапазоном как `AnalogItem` с `EngineeringUnits` и `EURange`).
- Изменения немедленно передаются подписанным клиентам. Качество `q` состояния публикуется как статус OPC UA.
- Клиент может записать состояние, если `common.write` не равно `false`. Значение устанавливается через `ack=false`, чтобы адаптер этого состояния его выполнил. Чтение значения никогда не меняет состояние.
- Новые и удаленные состояния добавляются в адресное пространство или удаляются из него во время работы сервера.
- Вкладка **Сервер** показывает конечные точки, количество опубликованных состояний и подключенных клиентов.

### Безопасность сервера

| Параметр                         | По умолчанию    | Описание                                                                                                       |
| -------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------- |
| Разрешить анонимный доступ       | на              | Клиенты могут подключаться без имени пользователя. Отключите эту возможность, если сеть не является доверенной |
| Разрешить пользователей ioBroker | выключенный     | Клиенты могут входить в систему с именем и паролем пользователя ioBroker                                       |
| Дополнительный пользователь      |                 | Пользователь с паролем только для OPC UA                                                                       |
| Только для чтения                | выключенный     | Клиенты не могут записывать какие-либо значения                                                                |
| Минимальная безопасность         | никто           | `sign` или `signAndEncrypt` запрещает незашифрованные подключения                                              |
| Сертификат сервера               | Самоподписанный | Самоподписанный сертификат создается для каждой установки или используются сертификаты ioBroker                |

Предлагаемые политики безопасности: None (только если разрешено), Basic256Sha256, Aes128\_Sha256\_RsaOaep и Aes256\_Sha256\_RsaPss.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 3.2.1 (2026-12-20)
- (@GermanBluefox) Updated node-opcua to 2.196. It is an ES module now and is loaded with `require()` of Node.js 22
- (@GermanBluefox) Reading the history no longer returns the empty bounding values

### 3.2.0 (2026-12-20)
- (@GermanBluefox) Fixed the empty page on "Test connection" when the password has special characters (#353) and the test uses now the entered URL
- (@GermanBluefox) Added the search of endpoints with their security settings
- (@GermanBluefox) The client creates states with type, role, unit, min, max, read and write from the server (data type, access level, EngineeringUnits, EURange)
- (@GermanBluefox) Structures are shown as JSON and can be written (#13). Members of structures can be expanded in the browser
- (@GermanBluefox) The OPC UA status is written as quality `q`, a lost connection sets `q` of all states to `0x42`, after the reconnection the values are read again
- (@GermanBluefox) "Test connection" explains the usual reasons of a failure (wrong password, untrusted certificate, wrong security mode, wrong address)
- (@GermanBluefox) Writing checks the result of the server, the state is confirmed with `ack=true` only if the server accepted the value
- (@GermanBluefox) Fixed writing of DateTime, Int64 and arrays; values are written without time stamps, so S7 accepts them
- (@GermanBluefox) Added settings for publishing interval, sampling interval, queue size, deadband and time stamp source (also per variable)
- (@GermanBluefox) The subscription is restored after a reconnection, namespace indices are resolved by namespace URI
- (@GermanBluefox) Added the commands `read`, `write`, `call`, `history` and `browse` for scripts
- (@GermanBluefox) Nodes can be added by node ID
- (@GermanBluefox) Server: added authentication (anonymous, ioBroker users, own user), read only mode and minimal security
- (@GermanBluefox) Server: changes are pushed immediately instead of being polled every second, values written by clients are set with `ack=false`
- (@GermanBluefox) Server: reading a value by a client no longer sets the state to `ack=true`
- (@GermanBluefox) Server: name, description, unit and range of the states are published, added and deleted states are updated while running
- (@GermanBluefox) Server: the tab shows the endpoints and the connected clients
- (@GermanBluefox) New instances use the standard port 4840 of OPC UA for the server
- (@GermanBluefox) Every installation creates its own certificate now (in the data folder of the instance), instead of using the certificate delivered with the package. Clients that trusted the old certificate must trust the new one

### 3.1.0 (2026-12-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (@GermanBluefox) The port of the OPC UA server is reported to js-controller 8, which warns when a port is used twice

### 3.0.0 (2026-08-13)
* (@GermanBluefox) The adapter no longer terminates the host process in compact mode
* (@GermanBluefox) Added the missing admin dependency and the role of `info.event`
* (@GermanBluefox) Fixed the authentication with user name and password (#64)
* (@GermanBluefox) Adapter requires js-controller >= 6.0.11 now
* (proarsing) The OPC UA server was fixed and the tags are structured now like a unified namespace
* (proarsing) Connected clients are shown in `info.connection`
* (@GermanBluefox) The server uses now the configured certificates
* (@GermanBluefox) The adapter was migrated to TypeScript
* (@GermanBluefox) GUI was migrated to React 19 and MUI 9
* (@GermanBluefox) GUI uses now the design of admin 8
* (@GermanBluefox) The password is stored encrypted now. It must be entered anew
* (@GermanBluefox) The client subscribes only on its own variables and no longer on all own objects
* (@GermanBluefox) Node.js 22 is required now

### 1.2.1 (2025-07-10)
* (bluefox) GUI was migrated vite
* (bluefox) Backend was changed for new js-controller

## License
The MIT License (MIT)

Copyright (c) 2024-2026, Denis Haev (dogafox@gmail.com)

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
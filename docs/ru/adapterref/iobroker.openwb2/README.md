---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openwb2/README.md
title: ioBroker.openwb2
hash: fQvZuhv5xprN6pHu71xRjepHtFZOkhjtyUPs/rDpFBo=
---
![Логотип](../../../en/adapterref/iobroker.openwb2/admin/openwb2.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.openwb2.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.openwb2.svg)
![Количество установок](https://iobroker.live/badges/openwb2-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/openwb2-stable.svg)
![NPM](https://nodei.co/npm/iobroker.openwb2.png?downloads=true)
![Тестирование и выпуск](https://github.com/seaspotter/ioBroker.openwb2/workflows/Test%20and%20Release/badge.svg)

# ioBroker.openwb2

## Адаптер openwb2 для ioBroker

_Эта инструкция также доступна [на немецком языке](https://github.com/seaspotter/ioBroker.openwb2/blob/main/docs/de/README.md)._

Считывает данные о точках зарядки, счетчиках, аккумуляторе, фотоэлектрических установках (PV) и потребителях с контроллера wallbox [openWB](https://openwb.de) 2 в реальном времени по MQTT и позволяет управлять зарядкой через его HTTP-интерфейс `simpleAPI` из ioBroker.

> **Отказ от ответственности:** это независимый адаптер, поддерживаемый сообществом. Он не связан с компанией openWB GmbH & Co. KG, не одобрен ею и не поддерживается ею. "openWB" является товарным знаком его правообладателя; значок адаптера - официальный логотип openWB, используется с разрешения openWB.

### Чтение через MQTT, запись через HTTP

Этот адаптер считывает данные в реальном времени с MQTT-брокера openWB (`openWB/simpleAPI/#`) и отправляет команды управления через его `simpleAPI` HTTP-интерфейс (`simpleapi.php`). Оба должны быть доступны с вашего хоста ioBroker.

### Требования

- openWB 2.3 или новее - `simpleAPI` всегда активен в этих версиях, ничего включать не нужно.
- Безопасный режим (HTTPS/MQTTS) и поля/операции записи, добавленные ниже как "new in openWB/core#4182", требуют, чтобы на openWB была запущена переписанная на Python версия из этого PR `simpleAPI`. Обычные анонимные HTTP/MQTT продолжают работать со старой PHP-версией `simpleAPI` в любом случае - этот адаптер работает с обеими версиями без дополнительной настройки.

### Конфигурация

Административный интерфейс имеет две вкладки:

- **Подключение** - одно общее поле **Host / IP-адрес** для HTTP- и MQTT-соединения (в обычной конфигурации это одно и то же устройство), а также один переключатель **Безопасное соединение (HTTPS/MQTTS)** - openWB всегда предоставляет оба протокола на стандартном порту для выбранного уровня безопасности (`https`/443 + `mqtts`/8883 или `http`/80 + `mqtt`/1883), поэтому отдельный порт настраивать не нужно. Самоподписанный сертификат openWB принимается автоматически и фиксируется при первом подключении - см. раздел "Закрепление TLS-сертификата" ниже. **Имя пользователя** и **Пароль** - это обычная учетная запись пользователя openWB, используемая как для HTTP, так и для MQTT. Оставьте оба поля пустыми для анонимного доступа (по умолчанию, если не включено собственное управление пользователями openWB). **Проверка соединения** проверяет обе части и сообщает результат для каждой отдельно. **Дополнительно** содержит тайм-аут запроса.
- **Компоненты** - таблица обнаруженных устройств. **Опросить сейчас** добавляет новые обнаруженные точки зарядки, счетчики, аккумуляторы, модули PV и потребители как новые строки, по умолчанию отключенные - отметьте строку и нажмите "Сохранить", чтобы активировать ее и создать ее объекты. Задайте строке **Имя**, чтобы подписать ее в дереве объектов (openWB передает имя по MQTT только для точек зарядки). Снимите отметку или удалите строку, которая вам не нужна; строка, которая больше не обнаруживается, помечается, но не удаляется. Также можно добавить ID вручную. **Интервал проверки новых устройств** повторяет обнаружение в фоновом режиме (по умолчанию отключено). **Значения энергии отображаются как** переключает все накопительные счетчики энергии экземпляра между `Wh` (по умолчанию) и `kWh`.

### Управление пользователями openWB (роли)

Если включено собственное управление пользователями openWB, каждое чтение MQTT и каждая запись HTTP проверяются по роли настроенного пользователя. Запрещенная тема MQTT просто остается без данных (брокер openWB не выдает для этого ошибки), поэтому адаптер вместо этого записывает предупреждение, если в течение 15 секунд после подключения вообще ничего не приходит при включенном управлении пользователями. Скорее всего, роль настроенного пользователя не охватывает эти темы или пользователь вообще не настроен (анонимный доступ при включенном управлении пользователями ничего не видит). Запрещенная HTTP-запись возвращает от openWB явную ошибку (`HTTP 403: Permission denied`), которая записывается в журнал так же, как любая другая неудачная запись.

### Закрепление TLS-сертификата

Сертификат HTTPS/MQTTS openWB самоподписанный (альтернативы, подписанной центром сертификации, нет), поэтому адаптер закрепляет его: первый сертификат, который он видит в безопасном режиме, запоминается (`info.pinnedHttpsCertFingerprint` / `info.pinnedMqttsCertFingerprint`), и каждое последующее подключение должно предъявлять ровно этот же сертификат. Несовпадение отклоняется и громко записывается в журнал. Это ожидаемо после переустановки или переименования openWB, но так же выглядел бы сетевой злоумышленник, выдающий себя за openWB. Чтобы принять намеренно измененный сертификат, очистите соответствующие состояния, указанные выше, и перезапустите экземпляр адаптера.

### Структура объекта

```
openwb2.0.info.connection                  boolean, true while connected to the MQTT broker
openwb2.0.info.pinnedHttpsCertFingerprint  openWB's pinned HTTPS certificate fingerprint, see "TLS
                                             certificate pinning" above; empty until first secure connection
openwb2.0.info.pinnedMqttsCertFingerprint  same, for the MQTTS connection
openwb2.0.chargepoint.<id>.<field>          read-only: power, voltages/currents/powers per phase, soc,
                                             state_str, plug_state, charge_state, rfid, configName, ...
openwb2.0.chargepoint.<id>.control.<field>  writable: chargemode, chargepointLock, maxPriceEco,
                                             instantChargingCurrent/Limit/Amount/Soc,
                                             pvChargingLimit/Amount/Soc/MinCurrent/MinSoc, vehicle
openwb2.0.counter.<id>.<field>              read-only, including localPower (new in openWB/core#4182)
openwb2.0.battery.<id>.<field>              read-only, including stateStr, maxChargePower,
                                             maxDischargePower (new in openWB/core#4182)
openwb2.0.battery.<id>.control.batMode           writable enum: min_soc_bat_mode / ev_mode / bat_mode
openwb2.0.battery.<id>.control.batPowerReserve   writable number, W
openwb2.0.pv.<id>.<field>                   read-only
openwb2.0.consumer.<id>.<field>             read-only, including plugState, rfid, rfidTimestamp,
                                             setPower (new in openWB/core#4182)
openwb2.0.consumer.<id>.control.chargeMode  writable enum: instant / pv / eco / stop / target - new in
                                             openWB/core#4182, refused for consumers openWB doesn't
                                             control (usage type meter_only/self_controlled)
openwb2.0.pv.total.<field>                  read-only: power, exported, monthlyExported, yearlyExported -
                                             system-wide sum across all enabled PV modules
openwb2.0.chargepoint.total.<field>         read-only: power, imported, exported - system-wide sum across
                                             all enabled chargepoints
openwb2.0.battery.total.<field>             read-only: power, imported, exported, dailyImported,
                                             dailyExported - system-wide sum across all enabled batteries,
                                             new in openWB/core#4182
openwb2.0.consumer.total.<field>            read-only: power, imported, exported, dailyImported -
                                             system-wide sum across all enabled consumers, new in
                                             openWB/core#4182
openwb2.0.counter.homeConsumption.<field>   read-only: power, dailyConsumption, totalConsumption,
                                             excludedPower, disengageableSmarthomePower, invalidReadings -
                                             openWB's own estimated whole-house consumption (not a physical
                                             meter); always created, stays null if openWB isn't computing this
```

Поля и каналы, помеченные "new in openWB/core#4182" выше, реализованы по документации самого PR (его `COMPATIBILITY.md`) и исходному коду, но еще не проверены на работающем обновленном устройстве openWB - на момент написания openWB/core#4182 все еще был открыт и не слит.

Значения только для чтения и управляемые элементы записи находятся в отдельных каналах (`chargepoint.<id>.*` и `chargepoint.<id>.control.*`). `batMode`/`batPowerReserve` находятся в собственном канале `control` каждого аккумулятора, хотя базовая настройка является глобальной для всех аккумуляторов.

Счетчики энергии (`imported`/`exported` и их варианты `daily_`/`monthly_`/`yearly_`) по умолчанию выражены в **Вт·ч**; переключить на `kWh` можно на вкладке "Компоненты".

Большинство состояний управления точкой зарядки также показывают реальное значение, подтвержденное устройством, а не просто повтор последней записанной величины.

### Известные ограничения

- Обнаружение компонентов только добавляет строки, и они всегда отключены - оно никогда само по себе не активирует и не удаляет ничего.
- `consumer.<id>.temperatures` (список датчиков переменной длины, новое в openWB/core#4182) пока не реализован - его формат передачи нельзя угадать, и сначала его нужно проверить на работающем устройстве.

## Руководство разработчика

Этот раздел предназначен для разработчика.

### Скрипты в `package.json`

| Название скрипта   | Описание                                                                                                                                |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `build`            | Скомпилировать серверную часть на TypeScript и административный интерфейс на React.                                                     |
| `watch`            | То же самое, но с отслеживанием изменений.                                                                                              |
| `test:ts`          | Выполняет модульные тесты в `src/**/*.test.ts`.                                                                                         |
| `test:package`     | Проверяет, что `package.json` и `io-package.json` корректны.                                                                            |
| `test:integration` | Проверяет запуск адаптера с использованием реального экземпляра ioBroker.                                                               |
| `test`             | Запускает `test:ts` и `test:package`.                                                                                                   |
| `check`            | Проверяет типы как бэкенда, так и интерфейса администратора без компиляции.                                                             |
| `lint`             | Запускает ESLint.                                                                                                                       |
| `translate`        | Переводит тексты интерфейса администратора, см. [`@iobroker/adapter-dev`](https://github.com/ioBroker/adapter-dev#manage-translations). |

### Протестируйте адаптер вручную с помощью dev-server

```bash
dev-server watch
```

Интерфейс ioBroker.admin будет доступен по адресу <http://localhost:8083/>. Подробнее см. в
[`dev-server` документации](https://github.com/ioBroker/dev-server#command-line).

### Публикация адаптера

Релизы автоматически публикуются в npm через GitHub Actions при отправке тега `v<major>.<minor>.<patch>` - см.
`.github/workflows/test-and-release.yml`. Чтобы адаптер был добавлен в репозиторий ioBroker, см.
[ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories#requirements-for-adapter-to-get-added-to-the-latest-repository).

## Changelog
### 1.0.2 (2026-12-12)

- (SeaSpotter) Build tooling only, no behavior change: build/check now use the native TypeScript
  7 compiler, while `typescript-eslint`/`ts-node` (which TypeScript 7 doesn't support yet) keep
  using TypeScript 6 - same split already used by other ioBroker adapters.

### 1.0.1 (2026-12-12)

- (SeaSpotter) Fixed a crash on startup (`UNCAUGHT_EXCEPTION`) affecting every v1.0.0 instance
  with at least one battery or consumer enabled - `'Total battery'`/`'Total consumer'` were
  missing from the name-translation table, and v1.0.0's new battery/consumer totals need exactly
  those on every startup.

### 1.0.0 (2026-12-11)

- (SeaSpotter) **BREAKING CHANGE:** adapter config was reshaped around openWB/core#4182 (simpleAPI's
  move from PHP to Python). `protocol`/`port`/`mqttPort` are replaced by a single **secure**
  on/off switch (openWB always serves HTTP+MQTT on their standard port for the chosen security
  level); `authMethod`/`token`/`mqttUsername`/`mqttPassword` are gone - one `username`/`password`
  pair (a normal openWB user account) now covers both the HTTP and MQTT side. API tokens and
  local adapter-only users are not carried forward - re-enter an openWB user in the Connection
  tab after updating if you used either.
- (SeaSpotter) Added HTTPS and MQTTS (TLS) support, accepting openWB's self-signed certificate
  automatically - previously the adapter could only speak plain HTTP/MQTT, which silently
  stopped working against any openWB with user management (and therefore forced HTTPS) active.
  The certificate is pinned on first connection (see "TLS certificate pinning" above) so a later
  MITM swap is refused and logged instead of silently trusted.
- (SeaSpotter) If openWB's user management is active, logs a clear warning when no openWB user is
  configured, or when nothing arrives over MQTT at all (likely a role without access to these
  topics - openWB's broker denies a topic silently, with no error). HTTP write failures caused by
  an insufficient role now surface their real reason (`HTTP 403: Permission denied`) instead of a
  bare status code - fixed a message-extraction bug that discarded it.
- (SeaSpotter) Added fields and totals introduced by openWB/core#4182: `counter.<id>.localPower`;
  `battery.<id>.stateStr`/`maxChargePower`/`maxDischargePower`; `battery.total.*` and
  `consumer.total.*` (new system-wide sums, like the existing PV/chargepoint totals);
  `consumer.<id>.plugState`/`rfid`/`rfidTimestamp`/`setPower`; and a new writable
  `consumer.<id>.control.chargeMode`. These are implemented from the PR's own documentation and
  source, not yet confirmed against a live, updated openWB device.
- (SeaSpotter) Connection tab: replaced the protocol/port/auth-method/token/separate-MQTT-credential
  fields with the single secure switch and username/password pair described above.
- (SeaSpotter) **BREAKING CHANGE:** dropped Node.js 22 support - this adapter now requires Node.js
  24 or later, matching ioBroker's current minimum. Also updated to `@iobroker/types` 8.0.0.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.4.0 (2026-11-16)

- (SeaSpotter) Code cleanup: removed duplicated logic (shared helpers for building an empty
  per-component-type collection, stripping an MQTT topic's `get/` prefix, and the one-shot
  MQTT-probe connection/timeout plumbing), an unused admin UI prop, and corrected a few stale
  code comments left over from earlier fixes.
- (SeaSpotter) Linked the existing German manual ([docs/de/README.md](https://github.com/seaspotter/ioBroker.openwb2/blob/main/docs/de/README.md)) from
  this README - it existed but wasn't discoverable from here.

### 0.3.10 (2026-11-09)

- (SeaSpotter) Bumped `axios` to 1.21.0 - reviewed the changelog; the only breaking change (custom
  class instances no longer treated as header defaults) doesn't affect this adapter, which only
  ever sets a plain `{ Authorization: ... }` header object.

Older versions are listed in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 SeaSpotter <seatowage@gmail.com>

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
---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.netatmo/README.md
title: ioBroker.netatmo
hash: MHRbijXaU5IGdu/n+78gnpjAy5AOUmlCnpPLZIlsdsM=
---
![Логотип](../../../en/adapterref/iobroker.netatmo/admin/netatmo.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.netatmo.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.netatmo.svg)
![Количество установок](https://iobroker.live/badges/netatmo-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/netatmo-stable.svg)
![NPM](https://nodei.co/npm/iobroker.netatmo.png?downloads=true)
![Тестирование и выпуск](https://github.com/PArns/ioBroker.netatmo/actions/workflows/test-and-release.yml/badge.svg?branch=master)

# ioBroker.netatmo

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) !

## Для чего нужен этот адаптер?

Адаптер подключает ваши устройства Netatmo к ioBroker. Вы видите их значения (например, температуру, дождь, звонок в дверь) как состояния и можете использовать их в скриптах и визуализациях. Некоторыми устройствами также можно управлять (например, включать и выключать камеру, управлять рольставнями).

| Продукт                                                      | Что вы получите                                                  | Нужны собственные данные доступа?               |
| ------------------------------------------------------------ | ---------------------------------------------------------------- | ----------------------------------------------- |
| Метеостанция с модулями (наружный, дождь, ветер, внутренний) | измерения, мин./макс., тренды, батарея                           | нет                                             |
| Тренер по здоровому образу жизни дома                        | качество воздуха, CO2, влажность, шум                            | нет                                             |
| Камеры (Welcome, Presence) и датчики дверей и окон           | статус, события, люди дома, камера вкл./выкл., прямая трансляция | рекомендуется (прямая трансляция только с ними) |
| рольставни iDiamant / Bubendorff                             | положение, открыть/закрыть/стоп                                  | нет                                             |
| Умный видеодомофон                                           | звонок, вызовы, события                                          | да                                              |
| Smart Smoke Alarm, Smart Carbon Monoxide Alarm               | статус, сигналы тревоги                                          | да                                              |

Термостаты и клапаны (Netatmo Energy) не входят в этот адаптер.

## Что вам нужно

- Учетная запись Netatmo с вашими устройствами.
- Рекомендуется: **собственные данные доступа** для интерфейса Netatmo (бесплатно, занимает около 2 минут, см. шаг 2 ниже). Netatmo называет это "приложением", но это не приложение Netatmo на вашем телефоне или планшете. Без собственных данных доступа адаптер использует данные доступа, общие для всех пользователей ioBroker: камеры и рольставни тогда обновляются только каждые 20 минут; звонок, датчики дыма и CO, а также прямая трансляция с камеры требуют собственных данных доступа.
- Только для мгновенных сообщений от камер, звонка, датчиков дыма и CO: [iot adapter](https://github.com/ioBroker/ioBroker.iot) с учетной записью ioBroker Pro (лицензия Assistant или Remote). Без него эти устройства по-прежнему обновляются, только каждые несколько минут, а не сразу.

## Настройка в 3 шага

Откройте настройки экземпляра адаптера.

1. **Выберите ваши продукты** на вкладке "Devices & login".
2. **Собственные данные доступа** (рекомендуется):
   - Нажмите "Create Netatmo app" и войдите в свою учетную запись Netatmo. Это создаст бесплатные данные доступа на сайте для разработчиков <https://dev.netatmo.com>, на телефон ничего не устанавливается.
   - Заполните форму (например, название "ioBroker" и короткое описание) и сохраните.
   - Скопируйте "client ID" и "client secret" нового приложения в два поля настроек адаптера.
3. **Вход**: нажмите "Log in with Netatmo", войдите в аккаунт и разрешите доступ. Адаптер сохранит вход и перезапустится. Если окно не открывается, разрешите всплывающие окна для страницы администратора ioBroker.

Повторяйте шаг 3 каждый раз, когда вы меняете продукты или данные доступа, иначе часть данных может отсутствовать.

Если вы используете камеры, звонок или сигнализацию и у вас есть iot adapter: выберите ваш экземпляр iot на вкладке "Realtime events".

На вкладке "Advanced" вы видите, сколько запросов адаптер отправил в Netatmo за последний час и как часто он сейчас обновляет ваши устройства, см. [Как часто обновляются данные?](#how-often-is-data-updated). Высота над уровнем моря для расчета точки росы берется из Netatmo и отображается там; отмечайте "Enter elevation manually" только если значение неверно.

## Использование данных

Все данные находятся на вкладке "Объекты" в разделе `netatmo.0`, сгруппированные по дому и устройству.

- `netatmo.0.info.connection` показывает, работает ли соединение с Netatmo.
- Статус каждого устройства отображается в папке `info`, см. [Статус устройства](#device-status).
- **Звонок:** `ring` становится `true`, когда кто-то звонит (в том числе если никто не отвечает), и через 60 секунд возвращается к `false`. `incoming_call`, `missed_call` и `accepted_call` показывают время и снимок последнего вызова. Netatmo отправляет эти сообщения с задержкой от нескольких секунд до примерно 2 минут и не всегда сообщает об отвеченном вызове.
- **Камеры:** у каждого известного человека есть `atHome` (`true`, когда он дома) и `last_seen`; когда камера видит известного человека, `atHome` меняется сразу (с iot adapter). Последнее событие каждой камеры находится в `LastEventData.<camera>`: `type` 1 = человек, 2 = животное, 3 = транспортное средство, 4 = сильное движение, 5 = слабое движение у датчика двери/окна, 6 = дверь/окно открыты, 7 = сирена.
- **Ссылки на изображения:** ссылки в `snapshot_url` и `vignette_url` (звонок и камеры) действительны только несколько часов, срок задает Netatmo. После этого ссылка больше не открывается. Используйте их сразу, например, чтобы отправить снимок через Telegram, когда кто-то звонит; для постоянного изображения в визуализации они не подходят.
- **Датчик дыма и CO:** последние тревоги также передаются при каждом обновлении, поэтому они появляются и без iot adapter, только на несколько минут позже.
- **Рольставни:** установите `targetPosition` (0–100 %, `-1` = стоп, `-2` = режим жалюзи для ставней с поворотными ламелями) или используйте кнопки `open`, `close` и `stop`. Netatmo не сообщает об изменениях положения, сделанных пультом или приложением Netatmo, сразу; они появятся при следующем обновлении.

### Как часто обновляются данные?

С 1 марта 2027 года Netatmo разрешает только 100 запросов на пользователя в час (раньше 500). Поэтому адаптер сам планирует обновления, ничего настраивать не нужно:

| Устройства                                  | Как часто                                                                                                                                                                             |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Метеостанция, Home Coach                    | каждые 10 минут, сразу после того как устройство отправит новые значения в Netatmo (это происходит примерно каждые 10 минут; более частые запросы не вернули бы более новых значений) |
| Камеры, звонок, датчики дыма/CO, рольставни | столько раз, сколько позволяют оставшиеся запросы: не чаще чем каждые 5 минут с собственными данными доступа; без собственных данных доступа камеры и рольставни каждые 20 минут      |

Адаптер учитывает каждый запрос, включая переключения (например, жалюзи, видеонаблюдение за камерами), входы в систему и перезапуски, и использует не более 85 из 100 запросов в час. Если вы часто переключаете устройства, адаптер автоматически реже обновляет данные (не реже, чем раз в 30 или 60 минут), а после этого снова обновляет их быстрее. Если Netatmo по-прежнему сообщает о превышении лимита (например, потому что на том же аккаунте Netatmo работают другие программы), адаптер в течение следующих 24 часов использует меньше запросов.

Звонки в дверь, распознанные люди и тревоги при использовании адаптера iot не задерживаются: они сразу приходят как события в реальном времени.

Текущие значения находятся в состояниях `info.requests.lastHour` (запросы за последний час), `info.requests.limit` (максимум, который использует адаптер) и `info.requests.plan` (текущие интервалы обновления).

### Состояние устройства

Для каждого устройства есть папка `info` со значениями, которые Netatmo предоставляет для этого типа устройства:

| Состояние                                                  | Значение                                                                                     |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `info.reachable`                                           | `false`: когда устройство недоступно, например, без подключения к WiFi или радиосвязи        |
| `info.error`                                               | ошибка, сообщаемая Netatmo (камеры, звонок, сигнализация, жалюзи), пусто, если всё в порядке |
| `info.wifi_strength`, `info.rf_strength`                   | уровень сигнала (чем меньше, тем лучше)                                                      |
| `info.wifi_status`, `info.rf_status`                       | сигнал в виде текста: `good`, `average` или `bad` (метеостанция, Home Coach)                 |
| `info.battery`, `info.battery_level`, `info.battery_state` | заряд батареи в %, напряжение в мВ, состояние батареи                                        |
| `info.firmware`                                            | версия прошивки                                                                              |

Информация о том, что устройство стало недоступно или снова доступно, также записывается в журнал.

### Отметить людей как отсутствующих или дома (камеры)

Например, для системы сигнализации в скрипте:

```javascript
// all persons of all homes away
sendTo('netatmo.0', 'setAway');
// all persons of one home away
sendTo('netatmo.0', 'setAway', { homeId: '1234567890abcdefg' });
// only certain persons away
sendTo('netatmo.0', 'setAway', { homeId: '1234567890abcdefg', personsId: ['123123123123123'] });
// same parameters to mark persons as home
sendTo('netatmo.0', 'setHome', { homeId: '1234567890abcdefg' });
```

В качестве `homeId` используется имя верхней папки вашего дома на вкладке «Объекты», а ID людей находятся в папке известных людей.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (@Schimi1983) README: test badge shows the master branch, translation badge removed (the adapter is not translated on Weblate)
* (@Schimi1983) README: picture links of doorbell and cameras are only valid for a few hours

### 4.4.0 (2026-12-02)
* (@Schimi1983) Weather station and Home Coach: the update is timed about one minute after the device has sent new values to Netatmo. Before, the values could be up to 10 minutes old when they were fetched; the number of requests stays the same
* (@Schimi1983) `info.requests.limit` was shown with the quality "initial value" (orange in the objects tab) when the limit equals the default of 85

### 4.3.1 (2026-12-02)
* (@Schimi1983) Netatmo library uses only the timers of the adapter; README links the older changelog

### 4.3.0 (2026-12-02)
* (@Schimi1983) The client secret is stored encrypted; an existing secret is encrypted automatically at the first start. Username and password of the old login (switched off by Netatmo in 2022) are removed from the configuration
* (@Schimi1983) Requests to Netatmo use the fetch built into Node.js instead of the deprecated package `request`, with a timeout of 60 seconds
* (@Schimi1983) Timers via the adapter (cleared automatically when the adapter stops)
* (@Schimi1983) Maintenance: package-lock.json committed, translations in the short format (`admin/i18n/<lang>.json`), tsconfig.json, VS Code settings, `@types/node`, release-script plugin manual-review, Dependabot with random schedule; macOS tests only with Node.js 24 (GitHub often cancels macOS jobs, which skipped the deploy)

### 4.2.1 (2026-12-02)
* (@Schimi1983) README and configuration: "access data" used consistently, cameras (persons at home, event types) described

### 4.2.0 (2026-12-02)
* (@Schimi1983) Configuration and README: which devices need own access data is described correctly (doorbell, smoke and CO alarm, camera live stream)
* (@Schimi1983) chai and mocha removed from devDependencies (included in `@iobroker/testing`)

Older changes: CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2016-2026 Patrick Arns <iobroker@patrick-arns.de>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
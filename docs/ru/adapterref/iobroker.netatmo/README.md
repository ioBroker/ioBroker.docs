---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.netatmo/README.md
title: ioBroker.netatmo
hash: q5bxD0H3kMrxq1CosG4IIqflEdSsRtEtq9Y0tliZrzg=
---
![Логотип](../../../en/adapterref/iobroker.netatmo/admin/netatmo.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.netatmo.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.netatmo.svg)
![Количество установок](https://iobroker.live/badges/netatmo-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/netatmo-stable.svg)
![NPM](https://nodei.co/npm/iobroker.netatmo.png?downloads=true)
![Тестирование и выпуск](https://github.com/PArns/ioBroker.netatmo/actions/workflows/test-and-release.yml/badge.svg?branch=master)

# ioBroker.netatmo

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) !

## Для чего нужен этот адаптер?

Адаптер подключает ваши устройства [Netatmo](https://www.netatmo.com) к ioBroker. Вы видите их значения (например, температуру, дождь, звонок у двери) в виде состояний и можете использовать их в скриптах и визуализациях. Некоторыми устройствами также можно управлять (например, включать и выключать камеру, управлять роллетами).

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
- **Звонок:** `ring` становится `true`, когда кто-то звонит (в том числе если никто не отвечает), и через 60 секунд возвращается к `false`. `incomingCall`, `missedCall` и `acceptedCall` показывают время и снимок последнего вызова. Netatmo отправляет эти сообщения с задержкой от нескольких секунд до примерно 2 минут и не всегда сообщает об отвеченном вызове.
- **Камеры:** у каждого известного человека есть `atHome` (`true`, когда он дома) и `lastSeen`; когда камера видит известного человека, `atHome` меняется сразу (с iot adapter). Последнее событие каждой камеры находится в `lastEventData.<camera>`: `type` 1 = человек, 2 = животное, 3 = транспортное средство, 4 = сильное движение, 5 = слабое движение у датчика двери/окна, 6 = дверь/окно открыты, 7 = сирена.
- **Изображения:** ссылки в `snapshotUrl` и `vignetteUrl` (дверной звонок и камеры) действительны только несколько часов, это время задаёт Netatmo. Поэтому адаптер сразу сохраняет изображение каждого события звонка и камеры, см. [Сохранённые изображения](#stored-pictures).
- **Датчик дыма и CO:** последние тревоги также передаются при каждом обновлении, поэтому они появляются и без iot adapter, только на несколько минут позже.
- **Роллеты:** задайте `targetPosition` (0-100 %, `-1` = остановка, `-2` = режим жалюзи для роллет с поворотными ламелями) или используйте кнопки `open`, `close` и `stop` (только `true` перемещает роллету, `false` ничего не делает). Netatmo не сообщает об изменениях положения, сделанных с помощью пульта или приложения Netatmo, сразу; они появляются при следующем обновлении.

### Как часто обновляются данные?

С 1 марта 2027 года Netatmo разрешает только 100 запросов на пользователя в час (раньше 500). Поэтому адаптер сам планирует обновления, ничего настраивать не нужно:

| Устройства                                  | Как часто                                                                                                                                                                             |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Метеостанция, Home Coach                    | каждые 10 минут, сразу после того как устройство отправит новые значения в Netatmo (это происходит примерно каждые 10 минут; более частые запросы не вернули бы более новых значений) |
| Камеры, звонок, датчики дыма/CO, рольставни | столько раз, сколько позволяют оставшиеся запросы: не чаще чем каждые 5 минут с собственными данными доступа; без собственных данных доступа камеры и рольставни каждые 20 минут      |

Адаптер учитывает каждый запрос, включая переключения (например, жалюзи, видеонаблюдение за камерами), входы в систему и перезапуски, и использует не более 85 из 100 запросов в час. Если вы часто переключаете устройства, адаптер автоматически реже обновляет данные (не реже, чем раз в 30 или 60 минут), а после этого снова обновляет их быстрее. Если Netatmo по-прежнему сообщает о превышении лимита (например, потому что на том же аккаунте Netatmo работают другие программы), адаптер в течение следующих 24 часов использует меньше запросов.

Звонки в дверь, распознанные люди и тревоги при использовании адаптера iot не задерживаются: они сразу приходят как события в реальном времени.

Текущие значения находятся в состояниях `info.requests.lastHour` (запросы за последний час), `info.requests.limit` (максимум, который использует адаптер) и `info.requests.plan` (текущие интервалы обновления).

### Сохранённые изображения

Для дверного звонка и камер адаптер загружает изображение каждого события звонка и камеры и сохраняет его в файлах ioBroker. В папке `pictures` устройства вы найдёте:

- `last`: ссылка на самое новое изображение этого устройства
- по одному состоянию на каждый тип события (например `incomingCall`, `missedCall`, `human`, `animal`, `vehicle`): ссылка на самое новое изображение этого типа
- `<type>List` (только если хранится более одного изображения): список сохранённых изображений с временем и ссылкой

Ссылки начинаются с `/netatmo.0/…` и могут использоваться напрямую в vis и vis-2 (виджет изображения). В браузере они открываются через веб-адаптер, например `http://<ioBroker>:8082/netatmo.0/…`.

В настройках (вкладка "Realtime events") вы задаёте, сколько изображений хранить для каждого устройства и типа события: 1 = только самое новое (по умолчанию), до 50, 0 = не сохранять изображения. Самые старые изображения удаляются автоматически. Большое количество изображений занимает место в файлах ioBroker и в резервной копии.

Кнопка "Delete stored pictures" на той же вкладке удаляет сразу все изображения экземпляра, например, чтобы освободить место.

### Состояние устройства

Для каждого устройства есть папка `info` со значениями, которые Netatmo предоставляет для этого типа устройства:

| Состояние                                                | Значение                                                                                                                                                       |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.reachable`                                         | `false`: когда устройство недоступно, например, без подключения к WiFi или радиосвязи                                                                          |
| `info.unreachable`                                       | противоположность `info.reachable`: `true`, когда устройство офлайн (используется vis и интеграцией с Alexa/Google, чтобы показать устройство как недоступное) |
| `info.error`                                             | ошибка, сообщаемая Netatmo (камеры, звонок, сигнализация, жалюзи), пусто, если всё в порядке                                                                   |
| `info.wifiStrength`, `info.rfStrength`                   | уровень сигнала (чем меньше, тем лучше)                                                                                                                        |
| `info.wifiStatus`, `info.rfStatus`                       | сигнал в виде текста: `good`, `average` или `bad` (метеостанция, Home Coach)                                                                                   |
| `info.battery`, `info.batteryLevel`, `info.batteryState` | заряд батареи в %, напряжение в мВ, состояние батареи                                                                                                          |
| `info.firmware`                                          | версия прошивки                                                                                                                                                |

Информация о том, что устройство стало недоступно или снова доступно, также записывается в журнал.

### Обновление до версии 5: новые имена объектов

Версия 5 упорядочивает объекты. Адаптер делает это автоматически при первом запуске, но **скрипты, виды vis и алиасы, использующие объекты netatmo, нужно один раз изменить вручную**.

- **Новые имена:** все имена начинаются с маленькой буквы и не содержат подчёркиваний, например `LastUpdate` → `lastUpdate`, `Temperature.TemperatureMax` → `temperature.temperatureMax`, `incoming_call` → `incomingCall`, `snapshot_url` → `snapshotUrl`. Исключения: `CO2` → `co2`, `date_setup` → `setupDate`, `Last_fw_Upgrade` → `lastFirmwareUpgrade`. Папки домов и устройств (например `70-ee-50-…`) сохраняют свои имена.
- **Время в виде реальных меток времени:** все времена (например `lastUpdate`, `temperatureMaxDate`, `lastEvent`, `setupDate`) теперь являются числами (миллисекундами), а не текстом. vis, vis-2 и скрипты могут форматировать их напрямую, например `formatDate(getState('netatmo.0.….lastUpdate').val, 'DD.MM.YYYY hh:mm')`.
- **Удалено:** `snapshot_id`, `snapshot_key`, `vignette_id`, `vignette_key`, `face_id`, `face_key` и состояния `…_version`. Это были внутренние ключи Netatmo; используйте вместо них ссылки на изображения (`snapshotUrl`, `vignetteUrl`, `faceUrl`) или [сохранённые изображения](#stored-pictures).
- **История (history, influxdb, sql):** настройки логирования и последнее значение переносятся в новые объекты, логирование продолжается там. Значения, записанные до обновления, остаются в базе данных под старым именем.

<details>
<summary>All renamed names</summary>

| Раньше                       | Теперь                       |
| ---------------------------- | ---------------------------- |
| `AbsoluteHumidity`           | `absoluteHumidity`           |
| `AbsolutePressure`           | `absolutePressure`           |
| `accepted_call`              | `acceptedCall`               |
| `AirQuality`                 | `airQuality`                 |
| `alim_status`                | `alimStatus`                 |
| `battery_level`              | `batteryLevel`               |
| `battery_state`              | `batteryState`               |
| `battery_status`             | `batteryStatus`              |
| `Calibrating`                | `calibrating`                |
| `camera_id`                  | `cameraId`                   |
| `co_detected`                | `coDetected`                 |
| `CO2`                        | `co2`                        |
| `date_setup`                 | `setupDate`                  |
| `detection_chamber_status`   | `detectionChamberStatus`     |
| `DewPoint`                   | `dewPoint`                   |
| `event_id`                   | `eventId`                    |
| `Events`                     | `events`                     |
| `face_url`                   | `faceUrl`                    |
| `GustAngle`                  | `gustAngle`                  |
| `GustStrength`               | `gustStrength`               |
| `HealthIdx`                  | `healthIdx`                  |
| `HealthIdxString`            | `healthIdxString`            |
| `Humidity`                   | `humidity`                   |
| `incoming_call`              | `incomingCall`               |
| `is_arrival`                 | `isArrival`                  |
| `Known`                      | `known`                      |
| `Last_fw_Upgrade`            | `lastFirmwareUpgrade`        |
| `last_seen`                  | `lastSeen`                   |
| `last_setup`                 | `lastSetup`                  |
| `LastEvent`                  | `lastEvent`                  |
| `LastEventData`              | `lastEventData`              |
| `LastEventDeviceId`          | `lastEventDeviceId`          |
| `LastEventId`                | `lastEventId`                |
| `LastEventType`              | `lastEventType`              |
| `LastKnownPersonName`        | `lastKnownPersonName`        |
| `LastKnownPersonSeen`        | `lastKnownPersonSeen`        |
| `LastMovementDetected`       | `lastMovementDetected`       |
| `LastMovementType`           | `lastMovementType`           |
| `LastPushType`               | `lastPushType`               |
| `LastUnknownPersonSeen`      | `lastUnknownPersonSeen`      |
| `LastUpdate`                 | `lastUpdate`                 |
| `missed_call`                | `missedCall`                 |
| `module_id`                  | `moduleId`                   |
| `Noise`                      | `noise`                      |
| `out_of_sight`               | `outOfSight`                 |
| `person_id`                  | `personId`                   |
| `Persons`                    | `persons`                    |
| `Place`                      | `place`                      |
| `Presence`                   | `presence`                   |
| `Pressure`                   | `pressure`                   |
| `PressureTrend`              | `pressureTrend`              |
| `Rain`                       | `rain`                       |
| `rf_status`                  | `rfStatus`                   |
| `rf_strength`                | `rfStrength`                 |
| `sd_status`                  | `sdStatus`                   |
| `setup_date`                 | `setupDate`                  |
| `snapshot_url`               | `snapshotUrl`                |
| `sound_test`                 | `soundTest`                  |
| `sub_type`                   | `subType`                    |
| `sub_type_text`              | `subTypeText`                |
| `subevent_id`                | `subeventId`                 |
| `SubType`                    | `subType`                    |
| `SumRain1`                   | `sumRain1`                   |
| `SumRain1Max`                | `sumRain1Max`                |
| `SumRain1MaxDate`            | `sumRain1MaxDate`            |
| `SumRain24`                  | `sumRain24`                  |
| `SumRain24Max`               | `sumRain24Max`               |
| `SumRain24MaxDate`           | `sumRain24MaxDate`           |
| `tag_big_move`               | `tagBigMove`                 |
| `tag_open`                   | `tagOpen`                    |
| `tag_small_move`             | `tagSmallMove`               |
| `Temperature`                | `temperature`                |
| `TemperatureAbsoluteMax`     | `temperatureAbsoluteMax`     |
| `TemperatureAbsoluteMaxDate` | `temperatureAbsoluteMaxDate` |
| `TemperatureAbsoluteMin`     | `temperatureAbsoluteMin`     |
| `TemperatureAbsoluteMinDate` | `temperatureAbsoluteMinDate` |
| `TemperatureMax`             | `temperatureMax`             |
| `TemperatureMaxDate`         | `temperatureMaxDate`         |
| `TemperatureMin`             | `temperatureMin`             |
| `TemperatureMinDate`         | `temperatureMinDate`         |
| `TemperatureTrend`           | `temperatureTrend`           |
| `Unknown`                    | `unknown`                    |
| `video_id`                   | `videoId`                    |
| `video_status`               | `videoStatus`                |
| `video_url`                  | `videoUrl`                   |
| `vignette_url`               | `vignetteUrl`                |
| `wifi_status`                | `wifiStatus`                 |
| `wifi_strength`              | `wifiStrength`               |
| `Wind`                       | `wind`                       |
| `WindAngle`                  | `windAngle`                  |
| `WindStrength`               | `windStrength`               |
| `<type>_list` (изображения)  | `<type>List`                 |

</details>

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
### 5.1.0 (2026-12-24)

* (@Schimi1983) The shutter buttons `open`, `close` and `stop` react only to `true`; before, writing `false` also moved the shutter. Scripts that move a shutter by writing `false` have to write `true` instead
* (@Schimi1983) Corrected the roles of the shutter buttons `open`, `close` and `stop`, of `rain.rain`, `pressureTrend` and `info.firmware` - only scripts or visualizations that search data points by role are affected and have to be adapted
* (@Schimi1983) Cameras and shutters: a command that could not be carried out (e.g. device offline, request limit reached) no longer stays open or looks as if it was carried out; the state shows the last known value of the device again
* (@Schimi1983) Cameras and doorbell: an event without picture or message no longer shows the picture link and message of the previous event in `lastEventData`
* (@Schimi1983) Cameras: no invalid video link for events of a camera that is offline or without access to the live stream; unknown persons who were removed and are seen again are created completely
* (@Schimi1983) `sendTo`: unknown commands and `setAway`/`setHome` without active cameras are answered with an error instead of no answer
* (@Schimi1983) The client secret and the login code are no longer written to the debug log

### 5.0.1 (2026-12-19)
* (@Schimi1983) Webhook: if Netatmo is briefly unavailable at the start ("Service temporarily unavailable"), the registration is repeated twice after 5 minutes instead of logging an error
* (@Schimi1983) Event pictures: a picture that Netatmo does not provide yet (HTTP 404) is requested once more after 30 seconds; a missing picture is logged as info instead of a warning

### 5.0.0 (2026-12-12)
* (@Schimi1983) **Breaking change:** all object names are now uniform (camelCase, e.g. `LastUpdate` → `lastUpdate`, `incoming_call` → `incomingCall`). The adapter moves the objects automatically, including the last value and the history settings. Scripts, vis and aliases must be adjusted, see [Update to version 5](#update-to-version-5-new-object-names)
* (@Schimi1983) **Breaking change:** all times are timestamps (number) instead of text
* (@Schimi1983) Removed the internal Netatmo keys `snapshot_id`, `snapshot_key`, `vignette_id`, `vignette_key`, `face_id`, `face_key` and the `…_version` states
* (@Schimi1983) Roles: CO2 of the Home Coach is `value.co2`, its device ID `info.mac`, picture links of the last event `url.cam`
* (@Schimi1983) New state `info.unreachable` (role `indicator.maintenance.unreach`) next to `info.reachable`, so vis and iot detect offline devices (#323)

### 4.6.0 (2026-12-09)
* (@Schimi1983) Maintenance: release builds no longer wait for a macOS test runner
* (@Schimi1983) The adapter runs in compact mode again: each instance keeps its own data, so several instances can share one process (#313)
* (@Schimi1983) The adapter is now written in TypeScript. Objects, states and settings stay the same; nothing to do after the update
* (@Schimi1983) Home Coach without location data, shutters/CO alarms without rooms and realtime events without device ID no longer stop the update with an error
* (@Schimi1983) Cameras: errors of `setAway`/`setHome` (sendTo) are now returned to the script instead of no answer
* (@Schimi1983) The message after deleting the stored pictures is shown in German on German systems
* (@Schimi1983) Dependencies `moment` and `dewpoint` removed (dew point calculated by the adapter itself, same formula)

### 4.5.0 (2026-12-09)
* (@Schimi1983) Doorbell and cameras: the picture of each ring and camera event is stored in the ioBroker files (links from Netatmo expire after a few hours); number of pictures per device and event type adjustable, links in the folder `pictures` of the device (#312)
* (@Schimi1983) Outdoor cameras (Presence): the sub-events of the event history (`Presence.event-*`) are filled again from the current Netatmo answer, with time, message and picture links per sub-event; the camera of an event is stored again (#178)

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
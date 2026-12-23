---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.viessmannapi/README.md
title: ioBroker.viessmannapi
hash: V99iW0GEYGLYcJp53vEL/fjltPUW4JFlBMil/iMtt1A=
---
![Логотип](../../../en/adapterref/iobroker.viessmannapi/admin/viessmannapi.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.viessmannapi.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.viessmannapi.svg)
![Количество установок (последнее)](https://iobroker.live/badges/viessmannapi-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/viessmannapi-stable.svg)
![Статус зависимостей](https://img.shields.io/david/TA2k/iobroker.viessmannapi.svg)
![NPM](https://nodei.co/npm/iobroker.viessmannapi.png?downloads=true)
![Тестирование и выпуск](https://github.com/TA2k/ioBroker.viessmannapi/workflows/Test%20and%20Release/badge.svg)

# ioBroker.viessmannapi

## адаптер viessmannapi для ioBroker

Адаптер для Viessmannapi

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

**Для API Viessmann требуется идентификатор клиента (client ID)**
Перейдите на <https://app.developer.viessmann-climatesolutions.com/> и создайте client ID со следующими параметрами:

Имя: iobroker

**Отключите Google reCAPTCHA**

URI: <http://localhost:4200/>

Скопируйте client ID в настройки адаптера

**Наружную температуру можно найти, например, здесь:
viessmannapi.0.XXXXX.0.features.heating.sensors.temperature.outside.properties.value.value**

**Удалённые команды доступны по адресу
viessmannapi.0.XXXXX.0.features.heating.dhw\.temperature.main.commands.setTargetTemperature.setValue**

**Список совместимости**:
<https://documentation.viessmann.com/static/compatibility>

**Контроллеры для настенных или компактных установок**

Vitotronic 200, тип HO1, HO1A, HO1B, HO1D, HO2B, HO2C
Vitotronic 200 RF, тип HO1C, HO1E

**Контроллеры для напольных котлов**

Vitotronic 200, тип KO1B, KO2B, KW6, KW6A, KW6B, KW1, KW2, KW4, KW5
Vitotronic 300, тип KW3

**Контроллеры для тепловых насосов и гибридных установок**

Vitotronic 200, тип WO1A, WO1B, WO1C

**Контроллеры для котлов на твёрдом топливе**

Vitoligno 200-S с Ecotronic (начиная с версии ПО 2.03)
Vitoligno 250-S с Ecotronic (начиная с версии ПО 2.00)
Vitoligno 300-C с Ecotronic (начиная с версии ПО 2.12)
Vitoligno 300-P с Vitotronic 200 FO1
Vitoligno 300-S с Ecotronic (начиная с версии ПО 2.04)

**Список всех точек данных:
<https://documentation.viessmann.com/static/iot/data-points>**

**Вопросы об отсутствующих точках данных задавайте непосредственно в Viessmann:
<https://www.viessmann-community.com/t5/The-Viessmann-API/bd-p/dev-viessmann-api>**

Примеры:

```
Supply temperature:
viessmannapi.0.XXXX.features.heating.circuits.0.sensors.temperature.supply.properties.value.value,

Number of burner starts:
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.starts.value

Operating hours
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.hours.value

Boiler temperature
viessmannapi.0.XXXXX.features.heating.boiler.sensors.temperature.main.properties.unit.value

Compressor active:		viessmannapi.0.xxx.0.features.heating.compressors.0.properties.active.value
Heating circuit pump active:	viessmannapi.0.xxx.0.features.heating.circuits.1.circulation.pump.properties.status.value
Hot water charging:		viessmannapi.0.xxx.0.features.heating.dhw.charging.properties.active.value
Heating mode:			viessmannapi.0.xxx.0.features.heating.circuits.1.operating.modes.active.properties.value.value
Heating program:		viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.active.properties.value.value
Temperature program normal:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.normal.properties.temperature.value
Temperature program reduced:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.reduced.properties.temperature.value
Hot water target temperature:	viessmannapi.0.xxx.0.features.heating.dhw.temperature.properties.value.value
Hot water actual temperature:	viessmannapi.0.xxx.0.features.heating.dhw.sensors.temperature.dhwCylinder.properties.value.value
Outside temperature sensor:	viessmannapi.0.xxx.0.features.heating.sensors.temperature.outside.properties.value.value
Statistics compressor starts:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.starts.value
Statistics compressor hours:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.hours.value
Temperature sensors of the heating circuits:   viessmannapi.0.xxxxxxx.0.features.heating.circuits.0.sensors.temperature.supply.properties.value.value

Primary circuit supply temperature:	viessmann.0.xxx.0.features.heating.primaryCircuit.sensors.temperature.supply.properties.value.value
Secondary circuit supply temperature:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.supply.properties.value.value
Secondary circuit return temperature:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.return.properties.value.value
?					viessmann.0.xxx.0.features.heating.sensors.temperature.return.properties.value.value

```

**Пример настройки расписания:**

```
var standard = '{"mon":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"tue":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "wed":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"thu":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "fri":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"sat":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "sun":[{"start":"00:00","end":"24:00","mode":"standard","position":0}]}'

setState("viessmannapi.0.xxxxxxx.0.features.ventilation.schedule.commands.setSchedule.setValue", JSON.parse(standard));
```

## Идентификаторы точек данных, установки и шлюзы

Идентификаторы устройств имеют один из двух форматов, который выбирается на странице "Polling" в разделе "Data point ids":

- **Идентификаторы с серийным номером шлюза**: `viessmannapi.0.<installation>.<gateway serial>.<device>`. Идентификаторы зависят только от идентификатора установки и серийного номера шлюза, поэтому два шлюза, в каждом из которых есть устройство `0`, не конфликтуют, и ни порядок, ни количество шлюзов, возвращаемых API, на них не влияют.
- **Прежние идентификаторы**: `viessmannapi.0.<installation>.<device>`, как в версии 2.6.2 и более ранних.
- **Автоматически** (по умолчанию): формат определяется один раз, при первом запуске после того, как API передал установки (до этого ничего не создается), и затем сохраняется в настройках экземпляра; js-controller однократно перезапускает экземпляр после сохранения. Экземпляр, у которого уже есть устройства с `<installation>.<device>`, или точки данных левее них `<installation>.<device>.features…` / `.general…` (например, состояния, сохраненные из-за настроек истории), сохраняет прежние идентификаторы, а новый экземпляр использует идентификаторы с серийным номером шлюза. Таким образом, существующие установки сохраняют свои идентификаторы после обновления без каких-либо действий, а удаление объектов впоследствии не меняет идентификаторы. В журнале при каждом запуске указывается используемый формат (`Data point ids ...`). Если настройки не удалось сохранить, в журнал записывается предупреждение, и формат будет определен заново при следующем запуске.

Чтобы изменить формат позже, выберите его явно. При переключении точки данных создаются под новыми идентификаторами; старые объекты остаются, но больше не обновляются (удалите их вручную, адаптируйте скрипты и визуализации). Повторная установка адаптера снова начинается с "Automatic" и, если объектов нет, выбирает идентификаторы с серийным номером шлюза; чтобы вернуть старые идентификаторы, задайте "Previous ids" до первого запуска.

На той же странице три списка определяют, что будет считывать адаптер. Они заполняются только тогда, когда экземпляр запущен и выполнен вход: сначала сохраните учетные данные, дождитесь запуска адаптера, а затем сделайте выбор.

- **Установки**: пусто = все установки. Невыбранные установки не запрашиваются и не создаются; их существующие точки данных остаются без изменений.
- **Шлюзы**: пусто = при идентификаторах с серийным номером шлюза все шлюзы, в том числе те, что оффлайн на момент запуска адаптера; при прежних идентификаторах один шлюз на установку, то есть первый онлайн-шлюз с номером "Gateway number" (1 = первый онлайн-шлюз, как в 2.6.2). В остальных случаях считываются ровно выбранные шлюзы, ниже их серийного номера, и "Gateway number" не используется. Шлюз, выбранный по серийному номеру, который оффлайн на момент запуска адаптера, все равно считывается (одна информационная строка в журнале); его значения обновятся, как только он начнет отвечать, а его ошибки записываются в журнал один раз, пока он снова не начнет отвечать. Выбранный шлюз, которого больше не существует, пропускается (одна информационная строка в журнале), и его место никакой другой шлюз не занимает.
- **Шлюзы, сохраняющие прежние точки данных** (только прежние идентификаторы): выбранный шлюз, указанный здесь, сохраняет свои устройства с `viessmannapi.0.<installation>.<device>`. Не более одного на установку; если указано несколько, учитывается тот, у которого наименьшее значение `<installation>:<serial>` (в предупреждении он будет назван). Пока он отсутствует, эти идентификаторы не обновляются, и никакой другой шлюз в них не записывается.

Команды (`setValue`) отправляются на шлюз, которому принадлежит устройство. Каждое считываемое устройство стоит одного вызова API при каждом обновлении (бесплатный тариф допускает 1450 вызовов в день), поэтому считывание всех шлюзов установки обходится дороже, чем считывание одного; разрешенный список устройств применяется к устройствам всех шлюзов. Если регулярные вызовы превышают 1450 в день, при запуске появляется предупреждение с указанием количества опрашиваемых устройств, интервала и числа вызовов в день.

## Уменьшите количество точек данных

API Viessmann передаёт очень много точек данных. В настройках экземпляра их количество можно уменьшить на странице «Точки данных».
По умолчанию все параметры отключены; без них адаптер работает как прежде. Пути оставшихся точек данных не меняются.

| Параметр                                                  | Эффект                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Только эти функции (список разрешённых)                   | Создаются и обновляются только перечисленные функции, например `heating.dhw.*, heating.circuits.0.*`                                                                                                                                                                                                            |
| Не эти функции (список исключений)                        | Перечисленные функции не создаются и не обновляются, например `device.messages.*`                                                                                                                                                                                                                               |
| Только значения и команды (без метаданных)                | Точки данных для метаданных не создаются: `feature`, `gatewayId`, `deviceId`, `apiVersion`, `isEnabled`, `isReady`, `uri` для каждой функции, `type` для каждого свойства, `name` и `params` для каждой команды. Значения (`properties`), `timestamp` и команды (`uri`, `isExecutable`, `setValue`) сохраняются |
| Не получать события шлюза                                 | Папка `events` больше не запрашивается                                                                                                                                                                                                                                                                          |
| Удалять отфильтрованные точки данных при запуске адаптера | При запуске адаптера удаляются существующие объекты, которые исключаются приведёнными выше настройками. Это относится также к функциям устройств, которых нет в списке разрешённых устройств, и к `events`. Объекты со своими настройками (например, история) никогда не удаляются                              |

Примечания:

- В обоих списках `*` допускается только в конце: `heating.dhw.*` соответствует `heating.dhw` и всему, что находится ниже. Без `*` имя должно совпадать точно.
- Без опции удаления отфильтрованные точки данных сохраняют последнее значение и больше не обновляются.
- Если опцию снова отключить, адаптер создаст точки данных при следующем запуске.

## Changelog
### **WORK IN PROGRESS**

- the adapter now requires admin 7.6.20 or newer.
- feat: new instances read all gateways with ids `<installation>.<gateway serial>.<device>`; existing instances keep `<installation>.<device>` (detected once and stored in the setting "Data point ids"); installations and gateways can be selected in the settings (#80, #53)
- feat: warning at start when the regular requests exceed 1450 per day
- fix: update intervals are limited to 1440 minutes; longer ones stopped the adapter at start
- fix: help texts of the installation and gateway selection are translated
- fix: empty objects in the API answer (e.g. `commands: {}`) no longer create empty channels; empty channels that already exist stay and can be deleted by hand (#132)

### 2.6.2 (2026-12-13)

- the adapter now requires Node.js 22 or newer, js-controller 6.0.11 or newer and admin 7.6.17 or newer.
- fix: errors while writing objects/states (e.g. a DB call failing, unexpected array elements) are logged with the state id and no longer crash the adapter
- fix: arrays of booleans create boolean states instead of empty channels
- fix: when an array in the API response gets shorter, becomes a single value or null, or has a null entry, the states it no longer has are set to null once instead of keeping old values
- fix: installations are fetched again on the next poll when the fetch at start failed, and the events are read then; an empty installation list is checked once an hour; info.connection is only true while installations are known (#103, #138)
- fix: a failed login is retried, at start and after a failed token refresh: temporary failures after 1, 2, 4 ... min up to hourly, logins rejected by Viessmann (wrong password, client not registered) hourly with one error line per streak; no polls while a login is pending; no token request without an authorization code (#45, #27)
- fix: with several installations, one without a gateway at gatewayIndex no longer stops the others; an invalid gatewayIndex falls back to the first gateway (#80)
- fix: after HTTP 429 all API requests pause until the limit resets; several commands in a row trigger one refresh (#138)
- fix: multi-parameter commands keep the value types of the JSON (true, "", "0815"); invalid JSON is no longer sent as {}
- fix: tokens and authorization code no longer appear in the debug log
- fix: API requests time out after 30 s; a request the API does not answer is one info line and is retried at the next poll, instead of error lines
- fix: installation and gateway states such as aggregatedStatus are refreshed about once an hour with the same ids as at start, unless the daily request budget is nearly used up (#51); devices read at start only are named in the log
- fix: one-time cleanup of disabled features keeps objects with history settings
- fix: no timers or requests are started after the adapter was stopped
- fix: commands are only sent to the Viessmann API host
- fix: setValue is acknowledged when the command was executed, never over a newer value
- fix: the refresh token is kept when a token refresh answer carries none; the token refresh interval falls back to 3500 s without a usable expires_in
- fix: a response with a single feature is now stored under the feature name and the filters apply to it; for devices that deliver exactly one feature the ids move (e.g. features.properties.value.value -> features.device.serial.properties.value.value), the old objects stay but are no longer updated (#141, #105)

### 2.6.1 (2026-12-12)

- fix: no warning on every poll when the API changes the shape of a value (#145, #146): `null` is no longer written into a channel created for a former object, a single value replaces such a channel by a state, a `common.type` that is missing or does not fit the value is corrected (`mixed` if it keeps changing)
- fix: numbers with 16-17 significant digits (e.g. `1566.1000000000001`) are no longer stored as strings
- fix: commands with a single object parameter (e.g. `setSchedule`) now send the JSON written to `setValue` as an object instead of a string; boolean parameters are no longer sent as 1/0

### 2.6.0 (2026-11-24)

- optional filters to reduce the number of objects: feature blocklist, skip metadata states, disable events, delete filtered objects
- new settings page (jsonConfig) with grouped options, help texts and tooltips

### 2.5.0 (2026-07-16)

- cleanup disabled features (e.g. unused RoomControl rooms) once and skip them server-side via skipDisabled

### 2.4.5 (2026-05-01)

- remove logbook from objects

## License

MIT License

Copyright (c) 2023-2026 TA2k <tombox2020@gmail.com>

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
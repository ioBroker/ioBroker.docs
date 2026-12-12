---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.viessmannapi/README.md
title: ioBroker.viessmannapi
hash: m9mSQzHstyWwztmnxul9Y0kPE5nSptUQ3vRyoc49/7g=
---
![Логотип](../../../en/adapterref/iobroker.viessmannapi/admin/viessmannapi.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.viessmannapi.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.viessmannapi.svg)
![Количество установок (последнее)](https://iobroker.live/badges/viessmannapi-installed.svg)
![Количество установок (stable)](https://iobroker.live/badges/viessmannapi-stable.svg)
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

### 2.4.4 (2025-12-16)

- fix for depreacted endpoint

### 2.4.3 (2025-08-10)

- fix for new role preventing data update

### 2.4.2 (2025-07-11)

- change api host name

### 2.4.1 (2025-03-31)

- Update to new viessmann api

### 2.4.0

- Add allow list to prevent rate limit with ViCare Einzelraumsteuerung

### 2.3.2

- (TA2k) Fix Login flow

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
---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.hass/README.md
title: ioBroker.hass
hash: DROei4t2HhPUVskkVbAy0GqSg1RL8oUnq701zHWJFN0=
---
![Логотип](../../../en/adapterref/iobroker.hass/admin/hass.svg)

![Количество установок](https://iobroker.live/badges/hass-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.hass.svg)
![Тестирование и выпуск](https://github.com/ioBroker/ioBroker.hass/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/hass/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.hass.svg)

# ioBroker.hass

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

Этот адаптер позволяет подключить Home Assistant к ioBroker.

## Использование

Создайте долгосрочный токен в HASS и используйте его в качестве пароля (скопируйте его также в поле повтора).

Затем система должна считать все атрибуты для всех устройств. Службы могут быть управляемыми (например, "turn\_on"). Для управления службами у вас есть два варианта:

### Установите прямое значение

Установите состояние со значением ack=false, которое не является строкой (например, логическое значение true), тогда оно будет активировано и в HASS без дополнительных данных сервиса. Это будет работать только в том случае, если у сервиса есть одно поле для отправки — тогда значение будет отправлено как это поле! Если у сервиса больше одного поля, вы найдете предупреждение в журнале, содержащее более подробную информацию о полях, которые могут быть отправлены, например:

```
Please make sure to provide a stringified JSON as value to set relevant fields! Please refer to the Readme for details!
Allowed field keys are: temperature, target_temp_high, target_temp_low, hvac_mode
```

### Задайте строковый JSON для предоставления одного или нескольких полей.

Установите состояние с помощью строкового значения ack=false, представляющего собой строковый JSON-объект, который будет использоваться для вызова сервиса и в качестве данных сервиса.

Для последнего варианта в функции light.turn\_off, например, `{"transition":10,"flash":"short"}` Эти два параметра сервисных данных передаются вместе с вызовом в HASS. Доступные поля с точным определением данных можно увидеть в JSON-определении объекта ioBroker. `native` Раздел полей будет выглядеть следующим образом в приведенном выше примере:

```json5
{
    // ...
    native: {
        fields: {
            transition: {
                name: 'Transition',
                description: 'Duration it takes to get to next state.',
                selector: {
                    number: {
                        min: 0,
                        max: 300,
                        unit_of_measurement: 'seconds',
                    },
                },
            },
            flash: {
                name: 'Flash',
                description: 'If the light should flash.',
                advanced: true,
                selector: {
                    select: {
                        options: ['long', 'short'],
                    },
                },
            },
        },
        entity_id: 'light.mi_control_hub_light',
        attr: 'turn_off',
        type: 'light',
    },
    //...
}
```

Для некоторых сервисов, таких как set\_speed, требуется передавать JSON-объект, например: `{speed: "high"}` В общем случае, это необходимо для предоставления требуемых значений. В данном случае определение поля выглядит, например, так:

```json5
{
    //...
    native: {
        fields: {
            speed: {
                name: 'Speed',
                description: 'Speed setting.',
                required: true,
                example: 'low',
                selector: {
                    text: null,
                },
            },
        },
        // ...
    },
    // ...
}
```

### Включение и выключение с помощью `state_boolean`

Объект `state` отображает состояние, передаваемое Home Assistant, и доступен только для чтения. Сущности домена, для которых доступны сервисы `turn_on` и `turn_off` (например, `light`, `switch`, `fan`, `input_boolean`), дополнительно получают объект `state_boolean`: запись значения `true` или `false` вызывает `turn_on` или `turn_off`. Сущности, состояние которых равно on/off, но которые нельзя переключить (`binary_sensor`, `update`, `calendar`, `schedule`, `group`), получают объект `state_boolean` только для чтения. У других сущностей (например, `sensor`, `cover`) объекта `state_boolean` нет.

Значение `state_boolean` равно `true`, если сущность `on`, `null`, если её состояние `unavailable` или `unknown`, и `false` в остальных случаях.

### Имена

Объекты получают имена от имени сущности в Home Assistant (`friendly_name`). Если сущность переименована в Home Assistant, её объекты переименовываются тоже, за исключением имён, которые были изменены в ioBroker.

### Вызов любого сервиса (в том числе интеграций)

Объекты сервисов сущности охватывают только сервисы её собственного домена, например `vacuum.start` для сущностей `vacuum.*`. Многие интеграции регистрируют сервисы под своим доменом, например `dreame_vacuum.vacuum_clean_segment`. Включите опцию **Create objects for all services**, чтобы получить объект для каждого сервиса Home Assistant в разделе `services.<domain>.<service>`. Его раздел `native` показывает поля сервиса (`fields`) и то, вызывается ли он для сущностей, устройств или зон (`target`).

Чтобы вызвать сервис, запишите (ack=false) строку с JSON-объектом, содержащим данные сервиса. Ключ `target` задаёт цель вызова:

```json
{ "segments": "1", "repeats": "1", "suction_level": "2", "target": { "device_id": "5e8440f65355cab29dcced160630662e" } }
```

to `hass.0.services.dreame_vacuum.vacuum_clean_segment`. `entity_id`, `device_id` или `area_id` также можно указать непосредственно в данных. Значение, не являющееся JSON-объектом (например, `true`), вызывает сервис без данных или с этим значением в качестве поля, если у сервиса ровно одно поле.

Сервисы, которые возвращают данные (например, `weather.get_forecasts`, `calendar.get_events`, `todo.get_items`), записывают возвращённые данные в виде JSON в тот же объект (ack=true). Например, чтобы получить прогноз на день, запишите `{"type": "daily", "target": {"entity_id": "weather.home"}}` в `hass.0.services.weather.get_forecasts`.

Сервисы, которые Home Assistant больше не сообщает, удаляются, а все объекты сервисов удаляются при отключении опции (кроме объектов с пользовательскими настройками, например истории). Отдельные сервисы или домены можно исключить с помощью шаблонов путей объектов, например `services.notify.*` (см. [Entity exclude filter](#entity-exclude-filter)).

### Группировка сущностей по устройствам

По умолчанию все сущности создаются в `entities.<entity_id>`, поэтому сущности одного устройства распределяются по нескольким доменам. Чтобы объединить сущности устройства в один объект, включите опцию **Group entities by Home Assistant device**. Тогда сущности устройства будут размещены под объектом устройства, название которого соответствует имени устройства в Home Assistant (если пользователь задал его, используется это имя):

```
hass.0.entities.5e8440f65355cab29dcced160630662e                          (device "Coffee machine")
hass.0.entities.5e8440f65355cab29dcced160630662e.switch_coffee_machine    (channel, entity switch.coffee_machine)
hass.0.entities.5e8440f65355cab29dcced160630662e.switch_coffee_machine.state
hass.0.entities.5e8440f65355cab29dcced160630662e.sensor_coffee_machine_power
hass.0.entities.zone.home                                                 (entity without device: unchanged)
```

Ключом устройства служит его `device_id` в Home Assistant, поэтому при переименовании устройства ключ не меняется. Для этого адаптер читает реестр сущностей и реестр устройств Home Assistant. Если эти реестры не удаётся прочитать, синхронизация пропускается (с предупреждением), поэтому никакие объекты не перемещаются и не удаляются.

**Переключение опции меняет ID объектов.** После следующего запуска объекты в старой структуре будут удалены и созданы заново в новой. Объекты с пользовательскими настройками (например, history, influxdb, sql) сохраняются в старой структуре, и в журнале появляется соответствующее сообщение: настройте их заново для новых объектов и удалите старые вручную. Если опция включена, шаблоны путей объектов в [Entity exclude filter](#entity-exclude-filter) указывают на новый путь, например `entities.*.sensor_*.device_class`.

## Конфигурация

Есть хорошая статья об этой связи.

Пожалуйста, проверьте это: <https://www.smarthomejetzt.de/mit-iobroker-auf-eine-home-assistant-hass-io-installation-und-die-geraete-zugreifen/>

**К сожалению, только на немецком языке, но [Google Translate работает довольно хорошо.](https://translate.google.com/translate?hl=en\&sl=de\&tl=en\&u=https%3A%2F%2Fwww.smarthomejetzt.de%2Fmit-iobroker-auf-eine-home-assistant-hass-io-installation-und-die-geraete-zugreifen%2F)**

### Защищенное соединение (wss)

Включите **Secure**, если Home Assistant доступен через HTTPS. Если Home Assistant использует самоподписанный сертификат или сертификат вашего собственного (частного) центра сертификации (CA), соединение завершится ошибкой `self-signed certificate` или `self-signed certificate in certificate chain`. В этом случае можно либо

- включить **Ignore certificate errors**. Сертификат Home Assistant в этом случае вообще не проверяется, поэтому используйте эту опцию только в доверенных сетях, либо
- оставить проверку включенной и разрешить Node.js доверять хранилищу сертификатов CA вашей операционной системы (куда установлен ваш собственный CA): `iobroker object extend system.adapter.hass.0 '{"common":{"nodeProcessParams":["--use-system-ca"]}}'`

## Фильтр исключения сущности

При желании можно ограничить список объектов Home Assistant, синхронизируемых с ioBroker.

Каждая непустая строка в поле **«Исключить шаблоны»** (кроме комментариев) представляет собой шаблон (только шаблоны). `*` является подстановочным знаком и соответствует любой последовательности символов, включая `.` Сопоставление чувствительно к регистру и привязано к полному идентификатору. Существует два типа шаблонов:

- **Шаблоны сущностей** (все шаблоны, не начинающиеся с `entities.` или `services.`) сопоставляются только с полным `entity_id` (например, `switch.living_room`).
- **Шаблоны путей объектов** начинаются с `entities.` или `services.` и сопоставляются с идентификатором объекта ioBroker без префикса экземпляра (например, `entities.sensor.living_room_temperature.device_class` или `services.notify.*`). Префикс экземпляра может быть включён (например, `hass.0.entities.…`), поэтому идентификаторы, скопированные из браузера объектов, тоже работают.

Сущность, соответствующая шаблону сущности, или канал которой `entities.<entity_id>` соответствует шаблону пути к объекту, то есть:

- Пропускается при создании или обновлении объектов (начальная синхронизация и повторная синхронизация).
- Игнорируется при изменении состояния в HASS (в ioBroker не запускаются операции записи состояния).

Отдельный объект состояния, атрибута или сервиса, соответствующий шаблону пути объекта, пропускается по отдельности. Это можно использовать для удаления лишних атрибутов, таких как `device_class` или `state_class` без удаления самого датчика. Шаблоны сущностей никогда не совпадают с путями объектов: `*battery*` удаляет элементы батареи, но не саму батарею. `battery_level` атрибут других сущностей.

Строки, начинающиеся с `#` рассматриваются как комментарии.

Примеры:

```
# Drop every entity whose name starts with `iob_`, regardless of domain:
*.iob_*

# Drop sensors only:
sensor.iob_*

# Drop a whole ioBroker object subtree:
entities.device_tracker.*

# Drop noisy attributes from all synced entities while keeping the main state:
entities.*.*.device_class
entities.*.*.state_class
```

Установите **флажок «Подробное логирование»,** чтобы регистрировать все исключенные записи. `entity_id` индивидуально во время первой синхронизации (требуется уровень логирования адаптера) `info` или `debug` Последующие повторные синхронизации выводят только общее количество событий, чтобы журнал оставался чистым.

Пустой список шаблонов оставляет поведение адаптера идентичным предыдущим версиям.

## Крупные установки

js-controller выдает предупреждение, если экземпляр адаптера содержит больше объектов, чем установленный лимит предупреждений (по умолчанию 5000). В Home Assistant это ограничение легко может быть превышено, поэтому адаптер устанавливает лимит по умолчанию в 30000 (js-controller >= 7.1.2). Если предупреждение по-прежнему появляется для существующего экземпляра, увеличьте значение параметра `system.adapter.hass.<instance>.objectsWarnLimit` или уменьшить количество объектов с шаблонами путей (см. выше).

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 2.4.1 (2026-12-18)

- (GermanBluefox) New option "Group entities by Home Assistant device": the entities of a device are created below a device object `entities.<device_id>` (default off, the object IDs stay unchanged). Switching the option changes the object IDs (#245)

### 2.4.0 (2026-12-06)

- (@GermanBluefox) Objects are renamed when their entity is renamed in Home Assistant. Names changed in ioBroker are kept (#179)
- (@GermanBluefox) **Breaking change**: `state_boolean` is only created for entities that can be switched with `turn_on`/`turn_off`, and read-only for `binary_sensor`, `update`, `calendar`, `schedule` and `group`. The `state_boolean` objects of other entities (e.g. `sensor`, `cover`) are deleted; objects with custom settings (e.g. history) are kept (#128)
- (@GermanBluefox) **Breaking change**: `state_boolean` is `null` instead of `false` while the entity is `unavailable` or `unknown` (#128)
- (@GermanBluefox) New option "Create objects for all services": an object for every service of Home Assistant under `services.<domain>.<service>`, also for services of integrations (e.g. `dreame_vacuum.vacuum_clean_segment`). Services that return data (e.g. `weather.get_forecasts`) write it into the object (#115)
- (@GermanBluefox) Errors of service calls are logged with the message of Home Assistant

### 2.3.1 (2026-11-30)

- (@GermanBluefox) The port of Home Assistant (`native.port`) is no longer listed by js-controller 8 as a port used by the instance (`common.declareUsedResources: false`)

### 2.3.0 (2026-11-24)

- (GermanBluefox) Do not show the misleading 'Allowed field keys' hint for services without fields (#79)
- (GermanBluefox) Added the option "Ignore certificate errors" to connect to Home Assistant with a self-signed certificate (#88)
- (GermanBluefox) Fixed the issues reported by the repository checker (#217)

### 2.2.1 (2026-11-18)

- (GermanBluefox) Avoid unhandled promise rejections (DB closed) during shutdown (#184)

Older changes can be found in CHANGELOG_OLD.md.

## License

The MIT License (MIT)

Copyright (c) 2018-2026 bluefox <dogafox@gmail.com>

See [LICENSE](https://github.com/ioBroker/ioBroker.hass/blob/master/LICENSE).
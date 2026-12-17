---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/objectsschema.md
title: Основная концепция
hash: HXZ/k7OOQT2g6iSI+Myo1VkfFd7g0wJ8W6haj4b9VbA=
---
# Основная концепция

В ioBroker существует два принципиально разных типа данных: так называемые **состояния**(`states`) и **объекты**.

Объекты представляют собой редко изменяющиеся и более крупные данные, например метаданные устройств вашей системы, конфигурации и дополнительные файлы. Каждый объект должен иметь атрибут "type". Ниже приведена информация о том, какие типы объектов доступны и какие обязательные атрибуты нужны объекту каждого типа. Такие функции, как setObject, getObject и другие, предоставляет вам модуль адаптера.

Состояния представляют собой часто изменяющиеся данные в вашей системе, например включена ли лампа или выключена, зафиксировал ли датчик движения перемещение, температуру в гостиной или нажата ли кнопка пульта дистанционного управления. В отличие от объектов, состояния можно использовать для запуска действий, и они могут формировать исторические данные. Для работы с состояниями в модуле адаптера есть несколько функций, например `setState`, `getState` и другие.

Для каждого состояния должен существовать соответствующий объект с `type=state`.

В следующих разделах описывается схема базы данных.

## ID

ID - это строка максимальной длиной 240 байт, имеющая иерархическую структуру, уровни которой разделяются точками.

Регулярное выражение, которое используется для проверки запрещенных символов в ID, можно найти [здесь](https://github.com/ioBroker/ioBroker.js-controller/blob/4020943e2dc20d89672ab505a495384c62869987/packages/common/src/lib/common/tools.ts#L137).

ID имеет разные уровни. Каждый уровень определяется точкой. Пример: `system.adapter.admin.0`

- `system` - пространство имен для системных объектов
- `adapter` - пространство имен для конфигураций адаптеров
- `admin` - имя адаптера
- `0` - экземпляр адаптера

Или другой пример `hm-rpc.1.ABC110022.2.VALUE`:

- `hm-rpc` - имя адаптера
- `1` - экземпляр адаптера
- `ABC110022` - адрес устройства
- `2` - имя канала
- `VALUE` - имя состояния

## Пространства имен

- `system.`             - системные объекты и состояния
- `system.host.`        - процессы контроллера
- `system.config.`      - системные настройки, например язык по умолчанию
- `system.meta.`        - системные метаданные
- `system.user.`        - пользователи
- `system.group.`       - группы
- `system.adapter.<adapter-name>` - конфигурация адаптера по умолчанию
- `<adapter-name>.`     - объекты для конкретного адаптера.
- `<adapter-name>.meta.` - общие метаданные, используемые всеми экземплярами этого адаптера
- `<adapter-name>.<instance-number>.` - пространство имен экземпляра адаптера
- `enum.`               - перечисления
- `history.`            - исторические данные
- `scripts.`            - скрипты движка скриптов
- `scripts.js.`         - скрипты движка скриптов на javascript
- `scripts.py.`         - скрипты движка скриптов на python (в будущем)

### Пространство имен system.config.

```
{
    _id:   id,
    type: 'config',
    common: {
        language:     'en',         // Default language for adapters. Adapters can use different values.
        tempUnit:     '°C',         // Default temperature units.
        currency:     '€',          // Default currency sign.
        dateFormat:   'DD.MM.YYYY'  // Default date format.
        isFloatComma: true,         // Default float divider ('.' - false, ',' - true)
        "activeRepo": "online1",    // active repository
        "listRepo": {               // list of possible repositories
            "default": "conf/sources-dist.json",
            "online1": "https://raw.githubusercontent.com/ioBroker/ioBroker.nodejs/master/conf/sources-dist.json"
        }
    }
}
```

### Пространство имен system.host.\<hostname>

```
{
    _id:   id,
    type: 'host',
    common: {
        name:       id,
        process:    title,           // iobroker.ctrl
        version:    version,         // Vx.xx.xx
        platform:   'javascript/Node.js',
        cmd:        process.argv[0] + ' ' + process.execArgv.join(' ') + ' ' + process.argv.slice(1).join(' '),
        hostname:   hostname,
        address:    ipArr,
        defaultIP:  ???
    },
    native: {
        process: {
            title:      process.title,
            pid:        process.pid,
            versions:   process.versions,
            env:        process.env
        },
        os: {
            hostname:   hostname,
            type:       os.type(),
            platform:   os.platform(),
            arch:       os.arch(),
            release:    os.release(),
            uptime:     os.uptime(),
            endianness: os.endianness(),
            tmpdir:     os.tmpdir()
        },
        hardware: {
            cpus:       os.cpus(),
            totalmem:   os.totalmem(),
            networkInterfaces: os.networkInterfaces()
        }
    }
};
```

<a id="states"></a>

## Штаты

Метод `getState` и событие `stateChange` возвращают объект со всеми атрибутами, кроме expire. Для метода `setState` все, кроме `val`, является необязательным, а `from` устанавливается автоматически методом `setState`. По умолчанию `ack` имеет значение false, а `ts` и `lc` устанавливаются ожидаемым образом.

Важно отметить, что значение состояния типа `array`, `object`, `mixed` или `file` должно сериализоваться с помощью `JSON.stringify()`.

Атрибуты объекта `getState/stateChange/setState`:

- `val`    - фактическое значение, может быть любого типа, который можно закодировать в JSON
- `ack`    - логический флаг, показывающий, подтвердила ли целевая система получение значения
- `ts`     - UNIX-метка времени последнего обновления состояния (в миллисекундах)
- `lc`     - UNIX-метка времени последнего изменения фактического значения состояния (в миллисекундах)
- `from`   - экземпляр адаптера, который выполнил `setState`
- `user`   - имя пользователя, который установил значение
- `expire` - целочисленное значение, которое можно использовать для состояний, истекающих через заданное количество секунд. Может использоваться только с `setValue`. После истечения срока значение удаляется из redisDB.
- `c`      - комментарий к этому изменению состояния.
- `q`      - качество. Число, соответствующее следующим состояниям:

```
  0x00 - 00000000 - good (can be undefined or null)
  0x01 - 00000001 - general bad, general problem
  0x02 - 00000010 - no connection problem

  0x10 - 00010000 - substitute value from controller
  0x20 - 00100000 - substitute initial value
  0x40 - 01000000 - substitute value from device or instance
  0x80 - 10000000 - substitute value from sensor

  0x11 - 01000001 - general problem by instance
  0x41 - 01000001 - general problem by device
  0x81 - 10000001 - general problem by sensor

  0x12 - 00010010 - instance not connected
  0x42 - 01000010 - device not connected
  0x82 - 10000010 - sensor not connected

  0x44 - 01000100 - device reports error
  0x84 - 10000100 - sensor reports error
```

Каждое _состояние_ должно быть представлено объектом типа `state`, содержащим метаданные для состояния. См. ниже.

## Объекты

### Обязательные атрибуты

Следующие атрибуты должны присутствовать в каждом объекте:

- `_id`
- `type`        - возможные значения см. ниже
- `common`      - объект, содержащий специфичные для ioBroker свойства абстракции
- `native`      - объект, содержащий соответствующие свойства целевой системы

### Необязательные атрибуты

- `common.name` - имя объекта (необязательно, но настоятельно рекомендуется его заполнять)

### Древовидная структура

Древовидная структура собирается автоматически по именам. Например, `system.adapter.0.admin` является родителем для `system.adapter.0.admin.uptime`. Используйте это соглашение об именовании с точкой "." в качестве разделителя уровней.

### Типы объектов

- `state`    - родитель должен иметь тип channel, device, instance или host
- `channel`  - объект для группировки одного или нескольких состояний. Родитель должен быть device.
- `device`   - объект для группировки одного или нескольких каналов или состояний. Не должен иметь родителя, кроме пространства имён экземпляра адаптера.
- `enum`     - объекты, содержащие массив в `common.members`, который указывает на состояния, каналы, устройства или файлы. Перечисления (enum) могут иметь родительское перечисление (возможна древовидная структура).
- `host`     - хост, на котором работает процесс контроллера
- `adapter`  - конфигурация адаптера по умолчанию. Наличие этого объекта также означает, что адаптер успешно установлен. (Рекомендация: должен иметь атрибут, содержащий массив хостов, на которых он установлен)
- `instance` - экземпляр адаптера. Родителем должен быть объект типа adapter
- `meta`     - редко изменяемая мета-информация, необходимая адаптеру или его экземплярам
- `config`   - конфигурации
- `script`   - скрипты
- `user`     - пользователи
- `group`    - группы
- `chart`    - графики
- `folder`   - набор устройств или других объектов.
- `schedule` - расписание, например, событие календаря
- `design`   - дизайн-объект, используемый для `getObjectView`

#### Атрибуты для объектов определённых типов

##### Состояние

Атрибуты:

- `common.type`   (необязательный - (по умолчанию `mixed`==любой тип) (возможные значения: `array`, `boolean`, `file`, `json`, `mixed`, `multistate`, `number`, `object`, `string`). Исключение: объекты с типом `meta` могут иметь `common.type=meta.user` или `meta.folder`. Важно учитывать, что array, object, mixed и file должны сериализоваться с помощью `JSON.stringify()`.
- `common.min`    (необязательный)
- `common.max`    (необязательный)
- `common.step`   (необязательный) - интервал увеличения/уменьшения. Например, 0.5 для термостата
- `common.unit`   (необязательный)
- `common.def`    (необязательный - значение по умолчанию)
- `common.defAck` (необязательный - если установлен `common.def`, это значение используется как флаг подтверждения, `js-controller` 2.0.0+)
- `common.desc`   (необязательный, строка или объект) - описание, объект для многоязычного описания
- `common.read`   (логический, обязательный) - true, если состояние доступно для чтения
- `common.write`  (логический, обязательный) - true, если состояние доступно для записи
- `common.role`   (строка, обязательный) - роль состояния (используется в пользовательских интерфейсах для выбора виджета, см. ниже)
- `common.states` (необязательный) - предоставляет дополнительный контекст о допустимых значениях для состояний с типами данных string и number:
  - для чисел **без** указанных common.min/common.max: содержит список допустимых числовых значений и их (отображаемые) подписи в виде объекта вида `{0: 'OFF', 1: 'ON', '-1': 'whatever'}`. Разрешены только эти значения
  - для чисел **с** указанными `common.min` **и/или** common.max: допустимый диапазон чисел задаётся min/max, этот атрибут содержит список "особых" числовых значений и их (отображаемые) подписи в виде объекта вида `{0: 'OFF', 254: 'ON', 255: 'BLINK'}` (min=0, max=255). Допускается указывать только min **или** max, отсутствующая граница тогда считается равной +/-Infinity (+/-Infinity не включается)
  - для строк содержит список допустимых значений и их (отображаемые) подписи в виде объекта вида `{'value': 'valueName', 'value2': 'valueName2'}`. Разрешены только эти значения
  - ~~для строк содержит список допустимых значений в виде массива вида `['Start', 'Flight', 'Land']` (что фактически то же самое, что `{'Start': 'Start', 'Flight': 'Flight', 'Land': 'Land'}`). Разрешены только эти значения~~ (**устарело**)
  - Эти значения в настоящее время (начиная с js-controller 4.0) не проверяются и не валидируются js-controller и предназначены только для пользовательских интерфейсов и визуализаций
- `common.workingID` (строка, необязательный) - если у этого состояния есть вспомогательное состояние WORKING, здесь нужно указать полное имя или только последнюю часть, если первые части совпадают с текущим. Используется для `HM.LEVEL` и обычно имеет значение `WORKING`
- `common.custom` (необязательный) - структура с пользовательскими настройками для конкретных адаптеров. Например, `{"influxdb.0": {"enabled": true, "alias": "name"}}`. Атрибут `enabled` обязателен, и если он не равен true, весь атрибут будет удалён.

##### Состояние `common.role`

- `common.role` (указывает, как это состояние должно отображаться в пользовательских интерфейсах)

[возможные значения](stateroles.md)

#### Канал

##### Канал `common.role` (необязательный)

предложение: объекты-каналы `common.role` должны/могут подразумевать набор обязательных и/или необязательных дочерних объектов-состояний

возможные значения:

- `info`          - курсы валют или акций, цены на топливо, опускание почты в почтовый ящик и тому подобное

- `calendar`      -

- `forecast`      - прогноз погоды

- \`media         - общий медиаканал

- `media.music`   - медиаплеер, например SONOS, YAMAHA и так далее

- `media.tv`      - телевизор

- `media.tts`     - синтез речи (text to speech)

- `thermo`        - контроль и управление температурой, влажностью и тому подобным

- `thermo.heat`

- `thermo.cool`

- `blind`             - управление жалюзи

- `light`

- `light.dimmer`      - диммер освещения

- `light.switch`      - выключатель света.

- `light.color`       - управление светом с возможностью изменения цвета

- `light.color.rgb`   - установка цвета в RGB

- `light.color.rgbw`  - установка цвета в RGBW

- `light.color.hsl`   - установка цвета в Hue/Saturation/Luminance (световые лампы Hue с цветом - LivingColors...)

- `light.color.hslct` - установка цвета в Hue/Saturation/Luminance или цветовой температуры (расширенные световые лампы Hue)

- `light.color.ct`    - цветовая температура в K

- `switch`            - некий универсальный выключатель

- `sensor`            - например, контакт окна или двери, датчик протечки воды, датчик пожара

- `sensor.door`       - открыто, закрыто

- `sensor.door.lock`  - открыто, закрыто, заблокировано

- `sensor.window`     - открыто, закрыто

- `sensor.window.3`   - открыто, наклонено, закрыто

- `sensor.water`      - true (тревога), false (нет тревоги)

- `sensor.fire`       - true (тревога), false (нет тревоги)

- `sensor.CO2`        - true (тревога), false (нет тревоги)

-

- `alarm`             - некая сигнализация

- `phone`             - fritz!box, speedport и тому подобное

- `button`            - например, настенный выключатель или пульт ТВ, где каждая кнопка является состоянием, например .play, .stop, .pause

- `remote`            - ТВ или другие пульты, где состояние представляет собой строку с нажатыми значениями, например "PLAY", "STOP", "PAUSE"

- `meta`              - информация об устройстве

- `meta.version`      - версия устройства

- `meta.config`       - конфигурация устройства

- ...

#### Описания каналов

~~Названия атрибутов может свободно определять адаптер, за исключением написанных **жирным** шрифтом.~~

"W" - common.write=true

"M" - обязательный

##### Необязательные состояния для каждого канала/устройства

```json5
// state-working (optional)
{
   "_id": "adapter.instance.channelName.stateName-working", // e.g. "hm-rpc.0.JEQ0205612:1.WORKING"
   "type": "state",
   "common": {
       "name":  "Name of state",        // mandatory, default _id ??
       "def":   false,                  // optional,  default false
       "type":  "boolean",              // optional,  default "boolean"
       "read":  true,                   // mandatory, default true
       "write": false,                  // mandatory, default false
       "min":   false,                  // optional,  default false
       "max":   true,                   // optional,  default true
       "role":  "indicator.working",     // mandatory
       "desc":  ""                      // optional,  default undefined
   }
}
```

```json5
// state-direction (optional). The state can have the following states: "up"/"down"/""
{
   "_id": "adapter.instance.channelName.stateName-direction", // e.g. "hm-rpc.0.JEQ0205612:1.DIRECTION"
   "type": "state",
   "common": {
       "name":  "Name of state",        // mandatory, default _id ??
       "def":   "",                     // optional,  default ""
       "type":  "string",               // optional,  default "string"
       "read":  true,                   // mandatory, default true
       "write": false,                  // mandatory, default false
       "role":  "direction",            // mandatory
       "desc":  ""                      // optional,  default undefined
   }
}
```

```json5
// state-maintenance (optional).
{
   "_id": "adapter.instance.channelName.stateName-maintenance", //e.g. "hm-rpc.0.JEQ0205612:1.MAINTENANCE"
   "type": "state",
   "common": {
       "name":  "Name of state",        // mandatory, default _id ??
       "def":   false,                  // optional,  default false
       "type":  "boolean",              // optional,  default "boolean"
       "read":  true,                   // mandatory, default true
       "write": false,                  // mandatory, default false
       "min":   false,                  // optional,  default false
       "max":   true,                   // optional,  default true
       "role":  "indicator.maintenance", // mandatory
       "desc":  "Problem description"   // optional,  default undefined
   }
}
```

```json5
// state-maintenance-unreach (optional).
{
   "_id": "adapter.instance.channelName.stateName-maintenance-unreach", //e.g. "hm-rpc.0.JEQ0205612:0.UNREACH"
   "type": "state",
   "common": {
       "name":  "Name of state",        // mandatory, default _id ??
       "def":   false,                  // optional,  default false
       "type":  "boolean",              // optional,  default "boolean"
       "read":  true,                   // mandatory, default true
       "write": false,                  // mandatory, default false
       "min":   false,                  // optional,  default false
       "max":   true,                   // optional,  default true
       "role":  "indicator.maintenance.unreach", // mandatory
       "desc":  "Device unreachable"    // optional,  default 'Device unreachable'
   }
}
```

##### `light.switch` - описание атрибутов

| **Имя**   | **common.role**           | **M** | **W** | **common.type** | **Описание**                                 |
| --------- | :------------------------ | :---: | :---: | --------------- | -------------------------------------------- |
| состояние | выключатель               |   X   |   X   | логический      |                                              |
| описание  | text.description          |       |       |                 |                                              |
| mmm       | indicator.maintenance.mmm |       |       |                 | mmm = lowbat или unreach или что-либо другое |

```
// SWITCH CHANNEL
{
   "_id": "adapter.instance.channelName", // e.g. "hm-rpc.0.JEQ0205614:1"
   "type": "channel",
   "common": {
       "name":  "Name of channel",      // mandatory, default _id ??
       "role":  "light.switch"          // optional   default undefined
       "desc":  ""                      // optional,  default undefined
   }
},
// SWITCH STATES
{
   "_id": "adapter.instance.channelName.state-switch", // e.g. "hm-rpc.0.JEQ0205614:1.STATE"
   "type": "state",
   "common": {
       "name":  "Name of state",        // mandatory, default _id ??
       "def":   false,                  // optional,  default false
       "type":  "boolean",              // optional,  default "boolean"
       "read":  true,                   // mandatory, default true
       "write": true,                   // mandatory, default true
       "role":  "switch"                // mandatory
       "desc":  ""                      // optional,  default undefined
   }
}
// see "Optional states for every channel/device" for description of optional states
//            "adapter.instance.channelName.state-maintenance"          // optional
//            "adapter.instance.channelName.state-maintenance-unreach"  // optional

```

##### `light.dimmer` - описание атрибутов

```
// DIMMER CHANNEL
{
   "_id": "adapter.instance.channelName", // e.g. "hm-rpc.0.JEQ0205612:1"
   "type": "channel",
   "common": {
       "name":  "Name of channel",      // mandatory, default _id ??
       "role":  "light.dimmer"          // optional   default undefined
       "desc":  ""                      // optional,  default undefined
   }
},
// DIMMER STATES
{
   "_id": "adapter.instance.channelName.state-level", // e.g. "hm-rpc.0.JEQ0205612:1.LEVEL"
   "type": "state",
   "common": {
       "name":  "Name of state",        // mandatory, default _id ??
       "def":   0,                      // optional,  default 0
       "type":  "number",               // optional,  default "number"
       "read":  true,                   // mandatory, default true
       "write": true,                   // mandatory, default true
       "min":   0,                      // optional,  default 0
       "max":   100,                    // optional,  default 100
       "unit":  "%",                    // optional,  default %
       "role":  "level.dimmer"          // mandatory
       "desc":  ""                      // optional,  default undefined
   }
}
// see "Optional states for every channel/device" for description of optional states
//            "adapter.instance.channelName.state-working",             // optional
//            "adapter.instance.channelName.state-direction",           // optional
//            "adapter.instance.channelName.state-maintenance"          // optional
//            "adapter.instance.channelName.state-maintenance-unreach"  // optional

```

##### `blind` - описание атрибутов

```
// BLIND CHANNEL
{
   "_id": "adapter.instance.channelName", // e.g. "hm-rpc.0.JEQ0205615:1"
   "type": "channel",
   "common": {
       "name":  "Name of channel",      // mandatory, default _id ??
      "role":  "blind"                 // optional   default undefined
       "desc":  ""                      // optional,  default undefined
   }
},
// BLIND STATES
// Important: 0% - blind is fully closed, 100% blind is fully opened
{
   "_id": "adapter.instance.channelName.state-level", // e.g. "hm-rpc.0.JEQ0205615:1.LEVEL"
   "type": "state",
   "common": {
       "name":  "Name of state",        // mandatory, default _id ??
       "def":   0,                      // optional,  default 0
       "type":  "number",               // optional,  default "number"
       "read":  true,                   // mandatory, default true
       "write": true,                   // mandatory, default true
       "min":   0,                      // optional,  default 0
       "max":   100,                    // optional,  default 100
       "unit":  "%",                    // optional,  default %
       "role":  "level.blind"           // mandatory
       "desc":  ""                      // optional,  default undefined
   }
}
```

##### `phone` - описание атрибутов

| **Имя**          | **common.role**     | **M** | **W** | **common.type** | **Описание** |
| ---------------- | :------------------ | :---: | :---: | --------------- | ------------ |
| `ringing_number` | `text.phone_number` |       |       | `string`        |              |
| `ringing`        | `indicator`         |       |       | `boolean`       |              |

...

#### Устройство

#### Enum

- `common.members` - (необязательно) массив ID членов перечисления

#### Meta

ИДЕНТИФИКАТОР

- `*&lt;adapter-name&gt;.&lt;instance-number&gt;.meta.&lt;meta-name&gt;*`
- `*&lt;adapter-name&gt;.meta.&lt;meta-name&gt;*`
- `system.*meta.&lt;meta-name&gt;*`

#### Адаптер

ИДЕНТИФИКАТОР: `system.adapter.<adapter.name>`

_Примечание:_ все флаги необязательны, кроме отмеченных особым образом как **обязательные**.

- `common.adminColumns`       - пользовательские атрибуты, которые должны отображаться в админке в браузере объектов. Например: `[{"name": {"en": "KNX address"}, "path": "native.address", "width": 100, "align": "left"}, {"name": "DPT", "path": "native.dpt", "width": 100, "align": "right", "type": "number", "edit": true, "objTypes": ["state", "channel"]}]`. `type` - это тип атрибута (например, string, number, boolean), и он нужен только при включённом редактировании. `objTypes` - это список типов объектов, которые могут иметь такой атрибут. Также используется только в режиме редактирования.
- `common.adminTab.fa-icon`   - (устарело) название иконки Font-Awesome для вкладки.
- `common.adminTab.icon`      - (необязательно) ссылка на иконку или иконка в кодировке base64 для вкладки. Может быть SVG.
- `common.adminTab.ignoreConfigUpdate` - не обновлять конфигурацию вкладки при изменении настроек (чтобы можно было настраивать параметры во вкладке)
- `common.adminTab.link`      - ссылка для iframe во вкладке. Можно использовать замену параметров следующим образом: `http://%ip%:%port%`. IP будет заменён IP-адресом хоста. `port` будет извлечён из `native.port`.
- `common.adminTab.name`      - название вкладки в админке
- `common.adminTab.singleton` - \[true/false] есть ли у адаптера вкладка в админке. Для всех экземпляров будет показана только одна вкладка.
- `common.adminUI.config`     - \[none/json/materialize/html] тип интерфейса конфигурации. Если не задан, адаптер будет показан как HTML. (`jsonConfig.json` или `jsonConfig.json5` по `json`, `index_m.html` по `materialize`, `index.html` по `html` ожидаются в папке `admin`)
- `common.adminUI.custom`     - \[none/json] тип пользовательского интерфейса конфигурации. Если не задан, пользовательский интерфейс не отображается. Использовать можно только `jsonCustom.json` или `jsonCustom.json5` в папке `admin`.
- `common.adminUI.tab`        - \[none/html] тип интерфейса вкладки. `tab.html` или `tab_m.html` расширяются в папке `admin`, если задано значение `html`.
- `common.allowInit`          - \[true/false] разрешить вызывать адаптер с "расписанием" вне временного расписания, если настройки были изменены или адаптер запущен. Или разрешить однократный запуск адаптера по расписанию после изменения конфигурации, а затем по расписанию.
- `common.availableModes`     - значения для `common.mode`, если возможно более одного режима
- `common.blockly`            - \[true/false] имеет ли адаптер собственные блоки для blockly. (требуется `admin/blockly.js`)
- `common.compact`            - сообщает контроллеру, что этот адаптер может быть запущен в том же процессе, если это необходимо
- `common.config.height`      - высота диалога конфигурации по умолчанию (устарело - действительно только для admin2)
- `common.config.minHeight`   - минимальная высота диалога конфигурации (устарело - действительно только для admin2)
- `common.config.minWidth`    - минимальная ширина диалога конфигурации (устарело - действительно только для admin2)
- `common.config.width`       - ширина диалога конфигурации по умолчанию (устарело - действительно только для admin2)
- `common.connectionType`     - Тип соединения с устройством: `local/cloud`. См. также `common.dataSource`.
- `common.dataFolder`         - папка относительно iobroker-data, в которой адаптер хранит данные. Эта папка будет автоматически резервироваться и восстанавливаться. В ней можно использовать переменную `%INSTANCE%`.
- `common.dataSource`         - Способ получения данных от устройства: `poll/push/assumption`. Важно в сочетании с `connectionType`.
- `common.dependencies`       - Массив вида `[{"js-controller": ">=2.0.0"}]`, описывающий, какие модули ioBroker требуются для этого адаптера на том же хосте.
- `common.disableDataReporting` - Не отправлять ошибки через `sentry` для этого экземпляра
- `common.docs`               - Структура вида `{"en": "docs/en/README.md", "de": ["docs/de/README.md", "docs/de/README1.md"]}`, описывающая документацию, если она не находится в `README.md`
- `common.enabled`            - **обязательно** \[true/false] значение должно быть false, чтобы новые экземпляры были отключены по умолчанию
- `common.engineTypes`        - устарело. Используйте engine в package.json
- `common.eraseOnUpload`      - перед загрузкой удалить все предыдущие данные в каталоге
- `common.expert`             - показывать этот объект в admin только в экспертном режиме
- `common.extIcon`            - ссылка на внешний значок для неустановленных адаптеров. Обычно на GitHub.
- `common.getHistory`         - \[true/false] поддерживает ли адаптер сообщение getHistory
- `common.globalDependencies` - Массив вида `[{"admin": ">=2.0.0"}]`, описывающий, какие модули ioBroker требуются для этого адаптера на одном из хостов.
- `common.icon`               - имя локального значка (должен находиться в подкаталоге "admin")
- `common.ignoreVersion`      - Не показывать значок обновления для этого адаптера для данной конкретной версии
- `common.installedVersion`   - Не использовать, задается только внутренне
- `common.jsonConfig`         - Этот адаптер поддерживает admin5 и предоставляет admin/jsonConfig.json с описанием макета диалога конфигурации
- `common.jsonCustom`         - Этот адаптер поддерживает admin5 и предоставляет admin/jsonCustom.json с описанием макета пользовательских настроек
- `common.keywords`           - Аналогично ключевым словам в package.json, но может быть задано на многих языках. Просто массив.
- `common.localLink`          - устарело. Используйте `common.localLinks`.
- `common.localLinks`         - ссылка на веб-сервис этого адаптера. Например, <http://localhost:5984/_utils> для futon из admin
- `common.logTransporter`     - если этот адаптер получает логи от других хостов и адаптеров (например, чтобы сохранить их где-либо)
- `common.loglevel`           - debug, info, warn или error
- `common.main`               - **Устарело** Используйте main в package.json.
- `common.materializeTab`     - поддерживает ли адаптер > admin3 для вкладки (стиль materialize)
- `common.materialize`        - поддерживает ли адаптер > admin3 (стиль materialize)
- `common.messagebox`         - true, если поддерживается окно сообщений. Таким образом, адаптер может получать сообщения sendTo (используются для email, pushover,...)
- `common.messages`           - Условные сообщения при обновлении. Подробнее см. [Conditional messages](#conditional-messages).
- `common.mode`               - **обязательно** возможные значения см. ниже
- `common.name`               - **обязательно** имя адаптера без "ioBroker."
- `common.noConfig`           - \[true/false] не показывать диалог конфигурации для экземпляра
- `common.noIntro`            - никогда не показывать экземпляры этого адаптера на экране Intro/Overview в admin (как значки, виджеты)
- `common.noRepository`       - \[true/false] поставляется ли адаптер при первоначальной установке или имеет собственный репозиторий
- `common.nogit`              - если true, установка напрямую с GitHub невозможна
- `common.nondeletable`       - \[true/false] этот адаптер нельзя удалить или обновить. Он будет обновляться вместе с контроллером.
- `common.npmLibs`            - устарело. Используйте package.json `dependencies`.
- `common.onlyWWW`            - \[true/false] сообщить контроллеру, что у адаптера есть только HTML-файлы и нет main.js, как у rickshaw
- `common.osDependencies.darwin` - массив пакетов OSX, необходимых для этого адаптера
- `common.osDependencies.linux` - массив пакетов debian/centos, необходимых для этого адаптера (разумеется, только для ОС с apt, apt-get, yum в качестве менеджеров пакетов)
- `common.osDependencies.win32` - не используется, так как в win32 нет менеджера пакетов
- `common.os`                 - строка или массив поддерживаемых операционных систем, например `["linux", "darwin"]`
- `common.platform`           - **обязательно**, возможные значения: Javascript/Node.js, будут добавлены другие
- `common.preserveSettings`   - строка (или массив) с именами атрибутов, общих для экземпляра, которые не будут удалены. Например, "history", поэтому `setState("system.adapter.mqtt.0", {..})` поле `common.history` не будет удалено, даже если в новом объекте этого поля нет. Чтобы удалить атрибут, это необходимо явно сделать с помощью `common: {history: null}`.
- `common.pugins.sentry`      - структура с данными конфигурации для плагина `sentry`
- `common.readme`             - URL файла ReadMe
- `common.restartAdapters`    - массив с именами адаптеров, которые необходимо перезапустить после установки этого адаптера, например \["vis"]
- `common.restartSchedule`    - расписание CRON для перезапуска адаптеров в режиме `daemon`
- `common.schedule`           - расписание CRON, если адаптер работает в режиме `schedule`.
- `common.serviceStates`      - \[true/false или путь], может ли адаптер передавать дополнительные состояния. Если да, то будет вызван путь `adapter/lib/states.js`, который получает следующие параметры: function (objects, states, instance, config, callback). Функция должна возвращать массив точек со значениями вида `function (err, result) { result = [{id: 'id1', val: 1}, {id: 'id2', val: 2}]}`
- `common.singletonHost`      - адаптер можно установить только один раз на одном хосте
- `common.singleton`          - адаптер можно установить только один раз во всей системе
- `common.smartName`          - относится к адаптеру IoT для хранения настроек для Alexa и других
- `common.statusStates`       - структура для отображения статуса в админке в виде `"statusStates": {"onlineId": "0.connected", "errorId": "hm-rpc.0.AB203424.0.error"}`. Вместо `onlineId` можно использовать `offlineId`. Если ID очень короткий (содержит менее двух точек), то ID будет считаться относительным к текущему объекту.
- `common.stopBeforeUpdate`   - \[true/false], должен ли адаптер быть остановлен перед обновлением
- `common.stopTimeout`        - время ожидания в мс до завершения работы адаптера. По умолчанию 500 мс.
- `common.stoppedWhenWebExtension` - Если экземпляр имеет режим `daemon`, но работает как веб-расширение (`native.webInstance !== ''`), контроллер не запустит этот экземпляр, если `common.stoppedWhenWebExtension` равно true.
- `common.subscribable`       - переменные этого адаптера должны подписываться через sendTo, чтобы включить обновления
- `common.subscribe`          - имя переменной, на которую выполняется автоматическая подписка
- `common.supportCustoms`     - \[true/false], поддерживает ли адаптер настройки для каждого состояния. Для этого в админке должен быть файл custom.html. Пример можно найти в `ioBroker.history`
- `common.supportStopInstance`- \[true/false], поддерживает ли адаптер сигнал stopInstance (требуется **messagebox**). Сигнал будет отправлен адаптеру перед остановкой (используется, если возникли проблемы с SIGTERM)
- `common.tier`               - порядок запуска экземпляра. Допустимые значения: 1, 2, 3. 1 - первым, 3 - последним
- `common.titleLang`          - **обязательно** полное название адаптера на всех поддерживаемых языках, например `{en: 'Adapter', de: 'adapter', ru: 'Драйвер'}`
- `common.title`              - (устарело) полное название адаптера для отображения в админке
- `common.type`               - Тип адаптера. См. [Типы](adapterpublish.md)
- `common.unchanged`          - (система) пожалуйста, не используйте этот флаг. Это флаг, который сообщает системе, что диалог конфигурации должен отображаться в админке.
- `common.unsafePerm`         - \[true/false], должен ли пакет устанавливаться с параметром `npm --unsafe-perm`
- `common.version`            - **обязательно** доступная версия
- `common.visWidgets`         - Описывает `vis2 react widgets`. Например `{"i18n": "component", "vis2NAMEWidgets": { "name": "vis2NAMEWidgets", "url": "vis-2-widgets-NAME/customWidgets.js", "components": [ "NAMEwidgetName"]} }`
- `common.wakeup`             - Адаптер будет запущен, если какое-либо значение записано в `system.adapter.NAME.x.wakeup`. Обычно адаптер должен останавливаться после обработки события.
- `common.webByVersion`       - показывать версию как префикс в веб-адаптере (обычно - `ip:port/material`, webByVersion - `ip:port/1.2.3/material`)
- `common.webExtendable`      - \[true/false], может ли веб-сервер в этом адаптере быть расширен плагинами/расширениями, такими как proxy, simple-api
- `common.webExtension`       - относительное имя файла для подключения веб-расширения. Например, в `simple-api` `lib/simpleapi.js` относительно корневого каталога адаптера. Кроме того, `native.webInstance` требуется, чтобы указать, где будет подключено это расширение. Пустое значение означает, что оно должно работать как отдельный веб-сервис. "\*" означает, что его должен подключать каждый веб-сервер.
- `common.webPreSettings`     - список параметров, которые должны быть включены в info.js адаптером webServer. (Пример материала)
- `common.webservers`         - массив экземпляров веб-сервера, которые должны отдавать содержимое из папки www адаптера
- `common.welcomeScreen.order` - todo
- `common.welcomeScreenPro`   - То же, что и `common.welcomeScreen`, но используется только при доступе из ioBroker.cloud.
- `common.welcomeScreen`      - массив страниц, которые должны отображаться на веб-странице index.html. `["vis/edit.html", "vis/index.html"]` или `[{"link": "vis/edit.html", "name": "Vis editor", "img": "vis/img/edit.png", "color": "blue"}, "vis/index.html"]`
- `common.wwwDontUpload`      - Не загружайте папку www в базу данных. Используется только для admin. Можно просто назвать папку иначе, и все будет в порядке.
- `protectedNative`           - массив атрибутов конфигурации, которые будут доступны только собственному адаптеру, например `["password"]`
- `encryptedNative`           - массив атрибутов конфигурации, которые будут автоматически шифроваться при сохранении через страницу настройки Admin и автоматически расшифровываться во время работы адаптера, например `["password", "token"]`
- `native`                    - предопределенные атрибуты, которые доступны в `index_m.html` и во время работы через `adapter.config.<attribute>`, например `{"port": 1234, "password": "secret"}`

<a id="conditional-messages"></a>

#### Условные сообщения (`common.messages`)

Вы можете задать **условные сообщения**, которые будут показаны пользователю при обновлении адаптера. Эти сообщения могут зависеть от старой версии, новой версии или даже от наличия других адаптеров.

##### Структура

```jsonc
"messages": {
  "condition": {
    "operand": "and", // "and" = all rules must be true, "or" = at least one must be true
    "rules": [
      "oldVersion<=1.0.44",   // condition using the old version
      "newVersion>=1.0.45"    // condition using the new version
    ]
  },
  "title": {
    "en": "Important notice"
  },
  "text": {
    "en": "Main text shown to the user"
  },
  "link": "https://iobroker.net/www/pricing", // optional
  "buttons": ["agree", "cancel", "ok"],       // optional. If missing, the message only appears in the changelog
  "linkText": {
    "en": "More info"                         // optional text for the link
  },
  "level": "warn" // one of: "info", "warn", "error"
}
```

##### Поддерживаемые правила

Правила - это строки внутри массива `rules`. Примеры:

- **Проверки версии**

  - `"oldVersion<=1.0.44"` - старая версия меньше или равна 1.0.44
  - `"newVersion>=1.0.45"` - новая версия больше или равна 1.0.45 _(операторы: `<`, `>`, `<=`, `>=`, `==`, `!=`)_

- **Состояние установки**

  - `"installed"` - true, если адаптер уже был установлен
  - `"not-installed"` или `"!"` - true, если адаптер не был установлен

- **Другие адаптеры**

  - `"vis-2>=1.0.0"` - true, если адаптер `vis-2` установлен с версией ≥ 1.0.0
  - `"vis"` - true, если адаптер `vis` установлен
  - `"!vis-2"` - true, если адаптер `vis-2` не установлен

##### Справочник правил

| Пример правила          | Значение                                                |
| ----------------------- | ------------------------------------------------------- |
| `oldVersion<=1.0.44`    | Установленная в данный момент версия ≤ 1.0.44           |
| `oldVersion>=1.2.0`     | Установленная в данный момент версия ≥ 1.2.0            |
| `newVersion>=1.0.45`    | Устанавливаемая версия ≥ 1.0.45                         |
| `newVersion==2.0.0`     | Устанавливаемая версия точно равна 2.0.0                |
| `installed`             | True, если адаптер уже был установлен (любой версии)    |
| `not-installed` или `!` | True, если адаптер не был установлен ранее              |
| `vis-2>=1.0.0`          | True, если адаптер `vis-2` установлен с версией ≥ 1.0.0 |
| `vis`                   | True, если адаптер `vis` установлен (любой версии)      |
| `!vis-2`                | True, если адаптер `vis-2` **не** установлен            |

###### Поддерживаемые операторы

- `==` - равно
- `!=` - не равно
- `<` - меньше
- `<=` - меньше или равно
- `>` - больше
- `>=` - больше или равно

###### Операнд

- `"and"` → все правила должны быть истинными
- `"or"` → хотя бы одно правило должно быть истинным

##### Примеры

###### Пример 1: Показывать сообщение только при обновлении с версии ≤1.0.44 до ≥1.0.45

```json
{
    "messages": {
        "condition": {
            "operand": "and",
            "rules": [
                "oldVersion<=1.0.44",
                "newVersion>=1.0.45"
            ]
        },
        "title": { "en": "Important update" },
        "text": { "en": "Please read before continuing." },
        "level": "warn"
    }
}
```

###### Пример 2: Показывать сообщение, если адаптер установлен впервые

```json
{
    "messages": {
        "condition": {
            "operand": "or",
            "rules": ["not-installed"]
        },
        "title": { "en": "Welcome!" },
        "text": { "en": "Thanks for installing this adapter." },
        "level": "info"
    }
}
```

###### Пример 3: Показывать сообщение, если требуется другой адаптер

```json
{
    "messages": {
        "condition": {
            "operand": "and",
            "rules": ["vis-2>=1.0.0"]
        },
        "title": { "en": "Dependency notice" },
        "text": { "en": "This adapter requires vis-2 version 1.0.0 or higher." },
        "link": "https://example.com/setup-guide",
        "linkText": { "en": "Setup guide" },
        "level": "error"
    }
}
```

##### Тестирование и отладка

Чтобы протестировать сообщения и их правила, например, в среде "dev server", необходимо выполнить следующие шаги:

- Определите номер будущей версии, при которой должно отображаться сообщение. Этот номер версии будет выбран позже в процессе выпуска.
- Добавьте объект `common.messages` в файл `io-packages.json` в соответствии с описанием.
- При необходимости укажите ранее определенный номер версии в объекте `common.messages`.
- Добавьте запись журнала изменений в объект `common.news`, используя определенный номер версии. Эта информация позже будет отображаться в диалоге обновления вместе с данными из объекта `common.messages`.
- Включите экспертный режим в iobroker тестовой среды.
- В представлении объектов откройте следующую точку данных: `system.repositories`.
- В целях безопасности и из-за большого размера объекта рекомендуется скопировать содержимое и отредактировать его в редакторе JSON (например, VS Code или Notepad++).
- В редакторе найдите существующий объект адаптера.
- В найденном объекте измените следующую информацию:
- `version` -> укажите номер версии, определенный выше
- `news` -> добавьте запись журнала изменений для определенного номера версии
- `messages` -> вставьте подготовленный объект сообщения из `io-packages.json`.
- Чтобы избежать проблем, проверьте результат в валидаторе JSON.
- Затем скопируйте результат обратно в объект "system.repositories" и сохраните его.
- Откройте или перезагрузите вкладку адаптера в интерфейсе admin.
- Обновленная версия теперь должна отображаться как доступная для обновления для адаптера.
- После нажатия кнопки обновления адаптера информация из объекта message должна отображаться в диалоговом окне через некоторое время.
- Поскольку эта версия еще не доступна в npm, нажатие кнопки обновления приведет к ошибке, и диалоговое окно должно закрыться.

#### пример

ИДЕНТИФИКАТОР: `system.adapter.&lt;adapter.name&gt;.&lt;instance-number&gt;`

- `common.host`       - (обязательно) хост, на котором должен запускаться адаптер - объект `system.host.&lt;host&gt;` должен существовать
- `common.enabled`    - (обязательно)
- `common.mode`       - (обязательно) возможные значения см. ниже

##### adapter/instance common.mode

- `none`        - этот адаптер не запускает процесс
- `daemon`      - всегда работающий процесс (будет перезапущен, если процесс завершится)
- `subscribe`   - запускается, когда состояние `system.adapter.&lt;adapter-name&gt;.&lt;instance-number&gt;.alive` меняется на `true`. Останавливается, когда `.alive` меняется на `false`, и устанавливает `.alive` в `false`, если процесс завершается (**не** будет перезапущен, если процесс завершится)
- `schedule`    - запускается по расписанию, указанному в `system.adapter.&lt;adapter-name&gt;.&lt;instance-number&gt;.schedule` - реагирует на изменения `.schedule` перепланированием с новым состоянием
- `once`        - этот адаптер будет запускаться каждый раз, когда изменяется объект `system.adapter.yyy.x`. После завершения он не будет перезапущен.
- `extension`   - этот адаптер не запускается через `js-controller`, а запускается экземпляром web. Экземпляр web можно задать в `native.webInstance` как '\*' (если в каждом web) или как `web.x` для конкретного экземпляра web. (Примеры: `cameras, proxy`). Кроме того, в `common.webExtension` 必须 указать путь к файлу плагина.

#### хозяин

ИДЕНТИФИКАТОР: `system.host.<host>`

- `common.name`       - например, `system.host.banana`
- `common.process`
- `common.version`
- `common.platform`
- `common.cmd`
- `common.hostname`   - например, `banana`
- `common.address`    - массив строк с IP-адресами

#### конфигурация

#### script

Скрипты выполняются адаптерами _движка скриптов_: `javascript` (JavaScript, TypeScript, Blockly, Rules, FBD), `python` и другими.
js-controller не выполняет маршрутизацию скриптов. Каждый движок отслеживает объекты скриптов и выбирает свои по префиксу ID и `common.engine`.
Движок не должен трогать скрипты других движков: он не должен запускать, изменять или удалять их.

- ID                  - `script.<ext>.<folder>.<name>`, где `<ext>` принадлежит одному движку, например `script.js.*` для `javascript`, `script.py.*` для `python`. Папки - это объекты `channel` с тем же префиксом
- `common.engineType` - (обязательно) язык скрипта. Адаптер `javascript` использует `Javascript/js`, `TypeScript/ts`, `Blockly`, `Rules` и `FBD`; другие движки используют `<Language>/<ext>`, например `Python/py`
- `common.engine`     - (обязательно) экземпляр, который выполняет этот скрипт, в виде его ID объекта, например `system.adapter.javascript.0`. Движок выполняет только те скрипты, у которых `common.engine` совпадает с его собственным экземпляром
- `common.enabled`    - (обязательно) активирован ли скрипт или нет
- `common.source`     - (обязательно) исходный код скрипта

#### пользователь

- `common.name`       - (обязательно) имя пользователя (с учетом регистра)
- `common.password`   - (обязательно) MD5-хеш пароля

#### group

- `common.name`       - (обязательно) название группы
- `common.members`    - (обязательно) массив ID объектов пользователей
- `common.desc`       - (необязательно) описание назначения группы
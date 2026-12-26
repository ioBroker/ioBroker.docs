---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/stateroles.md
title: Государственные роли
lastChanged: 26.12.2026
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
hash: cjut/tciNm4jn/mG+fYS6t1yEjfCcTMyi506gh2L+GQ=
---
# Государственные роли

Объекты типа `state` требуют, чтобы их свойство `common.role` было установлено в одну из ролей, определенных в списке ниже.
Информация о роли очень важна и позволяет адаптерам визуализации и интеллектуальным помощникам
определять функцию объекта, а также то, как он связан с другими объектами в том же канале, устройстве или папке.

## Роли состояний

Существуют следующие типы ролей состояний:

### Рабочие состояния

Рабочие состояния используются для управления нормальной работой устройства. RGB-лампа может иметь следующие три (или более) объекта с разными ролями, которые связаны между собой:

- `switch` (Вкл/Выкл)
- `level.color.rgb` с цветовым кодом лампы #RRGGBB
- `level.brightness` со значением яркости

Также режим уборки или комната для уборки робота-пылесоса являются таким рабочим состоянием. Эти состояния используют приведенное ниже определение без каких-либо изменений.

Используйте как можно более подробное название роли, которое дает наибольшее количество сведений (например, `level.color.temperature` следует использовать вместо `level` для цветовой температуры, а `switch.power` лучше, чем `switch`, для управления питанием устройства).
Кроме того, при использовании подробных названий ролей (более одного уровня) важно не использовать одну и ту же роль дважды в канале устройства.

Шаблоны различных устройств, используемые для определения обязательных и необязательных объектов и их ролей, можно найти
в [репозитории определения типов](https://github.com/ioBroker/ioBroker.type-detector/blob/master/DEVICES.md).

### Состояния конфигурации и настроек

Состояния, которые настраивают дополнительные "неоперативные" параметры устройств, также могут использовать приведенные ниже базовые определения ролей, чтобы дать больше контекста о типе и назначении передаваемого значения, **но добавляйте ".setting." вторым уровнем в названии роли**. Например:

- `level.setting.color.temperature` с числом 0..100% может использоваться для задания параметра "Цветовая температура при запуске" лампочки
- `switch.setting` (Вкл/Выкл) может использоваться для настройки, которую можно включить или выключить (например, функция детской блокировки)

Пользовательские интерфейсы могут использовать эти специальные роли для определения настроек устройства и отображать их в диалоге "Настройки" устройства либо игнорировать их.

Обратите внимание: эти типы ролей были определены в июне 2025 года, поэтому многие (более старые) адаптеры могут их не использовать. В будущем этот тип состояний может и должен использоваться там, где это уместно.

### Общие состояния

Если подходящая подробная роль не найдена или сценарий использования не является специфическим, можно использовать приведенные ниже общие роли **Common**.

## Категории ролей состояний

### Общий

- `state` - очень распространенное назначение. Если вы не знаете, какую роль имеет состояние, используйте эту.
- `text`              `common.type = string`
- `text.url`          `common.type = string` значение состояния содержит URL для использования в якоре, iframe или img
- `html`              `common.type = string`
- `json`              `common.type = string`
- `list`              `common.type = array`
- `date`              `common.type = string` - анализируется `new Date(ddd)` строкой
- `date`              `common.type = number` - `epoch seconds * 1000`

### Датчики (логические значения, только для чтения)

`common.type=boolean, common.write=false`

- `sensor`                - общее состояние датчика для представления статуса: активен - `true` или неактивен `false`
- `sensor.contact`        - общий контакт: открыт - `true` или закрыт - `false`
- `sensor.window`         - окно открыто - `true` или закрыто - `false`
- `sensor.door`           - дверь открыта - `true` или закрыта - `false`
- `sensor.alarm`          - некоторая распространенная сигнализация
- `sensor.alarm.flood`    - протечка воды
- `sensor.alarm.fire`     - датчик пожара
- `sensor.alarm.co`       - обнаружен угарный газ
- `sensor.alarm.secure`   - дверь открыта, окно открыто или обнаружено движение при включенной сигнализации.
- `sensor.alarm.power`    - нет питания (`voltage = 0`)
- `sensor.light`          - обратная связь от лампы о том, что она включена
- `sensor.lock`           - фактическое положение замка: разблокирован - `true` или заблокирован - `false`
- `sensor.motion`         - датчик движения
- `sensor.presence` - присутствие обнаружено - `true` или никого нет - `false`. В отличие от `sensor.motion`, остается `true`, пока кто-то находится в помещении, даже без движения (например, датчик mmWave-радара, датчик занятости Matter или человек дома)
- `sensor.rain`           - обнаружен дождь
- `sensor.noise`          - обнаружен шум
- `sensor.switch`         - состояние выключателя: включен - `true` или выключен - `false`

### Кнопки (логические значения, только для записи)

`common.type=boolean, common.write=true, common.read=false`

Кнопки обычно не имеют значения и используются только для отправки события (TRUE) при нажатии, поэтому флаг чтения атрибута должен быть FALSE.
Пользовательские интерфейсы не должны считывать значение этого состояния и не должны ожидать, что оно будет сброшено в "FALSE" после выполнения действия или чего-либо подобного.
События кнопок, вызывающие onChange в адаптере, должны подтверждаться с ACK = TRUE, чтобы показать, что событие распознано и обработано.

- `button`
- `button.long`
- `button.stop`           - например, остановка жалюзи,
- `button.stop.blind`     - остановка движения жалюзи (типы устройств `blind`, `blindButtons`)
- `button.stop.tilt`
- `button.start`
- `button.resume`
- `button.open.door`
- `button.open.window`
- `button.open.blind`
- `button.open.tilt`
- `button.close.blind`
- `button.close.tilt`
- `button.open`            - открыть жалюзи. Детектор типов принимает ее как эквивалент `button.open.blind`, но более подробная роль предпочтительна
- `button.close`          - закрыть жалюзи. Детектор типов принимает ее как эквивалент `button.close.blind`, но более подробная роль предпочтительна
- `button.mode.`\*
- `button.mode.auto`
- `button.mode.manual`
- `button.mode.silent`

### Кнопки как датчики

`common.type=boolean, common.write=false, common.read=true`

- `button` - разница в том, что `common.write=false`. Пожалуйста, избегайте этой роли и используйте `button.press` или `button.long`.
- `button.long`
- `button.press`

### Значения (числа, только для чтения)

`common.type=number, common.write=false` (`common.type=string, common.write=false`, если указано явно)

- `value`
- `value.window`      (`common.states={"0": "CLOSED", "1": "TILTED", "2": "OPEN"}`) Важно, чтобы было (`CLOSED/TILTED/OPEN`). Значения могут отличаться.
- `value.temperature` (`common.unit='°C' or '°F' or 'K'`)
- `value.temperature.dewpoint` (\`common.unit='°C' или '°F')
- `value.humidity` относительная влажность, то же, что `value.humidity.relative` (единица измерения: %)
- `value.humidity.relative` - (единица измерения: %)
- `value.humidity.absolute` - (единица измерения: г/м³, мг/м³)
- `value.co`              - Оксид углерода (единица измерения: ppm)
- `value.co2`             - Диоксид углерода (единица измерения: ppm)
- `value.no`              - Оксид азота (единица измерения: мкг/м³ или ppm)
- `value.no2`             - Диоксид азота (единица измерения: мкг/м³ или ppm)
- `value.o3`              - Озон (единица измерения: мкг/м³ или ppm)
- `value.ch2o`            - Формальдегид (единица измерения: мкг/м³)
- `value.pm1`             - Твердые частицы PM1 (единица измерения: мкг/м³)
- `value.pm25`            - Твердые частицы PM2.5 (единица измерения: мкг/м³)
- `value.pm10`            - Твердые частицы PM10 (единица измерения: мкг/м³)
- `value.rn`              - Радон (единица измерения: Бк/м³)
- `value.tvoc`            - Общее содержание летучих органических соединений (единица измерения: мкг/м³ или ppb)
- `value.airquality`      - Индекс качества воздуха (AQI)
- `value.so2`             - Диоксид серы (единица измерения: мкг/м³ или ppm)
- `value.co.level`, `value.co2.level`, `value.no2.level`, `value.o3.level`, `value.ch2o.level`, `value.pm1.level`, `value.pm25.level`, `value.pm10.level`, `value.rn.level`, `value.tvoc.level`, `value.so2.level` - качественный уровень концентрации с тем же названием (`common.states={"0": "UNKNOWN", "1": "LOW", "2": "MEDIUM", "3": "HIGH", "4": "CRITICAL"}`)
- `value.brightness`      - уровень освещенности (единица измерения: люкс)
- `value.dimmer`          - фактический уровень затемнения в % (тип устройства `dimmer`)
- `value.volume`          - фактическая громкость звука в % (типы устройств `media`, `volume`)
- `value.volume.group`    - фактическая громкость звука группы устройств в % (тип устройства `volumeGroup`)
- `value.min`
- `value.max`
- `value.default`
- `value.battery`         - уровень заряда батареи
- `value.valve`           - положение клапана
- `value.filter`          - оставшийся ресурс фильтра (единица измерения: %)
- `value.filter.carbon`   - оставшийся ресурс угольного фильтра (единица измерения: %)
- `value.flow`            - скорость потока жидкости или газа (единица измерения: м³/ч)
- `value.rssi`            - уровень принимаемого сигнала радиоустройства (единица измерения: дБм)
- `value.time`            - getTime() объекта Date()
- `value.timer`           - продолжительность в `s` (или другой распространенной единице времени) (только для чтения, эквивалентно `level.timer`)
- `value.interval`    (common.unit=`s`, `m`, `h`, `ms` или `d`) - Интервал в секундах (или другой распространенной единице времени) (может быть 0.1 или меньше)
- ~~value.date        (common.type=string) - Дата в формате 2015.01.01 (без времени)~~
- ~~value.datetime    (common.type=string) - Дата и время в системном формате~~
- `value.gps.longitude`   - долгота GPS-координат
- `value.gps.latitude`    - широта GPS
- `value.gps.elevation`   - высота над уровнем моря по GPS
- `value.gps`             - долгота и широта вместе, например '5.56;43.45'  (`common.type=string`)
- `value.gps.accuracy`    - точность текущего GPS-измерения
- `value.gps.radius`      - радиус текущего GPS-измерения
- `value.room` - помещение, в котором в данный момент находится человек, питомец или устройство, например по данным определения местоположения в помещении (`common.type=string`). Значение - это ID помещения ioBroker (`enum.rooms.living_room`); любое другое значение, например пустая строка, означает, что объект не находится ни в одном известном помещении. Это не помещение, к которому назначено устройство, - оно задается самим перечислением (enum)
- `value.coordinates` - положение в системе координат, отличной от географической (о ней см. `value.gps`), например положение человека на плане этажа или пылесоса на его карте, в виде JSON-объекта вида `{"x":3.42,"y":3.9,"z":-1.85,"reference":"home3d.0/default/main"}` (`common.type=string`). `x`, `y`, `z`: как минимум два из них, в метрах, если в описании системы координат не указано иное. `reference` (необязательно): система координат, название которой начинается с экземпляра адаптера, который ее определяет, например `home3d.0/default/main`; эта система определяет оси, высоту и единицы измерения, если они не метры. Без `reference` система неизвестна, и положение нельзя использовать без назначения пользователем
- ~~`value.power.consumption` - потребление энергии (единица измерения: Вт·ч или кВт·ч)~~
- ~~`value.power.production` - выработка энергии (единица измерения: Вт·ч или кВт·ч)~~
- `value.energy`          - энергия (единица измерения: Вт·ч, кВт·ч или м³ для газа)
- `value.energy.active`   - активная энергия (единица измерения: Вт·с, Вт·ч, кВт·ч)
- `value.energy.reactive` - реактивная энергия (единица измерения: вар·ч, квар·ч)
- `value.energy.consumed` - потребленная энергия (единица измерения: Вт·с, Вт·ч, кВт·ч)
- `value.energy.produced` - выработанная энергия (единица измерения: Вт·с, Вт·ч или кВт·ч)
- `value.power`           - мощность энергии (единица измерения: Вт или кВт)
- `value.power.active`    - активная мощность (единица измерения: Вт, кВт)
- `value.power.reactive`  - реактивная мощность (единица измерения: вар, квар)
- `value.power.consumed`  - потребляемая мощность (единица измерения: Вт или кВт)
- `value.power.produced`  - вырабатываемая мощность (единица измерения: Вт или кВт)
- `value.direction`       - (common.type=number, указывает направление вверх/вниз, влево/вправо, четырехпозиционные переключатели, направление ветра, ... 0 - ничего, 1 - вверх/открытие, 2 - вниз/закрытие, 3 - не определено)
- `value.curtain`         - фактическое положение шторы
- `value.blind`           - фактическое положение жалюзи (`max = fully open, min = fully closed`)
- `value.tilt`            - фактическое положение наклона (`max = fully open, min = fully closed`)
- `value.open.tilt`       - допустимый вариант `value.tilt`. Для новых адаптеров предпочтительнее `value.tilt`
- `value.lock`            - фактическое положение замка
- `value.speed`           - скорость ветра
- `value.pressure`        - (единица измерения: мбар, `hPa` - то же значение, также допускается)
- `value.distance`
- `value.distance.visibility`
- `value.severity`        - некоторая степень серьезности (можно задать состояния), чем выше, тем важнее
- `value.warning`         - некоторое предупреждение (можно задать состояния), чем выше, тем важнее
- `value.sun.elevation`   - высота солнца над горизонтом в °
- `value.sun.azimuth`     - азимут солнца в °
- `value.voltage`         - напряжение в вольтах, `unit=V`
- `value.current`         - сила тока в амперах, `unit=A`
- `value.frequency`       - частота в герцах, `unit=Hz`
- `value.fill`            - уровень заполнения, `unit=l,ml,m3,%`
- `value.blood.sugar`     - значение уровня сахара в крови, `unit=mmol,mgdl`

### Индикаторы (логические, только для чтения)

`common.type=boolean, common.write=false`

Отличие _индикаторов_ от _датчиков_ в том, что индикаторы отображаются в виде небольшой иконки, а датчики - как реальное значение. Поэтому индикатор может быть не единственным в канале. В канале обязательно должно быть какое-то другое основное состояние.

- `indicator`
- `indicator.working`     - указывает, что целевая система выполняет какое-либо действие, например, открывание жалюзи или замка.
- `indicator.working.test` - выполняется самотестирование устройства
- ~~`indicator.reachable`~~ - **устаревший**, `true`, если устройство онлайн. Вместо него используйте `indicator.maintenance.unreach` (с инвертированным значением), см. _Устаревшие псевдонимы ролей_ ниже
- `indicator.connected`   - используется только для экземпляров. Для устройств используйте `indicator.maintenance.unreach`
- `indicator.direction`   - `true` - вверх/открыть, `false` - вниз/закрыть. Лучше используйте `value.direction`
- `indicator.error`       - истина, если существует хотя бы одно условие ошибки
- `indicator.maintenance` - указывает на системные предупреждения/ошибки, тревоги, сервисные сообщения, полный разряд батареи или подобные события
- `indicator.maintenance.lowbat`
- `indicator.maintenance.unreach` - `true`, если устройство недоступно (офлайн). Эта роль отвечает за состояние соединения устройства
- `indicator.maintenance.filter` - фильтр устройства необходимо заменить
- `indicator.maintenance.alarm`
- `indicator.lowbat`      - истина, если батарея разряжена
- `indicator.alarm`       - то же, что и indicator.maintenance.alarm
- `indicator.alarm.fire`  - обнаружен пожар
- `indicator.alarm.flood` - обнаружено затопление
- `indicator.alarm.secure` - дверь или окно открыты
- `indicator.alarm.health` - проблема со здоровьем
- `indicator.alarm.muted` - сигнализация устройства в настоящий момент отключена

### Уровни (числовые, для чтения и записи)

`common.type=number, common.write=true`(`common.type=string, common.write=true`, где указано явно)

С помощью **уровней** можно управлять числовым значением или задавать его.

- `level`
- `level.humidity`        - влажность как заданное значение, например, для увлажнителей и климатических систем
- `level.battery`         - целевое напряжение/емкость батареи, например, при зарядке
- `level.battery.min`     - минимальное напряжение/емкость батареи
- `level.battery.max`     - максимальное напряжение/емкость батареи
- `level.valve`           - значение открытия для клапанов
- `level.pressure`        -
- `level.pressure.min`    - минимально допустимое значение давления воздуха или масла
- `level.pressure.max`    - максимально допустимое значение давления воздуха или масла
- `level.voltage`         - целевое напряжение для генераторов
- `level.voltage.min`     - минимальное напряжение для генераторов
- `level.voltage.max`     - максимальное напряжение для генераторов
- `level.current`         - целевая сила тока, например, для устройств зарядки батарей
- `level.current.min`     - минимальная сила тока, например, для устройств зарядки батарей
- `level.current.max`     - максимальная сила тока, например, для устройств зарядки батарей
- `level.frequency`       - целевая частота для генераторов
- `level.frequency.min`   - минимальная частота для генераторов или для оповещений электросети
- `level.frequency.max`   - максимальная частота для генераторов или для оповещений электросети
- `level.fill`            - заданное значение для любых состояний уровня заполнения емкости
- `level.brightness`      - уровень освещенности (единица измерения: люкс)
- `level.min`             - минимально допустимый уровень
- `level.max`             - максимально допустимый уровень
- `level.default`         - уровень по умолчанию
- `level.dimmer`          - яркость также является диммером
- `level.blind`           - задание положения жалюзи (максимум = полностью открыто, минимум = полностью закрыто)
- `level.temperature`     - задание желаемой температуры
- `level.temperature.heating` - желаемая температура для отопления, для устройств, которые одновременно хранят уставки отопления и охлаждения
- `level.temperature.cooling` - желаемая температура охлаждения для устройств, которые одновременно поддерживают уставки нагрева и охлаждения
- `level.valve`           - уставка положения клапана
- `level.color.red`
- `level.color.green`
- `level.color.blue`
- `level.color.white`     - rgbW
- `level.color.hue`       - цвет в ° `0-360; 0=red, 120=green, 240=blue, 360=red(cyclic)`
- `level.color.saturation`
- `level.color.rgb`       - шестнадцатеричный цвет вида `#rrggbb` (`common.type=string`)
- `level.color.rgbw`      - шестнадцатеричный цвет вида `#rrggbbww` (`common.type=string`)
- `level.color.cie`       - цвет в CIE в форме `[x, y]` (`common.type=string`)
- `level.color.luminance`
- `level.color.temperature` - цветовая температура в K° `2200 warm-white, 6500° cold white`
- `level.effect`          - эффект, обычно для освещения. Должен содержать список возможных эффектов в `common.states`. (`common.type=string`).
- `level.timer`
- `level.timer.sleep`    - таймер сна. 0 - выключено, либо значение в минутах
- `level.timer.off`      - время в секундах (или другой распространенной единице времени), по истечении которого устройство самостоятельно выключается, например, время работы лампы или розетки
- ...
- `level.volume`         - (`min=0, max=100`) - громкость звука, но минимальное и максимальное значения могут различаться. min < max
- `level.volume.group`   - (`min=0, max=100`) - громкость звука для группы устройств
- `level.curtain`        - установка положения шторы
- `level.tilt`           - установка угла наклона жалюзи (max = полностью открыты, min = полностью закрыты)
- `level.open.tilt`      - допустимый вариант `level.tilt`. Для новых адаптеров предпочтительно `level.tilt`
- `level.speed`          - скорость, например, вентилятора, вытяжки и т. д. Также используется как плавная скорость вентилятора кондиционера, вентилятора или воздухоочистителя в процентах, тогда как ступенчатый аналог - `level.mode.fan`
- `level.pump`           - уставка скорости или расхода насоса (единица измерения: %)

### Переключатели (логические, чтение и запись)

Переключатель управляет логическим устройством (`true = ON, false = OFF`)

`common.type=boolean, common.write=true`

- `switch`
- `switch.lock`           - замок (`true - open lock, false - close lock`)
- `switch.lock.door`      - дверной замок
- `switch.lock.window`    - оконный замок
- `switch.mode.boost`     - запуск/остановка режима форсированного нагрева термостата
- `switch.boost`          - запуск/остановка режима форсирования. Устаревший вариант `switch.mode.boost`, по-прежнему поддерживается (тип устройства `airCondition`)
- `switch.mode.party`     - запуск/остановка режима вечеринки термостата
- `switch.power`          - включение/выключение питания термостата или кондиционера
- `switch.light`
- `switch.comfort`        - режим комфорта
- `switch.enable`
- `switch.mode.`\*
- `switch.mode.auto`      - включение/выключение автоматического режима
- `switch.mode.manual`    - включение/выключение ручного режима
- `switch.mode.silent`    - включение/выключение тихого режима
- `switch.mode.moonlight` - включение/выключение режима лунного света
- `switch.mode.color`     - включение/выключение цветового режима
- `switch.mode.art`       - включение/выключение режима картины, например, у телевизора Samsung The Frame (тип устройства `tv`)
- `switch.gate`           - закрывает (false) или открывает (true) ворота
- `switch.pump`           - включение/выключение насоса. Отдельная роль выделена потому, что у насоса нет другого обязательного состояния, и иначе его нельзя было бы отличить от розетки

### Кондиционер или термостат

- `level.mode.fan`        - `AUTO, HIGH, LOW, MEDIUM, QUIET, TURBO`
- `level.mode.swing`      - `AUTO, HORIZONTAL, STATIONARY, VERTICAL`
- `level.mode.airconditioner` - кондиционер: `AUTO, COOL, DRY, ECO, FAN_ONLY, HEAT, OFF`, термостат отопления: `AUTO, MANUAL, VACATION`,
- `level.mode.thermostat` - термостат: `AUTO, MANUAL, VACATION`,
- `level.mode.airflow`    - направление потока воздуха: `FORWARD, REVERSE`
- `switch.mode.swing`     - логический вариант `level.mode.swing` для устройств, которые могут только включать и выключать качание
- `value.mode.thermostat` - что устройство фактически делает, только для чтения: `OFF, HEAT, COOL`. Доступный только для чтения аналог `level.mode.thermostat`
- `value.mode.airconditioner` - текущее состояние устройства: `IDLE`, `HEAT`, `COOL` (0, 1, 2 в Apple Home)

Помимо этих состояний, для обнаружения кондиционера как устройства обычно требуются `level.temperature` и `switch.power`.

?> Роли для ионизации и осцилляции пока не определены. Если они вам нужны, предложите их в [детекторе типов](https://github.com/ioBroker/ioBroker.type-detector).

### Пылесос

- `level.mode.cleanup`    - Перечисление `AUTO, ECO, EXPRESS, NORMAL, QUIET`. Обязательны только `AUTO` и `NORMAL`.
- `level.mode.work`       - Перечисление `AUTO, FAST, MEDIUM, SLOW, TURBO`. Необязательное состояние.
- `value.water`           - уровень воды от 0 до 100%.
- `value.waste`           - уровень заполнения мусорного бака от 0 до 100%. (0% - пусто, 100% - полон)
- `indicator.maintenance.waste` - мусорный бак полон
- `value.state`           - `HOME, CLEANING, PAUSE` и так далее.
- `vacuum.map.base64`     - карта очищенной области в виде изображения, закодированного в base64 (`common.type=string`)
- `value.usage.filter`    - оставшийся ресурс фильтра в %
- `value.usage.brush`     - оставшийся ресурс основной щётки в %
- `value.usage.brush.side` - оставшийся ресурс боковой щётки в %
- `value.usage.sensors`   - оставшееся время в % до необходимости очистки датчиков
- `indicator.maintenance.water` - необходимо наполнить water tank
- `level.mode.vacuum`     - режим работы робот-пылесоса: `IDLE, CLEANING, MAPPING` и режимы производителя. Интенсивность уборки: `level.mode.cleanup`
- `button.home`           - вернуть устройство на его станцию (dock)
- `value.progress`        - прогресс выполняемой задачи (единица измерения: %)
- `value.vacuum.phase`    - текущая фаза, сообщаемая устройством (`common.type=string`)

Кроме этих состояний обычно требуется `switch.power` для картографирования пылесоса. `switch.power` в этом случае работает так: `true` - уборка, `false` - возврат домой.
По желанию `value.battery`.

### Ворота

- `switch.gate`           - закрывает (false) или открывает (true) ворота (обязательно)
- `value.position`        - положение ворот в процентах (100% - открыто, 0% - закрыто)
- `value.gate`            - то же, что `value.position`
- `button.stop`           - остановить движение ворот
- `indicator.opened`      - конечный контакт: ворота полностью открыты
- `indicator.closed`      - конечный контакт: ворота полностью закрыты. Оба контакта существуют отдельно, так как ворота могут также находиться в положении между полностью открытым и полностью закрытым

### СМИ

Особые роли для медиаплееров

- `button.stop`
- `button.play`
- `button.next`
- `button.prev`
- `button.pause`
- `switch.pause`
- `button.forward`
- `button.reverse`
- `button.fastforward`
- `button.fastreverse`
- `button.volume.up`
- `button.volume.down`
- `media.seek`            - (`common.type=number`) %
- `media.mode.shuffle`    - (`common.type=boolean`)
- `media.mode.repeat`     - (`common.type=number`) 0 - нет, 1 - все, 2 - один
- `media.state`           - `['play','stop','pause']` или `[0 - pause, 1 - play, 2 - stop]` или `[true - playing/false - pause]`
- `media.artist`
- `media.album`
- `media.title`
- `media.title.next`
- `media.cover`           - URL обложки
- `media.cover.big`       - URL большой обложки
- `media.cover.small`     - URL миниатюры обложки
- `media.duration.text`   - например, "2:35"
- `media.duration`        - (`common.type=number`) секунды (или другая распространённая единица времени)
- `media.elapsed.text`    - например, "1:30"
- `media.elapsed`         - (`common.type=number`) секунды (или другая распространённая единица времени)
- `media.broadcastDate`   - (`common.type=string`) дата трансляции
- `media.mute`            - (`common.type=boolean`) true означает отключённый звук
- `media.player.name`     - название плеера (`common.type=string`)
- `media.player.type`     - тип плеера, например модель (`common.type=string`)
- `media.season`          - (`common.type=string`) номер сезона (важно, чтобы тип был именно "string", чтобы можно было указать отсутствие сезона пустой строкой "")
- `media.episode`         - (`common.type=string`) номер серии (важно, чтобы тип был именно "string", чтобы можно было указать отсутствие серии пустой строкой "")
- `media.mute.group`      - (`common.type=boolean`) отключение звука для группы устройств
- `media.tts`             - синтез речи (text to speech)
- `media.bitrate`         - kbps
- `media.genre`           - жанр песни
- `media.date`            - год песни
- `media.track`           - (`common.type=string`) ID текущего воспроизводимого трека `[0 - ~]` (важно, чтобы тип был именно `string`, чтобы можно было указать отсутствие трека пустой строкой "")
- `media.playid`          - ID трека медиаплеера
- `media.add`             - добавить в текущий плейлист
- `media.clear`           - очистить текущий плейлист (только запись)
- `media.playlist`        - массив в формате JSON
- `media.url`             - URL для воспроизведения или текущий URL
- `media.url.announcement` - URL для воспроизведения объявления
- `media.jump`            - количество элементов, на которое нужно перейти в плейлисте (может быть отрицательным)
- `media.content`         - тип воспроизводимого медиа, например audio/mp3
- `media.link`            - состояние с текущим файлом
- `media.input`           - число или строка входа (AUX, AV, TV, SAT, ...). Для `tv` - строка, ключи которой в `common.states` берутся из `TV_INPUTS` детектора типов, например, `HDMI1`
- `media.key`             - (`common.type=string`, только запись) ключ пульта дистанционного управления для отправки, например `UP`, `SELECT`, `BACK`, `HOME`. `common.states` перечисляет ключи, которые понимает устройство; названия соответствуют кодам клавиш CEC из кластера Matter KeypadInput (тип устройства `tv`). Для `tv` ключи `common.states` берутся из `TV_KEYS` детектора типов
- `media.app`             - (`common.type=string`) приложение для запуска, например `YOUTUBE`, `NETFLIX`, `DISNEY_PLUS`. Ключи `common.states` берутся из `TV_APPS` детектора типа; устройство перечисляет только поддерживаемые им приложения (тип устройства `tv`)
- `level.bass`            - Уровень баса
- `level.treble`          - Уровень высоких частот
- `switch.power.zone`     - Зона питания

```json
[
    {
        "artist": "",
        "album": "",
        "bitrate":0,
        "title": "",
        "file": "",
        "genre": "",
        "year": 0,
        "len": "00:00",
        "rating": "",
        "cover": ""
    }
]
```

- `media.browser`         - JSON-массив, например "files"

```json5
[
    {
        "fanart": "",
        "file": "", // smb://192.168.1.10/music/AtlantidaProject/
        "filetype": "", // directory
        "label": "",
        "mimetype": "",
        "size": 0,
        "thumbnail": "",
        "title": "",
        "type": "",
        "lastmodified": "2016-02-27 16:05:46",
        "time": "88",
        "track": "01",
        "date": "2005",
        "artist": "yonderboy (H)",
        "album": "splendid isolation",
        "genre": "Trip-Hop"
    }
]
```

### Погода

- `date`                        - Фактическая дата или дата последнего считывания информации
- `date.forecast.1`                 - Дата завтрашнего дня
- `date.forecast.0`                 - Дата сегодняшнего дня
- `dayofweek.forecast.0`            - День недели сегодня в текстовом виде
- `date.sunrise`                - Восход солнца сегодня
- `date.sunset`                 - Закат солнца сегодня
- `date.sunrise.forecast.0`     - Восход солнца по прогнозу на сегодня. `date.sunrise.forecast.1` для завтрашнего дня и так далее
- `date.sunset.forecast.0`      - Закат солнца по прогнозу на сегодня. `date.sunset.forecast.1` для завтрашнего дня и так далее
- `time.sunrise`, `time.sunset` - допустимые варианты `date.sunrise` / `date.sunset`, включая формы `.forecast.<n>`. Для новых адаптеров предпочтительнее роли `date.*`
- `dayofweek`                   - День недели в текстовом виде
- `location`                    - Текстовое описание местоположения (например, адрес)
- `value.clouds`                - Облачность. 0% - нет облаков, 100% - сплошная облачность.
- `value.direction.max.wind`    - Фактическое направление ветра в градусах
- `value.direction.min.wind`    - Фактическое направление ветра в градусах
- `value.direction.wind`        - Фактическое или среднее направление ветра в градусах
- `value.direction.wind.forecast.0` - Прогноз направления ветра на сегодня в градусах
- `value.direction.wind.forecast.1` - Прогноз направления ветра на завтра в градусах
- `value.humidity`              - Фактическая или средняя влажность
- `value.humidity.max`          - Фактическая влажность
- `value.humidity.forecast.0`   - Прогноз влажности на сегодня. `value.humidity.forecast.1` для завтрашнего дня и так далее
- `value.humidity.max.forecast.0` - Максимальный прогноз влажности на сегодня. `value.humidity.max.forecast.1` для завтрашнего дня и так далее
- `value.temperature.forecast.0` - Прогноз температуры на сегодня
- `value.temperature.feelslike.forecast.0` - Прогноз ощущаемой температуры на сегодня
- `value.temperature.windchill.forecast.0` - Прогноз охлаждающего действия ветра на сегодня
- `value.pressure.tendency`     - Тенденция изменения атмосферного давления в текстовом виде, например `up`, `down`, `stable` (`common.type=string`)
- `value.humidity.min`          - Фактическая влажность
- `value.precipitation`         - (`type: number, unit: mm`) Осадки за последние 24 часа, дождь/снег (Niederschlag heute für Schnee oder Regen / осадки сегодня снега или дождя)
- `value.precipitation.chance`  - Фактическая вероятность осадков на сегодня
- `value.precipitation.day.forecast.0`     - Прогноз осадков на дневное время
- `value.precipitation.forecast.0`  - (`type: number, unit: %`) Прогноз вероятности осадков на сегодня
- `value.precipitation.forecast.0`  - (`type: number, unit: mm`) Прогноз интенсивности осадков на сегодня
- `value.precipitation.forecast.1`  - (`type: number, unit: %`) Прогноз вероятности осадков на завтра
- `value.precipitation.forecast.1`  - (`type: number, unit: mm`) Прогноз интенсивности осадков на завтра
- `value.precipitation.hour`    - Фактическая интенсивность осадков за последний час
- `value.precipitation.night.forecast.0`   - Прогноз осадков на ночное время
- `value.precipitation.today`   - Фактическая интенсивность осадков за сегодня (до 0:00)
- `value.precipitation.type`    - Фактический тип осадков за сегодня. (`type: number`) Состояния: 0 - нет, 1 - дождь, 2 - снег, 3 - град
- `value.pressure.forecast.0`       - Прогноз атмосферного давления на сегодня
- `value.pressure.forecast.1`
- `value.radiation`             - Фактический уровень солнечной радиации
- `value.rain`                  - Фактическое количество дождя за последние 24 часа
- `value.rain.hour`             - Фактическое количество дождя за последний час
- `value.rain.today`            - Фактическое количество дождя за сегодня (до 0:00)
- `value.snow`                  - Фактическое количество снега за последние 24 часа
- `value.snow.hour`             - Фактическое количество снега за последний час
- `value.snow.today`            - Фактическое количество снега за сегодня (до 0:00)
- `value.snowline`              - Фактическая граница снега в метрах
- `value.speed.max.wind`        - Максимальная скорость ветра за последние 24 часа
- `value.speed.min.wind`        - Минимальная скорость ветра за последние 24 часа
- `value.speed.wind`            - Фактическая или средняя скорость ветра
- `value.speed.wind.forecast.0`     - Прогноз скорости ветра на сегодня
- `value.speed.wind.forecast.1`     - Прогноз скорости ветра на завтра
- `value.speed.wind.gust` - фактическая скорость порывов ветра
- `value.temperature` - фактическая температура
- `value.temperature.dewpoint` - фактическая точка росы
- `value.temperature.feelslike` - фактическая температура "по ощущениям"
- `value.temperature.max` - максимальная температура за последние 24 часа
- `value.temperature.max.forecast.0` - прогноз максимальной температуры на сегодня
- `value.temperature.max.forecast.1` - прогноз максимальной температуры на завтра
- `value.temperature.min` - минимальная температура за последние 24 часа
- `value.temperature.min.forecast.0` - прогноз минимальной температуры на сегодня
- `value.temperature.min.forecast.1` - прогноз минимальной температуры на завтра
- `value.temperature.windchill` - фактическая температура ощущения холода от ветра (wind chill)
- `value.uv` - фактический уровень УФ-излучения
- `weather.chart.url` - URL графика истории погоды
- `weather.chart.url.forecast` - URL графика прогноза погоды
- `weather.direction.wind` - фактическое или среднее направление ветра в текстовом виде, например, NNW
- `weather.direction.wind.forecast.0` - прогноз направления ветра на сегодня в текстовом виде
- `weather.html` - HTML-объект с описанием погоды
- `weather.icon` - URL значка текущего состояния
- `weather.icon.forecast.0` - URL значка прогноза состояния на сегодня
- `weather.icon.wind.forecast.0` - URL значка прогноза ветра на сегодня
- `weather.icon.forecast.1` - значок на завтра
- `weather.icon.name` - имя значка текущего состояния
- `weather.icon.wind` - URL значка текущего ветра
- `weather.json` - JSON-объект с конкретными данными
- `weather.state` - текстовое описание текущей погоды
- `weather.state.forecast.0` - описание погоды на сегодня
- `weather.state.forecast.1` - состояние погоды на завтра
- `weather.title` - очень краткое описание
- `weather.title.forecast.0` - очень краткое описание на сегодня
- `weather.title.short` - очень короткое описание (одно слово)
- `weather.type` - тип информации о погоде

### Информация

- `info.ip` - IP-адрес устройства
- `info.mac` - MAC-адрес устройства
- `info.name` - имя устройства
- `info.address` - другой адрес (например, KNX)
- `info.serial` - серийный номер
- `info.firmware` - версия прошивки
- `info.hardware` - версия аппаратного обеспечения
- `info.port` - TCP-порт
- `info.standby` - true, если устройство в режиме ожидания
- `info.status` - статус устройства
- `info.display` - информация, отображаемая на дисплее устройства
- `info.model` - модель устройства
- `date.start` - строка или число
- `date.end` - строка или число

### Здоровье

`common.type=number, common.read=true, common.write=false`

- `value.health.fat` - индекс процента жира в организме, %
- `value.health.weight` - вес тела в кг, фунтах
- `value.health.bmi` - индекс массы тела (ИМТ, BMI)
- `value.health.calories` - сожжённые калории
- `value.health.steps` - количество пройденных шагов
- `value.health.bpm` - удары сердца в минуту

### Другие

Роли камеры (тип устройства `camera`):

- `link.camera` - URL изображения с камеры (`common.type=string`)
- `level.camera.position` - положение камеры по панораме, наклону и зуму
- `switch.camera.autofocus` - автофокус вкл./выкл.
- `switch.camera.autowhitebalance` - автоматический баланс белого вкл./выкл.
- `switch.camera.brightness` - коррекция яркости вкл./выкл.
- `switch.camera.nightmode` - ночной режим вкл./выкл.

Дополнительные функции камеры, например, камеры Matter (все необязательные):

- `switch.camera.privacy` - режим приватности вкл./выкл.: при включении прямая трансляция недоступна
- `switch.camera.privacy.recording` - режим приватности для записей и снимков вкл./выкл.
- `indicator.camera.privacy` - физический переключатель приватности или шторка камеры включены (`common.write=false`)
- `level.camera.nightvision` - ночное видение (`common.states`: `0` - выкл., `1` - вкл., `2` - авто)
- `level.camera.nightvision.illumination` - инфракрасная подсветка для ночного видения (`common.states`: `0` - выкл., `1` - вкл., `2` - авто)
- `switch.camera.hdr` - HDR вкл./выкл.
- `level.camera.rotation` - поворот изображения в °
- `switch.camera.flip.horizontal` - зеркальное отражение изображения по горизонтали
- `switch.camera.flip.vertical` - переворот изображения по вертикали
- `value.camera.framerate` - текущая частота кадров в fps (`common.write=false`)
- `switch.camera.speaker.mute` - динамик отключен
- `level.camera.speaker.volume` - громкость динамика
- `switch.camera.microphone.mute` - микрофон отключен
- `level.camera.microphone.volume` - громкость микрофона
- `switch.camera.microphone.agc` - автоматическая регулировка усиления микрофона вкл./выкл.
- `switch.camera.led` - индикатор состояния камеры вкл./выкл.
- `level.camera.led.brightness` - яркость индикатора состояния (`common.states`: `0` - авто, `1` - низкая, `2` - средняя, `3` - высокая)
- `switch.camera.recording.video` - запись видео в память камеры вкл./выкл.
- `switch.camera.recording.snapshot` - запись снимков в память камеры вкл./выкл.
- `level.camera.pan` - положение по горизонтали (панорамирование) в °
- `level.camera.tilt` - положение по вертикали (наклон) в °
- `level.camera.zoom` - масштаб (зум)
- `level.camera.preset` - перемещает камеру в сохранённое положение (`common.states` содержит список положений)
- `sensor.motion.zone` - движение в одной зоне камеры; у камеры может быть несколько таких зон (`common.write=false`)
- `button.press.doorbell` - нажата кнопка звонка (`common.write=false`)
- `button.camera.snapshot` - делает снимок; `link.camera` затем указывает на новое изображение

Движение всей камеры имеет значение `sensor.motion`, поэтому она также является самостоятельным датчиком движения. `indicator.working` показывает, что камера движется.

Роль изображения (тип устройства `image`):

- `icon` - URL изображения или значка (`common.type=string`)

- `url`

- `url.icon` - значок (дополнительно каждый объект может иметь `common.icon`)

- `url.cam` - URL веб-камеры

- `url.blank` - открыть URL в новом окне

- `url.same` - открыть URL в этом окне

- `url.audio` - URL аудиофайла

- `text.phone` - номер телефона

- `time.span` - разница во времени в мс (или другой распространённой единице времени) (common.type=number), то есть время с последнего обновления, продолжительность работы, время до следующей попытки, ...

- `time.interval` - значение интервала в мс (или другой распространённой единице времени) (common.type=number), то есть интервал опроса

- `time.timeout` - значение таймаута в мс (common.type=number), то есть таймауты для запросов связи

- `chart` - JSON-массив с данными графика, например `[{ts: 1678575600000, val: 1}, {ts: 1678579200000, val: 2}]`

- `adapter.messagebox` (`common.type=object, common.write=true`) используется для отправки сообщений на e-mail, Pushover и в другие адаптеры

- `adapter.wakeup` (`common.type=boolean, common.write=true`) выводит адаптер из режима приостановки

## Устаревшие псевдонимы ролей

[Детектор типов](https://github.com/ioBroker/ioBroker.type-detector) по-прежнему принимает перечисленные ниже роли, чтобы существующие адаптеры продолжали работать, однако они считаются **устаревшими**. Не используйте их в новых адаптерах, а при работе со старым адаптером переведите его на новые роли. У каждого псевдонима есть документированная замена в таблицах ниже.

### Кнопки: пространство имён `action.*`

Всё пространство имён `action.*` - это устаревшее написание `button.*`. Детектор одинаково распознаёт `button` и `action`.

| Устарело                                                                   | Использовать вместо                                                        |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `action.play`, `action.pause`, `action.stop`, `action.next`, `action.prev` | `button.play`, `button.pause`, `button.stop`, `button.next`, `button.prev` |
| `action.home`                                                              | `button.home`                                                              |
| `action.open`, `action.open.blind`                                         | `button.open.blind`                                                        |
| `action.close`, `action.close.blind`                                       | `button.close.blind`                                                       |
| `action.open.tilt`, `action.close.tilt`, `action.stop.tilt`                | `button.open.tilt`, `button.close.tilt`, `button.stop.tilt`                |
| `action.stop.blind`                                                        | `button.stop.blind`                                                        |

### Датчики и сигналы тревоги с префиксом `state.` или без него `.alarm`

| Устарело                                                              | Использовать вместо                                                 |
| --------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `state.window`                                                        | `sensor.window`                                                     |
| `state.door`                                                          | `sensor.door`                                                       |
| `state.fire`, `state.alarm.fire`, `sensor.fire`, `indicator.fire`     | `sensor.alarm.fire`                                                 |
| `state.flood`, `state.alarm.flood`, `sensor.flood`, `indicator.flood` | `sensor.alarm.flood`                                                |
| `state.co`, `state.alarm.co`, `sensor.co`                             | `sensor.alarm.co`                                                   |
| `motion`, `state.motion`                                              | `sensor.motion`                                                     |
| `state.light`                                                         | `sensor.light` (только чтение) или `switch.light` (чтение и запись) |
| `state.active`                                                        | `sensor.switch`                                                     |

### Показатели

| Устарело                                             | Использовать вместо             |
| ---------------------------------------------------- | ------------------------------- |
| `indicator.battery`, `indicator.maintenance.battery` | `indicator.maintenance.lowbat`  |
| `indicator.unreach`                                  | `indicator.maintenance.unreach` |
| `indicator.reachable`                                | `indicator.maintenance.unreach` |

`indicator.reachable` имеет обратный смысл: `true` означает, что устройство в сети. При переводе на новую роль инвертируйте и значение: состояние `online` со значением `true` = доступно становится состоянием `unreach` со значением `true` = недоступно.

### Переключатели

| Устарело                  | Использовать вместо              |
| ------------------------- | -------------------------------- |
| `switch.active`           | `switch`                         |
| `switch.party`            | `switch.mode.party`              |
| `switch.boost`            | `switch.mode.boost`              |
| `switch.autofocus`        | `switch.camera.autofocus`        |
| `switch.autowhitebalance` | `switch.camera.autowhitebalance` |
| `switch.brightness`       | `switch.camera.brightness`       |
| `switch.nightmode`        | `switch.camera.nightmode`        |

### Уровни и значения

| Устарело                                               | Использовать вместо                                                  |
| ------------------------------------------------------ | -------------------------------------------------------------------- |
| `level.thermostat`                                     | `level.mode.thermostat`                                              |
| `value.latitude`, `value.longitude`, `value.elevation` | `value.gps.latitude`, `value.gps.longitude`, `value.gps.elevation`   |
| `value.radius`, `value.accuracy`                       | `value.gps.radius`, `value.gps.accuracy`                             |
| `value.brush`, `value.brush.side`, `value.sensors`     | `value.usage.brush`, `value.usage.brush.side`, `value.usage.sensors` |

### СМИ

| Устарело | Использовать вместо |
| -------- | ------------------- |
| `media`  | `media.mute`        |
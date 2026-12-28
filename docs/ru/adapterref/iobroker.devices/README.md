---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.devices/README.md
title: ioBroker.devices
hash: raJzLFQeh3kwYuDrQHjlUUQU/npPcK+8kz9lNJvJsPs=
---
![Логотип](../../../en/adapterref/iobroker.devices/admin/devices.svg)

![Количество установок](https://iobroker.live/badges/devices-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.devices.svg)
![Тестирование и выпуск](https://github.com/ioBroker/iobroker.devices/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/devices/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.devices.svg)

# ioBroker.devices

## Адаптер устройства для ioBroker

Управляйте и создавайте устройства для использования в других адаптерах, таких как Material, IoT, Matter...

**Важно: включите вкладки в админке, такие как «Журнал» и «Скрипты».**

![Экран](../../../en/adapterref/iobroker.devices/img/screen.png)

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Руководство пользователя адаптера ioBroker.devices

### Обзор

Он `ioBroker.devices` Адаптер — это компонент платформы умного дома ioBroker, предназначенный для упрощения управления устройствами путем создания и управления виртуальными устройствами.

Эти виртуальные устройства предоставляют стандартизированный интерфейс для физических устройств, упрощая интеграцию, создание сценариев, визуализацию и управление устройствами разных производителей и протоколов.

Адаптер обеспечивает единообразие в именовании и структуре точек данных, уменьшая необходимость в изменении скриптов или визуализаций при изменении оборудования.

Он преобразует любой набор состояний в ioBroker (физических **или** виртуальных) в корректно сформированные **устройства** с богатой информацией:

- `type`, `role`, `smartName`, `color`, `room`, `function`, `icon`, `unit` и многое другое

Полученные данные используются панелями мониторинга (Material UI, VIS-2), голосовыми помощниками (Alexa/Google), адаптером Material, адаптером **IoT/Cloud** и скриптами, обеспечивая чистое, перспективное дерево объектов.

**Примечание:** Адаптер **не** опрашивает аппаратное обеспечение.

### Цель

Он `ioBroker.devices` Адаптер служит следующим целям:

- Стандартизация: Создает виртуальные устройства с согласованной структурой точек данных, независимо от базового оборудования или протокола, используемого для разных точек данных.
- Упрощенное обслуживание: позволяет пользователям заменять физические устройства без обновления скриптов или визуализаций путем переназначения точек данных в адаптере.
- Расширенная совместимость: бесшовная интеграция с адаптерами визуализации (например, Material UI, VIS) и адаптерами IoT (например, Alexa, Google Home).
- Удобный интерфейс: упрощает управление устройством для начинающих пользователей, обеспечивая при этом гибкость для опытных пользователей.

#### Стандартизация

Многие адаптеры, такие как MQTT, KNX или аналогичные, предоставляют точки данных с различными именами и структурами. Этот адаптер создает виртуальное устройство с согласованной структурой, что упрощает управление и визуализацию устройств. Он автоматически добавляет роли, единицы измерения и имена к состояниям.

#### Упрощенное техническое обслуживание

Он `ioBroker.devices` Адаптер позволяет пользователям создавать виртуальные устройства, которые можно легко переназначать на другие физические устройства. Это означает, что при изменении физического устройства вам не нужно обновлять скрипты, визуализации или настройки истории; вам нужно просто переназначить точки данных в адаптере.

#### Улучшенная совместимость

Адаптер знает, как должны выглядеть устройства и как ими пользоваться. Он создает виртуальное устройство с той же структурой, что и физическое устройство, что упрощает интеграцию с другими адаптерами.

#### Удобный

Он `ioBroker.devices` Адаптер разработан с учетом удобства использования, что делает его доступным для начинающих, одновременно предлагая расширенные функции для опытных пользователей. Интуитивно понятный интерфейс позволяет пользователям создавать и управлять виртуальными устройствами без необходимости обладать обширными техническими знаниями.

## Конфигурация

После установки настройте адаптер на вкладке «Устройства» в административном интерфейсе ioBroker.

### Создание виртуального устройства

Откройте вкладку «Устройства» в панели администратора.

#### Добавить устройство

- Нажмите кнопку "+", чтобы создать новое виртуальное устройство.
- Введите название для устройства (например, "LivingRoomLight").
- Выберите тип устройства (например, светильник, выключатель, термостат) из предопределенного списка.
- При желании можно присвоить организации категорию (например, освещение, отопление).

Точки данных на карте:

Для каждой функции (например, включение/выключение, яркость) сопоставьте точку данных виртуального устройства с соответствующим состоянием физического устройства (например, `hm-rpc.0.12345.1.STATE` (для выключателя Homematic).

Используйте интерфейс для просмотра и выбора состояний из других адаптеров.

Сохранить: Нажмите «Сохранить», чтобы создать виртуальное устройство. Оно появится в папке alias.0.<DeviceName> на вкладке «Объекты».

#### Типы устройств

Он `ioBroker.devices` Адаптер поддерживает три основных подхода к созданию устройства:

1. Автоматически обнаруженные устройства

Некоторые адаптеры (например, ioBroker.zigbee, ioBroker.hm-rpc) уже предоставляют допустимую структуру для устройств, и они будут обнаружены автоматически, **если им присвоена какая-либо категория (функция или помещение)** . Без присвоенной категории автоматически обнаруженное устройство не будет обработано.

2. Связанные устройства

Связанные устройства — это виртуальные устройства, созданные вручную для зеркального отображения данных конкретного физического устройства. `ioBroker.linkeddevices`.

Рекомендуется использовать `ioBroker.devices` и `alias.0` ветка вместо `linkeddevices`.

3. Псевдонимы

Псевдонимы — это легковесные виртуальные устройства, которые служат в качестве ярлыков или упрощенных ссылок на существующие состояния, не создавая при этом полноценную структуру устройства.

Вы можете создать новое виртуальное устройство в `alias.0` Ветка. Выбрав тип устройства, необходимо заполнить все обязательные состояния (отмечены \*). При желании можно добавить необязательные состояния (например, влажность по датчику температуры). Для каждого обязательного состояния и заполненного необязательного состояния адаптер создает структуру псевдонимов. Например, если вы создали устройство измерения температуры с именем `Temperature` При условии соблюдения обоих условий (температуры и влажности) вы найдете следующие состояния и канал. `alias.0` ветвь:

- `alias.0.Temperature` - канал
- `alias.0.Temperature.temperature` - состояние с единицей измерения '°C'. Оно должно иметь виртуальную связь с некоторым реальным состоянием с температурой. Если удалить псевдоним в `ioBroker.devices` адаптер, это состояние сохранится без связи.
- `alias.0.Temperature.humidity` - состояние с единицей измерения '%'. Это будет иметь виртуальную связь с реальным состоянием (например, с `hm-rpc.0.JHAGHGJJJ.1.HUMIDITY` Если удалить псевдоним в `ioBroker.devices` адаптер, это состояние будет удалено.

Практически каждый тип устройства может иметь дополнительные состояния (индикаторы) для отображения заряда батареи, состояния подключения, ошибки и других параметров. Они являются необязательными, но некоторые адаптеры (например, `material` или `matter`) мог бы это интерпретировать.

Для каждого состояния можно указать все параметры, поддерживаемые псевдонимами:

- Различные состояния для чтения и записи.
- Преобразование формулы для чтения и записи

#### Управление устройствами

Редактирование устройства: На вкладке «Устройства» щелкните значок карандаша рядом с устройством, чтобы изменить его имя, тип, категорию, цвет, значок или сопоставление точек данных.

Удаление устройства: Нажмите на значок корзины, чтобы удалить виртуальное устройство. Это не повлияет на физическое устройство или его адаптер.

Организация устройств: используйте категории для группировки устройств (например, «Освещение», «Отопление») для упрощения управления в визуализациях.

### Датчики с резервными источниками

Если датчик выходит из строя, всё, что его читает, показывает устаревшее значение или ничего, даже если второй датчик в той же комнате продолжает работать. Кнопка «Датчики с резервными источниками» на панели инструментов создаёт доступное только для чтения значение с несколькими сравнимыми датчиками в качестве источников: значение берётся из первого работающего источника в списке.

Значение находится в состоянии `devices.0.fallback.<name>.value`. Используйте этот ID в алиасах, скриптах, визуализациях и для истории. Оно имеет временную метку источника, а не время его копирования.

**Это предназначено только для измеряемых значений, но не для исполнительных устройств, сигнализации или функций безопасности.**

Источник используется, если

- его объект существует, и его единица измерения совпадает с единицами измерения других источников (источник без единицы измерения принимается),
- его последнее сообщение является подтверждённым числом хорошего качества и не старше максимального возраста. Решает временная метка: одинаковое значение, переданное повторно, считается актуальным, а `0` тоже является значением. Выбирайте максимальный возраст больше интервала, с которым датчик передаёт данные. Без максимального возраста учитываются только остальные правила,
- значение находится в допустимом диапазоне, если он задан,
- его экземпляр запущен и подключён (`info.connection`), если экземпляр работает постоянно,
- состояние доступности устройства не указывает на обратное, если такое состояние есть, например `UNREACH`.

Если активный источник выходит из строя, следующий работающий источник немедленно берёт на себя управление. Более приоритетный источник снова берёт управление только после того, как он проработал без перерывов в течение времени восстановления (по умолчанию 2 минуты) и после этого сообщил значение ещё раз. Поэтому одиночный пакет не приводит к переключению обратно.

Если ни один источник не работает, значение становится `null` с качеством `0x01`: ни `0`, ни старое значение.

Работу выполняет экземпляр этого адаптера: пока он остановлен, значение сохраняет прежнее состояние со своей старой временной меткой.

Рядом с `value` есть следующие состояния:

| Состояние    | Значение                                                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `sourceId`   | ID активного источника, пусто, если источника нет                                                                                      |
| `sourceTs`   | время его последнего сообщения                                                                                                         |
| `status`     | `ok` - используется первый источник, `fallback` - используется другой, `unavailable` - источников нет, `error` - настройки некорректны |
| `reason`     | причина, по которой более приоритетные источники не используются, например `hm-rpc.0.ABC.1.TEMPERATURE: tooOld`                        |
| `lastSwitch` | последнее изменение в формате JSON: `ts`, `from`, `to` и `reason`                                                                      |

Причины: `missing`, `unit`, `notRunning`, `notConnected`, `noValue`, `type` (не число), `ack` (не подтверждено), `quality`, `range`, `tooOld` и `recovering` (работает снова, но ещё недостаточно долго).

Источник не должен зависеть от самого значения, в том числе через алиасы или другие датчики с резервными источниками. Тот, кто создаёт такой датчик, должен иметь право чтения всех источников. Если не все могут читать источник, то же ограничение применяется к значению и к названиям источников.

Блок «Состояние системы» в admin сообщает о датчике, который не имел значения в течение часа, или который использовал резервный источник в течение суток, а также о датчике, сменившем источник 10 раз за 24 часа.

### Паспорта устройств

Когда нужно заменить батарейку, никто не знает, какой тип стоит в устройстве и когда её меняли в последний раз. Паспорт устройства хранит эти сведения: название, место, производитель, модель, серийный номер, дата покупки, окончание гарантии, тип и количество батареек, ссылку на инструкцию, заметки, счета и журнал обслуживания. Откройте его кнопкой в строке устройства или все паспорта кнопкой "Паспорта устройств" на панели инструментов.

То, что сообщает адаптер устройства (например, модель), отображается как определённое автоматически. Введённые вами данные имеют приоритет и никогда не перезаписываются. Окончание гарантии не вычисляется по дате покупки.

**Только администраторы могут видеть и изменять паспорта и открывать счета.**

#### К какому устройству относится паспорт

Паспорт имеет собственный ID и хранится в этом адаптере (`devices.0.passports` и файлы в `devices.0.passportFiles`), а не в объектах устройства. Поэтому он сохраняется, когда адаптер удаляет эти объекты. Он находит своё устройство снова по постоянному идентификатору:

| Адаптер         | Идентификатор                                           |
| --------------- | ------------------------------------------------------- |
| `zigbee`        | IEEE-адрес                                              |
| `hm-rpc`        | адрес устройства                                        |
| `shelly`        | MAC-адрес                                               |
| `tuya`          | UUID и MAC-адрес                                        |
| `matter`        | серийный номер, если устройство его сообщает            |
| `ble`           | публичный адрес                                         |
| другие адаптеры | `native.mac` и `native.serialNumber` объекта устройства |

- Если этот идентификатор есть ровно у одного паспорта, устройство назначается без запроса, в том числе при новом ID или в другом адаптере. История назначений показывает это, а назначение можно удалить.
- Если у объекта другой идентификатор, чем раньше, устройство, вероятно, было заменено. Паспорт и проверка состояния системы (system health) у администратора спросят вас. Новое устройство получает новый паспорт с тем же названием, местом и типом батареек, который ссылается на старый. Старый паспорт сохраняет свой журнал и данные о покупке.
- Без идентификатора паспорт следует за ID объекта. Проверьте назначение после повторного сопряжения такого устройства.
- Паспорт без устройства остаётся в списке. Вы можете вручную назначить любой объект.

Алиас показывает паспорта устройств, на которые он указывает. Для объектов без собственных объектов, например лампы за исполнительным устройством, создайте паспорт для самого алиаса. Он сохраняется при переименовании алиаса.

Паспорта входят в резервную копию ioBroker. **Если вы удалите экземпляр этого адаптера, все паспорта будут потеряны.** Их файлы, включая счета, остаются в `iobroker-data/files/devices.0.passportFiles`, пока вы не удалите эту папку вручную.

### Веб-компоненты других адаптеров

Адаптеры могут предоставлять веб-компоненты (`common.webComponents`, видеть[`@iobroker/web-components`](https://github.com/ioBroker/web-components) В режиме редактирования кнопка "Добавить виджет" отображает их вместе с виджетами их адаптера, и компонент становится плиткой, как и любой другой виджет.

Диалоговое окно настроек такого элемента отображает размер и цвет элемента, а затем настройки компонента, отображаемые с помощью JSON-Config. Настройка типа `selectSendTo` или `autocompleteSendTo` получает свои параметры от адаптера через `sendTo` как в JSON-Config. Без `instance` В настройках устройство запрашивает первый экземпляр адаптера, который предоставляет компонент (`<adapter>.0`), нет `devices.0` То же самое относится и к формам, которые компонент открывает в виде диалогового окна.

## Типы устройств

Этот адаптер изготовлен с помощью `type-detector` [Здесь](https://github.com/ioBroker/ioBroker.type-detector/blob/master/DEVICES.md) можно найти все возможные устройства.

## Видео

[![Видео](https://img.youtube.com/vi/0Aecm5YAk7M/0.jpg)](https://www.youtube.com/watch?v=0Aecm5YAk7M)

## Уведомления о сторонних компонентах

Темы Aura для виджетов заимствуют свой внешний вид - палитру, тени и анимацию плиток - у [Aura domu](https://github.com/krystianokris/aura-domu), опубликованной под лицензией MIT:

Лицензия MIT

Copyright (c) 2026 krystianokris

Настоящим предоставляется разрешение любому лицу, получившему копию данного программного обеспечения и сопутствующих файлов документации («Программное обеспечение»), бесплатно распоряжаться Программным обеспечением без ограничений, включая, помимо прочего, право использовать, копировать, изменять, объединять, публиковать, распространять, сублицензировать и/или продавать копии Программного обеспечения, а также разрешать лицам, которым предоставляется Программное обеспечение, делать это при соблюдении следующих условий:

Указанное выше уведомление об авторских правах и данное разрешение должны быть включены во все копии или существенные части программного обеспечения.

Программное обеспечение предоставляется «как есть», без каких-либо гарантий, явных или подразумеваемых, включая, помимо прочего, гарантии товарной пригодности, пригодности для определенной цели и отсутствия нарушений прав интеллектуальной собственности. Ни при каких обстоятельствах авторы или правообладатели не несут ответственности за какие-либо претензии, убытки или иную ответственность, независимо от того, возникли ли они в результате нарушения договора, деликта или иным образом, в связи с использованием программного обеспечения или другими действиями с ним.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (@GermanBluefox) Updated axios to 1.23.0 (security fixes)

### 4.5.0 (2026-12-26)
* (@GermanBluefox) Added `tile.html`: shows a single widget for the mobile apps
* (@GermanBluefox) The button "Delete" in the settings of a tile asks first: before, a click on it deleted the tile at once
* (@GermanBluefox) Fixed: the channel `info` was missing, which the health check of admin reported
* (@GermanBluefox) Added sensors with fallback sources: a read-only value that takes the next sensor when the preferred one fails (#782)
* (@GermanBluefox) Added device passports: battery type, purchase data, invoices and a maintenance log that stay when a device is paired again (#781)
* (@GermanBluefox) Added the device type `presence` (presence sensors, e.g. mmWave radar, and the presence of persons) with its own widget, and the symbol for present persons in the state of a room
* (@GermanBluefox) Camera widget: privacy, night vision, image, speaker and microphone, status light, recording, pan/tilt/zoom with saved positions and a button to take a picture, for the states of Matter cameras
* (@GermanBluefox) Media player widget: buttons for power, rewind and fast forward, and the genre. TV widget: rewind and fast forward also with own states
* (@GermanBluefox) Updated type-detector to 6.4.0
* (@GermanBluefox) Fixed: renaming a detected device of another adapter deleted its original datapoints. Now only the name is changed, and the dialog does not offer to delete its datapoints anymore
* (@GermanBluefox) Fixed: saving the properties of a device that is a single state overwrote the role of this state, so the device was not detected anymore

### 4.4.9 (2026-12-21)
* (@GermanBluefox) Widgets: on a phone the widgets stand two to a row, so a 2×1 widget (weather, clock, map) fills the whole width; before, phones of 430 to 600 px got three columns and a 2×1 widget only two thirds of the width
* (@GermanBluefox) Sensor widgets: big value beside the symbol in the 1×1 size of the ioBroker themes
* (@GermanBluefox) Universal widget: decimal comma, decimal places and colour levels for states of type `mixed`
* (@GermanBluefox) Universal widget: history of the state in the background
* (@GermanBluefox) Info widget: values of devices with several values are shown at once
* (@GermanBluefox) Widgets: sorted or grouped widgets can be deleted again
* (@GermanBluefox) Added the device type `modeSelect`: the tile shows the mode and lets you choose another one
* (@GermanBluefox) Slider widget: the choice of a mode opens in the ioBroker themes too
* (@GermanBluefox) Updated packages

### 4.4.8 (2026-12-13)
* (@GermanBluefox) Widgets: the web components of adapters that list them in the short form of `@iobroker/web-components` (an object with the manifest path in `manifest`, e.g. trips, flow, echarts) are offered as tiles too; up to now the backend passed only plain paths to the page
* (@GermanBluefox) Widgets: the gauge shows the history of its state in the background of the tile, if the state is recorded; the period (or off) is chosen in the settings of the gauge

### 4.4.7 (2026-12-12)
* (@GermanBluefox) Widgets: in the ioBroker themes the logo of the start page ends at the bottom with the letters of the title and keeps a little more distance to it, instead of floating centred between the date and the title
* (@GermanBluefox) Widgets: blinds in the ioBroker themes show their position as a fill of the 1×1 and 1×½ tiles, as the dimmer shows its brightness, but upright and like the blind itself: the fill comes down from the top as far as the blind is closed, a closed blind fills the whole tile; a curtain fills from both sides to the middle

### 4.4.6 (2026-12-12)
* (@GermanBluefox) Widgets: the themes "ioBroker Dark" and "ioBroker Light" are at the top of the theme list
* (@GermanBluefox) Widgets: blinds in the ioBroker themes: the symbol has the size of the other symbols on a round plate again (it was bigger and oval and pushed the position onto the name), and the 1×1 and 1×½ tiles are worked as in the other themes: drag up/down (curtain: sideways) to set the position, tap to open, stop or close
* (@GermanBluefox) Widgets: the buttons for the background image (upload, camera, browse) keep the width of their text in a narrow settings dialog and wrap to a second line, instead of the text running over the frame

## License
MIT License

Copyright (c) 2019-2026 bluefox <dogafox@gmail.com>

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
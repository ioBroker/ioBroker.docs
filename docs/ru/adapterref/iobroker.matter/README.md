---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.matter/README.md
title: ioBroker Matter Adapter
hash: QimZiknKzxFlNeONgcbhVfvlQSkG3UbuM0GLFVGXG7c=
---
![Логотип](../../../en/adapterref/iobroker.matter/admin/matter.svg)

![Количество установок](https://iobroker.live/badges/matter-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.matter.svg)
![Тестирование и выпуск](https://github.com/ioBroker/ioBroker.matter/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/matter/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.matter.svg)

# IoBroker Matter Adapter

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Введение

> \[!Важно] > Адаптер НЕЛЬЗЯ установить через GitHub: адаптер необходимо установить через репозиторий ioBroker (стабильную или последнюю версию).
>
> Подробное описание конфигурации и использования адаптера ioBroker Matter приведено в [немецкая Википедия](https://github.com/ioBroker/ioBroker.matter/wiki) и 🇬🇧 \[английская Википедия]]\(<https://github.com/ioBroker/ioBroker.matter/wiki/Home-%E2%80%90-EN>).
>
> Перед использованием адаптера ознакомьтесь с [Важные примечания](https://github.com/ioBroker/ioBroker.matter/wiki/Einleitung-und-wichtige-Hinweise#wichtige-hinweise-bitte-dringend-beachten).

## Описание

С помощью адаптера ioBroker Matter можно сопоставить следующие сценарии использования:

- Устройства на основе материи могут быть напрямую подключены к ioBroker и, таким образом, считывать данные/управляться ими.
- Предоставление нескольких устройств ioBroker в качестве моста Matter: Мосты Matter могут содержать несколько устройств и являются самым простым способом интеграции устройств ioBroker в экосистему, совместимую с Matter.
- ioBroker предоставляет отдельные виртуальные устройства Matter, основанные на устройствах ioBroker / состояниях ioBroker, которые можно обучить совместимой с Matter экосистеме (в настоящее время возможны только мосты для Amazon Alexa).

## Обновления по воздуху (OTA)

Адаптер Matter поддерживает обновление прошивки для устройств, подключенных через контроллер, что позволяет обновлять устройства Matter напрямую через ioBroker.

### Основные правила использования

Когда доступно обновление, рядом с устройством на панели управления появляется **значок обновления**. Проверка обновлений выполняется один раз в день, первоначально примерно через 10-15 минут после включения адаптера.

**Для обновления устройства:**

1. Откройте **панель контроллера** для адаптера Matter.
2. Нажмите кнопку **обновить** на устройстве со значком обновления.
3. Просмотрите информацию об обновлении (если она отображается) и нажмите **Обновить сейчас**.

**Этапы обновления:**

- **Запрос** → **Загрузка** (показывает %) → **Применение**

Вы можете отменить процесс во время запроса/загрузки. После начала применения обновления отменить его будет невозможно. После завершения устройство автоматически перезагрузится (это может занять несколько минут).

> **Совет**: Во время загрузки обновления могут зависать - это нормально, особенно для устройств Thread. Наберитесь терпения.

### Официальные обновления

Адаптер автоматически проверяет наличие сертифицированной прошивки в базе данных [Распределенный реестр соответствия (DCL)](https://webui.dcl.csa-iot.org/) - официальной базе данных сертификации Matter. Настройка не требуется.

### Пользовательские обновления OTA (расширенные)

Для тестирования предварительных версий или пользовательских прошивок:

> **Предупреждение**: Пользовательские обновления обходят сертификацию. Используйте только прошивку из надежных источников.

**Настраивать:**

1. Перейдите во вкладку **Общие** → раздел **Пользовательские обновления OTA**.
2. Включите **Allow test devices and custom/unofficial OTA updates**
3. При желании можно указать пользовательский путь (по умолчанию: `matter.<instance>.custom-ota` рядом с каталогом данных экземпляра).
4. Если путь еще не существует, он будет создан при следующем перезапуске адаптера.

**Добавление файлов:**

- Поместите файлы `.ota` в каталог пользовательских обновлений.
- Нажмите **Импортировать обновления сейчас**, чтобы выполнить сканирование на наличие новых файлов (файлы импортируются автоматически при запуске адаптера).
- Адаптер автоматически извлекает идентификаторы поставщиков/продуктов из заголовков файлов и проверяет файлы.
- Пока настройка отключена, файлы из каталога не импортируются, и об этом сообщается в журнале.

### Сопряжение тестовых устройств

При сопряжении устройства из админки адаптера контроллер проверяет его аттестацию: сертификат PAA, подписанта Certification Declaration (CD) и, при наличии сетевого доступа, списки отзыва. Сертификаты берутся из встроенной копии и обновляются из производственного и тестового DCL при каждом запуске контроллера и раз в сутки.

Устройство с тестовым или отладочным сертификатом тестовой PKI Matter (например, многие отладочные платы и самодельные прошивки, собранные по примерам CHIP SDK) сопрягается только при включённой настройке **Allow test devices and custom/unofficial OTA updates**. В этом случае также загружаются отладочные сертификаты из CHIP SDK на GitHub. Без этой настройки сопряжение завершается с ошибкой, в сообщении которой она упоминается по имени. Устройство, сертификаты которого вообще неизвестны, например прошивка с собственным PAA или собственным подписантом CD, отклоняется и при включённой настройке.

Эти проверки применяются при сопряжении через админку адаптера. Когда устройство сопрягается через приложение ioBroker, приложение выполняет часть сопряжения, относящуюся к аттестации, и адаптер эти проверки не применяет. Уже сопряжённые устройства повторно не проверяются.

## Список дел

- Текст частично на английском языке
- Синхронизация значений min/max из Matter с объектами ioBroker
- Очистка объектов при удалении устройств/состояний.
- Типы устройств ioBroker
  - (6) пылесос
  - (7) пожарная сигнализация
  - (5) mediaPlayer
  - Предупреждение - как?
  - ворота - или жалюзи, потому что у Matter нет других типов устройств?
  - windowTilt - как уже обсуждалось, представляет собой устройство, состоящее из двух контактных датчиков... один для открытия/закрытия и один для наклона.
  - levelSlider - в идеале для использования в качестве розетки с диммированием, не предназначенной для освещения?
- Типы устройств Matter
  - (5+) Посудомоечная машина -> ???
  - (4+) Базовый видеоплеер -> mediaPlayer
  - (4+) Стиральная машина -> ???
  - (4) Холодильник -> ???
  - (4) Шкаф с регулируемой температурой -> ???
  - (2+) Детектор замерзания воды -> предупреждение?
  - (2+) Датчик дождя -> предупреждение?
  - (2) Водяной клапан -> ???
  - (2) Сушильная машина -> ???
  - (2) Духовка -> ???
  - (2) Варочная панель -> ???
  - (2) Поверхность для приготовления пищи -> ???
  - (2) Вытяжной колпак -> ???
  - (2) Микроволновая печь -> ???
  - (2) Оборудование для электроснабжения транспортных средств -> ???
  - (2) Водонагреватель -> ???
  - (1+) Солнечная энергия -> ???
  - (1+) Хранение батареи -> ???
  - (1+) Тепловой насос -> ???

## Примечания по сопоставлению устройств

Метки состояний `SPEED`, `SWING` и `AIRFLOW_DIRECTION` вентиляторов, очистителей воздуха и кондиционеров, а также состояния `MODE` кондиционеров и термостатов сравниваются без учёта регистра, поэтому `{"1": "low"}` - это скорость `LOW`. Записываемое значение по-прежнему является ключом состояния.

### Жалюзи (ioBroker `blind` / `blindButtons` → Matter Window Covering)

- Подъём и наклон учитывают положение, если у устройства есть состояние уровня (`SET` / `TILT_SET`). Текущее положение берётся из `ACTUAL` / `TILT_ACTUAL`, а иначе из состояния уровня. Без `ACTUAL` состояние уровня и есть положение, поэтому без состояния движения (см. ниже) движение считается завершённым сразу после отправки команды.
- Движется ли жалюзи, определяется по его состоянию `DIRECTION_ENUM` (`value.direction`), а если его нет, то по состоянию `WORKING` (`indicator.working`) для подъёма или для наклона жалюзи без подъёма. `DIRECTION_ENUM` читается по его меткам `None`, `Up/Open` и `Down/Close`, или `STOP` / `STOPPED`, `UP` / `OPEN` / `OPENING` и `DOWN` / `CLOSE` / `CLOSING`, без учёта регистра, а без `common.states` - по числам 0, 1 и 2.
- Без такого состояния движение завершается, когда `ACTUAL` оказывается в пределах 1 % от цели, или когда `ACTUAL` не меняется в течение 30 секунд (например, на концевом упоре). Затем цель устанавливается равной достигнутому положению.
- Движение, которое жалюзи совершает самостоятельно, например по настенному выключателю, только меняет положение. С `DIRECTION_ENUM` или `WORKING` оно передаётся как движение, с `WORKING` - по мере изменения положения, и цель следует за положением.
- Подъём или наклон, имеющие только кнопки открытия и закрытия, не дают положения. Без `DIRECTION_ENUM` или `WORKING` адаптер не может определить, когда движение заканчивается, поэтому после отправки команды оно передаётся как отсутствие движения. Когда контроллер задаёт обратное направление мотора, `OPEN` и `CLOSE` подъёма меняются местами.
- Остановка нажимает `STOP` для подъёма и `TILT_STOP` для наклона. Подъём или наклон без своей кнопки остановки, но с `ACTUAL` / `TILT_ACTUAL`, получает текущее положение, записываемое в `SET` / `TILT_SET`.

### Режимы термостата (термостаты и кондиционеры, экспонируемые в Matter)

- `Heat` и `Cool` предлагаются, когда у устройства есть уставка для нагрева / охлаждения, `Auto` - когда есть обе, а `MODE` перечисляет `AUTO`. Устройство без уставок предлагает `Heat` (термостат) или `Cool` (кондиционер).
- `Off` предлагается, когда у устройства есть состояние `POWER` или `MODE` перечисляет `OFF`; `FanOnly` и `Dry` - когда `MODE` перечисляет `FAN_ONLY` / `DRY`.
- Контроллер, который задаёт режим, не предлагаемый устройством, получает ошибку, и ничего не записывается.
- Пока `POWER` выключен, режим - `Off`. Когда `POWER` включается, устройство показывает режим своего состояния `MODE` или, если его нет либо для `MODE`, у которого нет режима Matter, - `Heat` для термостата и `Cool` для кондиционера (другой, если устройство не может этого сделать). `MODE` со значением `OFF` отображается как `Off`.

### Кондиционер (ioBroker `airCondition` ⇄ Кондиционер для помещений Matter)

Некоторые возможности кондиционера в ioBroker не имеют прямого аналога в Matter. При предоставлении доступа к устройству ioBroker через Matter эти возможности сопоставляются следующим образом:

- `MODE` `ECO` → В Matter нет системного режима Eco, он отображается как `Auto`, когда кондиционер предлагает `Auto`.
- `SPEED` → см. ступени скорости вентилятора ниже.
- `SWING` `AUTO` → В Matter нет автоматического качания, он отображается как качание влево/вправо или вверх/вниз, когда состояние качания содержит `VERTICAL`, но не `HORIZONTAL`. Matter предлагает только те направления качания, которые перечислены в состоянии качания; состояние качания, содержащее только `AUTO`, либо логическое состояние качания, предлагается как качание влево/вправо. Числовое состояние качания без `common.states` читается как такое логическое значение (0 - выключено, любое другое число - включено) и записывается как 0 / 1.
- `BOOST` → Кондиционер Matter Room Air Conditioner не имеет блока управления режимом Boost, он представлен как дополнительная точка включения/выключения.
- Вентилятор кондиционера следует за питанием и режимом кондиционера, поэтому контроллер Matter не может выключить его самостоятельно. На такой запрос возвращается ошибка. Пока кондиционер выключен, вентилятор сообщает текущую скорость 0 %.

### Ступени скорости вентилятора (вентиляторы, воздухоочистители и кондиционеры, передаваемые в Matter)

Matter предлагает не более режимов вентилятора `Low`, `Medium` и `High`, а также `Off` и `Auto`. Ступени, которые перечислены в состоянии `SPEED` (`QUIET` < `LOW` < `MEDIUM` < `HIGH` < `TURBO`), используются в этом порядке, поэтому каждый режим вентилятора Matter задаёт ровно одну ступень ioBroker:

- Одна ступень → `High`. Две ступени → `Low` и `High`. Три ступени → `Low`, `Medium` и `High`.
- Четыре или пять ступеней → `QUIET` объединяется со ступенью, стоящей выше, затем `TURBO` со ступенью, стоящей ниже, пока не останется три ступени. Объединённый `QUIET` отображается как `Low`, а объединённый `TURBO` как `High`; их можно задать только в ioBroker.
- `Auto` предлагается только тогда, когда состояние `SPEED` содержит `AUTO`. Вентилятор, у которого состояние `SPEED` содержит `AUTO`, а ступеней нет, работает только в режиме Auto, в том числе при наличии состояния `SPEED_LEVEL`: запрос контроллера на ступень или процент получает ошибку.
- `Off` и `High` предлагаются всегда, как того требует Matter. `Off` работает для отдельно стоящего вентилятора или воздухоочистителя с состоянием питания или уровня скорости; в остальных случаях на него возвращается ошибка.
- При наличии и состояния `SPEED`, и состояния `SPEED_LEVEL` ступень `SPEED` определяет режим вентилятора. Уровень скорости отображается как заданный процент, только пока он находится в диапазоне этой ступени, а при работающем вентиляторе - как текущий процент. Диапазоны: `Low` 1-33 %, `Medium` 34-66 % и `High` 67-100 % при трёх ступенях; при двух ступенях `High` - 34-100 %, при одной ступени - 1-100 %.
- Изменение от контроллера записывает только те состояния, которые ещё не соответствуют ему. Новый режим вентилятора записывает `SPEED`, а `SPEED_LEVEL` - только тогда, когда уровень выходит за пределы новой ступени. Новый процент записывает `SPEED_LEVEL`, а `SPEED` - только при смене ступени. Процент ровно 33, 66 или 100 % нельзя отличить от смены режима вентилятора, поэтому он записывается только тогда, когда уровень выходит за пределы ступени; отображаемый процент затем следует за уровнем.
- Состояние `SPEED` без `common.states` или со значениями, которые не являются известными названиями скорости (например, числами), не даёт ступеней и никогда не записывается. Вентилятор тогда отображается по своему `SPEED_LEVEL`; без уровня выше 0 он показывается как `High`, если у него есть состояние питания, не равное выключено, и как `Off` для отдельно стоящего вентилятора без состояния питания. Такой вентилятор можно переключать только через его состояние питания или уровня скорости.
- Вентилятор без состояния `SPEED_LEVEL` и с менее чем двумя ступенями отказывается от процента от 1 % до 99 %. Вентилятор со ступенями, но без уровня скорости, сообщает процент своей ступени (33, 66 или 100 %) как текущую скорость.

## Разработка

### Обновление зависимостей

При обновлении зависимостей проекта (как в корневом каталоге `package.json`, так и в `src-admin/package.json`) всегда используйте следующую команду:

```bash
npm run npm
```

Эта команда обновляет зависимости как в основном проекте, так и во внешнем административном интерфейсе, обеспечивая надлежащую синхронизацию файлов `package-lock.json`.

### Запуск тестов

Все тесты написаны на TypeScript и выполняются напрямую без компиляции:

```bash
npm test
```

Тесты находятся в каталоге `test/` и используют tsx для прямого выполнения TypeScript.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
* (@GermanBluefox) Improved the performance of the controller tab with many devices

### 1.4.2 (2026-12-22)
* (@Apollon77) Controller: Added the speed level (percent) and airflow direction of the fan of room air conditioners. SPEED now offers only the fan steps the air conditioner supports
* (@GermanBluefox) The selected tab in the instance settings is visible again with the modern light theme of admin
* (@GermanBluefox) Device manager: a camera shows its picture on its card (JPEG snapshots), with buttons to pan, tilt and zoom, its presets and its motion. A speaker shows its volume and mute as a player. This needs a GUI with `@iobroker/dm-gui-components` 10.2 or newer; older ones show these as ordinary controls
* (@Apollon77) Device manager: the camera card loads a new picture every 2 minutes. For a sleeping or battery powered camera it loads one only on a click
* (@Apollon77) Controller: setting the level of a light to 0 turns it off and the level stays 0. Switching it on then sets the maximum level; switching off with the power state keeps the level
* (@Apollon77) Controller: a level above 0 written right after switching a device off turns it on again, also for pumps and speakers
* (@Apollon77) Controller: an HCI id outside 0 to 255 is no longer passed to BLE; a warning names it and the default Bluetooth adapter is used
* (@Apollon77) Controller: Fixed the start with BLE enabled on a host without a Bluetooth adapter. BLE commissioning is then not available
* (@Apollon77) Added custom cluster definitions for the Zimi (0x1522fc00, 0x1522fc01) and Heiman clusters, and updated the Aqara Lighting, Yeelight and Apple thermostat definitions
* (@Apollon77) Controller: Fixed writing raw cluster attribute states and invoking raw command states with structs, lists and octet strings (as hex text). The value a raw state shows for these can be written back unchanged; invalid input is logged and not sent
* (@Apollon77) Controller: Fixed raw 64-bit attribute values from 2^32 on that showed NaN. A value beyond ±(2^53 - 1) switches the state to type mixed and shows the exact value as text
* (@Apollon77) Controller: Fixed raw attribute states that a report during setup could create without name and role, and a raw number state no longer gets the text 'NaN' for a value that is no number
* (@Apollon77) Controller: a camera live view can be larger than 1280x720 when a resolution is picked instead of "Auto". The resolution list also shows the sizes the camera states for its streams
* (@Apollon77) Controller: when a camera refuses a video size, the sizes the camera states are tried before halving further, so a 1440p request on a camera with 1080p and 360p streams gets 1080p instead of 360p
* (@Apollon77) Controller: a picked camera resolution no longer reuses a smaller running stream of the camera
* (@Apollon77) Controller: when every camera encoder is in use by streams that cannot be freed, a live view start asks the camera once, then uses an existing stream or fails, instead of sending up to 32 requests that can narrow another controller's stream
* (@Apollon77) Controller: the connection candidates of a camera live view are sent in fewer messages and in order, and large batches are split to fit one Matter message
* (@Apollon77) Controller: the log tells when the browser's decoding limits lower the camera video size or frame rate

### 1.4.1 (2026-12-13)
* (@Apollon77) **IMPORTANT:** Node.js 22.19.0 or newer is required
* (@Apollon77) Updated to matter.js 0.18.2 to introduce Matter 1.6.1 compatibility and fix several issues
* (@Apollon77/@GermanBluefox) Added support for many new device types for Bridges and also in Controller like Air Conditioner, Fan, Camera and many more
* (@GermanBluefox) Admin shows which states the bridges and devices use (message `getStateUsages`)
* (@Apollon77) Added custom cluster definitions (controller)
* (@Apollon77) Fixed raw states of decimal Matter attributes, for example the CO2 concentration, being stored as text (controller)
* (@GermanBluefox) Added live view, talkback (needs HTTPS or localhost) and snapshots of Matter cameras in the admin (controller)
* (@GermanBluefox) Added states for Matter cameras (controller): settings, pan/tilt/zoom, motion per zone, the audio doorbell button and snapshots stored as files
* (@GermanBluefox) **Behavior change:** The camera, doorbell button and light of a video doorbell, the camera and light of a floodlight camera, and the call button of an intercom are now devices of their own
* (@Apollon77) **IMPORTANT:** Pairing now checks the device attestation against the DCL (with a bundled copy for use without network) and refuses a device that fails. Devices with a test certificate need the setting "Allow test devices and custom/unofficial OTA updates" (renamed). The controller contacts the production and test DCL at start and once a day. Already paired devices are not affected
* (@Apollon77) **IMPORTANT:** The files matter.js downloads move to `matter.<instance>.cache` and hand-imported OTA images to `matter.<instance>.custom-ota` on the first start. A folder that cannot be moved is logged and has to be moved by hand
* (@Apollon77) **IMPORTANT:** Fixed the type detection retry without the configured type, which never worked. A device whose states describe another type is now logged as a type mismatch, so check the log after updating
* (@Apollon77) Controller: the valve position of Eve Thermo is available as `VALVE` state (%) of the thermostat
* (@hammerhead2k2) Controller: the air pressure of Eve Weather is available as `PRESSURE` state (hPa). It is polled, by default once a day; set a poll interval in the device settings for more frequent values
* (@GermanBluefox) Fixed bridges losing all devices above 5 when iobroker.pro is not reachable at start, for example after a power outage. The last verified subscription is checked offline, and without one the license is checked again in the background
* (@tarikweiss/@Apollon77) Fixed a long press of a Matter button also setting `PRESS`, and `PRESS_LONG` being set several times per long press (controller). **Behavior change:** on a button with long-press detection, `PRESS` is set when the button is released, or when its multi-press is complete
* (@Apollon77) Fixed a bridge that is not paired yet restarting on port 5540, the port of the default bridge, when its devices change
* (@Apollon77) Fans, air purifiers and air conditioners exposed to Matter: the fan modes follow the speed steps the `SPEED` state lists. **Behavior change:** a fan with only `MEDIUM` and `HIGH` shows `MEDIUM` as `Low`. See "Fan speed steps" in the Device Mapping Notes
* (@Apollon77) Fans, air purifiers and air conditioners exposed to Matter: only the fan modes and swing directions the device states list are offered; others are refused with an error
* (@Apollon77) Fixed the fan percent set by a controller not reaching air conditioners, and a fan that is on reporting `Off` when its speed is unknown
* (@Apollon77) A controller that still shows old fan modes, swing options or thermostat modes after the update may need the device to be removed and added again
* (@Apollon77) Blinds exposed to Matter now report their real movement (from `DIRECTION_ENUM` or `WORKING`, else from `ACTUAL`) instead of reaching the target at once. See "Blinds" in the Device Mapping Notes
* (@Apollon77) Fixed the tilt Stop of a blind without a tilt stop button, and a blind with only a tilt set state not being exposed to Matter
* (@Apollon77) Thermostats and air conditioners exposed to Matter: modes the device cannot run are refused, and setpoints are cropped to their limits. Fixed `MODE` `OFF`, `ECO` and the mode after `POWER` turns on. See "Thermostat modes" in the Device Mapping Notes
* (@Apollon77) The `SPEED`, `SWING`, `AIRFLOW_DIRECTION` and `MODE` labels of fans, air purifiers, air conditioners and thermostats are read in any case. Fixed number `SWING` and `SPEED` states without `common.states`
* (@Apollon77) A percent state with the value `null` is handled as unknown. **Behavior change:** in controller mode, a device state written as `null` no longer sends a command (before, `null` acted like `false`, e.g. it switched `ON` off)
* (@Apollon77) Fixed sensors exposed to Matter reporting a state without value as 0 °C, 0 % or 0 lux; it is reported as unknown. The humidity of thermostats and air conditioners is limited to 100 %
* (@Apollon77) Fixed the battery level of bridged devices: a value above the state maximum no longer prevents the device from being exposed, and a missing value is reported as unknown
* (@Apollon77) Energy, power, current, voltage and frequency are reported in whole milli units; a missing or negative energy value is reported as unknown
* (@Apollon77) Fixed the software version reported to controllers getting smaller on minor and major updates. It is now encoded as major, minor and patch in groups of three digits (1.3.1 becomes 1003001)
* (@Apollon77) Fixed devices or bridges with long non-ASCII names not starting: names and labels are cut to the Matter limit in UTF-8 bytes
* (@Apollon77) Matter levels are converted the same way for lights, speakers and pumps. Fixed Matter level 1 becoming 0 % (which turned dimmers off) and pump levels reported at the wrong scale
* (@Apollon77) Ensure power (or mute) and level of lights, speakers and pumps work together in both directions: level 0 turns the device off, switching on restores the last level, and a speaker volume of 0 mutes
* (@Apollon77) Fixed bridged lights staying on when a level command with on/off dims them to the minimum level
* (@Apollon77) Translated missing texts of the admin UI and the Device Manager (detail, connection status and software update dialogs) into all languages; Battery Saver Mode intervals use the time units of each language
* (@Apollon77) **Behavior change:** Speakers exposed to Matter follow the Matter specification for mute: a volume command "with On/Off" unmutes the speaker, and a volume command without it is ignored while the speaker is muted
* (@Apollon77) Fixed a colour light keeping its colour when a Matter command or scene switches it to the white that matches that colour
* (@Apollon77) **Behavior change:** Pumps exposed to Matter follow the Matter specification for level commands: a level command "with On/Off" starts or stops the pump, and a level command without it is ignored while the pump is stopped
* (@Apollon77) Fixed a failed ioBroker write for a Matter light, on/off, speaker or pump command being reported as an unhandled error or failing the command; it is now logged as a warning
* (@Apollon77) Fixed a Matter command that sets hue and saturation hanging on a light without a saturation state when the light was in another colour mode
* (@Apollon77) Fixed scenes on colour lights not restoring the xy colour and colour temperature; they now change over the scene's transition time
* (@Apollon77) Updated the Thread and WiFi network graphs from matterjs-server: the graphs no longer keep rotating, dense Thread meshes spread apart, Thread roles use the Thread 1.4 names, and an external Thread device confirmed by Border Router diagnostics stays visible
* (@Apollon77) Fixed pairing a device failing with "Thread operational dataset must not be empty" after the Thread dataset was cleared in the settings
* (@Apollon77) Fixed a controller node failing completely when one of its endpoints reports no Descriptor data
* (@Apollon77) Controller: a light that declares a colour or dimmable device type but lacks the cluster for it is mapped by the clusters it has, and a device whose mapping cannot be set up is exposed with its raw clusters instead of stopping the whole node
* (@Apollon77) Fixed the controller and bridges not starting after a power failure or hard kill because of a storage lock left by the previous run; such a lock is removed at start and logged as a warning
* (@Apollon77) Controller: the connection states of all nodes and their bridged devices are set to disconnected right at the start of a stop, so they no longer stay connected when the stop does not finish
* (@Apollon77) Controller: a bridged device that aggregates further bridged devices (e.g. a gateway behind a bridge) now gets its own device with its reachable state, and its name is part of the names of its devices. **Behavior change:** the objects of such a device move from `Aggregator-<n>` to `BridgedNode-<n>`; delete the old ones by hand
* (@GermanBluefox/@Apollon77) A QR code that offers only BLE no longer stops the pairing on a host without BLE: the device is searched on the IP network, as Matter requires, and only when it is not found there the error explains the BLE reason
* (@Apollon77) Fixed the raw command states of controller devices for commands such as `stepWithOnOff` being created as buttons without their fields
* (@Apollon77) Fixed the swing of Matter fans and air conditioners in controller mode for devices that do not rock in the requested direction, e.g. only round
* (@Apollon77) Fixed the device details of a controller device labelling the battery level as "Battery Voltage"; voltage and level are now shown separately
* (@Apollon77) Fixed untranslated texts in the Device Manager and the network graph
* (@GermanBluefox/@Apollon77) Fixed the controller command that hands the PASE commissioner data to the mobile app crashing the adapter
* (@Apollon77) Fixed xy colour commands from a controller setting a wrong colour and the wrong transition time on bridged lights
* (@Apollon77) RGB lights with a dimmer report the dimmer as Matter level. Fixed a hue light with dimmer 0 at start turning on at 1 %
* (@Apollon77) Fixed hue and xy colour commands from controllers being written in Matter units, and wrong colours reported for RGBW lights with white
* (@Apollon77) Fixed colour temperature commands from controllers for CIE (xy) lights
* (@Apollon77) Fixed a single-state RGB or RGBW device disappearing when its colour is not a hex value, and adding such a device naming its state wrongly
* (@Apollon77) Fixed a light staying in identify mode after an identify effect; each effect has its own blink pattern
* (@Apollon77) Door locks exposed to Matter apply the Matter door lock authorization, such as "no remote lock/unlock". Ensure "unbolt", "unlock" for locks with an open state, and auto-relock work
* (@Apollon77) Robot vacuum cleaners: Matter robotic vacuum cleaners are mapped to the ioBroker vacuumCleaner type in controller mode, and ioBroker vacuum cleaners can be exposed to Matter (without cleaning phase and progress)
* (@Apollon77) Robot vacuum cleaners exposed to Matter declare the DirectModeChange feature, as they accept mode changes while cleaning
* (@Apollon77) Robot vacuum cleaners exposed to Matter report the end of a cleaning run with the OperationCompletion event
* (@Apollon77) Updated the type detector to v6 and added its new device types (air purifier, air quality, CO alarm, contact, electricity, fan, flow, pressure, pump) in bridge/device mode and controller mode
* (@Apollon77) Added the new states type detector v6 exposes on existing device types, such as signal strength, separate heating and cooling setpoints, valve position and filter condition
* (@Apollon77) Added the Room Air Conditioner device type in controller and bridge/device mode
* (@Apollon77) A thermostat or air conditioner detected only by a heating or cooling setpoint declares the matching Matter feature. Already commissioned devices may need to be added again
* (@Apollon77) Fixed bridged thermostats without a declared range reporting 7 to 30 °C limits
* (@Apollon77) Fixed Thermostat cooling setpoint changes from Matter being applied as heating setpoint
* (@Apollon77) Fixed Matter hundredths values not being integer-encoded, and the Boost on/off of thermostats and air conditioners
* (@Apollon77) Air quality readings are converted between the device unit and the state unit (e.g. mg/m³, ppb)
* (@Apollon77) Pressure and flow readings are converted from the state unit (Pa, kPa, bar, mmHg, inHg, psi, l/min)
* (@Apollon77) Fixed a bridged pump advertising the Lighting feature, so its setpoint can reach 0
* (@tarikweiss/@Apollon77) Fixed the power measurement accuracy list of devices that report current, voltage or frequency but no power
* (@Apollon77) Fixed the electrical frequency of bridged devices being reported ten times too low after its first change
* (@Apollon77) Fixed a bridged device whose initialization failed staying in the bridge
* (@Apollon77) Fixed adding a newly supported device type from a single state
* (@Apollon77) Fixed a written value being cached in the unit of the object (e.g. a current in A read back 1000 times too high)
* (@Apollon77) Fixed a rejected state write leaving the value cached, and the Device Manager showing a wrong unit
* (@Apollon77) Fixed a boolean written to a numeric state not becoming 1 or 0
* (@Apollon77) Fixed an error being logged for Matter attributes without a value
* (@Apollon77) Fixed the Device Manager showing enum and text states as number fields
* (@Apollon77) Fixed several memory leaks on device teardown
* (@Apollon77) Controller: fixed the actual-value states of lights, plugs, dimmers, locks and speakers not updating after the first read
* (@Apollon77) Controller: fixed the speaker mute state not updating and being written inverted
* (@Apollon77) Controller: fixed settings such as the start-up on/off state being written to the device at every setup. **Behavior change:** a write made while the adapter is stopped is no longer sent at the next start
* (@Apollon77) Controller: fixed smoke alarms without their own power source failing to map
* (@Apollon77) Controller: smoke and CO alarms combine their own battery warning with the charge level of the node's power source
* (@Apollon77) Controller: sensors on child endpoints, such as the air quality of an air purifier, are mapped as their own devices
* (@Apollon77) Controller: the raw cluster data of a child endpoint is created only once; the stale copy is removed on the next start
* (@Apollon77) Controller: a Matter fan without an on/off cluster gets a power state from its fan mode
* (@Apollon77) Controller: raw event states are created for all events the clusters support, and carry the absolute event time when matter.js can resolve it
* (@Apollon77) Controller: raw cluster states are filled from the last reported values, also while the node is offline
* (@Apollon77) Controller: a node is shown offline only when the device is known to be unreachable, not while it reconnects
* (@Apollon77) Controller: a node whose device leaves the fabric on its own (e.g. after a factory reset) is removed with its objects
* (@Apollon77) Controller: fixed a node keeping its old mapping until restart when an endpoint changes its device type
* (@Apollon77) Controller: the node structure is rebuilt once after a series of changes, at most 10 seconds after the first
* (@Apollon77) Controller: changing the subscription interval no longer reconnects the node
* (@Apollon77) Fixed leftover observers when a node is removed
* (@Apollon77) Fixed imported custom OTA files not being offered until restart when the controller was enabled at runtime
* (@Apollon77) Pairing errors name the reason: wrong pairing code, device not found, or already paired
* (@Apollon77) Pairing with an outdated address from the Visu app falls back to discovery
* (@Apollon77) A second discovery request joins the running discovery
* (@Apollon77) A node whose device does not answer can be removed
* (@Apollon77) A software update is no longer started on a node that is offline or already updating
* (@Apollon77) Ensure admin changes made during the adapter start are applied
* (@Apollon77) Added Battery Saver Mode (Matter LIT ICD) management for controller nodes
* (@Apollon77) Long Idle Time devices no longer delay the processing of other nodes
* (@Apollon77) Added automatic time synchronization for controller nodes that support it (can be disabled in the settings)
* (@Apollon77) Added Enhanced Thread diagnostics (from border routers when credentials are known or a REST API is available)
* (@Apollon77) Added options to store multiple Thread and WiFi credentials for commissioning and visualization
* (@Apollon77) Thread topology data is refreshed periodically, and visualization data is only built and sent while an admin UI is open
* (@Apollon77) Optimizations and improvements for the Thread and WiFi visualizations
* (@Apollon77) Added a request timeout to the license verification
* (@Apollon77) Updated matter.js to 0.18.1
* (@Apollon77) Added tests for the bridge and controller mappings (replaying an exported object tree, commissioning a real Matter bridge) that run in CI
* (@GermanBluefox) Updated GUI to React 19

### 1.3.1 (2026-07-23)
* (@Apollon77) Fix Attribute Polling
* (@Apollon77) Fix Commissioning of new nodes

### 1.3.0 (2026-07-19)
* (@Apollon77) Update to Matter 1.6.0 (matter.js 0.17.7-alpha)
* (@Apollon77) Optimized Matter data processing by caching repeated cluster/attribute lookups in hot paths
* (@Apollon77) Only register additional custom attributes when the node supports them
* (@Apollon77) Prevent errors when controlling paired devices that do not expose On/Off commands

### 1.2.1 (2026-06-29)
* (@Apollon77) Fix Thermostat and WindowCovering state update errors
* (@Apollon77) Update to the latest matter.js 0.17.4-alpha including MDNS/CPU usage fixes

### 1.2.0 (2026-06-27)
* (@Apollon77) Enhanced Thread/WiFi network visualization: OTBR mDNS discovery, device-type and Thread role icons, border-router details and markers, LQI link colors, hide/search options and localized labels
* (@Apollon77) Ignores invalid min/max/step settings in linked objects
* (@Apollon77) Improve state detection to respect the selected state id
* (@Apollon77) Update to matter.js 0.17.4-alpha including many optimizations and fixes

### 1.1.1 (2026-06-22)
* (@Apollon77) Fixes Update availability flag in UI

### 1.1.0 (2026-06-22)
* (@GermanBluefox) Update to Device management v3 and more dependencies
* (@Apollon77) Update to Matter 1.5.1 (matter.js 0.17.3) including many optimizations and fixes
* (@Apollon77) Parallelizing the  startup of controller and devices and optimize subscription resumptions
* (@Apollon77) Fixes detection of 0_userdata.0 objects again
* (@Apollon77) Fixes handling of special attributes (e.g. startupOnOff) when null and add relevant States lists
* (@Apollon77) Fixes handling if custom attribute states
* (@Apollon77) Fixes calculation of illuminance when measurements are <=0 (aka fully dark)
* (@Apollon77) Fixes initialization of HCI IDs when using BLE

### 1.0.0 (2026-02-25)
* IMPORTANT: The first start of the controller with this version takes a bit longer to connect all devices because internal data are migrated
* (@Apollon77) Updated to Matter 1.4.2 (matter.js to 0.16) including many optimizations and fixes
* (@Apollon77) Also convert values for unit "mired" for Color temperatures
  * (@Apollon77) Increases default color temperature range to 1.000-20.000 K
* (@Apollon77) Added support for OTA updates (checked roughly 15 mins after adapter start and then daily)
* (@Apollon77) Added Thread and Wifi topology overview with data from the devices. See Readme for details.
* (@Apollon77) Detect duplicate commands/writes and prevent them from being sent out again if the first command is still in progress
* (@GermanBluefox) Highlight the devices in GUI when hovering over the device in the device list
* (@tarikweiss) Added support for volume, volumeGroup ioBroker devices to matter
* (@Tyraenor/Apollon77) Add Off mode for Thermostats for Matter devices

### 0.5.6 (2025-10-21)
* (@Apollon77) Type detector update, should detect single states in non-device structures better

### 0.5.5 (2025-10-16)
* (@Apollon77) Optimizes Battery drain information
* (@Apollon77) Correctly shows "in progress changes" in UI when adjusting devices to ovoid overlapping actions
* (@Apollon77) Fix HSV to RGB calculation for some cases
* (@Apollon77) Updated matter.js to 0.15.6
* (@Apollon77) Optimizes the shutdown process to ensure everything is properly closed

### 0.5.4 (2025-10-07)
* (@Apollon77) Updated matter.js to 0.15.5

### 0.5.3 (2025-09-20)
* (@Apollon77) Updated matter.js to 0.15.4

### 0.5.2 (2025-08-03)
* (@Apollon77) Updated matter.js to 0.15.3 with many performance- and other improvements
* (@GermanBluefox) Corrected the checking of the licenses if they were stacked
* (Apollon77) Use attributes from cache instead of requesting them from the device
* (Apollon77) Ignoring invalid min/max for color temperature from objects
* (Apollon77) Prevents update loops for Thermostat on/off state changes
* (Apollon77) Fixes invalid color state updates when multiple attributes are adjusted together
* (Apollon77) Rounds RSSI values to prevent digits

### 0.5.1 (2025-06-06)
* (@Apollon77) Updated matter.js to 0.14 with many performance- and other improvements

### 0.5.0 (2025-05-03)
* IMPORTANT: Increase Node.js requirement to at least 20.x because else BLE currently does not work
* (@Apollon77) Added info log message when the device decided for a different subscription interval

### 0.4.16 (2025-05-01)
* (@GermanBluefox) Added expert mode to GUI
* (@GermanBluefox) GUI optimizations
* (@Apollon77) Upgrade Matter support to 1.4
* (@Apollon77) Upgrade type detector and usage for better automatic detection results
* (@Apollon77) Included Battery state in attribute polling and changed default interval to 24h if the device is battery powered
* (@Apollon77) Shows subscription maximum interval of the node in the connection-infos
* (@Apollon77) Allows to overwrite the default subscription maximum interval send to the device in Node settings
* (@Apollon77) Considers also the BatteryAlarm state of Smoke-CO sensors when determine LOWBAT state
* (@Apollon77) Updates the connection state of Controller devices as soon as alive triggers or data updates come in
* (@Apollon77) For Lock devices the SET state is synced with ACTUAL

### 0.4.15 (2025-02-25)
* (@GermanBluefox) Added Button display and control in the UI
* (@Apollon77) Updates matter.js to optimize and add persisted subscriptions
* (@Apollon77) Fixed states-list initializations for controller states
* (@Apollon77) Fixed initialization issue when the initial device connection for controller was not finished
* (@Apollon77) Adjusted connection display when reconnecting to a node to red in UI

### 0.4.14 (2025-02-08)
* (@Apollon77) Improved stability and connection reliability (matter.js updated)
* (@Apollon77) Sort enum entries to improve detection quality when adding new devices

### 0.4.13 (2025-02-01)
* (@Apollon77) Added support for Door state feature for Devices and Controllers
* (@Apollon77) Fixed Thermostat creation with Boost state

### 0.4.12 (2025-02-01)
* (@GermanBluefox) Added the "copy to clipboard" button in the debug dialog
* (@Apollon77) Updated matter.js with performance and Memory usage optimizations (and Tasmota pairing workaround)
* (@Apollon77) Reworked Type detection in Backend and for Channel/Device detection type in UI, now multiple device types are offered with the most complex one pre-selected
* (@Apollon77) Handle Matter ColorTemperature Lights as a Color capable light to also allow CT-Lights with Hue support
* (@Apollon77) Added BOOST endpoint as switch when exposing Thermostats with Boost state
* (@Apollon77) Optimized some dimmer/level management for light devices without a dimmer state

### 0.4.11 (2025-01-28)
* (@Apollon77) Fixed caching issues in device type detection in backend
* (@Apollon77) Added Debug info icon for Devices and Bridges

### 0.4.10 (2025-01-27)
* (@Apollon77) Fixed Thermostat limit initialization and Mode error
* (@Apollon77) Fixed Matter Event handling when mapped to an ioBroker state (e.g.GenericSwitch)
* (@Apollon77) Fixed Device type detection by really preferring the preferred type

### 0.4.9 (2025-01-26)
* (@Apollon77) Enhanced error and invalid devices display for UI
* (@Apollon77) Fixed Button Press Controller support
* (@Apollon77) Added support to also select folders when adding devices
* (@Apollon77) Fixed Illuminance State type min/max

### 0.4.8 (2025-01-26)
* (@Apollon77) Acknowledges Power states also on SET states
* (@Apollon77) Fixed Color Temperature handling for devices
* (@Apollon77) Fixed Thermostat setpoint logic

### 0.4.7 (2025-01-25)
* (@Apollon77) Added debouncing when controllers change temperature value to make sure not to overload the device
* (@Apollon77) Added support for a step and use 0.5 for Setpoint temperatures
* (@Apollon77) Added support for fur Hue lights without saturation state

### 0.4.6 (2025-01-25)
* (@GermanBluefox) Optimized UI
* (@GermanBluefox) Added user feedback when device or bridged device is identified
* (@Apollon77) Fixes Thermostat logic for devices
* (@Apollon77) Ensures information is pushed to the UI when devices are in an error state

### 0.4.5 (2025-01-25)
* (@Apollon77) Fixed Thermostat initialization logic and added more logging
* (@Apollon77) Fixed WindowCovering level to match ioBroker definition
* (@Apollon77) Updated matter.js for further optimizations

### 0.4.4 (2025-01-24)
* (@Apollon77) Added OPEN state for all Door Locks to open door again
* (@Apollon77) Fixed Thermostat initialization when no AUTO mode is supported
* (@Apollon77) Enhanced Enum state display in UI

### 0.4.3 (2025-01-24)
* (@GermanBluefox) Optimized UI
* (@Apollon77) Allows turning light on/off via the dimming level as Zigbee adapter does
* (@Apollon77) Detects Switch changes via event which should be more reliable
* (@Apollon77) Optimizes some Node information

### 0.4.2 (2025-01-23)
* (@Apollon77) Added SmokeCO2Alarm -> FireAlarm to Controller device types
* (@Apollon77) Detects BLE only QR codes and responds with an error message
* (@Apollon77) For Dimming and Color changes direct the device to execute the changes also when a device is off

### 0.4.1 (2025-01-22)
* (@GermanBluefox) Optimized UI
* (@Apollon77) Improved handling for Power Source cluster on root endpoint
* (@Apollon77) Changed Identify handling - Light will be turned on/off, others just logged

### 0.4.0 (2025-01-20)
* (@Apollon77) "SET" states are no longer updated when Actual states are present and get updated!
* (@Apollon77) Initializes states also with "ack=false" states because better than no initial values
* (@Apollon77) Added Device support for Window Coverings (Blinds, Blindbuttons), Color Lights (Cie, Hie, Rgb, Rgbw, RgbSingle, RgbwSingle) and Thermostats
* (@Apollon77) Made sure to track state values also when disabled and update state to Matter when enabled again
* (@Apollon77) Made sure to also subscribe to write-only states for controller cases
* (@Apollon77) Only exposes the remaining battery percentage attribute when value is present
* (@Apollon77) Corrected error display and pushing to UI in case of initialization errors of bridged devices
* (@Apollon77) Added RSSI value also for Thread devices
* (@Apollon77) Optimized and fixed multiple things

### 0.3.7 (2025-01-15)
* (@GermanBluefox) Showed the device name in paring dialog
* (@GermanBluefox/Apollon77) Adjusts connection type icons
* (@Apollon77) Optimized the discovery dialog handling
* (@Apollon77) Fixed Thermostat for Controller to update temperatures
* (@Apollon77) Gives Energy sensors a dedicated icon
* (@Apollon77) Optimized and fixed multiple things

### 0.3.6 (2025-01-13)
* (@GermanBluefox) Fixed GUI errors
* (@GermanBluefox/@Apollon77) Added possibility to enable/disable the controlled nodes
* (@Apollon77) Added Information on battery and rssi for DM tile
* (@Apollon77) Added controller support for Color Lights, Speaker, Thermostats and Window coverings
* (@Apollon77) Optimized and fixed multiple things

### 0.3.5 (2025-01-09)
* (@GermanBluefox) Fixed GUI errors
* (@GermanBluefox) Added `Controller fabric label` to configuration
* (@GermanBluefox) Added solution for QR-Code scanning on non HTTPS pages
* (@Apollon77) Fixed the Generic Switch Device type for controller
* (@Apollon77) Fixed Controller BLE initialization and activation
* (@Apollon77) Added serialNumber to all devices and bridges for better device re-detection by controllers

### 0.3.4 (2024-12-31)
* (@Apollon77) Updates matter.js to address several issues
* (@GermanBluefox) Optimized UI

### 0.3.3 (2024-12-28)
* (@Apollon77) Allows triggering commands via matter also when the state already matches the value
* (@Apollon77) Sets and updates the fabric label for paired devices (default is "ioBroker matter.X")
* (@Apollon77) Detects state deletion for ioBroker devices and updates a device in UI to show device state
* (@Apollon77) Several optimizations on commissioning
* (@Apollon77) Do not show commissioning QR codes in ioBroker log
* (@Apollon77) Use Fabric label to try to detect if ioBroker is the controller
* (@Apollon77) Fixes displaying error details for devices and bridges
* (@Apollon77) Fixes the device and type detection logic

### 0.3.2 (2024-12-21)
* (@Apollon77) Fixes several discovery issues

### 0.3.1 (2024-12-20)
* (@Apollon77) Fixes bridge/device icon display in UI
* (@Apollon77) Prevents displaying warning dialogs when nothing is wrong
* (@Apollon77) Adjusts some logs

### 0.3.0 (2024-12-20)
* BREAKING: Please re-enter your ioBroker Pro Cloud Password!
* (@Apollon77) Made sure the adapter is stopped before being updated
* (@Apollon77) Optimizes device discovery and allows to stop it again

### 0.2.10 (2024-12-19)
* (@GermanBluefox) Made the Adapter UI also available as standalone tab
* (@GermanBluefox) Added error details when adding the same state twice to a bridge or device
* (@Apollon77) Fixes discovery start in UI

### 0.2.9 (2024-12-18)
* (@Apollon77) When Get and set states are separated then also update set state with new values
* (@Apollon77) Node details dialog in controller now exposes some more Battery information
* (@Apollon77) Also exposes the battery states when features are set wrong on the device
* (@Apollon77) Fixes LightSensor state mapping
* (@Apollon77) Prevents errors when only some energy states exist
* (@Apollon77) Uses the IP provided by Android when commissioning devices if possible
* (@Apollon77) Restructure discovery to run in the background and not block the UI
* (@Apollon77) Exposes States for Enums for Matter nodes
* (@Apollon77) Prevent storage to delete wrong data when a node gets removed

### 0.2.8 (2024-12-17)
* (@GermanBluefox) Fixes progress dialog for DM - used when deleting a node
* (@GermanBluefox) Synchronizes the "do not ask again on delete" time with admin and set to 5 minutes
* (@GermanBluefox) Optimizes bridge's display for different color schemes
* (@GermanBluefox) Allows collapsing the information blocks at the top of the pages
* (@GermanBluefox) Adds an ioBroker Logo when display commissioned controllers
* (@GermanBluefox/@apollon77) Adds additional details and error state also for devices and bridged devices
* (@GermanBluefox/@apollon77) Always display QR code to allow additional pairing for device and bridges from adapter UI
* (@GermanBluefox) Optimizes several messages nd approval dialogs
* (@GermanBluefox) Adds a welcome dialog for new users
* (@GermanBluefox) Adds user guidance for big unpaired bridges
* (@Apollon77) Adds Illuminance and Button/ButtonSensor (Switch) device type
* (@Apollon77) Changes/Optimizes naming structure for paired devices and sub-endpoints
* (@Apollon77) Adds information when Matter device types are not yet supported to look into objects for details
* (@Apollon77) Resets connection status when a controller node is disconnected, also on adapter stop
* (@Apollon77) Cleans up internal data structures when a node gets deleted for controller
* (@Apollon77) Uses the configured device type when finding multiple types in the backend
* (@Apollon77) Adjusts UI device type detection to differentiate between supported and other types
* (@Apollon77) Made sure that controller configuration changes are executed sequentially
* (@Apollon77) Added Transition Time handling for Dimmer and Ct device types in both directions
* (@Apollon77) Added Low-Battery and Battery-percent for all device types in both directions
* (@Apollon77) Added Ethernet Network Commissioning Cluster to prevent issues with Tuya

### 0.2.7 (2024-12-08)
* (@Apollon77) Cleans up objects when a controller node is deleted
* (@Apollon77) Prevents controller configuration changes to be executed in parallel

### 0.2.6 (2024-12-06)
* (@Apollon77) Fixes ColorTemperature light initialization because of matter.js update

### 0.2.5 (2024-12-06)
* (@Apollon77) Sets the "no-compose" flag correctly to normally use composed if needed and adds it to a missing dialog
* (@Apollon77) Allows using null values if needed
* (@Apollon77) Fixes UNREACH handling for devices
* (@Apollon77) Fixes object change handling for controller
* (@Apollon77) Allows Bridges to expose its name as a device name
* (@Apollon77) Allows renaming controller nodes and devices

### 0.2.4 (2024-12-04)
* (@Apollon77) Shows a progress indicator when deleting controller nodes
* (@Apollon77) Cuts names and labels to 32 or 64 characters as needed by Matter
* (@Apollon77) Improves error handling on devices and bridges
* (@Apollon77) Clear storage when removing a bridged device
* (@Apollon77) Processes changed objects with a 5s delay to prevent too many changes at once
* (@Apollon77) Fixes version determination
* (@Apollon77) Initializes Device objects more lazily

### 0.2.3 (2024-11-30)
* (@Apollon77) Made sure to delete all objects and stop device when a device is deleted in UI
* (@Apollon77) When a device/bridge object is deleted and adapter runs we try to detect this and stop the device/bridge
* (@Apollon77) Optimizes close handling of adapter
* (@Apollon77) Uses an adapter version as Software and Hardware versions in the exposed Matter devices
* (@Apollon77) Fixes "auto" flags in backend when it makes no sense in objects
* (@Apollon77) Fixes "auto" flag in UI
* (@Apollon77) Prevents cyclic state updates when a state is updated by the adapter to matter
* (@Apollon77) Log warnings when the optional device states are not mapped
* (@Apollon77) Hides Product-ID and VendorId fields in UI when adding devices into a bridge

### 0.2.2 (2024-11-28)
* (@Apollon77) Uses plain matter.js logs for better readability
* (@Apollon77) Prevents ghost connection entries in the UI
* (@Apollon77) Adds some missing implementations for Controller of Door, Window, FloodAlarm and Motion

### 0.2.1 (2024-11-27)
* (@Apollon77) Adds Color Temperature conversion if unit is "mireds"
* (@Apollon77) Fixes Color Temperature cluster initialization
* (@Apollon77) Fixes Min/Max calculation when unit conversion is used

### 0.2.0 (2024-11-26)
* IMPORTANT: Breaking change!! Please decommission ALL devices and do a full factory reset of the adapter Matter storage before installing this version. Pair the devices new afterward. 
* (@Apollon77) Finalizes Devices, Bridges and Controller functionality with a first set of 11 device types
* (@Apollon77) Upgrades to a new Matter.js version and API (breaks storage structure)
* (@GermanBluefox) Moved a build process of GUI to vite
* (@GermanBluefox) Added possibility to group devices in the GUI

### 0.1.13 (2023-12-01)
* (@GermanBluefox) Working on the controller

### 0.1.10 (2023-11-13)
* (@GermanBluefox) Implemented the factory reset and re-announcing

### 0.1.2 (2023-10-25)
* (@GermanBluefox) Devices were implemented

### 0.0.5 (2023-10-24)
* (@GermanBluefox) Fixed names under linux

### 0.0.4 (2023-10-24)
* (@GermanBluefox) used library `@iobroker/type-detector`

### 0.0.2 (2023-10-23)
* (@GermanBluefox) Initial commit

## License
Apache-2.0

Copyright (c) 2023-2026 Denis Haev <dogafox@gmail.com>, Ingo Fischer <github@fischer-ka.de>
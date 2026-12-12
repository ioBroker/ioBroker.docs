---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.violet/README.md
title: ioBroker.violet
hash: 9Pquh0+V6HqkZEUmZexv6N56RPHBmXBbwWZH0yyqxL8=
---
![Версия NPM](https://img.shields.io/npm/v/iobroker.violet.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.violet.svg)
![Количество установок](https://iobroker.live/badges/violet-installed.svg)
![Тестирование и выпуск](https://github.com/AlPi-BRV/ioBroker.violet/actions/workflows/test-and-release.yml/badge.svg)
![Лицензия](https://img.shields.io/github/license/AlPi-BRV/ioBroker.violet)

<img src="admin/violet.png" alt="Violet" width="96" align="right">

# ioBroker.violet

Адаптер для контроллера бассейна **Violet** от PoolDigital (включая модуль дозирования и релейные расширения).

🇩🇪 **[Немецкая инструкция](https://github.com/AlPi-BRV/ioBroker.violet/blob/main/docs/de/README.md)**

> \[!WARNING]
> **Обновление с версии 0.7.x или более ранней до 0.8.0: все ID точек данных изменились** (с немецкого на английский, например, `wasser.chlor` → `water.chlorine`, `pumpe.schalten` → `pump.switch`). Адаптер автоматически переносит существующие точки данных (значения и настройки истории сохраняются), но **виды VIS, скрипты, Blockly и другие адаптеры, использующие эти точки данных, необходимо изменить** - в большинстве проектов VIS это затрагивает почти все виджеты. Пожалуйста, прочтите [Обновление до 0.8.0](#upgrade-to-080-english-ids) **перед** обновлением и сделайте резервную копию (например, экспортируйте проект VIS).

## Функции

- Адаптер циклически считывает все значения Violet (`http://<IP>/getReadings?ALL`) и сопоставляет их с фиксированной структурой
  (`wasser`, `temperatur`, `pumpe`, `dosierung`, `relais`, `heizung`, `solar`, `rueckspuelung`, `analog`, …)
- **Опросник в настройках**: в виде точек данных создаются только те разделы, которые вы действительно используете
- Собственные имена для датчиков температуры, реле, аналоговых входов и сцен DMX - с отображением текущих значений в настройках или перенос имён из Violet одним нажатием
- **Включение / выключение / АВТО** (главный переключатель "Разрешить переключение", по умолчанию отключён)
- **Настройки отображения бассейна** (вкладка "Дисплей"): оптимальные диапазоны для pH, редокс-потенциала и хлора (значения за пределами выделяются красным), назначение строк температуры и большого дисплея
- **Виртуальные реле**: до 8 точек данных ioBroker (true/false) других устройств, переключаемых в виде реле на дисплее бассейна
- **Температура воды в трубопроводе насоса**: опциональное замороженное значение, пока насос выключен (`temperatures.sensor1_pool`, отмечено символом \* на дисплее)
- **Объём циркулируемой воды за день** в м³, рассчитываемый по времени работы Violet и производительности насоса
- **Сообщения Violet** (предупреждения, тревоги, напоминания) в виде точки данных `messages.active` и как уведомление на дисплее бассейна
- **Дисплей бассейна** в стиле классического дисплея ProCon.IP, предоставляемый адаптером напрямую
- Названия точек данных, настройки и дисплей бассейна на немецком и английском языках; настройки доступны на 11 языках

## Принципы работы

- Адаптер **считывает и переключает** - он **никогда не настраивает** Violet (без установки значений, калибровки, норм дозирования и расписаний).
- **Дозирование** (хлор, pH, флокулянт, электролиз) доступно только для чтения.
- **Крышка** доступна только для чтения (нет документированной команды переключения).

## Переключение

При включённой опции "Разрешить переключение" каждая выбранная функция получает точку данных `switch`:

| Значение | Эффект                                  |
| -------- | --------------------------------------- |
| `ON`     | ручное включение                        |
| `OFF`    | ручное выключение                       |
| `AUTO`   | возврат к автоматическому режиму Violet |

- Переключаемые функции: фильтрационный насос, нагрев, солнечный коллектор, освещение, ECO, подпитка, промывка обратным током, ополаскивание, избыток PV (только ВКЛ/ВЫКЛ), реле EXT1/EXT2, сцены DMX
- `pump.speed_setpoint` (1 = ECO, 2 = Normal, 3 = Boost) - используется при включении, применяется сразу, если насос работает в ручном режиме
- "Длительность ручного ВКЛ/ВЫКЛ" в минутах, 0 = постоянно
- Точка данных `switch` всегда отражает фактический режим Violet
- Команда: `GET /setFunctionManually?FUNCTION,ACTION,DURATION,VALUE` - каждая команда и ошибка записываются в журнал

### Коды состояния

| Код | Значение                                                                                 |
| --- | ---------------------------------------------------------------------------------------- |
| 0   | Авто - выкл                                                                              |
| 1   | Авто - вкл                                                                               |
| 2   | Авто - выкл, заблокировано правилом управления (например, нагрев при выключенном насосе) |
| 3   | Авто - вкл, принудительно включено аварийным правилом                                    |
| 4   | Ручное включение                                                                         |
| 5   | Выключено аварийным правилом                                                             |
| 6   | Ручное выключение                                                                        |

Источник: описание интерфейса PoolDigital (getReadings, редакция от 14.07.2024).

## Объём циркулируемой воды

На вкладке "Насос" вы вводите производительность насоса в м³/ч - для каждой ступени скорости у насосов с регулировкой скорости.
Если абсорбер или нагреватель снижает расход, укажите там меньшее значение (пусто = то же, что и без них; если работают оба, применяется меньшее значение).

- Точка данных `pump.circulated_today` (м³), на дисплее бассейна за временем работы: `06h 07m (25.9 m³)`
- Основа: время работы по ступеням, подсчитанное самим Violet, - перезапуск ioBroker не искажает значение
- Снижение за счёт абсорбера / нагревателя подсчитывается адаптером при каждом опросе; сбрасывается в полночь
- Точка данных `pump.flow_rate` (м³/ч): текущий расход работающей ступени по введённым значениям (с учётом абсорбера/нагревателя), 0 = насос выключен - отображается на дисплее бассейна в строке насоса под временем работы
- Реальный датчик расхода в м³/ч (например, импульсный вход 2) имеет приоритет, пока выдаёт значение больше 0
- Это только расчёт - в Violet ничего не записывается

## Тепловая мощность (абсорбер / нагреватель)

На вкладке "Насос" (раздел "Тепловая мощность") адаптер может рассчитать, сколько тепла абсорбер и нагреватель передают в бассейн:

- Мощность (кВт) = (обратка − датчик температуры воды 1) × расход работающей ступени насоса × 1,163 - расход берётся из производительности, указанной выше (при работе абсорбера / нагревателя - меньшее значение)
- Датчики: обратка абсорбера (в Violet обычно датчик 4) и, при необходимости, датчик обратки нагревателя
- Расположение датчика обратки нагревателя: "только за нагревателем" или "за абсорбером и нагревателем (последовательно)". При последовательном подключении и работе обоих: нагреватель = общая мощность − абсорбер
- Точки данных `solar.power` / `heater.power` (кВт) и `solar.energy_today` / `heater.energy_today` (кВт·ч, сбрасывается в полночь); на дисплее бассейна в строке под временем работы: `4.2 kW · 11.6 kWh`
- Отрицательные значения (охлаждение абсорбером) отображаются как 0. Для долгосрочной статистики используйте, например, адаптер sourceanalytics
- "Тип нагрева" (теплообменник на масле/газе, тепловой насос, электрический) задаёт название на дисплее бассейна

### COP теплового насоса

При типе отопления «Тепловой насос» можно выбрать любую точку данных ioBroker с потреблением электроэнергии (например, Shelly, единица измерения W или kW).

- `heater.electrical_power` (кВт) и `heater.electricity_today` (кВт·ч, включая режим ожидания)
- `heater.cop` = тепловая мощность ÷ потребляемая мощность, только во время работы отопления (от 0,1 кВт), в остальное время пусто
- `heater.cop_today` = тепловая энергия за сегодня ÷ электроэнергия за сегодня (от 0,05 кВт·ч)
- В отображении бассейна после тепловой энергии: текущий COP во время работы, в остальное время COP за сегодня
- Тепловая мощность рассчитывается на основе введенной производительности насоса; COP является приблизительной оценкой, а не калиброванным измерением

## Перенос данных из Violet

На вкладке «Подключение» адаптер может считывать значения по умолчанию из Violet: названия датчиков температуры, реле, аналоговых/импульсных входов и сцен DMX, производительность насоса, а также установленные функции (дозирование, расширения реле, отопление, солнечные коллекторы).

- «Заполнить пустые поля» добавляет только отсутствующие значения; «Заменить все» также перезаписывает собственные названия и производительность.
- Функции только включаются, но никогда не выключаются; названия по умолчанию в Violet («EXT1-Relais 3», «Szene 9», «---») пропускаются.
- Значения появляются только в форме и применяются после нажатия «Сохранить».
- Имя пользователя и пароль Violet необходимо сохранить.
- При самом первом запуске нового экземпляра это происходит автоматически (только пустые поля).
- В Violet ничего не записывается; обрабатываются только перечисленные значения, ответ Violet не сохраняется.

## Электролизная ячейка

Для электролиза Violet использует те же поля, что и для жидкого хлора, но с другим значением (по информации от PoolDigital): суточный объем - это произведенный хлор в **г**, содержимое «канистры» - это **оставшиеся часы работы ячейки**, а замена канистры - это **замена ячейки**.

- Точки данных в `dosing.electrolysis`: `produced_today` (г), `cell_remaining_hours` (ч), `cell_change` (дата)
- Опционально (вкладка «Функции», видна при электролизе): введите срок службы ячейки в часах - то же значение, что и в Violet. Тогда добавляются `cell_wear` (%) и `cell_warning` (с порога предупреждения)
- Замена ячейки подтверждается в Violet так же, как замена канистры - в Violet ничего не записывается.
- Сообщите, если ваши значения выглядят иначе - автор использует бассейн с жидким хлором.

## Сообщения Violet

Адаптер считывает сообщения Violet раз в минуту через `GET /getNotifications?ALL` (запасной вариант для старых версий прошивки: изменение `last_error_id`).

| Точка данных                      | Значение                                                                                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `messages.active`                 | `true`, если есть новое, еще не подтвержденное сообщение - идеально для значка сигнала в вашей визуализации |
| `messages.count`                  | количество новых сообщений                                                                                  |
| `messages.text`, `.time`, `.type` | последнее сообщение                                                                                         |
| `messages.list`                   | последние 20 сообщений в формате JSON (`open`: еще не подтверждено на Violet)                               |
| `messages.acknowledge`            | кнопка: подтвердить в ioBroker                                                                              |

Сообщение считается новым, пока оно не подтверждено на Violet (`GUI_STATE` из `getNotifications`) и не подтверждено в ioBroker. Подтверждение в ioBroker ничего не меняет на Violet. В старых версиях прошивки без `GUI_STATE` учитывается только подтверждение в ioBroker.
В отображении бассейна новое сообщение появляется как мигающая желтая точка в нижнем колонтитуле; щелчок открывает Violet в новом окне и подтверждает сообщение в ioBroker.

## Отображение бассейна

Обслуживается самим адаптером через встроенный веб-сервер (другие адаптеры не требуются): `http://<ioBroker-IP>:8099/` (порт и шрифт задаются в конфигурации, вкладка «Подключение»).

- Формируется автоматически: показываются только существующие функции, подключенные датчики и настроенные реле.
- Строка насоса с уровнями скорости (активный уровень зеленым) и индикатор PV (только если используется и активен избыток PV)
- Строка освещения со сценами DMX (если используются)
- Кнопка «Реле» в заголовке: показывает переключатели расширений реле вместо температур
- Переключение работает только если включено «Разрешить переключение»; интерфейс принимает только открытые точки данных `switch` (дозирование никогда не переключается)
- Интерфейс: `GET /api/data` (значения), `GET /api/set?id=…&value=…` (переключение), `GET /api/ack` (подтверждение сообщений)
- **Используйте только в домашней сети** - не открывайте доступ к интернету (входа в систему нет)
- Предпросмотр без адаптера: откройте `www/index.html` локально с `?demo=1` (параметры: `&lang=en`, `&font=arial`, `&msg=1`, `&ohne=heizung,solar,pv,dmx,relais`)

## Установка

Установите адаптер в администраторе ioBroker в разделе **Адаптеры**.

Перезапускайте экземпляр после каждого обновления.

## Переход на 0.8.0 (английские ID)

До версии 0.7.x точки данных имели немецкие ID. Начиная с 0.8.0 все ID английские. Адаптер автоматически переносит существующие точки данных при первом запуске после обновления (значения и настройки истории сохраняются, старые данные истории остаются под прежним ID). Скрипты, виды VIS и другие адаптеры, использующие эти точки данных, нужно один раз изменить.

| до 0.7.x                                                           | с 0.8.0                                                                                                   |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `wasser.*`                                                         | `water.*` (`chlor` → `chlorine`, `eingefroren` → `frozen`)                                                |
| `temperatur.sensorN`                                               | `temperatures.sensorN`                                                                                    |
| `pumpe.*`                                                          | `pump.*` (`stufe` → `level`, `drehzahl_soll` → `speed_setpoint`, `umwaelzung_heute` → `circulated_today`) |
| `dosierung.chlor`, `.elektrolyse`, `.flockung`                     | `dosing.chlorine`, `.electrolysis`, `.flocculant`                                                         |
| `heizung.*`, `nachspeisung.*`, `rueckspuelung.*`                   | `heater.*`, `refill.*`, `backwash.*`                                                                      |
| `licht.*`, `abdeckung.*`, `dmx.szeneN`                             | `light.*`, `cover.*`, `dmx.sceneN`                                                                        |
| `relais.extX_Y`                                                    | `relays.extX_Y`                                                                                           |
| `meldungen.*`                                                      | `messages.*` (`aktiv` → `active`, `quittieren` → `acknowledge`)                                           |
| `eingaenge.eingangN`, `analog.impulsN`                             | `inputs.inputN`, `analog.pulseN`                                                                          |
| `diagnose.*`                                                       | `diagnostics.*`                                                                                           |
| `….schalten`                                                       | `….switch`                                                                                                |
| `….aktiv`, `….laufzeit_heute`, `….letzter_start`, `….letztes_ende` | `….active`, `….runtime_today`, `….last_on`, `….last_off`                                                  |
| `….tagesmenge`, `….kanister_rest`, `….reichweite`, `….sperren`     | `….dosed_today`, `….canister_remaining`, `….range`, `….locks`                                             |

Полный список находится в [lib/idmap.js](https://github.com/AlPi-BRV/ioBroker.violet/blob/main/lib/idmap.js).

**Советы по переходу**

- **Перед** обновлением экспортируйте проект VIS (редактор VIS: экспорт проекта; или резервная копия BackItUp) и сохраните скрипты - тогда ничего не потеряется.
- В экспортированном файле VIS можно заменить ID по таблице выше (поиск по `violet.0.`), затем импортировать его обратно. Сначала заменяйте более длинные ID (например, `dosierung.chlor.tagesmenge` перед `dosierung.chlor`).
- В журнале экземпляра указано, сколько точек данных было перенесено. Скрипты со старыми ID выводят только предупреждения вида «state … not found» - ищите `violet.0.` в адаптере scripts.
- Если пока ничего менять не хотите: оставайтесь на 0.7.x, пока не найдете время для перехода.

## Часто задаваемые вопросы

**Почему нельзя изменить дозировку?** – Намеренно: неправильная дозировка может быть опасна для купающихся. Дозировкой управляет только Violet.

**Почему точек данных так мало?** – Создаются только те области, которые отмечены на вкладке "Functions". Полные необработанные данные всегда доступны в `info.rawJson`.

**На дисплее бассейна отображается "No data".** – Проверьте, что экземпляр запущен и включена опция "Provide pool display"; проверьте `http://<ioBroker-IP>:8099/api/data` в браузере.

## Торговые марки

Violet и логотип Violet являются торговыми марками **PoolDigital GmbH & Co. KG**, Kapellenstraße 10a, 86441 Zusmarshausen, Germany - [www.pooldigital.de](https://www.pooldigital.de).
Используется с любезного разрешения PoolDigital. Этот адаптер является независимым проектом сообщества и не является официальным продуктом PoolDigital.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.8.1 (2026-12-12)
- Messages: messages already confirmed on the Violet are no longer counted as new (`GUI_STATE` of `getNotifications` is evaluated); `messages.list` shows `open` per message
- (@GermanBluefox) The used port of the pool display is reported to js-controller 8, which warns when a port is used twice

### 0.8.0 (2026-11-07)
- **Breaking change – English object IDs** (requested by the ioBroker review): all data points now have English IDs, e.g. `wasser.chlor` → `water.chlorine`, `pumpe.schalten` → `pump.switch`, `meldungen.quittieren` → `messages.acknowledge`. Existing data points are moved automatically on the first start: last value and history settings (`common.custom`) are taken over, the old objects are deleted. Older history data stays stored under the old IDs. **Please adapt your scripts and visualizations** – see [Upgrade to 0.8.0](#upgrade-to-080-english-ids)
- States of other adapters (heat pump power, virtual relays) are only taken over when acknowledged (`ack = true`)
- New data point `pump.flow_rate` (m³/h): calculated flow rate of the running pump level from the configured delivery rates (absorber/heating considered)
- Pool display: the line "Flow rate" in the pump row now shows the calculated value; a flow sensor input that only delivers 0 (no sensor connected) is no longer shown
- npm keyword `dosing` instead of `dosierung`

### 0.7.1 (2026-10-22)
- Data point names in all 11 ioBroker languages (requested by the repository check); own names from the configuration stay unchanged
- Data points `schalten`: role changed from `level.mode` (not in the ioBroker role catalogue) to `text` – values `ON` / `OFF` / `AUTO` are unchanged
- Obsolete data point `info.cellState` (from 0.6.10) is removed; names of existing data points are updated on start, also for sensors that currently deliver no value
- Pool display: relay rows that go beyond the temperature and water value rows are shown side by side (3 per row) in a full-width row – no empty cells, the display no longer grows in height (preview: `?demo=1&alle=1`)

### 0.7.0 (2026-10-14)
- Take over from the Violet: names of temperature sensors, relays, analog/pulse inputs and DMX scenes, delivery rates of the pump and installed functions (tab "Connection", buttons "Fill empty fields" / "Replace all"; needs user name and password of the Violet). On the very first start of a new instance this happens automatically. Read only – nothing is written to the Violet, and only the needed values are evaluated
- Own names for DMX scenes (tab "Relays"), used for data points and in the pool display
- Pool display: a flow sensor in m³/h (e.g. pulse input 2) is shown in the pump row below the runtime instead of among the water values
- Heat pump: COP (now and today) and electricity of today from a power data point of your choice (e.g. Shelly); configuration in the tab "Pump" when the type of heating is "Heat pump"
- Pool display: heat output, heat energy and COP in a second line below the runtime (the row no longer shifts)
- Fix: the Violet reports the pump speeds with the normal status codes – a pump switched on manually (code 4) was treated as stopped: no flow for water volume and heat output, water values frozen

### 0.6.11 (2026-10-12)
- Electrolysis: chlorine produced today (g), remaining cell hours and last cell change are now taken directly from the Violet (the canister fields have this meaning for electrolysis – information from PoolDigital); the own operating hours counter, cell output, start value and button "cell replaced" are removed
- Wear in % and warning remain optional (cell lifetime in the configuration)

### 0.6.10 (2026-10-12)
- New: heat output of absorber and heating (kW) and heat energy of today (kWh), calculated from return temperatures and the configured pump flow; return sensor behind heating only or behind absorber and heating in series
- New: electrolysis cell – operating hours counter, remaining hours, wear in %, warning threshold, chlorine produced today (g), button "cell replaced"; canister values are no longer created for electrolysis
- New: type of heating (heat exchanger, heat pump, electric) as name in the pool display
- Fix: status 2 (auto, off by rule) no longer counts as running for the water volume reduction

### 0.6.9 (2026-10-11)
- Maintenance according to the ioBroker repository checker: admin >= 7.6.20, tests with Node.js 22/24/26, translation files in short format (admin/i18n/<lang>.json), dependabot settings

### 0.6.8 (2026-10-11)
- Fix: water values (and pool temperature) stayed frozen for about 2 hours after the pump started – the Violet writes `PUMP_LAST_ON` in local time; the runtime is now calculated against the Violet clock

### 0.6.7 (2026-10-11)
- Code formatted to the ioBroker standard (ESLint/Prettier), no functional changes
- Automatic tests on GitHub (test-and-release workflow), release script prepared

### 0.6.6 (2026-10-11)
- Repository checker: Node.js 22 required, dependencies updated (adapter-core 3.4.3, admin 7.6.17), installation notes adjusted, admin layout on small screens

### 0.6.5 (2026-10-11)
- Repository checker: old news entries removed from io-package.json (max. 7), obsolete `common.main` removed

### 0.6.4 (2026-10-11)
- Pool display: relay view keeps the size of the display (up to 3 relays per cell), lamps aligned
- Configuration: "Virtual relays (other ioBroker devices)"

### 0.6.3 (2026-10-11)
- Pool display: smaller "blocked" text so the switches no longer shift; smaller * in the large display

### 0.6.2 (2026-10-11)
- Water values (pH, redox, chlorine) frozen while the pump is off (option, data point `wasser.eingefroren`), no red marking without flow
- Pool display reloads itself after an adapter update

### 0.6.1 (2026-10-11)
- Status codes corrected according to the official interface description of PoolDigital: 2 = auto, blocked by rule (was shown as manual on), 5 = off by emergency rule

### 0.6.0 (2026-10-11)
- New tab "Display": optimal ranges (values outside in red), temperature rows and large display freely assignable
- Virtual relays (other devices, ON/OFF only) in the relay view of the pool display
- Water temperature (sensor 1) frozen while the pump is off – for sensors in the pump piping
- Electrodes selectable individually (pH, redox, chlorine); chlorine or electrolysis
- Flocculant (dosed today) shown in the pool display
- Author contact updated

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Alexander Pietz <alex@1-5worlds.de>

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
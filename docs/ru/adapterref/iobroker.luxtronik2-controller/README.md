---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.luxtronik2-controller/README.md
title: ioBroker.luxtronik2-controller
hash: 21dZcu/z5o61w5uoLVi1+HZDNn6eO8vPTlgl7UYhExU=
---
<p align="center">
  <img src="admin/luxtronik2-controller.png" alt="ioBroker.luxtronik2-controller Logo" width="180">
</p>

# ioBroker.luxtronik2-controller

<p align="center">
  <a href="https://www.npmjs.com/package/iobroker.luxtronik2-controller"><img src="https://img.shields.io/npm/v/iobroker.luxtronik2-controller.svg" alt="NPM version"></a>
  <a href="https://www.npmjs.com/package/iobroker.luxtronik2-controller"><img src="https://img.shields.io/npm/dm/iobroker.luxtronik2-controller.svg" alt="Downloads"></a>
  <img src="https://github.com/TbsJah/ioBroker.luxtronik2-controller/workflows/Test%20and%20Release/badge.svg" alt="Test and Release">
</p>

<p align="center">
  <a href="https://nodei.co/npm/iobroker.luxtronik2-controller/"><img src="https://nodei.co/npm/iobroker.luxtronik2-controller.png?downloads=true" alt="NPM"></a>
</p>

<p align="center">
  <strong>100% local monitoring, control, and optimization</strong> for heat pumps with
  <a href="https://www.alpha-innotec.com/en/products/accessories/control/luxtronik">Luxtronik 2.x / 3.x controllers</a>
  (Alpha Innotec, Novelan, Buderus, Siemens, Roth, Elco, Nibe, Wolf) — completely <strong>cloud-free</strong>.
</p>

<p align="center">
  📖 <strong>Documentation / Handbuch:</strong>
  <a href="documentation/readme_en.md">English</a> · <a href="documentation/readme_de.md">Deutsch</a>
</p>

---

> **☕ Поддержка разработки:** Если этот адаптер экономит вашу энергию, защищает компрессор или улучшает настройку вашего умного дома, вы можете поддержать его разработку: **[paypal.me/TJahnke](https://paypal.me/TJahnke)**

---

## ✨ Основные возможности

### 🔌 Связь, режимы работы и удобство администрирования

- **4 гибких режима работы:**
  - **Только чтение:** Чистый мониторинг с нулевым износом флеш-памяти и полностью отключенными оптимизациями записи.
  - **Чтение и запись (нативный TCP / WebSocket):** Прямая запись параметров через порт `8889` (`8888` в устаревшей версии V1.x) или через порт WebSocket `8214`.
  - **Чтение и запись через Modbus TCP (гибридный режим - нулевой износ флеш-памяти):** Полная телеметрия считывается через нативный порт, а энергозависимые уставки, смещения кривой отопления, режимы работы и катушки записываются непосредственно в ОЗУ контроллера через **Modbus TCP (порт `502`)**, без износа флеш-памяти EEPROM. Активные состояния Modbus автоматически помечаются тегом `(Modbus)` в дереве объектов.
  - **Симуляция / пробный запуск:** Вычисляет все правила автоматизации в реальном времени на основе данных реальных датчиков, блокирует все команды записи в оборудование и фиксирует все смоделированные действия в журнале решений.
- **Режимы для новичков и экспертов + проверка конфигурации в реальном времени:** Удобный интерфейс администратора с 6 вкладками, вид по умолчанию, понятный новичкам, переключаемый экспертный режим и встроенная кнопка диагностики **"Проверить конфигурацию и датчики"**, которая проверяет внешние точки данных, единицы измерения (`W` и `kW`), актуальность данных, пороговые значения и пути записи в EEPROM.

### ☀️ Автоматизация избытка PV и эффективность

- **Управление избытком PV (PV-Ready):** Использует текущую подачу в сеть для автоматического повышения уставок горячей воды и/или отопления (без износа, через Modbus TCP):
  - **Гибкий учет:** Поддерживает двунаправленные счетчики сети/аккумулятора, а также отдельные точки данных импорта и экспорта сети, заряда и разряда аккумулятора (`W` или `kW`) с настраиваемой полярностью знака.
  - **Самопотребление и логика аккумулятора:** При желании учитывает собственное потребление мощности тепловым насосом в балансе чистой PV-мощности и добавляет мощность зарядки домашнего аккумулятора, чтобы приоритетно использовать тепловой насос как тепловой накопитель.
  - **Динамический приоритет нагрева и защита на закате:** Выбор между режимами _Одновременно_, _Сначала горячая вода_ и _Сначала отопление_ с автоматическим перенаправлением при насыщении, а также настраиваемая блокировка нагрева на закате с использованием системных координат ioBroker.
  - **Гистерезис по триггеру Шмитта и защита от частых пусков:** Отдельный порог выключения, задержки сброса и логика завершения цикла предотвращают частые включения и выключения при проходящих облаках или при разгоне компрессора.
- **Калькулятор COP / JAZ и временно взвешенной стоимости:**
  - Отслеживает COP/JAZ за _Сегодня_, _Последние 7 дней_, _Текущий месяц_ и _Текущий год_, разделяя результаты на _Общий_, _Отопление_ и _Горячая вода_ (а также _Охлаждение / EER_, где это поддерживается), с сохранением в `hidden.cop_buckets`.
  - Поддерживает внутренние счетчики Luxtronik (с возможным учетом резервного электронагревателя `P1059` ZWE) или внешние счетчики (например, Shelly 3EM, теплосчетчики M-Bus).
  - **Временно взвешенные затраты на энергию и тепло:** Рассчитывает стоимость электроэнергии и генерации тепла (`ct/kWh`) по фиксированному тарифу или по динамической точке данных цены на электроэнергию (например, Tibber / aWATTar), при необходимости учитывая собственное потребление PV с упущенной выгодой от продажи в сеть.

### 🌡️ Балансировка контуров отопления и оптимизация насосов

- **Гидравлическая и тепловая балансировка контуров отопления (`18_HeatingCircuits`):** Необязательный помощник балансировки поддерживает несколько коллекторов (например, первый и второй этажи с отдельными датчиками подачи), сечения труб, длины контуров, расходы теплоносителя и внешние датчики обратки и температуры в помещении (MQTT, Zigbee, ESPHome и др.). Рассчитывает скорость потока, время циркуляции, прогресс теплового фронта и практические рекомендации по балансировке (_Дросселировать_, _Открыть_, _В норме_).
- **Оптимизация циклов компрессора (`Takt-Optimierung`):** Интеллектуально связывает циклы отопления и горячего водоснабжения (ГВС) с помощью мягкого предварительного запуска, продления цикла и принудительного отопления после ГВС, чтобы минимизировать количество пусков компрессора.
- **Динамическое управление HUP 0-10 В:** Автоматически регулирует напряжение 0-10 В для циркуляционного насоса отопления на основе разницы температур подачи и обратки (`ΔT`), с автоматическим определением насоса с ШИМ и масштабированием напряжения прошивкой (`100` для V2.x / `10` для V3.x).
- **Управление умным циркуляционным насосом (ZIP):** Поддерживает _Внутренний Luxtronik_, _Внешнее реле/исполнительное устройство_ (например, Shelly, без износа флеш-памяти) или _Modbus TCP (катушка 7)_ (без износа флеш-памяти) с запуском по датчику движения, синхронизацией с ГВС, таймерами охлаждения, `Virtual_ZIP_Status` и обратным отсчетом `Virtual_ZIP_Remaining_Time` в реальном времени.

### 🛡️ Защита оборудования, диагностика и анализ DTA

- **Защита оборудования и флеш-памяти EEPROM:** Кэш с проверкой перед записью, счетчики ежедневных и общих циклов записи во флеш-память (`write_cycles_today` / `write_cycles_total`), автоматическое восстановление базовой линии в режиме ожидания с интерактивным SVG-предпросмотром кривой отопления и автоматический **Firmware `.90` Crash Shield** (`V1.90` / `V2.90`).
- **Автоматическое управление историей и пользовательские точки данных:** Настройка журналирования в InfluxDB / SQL / History в одно нажатие для выбранных групп телеметрии, фильтрация видимости оборудования (команда `3005`) и пользовательские определения регистров чтения и записи (`rawValues` / `rawParams`).
- **Журнал решений, оповещения и проверка прошивки:** Записывает каждое решение автоматики в `decision_log_json`, отправляет оповещения об ошибках, сценариях и обновлениях через **Telegram** и **Центр уведомлений ioBroker**, а также проверяет наличие официальных обновлений прошивки, включая списки изменений.
- **Резервные копии DTA и поддержка DTA-Luchs / OpenDTA:** Ручная загрузка в один клик (`/NewProc`, `/proclog`) и резервное копирование `.dta` по расписанию Cron в `0_userdata.0/luxtronik_backups` для визуального анализа в **[DTA-Luchs](https://dtaluchs.de/)** (также доступно для самостоятельного развертывания в Docker через [GitHub](https://github.com/siedi/dtaluchs)) или **[OpenDTA](https://sourceforge.net/projects/opendta/)**.

### 🧩 Готовые веб-компоненты (`@iobroker/web-components`)

Включает **14 пользовательских виджетов панели** для **VIS-2**, **Aura** и **ioBroker WebUI** - их можно разместить без ручной привязки точек данных и пользовательских скриптов:

- **Основные панели:** `<luxtronik-hydraulics-flow-extended>` (анимированная гидравлика и поток энергии с дополнительным буфером, бойлером ГВС, контуром ZIP, 1-2 контурами отопления и выдвижным ящиком балансировки), `<luxtronik-hydraulics-flow>`, `<luxtronik-status-card>`, `<luxtronik-dhw-tank>`
- **Аналитика и история:** `<luxtronik-dta-analytics>` (обзор 3-в-1 в стиле DTA-Luchs, виджет временных рядов и статистики KPI с переключением внешнего вида), `<luxtronik-history-chart>`, `<luxtronik-cycle-timeline>`, `<luxtronik-cop-cockpit>`
- **Настройка, расписания и диагностика:** `<luxtronik-heatcurve-tuner>`, `<luxtronik-heating-circuits>`, `<luxtronik-pv-cockpit>`, `<luxtronik-health-monitor>`, `<luxtronik-schedule-radar>`, `<luxtronik-diagnostics-feed>`

![Расширенная гидравлика и поток энергии Luxtronik](../../../en/adapterref/iobroker.luxtronik2-controller/admin/img/Widget_Hydraulics_Extended.png)

![Виджет аналитики DTA для Luxtronik](../../../en/adapterref/iobroker.luxtronik2-controller/admin/img/Widget_DTA_Analytics.png)

---

## 🔧 Совместимость

Работает на 100% локально, без доступа в интернет, с тепловыми насосами, оснащенными контроллером **Luxtronik 2.x / 3.x** (постоянно проверяется на Alpha Innotec LWD50A / LD5). Совместимые бренды OEM включают:

- Alpha Innotec · Novelan · Siemens · Roth · Elco · Buderus · Nibe · Wolf Heiztechnik

---

> **💡 Нет LAN-кабеля рядом с тепловым насосом? Ничего страшного!**
> Если ваш контроллер Luxtronik 2.0 имеет только свободный порт USB вместо близкой сетевой розетки, вы можете подключить его по Wi-Fi с помощью проекта **USB 2.0 powered WiFi/Ethernet Bridge** от _obermolch_. Он питается напрямую от порта USB контроллера, без дополнительных блоков питания от сети.
> Полное руководство и обсуждение в сообществе: [Форум ioBroker: USB 2.0 powered WiFi/Ethernet Bridge für Luxtronik 2.0](https://forum.iobroker.net/topic/85773/usb-2-0-powered-wifi-ethernet-bridge-f%C3%BCr-luxtronik-2-0).

---

## ⚠️ Предупреждение и отказ от ответственности

Некоторые настройки, предоставляемые этой интеграцией, напрямую влияют на работу теплового насоса. Неправильная конфигурация может привести к тому, что контроллер перейдет в состояние неисправности, требующее ручного сброса на месте. Всегда обращайтесь к руководству по Luxtronik и изменяйте только те параметры, которые вы понимаете.

_Этот проект не связан с Alpha Innotec, Novelan, ait-deutschland GmbH или любым другим производителем. Это проект с открытым исходным кодом, поддерживаемый сообществом. Используйте на свой страх и риск._

> **Примечание для пользователей Raspberry Pi / ARM:** Красные сообщения в журнале о `node-gyp`, `serialport` или `usocket` во время установки возникают из-за необязательных последовательных подзависимостей и могут быть безопасно проигнорированы. Сетевое взаимодействие (TCP / WebSockets) работает без ограничений.

---

//### **РАБОТА В ПРОЦЕССЕ**

## 🙌 Благодарности и история

Этот проект опирается на новаторскую работу разработчиков с открытым исходным кодом из сообщества Luxtronik:

- **[Bouni](https://github.com/bouni/luxtronik-2):** Важнейшая основа для TCP-взаимодействия с контроллерами Luxtronik.
- **[BenPru](https://github.com/BenPru/luxtronik) и rhammen:** Постоянное дальнейшее развитие доступа к контроллеру и интеграции с ioBroker. _(Поддержите их работу: [BenPru](https://github.com/sponsors/BenPru) · [rhammen](https://github.com/sponsors/rhammen))_

## Changelog
### 2.9.4 (2026-12-20)

- Fixed false stale-telemetry rejections on unchanged adapter-owned states (`src/actionHandlers.ts`, `src/hupManager.ts`, `src/virtualStates.ts`): evaluate live telemetry freshness against `info.lastUpdate` instead of individual `state.ts` timestamps written via `setStateChangedAsync()`, preventing skipped HUP optimization during steady temperature spreads, `null` spread resets on constant sensor readings, and aborted forced heating/DHW actions after extended idle periods while still blocking genuinely stale polls and bad-quality/unconfirmed states

### 2.9.3 (2026-12-17)

- `mapping/info.ts`
    - Added required virtual states `compressor_runtime_current` and `compressor_runtime_string` under `Information.08_OperatingState`
- `virtualStates.ts`
    - Clarified `heatpump_state_string` to display the actual operating mode name and detailed duration (including days) instead of a generic running text
    - Added continuous compressor runtime tracking across mode transitions (`VD1out.lc` / `Time_WPein_akt`) for `compressor_runtime_current` and `compressor_runtime_string`
    - Aligned `compressor_runtime_*` writes with `isCreatedStateAvailable()`, `>= 0` index guards, and `{ val, ack: true }`

### 2.9.2 (2026-12-17)

- Fixed js-controller 7.0.0 object validation warnings on string timer states (`Settings.07_Tables.*`): `ensureAllObjectsExist()` in `src/objectManager.ts` now applies `common.min` and `common.max` only to `number` states and repairs existing non-numeric objects accordingly
- Fixed HUP optimization stalling with `voltage_state:stale` in `src/hupManager.ts`: removed `maxAgeMs` freshness checks on static setting parameters `heating_system_circ_pump_voltage_nominal` (P0867) and `heating_max_circ_pump_speed` (P1032) while keeping quality (`q`), confirmation (`ack`), and value range validation active

### 2.9.1 (2026-12-17)

- Clarified `Information.08_OperatingState.heatpump_state_string` to state the active operating mode (e.g. "Heizbetrieb seit ...") instead of implying total compressor runtime across mode changes
- Added `Information.08_OperatingState.compressor_runtime_current` and `compressor_runtime_string` to track continuous compressor runtime across mode transitions (Heating / DHW / Defrost) with day formatting

### 2.9.0 (2026-12-17)

- Upgraded shared Web Components base class (`admin/webcomponents/luxtronik-base.js`) to the new V2 design system:
    - Added 3 selectable card themes (`light`, `dark`, `transparent`, plus `auto` host/system detection), 5 semantic accent palettes (`emerald`, `blue`, `amber`, `violet`, `slate`), shared SVG icons, quality badges, and automatic + toggleable `@container` compact layouts
    - Added full `q` / `ack` / timestamp state metadata tracking separating confirmed vs. pending requested values, three-state booleans (`true` / `false` / `null`) to prevent unknown values from displaying as "Off", and proper null/deletion handling (`W03` / `W06`)
    - Added `requestAnimationFrame` render batching (`_scheduleUpdate`), accessible Shadow DOM confirmation dialogs (`_confirmAction`), and visible write/error feedback with edit-mode protection

* Redesigned `<luxtronik-status-card>` (`admin/webcomponents/luxtronik-status-card.js` & `.json`) on top of `LuxtronikBaseCard`:
    - Applied the V2 design system with selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes, automatic + toggleable compact layout, collapsible details, and contextual "Why?" status explanations
    - Replaced duplicate socket/formatting logic with the shared `q`/`ack`/freshness contract, three-state booleans for compressor/ZIP/PV boost, and separated confirmed vs. pending DHW setpoints (`W03` / `W06`)
    - Added optional confirmation dialogs, offline/edit-mode button locking, and visible write status/error feedback for quick actions

* Redesigned `<luxtronik-dhw-tank>` (`admin/webcomponents/luxtronik-dhw-tank.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `blue`), compact layout, and a temperature gradient scale showing actual, confirmed target, recharge threshold, and pending setpoint markers
    - Strictly separated confirmed setpoint, local preview draft, and unconfirmed (`ack=false`) pending requests, clearing input values on data loss and reading valid min/max bounds from the ioBroker object definition (`W03` / `W06`)
    - Split "Save target", "Heat once", and "Circulation (ZIP)" into three distinct, labeled actions with optional confirmation dialogs and explicit visibility for unconfirmed ZIP stop/start states

* Redesigned `<luxtronik-pv-cockpit>` (`admin/webcomponents/luxtronik-pv-cockpit.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `emerald`), compact container layout, threshold progress bar, and explanatory "Why?" card distinguishing net surplus from heat pump compensation
    - Removed misleading 0 W fallbacks for missing/stale/faulty grid, battery, and heat pump readings and added `updatedAt` snapshot staleness detection alongside `info.connection`
    - Updated countdown expiry handling to show "awaiting evaluation/confirmation" instead of prematurely assuming an active boost, and surfaced partial DHW/heating boost application and write/rollback errors separately

* Redesigned `<luxtronik-schedule-radar>` (`admin/webcomponents/luxtronik-schedule-radar.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `amber`), compact layout, interactive `Mo`–`So` weekday navigation with today indicator, and a "next scheduled change" forecast across all three tracks
    - Added strict time/table validation and `q`/`ack` quality checks so missing, unconfirmed, or malformed timer tables are never shown as active release phases (`W03` / `W06`)
    - Added interval merging alongside previous-day midnight carryover, separated current operating mode (`WP_BZ_akt`) from schedule release status, and avoided redundant DOM rebuilds when table signatures are unchanged

* Redesigned `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `amber`), responsive compact container layout, and window KPIs (starts in window, short-cycle share, median cycle duration, defrost count, and data coverage)
    - Fixed backward extrapolation (`W04`): queries an explicit pre-window anchor point and renders missing ranges or bad-quality samples as "Unknown / unrecorded" instead of stretching the first known state across the full window
    - Bound history queries, anchor lookbacks, logger checks, and custom Track 3 subscriptions to socket/instance generations and surfaced history limit truncation

* Redesigned `<luxtronik-cop-cockpit>` (`admin/webcomponents/luxtronik-cop-cockpit.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `blue`), interactive period switcher (`Heute`, `7 Tage`, `Monat`, `Jahr`), accessible tabular view, and responsive compact layout eliminating horizontal overflow on narrow tiles (~300 px)
    - Subscribed to `Information.16_Efficiency.Live.live_quality_json` to clearly label measured vs. estimated live power, sample windows, and JAZ measurement start, and separated defrost, backup-heater-only, and cooling (`EER`) operating states
    - Added proper negative electricity price/cost formatting, explicit fallback tariff warning badges, unknown PV coverage hints, and `q`/`ack`/freshness handling (`W03` / `W06`)

* Redesigned `<luxtronik-heating-circuits>` (`admin/webcomponents/luxtronik-heating-circuits.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `violet`), responsive compact layout, centered deviation bars, and a sortable compact comparison table under `<details>`
    - Strictly separated Snapshot and Live views so missing snapshot room temperatures never fall back to live readings, and explicitly labeled live fallbacks as well as uncaptured circuits in Snapshot mode
    - Distinguished offline, missing summary, faulty summary, and unconfigured states, displayed summary age and per-circuit sensor quality, and skipped redundant DOM rebuilds when summary signatures are unchanged

* Redesigned `<luxtronik-hydraulics-flow>` (`admin/webcomponents/luxtronik-hydraulics-flow.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `emerald`), compact vertical stacking on narrow cards, and optional subtle flow animation respecting `prefers-reduced-motion`
    - Preferred centralized `16_Efficiency.Live` power & `live_quality_json` sources with clear measured/estimated/fallback labeling, separated heating/DHW/defrost/cooling/ZWE operating modes, and stopped deriving missing actuator states from compressor state
    - Surfaced measurement age, unconfirmed ZIP stop/start requests (`ack=false`), offline/edit-mode button locks, optional confirmation dialogs, and visible write feedback

* Redesigned `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js` & `.json`) in the V2 design system:
    - Fixed `W01` unit bug in `_toWatts()`: removed magnitude-based `< 30` kW guessing and resolved external power units strictly from explicit widget settings (`elecPowerUnit` / `thermalPowerUnit`), adapter configuration, or ioBroker object metadata (`common.unit`)
    - Subscribed to `Information.16_Efficiency.Live.live_quality_json`, cleaned up the three non-existent fallback state paths, routed all foreign/config updates through `rAF` batching (`_scheduleUpdate`) with socket/instance generation guards, and stopped deriving unknown actuator states from compressor state
    - Added V2 theme/accent/compact support (backwards-compatible with legacy `cardBackground`), light/dark-adaptive SVG colors, strict live/snapshot separation for heating circuits, confirmation dialogs for quick actions, and eliminated `0 W` fallbacks on missing/stale energy footer sensors

* Redesigned `<luxtronik-heatcurve-tuner>` (`admin/webcomponents/luxtronik-heatcurve-tuner.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `violet`), and a responsive 3-anchor compact fallback eliminating horizontal overflow at ~300 px
    - Separated confirmed curve offset, local preview draft, and unconfirmed (`ack=false`) pending requests, clamped slider bounds strictly to the backend object definition (`Settings.02_Heating.heating_temperature`), and withheld reference curves when parameters are missing or stale (`W03`)
    - Added real return/target points, heating limit marker, active override/PV boost visibility, optional confirmation dialogs, and explicit explanatory disclaimer

* Redesigned `<luxtronik-diagnostics-feed>` (`admin/webcomponents/luxtronik-diagnostics-feed.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `slate`), compact wrapping tabs for narrow cards (~300 px), service KPIs (native writes today, firmware, last poll age), and explicit timezone labels on timestamps
    - Separated missing/faulty history states from confirmed empty error/outage logs so missing data never triggers a false green "all clear" status (`W03` / `W06`)
    - Verified active Modbus channel configuration before enabling the optional error-reset button (`B01`), guarded actions with confirmation dialogs and visible write feedback, and surfaced unconfirmed ZIP stop states

* Redesigned `<luxtronik-health-monitor>` (`admin/webcomponents/luxtronik-health-monitor.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `amber`), compact layout, and a `24 h` / `7 Tage` recent cycle summary (starts, short-cycle share, median duration, defrosts) clearly separated from the lifetime `hours / starts` gauge
    - Replaced misleading "VD1 Aus" defaults on missing/stale data with explicit three-state status badges (`VD1 läuft` / `VD1 Aus` / `VD1 unbekannt`), surfaced active defrost and backup-heater states, and added counter-reset detection (`W03` / `W06`)
    - Made cycle rating thresholds (`warnMinutes`, `goodMinutes`, `targetMinutes`) configurable with model/weather context, added lock-timer reasons and last pump/cycle optimization notes, and reframed write counters accurately as native adapter commands rather than physical EEPROM wear

* Redesigned `<luxtronik-history-chart>` and `<luxtronik-dta-analytics>` (`admin/webcomponents/`) in the V2 design system (completing the full 14-widget V2 overhaul):
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes, and compact layouts across all Web Components
    - `<luxtronik-history-chart>`: broke lines across real data gaps and bad-quality samples, guarded live-point appending by freshness/quality, added pre-window anchors for mode/ZIP bands, bound history queries to socket/instance generations, and added keyboard & touch tooltip navigation
    - `<luxtronik-dta-analytics>`: replaced blocking fetch flags with socket/instance/timeframe generation guards (`W02`), separated Cooling mode `7` runtime from Heating (`W05`), prevented missing history from rendering fake zero KPIs (`W06`), added DST-safe day lengths, TTL-cached logging checks, and visible data-origin/coverage badges

## License

MIT License

Copyright (c) 2026 TbsJah <github.tbsjah@googlemail.com>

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
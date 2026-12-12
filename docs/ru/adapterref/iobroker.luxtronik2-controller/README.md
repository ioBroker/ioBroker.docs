---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.luxtronik2-controller/README.md
title: ioBroker.luxtronik2-controller
hash: 6fV05hdKZALL4grcJuffIlnn54w5FvBQ8kr/WH6nNRY=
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
- **Резервные копии DTA и поддержка DTA-Luchs / OpenDTA:** Ручная загрузка в один клик (`/NewProc`, `/proclog`) и резервное копирование `.dta` по расписанию Cron в `0_userdata.0/luxtronik_backups` для визуального анализа в **[DTA-Luchs](https://dtaluchs.de/)** (также доступно для самостоятельного развертывания в Docker через [GitHub](https://github.com/siedi/dta-luchs)) или **[OpenDTA](https://sourceforge.net/projects/opendta/)**.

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

### **WORK IN PROGRESS**

- Fix issues reported by ioBroker Repository Checker

### 2.6.1 (2026-12-11)

Readme/ Documentation adjusted and revised

### 2.6.0 (2026-12-10)

- Added switchable `@iobroker/web-components` widget `<luxtronik-dta-analytics>` (`admin/webcomponents/luxtronik-dta-analytics.js`, `.json`) inspired by DTA analytics dashboards:
    - **Three switchable views:** **Overview** (current temperatures/status, 7-day vs. 30-day KPI cards with sparklines, and firmware history timeline from `Information.12_SystemInfo.firmware`), **Time Series** (synchronized temperature `°C` curves with live legend values, auto-hidden/optional compressor `Hz`, and pixel-aligned binary/operating-mode signal bars with hover crosshair, tooltip, and table toggle), and **KPIs / Statistics** (daily, weekly, or monthly charts and tables for outside temperature min/avg/max, midnight-split stacked heating/DHW/ZWE runtime hours, starts, defrosts, energy, and COP)
    - **External & internal switch control:** Supports switching views via an external ioBroker datapoint (`viewStateDp` accepting `0/1/2`, `boolean`, or view names with optional two-way sync via `syncViewState`), compact internal switch bar (`showSwitchBar`), track toggles (`°C`, `Hz`, `Signale`), and selectable card themes (`transparent`, `warm-light`, `dark-slate`)
    - **Clean history querying:** Pre-checks and caches `common.custom[historyInstance].enabled` before calling `getHistory()` to avoid `No Data` log spam for unlogged states, and automatically includes configured external COP meters (`cop_oid_power_total`, `cop_oid_thermal_total`)
- Improved live power (`Thermisch`, `Elektrisch`) and `COP Live` calculation in `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js`, `.json`):
    - Added live thermal power calculation from actual WP/heat-meter flow rate (`flowRateDp`, `heat_amount_flow_rate`, or optional `primaryFlowLph`) and temperature spread (`ΔT`), avoiding inflated estimates from secondary manifold flow sums
    - Automatically reads configured adapter PV heat pump power (`pv_wp_power_dp`, `pv_status_json.surplus.wpPowerW`) and external COP/energy meters (`cop_oid_power_total`, `cop_oid_thermal_total`) from `system.adapter.<instance>` with tick-anchored cumulative meter delta smoothing, plus optional widget overrides (`elecPowerDp`, `thermalPowerDp`)
- Improved tablet and narrow-tile layout in `<luxtronik-hydraulics-flow-extended>`: added CSS `@container` breakpoints, wrapped footer rows to prevent text overlap, preserved readable diagram scaling with horizontal scroll, and added `hideEnergyFooterOnTablet` to automatically hide the bottom energy footer on tablets and compact tiles

### 2.4.0 (2026-12-09)

- Added fully configurable `@iobroker/web-components` widget `<luxtronik-hydraulics-flow-extended>` featuring an animated hydraulic & energy flow SVG (heat pump with inverter-scaled fan, 3-way valve, HUP, optional buffer tank, DHW tank with active coil & ZIP loop, 1–2 configurable heating circuit blocks, detailed WP telemetry, collapsible individual heating circuit balancing cards from `Information.18_HeatingCircuits`, PV/battery/smart meter footer, and interactive quick actions)
- Hardened core TCP, Modbus, cost & shutdown handling (`src/rawFunctions.ts`, `src/main.ts`, `src/costManager.ts`, `src/modbusManager.ts`, `src/zipManager.ts`, `src/updateManager.ts`, `src/virtualStates.ts`, `src/mapping/info.ts`)
- Fixed Web Component edge cases (`luxtronik-base.js`, `luxtronik-history-chart.js`, `luxtronik-cycle-timeline.js`) and expanded the automated regression test suite (`src/main.test.ts`)

---

### 2.3.5 (2026-12-09)

_Backend Bug Fixes & Hardening_

- **Enforced parameter bounds before scaling (`src/main.ts`):** Added `definition.min` / `definition.max` validation to both `syncConfigValue()` and manual `onStateChange()` writes so out-of-range inputs (e.g. `heating_temperature = 99` with `max: 20`) are rejected before scaling and never forwarded to the heat pump.
- **Atomic & resilient cost accounting (`src/costManager.ts`):**
    - Implemented two-phase state writes (`data` before `reference`) with LIFO rollback on write failures so failed database writes never advance meter references or lose cost increments.
    - Strictly separated missing meter readings (`null`) from genuine `0` values, preserving existing references across transient gaps instead of charging inflated deltas on recovery.
    - Replaced implicit 100% PV assumption during active PV boosts with an explicit `unknown_fallback` status and conservative grid-tariff fallback whenever mandatory PV sensors are missing or stale.
    - Filtered 7-day cost history strictly by calendar date (`today - 6 days`) so outdated consumption entries drop out reliably after multi-day pauses.
- **Fixed DHW status mapping (`src/virtualStates.ts`):** Replaced the non-existent `hotWaterBoilerValve` key with `resolveLuxId('BUPout', 38)` so `opStateHotWaterString` accurately reports `"Aufheizen"` / `"Heating up"` when the DHW output is active.
- **Improved HUP PWM pump detection (`src/hupManager.ts`):** Added a raw parameter fallback (`P1032` via `currentRawParams`) when `heating_max_circ_pump_speed` is unavailable, and safely skipped 0–10 V voltage optimization whenever a PWM pump is detected or the pump type cannot be determined.
- **TCP shutdown cleanup (`src/rawFunctions.ts`, `src/main.ts`):** Tracked active Port 8889 sockets per adapter instance and aborted them via `abortAllTcpConnections()` during `onUnload()`.

_Web Components Bug Fixes (`admin/webcomponents/`)_

- **Prevented stale/cross-instance overwrites (`luxtronik-base.js`, `luxtronik-status-card.js`):** Added subscription generation counters (`_subSeq`), active socket checks, and per-state timestamp guards (`_valueTs`) in `_resubscribe()` so delayed responses from previous instances or older initial `getState()` reads cannot overwrite newer live values.
- **Fixed `<luxtronik-pv-cockpit>` (`luxtronik-pv-cockpit.js`):** Corrected the heating offset state path (`Settings.02_Heating.heating_temperature`) and added `_resetDisplay()` to clear stale power, threshold, target, and diagnostic values when switching instances without data.
- **Fixed `<luxtronik-history-chart>` (`luxtronik-history-chart.js`):**
    - Invalidated cached series, mode, and ZIP buffers on timeframe changes so hidden series reload for the active range when re-enabled.
    - Updated `_buildStepIntervals()` to leave missing history empty instead of extrapolating current live states retroactively across the entire timeframe.
    - Fixed `requestAnimationFrame` hover throttling and improved Light/Dark theme contrast using inherited/neutral theme colors.
- **Fixed overnight schedule carryover (`luxtronik-schedule-radar.js`):** Included overhanging overnight intervals from the previous day (e.g. `22:00–06:00` showing as `00:00–06:00 (Vortag)` the next morning) and capped current-day overnight blocks cleanly at `24:00`.
- **Fixed custom track resubscription (`luxtronik-cycle-timeline.js`):** Unsubscribed the custom third track before replacing the socket in `set socket()` so subscriptions survive socket changes.

_Tests_

- **Added regression tests (`src/main.test.ts`):** Covered parameter bounds rejection in `syncConfigValue()` and `onStateChange()`, as well as HUP PWM fallback (`P1032`) and unknown pump-type guards.

### 2.3.4 (2026-12-08)

- Fixed `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js`):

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
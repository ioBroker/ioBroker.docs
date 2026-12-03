---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.octopus-energy-monitor/README.md
title: ioBroker.octopus-energy-monitor
hash: ti4YYzIYuOgfurYccPWsS06Wyj+cewJLSkWEBLQgGSI=
---
![Логотип](../../../en/adapterref/iobroker.octopus-energy-monitor/admin/octopus-energy-monitor.svg?v=3)

![Версия NPM](https://img.shields.io/npm/v/iobroker.octopus-energy-monitor.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.octopus-energy-monitor.svg)
![Количество установок](https://iobroker.live/badges/octopus-energy-monitor-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/octopus-energy-monitor-stable.svg)
![NPM](https://nodei.co/npm/iobroker.octopus-energy-monitor.png?downloads=true)
![Тестирование и выпуск](https://github.com/tipp88/ioBroker.octopus-energy-monitor/workflows/Test%20and%20Release/badge.svg)

# ioBroker.octopus-energy-monitor

## ioBroker.octopus-energy-monitor

Адаптер **Octopus Energy Monitor** периодически получает ежедневные данные о потреблении электроэнергии от **[Octopus Energy](https://octopus.energy) (API Kraken)** и **[Inexogy](https://www.inexogy.com) (API Discovergy/Statistics)** , автоматически сохраняя их в дереве объектов ioBroker.

Его основная задача — выявление расхождений в выставлении счетов/измерениях между вашим интеллектуальным счетчиком (Inexogy) и вашим поставщиком энергии (Octopus Energy). Каждую ночь адаптер сравнивает оба набора данных и отмечает ежедневные расхождения, превышающие заданный математический порог.

### 🌟 Особенности

- **Полная поддержка Kraken GraphQL:** аутентификация осуществляется с помощью ваших JWT-токенов Octopus, а свойства учетной записи динамически определяются для получения точных данных о потреблении.
- **Поддержка динамических тарифов и временных слотов:** автоматически определяет ваш активный тариф Octopus (например, Intelligent Octopus Go) и конкретные временные слоты для его использования. Ручная настройка часов "Go" не требуется!
- **Автоматический расчет стоимости:** автоматически рассчитывает ежедневные, ежемесячные и годовые затраты на электроэнергию в **евро (€)** на основе ваших фактических тарифов.
- **Иерархическая история:** структурирует данные в чистом виде. `history.YYYY.MM.DD` Дерево с автоматическим агрегированием потребления и затрат за месяцы и годы.
- **Расчетные показания счетчика:** вычисляет текущие показания вашего электросчетчика, сопоставляя последние официальные показания Kraken с вашим последующим ежедневным потреблением.
- **Сравнение Inexogy (Discovergy):** Использует API Inexogy для сравнения данных о потреблении с данными вашего провайдера, помогая выявлять расхождения в выставленных счетах.
- **Анализ основных данных:** обеспечивает прозрачность информации о балансе вашего счета, данных счетчика и участвующих операторах сети (MOP/DNO).
- **Интеллектуальное управление зарядкой:** динамическое получение данных об устройствах Intelligent Octopus (электромобилях/зарядных устройствах) и переключение между режимами интеллектуальной зарядки (приостановка/возобновление) непосредственно из ioBroker.
- **Inexogy Master Data & Live Reading:** Получение серийных номеров, сведений о местоположении и текущих показаний счетчика (Bezug/Einspeisung) из Inexogy.
- **Интеллектуальное кэширование:** минимизирует нагрузку на API за счет ретроактивной синхронизации только отсутствующих точек данных (по умолчанию 30 дней).
- **§14a Расчет цены EnWG:** Дополнительный расчет тарифа для устройств контролируемого потребления (Steuerbare Verbrauchseinrichtung) с настраиваемыми временными окнами (NT/HT) и автоматическим переключением на стандартный тариф (ST).
- **Настройки расчетных периодов:** система агрегирует и отслеживает потребление энергии и затраты на основе начальной даты выбранного вами расчетного периода (например, с 18-го по 17-е число). `octopus.periods` канал, разделенный на стандартные интервалы (например, Go/Standard) со статическим `current` Папка для удобной визуализации.
- **Синхронизация истории базы данных:** нативная интеграция с адаптерами InfluxDB, SQL и History для прямой передачи и заполнения исходных 15-минутных интервалов потребления без перегрузки дерева объектов ioBroker.

---

### ⚙️ Установка

Для установки этого адаптера в вашей среде ioBroker:

1. Откройте административный интерфейс ioBroker.
2. Перейдите на вкладку **"Адаптеры"** .
3. Найдите **"Монитор энергии осьминога"** (или `octopus-energy-monitor`).
4. Нажмите кнопку **+** (добавить) рядом с адаптером, чтобы создать новый экземпляр.

---

### 🔧 Конфигурация

1. **Энергия Осьминога (Кракен):**
   - Введите стандартные учетные данные для входа в Octopus (адрес электронной почты и пароль).
   - Введите номер вашего счета (обычно начинается с `A-`).
   - **День начала расчетного периода:** День месяца, с которого начинается ваш расчетный цикл (по умолчанию —`1` (для обычного календарного месяца). Если ваш цикл длится с 18-го числа одного месяца по 17-е число следующего, выберите `18` для создания папок расчетного периода в `octopus.periods.<startDate>` и статика `octopus.periods.current` псевдоним, включая метрики разделения слотов.

2. **Инексология:**
   - Введите свой адрес электронной почты и пароль от портала Inexogy. Адаптер автоматически обрабатывает базовую аутентификацию и преобразует её в запросы к API Discovergy.

3. **Общие настройки:**
   - **Интервал обновления:** минимум 5 минут между запусками синхронизации (по умолчанию: 60). Это не меняет разрешение данных потребления, равное 15 минутам.
   - **Дни синхронизации истории:** 1-731 день (по умолчанию: 30), этого достаточно для двух лет, включая високосный день. Установите срок хранения данных не меньше этого значения или 0 для неограниченного хранения.
   - **Порог расхождения:** Определяет, на сколько `kWh` должны отличаться данные Octopus и Inexogy, чтобы включить флаг состояния `hasDiscrepancy: true`. По умолчанию: `0.1 kWh`. Для помеченных дней в окне синхронизации адаптер повторно сверяет данные Octopus с закэшированным показанием Inexogy через один час, затем не чаще одного раза в день, пока расхождение сохраняется. Существующие флаги без метки времени повтора проверяются сразу. Каждая синхронизация повторяет проверку не более одного закэшированного дня, начиная с самого нового, и учитывает ограничение частоты запросов к API Octopus. Пустые ответы или ответы с нулевыми значениями не заменяют положительные закэшированные показания. Если включён экспорт интервалов в базу данных, исправленные 15-минутные значения Octopus сравниваются по метке времени: отсутствующие точки добавляются, изменённые значения обновляются. Неизменённые точки и точки, существующие только в базе данных, не трогаются. Ответ, содержащий только дневные данные, никогда не создаёт интервальных точек. Неудачные попытки исправления базы данных повторяются через час без повторного запроса к Octopus.

4. **§14a Настройки EnWG (необязательно):**
   - **Включить расчет EnWG в соответствии с § 14a:** При активации рассчитывает ежедневные цены на электроэнергию с учетом сниженных тарифов на электроэнергию для устройств управляемого потребления.
   - **Дата начала действия (ГГГГ-ММ-ДД):** определяет, когда должен начаться расчет EnWG. Изменение этой даты (или платы за пользование сетью/временных интервалов) запускает автоматический ретроспективный перерасчет всех исторических данных.
   - **Плата за подключение к электросети:** Введите местные тарифы на подключение к электросети (NT, HT и ST). Используйте флажок, чтобы указать, являются ли введенные значения брутто (включая 19% НДС) или нетто.
   - **Настраиваемые временные интервалы:** укажите локальное время NT (низкий тариф) и HT (высокий тариф) в течение месяца. Время, не указанное в интервале, автоматически переключается на ST (стандартный тариф). Временные интервалы не должны перекрываться в течение одного месяца.

5. **Синхронизация базы данных истории (необязательно):**
   - **Включите синхронизацию базы данных:** выберите целевой адаптер истории ioBroker (например, InfluxDB). Адаптер автоматически зарегистрирует 15-минутные состояния и будет ретроспективно передавать необработанные данные за интервал в выбранную базу данных.
   - **Экспорт ежедневных значений Octopus в базу данных:** Необязательная опция, не зависящая от экспорта 15-минутных значений. Использует тот же экземпляр базы данных. Каждый завершённый календарный день по берлинскому времени добавляет одну точку на местную полночь для каждого доступного ряда. Например, выберите `octopus-energy-monitor.0.octopus.daily.tariff.go.consumption` на графике для ежедневного расхода GO в кВт·ч; используйте `tariff.go.cost` в том же ежедневном канале для валовых значений в евро. Ряды суммарных значений: `consumption` и `cost`; ряды §14a: `enwg.nt.consumption` и `enwg.nt.costGross` (аналогично ST/HT). Объекты графиков являются рядами истории, а не текущими показаниями.

Адаптер синхронизирует настроенный период ретроспективы и сохраняет ежедневные данные в `octopus-energy-monitor.0.history.YYYY.MM.DD`.

### Исторические цены

Для новых дней используются согласованные и датированные валовые цены, применимые к каждому интервалу. Отсутствие или неоднозначность цен не исключает потребление: затраты становятся `null`, с `totalCostAvailable=false` и ежедневно `costStatus=missing_historical_price` Динамические тарифы, определяемые на основе прогнозов или названий продуктов, остаются без указания цены до тех пор, пока не будут подтверждены фактические цены за исторический период; прогнозы и текущие цены не используются в качестве замены.

Сумма ежемесячных абонентских платежей рассчитывается пропорционально количеству календарных дней с учетом продолжительности каждого месяца и соответствующего периода действия договора/цены. `totalCostWithStandingChargeAvailable` Указывает, доступна ли указанная сумма. Это приблизительная оценка, а не счет-фактура поставщика.

Существующие положительные дни остаются в кэше. Включите функцию **«Пересчитывать старые дни с историческими ценами»** , чтобы исправить их один раз в пределах настроенного диапазона синхронизации/хранения, только когда будут доступны полные исторические данные о ценах потребления и абонентской плате. Маркеры версий для каждого источника возобновляют незавершенную работу после превышения лимитов API или перезапуска. Существующие интервалы базы данных повторно не экспортируются. Неисправленные записи JSON содержат `costStatus=legacy_unverified`; их предыдущие значения сохраняются. Отключение этой опции предотвращает дальнейшие корректировки устаревших данных.

### Диагностика синхронизации

`info.sync` разоблачает `running`, `currentDay` (последний день обработки) и расчетное значение `nextRun` метка времени. `info.api.octopus` и `info.api.inexogy` Отображается метка времени последнего успешного ответа, очищенный код ошибки и статус ограничения скорости/периода ожидания. Периоды ожидания Octopus учитывают параметр «Повторить попытку»; автоматическая политика повторных попыток Inexogy не применяется. Эти данные описывают ответы API, а не гарантированные полные дни.

Недавно полученные данные о днях интервала показывают `quality` Ниже каждого источника данных за день указаны: ожидаемое/полученное количество различных четвертей часа, отсутствующие интервалы, дубликаты, конфликты, недопустимые интервалы и `complete` В дни перехода на летнее время в Берлине ожидается 92 или 100 интервалов вместо 96. Ответы, содержащие только ежедневные данные, не проходят оценку качества интервалов. Отсутствие интервалов носит исключительно диагностический характер: из-за этого флага данные за положительные кэшированные дни не загружаются повторно. Повторная загрузка данных за дни с нулевым потреблением продолжается.

### Автоматические сборы за подключение к электросети в соответствии с §14a

При выбранных §14a и автоматическом получении **Получить и импортировать сборы Модуля 3** запрашивает настроенную учётную запись Octopus запущенного экземпляра перед сохранением. Кнопка копирует проверенное берлинское расписание на сегодня в поля ручного резервного ввода как чистые EUR/кВт·ч и заменяет таблицу временных окон круглогодичными окнами NT/HT (`*` для всех месяцев). Если Octopus сообщает о другом модуле с действительным расписанием, появляется диалог с датой, ценами и временными окнами. В этом диалоге **Отмена** закрывает предпросмотр, а **Всё равно импортировать** копирует отображаемые значения в поля ручного резервного ввода. Перед сохранением проверьте тарифы и назначение месяцев.

Включите **Автоматические сборы сети Octopus Модуля 3** вместе с расчётом §14a. Для поиска требуются учётные данные Octopus, учётная запись и код сетевого оператора из выбранной точки учёта. Ручные сборы и временные окна в автоматическом режиме необязательны. Работа только с Inexogy использует ручные настройки.

Адаптер запрашивает у серверной части OE в Германии `variableGridFees` для каждой требуемой календарной даты по берлинскому времени. Используются только ответы Модуля 3 с полным и однозначным расписанием по 15-минутным интервалам, совпадающим оператором, явной действительностью по метке времени и однозначной базой стандартного сбора. Суммы из API трактуются как **чистые центы/кВт·ч** в соответствии с интеграцией Germany для Home Assistant; автоматические корректировки брутто используют НДС исторического договора. Поддерживаются ночные окна и дни перехода на летнее и зимнее время. Если расписание из API не удаётся применить, в качестве резервного варианта используются действительные ручные настройки. Без резерва адаптер один раз при запуске экземпляра выводит предупреждение, записывает обычное потребление и стоимость по тарифам и помечает значения §14a за этот день как недоступные.

Кэш в памяти ограничен учётной записью, оператором и датой (24 часа для действительных ответов, 15 минут для результатов резервного варианта; не более 400 записей). Собственная диагностика повторных попыток и ограничений серверной части находится в `info.api.gridFees`. Объекты ежедневных источников записывают `gridFeeSource` (`api`, `manual`, `manual_fallback` или `unavailable`), `gridFeeFallbackReason` и применённый `gridFeeSchedule`. Эти поля описывают расчёт за данный день, а не текущие тарифы.

Изменение настроек §14a приводит к пересчету дней в пределах заданного диапазона синхронизации/хранения. Маркеры конфигурации для каждого источника возобновляют незавершенные перерасчеты после перезапусков или превышения лимитов API без повторного экспорта кэшированных интервалов базы данных. Положительные дни, рассчитанные с помощью ручного резервного варианта, остаются в кэше; последующее восстановление API само по себе не запускает повторную загрузку данных о потреблении. Автоматические сборы покрываются с помощью имитационных тестов API, но все же требуют проверки на реальном счете модуля 3 и выставления счета перед выпуском. Расчетные затраты остаются приблизительными.

Актуальную информацию о тарифах на подключение к сети можно посмотреть по адресу: `info.api.gridFees`: `rawResponse` содержит API `module` и `gridFees` поля перед проверкой, `responseDate` Это запрошенный берлинский день. `httpStatus` — это возвращаемый статус (0, если ответа нет), и `responseTimestamp` датирует попытку диагностики. `rejectionReason` Различает отсутствующие данные/модуль, модуль, отличный от Модуля 3, пустые суммы сборов, недействительные записи, ошибки валидности, пробелы и наложения; индексы записей начинаются с нуля. Пустая причина означает, что проверка прошла успешно. Попадания в кэш не обновляют эти поля, и дополнительные запросы для диагностики не запускаются. В случае неудачных попыток ответ преобразуется в формат JSON. `null` Заголовки аутентификации, токены и данные учетной записи не включены. Эти диагностические данные сообщают то, что говорит API, а не являются независимым подтверждением регистрации модуля.

## Changelog
### **WORK IN PROGRESS**
* (tipp88) Update `@iobroker/testing` to 6.3.4 so integration tests create the database configuration on a fresh js-controller 8 installation.
* (tipp88) Keep Octopus and Inexogy synchronization running when the history adapter starts later. Retry registration and export missing intervals after it becomes available.

### 1.3.0 (2026-11-23)
* (tipp88) Recheck cached Octopus days with an open consumption discrepancy and update corrected daily totals.
* (tipp88) Repair changed and missing Octopus database intervals on discrepancy rechecks.
* (tipp88) Handle sync cancellation on shutdown and keep scheduled syncs running after errors.
* (tipp88) Use the configured sync interval for Octopus rate-limit cooldowns and the next-run estimate; honor longer Retry-After delays.
* (tipp88) Preserve published Octopus billing periods and tariff totals when daily readings or tariff metadata are temporarily missing.
* (tipp88) Allow sync intervals from 5 minutes and historical sync windows up to 731 days.
* (tipp88) Batch daily history existence checks per series and warn only once per instance start when automatic grid fees fall back to manual settings.
* (tipp88) Read daily export inputs by exact Octopus state IDs in monthly batches instead of wildcard searches.
* (tipp88) Add an optional Octopus daily database export for total, tariff and §14a consumption and gross costs.
* (tipp88) Make Cancel the primary action in the grid-fee import confirmation.
* (tipp88) Select the grid-fee dialog language from the ioBroker system configuration, independently of the client language.
* (tipp88) Import manual NT/HT time windows for all months (`*`) instead of the lookup month.
* (tipp88) Use the Admin theme and language for the grid-fee dialog and distinguish connection, API and invalid-schedule errors.
* (tipp88) Display the reported module, date, prices and windows in a dialog with an optional manual fallback import.
* (tipp88) Add a settings button to import a validated Module 3 schedule into the unsaved manual fallback fields.
* (tipp88) Fetch automatic grid fees without manual settings and report unavailable §14a pricing when neither source provides a valid schedule.
* (tipp88) Initialize the current billing period on rollover before its first daily reading, resetting totals and tariff slots while preserving the completed period.

### 1.2.1 (2026-11-16)
* (tipp88) Use adapter-managed timers for API retry and pagination delays while preserving cancellation on unload.
* (tipp88) Add missing responsive layout sizes for historical repricing and automatic grid-fee checkboxes.
* (tipp88) Update @iobroker/testing from 6.3.1 to 6.3.2.

### 1.2.0 (2026-11-09)
* (tipp88) Expose raw Module 3 response fields, request date, HTTP status and precise grid-fee rejection reasons.
* (tipp88) Add opt-in, date-specific Module 3 grid fees with validated schedules, scoped caching and manual fallback.
* (tipp88) Record applied grid-fee sources and resume interrupted EnWG recalculations per source without duplicate interval exports.
* (tipp88) Expose sync/API diagnostics and DST-aware daily interval completeness without refetching positive cached days.
* (tipp88) Add bounded API retries, Retry-After cooldowns, expiry-aware JWT refresh and cancellable requests.
* (tipp88) Paginate bounded, meter-scoped Octopus measurements with duplicate and cursor checks.
* (tipp88) Resolve historical consumption prices and monthly standing charges by agreement and gross-price validity.
* (tipp88) Preserve consumption when historical prices are missing; expose unavailable costs as null with availability indicators.
* (tipp88) Add opt-in, versioned historical repricing within sync/retention limits without repeated interval exports.
* (tipp88) Use Europe/Berlin calendar-day boundaries and tariff times, including 23/25-hour daylight-saving days.
* (tipp88) Exclude out-of-day intervals while retaining the final Inexogy interval ending at midnight.
* (tipp88) Updated axios from 1.20.0 to 1.21.0.
* (tipp88) Updated development dependencies: @iobroker/testing 6.1.0 → 6.3.1, @iobroker/types 7.2.2 → 7.2.5, and @types/node 22.20.1 → 22.20.5.
* (tipp88) Handle all Octopus tariff windows for consumption and cost calculations, including Inexogy comparisons.
* (tipp88) Reject unmatched tariff intervals instead of assigning them to the first tariff.
* (tipp88) Recalculate affected multi-window tariff days once within the sync/retention range, resuming after API limits without re-exporting cached intervals.
* (tipp88) Compare only finite, positive daily consumption values while continuing to refetch zero-consumption days.
* (tipp88) Log discrepancies only when a day's stored comparison changes to a discrepancy.
* (tipp88) Mark unavailable comparisons explicitly and clear outdated daily and tariff-slot differences.

### 1.1.0 (2026-09-24)
* (tipp88) Added standalone Inexogy and Octopus operation with independent data retrieval and history export.
* (tipp88) Restricted comparisons to days with data from both providers.
* (tipp88) Added Inexogy monthly, yearly and current billing-period consumption totals.
* (tipp88) Fixed current billing-period aggregation on the first synchronization by prioritizing recent history.
* (tipp88) Added diagnostics for Octopus usage API HTTP and GraphQL errors.
* (tipp88) Stopped repeated Octopus requests within a synchronization after an API rate-limit response.
* (tipp88) Added EnWG NT, ST and HT consumption and cost totals to Octopus billing periods.

### 1.0.1 (2026-09-14)
* (tipp88) Fixed consumption data for previous days not updating automatically when initially retrieved with 0 kWh (Issue #31).
* (tipp88) Upgraded axios dependency to 1.20.0.
* (tipp88) Upgraded `@iobroker/testing` devDependency to 6.1.0.

## License
MIT License

Copyright (c) 2026 tipp88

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
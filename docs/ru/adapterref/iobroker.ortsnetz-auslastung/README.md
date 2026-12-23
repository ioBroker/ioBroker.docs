---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ortsnetz-auslastung.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ortsnetz-auslastung.svg
BADGE-Number of Installations: https://iobroker.live/badges/ortsnetz-auslastung-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/ortsnetz-auslastung-stable.svg
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.ortsnetz-auslastung/workflows/Test%20and%20Release/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ortsnetz-auslastung/README.md
title: ioBroker.ortsnetz-auslastung - Анлейтунг
hash: zhIQP9d0KHUuGk0kSWXJLA9YLdT1hEW6Nt00qRMhTWM=
---
# Инструкция по ioBroker.ortsnetz-auslastung

![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-Spenden-00457C?logo=paypal&logoColor=white)

[ortsnetz-auslastung.de](https://www.ortsnetz-auslastung.de/) собирает измерения напряжения, которыми люди добровольно делятся со своего домашнего подключения (Германия, Австрия, Швейцария), и показывает на карте, насколько загружены local-сети. Этот адаптер берет напряжение, которое ваш счетчик уже измеряет в ioBroker, и каждые 5 минут отправляет его туда. В ответ вы получаете:

- один **светофор** для каждой фазы и общий (зеленый = норма, желтый = предупреждение, красный = критично),
- **Рекомендация по хранению**: зарядите аккумулятор, если напряжение слишком высокое, разрядите его, если напряжение слишком низкое,
- информацию о **редиспетчеризации**: отключали ли сетевые операторы за последний час установки PV или ветряки в радиусе 50 км.

> ℹ️ ortsnetz-auslastung.de - независимый community-проект. Этот адаптер не связан с ним и не является скриптом из его репозитория.

> ⚠️ **Использование на свой страх и риск.** Никаких гарантий и никакой ответственности за последствия использования адаптера или отображаемой информации не предоставляется.

## Что вам нужно

- Счетчик в ioBroker, который показывает **напряжение на вашем домашнем подключении**, например **Tibber Pulse** (адаптер tibberlink), **считывающая головка** на электросчетчике (адаптер Smartmeter), **Shelly 3EM / Pro 3EM** в распределительном щитке или счетчик энергии вашего инвертора или wallbox.
- Местоположение вашего дома в системных настройках ioBroker (обычно уже заполнено).

Одной фазы достаточно, трех фаз лучше.

## Настройка в два шага

Откройте настройки экземпляра. Все необходимое находится на первой вкладке **Einrichtung**:

1. **Выбор напряжения:** нажмите **Zähler suchen** - счетчик будет найден и заполнен автоматически, если это Tibber Pulse, считывающая головка или Shelly 3EM. Иначе выберите напряжение L1, L2 и L3 с помощью значка рядом с полем. Фазы, которые вы не измеряете, оставьте пустыми - одна фаза предусмотрена и будет обработана так же, три фазы лучше.
2. **Сохранение и проверка:** сохраните, затем нажмите **Werte anzeigen** - так вы увидите, что отправляется.

Вот и всё. Первое измерение уходит примерно через 1 минуту после запуска, далее каждые 5 минут. Модель счетчика, мощность PV и емкость аккумулятора под ними необязательны.

## Что вы видите в ioBroker

| Точка данных                   | Значение                                                                                                                                                                           |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `status.overall`               | Светофор для вашей local-сети: `green` = норма, `yellow` = предупреждение, `red` = критично                                                                                        |
| `status.l1` … `status.l3`      | то же самое по фазам (`unavailable` = не измеряется)                                                                                                                               |
| `status.storageRecommendation` | `charge` = напряжение слишком высокое, помогает зарядка аккумулятора; `discharge` = слишком низкое, помогает разрядка; `none` = ничего делать не нужно                             |
| `redispatch.active`            | `true` = сетевые операторы за последний час отключили несколько установок PV или ветряков в радиусе 50 км (минимум 3 установки и 2 мероприятия), `false` = нет, пусто = неизвестно |
| `info.connection`              | последнее измерение было принято                                                                                                                                                   |
| `info.lastError`               | последняя проблема простым текстом, пусто, если всё в порядке                                                                                                                      |

Светофор, рекомендация по накопителю и редиспетчеризация сохраняют последний ответ сервера. Если `info.connection` `false`, они могут быть устаревшими - учитывайте это в ваших автоматизациях.

## Вопросы и ответы

**Моего счетчика нет в списке моделей счетчиков / я его не знаю.**
Просто введите производителя и модель так, как они написаны на вашем электросчетчике, например «Iskra MT 691». Если не знаете, оставьте поле пустым - измерения все равно отправятся и будут обработаны. Поле нужно только оператору для классификации.

**«Zähler suchen» ничего не находит или находит не тот счетчик.**
Функция знает Tibber Pulse, считывающие головки адаптера Smartmeter и Shelly 3EM. Для других счетчиков выберите напряжение вручную. Shelly 3EM подходит только в том случае, если он измеряет всё домашнее подключение, а не отдельную группу розеток.

**Что отправляется? (Конфиденциальность)**
Местоположение, показания измерений и — один раз после каждого запуска — модель счетчика, мощность фотовольтаики и емкость аккумулятора, если вы их указали. Номера счетчиков, идентификаторы устройств, показания счетчиков и IP-адреса не передаются. На публичной карте местоположения округляются примерно до 100 м. Если вы позже очистите какое-либо из этих полей, адаптер удалит значение и на сервере.
Емкость аккумулятора, уровень заряда и мощность сети публично отображаются у вашей точки на карте только тогда, когда вы включаете **Публично показывать данные аккумулятора и сети** (вкладка **Для опытных пользователей**, по умолчанию выключено). При выключении скрывается и предыдущая история.

**Мое напряжение берется из скрипта или алиаса.**
Адаптер принимает только подтвержденные значения (`ack: true`), так же как их записывают адаптеры. В скрипте записывайте значение с помощью `setState(id, wert, true)`.

**Экземпляр остается желтым / в `info.lastError` что-то написано.**
В тексте сказано, чего не хватает, например «No current voltage», если счетчик не передавал значения 10 минут. Кнопка **Werte anzeigen** показывает, какого значения не хватает.

## Для продвинутых

Всё на вкладке **Für Fortgeschrittene** необязательно:

- **Местоположение:** местоположение, отличное от системного (например, второй дом со вторым экземпляром), и точность отправки (по умолчанию около 10 м; публичная карта всегда показывает только около 100 м).
- **Дополнительные значения** - выбирайте только то, что ваш счетчик на домашнем подключении действительно измеряет:

| Ценить                                | Примечание                                                                                                                                                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Частота сети                          | только с двумя знаками после запятой (например, 50,01 Гц); многие счетчики сообщают только 49,9 / 50,0 Гц, это слишком грубо                                      |
| Ток L1-L3                             | в А                                                                                                                                                               |
| Мощность сети                         | все фазы вместе, **положительное = потребление, отрицательное = подача в сеть** («Инвертировать знак», если ваш счетчик работает наоборот); не мощность инвертора |
| Полная мощность, коэффициент мощности | на домашнем подключении                                                                                                                                           |
| Уровень заряда аккумулятора           | в %                                                                                                                                                               |
| Прогноз PV на сегодня                 | кВт·ч за весь день, например `pvforecast.0.summary.energy.today`; требует мощности PV                                                                             |
| Аварийное питание активно             | `true`, пока ваша установка работает в режиме аварийного питания - при изменении отправляется немедленно                                                          |

Стандартные единицы адаптер пересчитывает сам (кВт → Вт, мА → А, % → коэффициент мощности, Вт·ч → кВт·ч). Значение `-1`, которое, например, Tibber Pulse передаёт для фазы, на которую он не получает данных, адаптер считает «не измерено».

- **Отправка:** минимум, максимум и среднее значение напряжения и частоты между двумя передачами (показывает кратковременные провалы и пики), публично ли отображаются данные аккумулятора и сети у вашей точки на карте (по умолчанию выключено), максимальный возраст значений (по умолчанию 10 минут; уровень заряда и прогноз фотовольтаики могут быть старше 24 часов) и тестовый режим, который только записывает в журнал.

Дополнительные точки данных: детали Redispatch (`redispatch.affectedUnits`, `redispatch.activeMeasures`, `redispatch.dataUpdated`), `info.lastUpload` (время последнего принятого измерения), `info.lastPayload` (последние отправленные данные), `info.sentSiteData` (данные установки, сохранённые на сервере).

## Поддерживать

Адаптер бесплатный и останется таким. Если он вам полезен и вы хотите поблагодарить, можно поддержать разработку:

Сообщения об ошибках и идеи в [Issues](https://github.com/Schimi1983/ioBroker.ortsnetz-auslastung/issues) тоже очень помогают.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.0 (2026-12-14)

- (Schimi1983) New option (Advanced, off by default): show battery and grid data publicly at your measuring point on the map (`publish_energy_data`, sent with every measurement)

### 0.3.8 (2026-12-10)

- (Schimi1983) Measurements keep the 5-minute rhythm when a timer fires a little late (no 10-minute gaps)
- (Schimi1983) After emergency power ends, only meter values measured on the grid again are sent; the adapter waits up to 1 minute for them
- (Schimi1983) "Show values" uses the unit of the data point selected in the form, unsaved changes included
- (Schimi1983) Uploads of all users are spread over the whole 5 minutes
- (Schimi1983) Test mode no longer writes the location to the log

### 0.3.7 (2026-12-10)

- (Schimi1983) Only confirmed values (`ack: true`) are used as measurements; values from scripts must be written with `ack: true`
- (Schimi1983) Emergency power: voltages measured on backup power no longer reach the statistics, a missing voltage without emergency power is reported as a problem instead of being sent
- (Schimi1983) An emergency-power change during a running upload is sent right afterwards; stopping the adapter cancels a running upload
- (Schimi1983) At least 5 minutes between the first and the second measurement after a start
- (Schimi1983) "Show values" uses the settings shown in the form, unsaved changes included
- (Schimi1983) The compiled code is no longer stored in git (`common.nogit`)

### 0.3.6 (2026-12-09)

- (Schimi1983) Errors that escape the regular error handling of the upload timers are logged instead of being left unhandled
- (Schimi1983) The German manual is registered in io-package.json (`common.docs`) so it also appears on iobroker.net
- (Schimi1983) Configuration page: the tab bar keeps room for the buttons on small screens (responsive design)

### 0.3.5 (2026-12-09)

- (Schimi1983) Descriptions of the traffic light, storage recommendation, redispatch and site data states are translated into all admin languages

### 0.3.4 (2026-12-09)

- (Schimi1983) Request time limit uses AbortSignal instead of a plain timer (adapter checker E5005)

### 0.3.3 (2026-12-09)

- (Schimi1983) The instance turns green about one second after the start (quick check whether ortsnetz-auslastung.de answers); the first measurement follows after one minute again, with min/max/avg

### 0.3.2 (2026-12-09)

- (Schimi1983) Donation button in the settings shows the PayPal icon again
- (Schimi1983) Object names are now available in all admin languages
- (Schimi1983) First measurement is sent 10 seconds after the start (was 60), so the instance turns green sooner
- (Schimi1983) Lower memory use: the request is sent without the fetch library, answers are limited in size
- (Schimi1983) CI: macOS only tested with the minimum Node.js version, so a hanging runner no longer blocks the release

### 0.3.1 (2026-12-09)

- (Schimi1983) Settings: all texts of the new setup page translated into every admin language; note that a single phase is enough.

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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
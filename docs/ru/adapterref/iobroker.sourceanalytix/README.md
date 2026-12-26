---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sourceanalytix/README.md
title: SourceAnalytix
hash: /m94hvYG/gqccOKeKGShySnrmSS5CwvH20hDbKFUa6E=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.sourceanalytix.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.sourceanalytix.svg)
![Количество установок (последнее)](https://iobroker.live/badges/sourceanalytix-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/sourceanalytix-stable.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/sourceanalytix/svg-badge.svg)
![Тестирование и выпуск](https://github.com/DrozmotiX/ioBroker.sourceanalytix/actions/workflows/test-and-release.yml/badge.svg)

<img src="admin/sourceanalytix.png" alt="SourceAnalytix logo" width="120" align="right">

# SourceAnalytix

**SourceAnalytix показывает, что потребляет, производит и чего стоит ваш дом** - по дням, неделям, месяцам, кварталам и годам, для электричества, газа, воды, тепла или чего-либо другого, что можно измерить в ioBroker. Скрипты не нужны.

📖 **Документация:** [English](https://drozmotix.github.io/adapter/sourceanalytix/) · [Deutsch](https://drozmotix.github.io/de/adapter/sourceanalytix/)

![Обзор всех источников](../../../en/adapterref/iobroker.sourceanalytix/admin/readmeDocu/overview.png)

> Этот адаптер использует библиотеки Sentry для автоматической отправки исключений и ошибок кода разработчикам. Подробности о том, что такое Sentry.io и как его отключить, см. в разделе [What is Sentry.io](#what-is-sentryio-and-what-is-reported-to-the-servers-of-that-company).

## Зачем нужен SourceAnalytix?

Большинство устройств сообщают только показание счётчика (`48213 kWh`) или текущую мощность (`850 W`). SourceAnalytix превращает эти данные в ответы: _Сколько я потребил сегодня? Во что обошёлся прошлый месяц? Лучше ли этот год, чем прошлый? Сколько заработала моя фотоэлектрическая система?_

| У вас есть                                    | Вы получаете                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| показание счётчика (кВт·ч, м³, л, кг, …)      | потребление и затраты по дням, неделям, месяцам, кварталам и годам, а также за предыдущие периоды |
| значение мощности (Вт, кВт)                   | Энергия, рассчитанная на её основе, как если бы у вас был измерительный прибор.                   |
| счётчик импульсов (S0, ESPHome)               | потребление в единицах вашего тарифа                                                              |
| фотоэлектрический или подающий в сеть счетчик | поставку и выручку                                                                                |

## Основные моменты

- 🖥️ **Страница настроек с мастером** - добавьте источник за несколько шагов и увидите все источники и их статус одним взглядом
- 💶 **Тарифы, соответствующие вашему счёту** - фиксированные, действующие с определённой даты, динамические (Tibber, Awattar) или дневной/ночной тариф, абонентская плата, расчётный год, авансовые платежи и годовой прогноз
- 🔧 **Корректировки без скриптов** - выравнивание показаний счётчика, замена счётчика, переключение точки данных, пересчёт, экспорт в CSV
- 🛡️ **Надёжный подсчёт** - корректно продолжает работу после перезагрузок устройств, замены счётчиков и сбоев питания, наверстывает пропущенные смены периодов
- 🩺 **Вкладка «Проблемы» и уведомления** - находит отсутствующие единицы измерения, молчащие источники и пропадающие счётчики; большинство проблем исправляется одним нажатием
- 🧮 **Группы сумм и единицы** - складывайте несколько источников, газ и котельное топливо в кВт·ч; единицы одного рода пересчитываются автоматически
- 🌍 **11 языков**, результаты готовы для VIS, Grafana, InfluxDB или скриптов

![Подробная информация об источнике данных, включая значения, настройки и действия.](../../../en/adapterref/iobroker.sourceanalytix/admin/readmeDocu/detail.png)

## Установка

Требуется Admin 8.0.0+, js-controller 6.0.11+ и Node.js 22+. Установите SourceAnalytix на вкладке «Адаптеры», создайте тарифы и добавьте первый источник кнопкой «Add source».

Пошагово: [Getting started](https://drozmotix.github.io/adapter/sourceanalytix/erste-schritte/installation) · [Erste Schritte](https://drozmotix.github.io/de/adapter/sourceanalytix/erste-schritte/installation)

Обнаружили ошибку или отсутствует функция? Создайте [заявку на GitHub](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues) , приложив отладочный лог затронутого исходного кода.

## Что такое Sentry.io и какая информация передается на серверы этой компании?

Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде. Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. в разделе [Документация по плагину Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Отправка сообщений Sentry используется начиная с js-controller 3.0.

При сбое адаптера или возникновении другой ошибки в коде сообщение об ошибке, которое также отображается в журнале ioBroker, отправляется в Sentry. Если вы разрешили ioBroker GmbH собирать диагностические данные, в них будет включен идентификатор вашей установки. Это анонимный идентификатор, не содержащий личной информации, такой как ваше имя или адрес электронной почты. Он позволяет группировать ошибки и показывать, сколько установок затронуто.

## Кредиты

История этого адаптера восходит к публикации на [форуме ioBroker](https://forum.iobroker.net/viewtopic.php?f=21\&t=2262) в 2016 году:

Впоследствии он был усовершенствован. `@hadering` и опубликовано как [homematic\_verbrauchszaehler](https://github.com/hdering/homematic_verbrauchszaehler) .

Спасибо `@softwarecrash` за многочисленные вклады (тарифы, действующие с определённой даты, переключение тарифов, усреднённая мощность, JSON статистики, ID выходных данных) и `@cavernerg` за тщательный code review перед версией 1.0.

## Поддержите меня

Если вам нравится мое творчество, пожалуйста, рассмотрите возможность личного пожертвования.

Это персональная ссылка для пожертвований DutchmanNL и не имеет отношения к проекту ioBroker.

[![Пожертвовать](https://raw.githubusercontent.com/DrozmotiX/ioBroker.sourceanalytix/main/admin/button.png)](https://paypal.me/DutchmanNL)

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### __WORK IN PROGRESS__
-->
### 1.0.1 (2026-12-25)
* "Meter swapped" can be entered months after the replacement: periods that began after the swap date keep their consumption instead of including the reading of the old meter ([#1371](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1371)).

### 1.0.0 (2026-12-23)
* Prices in the instance settings: decimal comma, dot and leading zeros can be typed directly again, e.g. 0,31.
* A source can use an additional price definition, for example waste water on top of fresh water from the same meter. Both prices keep their own "Valid from" date, the costs are added up ([#1359](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1359)).
* The wizard no longer suggests rain and other weather data in mm; they can still be found with the search.
* A closed ioBroker database, for example during a restart, is no longer reported to Sentry and no longer logged as an error while the adapter stops.
* Switching a source off while it is being set up no longer causes an error.
* The "Problems" tab no longer reports text values that contain a valid number.

### 1.0.0-beta.1 (2026-12-09)
* Seven widgets for VIS-2: source, value tile, advance payment and forecast, month comparison, overview by utility, total bill and individual consumers. They only show values, settings stay in the instance settings.

### 1.0.0-beta.0 (2026-12-07)
* Beta of SourceAnalytix 1.0: last test round before Stable. Please report problems on GitHub.
* Monthly advance payment per source: shows what has been paid in the running (billing) year and whether a refund or an additional payment is coming ([#3](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/3)).
* Sum groups: sources with the same "Sum group" name are added up under `groups.<name>` ([#60](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/60)).
* Period states have readable, translated names (for example "Consumption · today"); energy states get the roles `value.energy.consumed` and `value.energy.produced` ([#1318](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1318)).
* Problems of all sources in `info.problems` and `info.problemCount`; new errors are reported once as ioBroker notification ([#1317](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1317)).
* New units for data volume: `B`, `kB` … `PB`, `KiB` … `TiB` and `bit` … `Gbit` ([#240](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/240)).
* Forecast for the whole year in `09_forecastYear`, based on last year's months where available ([#151](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/151)).
* "Export data" downloads all values and years of a source as CSV file ([#873](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/873)).
* "Switch datapoint" moves a source with all settings and values to another datapoint, the total continues ([#1271](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1271)).
* Settings page translated into all 11 languages ([#1314](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1314)).
* A Sentry timeout no longer marks the release as failed ([#1321](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1321)).

### 0.8.0 (2026-12-07)
* Costs of the share before midnight are also added to week, month, quarter and year when a gap is split at midnight ([#1299](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1299)).
* Changing only the unit price or only the basic fee with a new "Valid from" no longer moves the history entry of the other price ([#1298](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1298)).
* Empty start values (new power and increment sources, emptied fields) are filled once with the current total; 0 stays a valid start value ([#1302](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1302)).
* A power interval continued at the previous day boundary is closed at the next midnight as well ([#1301](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1301)).
* The cost reset uses the calculated period changes instead of weekday and month names ([#1309](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1309)).
* The problem check takes "Pulses per unit" into account like the adapter ([#1303](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1303)); an order error between two start values is shown at both fields ([#1304](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1304)).
* Power sources are priced with the time of the value (`ts`) like the integration ([#1300](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1300)).
* Values that arrive during a period change are buffered and processed afterwards in their order ([#1270](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1270)).
* "Delete data" only deletes folders of sources and never `info`, `priceHistory`, `basicPriceHistory` or `priceDefinitions`; saving a source only accepts known settings; commands that change data are only accepted from Admin, scripts and Node-RED; every message gets an answer ([#1305](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1305)).
* The price history of a price datapoint keeps prices from the start of the previous year on, and price lookups are faster ([#1308](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1308)).
* "Deactivate" pauses a source instead of switching it off, so Admin no longer removes its settings when the datapoint is saved in the Objects tab ([#1306](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1306)).
* After switching to a price definition in another unit of the same kind (kWh and MWh, m³ and l), the stored quantities, start values and offset are converted once; units of another kind stop the source with a problem. Price definition categories must not be empty or duplicated ([#1310](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1310)).
* Settings page: confirmation before changes that delete data, errors are shown instead of success, local dates, no thousands separator in the meter swap, checked number fields ([#1311](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1311)) ([#1312](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1312)).
* Wizard: field for pulses per unit, a waiting window you can leave, reset detection only preset for Shelly and Tasmota ([#1313](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1313)).
* Settings page: prices in the system currency, guides in English unless the admin language is German, corrected texts ([#1314](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1314)).
* Several instances in compact mode no longer share calculation state ([#1307](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1307)).
* Unused options, code and files removed ([#1316](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1316)); the admin bundle is checked in CI and built on release ([#1315](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1315)).
* Gas and heating oil can be calculated in kWh: enter "kWh per m³" (calorific value × correction factor) or "kWh per l" for the source ([#6](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/6), [#935](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/935)).
* New units `h`, `min` and `s` for running times such as operating hours ([#918](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/918)).
* Billing year that does not start in January: "Billing year starts in" in the main settings adds `06_currentBillingYear` and `06_previousBillingYear` for consumption and costs ([#2](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/2), [#496](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/496), [#595](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/595)).
* Documentation in German and English rewritten.

## License
MIT License

Copyright (c) 2022-2026 DrozmotiX Services B.V. <oss@drozmotix.eu>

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
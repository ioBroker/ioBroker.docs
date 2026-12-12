---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tibberlink/README.md
title: ioBroker.tibberlink
hash: h8VJ5ySNFfrLlpj/YzZTaDEon4jOvxLbj23gYdqzTIo=
---
![Логотип](../../../en/adapterref/iobroker.tibberlink/admin/tibberlink.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.tibberlink?style=flat-square)
![Загрузки](https://img.shields.io/npm/dm/iobroker.tibberlink?label=npm%20downloads&style=flat-square)
![node-lts](https://img.shields.io/node/v-lts/iobroker.tibberlink?style=flat-square)
![Статус зависимостей Libraries.io для последнего релиза](https://img.shields.io/librariesio/release/npm/iobroker.tibberlink?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/hombach/iobroker.tibberlink?style=flat-square)
![Размер репозитория GitHub](https://img.shields.io/github/repo-size/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![Активность коммитов на GitHub](https://img.shields.io/github/commit-activity/m/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![Последний коммит на GitHub](https://img.shields.io/github/last-commit/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![Issues на GitHub](https://img.shields.io/github/issues/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![Статус рабочего процесса GitHub](https://img.shields.io/github/actions/workflow/status/hombach/iobroker.tibberlink/test-and-release.yml?branch=master&logo=github&style=flat-square)
![CodeQL](https://github.com/hombach/ioBroker.tibberlink/actions/workflows/codeql-analysis.yml/badge.svg)
![Appveyor-CI](https://ci.appveyor.com/api/projects/status/github/hombach/ioBroker.tibberlink?branch=master&svg=true)
![Известные уязвимости SNYK](https://snyk.io/test/github/hombach/ioBroker.tibberlink/badge.svg)
![Бета](https://img.shields.io/npm/v/iobroker.tibberlink.svg?color=red&label=beta)
![Стабильный](https://iobroker.live/badges/tibberlink-stable.svg)
![Установлен](https://iobroker.live/badges/tibberlink-installed.svg)
![NPM](https://nodei.co/npm/iobroker.tibberlink.png?downloads=true)

# ioBroker.tibberlink

## Версии

## Sentry

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. в разделе \[ссылка на соответствующий раздел].<a href="https://github.com/ioBroker/plugin-sentry#plugin-sentry"> Документация по плагину Sentry</a> !

## Адаптер для использования данных Tibber Energy в ioBroker.

Этот адаптер подключает данные API вашей учетной записи Tibber к ioBroker, независимо от того, используется ли он для одного или нескольких домов. Он также поддерживает прямое локальное считывание данных с датчика Tibber Pulse через вашу домашнюю сеть, что позволяет осуществлять мониторинг и сбор данных в режиме реального времени, не полагаясь исключительно на облачный API.

Если вы еще не пользуетесь Tibber, я буду очень признателен, если вы воспользуетесь моей реферальной ссылкой: [Реферальная ссылка Tibber](https://invite.tibber.com/mu8c82n5) .

## Документация

- [Стандартная конфигурация](#standard-configuration) — первоначальная настройка, токен API, дома, исторические данные.
- [Настройка калькулятора](/#/docs/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md) — каналы автоматизации на основе цен и интеллектуальный буфер батареи.
- [Настройка вывода графиков](/#/docs/adapterref/iobroker.tibberlink/docu/GraphOutput.md) — визуализация цен с помощью E-Charts / FlexCharts
- [Настройка транспортных средств и зарядных устройств](/#/docs/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md) — Настройка API данных Tibber для автомобилей и настенных зарядных устройств.
- [Прямой локальный опрос данных Pulse](/#/docs/adapterref/iobroker.tibberlink/docu/LocalPulse.md) — считывание данных с Pulse локально, поддерживаются различные режимы работы счетчика.

## Стандартная конфигурация

- Создайте новый экземпляр и введите свой API-токен Tibber из [Tibber Developer API](https://developer.tibber.com). При первом сохранении добавьте одну строку live-feed и выберите "None available".
- Сохраните и выйдите из конфигурации, чтобы адаптер мог запросить ваши дома с сервера Tibber, затем снова откройте настройки.
- В таблице домов добавьте каждый дом, который хотите использовать. Опрос цен, live-feed Pulse и историческое потребление можно включать независимо друг от друга. Live-feed Pulse работает только при установленном оборудовании и подтвержденном Tibber подключении. Настроенный Home ID, который Tibber больше не возвращает, записывается в лог как предупреждение - неиспользуемые дома добавлять не обязательно.
- При желании выберите, какие поля live-feed загружать (мощность и временная метка включаются всегда).
- Необязательно: историческое потребление. Задайте количество наборов данных для часов, дней, недель, месяцев и лет (`0` отключает интервал). Очень большие запросы могут остаться без ответа от Tibber; для часов разумным значением является 48.
- Необязательно: историческая выработка (подача в сеть, включая доход). Использует те же значения количества интервалов, что и потребление. Имеет смысл только при наличии системы PV / договора на подачу энергии в сеть.
- Необязательно: история цен. Почасовые цены за последние 1-31 полных дней (по умолчанию 7), записываются один раз при запуске и повторно ежедневно сразу после полуночи, для домов с активным опросом цен.
- Сохраните настройки.

## Историческое потребление и выработка

Часы и дни обновляются раз в час, недели, месяцы и годы - раз в сутки после 01:00 по местному времени. Все настроенные интервалы загружаются один раз при запуске адаптера.

Если включено ежедневное историческое потребление, адаптер записывает `Homes.<HOME-ID>.Consumption.currentMonthConsumption`: потребление за текущий календарный месяц в `kWh`, просуммированное по ежедневным данным Tibber. Если настроено дней меньше, чем уже прошло в месяце, значение охватывает только эти дни.

Если включены данные о выработке, адаптер также записывает `Homes.<HOME-ID>.Production.currentMonthProduction` (кВт·ч) и `currentMonthProfit` по ежедневным данным о выработке, с тем же ограничением по количеству дней.

## Пожертвовать

<a href="https://www.paypal.com/donate/?hosted_button_id=F7NM9R2E2DUYS"><img src="https://raw.githubusercontent.com/Hombach/ioBroker.tibberlink/master/docu/bluePayPal.svg" height="40"></a>\
&#x20;Если вам понравился этот проект — или вы просто чувствуете себя щедрым, — подумайте о том, чтобы угостить меня пивом. За ваше здоровье! :beers:

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 7.5.1 (2026-12-10)

- (HombachC) CI: fail if the committed `build/` does not match a fresh build of `src/`
- (Schimi1983) calculator: states of removed channels (or channels moved to another home) are deleted on adapter start (#1014)
- (HombachC) calculator: skip channel cleanup and log a warning when CalculatorList is not an array, so a corrupted config cannot delete all channel states
- (Schimi1983) fewer object database requests: states that exist are remembered, so writing a state no longer checks its object every time (#1007)

### 7.5.0 (2026-12-05)

- (HombachC) BREAKING: unify timestamps - PricesToday/PricesTomorrow/PricesHistory.lastUpdate now ISO 8601 (UTC) instead of locale text (#1002, reported by Schimi1983)
- (HombachC) calculator BlockStartFullHour/BlockEndFullHour now use the text role; existing objects are updated on start (#1002)
- (HombachC) reduce Tibber API load: consumption/production statistics are now updated hourly (hour/day) and once a day (week/month/year) instead of every 15 minutes; all are still fetched on adapter start (#983)
- (HombachC) reviewed and trimmed user documentation to match current adapter behavior
- (HombachC) tests: official FlexCharts templates only use supported placeholders and render to a valid chart option
- (Schimi1983) calculator: output states are only written when the value changes (or the last command was not confirmed) instead of every 15 minutes - devices no longer get the same command again and again; the new option "Resend outputs on every run" keeps the old behaviour (#1008)
- (Schimi1983) fixed FlexCharts error "Cannot read properties of null (reading 'filter')" on adapter start with active calculator channels
- (HombachC) FlexCharts: skip generation without an error log when price data is not available yet

### 7.4.5 (2026-12-04)

- (HombachC) tomorrow's prices are now first requested at a random time between 13:01 and 13:04 (was 13:00-13:02), as asked by the Tibber API guide; the afternoon retry no longer runs in parallel to it
- (Schimi1983) local Pulse: new states under BridgeInfo (Bridge firmware, Wi-Fi signal, Tibber cloud connection, Pulse reachable) and a clear warning if the configured node ID is not paired with the Bridge
- (Schimi1983) local Pulse: Bridge metrics (PulseInfo) are read every 5 minutes instead of every minute - the Pulse only sends new metrics every 5 minutes
- (Schimi1983) fewer Tibber requests on adapter start: prices are fetched once instead of again 4-6 minutes later, and tomorrow's prices are not retried before 13:00 (they are not published yet)
- (HombachC) updated dependencies

### 7.4.4 (2026-12-02)

- (Schimi1983) live feed: connections are now closed when the adapter stops, reconnects are handled by tibber-api with backoff, and info.connection is only true when all live feeds are connected
- (Schimi1983) Tibber Data API (vehicles and chargers): requests now send the same User-Agent as the other Tibber connections
- (HombachC) updated dependencies

### 7.4.3 (2026-11-29)

- (HombachC) updated @iobroker/testing to 6.3.4
- (Schimi1983) fixed calculator channels not being calculated right after the adapter start
- (HombachC) local Pulse states now use the official ioBroker roles (e.g. value.power, value.energy.consumed); existing objects are updated once on start
- (HombachC) updated dependencies
- (Schimi1983) the User-Agent sent to Tibber now contains ioBroker and adapter version plus an anonymous installation id instead of parts of the API token, as required by Tibber
- (Schimi1983) calculator: all output states of a channel are created before the first calculation, and block states are removed when a channel no longer uses them

### Old Changes see CHANGELOG OLD

## License

MIT License

Copyright (c) 2023-2026 C.Hombach <tibberLink@homba.ch>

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
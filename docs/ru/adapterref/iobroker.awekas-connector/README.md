---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.awekas-connector/README.md
title: ioBroker.awekas-connector
hash: v/w6PLxtD2mscS9Q3k5CMDZBsJmHBlKVijGpBHzhFlk=
---
![Логотип](../../../en/adapterref/iobroker.awekas-connector/admin/awekas-weather-connector.png)

![NPM](https://nodei.co/npm/iobroker.awekas-connector.png?downloads=true)
![Тестирование и выпуск](https://github.com/awekas/ioBroker.awekas-connector/actions/workflows/test-and-release.yml/badge.svg?branch=main)

# ioBroker.awekas-connector

## Адаптер awekas-connector для ioBroker

Получение данных о погоде с вашей метеостанции AWEKAS

Этот адаптер разработан и поддерживается компанией AWEKAS GmbH, оператором метеосети AWEKAS ([www.awekas.at](https://www.awekas.at)).
Он считывает данные вашей собственной метеостанции из AWEKAS Stations API.

### Требования

- ioBroker js-controller 6.0.11 или новее, Admin 7.6.20 или новее, Node.js 22 или новее (автоматические тесты выполняются на 22, 24 и 26)
- метеостанция, зарегистрированная в AWEKAS; Stations API доступен бесплатно для каждой зарегистрированной станции
- необязательно: подписка **AWEKAS Stationsweb** (платная) - нужна только для значений прогноза; все остальные значения работают без нее

### Конфигурация

| Параметр         | Описание                                                                                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| API-ключ AWEKAS  | Ваш персональный API-ключ из <https://my.awekas.at>. Он хранится в зашифрованном виде и никогда не записывается в журнал.                                 |
| Интервал запроса | Секунды между двумя запросами. Минимум 60 с, по умолчанию 60 с.                                                                                           |
| Язык             | Язык текста прогноза и обозначения направления ветра. По умолчанию: системный язык ioBroker (de, en, es, it, fr, nl, pl; в остальных случаях английский). |

### Штаты

| Канал                             | Содержание                                                                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `info`                            | `connection` (API доступен), `error` (последняя ошибка API), `fetchdate`                                                               |
| `current`                         | текущие измерения (температура, влажность, давление, ветер, осадки, солнечная радиация, дополнительные датчики, качество воздуха, ...) |
| `day`                             | суточные минимальные и максимальные значения и их метки времени                                                                        |
| `forecast.day0` … `forecast.day5` | прогноз на сегодня и следующие пять дней (только при активной платной подписке AWEKAS Stationsweb)                                     |
| `station`                         | данные станции (местоположение, координаты, аппаратное и программное обеспечение, статус Stationsweb), обновляются раз в сутки         |

Значения, которые ваша станция не измеряет, остаются пустыми (`null`). Метки времени хранятся в миллисекундах (роль `value.time`).

### Добросовестное использование AWEKAS API

AWEKAS Stations API допускает 240 запросов в час и 2 запроса в секунду. Адаптер существенно не превышает эти ограничения и защищает серверы AWEKAS:

- никогда не выполняет более одного запроса одновременно и никогда не запрашивает данные чаще, чем раз в 60 секунд
- случайная задержка при запуске и разброс ±10 % во времени запросов, чтобы множество установок не обращались к серверу одновременно
- при ошибках соединения или сервера интервал увеличивается поэтапно (5, 10, 20, 40, макс. 60 мин)
- при превышении квоты адаптер ждет 15 минут; заголовок `Retry-After` учитывается
- при недействительном ключе или если AWEKAS сообщает, что доступ к API не активен, адаптер прекращает запросы до изменения настроек

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.2.2 (2026-11-25)

- (awekas) object tree is created also before the adapter is configured; start-up errors are logged
- (awekas) license holder and translations of the adapter title corrected
- (awekas) more specific state roles: precipitation today and last hour, wind gust, particulate matter, rain sensor, station model, end of the Stationsweb subscription
- (awekas) language names in the settings are translated, unused admin/words.js removed
- (awekas) no state updates after the adapter has been stopped
- (awekas) AWEKAS Plus has been discontinued and is no longer required: hint removed from README and settings, state `station.awekasplus` removed (kept if it has custom settings such as history)
- (awekas) README states that only the forecast needs a paid AWEKAS Stationsweb subscription

### 0.2.1 (2026-11-25)

- (awekas) requires admin >= 7.6.20
- (awekas) state roles of forecast values and 24h precipitation aligned with the ioBroker role catalogue
- (awekas) test dependencies are now provided by @iobroker/testing only

### 0.2.0 (2026-11-22)

- (awekas) requires js-controller >= 6.0.11, admin >= 7.6.17 and Node.js >= 22
- (awekas) development tooling updated (shared ioBroker ESLint config, release-script 5, testing 6), tests now also on Node.js 26

### 0.1.1 (2026-11-22)

- (awekas) translations of the settings page for Portuguese, Russian, Ukrainian and Chinese
- (awekas) releases are now published via npm trusted publishing (no npm token)

### 0.1.0 (2026-11-22)

- (awekas) complete rework: the adapter now starts correctly (adapter name matched io-package.json)
- (awekas) removed axios (was not declared as dependency) - uses built-in fetch, no runtime dependency besides adapter-core
- (awekas) API key stored encrypted, never logged - **please re-enter your API key in the adapter settings after the update**
- (awekas) configurable interval (min. 60 s), language selection
- (awekas) load protection for the AWEKAS API: jitter, back-off, Retry-After, stop on permanent errors
- (awekas) missing values no longer abort the update of all following states
- (awekas) states structured in channels `info`, `current`, `day`, `forecast.dayN`, `station` with proper roles
- (awekas) new: station data from station.php (once a day), value lists for condition and pressure tendency, Polish language
- (awekas) requires js-controller >= 5.0.19, admin >= 6.17.14, Node.js >= 20

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2023-2026 AWEKAS GmbH <mail@awekas.at> https://www.awekas.at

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
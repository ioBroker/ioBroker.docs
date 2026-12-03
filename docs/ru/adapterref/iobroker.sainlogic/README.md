---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sainlogic/README.md
title: ioBroker.sainlogic
hash: v61r9Vy25WFPOpx/CyWdHviNcp68vPrM4/vFn3eFH2I=
---
![Логотип](../../../en/adapterref/iobroker.sainlogic/admin/sainlogic.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.sainlogic.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.sainlogic.svg)
![Количество установок (последнее)](https://iobroker.live/badges/sainlogic-installed.svg)
![Количество установок (stable)](https://iobroker.live/badges/sainlogic-stable.svg)
![Известные уязвимости](https://snyk.io/test/github/phifogg/ioBroker.sainlogic/badge.svg)
![Тестирование и выпуск](https://github.com/phifogg/ioBroker.sainlogic/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.sainlogic

## адаптер sainlogic для ioBroker

Чтение данных с метеостанции на базе sainlogic

## Поддерживаемые устройства

По сути, подходит любое устройство на аппаратной платформе sainlogic; его прошивка обычно сообщает себя как 'EasyWeather Vx.x.x'.

Проверенные устройства:

1. ELV WS980Wifi
2. Eurochron EFWS2900 (только режим Listener)
3. Froggit WH400SE
4. Froggit DP1500 (только протокол Ecowitt)
5. Sainlogic WS3500 (только режим Listener)
6. Датчик влажности почвы WH51
7. Ecowitt GW1000
8. Froggit WH3000SE (только режим Listener)
9. Ecowitt WS3900A (режим Listener, протокол Ecowitt)

## Использование

Адаптер поддерживает два режима получения данных с вашей метеостанции:

- **Режим Listener**: метеостанция сама отправляет свои данные в адаптер (протокол WeatherUnderground или Ecowitt).
- **Режим Scheduler**: адаптер сам запрашивает данные у метеостанции с заданным интервалом (бинарный протокол WS980).

Оба режима могут быть активны одновременно.

В режиме Listener адаптер также поддерживает дополнительные датчики, которые передает ваша метеостанция, например, дополнительные каналы температуры и влажности, влажность почвы и EC почвы (WH51, WH52), обнаружение протечек, молнии, датчики PM2.5/CO2 и дождемеры. Пронумерованные каналы (например, `temp1` - `temp8`) создаются как отдельные каналы. Если у вас есть другой дополнительный датчик, создайте issue на GitHub и приложите строку данных, так как это помогает мне расширять функциональность.

### Режим Listener:

В последних версиях прошивки метеостанция поддерживает отправку данных на пользовательский сервер. Адаптер будет выполнять роль такого сервера. Настройка включает два шага:

#### Настройка метеостанции

Используйте приложение 'WS View' на мобильном устройстве для настройки метеостанции. Задайте следующие параметры пользовательского сервера:

- Server: IP-адрес или имя хоста вашего сервера ioBroker
- Path: любое значение, главное запомните его для настройки адаптера
  _Примечание:_ на некоторых станциях доказано, что работает добавление вопросительного знака в конце пути. На других станциях это не требуется. Лучше попробовать оба варианта.
- Port: любое число от 1024 до 65000 (по умолчанию 45000), должно быть уникальным и свободным в вашей системе ioBroker
- Station ID: не используется
  _Примечание:_ некоторые станции все равно требуют указания какого-либо значения
- Station Key: не используется
  _Примечание:_ некоторые станции все равно требуют указания какого-либо значения
- Protocol Type: WeatherUnderground или Ecowitt (должен совпадать с протоколом, выбранным в адаптере)
- Upload Interval: любое значение, поддерживаемое вашей метеостанцией

Протокол Ecowitt обычно передает больше полей (например, состояние батарей, дополнительные датчики), чем WeatherUnderground. Некоторые станции отправляют данные только по одному из двух протоколов, см. [Особенности отдельных станций](#station-specific-infos).

#### Настройка Listener

В настройках экземпляра выберите вкладку 'Listener' и задайте следующие параметры:

- Active: true
- IP: выберите IP-адрес вашего ioBroker, к которому сможет подключаться метеостанция (по умолчанию 0.0.0.0, что разрешает подключения с любых IP-адресов). Это важно в основном при наличии нескольких сетей, в остальных случаях подойдет значение по умолчанию
- Port: укажите тот же порт, что и в приложении WS View
- Path: укажите тот же путь, что и в приложении WS View
- Protocol: Wunderground или Ecowitt, такой же, как в приложении WS View
- Forward URL: если вы хотите переслать полученные данные другому получателю, можно указать дополнительный адрес. Например, вы можете получать данные в формате WU и при этом хотеть передавать их в WeatherUnderground.

_Примечание_: URL для пересылки должен заканчиваться вопросительным знаком (?). Пример: <https://weatherstation.wunderground.com/weatherstation/updateweatherstation.php>?

Сохраните настройки.
Listener запустится и будет ожидать входящие подключения. В зависимости от вашего интервала в журнале должно появиться сообщение ' Listener received update: ...' с данными.

### Режим Scheduler:

Если ваша метеостанция поддерживает запрос данных, вы можете настроить Scheduler на такой запрос. Используемый протокол основан на [документации WS980](https://github.com/RrPt/WS980).

#### Настройка Scheduler

В настройках экземпляра выберите вкладку 'Scheduler' и задайте следующие параметры:

- Active: true
- IP: укажите IP-адрес вашей метеостанции. Убедитесь, что IP-адрес фиксированный и не меняется
- Port: укажите порт для подключения (по умолчанию 45000)
- Interval: укажите интервал в секундах (рекомендуется не менее 10 секунд, чтобы не перегружать систему и сеть)
- Get ... : выберите, какие данные запрашивать (прошивка, текущие значения, максимальные/минимальные значения, суточные максимальные/минимальные значения)

Сохраните настройки.

Scheduler запустится и подключится к метеостанции после первого интервала. В журнале должно появиться сообщение вида 'Scheduler pulling for new data'. Если установить режим журнала debug, вы также увидите полученные строки данных.

Значения, которые станция передает как «нет значения» (все биты установлены, например, `0xffff`), отбрасываются (видно в журнале debug). Значения вне правдоподобного диапазона отбрасываются и записываются в журнал как предупреждение.

### Шлюз (водяной таймер WFC01)

Если вы используете шлюз Ecowitt с водяными таймерами WFC01, укажите IP-адрес шлюза как 'Gateway IP Address' на вкладке 'Scheduler'. Шлюз опрашивается с интервалом Scheduler, поэтому Scheduler должен быть включен. Каждое устройство создается как канал `gateway.<device id>` со значениями состояния, расхода и расхода воды. Точки данных доступны только для чтения.

### Единицы

На вкладке 'Unit Settings' можно выбрать единицы отображения для осадков (мм, дюймы), температуры (°C, °F), давления (гПа, inHg, мм рт. ст.), скорости ветра (км/ч, mph, м/с, узлы, fpm) и солнечной радиации (лк, Вт/м²). При смене единицы существующие точки данных и их текущие значения пересчитываются.

## Особенности отдельных станций

### Froggit DP1500

Похоже, эта станция не отправляет никаких данных при выборе WeatherUnderground в качестве протокола. С Ecowitt она работает корректно.

### Eurochron EFWS2900

Станция не отвечает на команды Scheduler, поэтому поддерживается только режим Listener.

### Sainlogic WS3500

Станция не отвечает на команды Scheduler, поэтому поддерживается только режим Listener.

## Кредиты

Благодарности:
lemuba, StrathCole, Glasfaser, Latzi: за неустанное тестирование моих багов :)
Lisa за ее [код для перевода градусов направления ветра в румб](https://www.programmieraufgaben.ch/aufgabe/windrichtung-bestimmen/ibbn2e7d)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.6.0 (2026-11-30)
- Updated binary-parser to 3.0.0; Node.js 22.12 or newer is required now
- Listener: values the station reports as -9999 for sensors that are not connected are discarded instead of producing warnings on every update (#171)

### 1.5.0 (2026-11-28)
- Fixed values being rejected as out of range when a non-default display unit is used (e.g. temperatures above 80 °F, wind speeds above 1000 fpm). Limits are now converted to the display unit and updated on existing datapoints, also when the unit setting is changed
- Scheduler: values the station reports as "no value" (e.g. UV raw 0xffff) are discarded
- Tightened plausibility limits for UV raw and solar radiation, added limits for 24h rain, yearly piezo rain, total rain and VPD
- New datapoints are created with the configured display unit right away
- mmHg can now be selected as pressure unit; inHg is shown with 2 decimals
- Fixed names of event and hourly rain datapoints
- Removed the unused UV unit setting
- Type checking (tsc) is now part of CI

### 1.4.0 (2026-11-28)
- #379 Added WS3900A Ecowitt listener fields: rain of the last 24h (last24hrain), VPD, console battery voltage, heap and interval
- Added heat index (heatindex) to current and max values in scheduler mode
- Fixed missing scheduler values: time of daily max UV index (uvi_time) and daily min relative pressure
- Fixed rain display in inches: values are now shown with 2 decimals; small amounts were previously rounded to 0
- Fixed swapped units of the water leak distance (depth_ch, now mm) and the leak sensor battery (ldsbatt, now V). Existing datapoints are corrected automatically
- water_action (WFC01 gateway) is now read-only: writing was never implemented and had no effect. Existing datapoints are switched to read-only automatically
- Temperature unit changes are now also applied to numbered channels (e.g. temp1 - temp8)
- Listener: ignores invalid forward URLs instead of failing, no longer forwards internal fields, limits request size to 1 MB and shuts down cleanly
- Scheduler: handles responses split over several TCP packets, adds a 10 s connection timeout and no longer queries a gateway when no gateway address is set
- Improved stability: fewer database lookups per update, no more errors for unknown fields, failed gateway requests are logged instead of crashing
- Updated dependencies

### 1.3.0 (2026-11-10)
- #331 Added WH51 raw soil moisture AD values (soilad1 - soilad16)
- #319 Added WH52 / DP110 soil sensor (moisture, temperature, EC, AD values, battery)
- Added WN20 rain gauge battery voltage (wn20batt)
- Fixed channel numbers 10 and higher being mapped to the wrong channel (e.g. soilmoisture12 overwrote channel 2)
- Restored automated npm deploy via trusted publishing
- Updated @iobroker/testing to 6.3.1

### 1.2.12 (2026-11-02)
- #374 Change type if info
- Dependabot updates

## License

MIT License

Copyright (c) 2025-2026 Fogg <foggch@gmail.com>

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
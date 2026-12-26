---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.vis-2-widgets-weather-and-heating/README.md
title: ioBroker.vis-2-widgets-weather-and-heating
hash: wNIUApsdGRJtByCyTDHHFXYU6uon/e4zbg4rC7HlT/I=
---
![Количество установок](https://iobroker.live/badges/vis-2-widgets-weather-and-heating-stable.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.vis-2-widgets-weather-and-heating.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.vis-2-widgets-weather-and-heating.svg)
![Известные уязвимости](https://snyk.io/test/github/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating/badge.svg)
![GitHub Actions](https://github.com/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.vis-2-widgets-weather-and-heating.png?downloads=true)
![node-lts](https://img.shields.io/node/v-lts/iobroker.vis-2-widgets-weather-and-heating?style=flat-square)
![Статус зависимостей Libraries.io для последнего релиза](https://img.shields.io/librariesio/release/npm/iobroker.vis-2-widgets-weather-and-heating?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?style=flat-square)
![Размер репозитория GitHub](https://img.shields.io/github/repo-size/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![Активность коммитов на GitHub](https://img.shields.io/github/commit-activity/m/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)

<img src="admin/vis-2-widgets-weather-and-heating.png" alt="logo" width="200"/>

# ioBroker.vis-2-widgets-weather-and-heating

**Если вам понравилось, пожалуйста, рассмотрите возможность пожертвования:**

[![PayPal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/donate/?hosted_button_id=34ESBMJ932QZC)

## Виджеты погоды

### Погода

![Виджет погоды](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-weather.png)

Отображает прогноз погоды в виде графика для DasWetter.com, weatherunderground или Brightsky. Выберите соответствующий экземпляр адаптера в настройках виджета. Почасовые осадки отображаются в мм/ч, а суточные - в мм.

### День погоды

![Виджет дня погоды](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-weatherday.png)

Показывает доступные поля суточного прогноза погоды для выбранного адаптера погоды. Значки и отображаемые значения можно настроить в настройках виджета.

### Погода Meteored

![Виджет погоды Meteored](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-WeatherMeteored.png)

Встраивает виджет погоды, созданный на [METEORED](https://www.daswetter.com/users/widget). Введите ID виджета в настройках и добавьте домен VIS в белый список в настройках METEORED.

## Виджеты графиков

### Общий EChart

![Виджет общего EChart](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-echart.png)

Отображает пользовательские данные графика из точек данных ioBroker. OID может предоставлять пары ключ/значение, например:

```json
[{"year":"2008","value":7000},{"year":"2009","value":2309000},{"year":"2010","value":4445000}]
```

Виджет также может вычислять и отображать разницу значений. Он включает автоматические корректировки данных для адаптеров `sbfspot` и `ebus`.

### Двухнедельная столбчатая диаграмма аналитики источников

![Двухнедельная столбчатая диаграмма аналитики источников](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-SourceAnalytics2WeeksBarGraph.png)

Сравнивает ежедневные значения текущей недели со значениями предыдущей недели. Поддерживает настраиваемые заголовки, цвета, единицы измерения, легенды, количество десятичных знаков и настройки оси Y.

## Виджеты отопления

Эти виджеты основаны на [проекте HeatingControl VIS от Pittini](https://github.com/Pittini/iobroker-heatingcontrol-vis) и предоставляют аналогичные элементы управления для VIS-2.

### Обзор номера

![Обзор комнат с отоплением](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingRoomsOverview.png)

Отображает обзор настроенных комнат с отоплением и их текущие значения.

### График времени отопления

![Расписание отопления по времени](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-heatingtimeschedule.png)

Предоставляет наглядное недельное расписание для настройки периодов отопления и активного времени.

### Общие параметры

![Общие параметры отопления](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingGeneralParams.png)

Отображает и управляет общими параметрами HeatingControl, такими как присутствие, отпуск, гости, режим праздников и режим камина.

### Комната

![Комната с отоплением](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingRoom.png)

Показывает целевую температуру комнаты и состояние отопления. Виджет также может отображать положение клапана и состояние батареи.

### Параметры профиля комнаты

![Параметры профиля комнаты с отоплением](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingRoomProfileParams.png)

Отображает и редактирует параметры профиля для отдельной комнаты с отоплением.

### Обзор состояния окна

![Обзор состояния окон с отоплением](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingWindowStatusOverview.png)

Предоставляет обзор открытых и закрытых окон, относящихся к настроенной системе отопления.

### Выбор комнаты

![Выбор комнаты](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-RoomSelector.png)

Предоставляет компактный элемент выбора комнаты для HeatingControl. Доступные комнаты и выбранная комната читаются из настроенных точек данных и записываются в них.

## Виджет уведомлений

### Сообщить арендодателю

![Виджет «Сообщить арендодателю»](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-InformMyLandlord.png)

Отправляет приоритетное сообщение через Email, Telegram, WhatsApp CallMeBot, Signal CallMeBot или Pushbullet. Настройте соответствующий экземпляр адаптера и получателя в настройках адаптера. Pushbullet подтверждает отправку адаптеру, а не доставку получателю.

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 1.7.0 (2026-12-25)
* (copilot) #298: Y-axis lines and gridlines are configurable, zero-precipitation values remain visible, and the legend can be hidden.
* (copilot) #299: Added Brightsky support to the weather chart and day widget with automatic forecast OID mapping.

### 1.6.1 (2026-12-23)
* (@GermanBluefox) Migrated to React 19 and vis-2@2.20.x (vis-2 >= 2.20.0 is required now)
* (@GermanBluefox) Adapted MUI Grid of WeatherDay and HeatingTimeSchedule widgets to MUI v9 (`size`, `sx`)
* (René) new widget Room Selector added
* (René) dependencies updated
* (René) bug fix testing

### 1.5.0 (2026-09-13)
* (René) new widget "inform landloard" added, to send messages to landlord
* (René) dependencies updated

### 1.4.3 (2026-07-05)
* (René) dependencies updated

### 1.4.2 (2026-06-05)
* (René) see #264: decimal places for temperature values can now be configured in weather day widget 
* (René) decimal places for Y axis can now be configured in SourceAnalytics bar graph widget 
* (René) #263: bug fix to switch color for datepicker in dark mode

## License
The MIT License (MIT)

Copyright (c) 2024-2026  rg-engineering <info@rg-engineering.eu>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
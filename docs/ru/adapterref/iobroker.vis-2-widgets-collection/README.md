---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.vis-2-widgets-collection/README.md
title: Набор виджетов для ioBroker.vis 2.0
hash: QT/YJjU3orQtSINKK6pJ+V2v/BZTeBku0mitJBfcKjo=
---
![Логотип](../../../en/adapterref/iobroker.vis-2-widgets-collection/admin/vis-2-widgets-collection.png)

![Количество установок](https://iobroker.live/badges/vis-2-widgets-collection-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.vis-2-widgets-collection.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.vis-2-widgets-collection.svg)
![NPM](https://nodei.co/npm/iobroker.vis-2-widgets-collection.png?downloads=true)

# Набор виджетов для ioBroker.vis 2.0

<h2 align="center">Widgets for ioBroker.vis 2.0</h2>

📖 **[Дополнительная документация на GitHub Wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki)**

## Виджеты

### Состояние

<img src="/img/collection-state.png" height="150">

### ButtonGroup

<img src="/img/collection-button-group.png" height="150">

### Ползунок

<img src="/img/collection-slider.png" height="150">

### Вход

<img src="/img/collection-input.png" height="150">

### Выключатель

<img src="/img/collection-switch.png" height="150">

### Флажок

<img src="/img/collection-checkbox.png" height="150">

### Диалог

<img src="/img/collection-dialog.png" height="150">

### Выбирать

<img src="/img/collection-select.png" height="150">

### РадиоГруппа

<img src="/img/collection-radio-group.png" height="150">

### Измерять

<img src="/img/collection-gauge.png" height="150">

### Свет

<img src="/img/collection-light.png" height="150">

### JsonTable

<img src="/img/collection-json-table.png" height="150">

### ECharts

<img src="/img/collection-echarts.png" height="150">

### Обогрев

<img src="/src-widgets/documentation/img/collection-heating-widgets.png" width="700">

Виджеты термостата комнаты, Обзор комнаты, Напольное отопление, Сервисные сообщения, Статус устройства, Boost, Отпуск и История: [Виджеты отопления в вики](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-Heating-Overview)
([Немецкий](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-Heating-Overview)).

### Дата и время

<img src="/src-widgets/documentation/img/collection-datetime-widgets.png" width="700">

Часы и вид дня, Кольцо дня, Точки во времени, Мировое время, Будильник, Период, Календарь и Солнце и Луна: [Виджеты даты и времени в вики](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-DateTime-Overview)
([Немецкий](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-DateTime-Overview)).

### Дом

<img src="/src-widgets/documentation/img/collection-house-widgets.png" width="700">

Дом, Комната, Входная дверь, Спокойной ночи, След освещения, Всё еще открыто и Сад: [Виджеты дома в вики](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-House-Widgets)
([Немецкий](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-House-Widgets)).

---

## Примечания

### ИИ-помощник

Искусственный интеллект-помощник редактора vis-2 (и внешних клиентов MCP, таких как Claude Desktop) может создавать представления с виджетами коллекций и изменять их тему; присваивать имя набору. `vis-2-widgets-collection` по вашему запросу. Сама коллекция не содержит ИИ. Доступ, примеры подсказок, шаблоны и ограничения: [помощник ИИ в вики](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-AI-Assistant) ( [Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-AI-Assistant) ).

### ECharts: значения из строк

Теперь графики с состояниями, представленными строковыми значениями, отображаются корректно: `'23.5'`, `'23.5 °C'`, `'23,5'` и `'true'` /`'false'` Все данные считываются как числа на одном и том же устройстве ввода, используемом всеми источниками значений (запись, серии JSON, столбцы таблиц, разделительные линии). Текст, не содержащий чисел, отображается как пробел, а не как имитированная нулевая строка. Одно замечание для ввода в немецком стиле: если строка содержит точку, она считывается как точечно-десятичный разделитель — разделитель тысяч, как в `'1.234,5'` Не будет поездки туда и обратно.

**Агрегация истории по строковым состояниям** : агрегаты на стороне сервера (`average`, `max` Возможно, строковые значения не сохраняются. До подтверждения работоспособности на реальном сервере настраивайте строковые OID с помощью... `none` или `onchange` агрегация, благодаря которой исходные строки попадают в диаграмму — система обработки данных считывает их оттуда.

---

## Changelog

### 3.6.2 (2026-12-17)

- (steiger04) A long smoke alarm message can be read to its end in the house widgets
- (steiger04) The house setup names everything that is still missing for a device

### 3.6.1 (2026-12-17)

- (steiger04) The house widgets say that everything is off only after every garden valve has answered
- (steiger04) The house widgets notice a stuck valve on every screen, even after a second stop
- (steiger04) Small fixes in the house widgets

### 3.6.0 (2026-12-17)

- (steiger04) Seven new house widgets: house, room, front door, good night, light trace, still open and garden
- (steiger04) One window sets up the rooms and devices for all house widgets and searches for devices
- (steiger04) The vis-2 AI assistant can build the house widgets if you name the set `vis-2-widgets-collection-house`
- (steiger04) The configurators keep unsaved changes if vis-2 closes their window
- (steiger04) Small fixes in the heating and the time and date widgets

### 3.5.2 (2026-12-14)

- (steiger04) The colon of the clocks now sits in the middle of the digits
- (steiger04) The colon of the day view, the day ring and the world clock can blink at three speeds

### 3.5.1 (2026-12-13)

- (steiger04) Same content as 3.5.0, whose release build failed before it reached npm

## License

The MIT License (MIT)

Copyright (c) 2026 Steiger04 <steiger04@posteo.de>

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
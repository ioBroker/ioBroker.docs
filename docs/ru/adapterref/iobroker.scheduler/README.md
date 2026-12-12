---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.scheduler/README.md
title: Адаптер планировщика ioBroker
hash: Nglcpm9lm7eUBrVZnmX9QCrhor7k/UPkZJeIfWd6Ivo=
---
![Логотип](../../../en/adapterref/iobroker.scheduler/admin/scheduler.png)

![Количество установок](https://iobroker.live/badges/scheduler-stable.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.scheduler.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.scheduler.svg)
![NPM](https://nodei.co/npm/iobroker.scheduler.png?downloads=true)

# Адаптер Scheduler для ioBroker

**Этот адаптер использует библиотеки Sentry для автоматической отправки исключений и ошибок кода разработчикам.**
Подробнее и информацию о том, как отключить отправку ошибок, см. в [документации по плагину Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!
Отправка ошибок в Sentry используется начиная с js-controller 3.0.

Этот адаптер предназначен для управления устройствами по расписанию. Например, управление отоплением или поливом.

Вы можете создавать профили с разным приоритетом: обычный (например, рабочие дни), высокий (например, выходные) и наивысший (например, для праздников).
Профиль с более высоким приоритетом перекрывает другие профили.

Для каждого профиля создаётся переменная active.
Однако пользователь может выбрать собственную переменную активации, например, для управления праздниками.

Пользователь должен добавлять устройства в профиль, и все устройства в профиле получают одно и то же значение.

Этот адаптер имеет виджет для vis2.

![Скриншот](../../../en/adapterref/iobroker.scheduler/img/scheduler.png)

Два виджета в тёмном представлении vis-2: уставка отопления и положение жалюзи на выходных. Каждый столбец соответствует одному часу и задаётся перетаскиванием. Справа выбираются дни недели и праздники профиля.

![Виджет vis-2, тёмная тема](../../../en/adapterref/iobroker.scheduler/img/vis2-widget-dark.png)

## Типы профилей и точки данных

Тип профиля определяет, какие точки данных можно в него добавлять и какое значение в них записывается.

| Тип                                   | Необходимая точка данных         | Записываемое значение                                                                         |
| ------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------- |
| Процент                               | `number` с `min` и `max`         | Значение масштабируется линейно между `min` и `max`: `min + round((max - min) * value / 100)` |
| Процент                               | единица измерения `%`            | Значение 0-100 без изменений                                                                  |
| Температура                           | `number`                         | Значение без изменений                                                                        |
| Вкл/Выкл                              | `boolean`                        | `true` или `false`                                                                            |
| Обычай                                | `number`                         | Значение без изменений                                                                        |
| Пользовательский, со списком значений | `number`, `string` или `boolean` | Значение выбранного пункта, преобразованное к типу точки данных                               |

Точки данных с `common.type` `mixed` принимаются для всех типов.
В диалоге выбора точек данных предлагаются только те точки данных, которые соответствуют типу профиля.
Не устанавливайте `common.type` точки данных в `custom`: это не допустимый тип ioBroker, используйте `number`.

## Значения: собственный диапазон и список значений

Профили типа Temperature и Custom имеют карточку **Values**:

- **Собственный диапазон** (min, max, step): заменяет диапазон столбцов, который в противном случае берётся из `min`/`max` первой точки данных (для Custom также из её `states`), либо составляет 0-28° для Temperature и 0-100 для Custom.
  Например, 30-60° для горячей воды. Пустые поля сохраняют автоматическое значение.
- **Список значений** (только для Custom): вместо числа столбцы выбирают один из пунктов. Каждый пункт имеет метку и
  либо фиксированное значение, либо состояние:
  - Фиксированное значение записывается как текст и преобразуется к типу точки данных: число для `number`,
    `true` для `true`/`1`/`on` и `false` в остальных случаях для `boolean`, текст для `string`.
    Например, `"on"`/`"off"` для устройства, которое ожидает текст, или уровни 0-3 вентиляции.
  - Состояние: записывается его текущее значение, например, комфортная и экономичная температура, которые меняются в vis.
    Если состояние меняется, пока его пункт активен, новое значение записывается сразу.

Виджет vis-2 и веб-компонент показывают метки списка значений у столбцов.

## Веб-компоненты

Адаптер также предоставляет представление профиля как веб-компонент (`common.webComponents`, `@iobroker/web-components`), чтобы
его могли показывать Aura, `ioBroker.devices`, admin и любой другой хост. vis-2 по-прежнему показывает собственный виджет.

| Ярлык                   | Шоу                                                                            |
| ----------------------- | ------------------------------------------------------------------------------ |
| `iob-scheduler-profile` | Один профиль: столбец на каждый интервал суток, дни недели и признак праздника |

Настройки:

- **Profile** - состояние профиля, например, `scheduler.0.Heating.Living room_active`; экземпляр определяется по ID
- **Title** - отображается над профилем, ничего, если пусто
- **Только для чтения**
- **Скрыть дни недели**

Перетащите столбец вверх или вниз, чтобы задать его значение, или проведите через несколько столбцов, чтобы задать их все. Нажмите на время под столбцом, чтобы выбрать его: изменение тогда применится ко всем выбранным интервалам. Интервалы вкл/выкл переключаются нажатием.

Веб-компонент не может записывать объекты, поэтому он отправляет свои изменения экземпляру сообщением `setProfile`
(`{ id, intervals?, dow?, holiday? }`), которое записывает их в объект экземпляра от имени пользователя текущего подключения. Для этого экземпляр должен быть запущен, и он перезапускается после каждого изменения, как и после сохранения настроек в admin.

## Сообщения для скриптов и агентов искусственного интеллекта.

Сообщение `help` (`sendTo('scheduler.0', 'help', {}, result => ...)`) возвращает описание профилей, их состояний и сообщение `setProfile`, написанное для ИИ-агентов (например, pi-agent) и авторов скриптов. Ответ `{ help, commands }` также перечисляет все команды, каждая с `write: true`, если она что-то меняет.

admin отправляет каждому экземпляру сообщение `getStateUsages`, чтобы узнать, какие состояния используют его профили (точки данных, состояния активации, списки значений и состояние праздника), и показывает это в браузере объектов.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 2.3.1 (2026-12-11)
* (@GermanBluefox) Added: admin shows which profiles use a state (message `getStateUsages`); its link opens the profile in the settings

### 2.3.0 (2026-11-19)
* (@GermanBluefox) Added the message "help": a description of the profiles and of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 2.2.0 (2026-11-12)
* (@GermanBluefox) The adapter declares the versions it needs: js-controller 6.0.11 and admin 7.6.20 or newer. It cannot be installed from GitHub, because the build is not part of the repository
* (@GermanBluefox) Fixed profiles of type Custom: the adapter rejected the data points accepted by admin and did not write the value. Documented which data points every profile type needs (#448)
* (@GermanBluefox) The configuration explains itself: a help dialog (question mark above the bars) describes profiles, intervals, days, holidays, priority, types, activation state and the advanced options. The type, the priority, the activation state and the advanced options show a short hint, and a data point of the wrong type tells which data point the profile type needs
* (@GermanBluefox) The configuration is animated: folders open and close, the menu symbol turns into an arrow, the trash can opens its lid, the clock of a profile turns on hover, new data points pop in, the days of week bounce and the line of the current time breathes. No animation runs if the system asks for less motion
* (@GermanBluefox) Fixed: the values of a profile changed every time the configuration was opened, if the first data point has its own `min`/`max` (#309)
* (@GermanBluefox) Temperature and Custom profiles can have their own range of the bars, e.g. 30-60° for hot water (#308)
* (@GermanBluefox) Custom profiles can have a value list: the bars choose an entry, which writes a fixed value (also text like `"on"`/`"off"`) or the value of a state, e.g. a comfort temperature changed in vis (#268, #181, #33)
* (@GermanBluefox) Added the Ukrainian title and description, the Sentry notice and the dependabot entries of all frontend packages

### 2.1.1 (2026-11-09)
* (@GermanBluefox) Web component: the holiday button shows its whole name, and decimal values follow the number format of the system

### 2.1.0 (2026-11-08)
* (@GermanBluefox) Added the web component `iob-scheduler-profile` for Aura and other hosts (`common.webComponents`); it saves its changes through the new message `setProfile`

## License
The MIT License (MIT)

Copyright (c) 2021-2026 bluefox <dogafox@gmail.com>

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
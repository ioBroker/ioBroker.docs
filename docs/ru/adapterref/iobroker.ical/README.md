---
BADGE-Number of Installations: https://iobroker.live/badges/ical-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ical.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.ical/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/ical/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ical.svg
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ical/README.md
title: адаптер ioBroker iCal
hash: +9cMZ9aQ7VEv/L8Vo1hGJpdHuvRWhAKAf6xGzxoeH0k=
---
![Логотип](../../../en/adapterref/iobroker.ical/ical.png)

# Адаптер iCal для ioBroker

Этот адаптер читает ваши календари (например, из Google, Apple, Outlook или Nextcloud) и делает с ними две вещи:

- **Показ событий:** списки ближайших событий для визуализации и для скриптов
- **Переключение по событиям:** состояния, которые `true`, пока выполняется определенное событие, например «Отпуск»

Адаптер только читает данные. Он не может создавать или изменять события.

## Быстрый старт

1. Скопируйте адрес вашего календаря, см. [Поиск адреса вашего календаря](#find-the-address-of-your-calendar).
2. Откройте настройки адаптера, добавьте строку на вкладке **Календари** и введите адрес в поле «URL календаря или имя файла». Имя пользователя и пароль нужны только в том случае, если для календаря требуется вход. Удалите пример календаря `http://11111.ics`.
3. Сохраните настройки. Через некоторое время события появятся в `ical.0.data`, а `ical.0.info.connection` будет `true`.

## Поиск адреса вашего календаря

Адаптеру нужна ссылка на файл календаря в формате «iCal» (`.ics`). Ссылка на обычный просмотр календаря в браузере не подходит.

> **Эти адреса являются секретными:** любой, кто знает ссылку, может прочитать ваши события. Ссылка также может попасть в журнал ioBroker. Удалите ее перед тем, как делиться журналом.

### Календарь Google

1. Откройте [Google Календарь](https://calendar.google.com) на компьютере и откройте **Настройки** значком шестеренки.
2. Выберите календарь слева в разделе «Настройки моих календарей» и нажмите **Интегрировать календарь**.
3. Скопируйте ссылку под пунктом **Секретный адрес в формате iCal**. Имя пользователя и пароль в адаптере оставьте пустыми.

Если секретного адреса нет для рабочей или учебной учетной записи, значит, администратор отключил возможность публикации.

### Apple iCloud

1. Откройте [icloud.com/calendar](https://www.icloud.com/calendar) и откройте информацию о календаре в боковой панели.
2. Включите **Публичный календарь** и скопируйте ссылку.

Ссылка начинается с `webcal://` и может использоваться как есть. Лучше создать отдельный календарь для ioBroker, так как любой, у кого есть ссылка, может прочитать все события этого календаря.

### Outlook.com и Microsoft 365

1. Откройте Outlook в браузере, выберите **Календарь**, а затем в **Настройках** пункт **Общие календари**.
2. Выберите календарь и видимые данные в разделе **Опубликовать календарь** и нажмите **Опубликовать**.
3. Скопируйте ссылку **ICS**, а не HTML-ссылку.

В организациях администратор может отключить эту функцию.

### Nextcloud

1. Нажмите карандаш (**Изменить календарь**) рядом с календарем в приложении «Календарь».
2. Щелкните правой кнопкой по пункту **Экспорт** и скопируйте ссылку. Она выглядит так: `https://<DOMAIN>/remote.php/dav/calendars/<USER>/<CALENDAR>/?export`. Важен `?export` в конце.
3. Также введите имя пользователя и пароль в адаптер. Лучше создать отдельный пароль приложения в Nextcloud в разделе «Настройки» → «Безопасность». Он нужен, если включена двухфакторная аутентификация.

### ownCloud

Ссылка имеет ту же структуру, что и в Nextcloud: `https://<DOMAIN>/remote.php/dav/calendars/<USER>/<CALENDAR>?export`. Имя пользователя и пароль тоже обязательны.

### Baïkal

Добавьте `?export&accept=ical` к адресу календаря, например `https://<SERVER>/baikal/cal.php/calendars/<USER>/<CALENDAR>?export&accept=ical`. Если вход не работает, измените «Тип аутентификации WebDAV» с `DIGEST` на `BASIC` в «Настройках» Baïkal.

### Локальный файл

Вместо адреса можно указать полный путь к файлу `.ics`, например `/opt/iobroker/calendar.ics`. Файл должен находиться на компьютере, на котором работает адаптер (при Docker - внутри контейнера). Также можно загрузить файл в папку `ical.0` на вкладке **Файлы** администратора и указать только имя файла, например `calendar.ics`.

## Настройки

### Параметры

| Параметр                                | Значение                                                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Интервал опроса                         | Как часто календари загружаются, см. [Когда читаются календари?](#when-are-the-calendars-read)                            |
| Дни вперед                              | События показываются и учитываются на это количество дней вперед. `0` = только сегодня                                    |
| Прошедшие дни                           | Прошедшие события остаются видимыми на это количество дней. `0` = событие исчезает сразу после окончания                  |
| Не учитывать регистр при поиске событий | «отпуск» также находит «Отпуск»                                                                                           |
| Точное совпадение при поиске событий    | Название события в календаре должно точно совпадать с заданным именем. Иначе достаточно, чтобы название содержало это имя |

### Настройки HTML

Эти настройки определяют, как выглядят события в `data.html`, `data.text` и в поле `date` объекта `data.table`.

| Параметр                                          | Значение                                                                                                                                       |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Язык                                              | Язык текстов вроде «Сегодня» или «Завтра»                                                                                                      |
| Заменять 00:00 на                                 | Текст, который показывается вместо времени для событий на весь день, например «весь день». При пробеле время не выводится                      |
| Цвет HTML по умолчанию                            | Цвет всех событий, которые не имеют другого цвета                                                                                              |
| Дополнять дату нулем '0'                          | `03.01.` вместо `3.1.`                                                                                                                         |
| Заменять даты словами                             | «Сегодня» или «Завтра» вместо даты. Текущие события показывают оставшееся время                                                                |
| Раскрасить HTML                                   | События сегодня красные, завтра оранжевые, послезавтра желтые                                                                                  |
| У каждого календаря свой цвет                     | Заголовок имеет цвет календаря. Работает только вместе с «Раскрасить HTML»                                                                     |
| Скрыть начало и конец событий                     | Все события считаются событиями на весь день. **Примечание:** это также влияет на настроенные события, поэтому `now` будет `true` на весь день |
| Скрыть год                                        | `03.01.` вместо `03.01.2027`                                                                                                                   |
| Добавлять стрелку для начавшихся событий          | Текущие события показывают стрелку и время окончания. Работает только без «Заменять даты словами»                                              |
| Использовать цвет события для рамки, если он есть | Цветная рамка перед каждым событием в цвете события или календаря                                                                              |

### Календари

| Столбец                     | Значение                                                                |
| --------------------------- | ----------------------------------------------------------------------- |
| Имя                         | Любое имя, оно используется в `data.table` и в CSS-классах              |
| URL календаря или имя файла | См. [Поиск адреса вашего календаря](#find-the-address-of-your-calendar) |
| Имя пользователя, пароль    | Только если для календаря требуется вход в систему                      |
| Игнорировать ошибки SSL     | Только для собственного сервера с самоподписанным сертификатом          |
| Цвет                        | См. «Каждый календарь имеет свой цвет»                                  |
| Фильтр                      | Скрыть события, см. [Фильтр](#filter)                                   |

«Использовать пользовательский user agent» требуется только в том случае, если сервер отклоняет адаптер, но не браузер.

### События

См. [Переключение с событиями](#switch-with-events).

## Штаты

| Состояние                                                 | Содержание                                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `data.html`                                               | Список событий для визуализации. Используйте виджет «String (unescaped)» в VIS                   |
| `data.text`                                               | Список событий в виде простого текста, по одной строке на каждое событие с его местом проведения |
| `data.table`                                              | Список событий в формате JSON для табличных виджетов и скриптов                                  |
| `data.count`, `data.countTomorrow`, `data.countYesterday` | Количество событий сегодня, завтра и вчера                                                       |
| `events.*`                                                | Состояние настроенных событий                                                                    |
| `info.connection`                                         | `true`, если все календари были успешно прочитаны                                                |
| `control.refresh`                                         | Кнопка для немедленного чтения календарей                                                        |

Наиболее важные поля в `data.table`:

| Поле                    | Содержание                               |
| ----------------------- | ---------------------------------------- |
| `date`                  | Дата и время, как настроено в параметрах |
| `event`                 | Заголовок                                |
| `location`              | Расположение                             |
| `_section`              | Описание                                 |
| `_date`, `_end`         | Начало и конец (UTC)                     |
| `_allDay`               | `true` для событий на весь день          |
| `_calName`, `_calColor` | Название и цвет календаря                |

Пример для адаптера JavaScript, который выводит в лог следующее событие:

```javascript
const events = JSON.parse(getState('ical.0.data.table').val);
const next = events.find(event => new Date(event._date) > new Date());
if (next) {
    log(`${next.event}, ${formatDate(new Date(next._date), 'DD.MM. hh:mm')}, location: ${next.location}`);
}
```

## Переключение с событиями

На вкладке **Events** вы определяете, какие события календаря важны для ioBroker. Адаптер ищет указанное название в заголовках всех событий календаря. Таким образом, «Vacation» найдёт также «Vacation parents». Если это нежелательно, включите «Exact Match for event-search».

Для каждого настроенного события существуют следующие состояния:

| Состояние                   | `true`, если                                                                                                |
| --------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `events.0.now.Vacation`     | событие происходит прямо сейчас                                                                             |
| `events.0.later.Vacation`   | событие начинается позже сегодня                                                                            |
| `events.0.today.Vacation`   | событие происходит сегодня и еще не закончилось. Если «Past days» больше 0, оно остается `true` до полуночи |
| `events.1.Vacation`         | событие происходит завтра                                                                                   |
| `events.2.Vacation` и далее | событие произойдёт через 2 дня, вплоть до последнего дня предпросмотра                                      |

Пробелы и некоторые специальные символы в названии в состоянии опускаются.

| Столбец        | Значение                                                                                                                                |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Имя            | Текст, который нужно искать в заголовке                                                                                                 |
| Активный       | Оцениваются только активные события                                                                                                     |
| ID набора      | Необязательно: одно из ваших собственных состояний, которое записывается при начале и окончании события                                 |
| ON, OFF        | Значения, которые записываются в это состояние в начале и в конце, например `true` и `false` или `21` и `18`. Пожалуйста, заполните оба |
| Установить Ack | Выключено: значение является командой, например, переключает лампу. Включено: значение сохраняется только как статус                    |
| Отображать     | Выключено: событие только оценивается и не входит в списки                                                                              |

**Пример:** Отопление должно поддерживать 17 °C во время отпуска и 21 °C после него. Название `Vacation`, Active включено, в «Set ID» выберите целевую температуру, ON `17`, OFF `21`, Set Ack выключено.

## Когда читаются календари?

Адаптер работает постоянно. Он загружает календари после своего запуска, а затем с настроенным **интервалом опроса** (от 5 до 1440 минут, по умолчанию 30). Фиксированного времени нет, и добавляется небольшая случайная задержка. Поэтому не все установки обращаются к серверам календарей одновременно. Если календарь не удалось прочитать, адаптер использует последние известные события и повторяет попытку не позднее чем через 30 минут.

События не зависят от этого интервала: `events.*` и `data.*` меняются точно в момент начала или окончания события, а также в полночь. Короткий интервал нужен только в том случае, если изменения в календаре важно заметить быстро.

**Обновление с версии 1.23 или более ранней:** прежнее расписание экземпляра преобразуется в интервал опроса с тем же количеством загрузок в сутки (не реже одного раза в 24 часа и не чаще одного раза в 5 минут). Пожалуйста, проверьте значение в настройках. Если вы вернетесь к более старой версии, необходимо установить режим экземпляра обратно в `schedule` в объекте `system.adapter.ical.0`.

## Фильтр

Фильтр календаря скрывает события. Они отсутствуют в списках и ничего не переключают.

Разделяйте несколько слов точкой с запятой. Событие скрывается, если его заголовок, описание или место проведения содержит одно из них. Фильтр чувствителен к регистру.

| Фильтр                | Скрывает                                         |
| --------------------- | ------------------------------------------------ |
| `Garbage;Training`    | все события, содержащие «Garbage» или «Training» |
| `SUMMARY:Garbage`     | события с заголовком, начинающимся с «Garbage»   |
| `LOCATION:Office`     | события с местом, начинающимся с «Office»        |
| `DESCRIPTION:private` | события с описанием, начинающимся с «private»    |

Не ставьте пробел после двоеточия. Символы вроде `.` `?` `*` `+` `(` `)` имеют специальное значение, `/` не допускается.

**Для опытных пользователей:** включите «Filter as regular expression», чтобы ввести полное регулярное выражение, например `/garbage|training/i`. Оно сравнивается с этим текстом:

```
SUMMARY:Title
DESCRIPTION:Description
LOCATION:Location
```

Чтобы оставить только события в определенном месте, используйте `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!MyLocation).*)$/`. Для двух мест: `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!((Home)|(Office))).*)$/`.

## Изменение внешнего вида с помощью CSS

Вы можете добавить собственные правила CSS в VIS, чтобы изменить внешний вид списка в `data.html`. Каждое событие состоит из двух частей. Класс без `2` относится к дате и времени, класс с `2` относится к заголовку.

| Сорт                                            | Событие                                                                 |
| ----------------------------------------------- | ----------------------------------------------------------------------- |
| `icalWarn`, `icalWarn2`                         | начинается сегодня, идёт сейчас или уже закончилось                     |
| `icalPreWarn`, `icalPreWarn2`                   | начинается завтра                                                       |
| `icalPrePreWarn`, `icalPrePreWarn2`             | начинается послезавтра                                                  |
| `icalNormal`, `icalNormal2`                     | начинается позже                                                        |
| `iCal-<calendar name>`, `iCal-<calendar name>2` | относится к этому календарю. Первый пробел в названии заменяется на `_` |

Первые три строки применяются только если включено «Colorize HTML». В противном случае дата всех событий имеет класс `icalNormal`, а у заголовка нет собственного класса.

Пример: дата сегодняшних событий синим вместо красного, заголовки календаря «Google» белым:

```css
.icalWarn {
    color: blue;
}
.iCal-Google2 {
    color: white;
}
```

## Поиск неисправностей

- ** `info.connection` равен `false` или все события отсутствуют:** Причину вы найдёте в логе ioBroker. Откройте адрес в браузере для проверки. Должен загрузиться файл, который начинается с `BEGIN:VCALENDAR`.
- **Ошибка 401 в логе:** Имя пользователя или пароль неверны.
- **Ошибка 404 в логе:** Адрес больше не действителен, например, потому что он был сброшен.
- **Все время неверно на один или два часа:** Проверьте часовой пояс компьютера, на котором работает ioBroker. При использовании Docker установите переменную `TZ`, например, в `Europe/Berlin`.
- **Отсутствует событие:** Оно входит в дни предпросмотра? Не скрывает ли его фильтр? Относится ли оно к настроенному событию, у которого отключено «Display»?
- **Изменённое событие не появляется:** Используйте `control.refresh`, чтобы снова прочитать календари. Некоторые провайдеры передают изменения с задержкой.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.24.2 (2026-12-26)
* (Schimi1983) Rewrote the documentation, it still described options that no longer exist (#753)
* (Schimi1983) A single date of a series is also shown if it was moved from a day outside of the displayed period (#987)

### 1.24.1 (2026-12-26)
* (GermanBluefox) `control.refresh` is no longer ignored if the calendars are being read at this moment

### 1.24.0 (2026-12-26)
* (Schimi1983) The first date of a recurring series is always shown, even if the recurrence rule does not return it
* (Schimi1983) The adapter runs permanently now (mode `daemon` instead of `schedule`): event states and `data.*` change exactly when an event starts or ends and at midnight
* (Schimi1983) The calendars are downloaded in a configurable interval instead of at fixed times. The schedule of existing instances is converted automatically during the first start
* (Schimi1983) Added `control.refresh` to read the calendars immediately and `info.connection`
* (Schimi1983) States are only written if their value has changed

### 1.23.0 (2026-12-26)
* (GermanBluefox) The adapter was converted to TypeScript. It must be built before it runs, so it can only be installed from npm and no longer directly from GitHub
* (GermanBluefox) Events that last several days show the number of days (e.g. "+2") on the last days of a month too
* (GermanBluefox) Locations from Outlook are shown in data.text as text and no longer as "[object Object]"
* (GermanBluefox) A changed date of a recurring event is no longer mixed up with another changed date of the same series
* (GermanBluefox) User events with "ical" in the name (e.g. "Medical check") are no longer created again with every start

### 1.22.1 (2026-12-26)
* (Schimi1983) The start of a recurring series is available again in data.table (`_object.rrule.origOptions.dtstart`), it was missing since the update of node-ical (#869)
* (Schimi1983) Fixed translations of the remaining time of running events: correct Russian plural forms, Italian/French/Spanish no longer use "left" as a direction, Portuguese texts added
* (Schimi1983) Fixed Russian texts for "in 3-6 days" (were one day off) and "four weeks left"
* (Schimi1983) Polish can be selected as language for the HTML output

## License

The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2014-2025, bluefox <dogafox@gmail.com>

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
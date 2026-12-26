---
BADGE-Number of Installations: https://iobroker.live/badges/ical-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ical.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.ical/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/ical/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ical.svg
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ical/README.md
title: ioBroker.ical
hash: qOybpuAVcJYnBF/gXOK4Wvyj1DHlfl9SH9VNUVYPDds=
---
![Логотип](../../../en/adapterref/iobroker.ical/ical.png)

# ioBroker.ical

ioBroker.ical — это адаптер для платформы автоматизации ioBroker, предназначенный для работы с файлами iCalendar, которые широко используются для хранения и обмена данными календарей. Он позволяет читать и разбирать файлы iCalendar как локально, так и по указанному URL.

С помощью ioBroker.ical вы можете выполнять различные действия на основе событий календаря, например, управлять устройствами умного дома, отправлять уведомления или запускать определенные скрипты и рутины. Например, можно создать правила автоматизации, которые включают свет, когда вот-вот начнется определенное событие, или отправляют напоминание о предстоящей встрече.

Отправка отчетов в Sentry, начиная с js-controller 3.0, означает, что этот адаптер может использовать библиотеки Sentry для автоматической отправки исключений и ошибок кода разработчикам. Подробности и способы отключения отправки ошибок см. в [документации по плагину Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry).

## Использование

ioBroker.ical читает файлы календарей в формате `.ics` и записывает события с заданным интервалом времени в переменную ioBroker. Также можно использовать локальный файл .ics, указав абсолютный путь к файлу вместо URL. Их можно отображать в VIS с помощью `basic html - String (unescaped)`.

Наиболее важные состояния:

- `data.table`, `data.html` и `data.text`: события на ближайшие дни в виде списка, в формате HTML и в виде текста
- `data.count`, `data.countTomorrow` и `data.countYesterday`: количество событий
- `events.*`: одно состояние для каждого настроенного события, см. ниже
- `info.connection`: `true`, если все календари удалось прочитать
- `control.refresh`: нажмите эту кнопку, чтобы немедленно прочитать календари

### Когда читаются календари?

Адаптер работает постоянно. Он загружает календари после своего запуска, а затем с настроенным **интервалом опроса** (от 5 до 1440 минут, по умолчанию 30). Фиксированного времени нет, и добавляется небольшая случайная задержка. Поэтому не все установки обращаются к серверам календарей одновременно. Если календарь не удалось прочитать, адаптер использует последние известные события и повторяет попытку не позднее чем через 30 минут.

События не зависят от этого интервала: `events.*` и `data.*` меняются точно в момент начала или окончания события, а также в полночь. Короткий интервал нужен только в том случае, если изменения в календаре важно заметить быстро.

**Обновление с версии 1.23 или более ранней:** прежнее расписание экземпляра преобразуется в интервал опроса с тем же количеством загрузок в сутки (не реже одного раза в 24 часа и не чаще одного раза в 5 минут). Пожалуйста, проверьте значение в настройках. Если вы вернетесь к более старой версии, необходимо установить режим экземпляра обратно в `schedule` в объекте `system.adapter.ical.0`.

## Параметры файла конфигурации

- `preview`: 7 # означает, что встречи будут отображаться на 7 дней вперед
- `colorize`: true # Сегодняшние встречи и идущие в данный момент встречи будут окрашены в красный цвет, а завтрашние — в оранжевый. Эта опция переопределяет опцию everyCalOneColor
- `debug`: false # если true, расширенный вывод записывается в журнал ioBroker
- `defColor`: ` white` # задает цвет записей календаря по умолчанию
- `fulltime`: ` ` # определяет строку, которая будет заменять 00:00 для событий на весь день. Если указать пробел (между кавычками), время для событий на весь день не будет выводиться.
- `replaceDates`: true # Если true, сегодняшняя дата заменяется строкой todayString (например, today). Завтрашние встречи — строкой tomorrowString
- `everyCalOneColor`: false # Если true, для нескольких календарей каждый календарь окрашивается в заданный цвет. Это не будет работать с установленной опцией colorize!
- `Calendar1`:
  &#x20;   \- "calURL": "http: //11111.ics", URL календаря
  &#x20;   \- "calColor": "white" цвет календаря, если установлена опция "everyCalOneColor".
  &#x20;   &#x20;
  &#x20; Пользователи могут указать любое количество календарей. Стандартный файл конфигурации содержит два календаря.
- `Events`:
  &#x20; \- `name`:" vacation ":
  &#x20; \- `enabled`: true # определяет, будет ли событие редактироваться
  &#x20; \- `Set ID`: можно указать дополнительное состояние, которое обновляется, когда событие активно
  &#x20; \- `On / Off`: можно записать альтернативное значение в состояние, сохраненное под 'Set ID'
  &#x20; \- `display`: false # определяет, отображается ли событие также в iCalEvents или только обрабатывается
  &#x20; \- `Set Ack`: false # Ack "off" управляет состоянием, например, для переключения чего-либо. #true Ack "on" обновляет значение.
  &#x20;&#x20;
  &#x20; Задав событие (в этом примере "vacation"), календари будут искать строку "vacation".
  &#x20; Если в календаре есть встреча с ключевым словом "vacation", то состояние с именем holiday автоматически принимает значение True. Когда встреча заканчивается, состояние сбрасывается в false.
  &#x20; Для каждого дня периода предпросмотра будет создано состояние. Внимание!
  &#x20; Поиск выполняется по подстроке, т. е. запись в календаре "vacation" будет распознана, как и запись "holiday parents". Это необходимо учитывать при настройке событий.
- Описание состояний в ical.0.events.0:
  - Событие по пути ical.0.events.0.later принимает значение true, если оно еще происходит сегодня, но еще не началось
  - Событие по пути ical.0.events.0.now принимает значение true, если оно в данный момент активно
  - Событие в пути ical.0.events.0.today принимает значение true, если событие активно сегодня
  - Примечание: события из предыдущих дней не отображаются

Изменяя CSS в VIS, можно задать стили для сегодняшних (стандартный красный) и завтрашних (стандартный оранжевый) дат:

- `iCalWarn` - Новая строка календарной записи на сегодня
- `iCalPreWarn` - Начало строки календарной записи на завтра
- `iCalNormal` - Конец строки для сегодняшней записи
- `iCalNormal2` - Конец строки для завтрашней записи

### Календари

#### Календарь Apple iCloud

Календари Apple iCloud доступны для просмотра, если ранее были открыты для общего доступа. Лучше всего создать собственный календарь для Homematic, так как календарь будет доступен всем.
Для этого щелкните правой кнопкой мыши по календарю в приложении «Календарь» и выберите «Настройки общего доступа». Теперь установите флажок «Публичный календарь» и скопируйте отображаемый URL. ВАЖНО: URL начинается с webcal: // p0X-cale .....
` http` необходимо заменить на `webcal`. Затем введите этот URL либо в настройках defaultURL, либо укажите его в `read URL`, например `readURL http: // p-03-calendarws.icloud.com / xxxxxxxxx`

#### Календарь Google

Чтобы подключить календарь Google, откройте настройки календаря Google (щелкните мышью по «стрелке вниз» рядом с календарем). Найдите URL календаря, нажав на символ `ICAL` рядом с полем «Личный адрес». Затем введите этот URL либо в настройках defaultURL, либо укажите его в `read URL`, например `readURL https: // www.google.com / calendar / ical / xxxxxxxx / basic.ics`.

#### Календарь OwnCloud

Чтобы подключить календарь OwnCloud с жестко заданным URL, необходимо утвердить этот календарь в режиме просмотра календарей OwnCloud как календарь с жестко заданным URL и поделиться ссылкой. Добавьте URL (https\://\<DOMAIN>/remote.php/dav/calendars/USER/xxxxxxx\_shared\_by\_xxxxxx?export) в адаптере ioBroker.ical вместе с именем пользователя и паролем.

#### Календарь NextCloud

Чтобы подключить календарь NextCloud, скопируйте ссылку для загрузки нужного пользовательского календаря в режиме просмотра календарей NextCloud.
Для этого войдите в NextCloud под своим пользователем и перейдите в «Календарь». В левом столбце нажмите на нужный календарь, рядом с кружком с тремя точками.
В появившемся меню наведите курсор мыши на пункт «Скачать» и щелкните правой кнопкой мыши, чтобы скопировать ссылку.
Пример: https\://\<DOMAN>/remote.php/dav/calendars/MYCALENDAR/personal/?export (ссылка должна содержать "?export").

Введите этот URL в адаптер ioBroker.ical вместе с именем пользователя и паролем, которые обязательны для каждого отдельного нужного календаря всех пользователей.

#### Baikal - легковесный сервер CalDAV+CardDAV

Сервер Baikal предлагает плагин "ics-export", который позволяет экспортировать календарь в виде одного файла iCal. Этот плагин экспорта выбирается через URL и обеспечивает беспроблемную интеграцию с этим адаптером ioBroker. Добавьте фильтр экспорта к URL вашего календаря (`https://SERVER/baikal/cal.php/calendars/path/to/calendar?export&accept=ical`). Если возникают проблемы с аутентификацией, измените `WebDAV authentication type` с `DIGEST` на `BASIC` в настройках администратора веб-интерфейса сервера Baikal.

### CSS

Сгенерированный HTML содержит два вида CSS-классов, что позволяет свободно настраивать оформление.

#### CSS-классы, основанные на времени

- _iCalNormal_/_iCalNormal2_: Событие началось до сегодняшнего дня (и еще продолжается) или будет позже, чем через 3 дня; цвет по умолчанию без CSS и без цвета календаря - это настроенный цвет адаптера
- _iCalWarn_/_iCalWarn2_: Событие начинается сегодня; цвет по умолчанию без CSS и без цвета календаря - `red`
- _iCalPreWarn_/_iCalPreWarn2_: Событие начинается завтра; цвет по умолчанию без CSS и с цветом календаря - `orange`
- _iCalPrePreWarn_/_iCalPrePreWarn2_: Событие начинается послезавтра; цвет по умолчанию без CSS и без цвета календаря - `yellow`
  Первый CSS-класс (например, iCalNormal) используется для части HTML с датой и временем, а второй CSS-класс (например, iCalNormal2) - для названия события.

Пример CSS для этих классов, чтобы немного изменить вывод (например, дата/время слева и жирным, название события справа и т. д.):

```
.icalWarn{
    color:red;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalWarn2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
.icalPreWarn{
    color:yellow;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalPreWarn2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
.icalPrePreWarn{
    color:white;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalPrePreWarn2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
.icalNormal{
    color:green;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalNormal2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
```

#### CSS-классы, основанные на календаре

Каждому span также назначается CSS-класс на основе имени календаря. Событие относится к "имени календаря", заданному для этого в настройках адаптера (подчеркивания заменяют пробелы).

- _iCal-<calendername>_: Эту часть HTML с датой и временем использует этот класс.
- _iCal->calendername2>_: Название события использует этот класс.

Чтобы задать эти CSS-классы, нужно также использовать CSS-класс на основе времени, например _.icalNormal2.iCal-<calendername>2_:

```
.icalNormal2.iCal-Google2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
```

#### Пример сгенерированного HTML

```
<span style="font-weight: bold; color:white"><span class="icalNormal iCal-calendar-today">&#8594; 3.1.2018 2:00</span></span><span style="font-weight: normal; color:white"><span class='icalNormal2 iCal-calendar-today2'> TestEvent</span></span><br/>
<span style="font-weight: bold; color: red"><span class="icalWarn iCal-calendar-today">1.1.2018  ganzer Tag</span></span><span style="font-weight:normal;color:red"><span class='icalWarn2 iCal-calendar-today2'> Today Event</span></span><br/>
```

## Фильтр

В параметрах экземпляра можно задать фильтр для каждого календаря в виде списка, разделенного точками с запятой. Если включить опцию `Filter as regular expression`, фильтр будет интерпретироваться как регулярное выражение. При обновлении календаря будут исключены все события, которые совпадают по описанию, месту проведения или краткому содержанию.

Шаблон поиска:

```
SUMMARY:MySummary
DESCRIPTION:MyDescription
LOCATION:MyLocation
```

Черный список: Если нужно исключить все события в определенном месте, используйте `LOCATION:MyLocation` или простое `MyLocation` либо 2 места `LOCATION:MyLocation;LOCATION:SomewhereElse`.
Белый список: Если нужно включить только события в определенном месте, используйте регулярное выражение, например `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!MyLocation).*)$/`, или для 2 мест `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!((MyHomeLocation)|(MyWorkLocation))).*)$/`

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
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

### 1.22.0 (2026-12-19)
* (Schimi1983) Calendar links starting with webcal:// (e.g. Apple iCloud) are supported now (#604)
* (Schimi1983) Events later on the last preview day are recognized now, "later" also works with 0 preview days (#754)
* (Schimi1983) An HTML page (e.g. a login page) is no longer read as an empty calendar, the cached calendar is used instead and the event states keep their values
* (Schimi1983) Unreadable calendars and failed writes to configured target states are logged now
* (Schimi1983) Event titles in data.html are escaped now, so calendar texts cannot inject HTML or scripts into visualizations
* (Schimi1983) Calendar passwords are no longer readable by other adapters (protectedNative)
* (GermanBluefox) Fixed 'get state error: Connection is closed' warning on scheduled runs (#630)
* (copilot) Adapter requires node.js >= 22.19.0 now
* (GermanBluefox) Updated node-ical from 0.27.3 to 0.27.7 and @iobroker/adapter-core to 3.5.0

### 1.21.2 (2026-10-03)
* (jens-maus) Change common.role to value for count data points
* (jens-maus) Remove obsolete json-schema dependency
* (jens-maus) Convert translations to short i18n format
* (jens-maus) Bump iobroker/testing to 6.3.0
* (jens-maus) Update node-ical from 0.27.2 to 0.27.3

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
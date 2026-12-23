---
BADGE-Test and Release: https://github.com/Flyor/ioBroker.ts-presence/workflows/Test%20and%20Release/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ts-presence/README.md
title: ioBroker.ts-presence (Русский)
hash: Ea+DK1A/c04AelJDvvoA08OHwqc8H1hIkpnXrbOQdFE=
---
# ioBroker.ts-presence (Немецкий)

Показывает, кто находится онлайн на одном или нескольких серверах TeamSpeak, в каком канале, и не переключён ли кто-то в режим простоя, отсутствия или отключения звука. Известным людям присваивается имя (псевдоним) и собственные состояния, независимо от того, на каком сервере они сейчас находятся.

Данные берутся из публичного просмотрщика [TSViewer.com](https://www.tsviewer.com). Доступ ServerQuery не нужен, однако сервер должен быть добавлен в TSViewer. TSViewer обновляет данные не чаще одного раза в минуту, поэтому адаптер запрашивает их не чаще, чем раз в 60 секунд.

## Обстановка

1. **Серверы:** в каждой строке укажите Активность, Название и ID TSViewer. ID находится в адресе страницы сервера на tsviewer.com после `ID=`. Кроме того, можно воспользоваться полем поиска над таблицей (название или IP, затем «Искать в TSViewer»).
2. **Люди:** Имя (псевдоним), а также один или несколько UID (через запятую) и/или начало никнейма.
   Внизу страницы настроек показано, кто сейчас онлайн, вместе с UID для копирования.
   Проще всего: напишите имя в `servers.<sID>.clients.<uid>.alias`. Тогда адаптер сам создаст или дополнит запись о человеке и перезапустится. Если оставить поле пустым, привязка будет удалена.
3. **Параметры:** интервал опроса (60-3600 с), Простой с (по умолчанию 5 мин), Отсутствует с (по умолчанию 30 мин), Объект для каждого клиента (выкл. = только люди, списки и HTML).

## Фильтр отображения

- **Группировать по каналу:** список серверов с заголовком для каждого занятого канала.
- **Скрывать отсутствующих / długo неактивных.**
- **Только каналы с** / **Скрывать каналы с:** части пути канала через запятую, например `Dota, Lobby` или `AFK`.

Фильтры действуют только на HTML-списки. JSON и объекты всегда содержат всё. Клиент всегда находится ровно в одном канале. Если человек подключён дважды, учитывается самое активное подключение (`sessions` в `persons.onlineList`).
`servers.<sID>.channels` выводит все занятые каналы с названиями (JSON).

## бревно

- **info:** наблюдаемые серверы и люди при запуске, первый запрос данных для каждого сервера, человек онлайн/офлайн.
- **debug:** для каждого цикла каждый клиент с каналом, статусом и временем простоя, сводка цикла.

## Цвета / Статус

| статус         | Цвет      | Значение                                                    |
| -------------- | --------- | ----------------------------------------------------------- |
| active         | зеленый   | активный                                                    |
| idle           | жёлтый    | бездействует дольше, чем «Простой с»                        |
| microphone off | оранжевый | Микрофон выключен                                           |
| speakers off   | красный   | Динамики выключены                                          |
| away           | серый     | Флаг отсутствия или бездействие дольше, чем «Отсутствует с» |

За именем в скобках указаны минуты простоя, от 100 минут - в часах.

## Если TSViewer недоступен

Последние данные действительны ещё 5 минут (или 3 интервала опроса, если это дольше). После этого все люди переходят в статус офлайн, а списки клиентов пусты, пока данные не поступят снова. `lastSeen` остаётся на времени последнего получения данных.

## VIS

- **Баннер (VIS 1, самый простой способ):** адаптер включает виджет **TeamSpeak Presence Banner** (набор виджетов `ts-presence`).
  Перетащите его на страницу, справа в разделе «Баннер» выберите в списке сервер или человека и размер - готово.
  В настройках экземпляра в разделе «Баннер для VIS» все баннеры видны как изображения вместе со своим состоянием.
  Баннеры для людей появляются, как только человек хотя бы раз был онлайн. Изображение обновляется каждые 60 с (настраивается); щелчок открывает страницу TSViewer. После установки VIS 1 автоматически перезагружает набор виджетов (при необходимости один раз перезагрузите редактор).
- **Собственный просмотрщик TSViewer:** вставьте код встраивания, который TSViewer предлагает для веб-сайтов, в HTML-виджет, или отобразите `servers.<sID>.viewerUrl` в виджете iframe.
- **Цветной список имён:** привяжите `persons.html` или `servers.<sID>.html` к HTML-виджету (vis, vis-2, jarvis).
- **Собственное оформление:** `persons.onlineList` либо `servers.<sID>.clientList` (JSON) с виджетами таблиц или списков.

## Примечание

Независимый проект с открытым исходным кодом, не связанный с TeamSpeak Systems GmbH или TSViewer.com. Адаптер читает скрипт просмотрщика, который TSViewer предлагает для встраивания в веб-сайты. Это не официальный интерфейс и может измениться в любой момент.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.7 (2026-12-16)
* (Flyor) Letters like `ß`, `Ł` and `Ø` are converted to base letters in object ids instead of being dropped (`Weiß` -> `Weiss`); persons with such names get new objects
* (Flyor) Objects that versions before 0.3.6 left below `persons.html` etc. are removed
* (Flyor) Removed servers that are kept because of custom settings no longer show old clients

### 0.3.6 (2026-12-16)
* (Flyor) Persons are no longer shown as online when TSViewer is unreachable for more than 5 minutes (or 3 query intervals); `lastSeen` only advances with new data
* (Flyor) Person names in other scripts (e.g. Cyrillic, Chinese) get their own object ids
* (Flyor) Person names like `html` or `onlineCount` no longer overwrite the adapter's own states
* (Flyor) Alias: names are compared like object ids (`Jorg` finds `Jörg`), quick successive writes are stored together
* (Flyor) VIS widget: own attribute names and texts, so other widgets are not affected; existing widgets keep working
* (Flyor) Offline persons no longer keep old values (nickname, away, muted, online since)
* (Flyor) Clients kept because of custom settings (e.g. history) are set to `offline` when they leave
* (Flyor) The banner of a person is removed together with the UID; `info.connection` is set to false on stop
* (Flyor) A warning is logged if "Idle from" is greater than "Away from"

### 0.3.5 (2026-12-14)
* (Flyor) Fix: the banner datapoints of persons were deleted again at every start

### 0.3.4 (2026-12-14)
* (Flyor) Persons and clients whose object ids would differ only in case are no longer created twice (a warning is logged for persons)

### 0.3.3 (2026-12-14)
* (Flyor) Additional state `servers.<sID>.unreachable` (role `indicator.maintenance.unreach`)
* (Flyor) Objects of removed servers, persons or clients are kept if they have custom settings (e.g. history)
* (Flyor) The person table is stored with `updateConfig`
* (Flyor) VIS widget texts in all 11 languages
* (Flyor) German documentation moved to `doc/de`, `common.docs` added

### 0.3.2 (2026-12-13)
* (Flyor) Releases are published to npm automatically by GitHub Actions (trusted publishing)

### 0.3.1 (2026-12-13)
* (Flyor) VIS 1 widget renamed to "TeamSpeak Presence Banner", new preview image, banner selection as dropdown

### 0.3.0 (2026-12-13)
* (Flyor) Banner images of servers and persons: datapoints per size, preview in the settings, VIS 1 widget "TS Banner"

### 0.2.1 (2026-12-12)
* (Flyor) Server search: exact names and IP addresses work (TSViewer redirects them to the server page)
* (Flyor) Search results stay visible in a field; a unique hit is added to the server table

### 0.2.0 (2026-12-12)
* (Flyor) Server search in the settings
* (Flyor) Alias writable on online clients (creates / extends the person)
* (Flyor) HTML lists: group by channel, channel filter, hide away clients; new state `channels`
* (Flyor) More log output (info: servers, persons online/offline; debug: every client per round)

### 0.1.0 (2026-12-12)
* (Flyor) First version: TSViewer servers, persons with aliases, HTML and JSON lists

## License
MIT License

Copyright (c) 2026 Flyor <AskMe@Stonehiller.de>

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
---
BADGE-GitHub license: https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.logparser
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.logparser.svg
BADGE-GitHub repo size: https://img.shields.io/github/repo-size/iobroker-community-adapters/ioBroker.logparser
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/logparser/svg-badge.svg
BADGE-GitHub commit activity: https://img.shields.io/github/commit-activity/m/iobroker-community-adapters/ioBroker.logparser
BADGE-GitHub commits since latest release (by date): https://img.shields.io/github/commits-since/iobroker-community-adapters/ioBroker.logparser/latest
BADGE-GitHub last commit: https://img.shields.io/github/last-commit/iobroker-community-adapters/ioBroker.logparser
BADGE-GitHub issues: https://img.shields.io/github/issues/iobroker-community-adapters/ioBroker.logparser
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.logparser.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/logparser-stable.svg
BADGE-Number of Installations: https://iobroker.live/badges/logparser-installed.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.logparser/actions/workflows/test-and-release.yml/badge.svg
BADGE-CodeQL: https://github.com/iobroker-community-adapters/ioBroker.logparser/actions/workflows/codeql.yml/badge.svg
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.logparser/README.md
title: Конфигурация
hash: lwWf4qTI51w82k865BacGXdL2ybvlA1vllMEznGbH9I=
---
## Адаптер парсера логов для разбора (фильтрации) логов ioBroker

С помощью этого адаптера можно разбирать, то есть соответствующим образом фильтровать, логи всех адаптеров ioBroker.

# Конфигурация

## Вкладка "Parser Rules (Filter)"

Для каждого заданного фильтра (правила) создаются состояния в `logparser.[instance].filters`.

| **Столбец**           | **Описание**                                                                                                                                                                                                                                                                                                                                         |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Активный              | Включение/отключение фильтров                                                                                                                                                                                                                                                                                                                        |
| Имя                   | Любое имя (пробелы и специальные символы удаляются автоматически), используется как состояние в 'filters'                                                                                                                                                                                                                                            |
| Белый список: AND     | Все эти выражения должны присутствовать. Если вы введете шаблон `*` или оставите поле пустым, это правило пропускается.                                                                                                                                                                                                                              |
| Белый список: OR      | Должно встречаться хотя бы одно из этих выражений. Если вы введете шаблон `*` или оставите поле пустым, это правило пропускается.                                                                                                                                                                                                                    |
| Черный список         | Как только присутствует одно из этих выражений, лог не принимается, независимо от других заданных фильтров.                                                                                                                                                                                                                                          |
| Debug/Info/Warn/Error | Какие уровни логов нужно учитывать?                                                                                                                                                                                                                                                                                                                  |
| Очистка               | Удаление нежелательных строк из строки лога.                                                                                                                                                                                                                                                                                                         |
| Макс                  | Максимальное количество символов строки лога, все что длиннее будет обрезано. Оставьте поле пустым, если не используется.                                                                                                                                                                                                                            |
| Объединение           | Объединяет записи лога с одинаковым содержимым и добавляет перед ними счетчик.<br>Без объединения:<br>`2019-08-17 20:00:00 - Retrieve weather data.`<br>`2019-08-17 20:15:00 - Retrieve weather data.`<br>`2019-08-17 20:30:00 - Retrieve weather data.`<br>С включенным объединением:<br>`2019-08-17 20:30:00 - [3 Entries] Retrieve weather data.` |
| Формат даты           | `YYYY` = год из 4 цифр, `YY` = год из 2 цифр, `MM` = месяц, `DD` = день, `hh` = час, `mm` = минута, `ss` = секунда. Части в пределах `#` символов заменяются на "Today" или "Yesterday".                                                                                                                                                             |

#### Строка / Regex

В столбцах _Whitelist AND_, _Whitelist OR_, _Blacklist_ и _Clean_ допускаются как обычный текст (строка), так и регулярные выражения. Несколько выражений разделяйте запятыми. Регулярное выражение заключайте между `/` и `/`, чтобы адаптер распознал, что это regexp. Если строка: всегда проверяется на частичное совпадение. Чтобы игнорировать/отключить, оставьте поле пустым.

## Вкладка "Further Settings"

- **Remove PID**: JS-контроллер версии 2.0 и выше добавляет PID в скобках в начало логов, например `(12234) Terminated: Without reason`. Если включено, PID вместе со скобками, например (1234), удаляются из строк лога.

- **Replace date with "today" / "yesterday"**: В фильтрах можно заменить сегодняшнюю или вчерашнюю дату на 'Today' или 'Yesterday' в столбце формата даты, используя символы решетки (#). В этих полях вместо "Today"/"Yesterday" можно задать другие слова.

- **Text for "Merge"** Этот текст помещается перед каждой строкой лога, если включено объединение. Символ # затем заменяется на количество логов с одинаковым содержимым. Допускаются специальные символы, например `[](){}/\` и т. д. Примеры (без кавычек): "`[# entries] `", "`(#) `", "`# entries: `"

## Вкладка "Visualization"

- **Number of JSON tables used in VIS**:
  Эта опция добавляет дополнительные состояния для удобства визуализации в VIS. Тогда вы сможете выбирать определенные фильтры, которые будут соответствующим образом отображаться в JSON-таблице (например, 'Homematic', 'Warnings', 'Errors' и т. д.).<br>Укажите количество нужных JSON-таблиц. Состояния для них создаются в 'visualization.table0', 'visualization.table1' и так далее. Введите 0, чтобы отключить.

- **Column order for JSON table**: Здесь можно изменить порядок столбцов. Дополнительный столбец ts (временная метка) добавляется всегда. В VIS и других местах при необходимости просто скройте его.<br>Если нужно меньше 4 столбцов: просто выберите один из первых нужных вам столбцов, а остальные скройте с помощью виджета JSON-таблицы VIS (или аналогичного).

- **Sorting**: Если включено: сортирует записи лога по убыванию, самые новые сверху. Если отключено: сортирует записи лога по возрастанию, то есть самые старые сверху. Рекомендуется сортировка по убыванию, поэтому включите эту опцию.

## Вкладка "Global Blacklist"

Если одна из этих фраз/терминов содержится в строке лога, то запись лога игнорируется этим адаптером независимо от того, что задано в правилах парсера (фильтрах). Допускаются как строки, так и регулярные выражения. Если строка: проверяется частичное совпадение, то есть если вы введете, например, "echo", то будет отфильтрована каждая строка лога, содержащая "echo", в том числе, например, "Command sent to echo in kitchen".
Регулярное выражение заключайте между `/` и `/`, чтобы адаптер распознал, что это regexp.

С помощью "Time from" и "Time to" (формат `hh:mm`) запись используется только в это время, например, если устройство сообщает об ошибках каждую ночь между 02:00 и 02:15. Вне этого интервала сообщение обрабатывается как обычно. Обе минуты входят в промежуток времени. Если "to" раньше "from", промежуток проходит через полночь (например, с 22:00 до 06:00). Если заполнено только одно поле, запись используется начиная с этого времени или до него. Если оба поля пусты, запись используется всегда.

В столбце "Comment" можно прокомментировать или пояснить соответствующую запись по своему усмотрению, например, чтобы потом понимать, зачем вы задали эту запись в черном списке.

## Вкладка "Expert Settings"

- **Интервал обновления состояний**: Новые входящие записи журнала собираются и регулярно записываются в точки данных. Интервал можно задать здесь. Примечание: состояния обновляются только при наличии изменений. Однако с точки зрения производительности не имеет смысла задавать слишком короткий интервал. Значение менее 2 секунд недопустимо.

- **Максимальное количество записей журнала**: Максимальное количество записей журнала, которые сохраняются в состояниях (более старые записи удаляются). Пожалуйста, не задавайте слишком большое число: чем оно больше, тем выше нагрузка на адаптер и, соответственно, на ваш сервер ioBroker. Число 100 зарекомендовало себя как хороший вариант.

# Визуализация (отображение журналов в VIS)

Это пример проекта VIS, который можно импортировать в VIS: [vis-project-ex\_logparser-adapter.zip](https://github.com/iobroker-community-adapters/ioBroker.logparser/raw/master/accessories/vis/vis-project-ex_logparser-adapter.zip).
Просто загрузите этот zip-файл. Затем в VIS перейдите в меню `Setup > Projekt-Export/Import > Import` и выберите этот zip-файл соответствующим образом.
Обратите внимание, что для использования этого проекта также понадобятся [Material Design Widgets](https://github.com/Scrounger/ioBroker.vis-materialdesign).

![main.jpg](../../../en/adapterref/iobroker.logparser/img/visintro.gif)

# Дополнительные функции

## Экспорт журналов в текстовый файл

Эти состояния (роль "button") сохраняют собранные журналы в текстовый файл, например, с помощью кнопки в VIS:

| **Состояние**                                | **Файл**                                                          |
| -------------------------------------------- | ----------------------------------------------------------------- |
| `logparser.0.filters.<name>.exportTxt`       | `logparser.0/filters/<name>.txt`                                  |
| `logparser.0.visualization.table0.exportTxt` | `logparser.0/visualization/table0.txt` (текущий выбранный фильтр) |

Файл записывается в файловое хранилище ioBroker. В admin он находится на вкладке "Files", при использовании веб-адаптера он доступен, например, по адресу `http://<IP>:8082/logparser.0/filters/<name>.txt`. Каждый экспорт перезаписывает предыдущий файл. Символы `/ : | # % &` в имени заменяются на `_`.

Файл содержит все журналы, которые в данный момент сохранены фильтром, то есть не более заданного максимального количества. В отличие от таблиц, самая старая запись находится вверху, а дата always указывается полностью: `2026-12-23 14:05:12.345 - warn: hm-rpc.0 message`.

## Изменение содержимого столбцов JSON в журнале

Этот адаптер предоставляет возможность использовать JavaScript, Blockly и т. д. для того, чтобы влиять на содержимое, которое помещается в столбцы журнала 'date', 'severity', 'from', 'message' таблиц JSON.

**Пример:**
В JavaScript выполняется следующая команда:
`log('[Alexa-Log-Script] ##{"message":"' + 'Command [Turn on music].' + '", "from":"' + 'Alexa Kitchen' + '"}##');`

Часть `##{"message":"' + 'Command [Turn on music].' + '", "from":"' + 'Alexa Kitchen' + '"}##` будет извлечена, и текст журнала станет 'Command \[Turn on music].', а источником будет 'Alexa Kitchen' (вместо javascript.0).

**Синтаксис:**
Добавьте следующее в строку журнала: `##{"date":"", "severity":"", "from":"", "message":""}##`
Отдельные параметры можно убрать, например, чтобы просто изменить текст журнала (message), используйте `##{"message": "text comes here."}##`

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 3.0.0 (2026-12-23)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (GermanBluefox) Missing translations in the configuration dialog have been added
- (GermanBluefox) The adapter can only be installed from npm now, no longer directly from GitHub
- (GermanBluefox) Fixed a crash caused by log messages with invalid JSON between `##{` and `}##`
- (GermanBluefox) Fixed a crash when merging messages if the merge text of the settings contains no `#`
- (crunchip77/GermanBluefox) Option "Remove only script.js" no longer truncates messages which contain a dot [#352](https://github.com/iobroker-community-adapters/ioBroker.logparser/issues/352)
- (GermanBluefox) Entries of the global blacklist can be limited to a time of day [#196](https://github.com/iobroker-community-adapters/ioBroker.logparser/issues/196)
- (GermanBluefox) The logs of a filter can be exported to a text file with the new states `exportTxt` [#18](https://github.com/iobroker-community-adapters/ioBroker.logparser/issues/18)
- (GermanBluefox) Emptying logs after some days stops now together with the instance

### 2.5.0 (2026-05-09)
- (iobroker-community-adapters) **ENHANCED**: Migrated linting to shared `@iobroker/eslint-config` base configuration
- (copilot) Adapter requires node.js >= 22 now
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (copilot) Adapter requires admin >= 7.6.17 now

### 2.4.0 (2025-06-09)
- (arteck) Adapter requires admin 7 now.
- (arteck) Today/yesterday problem has been fixed (check new settings)
- (arteck) Switched to ESLint 9
- (arteck) Dependencies have been updated.

### 2.3.0 (2025-03-02)

- (mcm1957) Adapter requires node.js 20, js-controller 5 and admin 6 now.
- (mcm1957) Missing dependencies for node-schedule has been added.
- (simatec) Admin-UI has been adapted for small displays.
- (mcm1957) Dependencies have been updated.

### 2.2.2 (2024-01-20)

-   (ciddi89) Fixed: missing space in one entry of global blacklist [#145](https://github.com/iobroker-community-adapters/ioBroker.logparser/issues/145)

## License

MIT License

Copyright (c) 2025-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020 - 2024 Mic-M, McM1957 <mcm57@gmx.at>, ciddi89 <mail@christian-behrends.de>, ioBroker Community Developers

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
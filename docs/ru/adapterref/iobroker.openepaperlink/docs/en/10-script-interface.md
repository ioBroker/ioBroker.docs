---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md
title: Интерфейс скриптов
hash: yt0gTgdrrJxsJR7l6VmbSIatBqfPnfpekQ6q2UUwZc4=
---
# Интерфейс скриптов

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущая: [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md) | Следующая:
[Sentry и конфиденциальность](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md)

Скрипты (например, в адаптере `javascript`) управляют адаптером двумя способами: через состояния и через `sendTo`.

## Штаты

Самый простой способ - кнопки под `openepaperlink.0.tags.<MAC>.cmd.*`:

```js
setState('openepaperlink.0.tags.<MAC>.cmd.send', true);
```

`cmd.send` отрисовывает назначенный макет и отправляет его, даже если содержимое не изменилось. Если содержимое не изменилось,
адаптер также отправляет после загрузки команду AP `refresh`, чтобы метка отрисовала его заново. Начиная с версии 0.8.0 это относится
и к графическому содержимому (путь image), если AP сохраняет `/current/<MAC>.raw`; без этого AP отбрасывает одинаковое изображение. Если AP отрисовывает изменённое содержимое точно так же, как его показывает метка (например, перекрытый
элемент), адаптер отправляет `refresh` через 5 секунд после того, как AP это сообщит. Для графического содержимого (путь image) это работает только если AP сохраняет
показанное изображение как `/current/<MAC>.raw` (предпросмотр включён на AP); в противном случае содержимое считается показанным, потому что
метка уже показывает именно это изображение. При превышении суточного лимита
`cmd.send` не отправляет неизменившееся содержимое. Есть также `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` и `cmd.deepSleep` (см. [Состояния](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). Само назначение меняется
через `content.layout`, `content.params` и `content.trigger`. Если метка всё ещё показывает содержимое AP
(`content.source` = `ap`), триггеры отправляют данные только после первой отправки макета: после записи назначения один раз установите
`cmd.send` в `true` или нажмите **Сохранить назначение** в диалоге метки.

## sendTo

Все команды возвращают `{ok, error?, ...}`. `help` выводит список всех команд. Большинство из них предназначены для интерфейса. Следующие
команды предназначены для скриптов.

### Поиск MAC-адреса метки

Команды требуют MAC-адрес метки. `getTags` возвращает все метки с псевдонимом и MAC-адресом:

```js
sendTo('openepaperlink.0', 'getTags', {}, answer => {
    const tag = answer.tags.find(t => t.alias === 'Küche');
    log(tag ? tag.mac : 'nicht gefunden');
});
```

Для каждой метки ответ содержит, в частности, `mac`, `alias`, `width`, `height`, `available`, `linkAp`,
`drawingAp`, `contentState`, `sendsToday` и `lastError`, а также точки доступа в разделе `aps`.

### Отправка макета

```js
const mac = '<MAC of the tag>';
sendTo('openepaperlink.0', 'render', { mac, layout: 'mein-layout', params: { raum: 'Küche' } }, answer => {
    log(JSON.stringify(answer));
});
```

- `layout`: ID сохранённого макета.
- `params`: значения параметров макета (необязательно).
- `force: true` отправляет данные даже без изменений.

В ответе указываются, в частности, передача (`path`: `json` или `image`), размер (`bytes`) и примерное время отрисовки.
`skipped: 'unchanged'` означает: метка уже показывает это содержимое. `queued: true` означает: передача ещё не завершена,
и результат будет отправлен позже. Каждая отправка учитывается в дневном лимите. При превышении дневного лимита `render` по-прежнему отправляет изменённое содержимое (с предупреждением в
журнале). Одинаковое содержимое при `force` в этом случае отбрасывается (`skipped: 'dailyLimit'`). `render` не меняет
назначение: если у метки есть триггеры, следующий триггер снова отправит назначенный макет.

### Команды для метки

```js
sendTo('openepaperlink.0', 'tagCmd', { mac, cmd: 'refresh' });
```

`cmd`: `refresh`, `clear`, `reboot`, `scan` или `deepsleep`. `reboot` и `scan` работают только для меток, привязанных к одной
из указанных точек доступа. Команды доходят до метки при её следующей отметке о связи.

### Страницы

`page` меняет страницу метки (`{ mac, page }`, число, `"next"`, `"prev"` или `"home"`), `setPages` сохраняет
`content.pages`, `getPagePlan` считает отправки по плану. Подробнее: [Страницы](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md#from-scripts).

### ВЕЛ

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#00ff00', count: 2 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Мигает светодиодом и завершает мигание (начиная с 0.9.0). Поля и ограничения описаны в [LED из скриптов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts).
Скрипт реагирует на нажатия кнопок через состояния ниже [`events`](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#events-for-scripts).

### ИИ-картинка

```js
sendTo('openepaperlink.0', 'aiStatus', {}, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'aiPrompt', { layout: 'weather', element: 'picture', mac }, answer => log(answer.prompt));
sendTo('openepaperlink.0', 'aiGenerate', { layout: 'weather', element: 'picture', mac, fresh: true }, answer => {
    log(JSON.stringify(answer));
});
```

- `aiStatus`: провайдер, модель, задан ли ключ (сам ключ никогда не выводится), количество запросов за сегодня, блоки.
- `aiPrompt`: готовый промпт для элемента и метки.
- `aiGenerate`: запрашивает изображение сейчас. Это стоит денег и учитывается в дневном лимите запросов.
- `element`: ID элемента AI-изображения (`picture` в шаблоне библиотеки). `layout`: ID сохранённого макета.
- `mac` (необязательно) выбирает цвета метки. Без `mac` применяются чёрный, белый и красный. Команда
  берёт параметры из тестовых значений макета, а не из назначения.
- `fresh: true` всегда запрашивает изображение заново (это стоит денег). Без `fresh` существующее изображение может вернуться без запроса
  (`requested: false`). При ошибках `errorKind` указывает их тип (как в `ai.lastError`).

### Сохранение изображения

```js
const base64 = require('fs').readFileSync('/path/to/picture.png').toString('base64');
sendTo('openepaperlink.0', 'uploadImage', { name: 'background.png', data: base64 }, answer => {
    log(JSON.stringify(answer));
});
```

Сохраняет PNG или JPEG (в формате Base64, не более 2 МБ и 2048 пикселей по каждой стороне) в `openepaperlink.0.images/uploads/`. В
ответе содержатся `adapter`, `path`, `width`, `height` и `bytes`. Их используют для заполнения элемента «Изображение»: `adapter` в поле **Адаптер (файловое хранилище)**, `path` в поле **Путь**. Адаптер очищает
имя файла (umlauts заменяются, остаются только буквы, цифры, `-` и `_`, не более 60 символов). Существующий файл никогда не заменяется.
Скриптовый адаптер должен разрешать чтение файла с `fs`.

### Метка по имени

Начиная с версии 0.10.0, каждая команда с `mac` также принимает `tag`: имя (псевдоним) или MAC-адрес метки, без учёта
регистра. Поэтому поиск с `getTags` не нужен:

```js
sendTo('openepaperlink.0', 'send', { tag: 'Kitchen' });
```

Если у двух меток одинаковое имя, ответ `tag name is not unique: 2 tags`; неизвестное имя даёт `unknown tag Kitchen`.
`mac` имеет приоритет, если указаны оба параметра.

### Уведомления, изображение метки и Blockly

`notice` показывает уведомление на метке на некоторое время, `noticeEnd` завершает его, `getTagImage` возвращает изображение, которое показывает метка, в виде PNG-
файла, а блоки Blockly вызывают эти команды. Все три описаны в [Уведомления, Blockly и изображение метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md).

## Все команды

«Записывает» означает: команда что-то меняет (метку, макет, AP, файл). `mac` всегда можно заменить на `tag`.
Список тот же, что и в ответе `help`. `preview` был в старых версиях спецификации, но никогда не существовал:
`renderPreview` отрисовывает макет для редактора, `getTagImage` показывает, что выводит метка.

| Командование          | Данные                                                                                | Записи | Цель                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------- |
| `help`                | -                                                                                     | нет    | список всех команд                                                                                    |
| `render`              | `{mac, layout, params?, force?, forceImage?}`                                         | да     | отрисовать макет и отправить его на метку                                                             |
| `send`                | `{mac}`                                                                               | да     | отправить назначенный макет метки (как cmd.send)                                                      |
| `notice`              | `{mac, text \| layout, title?, icon?, color?, params?, seconds?, led?, ignoreQuiet?}` | да     | показать уведомление на метке на некоторое время, затем вернуться к странице                          |
| `noticeEnd`           | `{mac}`                                                                               | да     | сразу завершить уведомление метки                                                                     |
| `getTagImage`         | `{mac, scale?, fresh?, data?}`                                                        | нет    | изображение, которое показывает метка, в виде PNG-файла                                               |
| `page`                | `{mac, page}`                                                                         | да     | перейти к странице метки                                                                              |
| `setPages`            | `{mac, pages}`                                                                        | да     | проверить и записать страницы метки                                                                   |
| `getPagePlan`         | `{mac, pages?}`                                                                       | нет    | план страниц и отправка дня метки                                                                     |
| `setLayout`           | `{mac, layout, params?, trigger?}`                                                    | да     | назначить макет метке                                                                                 |
| `setAssignment`       | `{mac, source, layout?, params?, trigger?, drawingApWanted?}`                         | да     | назначение метки (источник, макет, параметры, триггер)                                                |
| `tagCmd`              | `{mac, cmd}`                                                                          | да     | команда метки: обновление, очистка, перезагрузка, сканирование, глубокий сон                          |
| `tagCommand`          | `{mac, cmd, confirm, deleteCustom?}`                                                  | да     | команда метки из диалога, с подтверждением                                                            |
| `led`                 | `{mac, color, count?, speed?, pause?, repeats?, flash?}`                              | да     | мигнуть светодиодом метки                                                                             |
| `ledStop`             | `{mac}`                                                                               | да     | остановить мигание светодиода метки                                                                   |
| `setTagConfig`        | `{mac, alias?, contentMode?, modeConfig?, rotate?, lut?, invert?, drawingAp?}`        | да     | настройки метки                                                                                       |
| `setTagActions`       | `{mac, ...}`                                                                          | да     | действия кнопок метки                                                                                 |
| `sendTestMessage`     | `{mac, button, message}`                                                              | да     | тестовое сообщение действия кнопки                                                                    |
| `sendProbe`           | `{mac, forceImage?}`                                                                  | да     | пробная отправка из диалога метки                                                                     |
| `getTags`             | -                                                                                     | нет    | список меток и AP                                                                                     |
| `getTag`              | `{mac}`                                                                               | нет    | подробности о метке                                                                                   |
| `getContentCards`     | `{mac}`                                                                               | нет    | карточки содержимого метки                                                                            |
| `getAps`              | -                                                                                     | нет    | список AP                                                                                             |
| `getApConfig`         | `{ap, live?}`                                                                         | нет    | настройки AP                                                                                          |
| `setApConfig`         | `{ap, values, confirm}`                                                               | да     | изменить настройки AP, с подтверждением                                                               |
| `rebootAp`            | `{ap, confirm}`                                                                       | да     | перезапустить AP, с подтверждением                                                                    |
| `discover`            | `{aps?}`                                                                              | нет    | поиск AP                                                                                              |
| `getLayouts`          | -                                                                                     | нет    | список макетов                                                                                        |
| `listLayouts`         | -                                                                                     | нет    | список макетов (старое название getLayouts)                                                           |
| `getLayout`           | `{id}`                                                                                | нет    | прочитать макет                                                                                       |
| `saveLayout`          | `{layout, expectedVersion, create?}`                                                  | да     | сохранить макет                                                                                       |
| `copyLayout`          | `{id, newId, name?}`                                                                  | да     | копировать макет                                                                                      |
| `deleteLayout`        | `{id, confirmed}`                                                                     | да     | удалить макет, с подтверждением                                                                       |
| `exportLayout`        | `{id}`                                                                                | нет    | экспортировать макет в файл                                                                           |
| `importLayout`        | `{file}`                                                                              | да     | импортировать файл макета                                                                             |
| `getLibrary`          | `{size?}`                                                                             | нет    | шаблоны из библиотеки                                                                                 |
| `copyFromLibrary`     | `{id, newId, size, name}`                                                             | да     | копировать шаблон из библиотеки                                                                       |
| `getChartData`        | `{layout, params?}`                                                                   | нет    | данные истории для предпросмотра в редакторе                                                          |
| `checkQr`             | `{tag, layout, params?}`                                                              | нет    | насколько читаемы QR-коды макета на метке: модули, пикселы на модуль, причина                         |
| `renderPreview`       | `{layout, mac?, size?, params?}`                                                      | нет    | предпросмотр редактора                                                                                |
| `previewSetup`        | `{layout, mac?, size?, params?}`                                                      | нет    | настройки отрисовки предпросмотра редактора                                                           |
| `getFonts`            | -                                                                                     | нет    | шрифты на APs и встроенные шрифты, со сравнением всех APs и раскладок для каждого шрифта (`overview`) |
| `getFont`             | `{name, ap?}`                                                                         | нет    | прочитать файл шрифта                                                                                 |
| `getSymbols`          | -                                                                                     | нет    | список символов с группами (`groups`) и поисковые термины (`terms`)                                   |
| `planFontUpload`      | `{name}`                                                                              | нет    | запланировать загрузку шрифта на AP                                                                   |
| `uploadFont`          | `{name, token}`                                                                       | да     | загрузить шрифт на AP, с подтверждением                                                               |
| `uploadImage`         | `{name, data}`                                                                        | да     | сохранить изображение в адаптере                                                                      |
| `getGhosts`           | -                                                                                     | нет    | список призрачных записей                                                                             |
| `removeGhosts`        | `{confirm, objects, apEntries}`                                                       | да     | удалить призрачные записи, с подтверждением                                                           |
| `getVisProjects`      | `{instance?}`                                                                         | нет    | список проектов VIS                                                                                   |
| `importVis`           | `{instance?, project, views?, templates?, dryRun?}`                                   | да     | импортировать виды VIS как макеты                                                                     |
| `getNotifyInstances`  | -                                                                                     | нет    | экземпляры мессенджеров для действий кнопок                                                           |
| `getMonitorInstances` | -                                                                                     | нет    | экземпляры мессенджеров для сообщений мониторинга                                                     |
| `sendMonitorTest`     | `{instance?, recipient?}`                                                             | да     | тестовое сообщение мониторинга                                                                        |
| `monitorSummary`      | -                                                                                     | нет    | текст текущих инцидентов                                                                              |
| `monitorHint`         | -                                                                                     | нет    | подсказка по notification-manager                                                                     |
| `aiStatus`            | -                                                                                     | нет    | состояние AI-изображения                                                                              |
| `aiPrompt`            | `{mac?, layout, element, values?}`                                                    | нет    | промпт AI-изображения                                                                                 |
| `aiGenerate`          | `{mac?, layout, element, values?, fresh?}`                                            | да     | сгенерировать AI-изображение                                                                          |

## Ошибки

При `ok: false` причина указывается в `error`, иногда с `code`:

| код          | Значение                                                        |
| ------------ | --------------------------------------------------------------- |
| `invalid`    | Некорректные входные данные (для макетов со списком `problems`) |
| `unknown`    | Метка или точка доступа неизвестна                              |
| `notFound`   | Макет, шрифт или шаблон не найден                               |
| `exists`     | Имя или ID уже заняты                                           |
| `inUse`      | Макет назначен тегам                                            |
| `confirm`    | Требуется подтверждение                                         |
| `blocked`    | Запись заблокирована (защита отправки)                          |
| `failed`     | Другая ошибка                                                   |
| `params`     | Параметры не пригодны для использования (со списком `problems`) |
| `conflict`   | Макет был изменен в другом месте в это время                    |
| `deleted`    | Макет был удален в это время                                    |
| `unreadable` | Сохраненный макет не читается                                   |

`render`, `tagCmd`, `uploadImage`, `aiStatus`, `aiPrompt` и `aiGenerate` отвечают без `code`, только с `error`.
`aiGenerate` указывает тип ошибки в `errorKind`.
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/10-script-interface.md
title: Интерфейс скриптов
hash: Pj52pmj5rvDMOxCndHNRxm1XKZh0nhcgKJVnlOxB380=
---
# Интерфейс скриптов

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md) | Далее:
[Sentry и защита данных](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)

Скрипты (например, в адаптере `javascript`) управляют адаптером двумя способами: через состояния и через `sendTo`.

## Точки данных

Проще всего использовать кнопки под `openepaperlink.0.tags.<MAC>.cmd.*`:

```js
setState('openepaperlink.0.tags.<MAC>.cmd.send', true);
```

`cmd.send` отрисовывает назначенный макет и отправляет его, даже если содержимое не изменилось. Если содержимое не изменилось, адаптер после загрузки дополнительно отправляет AP-команду `refresh`, чтобы метка перерисовала его. Начиная с версии 0.8.0 это также относится к содержимому-изображению (путь к изображению), если AP отменяет `/current/<MAC>.raw`; без неё AP отбрасывает одинаковое изображение. Если AP отрисовывает изменённое содержимое так же, как изображение, которое показывает метка (например, скрытый элемент), адаптер отправляет `refresh` через 5 секунд после того, как AP сообщит об этом. Для содержимого-изображения (путь к изображению) это возможно только если AP отменяет показ изображения под `/current/<MAC>.raw` (предпросмотр на AP включён); в противном случае содержимое считается показанным, потому что метка уже показывает именно это изображение. Если превышен дневной лимит, `cmd.send` не отправляет неизменённое содержимое. Кроме того, есть `cmd.refresh`, `cmd.clear`, `cmd.reboot`, `cmd.scan` и `cmd.deepSleep` (см. [Состояния](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). Само назначение вы меняете через `content.layout`, `content.params` и `content.trigger`. Если метка всё ещё показывает содержимое AP (`content.source` = `ap`), триггеры отправляют данные только после первой отправки макета: после записи назначения один раз установите `cmd.send` в `true` или сохраните его в диалоге метки кнопкой **Сохранить назначение**.

## sendTo

Все команды отвечают `{ok, error?, ...}`. `help` выводит список всех команд; большинство из них предназначено для интерфейса. Для
скриптов предназначены следующие.

### Поиск MAC ярлыка

Командам нужен MAC ярлыка. `getTags` возвращает все ярлыки с псевдонимом и MAC:

```js
sendTo('openepaperlink.0', 'getTags', {}, answer => {
    const tag = answer.tags.find(t => t.alias === 'Küche');
    log(tag ? tag.mac : 'nicht gefunden');
});
```

Ответ содержит для каждого ярлыка, среди прочего, `mac`, `alias`, `width`, `height`, `available`, `linkAp`, `drawingAp`,
`contentState`, `sendsToday` и `lastError`, а также точки доступа в `aps`.

### Отправка макета

```js
const mac = '<MAC des Etiketts>';
sendTo('openepaperlink.0', 'render', { mac, layout: 'mein-layout', params: { raum: 'Küche' } }, answer => {
    log(JSON.stringify(answer));
});
```

- `layout`: ID сохранённого макета.
- `params`: значения параметров макета (необязательно).
- `force: true` отправляет данные даже без изменений.

В ответе указаны, среди прочего, путь (`path`: `json` или `image`), размер (`bytes`) и ориентировочное
время отрисовки. `skipped: 'unchanged'` означает: ярлык уже показывает это содержимое. `queued: true` означает: передача
ещё не завершена, результат будет отправлен после неё. Каждая отправка учитывается в дневном лимите. Если дневной лимит превышен,
`render` всё равно отправляет изменённое содержимое (с предупреждением в журнале); одинаковое содержимое с `force` в этом случае не отправляется
(`skipped: 'dailyLimit'`). `render` не меняет назначение: если у ярлыка есть триггеры, следующий снова отправит
назначенный макет.

### Команды для ярлыка

```js
sendTo('openepaperlink.0', 'tagCmd', { mac, cmd: 'refresh' });
```

`cmd`: `refresh`, `clear`, `reboot`, `scan` или `deepsleep`. `reboot` и `scan` работают только для ярлыков, подключённых
к одной из указанных точек доступа. Команды дойдут до ярлыка при следующем check-in.

### страницы

`page` переключает страницу метки (`{ mac, page }`, число, `"next"`, `"prev"` или `"home"`), `setPages` сохраняет `content.pages`, `getPagePlan` подсчитывает отправки плана. Подробности: [Страницы](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md#aus-skripten).

### LED

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#00ff00', count: 2 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Заставляет LED мигать и прекращает мигание (начиная с 0.9.0). Поля и ограничения описаны в разделе [LED из скриптов](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten). Реагировать на нажатия кнопок скрипт может через состояния в разделе [`events`](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#ereignisse-in-skripten).

### ИИ-изображение

```js
sendTo('openepaperlink.0', 'aiStatus', {}, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'aiPrompt', { layout: 'wetter', element: 'picture', mac }, answer => log(answer.prompt));
sendTo('openepaperlink.0', 'aiGenerate', { layout: 'wetter', element: 'picture', mac, fresh: true }, answer => {
    log(JSON.stringify(answer));
});
```

- `aiStatus`: поставщик, модель, задан ли ключ (сам ключ никогда не показывается), количество запросов сегодня, блокировки.
- `aiPrompt`: готовый промпт для элемента и ярлыка.
- `aiGenerate`: немедленно запрашивает изображение. Стоит денег и учитывается в дневном лимите запросов.
- `element`: ID элемента KI-изображения (в шаблоне библиотеки `picture`). `layout`: ID сохранённого макета.
- `mac` (необязательно) выбирает цвета ярлыка; без `mac` действуют чёрный, белый и красный. Параметры команда берёт из
  тестовых значений макета, а не из назначения.
- `fresh: true` всегда запрашивает заново (стоит денег); без `fresh` существующее изображение может быть возвращено без запроса
  (`requested: false`). При ошибках `errorKind` указывает тип (как в `ai.lastError`).

### Сохранение изображения

```js
const base64 = require('fs').readFileSync('/pfad/zum/bild.png').toString('base64');
sendTo('openepaperlink.0', 'uploadImage', { name: 'hintergrund.png', data: base64 }, answer => {
    log(JSON.stringify(answer));
});
```

Сохраняет PNG или JPEG (в виде Base64, не более 2 МБ и 2048 пикселей по каждой стороне) в
`openepaperlink.0.images/uploads/`. Ответ содержит `adapter`, `path`, `width`, `height` и `bytes`; с их помощью
вы указываете изображение в элементе изображения: `adapter` в **Адаптер (файловое хранилище)**, `path` в **Путь**. Имя файла адаптер очищает сам (умлауты заменяются, допускаются только буквы, цифры, `-` и `_`, не более 60 символов). Существующий файл
никогда не заменяется. Чтение файла с помощью `fs` должно быть разрешено в скрипт-адаптере.

### Метка по имени

Начиная с версии 0.10.0 каждая команда с `mac` также принимает `tag`: имя (псевдоним) или MAC-адрес метки, без учёта регистра. Поиск с помощью `getTags` в этом случае не нужен:

```js
sendTo('openepaperlink.0', 'send', { tag: 'Küche' });
```

Если у двух меток одинаковое имя, ответ будет `tag name is not unique: 2 tags`; неизвестное имя даёт `unknown tag Küche`. Если указаны оба, действует `mac`.

### Подсказка, изображение метки и Blockly

`notice` на некоторое время показывает подсказку на метке, `noticeEnd` завершает её, `getTagImage` возвращает изображение, которое показывает метка, в виде PNG-файла, а блоки Blockly вызывают эти команды. Все три описаны в разделе [Подсказка, Blockly и изображение метки](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md).

## Все команды

«Записывает» означает: команда что-то меняет (метку, макет, AP или файл). `mac` всегда можно заменить на `tag`. Список тот же, что и ответ на `help`. `preview` встречалась в старых редакциях спецификации, но никогда не существовала: `renderPreview` отрисовывает макет для редактора, `getTagImage` показывает то, что отображает метка.

| команда               | Данные                                                                                | Записывает | Эффект                                                                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `help`                | -                                                                                     | нет        | Список всех команд `{ok, help, commands: [{command, write, summary}]}` (`supportedMessages.help`), совпадает с этой таблицей                                               |
| `render`              | `{mac, layout, params?, force?, forceImage?}`                                         | Да         | отрисовывает и отправляет (происхождение «Команда»); назначение не меняет                                                                                                  |
| `send`                | `{mac}`                                                                               | Да         | отправляет назначение, как `cmd.send` (начиная с 0.10.0)                                                                                                                   |
| `notice`              | `{mac, text \| layout, title?, icon?, color?, params?, seconds?, led?, ignoreQuiet?}` | Да         | Страница подсказки (3.13), ответ `render` плюс `{notice, seconds, replaced, truncated?, ledError?}` (начиная с 0.10.0)                                                     |
| `noticeEnd`           | `{mac}`                                                                               | Да         | Немедленно завершает подсказку и возвращает к обычному режиму, `{ok, ended}` (начиная с 0.10.0)                                                                            |
| `getTagImage`         | `{mac, scale?, fresh?, data?}`                                                        | нет        | Изображение, которое метка показывает после последней передачи (читает AP), в виде PNG: `{file, path, url, width, height, scale, readAt, state, data?}` (начиная с 0.10.0) |
| `page`                | `{mac, page}`                                                                         | Да         | Переключает страницу (число, `next`, `prev`, `home`)                                                                                                                       |
| `setPages`            | `{mac, pages}`                                                                        | Да         | `content.pages` проверяет и записывает                                                                                                                                     |
| `getPagePlan`         | `{mac, pages?}`                                                                       | нет        | План страниц и отправки за день                                                                                                                                            |
| `setLayout`           | `{mac, layout, params?, trigger?}`                                                    | Да         | Изменяет назначение (ID макета или объект)                                                                                                                                 |
| `setAssignment`       | `{mac, source, layout?, params?, trigger?, drawingApWanted?}`                         | Да         | Назначение из интерфейса                                                                                                                                                   |
| `tagCmd`              | `{mac, cmd}`                                                                          | Да         | `refresh`, `clear`, `reboot`, `scan`, `deepsleep`                                                                                                                          |
| `tagCommand`          | `{mac, cmd, confirm, deleteCustom?}`                                                  | Да         | Команда метки из диалога, с подтверждением                                                                                                                                 |
| `led`                 | `{mac, color, count?, speed?, pause?, repeats?, flash?}`                              | Да         | LED мигает (поля задаются прямо в сообщении)                                                                                                                               |
| `ledStop`             | `{mac}`                                                                               | Да         | Останавливает LED                                                                                                                                                          |
| `setTagConfig`        | `{mac, alias?, contentMode?, modeConfig?, rotate?, lut?, invert?, drawingAp?}`        | Да         | Настройки метки                                                                                                                                                            |
| `setTagActions`       | `{mac, ...}`                                                                          | Да         | Действия кнопок метки                                                                                                                                                      |
| `sendTestMessage`     | `{mac, button, message}`                                                              | Да         | Тестовое сообщение действия кнопки                                                                                                                                         |
| `sendProbe`           | `{mac, forceImage?}`                                                                  | Да         | Пробная отправка из диалога метки                                                                                                                                          |
| `getTags`             | -                                                                                     | нет        | Метки и AP для скриптов и интерфейса                                                                                                                                       |
| `getTag`              | `{mac}`                                                                               | нет        | Подробности метки                                                                                                                                                          |
| `getContentCards`     | `{mac}`                                                                               | нет        | Виды содержимого метки                                                                                                                                                     |
| `getAps`              | -                                                                                     | нет        | Список AP                                                                                                                                                                  |
| `getApConfig`         | `{ap, live?}`                                                                         | нет        | Настройки AP                                                                                                                                                               |
| `setApConfig`         | `{ap, values, confirm}`                                                               | Да         | Изменяет настройки AP, с подтверждением                                                                                                                                    |
| `rebootAp`            | `{ap, confirm}`                                                                       | Да         | Перезапускает AP, с подтверждением                                                                                                                                         |
| `discover`            | `{aps?}`                                                                              | нет        | Поиск AP                                                                                                                                                                   |
| `getLayouts`          | -                                                                                     | нет        | Список макетов                                                                                                                                                             |
| `listLayouts`         | -                                                                                     | нет        | то же, что `getLayouts` (старое название)                                                                                                                                  |
| `getLayout`           | `{id}`                                                                                | нет        | Читает макет                                                                                                                                                               |
| `saveLayout`          | `{layout, expectedVersion, create?}`                                                  | Да         | Сохраняет макет (счётчик версий)                                                                                                                                           |
| `copyLayout`          | `{id, newId, name?}`                                                                  | Да         | Копирует макет                                                                                                                                                             |
| `deleteLayout`        | `{id, confirmed}`                                                                     | Да         | Удаляет макет, только после подтверждения                                                                                                                                  |
| `exportLayout`        | `{id}`                                                                                | нет        | Макет как файл (3.13)                                                                                                                                                      |
| `importLayout`        | `{file}`                                                                              | Да         | Импорт файла макета                                                                                                                                                        |
| `getLibrary`          | `{size?}`                                                                             | нет        | Шаблоны библиотеки                                                                                                                                                         |
| `copyFromLibrary`     | `{id, newId, size, name}`                                                             | Да         | Копирует шаблон из библиотеки                                                                                                                                              |
| `getChartData`        | `{layout, params?}`                                                                   | нет        | Данные истории предпросмотра редактора                                                                                                                                     |
| `checkQr`             | `{tag, layout, params?}`                                                              | нет        | Читаемость QR-кодов макета на этикетке: модули, пиксели на модуль, причина                                                                                                 |
| `renderPreview`       | `{layout, mac?, size?, params?}`                                                      | нет        | Предпросмотр редактора (только отрисовка, изображение и светофор возвращаются)                                                                                             |
| `previewSetup`        | `{layout, mac?, size?, params?}`                                                      | нет        | Настройки отрисовки предпросмотра редактора                                                                                                                                |
| `getFonts`            | -                                                                                     | нет        | Шрифты на APs и в пакете, со сравнением всех APs и макетов для каждого шрифта (`overview`)                                                                                 |
| `getFont`             | `{name, ap?}`                                                                         | нет        | Читает файл шрифта                                                                                                                                                         |
| `getSymbols`          | -                                                                                     | нет        | Список символов с группами (`groups`) и ключевыми словами для поиска (`terms`)                                                                                             |
| `planFontUpload`      | `{name}`                                                                              | нет        | Планирует загрузку шрифта                                                                                                                                                  |
| `uploadFont`          | `{name, token}`                                                                       | Да         | Загружает шрифт на AP, только после подтверждения                                                                                                                          |
| `uploadImage`         | `{name, data}`                                                                        | Да         | Сохраняет изображение (PNG, JPEG в Base64) в адаптере                                                                                                                      |
| `getGhosts`           | -                                                                                     | нет        | Призрачные записи                                                                                                                                                          |
| `removeGhosts`        | `{confirm, objects, apEntries}`                                                       | Да         | Удаляет призрачные записи, только после подтверждения                                                                                                                      |
| `getVisProjects`      | `{instance?}`                                                                         | нет        | Список проектов VIS-1 (3.16)                                                                                                                                               |
| `importVis`           | `{instance?, project, views?, templates?, dryRun?}`                                   | Да         | Импорт представлений VIS как стартовых макетов (3.16)                                                                                                                      |
| `getNotifyInstances`  | -                                                                                     | нет        | Экземпляры Melder для действий кнопок                                                                                                                                      |
| `getMonitorInstances` | -                                                                                     | нет        | Экземпляры Melder в виде списка `{label, value}` (раздел "Уведомления", 3.14.8)                                                                                            |
| `sendMonitorTest`     | `{instance?, recipient?}`                                                             | Да         | Тестовое сообщение мониторинга без данных с сохраненными значениями; ответ `{result}` или `{error}`                                                                        |
| `monitorSummary`      | -                                                                                     | нет        | Текст "Текущие инциденты"                                                                                                                                                  |
| `monitorHint`         | -                                                                                     | нет        | Подсказка к `notification-manager` (пусто без его экземпляра)                                                                                                              |
| `aiStatus`            | -                                                                                     | нет        | Состояние ИИ-изображения                                                                                                                                                   |
| `aiPrompt`            | `{mac?, layout, element, values?}`                                                    | нет        | Промпт ИИ-изображения                                                                                                                                                      |
| `aiGenerate`          | `{mac?, layout, element, values?, fresh?}`                                            | Да         | Запросить ИИ-изображение сейчас                                                                                                                                            |

## Ошибка

При `ok: false` причина указана в `error`, иногда с `code`:

| code         | Значение                                                   |
| ------------ | ---------------------------------------------------------- |
| `invalid`    | Неверный ввод (для макетов со списком `problems`)          |
| `unknown`    | Метка или АП неизвестны                                    |
| `notFound`   | Макет, шрифт или шаблон не найден                          |
| `exists`     | Имя или ID уже занято                                      |
| `inUse`      | Макет назначен меткам                                      |
| `confirm`    | Требуется подтверждение                                    |
| `blocked`    | Запись заблокирована (блокировка отправки)                 |
| `failed`     | прочая ошибка                                              |
| `params`     | Параметр не может быть использован (со списком `problems`) |
| `conflict`   | Макет тем временем был изменен в другом месте              |
| `deleted`    | Макет тем временем был удален                              |
| `unreadable` | сохраненный макет нечитаем                                 |

`render`, `tagCmd`, `uploadImage`, `aiStatus`, `aiPrompt` и `aiGenerate` отвечают без `code`, только с `error`;
`aiGenerate` указывает вид ошибки в `errorKind`.
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/10-script-interface.md
title: Интерфейс скриптов
hash: iudL0vnEGemIH3N0JkzHKLUQt1PhyIIDUjd32IQDMnU=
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

`cmd.send` отрисовывает назначенный макет и отправляет его, даже если содержимое не изменилось. Кроме того, есть `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` и `cmd.deepSleep` (см. [Состояния](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). Само назначение
вы меняете через `content.layout`, `content.params` и `content.trigger`. Если на ярлыке всё ещё отображается содержимое AP
(`content.source` = `ap`), триггеры начнут отправлять данные только после первой отправки макета: после записи
назначения один раз установите `cmd.send` в `true` или в диалоге ярлыка нажмите **Сохранить назначение**.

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
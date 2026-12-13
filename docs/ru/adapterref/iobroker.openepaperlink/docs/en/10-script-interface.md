---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md
title: Интерфейс скриптов
hash: 6M7YRTlvfnKTOeGZHgCCSw+POeOURiuC+498BJuLy2k=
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

`cmd.send` отрисовывает назначенный макет и отправляет его, даже если содержимое не изменилось. Есть также `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` и `cmd.deepSleep` (см. [Состояния](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). Сам назначенный макет вы меняете
через `content.layout`, `content.params` и `content.trigger`. Если метка всё ещё показывает содержимое точки доступа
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

### ИИ-изображение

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
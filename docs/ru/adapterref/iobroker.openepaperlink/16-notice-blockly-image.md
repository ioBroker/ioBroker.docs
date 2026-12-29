---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md
title: Примечание, Blockly и изображение метки
hash: PFmmIflug7+e5o1HSR48S4z9E3Gv1odEca7+VNjEtSs=
---
# Примечание, Blockly и изображение метки

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Страницы](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md) | Далее:
[QR-код](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md)

Начиная с версии 0.10.0 скрипт может показать на метке короткое уведомление, использовать собственные блоки Blockly и запросить изображение, которое отображает метка.

## Примечание

Уведомление - это страница, которую адаптер показывает в течение некоторого времени, например "В дверь позвонили", когда звонит дверной звонок. После этого метка возвращается к той странице, которую показывала бы без уведомления. Адаптер строит уведомление по размеру, цветам и креплению метки: строка заголовка с названием, значок и текст. Текст, который не помещается даже при самом мелком шрифте, заканчивается на `...`.

![Уведомления в размерах 296x128, 128x296 (повёрнутое), 400x300 и 640x384](../../../de/docs/images/de/notice.png)

### Показать уведомление

```js
sendTo('openepaperlink.0', 'notice', { tag: 'Flur', text: 'Es hat an der Tür geklingelt', icon: 'doorbell', led: true }, answer => {
    log(JSON.stringify(answer));
});
```

| Поле               | Значение                                                                                                                                                                                            | Значение по умолчанию              |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `tag` или `mac`    | Имя (псевдоним) или MAC метки                                                                                                                                                                       | Долг                               |
| `text`             | Текст уведомления, от 1 до 200 символов                                                                                                                                                             | Обязательно, кроме случая `layout` |
| `title`            | Заголовок в строке заголовка, не более 60 символов                                                                                                                                                  | "Уведомление" в системном языке    |
| `icon`             | Значок из прилагаемых символов MDI, например `doorbell`, `washing-machine`, `alert` (список в редакторе под **Значок**)                                                                             | без значка                         |
| `color`            | Цвет значка: `accent` (красный или жёлтый, в зависимости от метки) или `black`                                                                                                                      | `accent`                           |
| `layout`, `params` | Собственная разметка с параметрами вместо текста (как у `render`)                                                                                                                                   |                                    |
| `seconds`          | Минимальная длительность уведомления: от 10 до 86400, или 0 до нажатия кнопки либо `noticeEnd` (не более 24 часов)                                                                                  | 120                                |
| `led`              | `true` заставляет светодиод мигать акцентным цветом, или шаблон светодиода как у `led` ([Светодиод из скриптов](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten)) | без светодиода                     |
| `ignoreQuiet`      | Показывать уведомление также в период покоя метки                                                                                                                                                   | `false`                            |

Ответ - это ответ `render`, а также `notice` (`true`), `seconds`, `replaced` (более раннее уведомление было видно и заменено) и `truncated` (текст был сокращён). Без скрипта текст записывается в `tags.<MAC>.cmd.notice`: обычный текст показывает уведомление с настройками по умолчанию, текст, начинающийся с `{`, считается JSON с полями выше, пустой текст завершает уведомление. Ошибки на этом состоянии попадают в `content.lastError` и в журнал как предупреждение.

### Сколько остаётся уведомление

Метка забирает уведомление при следующей отметке. Только тогда начинается время из `seconds`; поэтому уведомление остаётся не менее этого времени. Если метка не забрала уведомление в течение 10 минут, оно истекает, и метка получает обратно свою страницу. Уведомление, которое закончилось бы во время сна AP, завершается за одну минуту до его начала.

Пока уведомление видно:

- Триггеры, план страниц и возврат к странице плана ждут. Они не теряются: когда уведомление заканчивается, метка показывает страницу, которая тогда подошла по плану.
- Нажатие кнопки **подтверждает** уведомление. Кнопка для страниц после этого листает как обычно.
- `render`, `send`, `cmd.send`, **Отправить пробу** и команды страниц завершают уведомление, когда отправляют своё содержимое.
- Новое назначение (`setAssignment`, `setLayout`, блок "Назначить разметку", `content.layout`) не завершает уведомление. Возврат тогда покажет новое назначение.
- Второе уведомление заменяет первое.

Возврат - это отправка, как и команда: она выходит и за границу дня метки. Если она не удалась (AP офлайн, сон AP), адаптер повторит попытку, как только AP снова будет доступен, в конце сна AP или каждые 5 минут, и запишет предупреждение.

### границы

Адаптер отклоняет уведомление (ответ `ok: false` с причиной) и не доставляет его позже:

- в период покоя метки (`quiet time until 06:00`), кроме случая с `ignoreQuiet`;
- по лимиту **Уведомлений на метку в день** (настройки экземпляра, вкладка **Защитные ограничения**, по умолчанию 10, 0 отключает уведомления): `notice limit of 10 reached today`;
- если AP офлайн, во время сна AP или если метка недоступна;
- если метка показывает содержимое AP (`notice needs content source "layout"`);
- если у метки нет разметки, к которой она может вернуться (`assigned layout <id> does not exist`, `notice needs an assigned layout to return to`).

Каждое уведомление стоит две отправки: само уведомление и возврат. При значении по умолчанию в 10 уведомлений ошибка в скрипте стоит не более 20 отправок в день.

**Светодиод:** метка забирает шаблон светодиода при отметке после изображения, поэтому светодиод мигает вскоре после появления уведомления. Пока шаблон ожидает, адаптер удерживает изображения до 2 минут; поэтому возврат короткого уведомления может прийти немного позже.

### Точки данных

| Точка данных                      | Значение                                                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `tags.<MAC>.cmd.notice`           | Показать уведомление (текст или JSON), пустой текст его завершает                                                   |
| `tags.<MAC>.content.notice`       | Текущее уведомление как JSON (`state`, `since`, `until`, `title`, `text` или `layout`), пусто, если уведомления нет |
| `tags.<MAC>.content.noticesToday` | Уведомления сегодня                                                                                                 |

Текущее уведомление переживает перезапуск адаптера. Возврат на 0.9.0: сначала завершите уведомления через `noticeEnd`; 0.9.0 их не знает, новые состояния останутся без функции.

## Blockly

Адаптер добавляет восемь блоков для редактора Blockly адаптера `javascript`. Они находятся в категории **sendTo**:

![Блоки адаптера в категории sendTo](../../../de/docs/images/de/blockly-blocks.png)

| блокировать                   | команда                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------- |
| Показать уведомление          | `notice`                                                                                |
| Скрыть подсказку              | `noticeEnd`                                                                             |
| Переключить страницу          | `page` (следующая, предыдущая, страница плана или номер)                                |
| Отправить этикетку            | `send`, с макетом `render`                                                              |
| Назначение макета             | `setAssignment`, триггер остаётся                                                       |
| Мигание светодиода            | `led`                                                                                   |
| Команда этикетки              | `tagCmd`                                                                                |
| Получить изображение этикетки | `getTagImage`, записывает путь к файлу в переменную и затем выполняет блоки под "затем" |

Каждый блок получает этикетку по имени или MAC-адресу и выбирает экземпляр. Параметры задаются в виде JSON-текста, например `{"room":"Küche"}`; если он
не является корректным JSON, блок записывает предупреждение и ничего не отправляет. Ошибки адаптера (например, "unknown tag") появляются
в журнале скрипта как предупреждение. Блоки появляются после установки адаптера; для этого один раз перезагрузите редактор скриптов.
Скрипты с этими блоками в версиях до 0.10.0 показывают неизвестные блоки.

## Изображение этикетки

`getTagImage` возвращает изображение, которое показывает этикетку, в виде PNG-файла: то изображение, которое адаптер считывает с AP после последней передачи, а не предпросмотр адаптера. Поэтому в нём также отображается содержимое AP.
[QR-коды](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wo-das-passwort-steht) в нём скрыты.

```js
sendTo('openepaperlink.0', 'getTagImage', { tag: 'Küche', scale: 3 }, answer => {
    if (answer.ok) {
        sendTo('telegram.0', 'send', { text: answer.path, caption: answer.name });
    }
});
```

| Поле            | Значение                                                                                             | Значение по умолчанию |
| --------------- | ---------------------------------------------------------------------------------------------------- | --------------------- |
| `tag` или `mac` | Имя (псевдоним) или MAC метки                                                                        | Долг                  |
| `scale`         | Размер в 1-4 раза больше пикселей этикетки (без сглаживания); длинная сторона не более 2048 пикселей | 2                     |
| `fresh`         | Сначала заново прочитать изображение с AP                                                            | `false`               |
| `data`          | Дополнительно вернуть PNG в виде Base64 в `data`                                                     | `false`               |

Ответ содержит `width`, `height`, `scale`, `readAt` (когда изображение было прочитано с AP), `state` (`content.state`; `sent` или
`waiting` означает: новое изображение уже в пути), `path` (файл на хосте ioBroker, для датчиков на том же хосте), `file`
(`iobfile://...`, для датчиков, которые читают файловое хранилище) и `url`. Если изображения ещё нет, ответ будет
`no image of this tag yet`.

**Конфиденциальность:** изображение, которое отправляет датчик, покидает дом и может показывать личное (календарь, имена, кто находится дома).

## Примеры

| Скрипт                 | Что это делает                                                                                      |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| `oepl-notice-doorbell` | Звонок в дверь: уведомление с символом и светодиодом, не более одного в минуту                      |
| `oepl-notice-washer`   | Мощность стиральной машины после работы менее 3 Вт в течение 3 минут: уведомление до нажатия кнопки |
| `oepl-telegram-image`  | Вопрос в Telegram "/bild Küche" или "Was zeigt Küche?": бот отвечает изображением                   |

Скрипты находятся в [`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts),
каждый в виде JavaScript и Blockly (импорт как описано в [Примеры](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md#vor-dem-ersten-beispiel)). Пример для Telegram
отвечает только на личные сообщения от ID пользователей из `allowedUserIds` (в Blockly - блок "setze allowedUserIds"); при пустом списке он не отвечает
никому. Ваш ID появляется в `telegram.0.communicate.requestUserId` после сообщения боту, см.
[Telegram: кто может писать](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md#telegram-wer-schreiben-darf).
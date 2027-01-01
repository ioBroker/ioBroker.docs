---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md
title: Внимание, Blockly и тег image
hash: ExnMiHNJs0fBC8qPjNkaO2W/GfBIXSDwbdS7deTR5bQ=
---
# Уведомление, Blockly и изображение тега

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [Страницы](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md) | Далее:
[QR-код](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)

Начиная с версии 0.10.0, скрипт может показывать на теге короткое уведомление, использовать собственные блоки Blockly и запрашивать изображение, которое показывает тег.

## Уведомление

Уведомление - это страница, которую адаптер показывает некоторое время, например «Кто-то у двери», когда звонит дверной звонок. После этого тег возвращается к странице, которую показывал бы без уведомления. Адаптер строит уведомление в размере, цветах и креплении тега: заголовок с названием, символ и текст. Текст, который не помещается даже в самом мелком размере шрифта, заканчивается `...`.

![Уведомления в 296x128, 128x296 (повернутом), 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/notice.png)

### Показать уведомление

```js
sendTo('openepaperlink.0', 'notice', { tag: 'Hall', text: 'Someone is at the door', icon: 'doorbell', led: true }, answer => {
    log(JSON.stringify(answer));
});
```

| Поле               | Значение                                                                                                                                                                                               | По умолчанию                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| `tag` или `mac`    | Имя (псевдоним) или MAC тега                                                                                                                                                                           | необходимый                       |
| `text`             | Текст уведомления, от 1 до 200 символов                                                                                                                                                                | обязательно, если только `layout` |
| `title`            | Заголовок в шапке, не более 60 символов                                                                                                                                                                | «Уведомление» на языке системы    |
| `icon`             | Символ из встроенных символов MDI, например `doorbell`, `washing-machine`, `alert` (список в редакторе в разделе **Символ**)                                                                           | без символа                       |
| `color`            | Цвет символа: `accent` (красный или желтый, в зависимости от тега) или `black`                                                                                                                         | `accent`                          |
| `layout`, `params` | Собственный макет с параметрами вместо текста (например, `render`)                                                                                                                                     |                                   |
| `seconds`          | Минимальное время, которое уведомление остается: от 10 до 86400, либо 0 до нажатия кнопки или `noticeEnd` (не более 24 часов)                                                                          | 120                               |
| `led`              | `true` мигает светодиодом акцентным цветом, или шаблон светодиода, например `led` ([Светодиод из скриптов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts)) | без светодиода                    |
| `ignoreQuiet`      | Показывать уведомление также в период тишины тега                                                                                                                                                      | `false`                           |

Ответ - это ответ `render` плюс `notice` (`true`), `seconds`, `replaced` (предыдущее уведомление было видимым и заменено) и `truncated` (текст был сокращен). Без скрипта запишите текст в `tags.<MAC>.cmd.notice`: простой текст показывает уведомление с значениями по умолчанию, текст, начинающийся с `{`, читается как JSON с полями выше, пустой текст завершает уведомление. Ошибки этого состояния попадают в `content.lastError` и как предупреждение в журнал.

### Как долго остается уведомление

Тег получает уведомление при следующей отметке о связи. Время в `seconds` начинается именно тогда, поэтому уведомление остается не меньше этого времени. Если тег не получает уведомление в течение 10 минут, оно отбрасывается, и тег снова получает свою страницу. Уведомление, которое закончилось бы в период сна точки доступа (AP), завершается за одну минуту до него.

Пока уведомление показывается:

- Триггеры, план страниц и возврат к странице плана ждут. Они не теряются: когда уведомление заканчивается, тег показывает страницу, которая должна быть показана в этот момент.
- **Нажатие кнопки** подтверждает уведомление. Кнопка для страниц затем меняет страницу, как обычно.
- `render`, `send`, `cmd.send`, **Отправить запрос** и команды страниц завершают уведомление, когда отправляют собственное содержимое.
- Новое назначение (`setAssignment`, `setLayout`, блок «назначить макет», `content.layout`) не завершает уведомление. Возврат тогда покажет новое назначение.
- Второе уведомление заменяет первое.

Возврат - это отправка, как и команда: он также выходит за пределы дневного лимита тега. Если он не удается (AP недоступна, период сна AP), адаптер повторяет попытку, когда AP снова доступна, по окончании периода сна или каждые 5 минут, и выводит одно предупреждение.

### Пределы

Адаптер отклоняет уведомление (ответ `ok: false` с причиной) и не наверстывает его:

- в период тишины тега (`quiet time until 06:00`), если только `ignoreQuiet`;
- сверх лимита **Уведомления на тег и день** (настройки экземпляра, вкладка **Лимиты защиты**, по умолчанию 10, 0 отключает уведомления): `notice limit of 10 reached today`;
- когда AP недоступна, в период сна AP или когда тег недоступен;
- когда тег показывает содержимое AP (`notice needs content source "layout"`);
- когда у тега нет макета, к которому можно вернуться (`assigned layout <id> does not exist`, `notice needs an assigned layout to return to`).

Каждое уведомление стоит две отправки: само уведомление и возврат. Таким образом, при значении по умолчанию в 10 уведомлений ошибка скрипта может стоить не более 20 отправок в день.

**Светодиод:** тег принимает шаблон светодиода при отметке о связи после изображения, поэтому светодиод начинает мигать вскоре после появления уведомления. Пока шаблон ожидает, адаптер удерживает изображения до 2 минут, поэтому возврат короткого уведомления может наступить немного позже.

### Штаты

| Состояние                         | Значение                                                                                                               |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `tags.<MAC>.cmd.notice`           | Показать уведомление (текст или JSON), пустой текст завершает его                                                      |
| `tags.<MAC>.content.notice`       | Текущее уведомление в виде JSON (`state`, `since`, `until`, `title`, `text` или `layout`), пусто, если уведомления нет |
| `tags.<MAC>.content.noticesToday` | Уведомления сегодня                                                                                                    |

Адаптер сохраняет действующее уведомление при перезапуске. При возврате к 0.9.0: сначала завершите уведомления командой `noticeEnd`; 0.9.0 их не знает, новые состояния останутся без функции.

## Blockly

Адаптер добавляет восемь блоков для редактора Blockly адаптера `javascript`. Они находятся в категории **sendTo**:

![Блоки адаптера в категории sendTo](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/blockly-blocks.png)

| Блок                      | Командование                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------- |
| показать уведомление      | `notice`                                                                                    |
| завершить уведомление     | `noticeEnd`                                                                                 |
| сменить страницу          | `page` (следующая, предыдущая, страница плана или номер)                                    |
| отправить тег             | `send`, с макетом `render`                                                                  |
| назначить макет           | `setAssignment`, триггер остается                                                           |
| мигнуть светодиодом       | `led`                                                                                       |
| команда тегу              | `tagCmd`                                                                                    |
| получить изображение тега | `getTagImage`, сохраняет путь к файлу в переменной и затем выполняет блоки в разделе «then» |

Каждый блок получает тег по имени или MAC-адресу и выбирает экземпляр. Параметры представляют собой текст JSON, например `{"room":"Kitchen"}`; если он не является допустимым JSON, блок записывает предупреждение и ничего не отправляет. Ошибки адаптера (например, «unknown tag») отображаются как предупреждение в журнале скрипта. Блоки появляются после установки адаптера; перезагрузите редактор скриптов один раз. Скрипты с этими блоками показывают неизвестные блоки в версиях до 0.10.0.

## Изображение тега

`getTagImage` возвращает изображение, которое отображает тег, в виде PNG-файла: изображение, которое адаптер считывает из AP после последней передачи, а не предпросмотр адаптера. Поэтому также отображается содержимое AP.
[QR-коды](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#where-the-password-is) описаны в этом разделе.

```js
sendTo('openepaperlink.0', 'getTagImage', { tag: 'Kitchen', scale: 3 }, answer => {
    if (answer.ok) {
        sendTo('telegram.0', 'send', { text: answer.path, caption: answer.name });
    }
});
```

| Поле            | Значение                                                                                           | По умолчанию |
| --------------- | -------------------------------------------------------------------------------------------------- | ------------ |
| `tag` или `mac` | Имя (псевдоним) или MAC тега                                                                       | необходимый  |
| `scale`         | От 1 до 4 раз больше пикселей тега (без сглаживания); длинная сторона имеет не более 2048 пикселей | 2            |
| `fresh`         | Сначала заново считать изображение из AP                                                           | `false`      |
| `data`          | Также вернуть PNG в виде Base64 в `data`                                                           | `false`      |

Ответ содержит `width`, `height`, `scale`, `readAt` (если изображение было считано из AP), `state` (`content.state`; `sent` или `waiting` означает: новое изображение в пути), `path` (файл на хосте ioBroker, для мессенджер-адаптеров на том же хосте), `file` (`iobfile://...`, для мессенджер-адаптеров, которые читают файловое хранилище) и `url`. Если изображения пока нет, ответ: `no image of this tag yet`.

**Конфиденциальность:** изображение, отправленное мессенджер-адаптером, покидает дом и может показывать личные вещи (календарь, имена, кто находится дома).

## Примеры

| Сценарий               | Что он умеет                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| `oepl-notice-doorbell` | Звонок в дверь: уведомление с символом и светодиодом, не чаще одного раза в минуту                       |
| `oepl-notice-washer`   | Мощность стиральной машины ниже 3 Вт в течение 3 минут после цикла стирки: уведомление до нажатия кнопки |
| `oepl-telegram-image`  | Вопрос в Telegram «/image Kitchen» или «Что показывает Kitchen?»: бот отвечает изображением              |

Скрипты находятся в [`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts), каждый в виде JavaScript и Blockly (импорт как в [Примерах](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md#before-the-first-example)). Пример для Telegram отвечает только на личные сообщения от пользовательских ID из `allowedUserIds` (в Blockly - блок «set allowedUserIds»); с пустым списком он не отвечает никому. Найдите свой ID в `telegram.0.communicate.requestUserId` после сообщения боту, см. [Telegram: кто может писать](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md#telegram-who-may-write).
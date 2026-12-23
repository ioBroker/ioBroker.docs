---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/15-pages.md
title: Страницы
hash: ycvpfsBAO1r33LE4HqheSfUKsVQMM/ephjebTjvvc2s=
---
# страницы

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Кнопки и светодиод](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md) | Далее:
[Подсказка, Blockly и изображение этикетки](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md)

Этикетка может по очереди показывать несколько макетов: утром погоду, в обед календарь вывоза мусора, вечером выработку солнечной энергии.
Каждый из них - это страница. Этикетка переключает страницу по кнопке, по расписанию или когда выполняется условие. Страницы
доступны начиная с версии 0.10.0.

**Каждое переключение страницы - это отправка.** Этикетка получает новое изображение по радиоканалу, а это расходует батарею. Этикетка, которая в течение дня каждые 10 минут переключает страницу, потребляет во много раз больше батареи, чем этикетка, которая перерисовывается один раз в час. Диалог показывает, сколько отправок в день нужно вашему плану.

## Настройка страниц

![Диалог этикетки, раздел Страницы](../../../de/docs/images/de/tag-pages.png)

Откройте [диалог этикетки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog). Под макетом находится раздел **Страницы**; нажмите
**Настроить страницы**.

- **Страница 1** - это макет, назначенный выше, с его параметрами и триггером. Здесь вы задаете ей только имя.
- **Добавить страницу** создает страницы со 2 по 8. У каждой есть макет, его параметры, триггер и имя
  (пусто = имя макета).
- **Показывать только при выполнении условия:** страница пропускается, пока условие не выполнено, например страница с вывозом мусора только за день до вывоза. Условие работает так же, как [условия в редакторе макета](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md).
- Стрелки перемещают страницу, корзина удаляет ее. Записи расписания удаленной страницы удаляются вместе с ней.
- **Сохранить страницы** записывает все в `tags.<MAC>.content.pages`.
- Если показываемая страница удалена или все страницы убраны, этикетка получает страницу из расписания (без страниц - страницу 1)
  так же, как при переключении по расписанию: после времени покоя и минимального интервала. До этого `content.page` равно 0.

Триггер страницы действует только тогда, когда эта страница показывается. Время покоя и дневной лимит задаются один раз на странице 1,
они действуют для всех страниц.

## Расписание

Расписание определяет, какая страница показывается, пока никто не нажимает кнопку.

| Расписание                      | Эффект                                                                                                                              |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Без расписания (страница 1)** | Показывается страница 1; другие страницы - только по кнопке или команде.                                                            |
| **Время суток**                 | Начиная с указанного времени показывается страница до следующей записи. Каждую запись можно ограничить днями недели. До 48 записей. |
| **Такт**                        | Минуты на каждую страницу, начиная с полуночи по кругу. Страница с 0 минут пропускается.                                            |

- Страница, условие которой не выполнено, пропускается; расписание берет запись перед ней. Если ни одна страница не подходит, показывается страница 1.
- Переключение по расписанию - это автоматическая отправка: она ждет окончания времени покоя и минимального интервала и отменяется на границе дня.
- Если меняется состояние, на которое ссылается условие, адаптер ждет 10 секунд и затем заново проверяет расписание.

### Сколько отправок в день

Под расписанием диалог показывает строку вида: "План требует около 14 отправок в день (3 переключения страниц, 11 отправок по триггерам); дневной лимит 48." Адаптер считает день недели с наибольшим числом отправок. Триггер "При изменении" и условия он заранее подсчитать не может, строка их называет. При превышении 80 процентов дневного лимита строка становится желтой, при превышении лимита - красной.

Пример: три страницы с тактом 10 минут и временем покоя с 22:00 до 5:00 требуют 102 переключения страниц в день, что более чем вдвое превышает заданный дневной лимит 48. При 30 минутах на страницу их 33.

## Кнопки

У этикетки с кнопками каждая кнопка может листать страницы вместо того, чтобы выполнять свои [действия](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#tasten): **Следующая страница**, **Предыдущая страница**, **Страница по расписанию** или фиксированная страница. Переход вперед и назад идет по кругу и пропускает страницы, условие которых не выполнено. Действия такой кнопки не выполняются, а ее правило светодиода - выполняется. При настройке страниц кнопка 1 листает вперед, кнопка 2 - назад.

После нажатия этикетка показывает новую страницу примерно через 10 секунд (измерено на 2,9-дюймовой этикетке серии M3). После этого действует следующее:

- **Возврат на страницу расписания через** (по умолчанию 10 минут) возвращает к странице по расписанию. 0 = страница остается, пока не изменится страница по расписанию.
- Переключение по расписанию в это время меняет только ту страницу, к которой этикетка вернется.
- Возврат происходит и сверх дневного лимита, но не чаще, чем указано в [изображениях после нажатия](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#das-bild-nach-dem-druck) (по умолчанию 20) в день. После этого он ждет следующего переключения по расписанию.
- Когда достигнут лимит изображений после нажатия, кнопки в этот день больше не листают страницы.

## Из скриптов

| Точка данных                                              | Эффект                                                                                                                                                    |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tags.<MAC>.content.pages`                                | Страницы в виде JSON (см. ниже). Недопустимое значение отклоняется, старое остается.                                                                      |
| `tags.<MAC>.content.page`                                 | Показываемая страница (0 = не известна, страница по расписанию следует); записанное число переключает на эту страницу, даже если ее условие не выполнено. |
| `tags.<MAC>.content.pageCount`                            | Количество страниц.                                                                                                                                       |
| `tags.<MAC>.content.pageName`                             | Имя показываемой страницы.                                                                                                                                |
| `tags.<MAC>.cmd.pageNext`, `cmd.pagePrev`, `cmd.pageHome` | Следующая страница, предыдущая страница, страница по расписанию.                                                                                          |

Команда страницы считается так же, как `cmd.send`: она выполняется и сверх дневного лимита. После этого этикетка возвращается на страницу расписания, как и после нажатия.

```js
sendTo('openepaperlink.0', 'page', { mac: '<MAC>', page: 2 }, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'getPagePlan', { mac: '<MAC>' }, answer => log(JSON.stringify(answer.budget)));
```

`page` принимает число, `"next"`, `"prev"` или `"home"`. `setPages` сохраняет `pages` так же, как диалог. `getPagePlan` проверяет черновик (`pages`) или сохраненные страницы и отвечает количеством отправок (`budget`), страницей расписания сейчас и следующим переключением.

### Структура `content.pages`

```json
{
    "pages": [
        { "name": "Solar", "layout": "solar", "trigger": { "mode": "interval", "intervalMin": 30 } },
        {
            "layout": "abfall",
            "trigger": { "mode": "change" },
            "when": { "source": { "state": "0_userdata.0.abfall.morgen" }, "op": "==", "value": true }
        }
    ],
    "startName": "Wetter",
    "plan": {
        "mode": "times",
        "times": [
            { "page": 1, "at": "05:00" },
            { "page": 2, "at": "11:00", "days": [1, 2, 3, 4, 5] },
            { "page": 3, "at": "17:00" }
        ]
    },
    "buttons": { "1": "next", "2": "prev" },
    "homeAfterMin": 10
}
```

- `pages` содержит страницы со 2 по 8; страница 1 остается в `content.layout`, `content.params` и `content.trigger`.
- `trigger` одной странице имеет ключи `content.trigger` без `quiet` и `maxPerDay`.
- `plan` - это `{ "mode": "times", "times": [...] }` (дни недели 1 = понедельник до 7 = воскресенье, без `days` каждый день) или
  `{ "mode": "cycle", "minutes": [...] }` с одним числом на страницу, начиная со страницы 1.
- `buttons`: номер кнопки соответствует `"next"`, `"prev"`, `"home"` или номеру страницы.

## Возврат к более старой версии

Перед переходом установите `content.page` на 0.9.0 или 0.8.0 в значение 1, чтобы метка показывала страницу 1. Более старая версия оставляет
`content.layout`, `content.params` и `content.trigger` без изменений и знает только страницу 1. Состояния страниц остаются без
функции.
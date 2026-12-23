---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/15-pages.md
title: Страницы
hash: Raaeo8Kp/tOOJvRVEY415770vbvKGXgpfEMOAuLk+Ec=
---
# Страницы

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущая: [Кнопки и светодиод](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md) | Следующая:
[Notice, Blockly и изображение метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)

Метка может показывать несколько макетов по очереди: погоду утром, календарь вывоза мусора в полдень, выработку солнечной энергии вечером. Каждый из них - это страница. Метка переключает страницу по кнопке, по плану или когда выполняется условие. Страницы доступны начиная с версии 0.10.0.

**Каждая смена страницы - это отправка.** Метка получает новое изображение по радио, а это расходует батарею. Метка, которая меняет страницу каждые 10 минут в течение всего дня, потребляет в несколько раз больше батареи, чем метка, которая обновляется раз в час. В диалоге показано, сколько отправок в день требуется вашему плану.

## Настройка страниц

![Диалог метки, раздел Pages](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tag-pages.png)

Откройте [диалог метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog). Под макетом находится раздел **Pages**; нажмите **Set up pages**.

- **Страница 1** - это макет, назначенный выше, со своими параметрами и триггером. Здесь вы только задаете ей имя.
- **Add page** добавляет страницы со 2 по 8. У каждой есть макет, параметры, триггер и имя (пустое = имя макета).
- **Show only when a condition holds:** страница пропускается, пока условие ложно, например страница с вывозом мусора только за день до сбора. Условие работает так же, как [условия в редакторе макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md).
- Стрелки перемещают страницу, корзина удаляет ее. Записи плана удаленной страницы удаляются вместе с ней.
- **Save pages** сохраняет все в `tags.<MAC>.content.pages`.
- Если отображаемая страница удалена или все страницы убраны, метка получает страницу из плана (без страниц - страницу 1), как при изменении плана: после периода тишины и минимального интервала. До этого `content.page` равно 0.

Триггер страницы учитывается только тогда, когда страница отображается. Время тишины и дневной лимит задаются один раз на странице 1 и действуют для каждой страницы.

## План

План определяет, какая страница отображается, когда никто не нажимал кнопку.

| План                       | Эффект                                                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Без плана (страница 1)** | Отображается страница 1; другие страницы - только по кнопке или команде.                                                            |
| **Время суток**            | Начиная с заданного времени отображается страница, до следующей записи. Каждую запись можно ограничить днями недели. До 48 записей. |
| **Цикл**                   | Минуты на страницу, по кругу от полуночи. Страница с 0 минутами пропускается.                                                       |

- Страница, условие которой не выполняется, пропускается; план берет предыдущую запись. Если ни одна страница не подходит, отображается страница 1.
- Изменение плана - это автоматическая отправка: она ждет окончания периода тишины и минимального интервала, а при достижении дневного лимита пропускается.
- После изменения значения точки данных в условии адаптер ждет 10 секунд и затем снова проверяет план.

### Сколько отправок в день

Под планом диалог показывает строку такого вида: "План требует примерно 14 отправок в день (3 смены страницы, 11 отправок по триггеру); дневной лимит 48." Адаптер считает день недели с наибольшим количеством отправок. Триггер "On change" и условия заранее не подсчитать, поэтому строка называет их. Строка становится желтой при превышении 80 процентов дневного лимита и красной при превышении самого дневного лимита.

Пример: три страницы в цикле по 10 минут с периодом тишины с 22:00 до 5:00 требуют 102 смены страницы в день, что более чем вдвое превышает стандартный дневной лимит 48. При 30 минутах на страницу их 33.

## Кнопки

На метке с кнопками каждая кнопка может переключать страницы вместо выполнения своих [действий](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#buttons): **Next page**, **Previous page**, **Page of the plan** или фиксированная страница. Next и Previous идут по кругу и пропускают страницы, условие которых не выполняется. Действия такой кнопки не выполняются, работает ее правило светодиода. При настройке страниц кнопка 1 переключает на следующую страницу, а кнопка 2 - на предыдущую.

После нажатия метка показывает новую страницу примерно через 10 секунд (измерено на метке 2.9 дюйма серии M3). Затем:

- **Back to the plan page after** (по умолчанию 10 минут) возвращает на страницу плана. 0 = страница остается, пока не сменится страница плана.
- Изменение плана в это время меняет только страницу, на которую метка вернется.
- Возврат происходит и сверх дневного лимита, но не чаще в день, чем [изображения после нажатия](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#the-image-after-a-press) (по умолчанию 20). После этого он ждет следующего изменения плана.
- Как только достигнут лимит изображений после нажатия, кнопки в этот день больше не переключают страницу.

## Из скриптов

| Состояние                                                 | Эффект                                                                                                                                         |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `tags.<MAC>.content.pages`                                | Страницы в виде JSON (см. ниже). Недопустимое значение отклоняется, старое остается.                                                           |
| `tags.<MAC>.content.page`                                 | Отображаемая страница (0 = неизвестно, следует страница плана); запись числа переключает на эту страницу, даже если ее условие не выполняется. |
| `tags.<MAC>.content.pageCount`                            | Количество страниц.                                                                                                                            |
| `tags.<MAC>.content.pageName`                             | Имя отображаемой страницы.                                                                                                                     |
| `tags.<MAC>.cmd.pageNext`, `cmd.pagePrev`, `cmd.pageHome` | Следующая страница, предыдущая страница, страница плана.                                                                                       |

Команда страницы учитывается как `cmd.send`: она выполняется и сверх дневного лимита. После нее метка возвращается на страницу плана, как после нажатия.

```js
sendTo('openepaperlink.0', 'page', { mac: '<MAC>', page: 2 }, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'getPagePlan', { mac: '<MAC>' }, answer => log(JSON.stringify(answer.budget)));
```

`page` принимает число, `"next"`, `"prev"` или `"home"`. `setPages` сохраняет `pages` так же, как диалог. `getPagePlan` проверяет черновик (`pages`) или сохраненные страницы и возвращает количество отправок (`budget`), текущую страницу плана и следующее изменение.

### Формат `content.pages`

```json
{
    "pages": [
        { "name": "Solar", "layout": "solar", "trigger": { "mode": "interval", "intervalMin": 30 } },
        {
            "layout": "waste",
            "trigger": { "mode": "change" },
            "when": { "source": { "state": "0_userdata.0.waste.tomorrow" }, "op": "==", "value": true }
        }
    ],
    "startName": "Weather",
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
- `trigger` страницы имеет ключи `content.trigger` без `quiet` и `maxPerDay`.
- `plan` - это `{ "mode": "times", "times": [...] }` (дни недели 1 = понедельник до 7 = воскресенье; без `days` - каждый день) или `{ "mode": "cycle", "minutes": [...] }` с одним числом на страницу, начиная со страницы 1.
- `buttons`: номер кнопки для `"next"`, `"prev"`, `"home"` или номер страницы.

## Возврат к более старой версии

Перед возвратом к версии 0.9.0 или 0.8.0 установите `content.page` в значение 1, чтобы метка показывала страницу 1. Более старая версия сохраняет `content.layout`, `content.params` и `content.trigger` без изменений и знает только страницу 1. Состояния страниц при этом не работают.
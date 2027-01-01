---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md
title: AI-картинка
hash: rAEgdnXo2e3UVAHqq/jUDEva+MUg9dCrJh5eaFyD8qw=
---
# ИИ-картинка

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущая: [Изображения](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md) | Следующая: [Состояния](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)

Элемент разметки **ИИ-картинка** получает изображение от сервиса ИИ для генерации картинок: Google Gemini или OpenAI (**экспериментально, не тестировалось**). Состояние, например текст погоды на день, выбирает промпт по правилам. Изображение обрезается по размеру элемента и выводится так же, как любая картинка, в цветах метки (красный и желтый там, где метка их поддерживает, при желании с дизерингом). Разметка с ИИ-картинкой всегда выводится как изображение.

Без ключа ничего не отправляется, и область остается белой. Каждая новая картинка стоит денег на вашем счете у провайдера.

## Настраивать

![Вкладка "ИИ-картинка" в настройках экземпляра](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ai-settings.png)

1. В настройках экземпляра откройте вкладку **ИИ-картинка**.
2. Выберите **Provider** и введите API-ключ (**Gemini API key** или **OpenAI API key**). Модели генерации изображений Gemini не предоставляются бесплатно: ключ должен принадлежать проекту в Google AI Studio с включенной оплатой.
3. Проверьте **Gemini model** (по умолчанию `gemini-3.1-flash-lite-image`), для OpenAI - **OpenAI model** (по умолчанию `gpt-image-2.6-flare`) и **OpenAI quality** (по умолчанию low), а также **Requests to the AI service per day at most (all tags)** (по умолчанию 6, не более 100).
4. Сохраните. Ключ хранится в зашифрованном виде и нигде не отображается открытым текстом.

Дневной лимит запросов действует для всех меток вместе и не зависит от защиты батареи.

> По [условиям Google](https://ai.google.dev/gemini-api/docs/terms) использовать Gemini API могут только лица в возрасте 18 лет и старше, но не для сервисов, которые ориентированы на несовершеннолетних или которыми они могут вероятно пользоваться.

## Создание элемента

![Элемент ИИ-картинка в редакторе с правилами и промптом](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ai-element.png)

Проще всего скопировать шаблон **AI weather picture with temperature** из библиотеки. Вручную: в редакторе кнопка **ИИ-картинка** на панели элементов помещает элемент поверх всей метки.

- **Шаблон:** "Weather picture" (восемь готовых правил) или "Own prompt" (собственный промпт).
- **Исходная точка данных:** ее значение - `{{value}}`, оно выбирает правило.
- **Правила:** применяется первое правило, слово которого встречается в значении (**Words** разделяются `|`, сравнение без учета регистра). Правило без слов всегда подходит. Шаблон "AI weather picture with temperature" содержит восемь правил для текстов погоды на английском и немецком языках.
- **Промпт** с плейсхолдерами: `{{value}}`, `{{state:<id>}}`, `{{param.<key>}}`, `{{colors}}` и `{{colorsRgb}}` (цвета метки). Если правило не называет цветов, адаптер дописывает "Use only <colours of the tag>."; после этого он всегда добавляет фиксированную подсказку для плоских областей без серых оттенков и градиентов.
- **Готовый промпт** показывает текст, который будет отправлен в сервис.
- **Generate picture now** запрашивает картинку сразу, перед запросом показывается оценка стоимости. Это засчитывается в дневной лимит.

## Когда создается новая картинка

Для отправки решают [триггеры](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog) метки. При отправке адаптер формирует готовый промпт:

- Если он совпадает с промптом картинки, которую показывает эта метка, картинка остается и запрос не делается. Каждая метка хранит свою картинку, даже если несколько меток используют один и тот же макет.
- Если картинка была создана по тому же промпту после того, как метка получила свою картинку (кнопка "Generate picture now" или отправка на другую метку), метка берет ее без запроса. Метки с одинаковыми цветами и одинаковым промптом поэтому в основном показывают один и тот же мотив.
- Картинка, скрытая через **Visible if**, никогда не вызывает запрос.
- Новая картинка запрашивается только при отправке, которая может быть выполнена (не выше дневного лимита метки), при наличии ключа, в пределах дневного лимита запросов и без блокировки после ошибок. Предпросмотр в редакторе никогда не делает запрос.
- Без значения исходного состояния (или без источника для промпта с `{{value}}`) промпта нет, и запрос не делается. В противном случае последняя картинка остается.

**Reuse stored pictures** (для каждого элемента, по умолчанию выключено):

- **Выкл.:** каждый изменившийся промпт стоит новой картинки, даже для погоды, которая уже была раньше.
- **Вкл.:** известный промпт берет сохраненную картинку без запроса. Повторяющаяся погода тогда ничего не стоит, но мотивы повторяются.

## Стоимость

Адаптер показывает оценку (`ai.costToday`, в редакторе). Реальные расходы указаны в вашем счете у провайдера. Gemini `gemini-3.1-flash-lite-image`: около 0,03 USD за картинку (измерено 0,034 USD). При лимите 6 в день это не более примерно 0,20 USD в день.

## Пример: экономно, как скрипт погоды

1. Скопируйте "AI weather picture with temperature" из библиотеки.
2. Назначьте текст погоды на день (например, `daswetter.0.location_1.ForecastDaily.Day_1.symbol_description`) и температуру.
3. Оставьте "Reuse stored pictures" выключенным.
4. Установите триггер метки "In an interval" с cron-выражением `0 5 * * *`.

Тогда метка получает новую картинку не более одного раза в день в 05:00, и только если текст погоды попадает в другое правило (для грозы и неизвестной погоды также при другом тексте). Числа, например температура, должны быть в поле значения, а не в промпте: каждое новое число давало бы новую картинку.

## Ошибки

- Ключ, отклоненный провайдером, блокирует провайдера до перезапуска экземпляра (сохранение настроек его перезапускает), исчерпанная квота - до полуночи, неизвестная модель блокируется до перезапуска. Каждый из этих видов вызывает уведомление ioBroker не более одного раза в день (категория "AI picture needs attention").
- Ограничения частоты блокируют на то время, которое требует провайдер, иначе на 15 минут. Сетевые ошибки и ошибки сервера, а также неожиданные ответы блокируют на 15 минут.
- Отклоненный промпт в этот же день повторно не запрашивается. Если провайдер отказывает в запросе по другой причине, этот промпт не запрашивается повторно до перезапуска.
- Без ключа адаптер вообще не делает запросов. Редактор показывает это.
- Последний рисунок остаётся во всех случаях. `ai.lastError` называет причину, `ai.blockedUntil` - самый ранний момент окончания выполняющегося блока (-1: все блоки до перезапуска). `aiStatus` показывает блок провайдера в виде `providerBlockedUntil`.

Отдельные сообщения описаны в разделе [Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md#ai-picture).

## Файлы

Рисунки хранятся в `openepaperlink.0/ai/cache/` (если их объём превышает 20 МБ, адаптер удаляет самые старые, но никогда не тот, который сейчас отображается). Отображаемый рисунок для каждого элемента указан как `ai/<layout>-<element>.png`. В более старых версиях адаптера этот последний рисунок отображается как обычное изображение.

## Конфиденциальность

О том, что отправляется провайдеру и как долго он это хранит, рассказано в главе [Sentry и конфиденциальность](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md#ai-picture). Коротко: отправляется готовый промпт с подставленными значениями, модель, размер, ваш ключ и адрес вашего хоста ioBroker. Не помещайте в промпты личные данные.
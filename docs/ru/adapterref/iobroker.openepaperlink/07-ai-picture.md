---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/07-ai-picture.md
title: KI-Bild
hash: qxwgZsO74t+hDbhPL32wVv3CDe6D1qa6stxhB9y5U+w=
---
# ИИ-изображение

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Изображения](/#/docs/adapterref/iobroker.openepaperlink/06-images.md) | Далее: [Точки данных](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)

Элемент макета **ИИ-изображение** получает своё изображение от сервиса генерации изображений: Google Gemini или OpenAI
(**экспериментально, не тестировалось**). Точка данных, например текст прогноза погоды на день, выбирает промпт по правилам.
Изображение обрезается по размеру элемента и, как любое изображение, рисуется в цветах этикетки (красный и
жёлтый, если они есть у этикетки, по желанию с растром). Макет с ИИ-изображением всегда выводится как изображение.

Без ключа ничего не отправляется, а область остаётся белой. Каждое новое изображение стоит денег на счёте у провайдера.

## Обстановка

![Вкладка "ИИ-изображение" в настройках экземпляра](../../../de/docs/images/de/ai-settings.png)

1. В настройках экземпляра откройте вкладку **ИИ-изображение**.
2. Выберите **провайдера** и введите ключ API (**ключ API Gemini** или **ключ API OpenAI**). Модели изображений Gemini
   не доступны бесплатно: ключ должен принадлежать проекту в Google AI Studio с включённым биллингом.
3. **Модель Gemini** (по умолчанию `gemini-3.1-flash-lite-image`), для OpenAI **модель OpenAI** (по умолчанию
   `gpt-image-2.6-flare`) и **качество OpenAI** (по умолчанию низкое), а также проверьте **максимум запросов к ИИ-сервису в день
   (все этикетки)** (по умолчанию 6, не более 100).
4. Сохраните. Ключ сохраняется в зашифрованном виде и нигде не отображается в открытом тексте.

Дневной лимит запросов действует для всех этикеток вместе и не зависит от защиты батареи.

> Согласно [Условиям Google](https://ai.google.dev/gemini-api/docs/terms), Gemini API могут использовать только лица не моложе 18 лет, и её нельзя применять в сервисах, которые ориентированы на несовершеннолетних или которыми они, вероятно, пользуются.

## Создание элемента

![Элемент ИИ-изображение в редакторе с правилами и промптом](../../../de/docs/images/de/ai-element.png)

Проще всего скопировать из библиотеки шаблон **ИИ-изображение погоды с температурой**. Вручную: в редакторе в панели элементов
**ИИ-изображение** добавляет элемент на всю этикетку.

- **Шаблон:** "Изображение погоды" (восемь готовых правил) или "Собственный промпт".
- **Точка данных как источник:** её значение `{{value}}` выбирает правило.
- **Правила:** действует первое правило, у которого хотя бы одно слово встречается в значении (**слова** разделяются `|`, сравнение без учёта регистра). Правило без слов подходит всегда. Шаблон "ИИ-изображение погоды с температурой" содержит восемь правил для текстов о погоде на английском и немецком языках.
- **Промпт** с плейсхолдерами: `{{value}}`, `{{state:<id>}}`, `{{param.<key>}}`, `{{colors}}` и `{{colorsRgb}}` (цвета этикетки). Если правило не называет цветов, добавляется адаптерная фраза "Use only <Farben des
  Etiketts>."; после неё всегда идёт фиксированная подсказка для плоских поверхностей без оттенков серого и градиентов.
- **Готовый промпт** показывает текст, который ушёл бы в сервис.
- **Создать изображение сейчас** сразу запрашивает изображение с оценкой стоимости до отправки запроса. Оно учитывается в дневном лимите.

## Когда создаётся новое изображение

Момент отправки определяют [триггеры](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog) этикетки. При отправке адаптер собирает готовый промпт:

- Если он совпадает с промптом изображения, которое сейчас показывает эта этикетка, изображение остаётся, и запрос не отправляется. Каждая этикетка сохраняет своё изображение, даже если несколько этикеток используют один и тот же макет.
- Если для того же промпта изображение было создано уже после того, как этикетка получила своё изображение (кнопка "Создать изображение сейчас" или отправка на другую этикетку), этикетка берёт его без запроса. Этикетки с одинаковыми цветами и одинаковым промптом поэтому обычно показывают один и тот же сюжет.
- Изображение, скрытое через **Показывать, если**, никогда не запрашивается.
- Новое изображение запрашивается только при отправке, которая разрешена (не сверх дневного лимита этикетки), при наличии ключа, в пределах общего дневного лимита запросов и без блокировки после ошибок. Предпросмотр в редакторе никогда не запрашивает изображение.
- Без значения исходной точки данных (или без источника у промпта с `{{value}}`) промпта нет, и запроса тоже нет. В остальных случаях остаётся последнее изображение.

**Повторно использовать сохранённые изображения** (для каждого элемента, по умолчанию выключено):

- **Выкл.:** каждый изменённый промпт стоит нового изображения, даже если такая погода уже была.
- **Вкл.:** уже известный промпт берёт сохранённое изображение без запроса. Повторяющаяся погода тогда ничего не стоит, но сюжеты будут повторяться.

## Расходы

Адаптер показывает оценку (`ai.costToday`, в редакторе); реальные расходы указаны в счёте у провайдера. Gemini
`gemini-3.1-flash-lite-image`: примерно 0,03 USD за изображение (измерено 0,034 USD). При лимите 6 в день это не более
примерно 0,20 USD в день.

## Пример: экономно, как скрипт погоды

1. Скопируйте "ИИ-изображение погоды с температурой" из библиотеки.
2. Назначьте текст погоды на день (например `daswetter.0.location_1.ForecastDaily.Day_1.symbol_description`) и температуру.
3. Оставьте "Повторно использовать сохранённые изображения" выключенным.
4. Задайте триггер этикетки "По расписанию" с cron-выражением `0 5 * * *`.

Тогда этикетка получает новое изображение не более одного раза в день, в 05:00, и только если текст погоды попадает в другое правило (при грозе и неизвестной погоде также при другом тексте). Числа, такие как температура, относятся в поле значения, а не в промпт: каждое новое число дало бы новое изображение.

## Ошибка

- Ключ, отклонённый провайдером, блокирует провайдера до перезапуска экземпляра (сохранение настроек перезапускает его), исчерпанная квота - до полуночи, неизвестная модель - эту модель до перезапуска. Каждый такой случай вызывает не более одного уведомления ioBroker в день (категория "ИИ-изображение требует внимания").
- Ограничения частоты блокируют столько, сколько требует провайдер, иначе на 15 минут; сетевые ошибки и ошибки сервера, а также неожиданные ответы - на 15 минут.
- Отклонённый промпт в этот день повторно не запрашивается. Если провайдер отклоняет запрос по другой причине, этот промпт до перезапуска больше не запрашивается.
- Без ключа адаптер вообще не отправляет запрос; это видно в редакторе.
- Последнее изображение остаётся в любом случае; `ai.lastError` называет причину, `ai.blockedUntil` - самое раннее окончание действующей блокировки (-1: все блокировки до перезапуска). Блокировку провайдера называет `aiStatus` как `providerBlockedUntil`.

Отдельные сообщения описаны в разделе [Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md#ki-bild).

## файлы

Изображения находятся в `openepaperlink.0/ai/cache/` (при превышении 20 МБ адаптер удаляет самые старые, но никогда то, которое в данный момент показано). Показанное изображение для каждого элемента сохраняется как `ai/<layout>-<element>.png`. Более старые версии адаптера показывают это последнее изображение как обычное.

## Защита данных

О том, что передаётся провайдеру и как долго он это хранит, написано в главе [Sentry и защита данных](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md#ki-bild). Вкратце: готовый промпт с подставленными значениями, модель, размер, ваш ключ и адрес вашего хоста ioBroker. Не вставляйте в промпты личные данные.
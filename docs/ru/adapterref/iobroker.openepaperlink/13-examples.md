---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/13-examples.md
title: Примеры
hash: H+ycfHq6hxHxAltEJnZzAHifvN8+R7j73UcU6Ibgo14=
---
# Примеры

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md) | Вперёд:
[Кнопки и светодиод](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md)

Примеры связывают шаблон библиотеки с данными других адаптеров: списки покупок, календари, Telegram,
погода, солнечная энергия, отопление и устройства. Если данные не поступают в подходящем виде, небольшой скрипт подготавливает их и записывает в отдельную папку
`0_userdata.0`. Шаблон читает эту папку. Каждый скрипт существует в виде JavaScript и в виде Blockly с одинаковым действием.

| Пример                                                                                                                 | Шаблон                    | Данные из                                     | Скрипт                 |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------- | --------------------------------------------- | ---------------------- |
| План питания                                                                                                           | План питания              | Календарь (`ical`), Telegram                  | `oepl-meal-plan`       |
| Список покупок Bring                                                                                                   | Список покупок Bring      | `bring`                                       | `oepl-shopping-bring`  |
| Список покупок Alexa                                                                                                   | Список покупок Alexa      | `alexa2`                                      | `oepl-shopping-alexa`  |
| Доска объявлений                                                                                                       | Доска объявлений          | Телеграмма                                    | `oepl-pinboard`        |
| Мусор и события                                                                                                        | Мусор и события           | Календарь (`ical`), `feiertage`, `schoolfree` | `oepl-waste-agenda`    |
| Погода на день                                                                                                         | Погода на день            | Адаптер погоды, по выбору `iceroad`           | скрипт не нужен        |
| Обратный отсчёт                                                                                                        | Обратный отсчёт           | собственные события, по выбору `schoolfree`   | `oepl-countdown`       |
| Солнечная энергия                                                                                                      | Солнечная энергия         | Инвертор, история                             | скрипт не нужен        |
| Отопление по комнатам                                                                                                  | Отопление по комнатам     | Термостаты, датчики окон                      | скрипт не нужен        |
| Подсказка о проветривании                                                                                              | Подсказка о проветривании | Датчик влажности                              | скрипт не нужен        |
| Контроль батарей                                                                                                       | Контроль батарей          | `device-watcher`                              | `oepl-battery-watch`   |
| Состояние устройств                                                                                                    | Состояние устройств       | `device-reminder`                             | `oepl-device-progress` |
| Термометр для гриля                                                                                                    | Термометр для гриля       | Датчики, например через `mqtt`                | скрипт не нужен        |
| Состояние сервера                                                                                                      | Состояние сервера         | например `proxmox`                            | скрипт не нужен        |
| [Подсказка на двери](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele)                  | Подсказка (без шаблона)   | Дверной звонок                                | `oepl-notice-doorbell` |
| [Стиральная машина закончила](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele)         | Подсказка (без шаблона)   | Розетка с измерением мощности                 | `oepl-notice-washer`   |
| [Изображение этикетки через Telegram](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele) | нет                       | Телеграмма                                    | `oepl-telegram-image`  |

Скрипты находятся в репозитории по пути
[`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts):
`<name>.js` для JavaScript, `<name>.blockly.xml` для Blockly.

## Перед первым примером

1. **Загрузите символьный шрифт.** Новые шаблоны используют символы из второго символьного шрифта `oepl-mdi-2.ttf`
   (столовые приборы, тележка для покупок, булавка и другие). Для пути через JSON он должен быть на всех AP: загрузите его во вкладке
   **Настройки AP** в разделе **Шрифты и место** или в редакторе по подсказке «Symbol fonts not on
   all APs». Если шрифта нет, макет отправляется как изображение.
2. **Создайте скрипт.** В адаптере `javascript` (с версии 7) создайте новый скрипт:
   - **JavaScript:** тип «JavaScript», вставьте содержимое из `<name>.js`.
   - **Blockly:** тип «Blockly», на панели инструментов выберите **Import blocks** и вставьте содержимое из `<name>.blockly.xml`.
     Версия Blockly читает состояния стандартными блоками; для этого в настройках адаптера
     `javascript` опция «Не подписываться на все состояния при запуске» должна быть выключена (по умолчанию).
3. **Настройте параметры.** В начале скрипта стоит `CONFIG` (в Blockly это первые блоки «установить ... в»). Каждый
   параметр объяснён в заголовке скрипта. `folder` - это целевая папка, и она должна находиться в `0_userdata.0`.
4. **Запустите скрипт.** Скрипт создаёт свои состояния в целевой папке и заполняет их. Ошибки и подсказки находятся в журнале адаптера
   `javascript`; тексты из списков и сообщений скрипт никогда не записывает в журнал.
5. **Скопируйте шаблон.** Во вкладке **Макеты** с помощью **Из библиотеки** скопируйте шаблон в размере этикетки
   ([Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#bibliothek)). Параметр **folder** называет папку, которую читает шаблон
   (по умолчанию, как в скрипте). Если вы меняете `folder` в скрипте, укажите ту же папку как параметр в диалоге этикетки.
6. **Назначьте этикетку** с рекомендуемым триггером ([Этикетки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog), раздел Триггеры), затем **Отправить пробу**.

**Длинные списки отправляются как изображение.** Каждая строка TrueType требует от AP времени на отрисовку. Начиная примерно с восьми строк адаптер оценивает время отрисовки как превышающее предел и отправляет макет как изображение. Это задумано, и выглядит это так же.

**Максимум строк:** в редакторе у текстов с переносом есть поле **Максимум строк**. Если текст не умещается в это число строк, последняя строка заканчивается на `...`. Шаблоны используют это для блюд и текстов доски объявлений. Адаптеры до версии 0.6.1 это поле не знают и выводят все строки.

**Экспорт:** шаблоны читают состояния вида `{{param.folder}}.item1`. При **экспорте** из них, как из любого
состояния, получается параметр без значения по умолчанию ([Экспорт и импорт](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). Если вы импортируете
экспортированный пример, заново выберите состояния в диалоге этикетки или снова скопируйте шаблон из
библиотеки.

## Telegram: кому разрешено писать

Доска объявлений и план питания принимают сообщения через адаптер `telegram`. Так вы защищаете этикетку от посторонних:

- **В скрипте:** заполните `allowedUserIds` идентификаторами пользователей Telegram, например `['123456789']`. ID последнего
  сообщения показывает состояние `telegram.0.communicate.requestUserId`. Писать могут только эти пользователи.
- **Или в адаптере `telegram`:** включите «Не принимать новых пользователей». Тогда при пустом списке может писать любой,
  кого адаптер уже знает.

Если список пуст и «Не принимать новых пользователей» выключено, скрипт не принимает сообщений и выдаёт предупреждение при запуске.
Пароля в адаптере `telegram` одного недостаточно для скрипта: скрипты не могут видеть, задан ли пароль.

Учитываются только личные сообщения боту. Сообщения из групп и каналов скрипт никогда не обрабатывает, даже от разрешённых пользователей: при сообщениях из каналов адаптер `telegram` не передаёт отправителя, и тогда каждый, у кого есть собственный канал, мог бы писать в скрипт. `allowedUserIds` должен быть списком в квадратных скобках, иначе скрипт остановится с предупреждением.

Каждое сообщение Telegram дополнительно передаётся в `text2command`, если адаптер `telegram` настроен на это. Тогда отдельное слово из правила может что-то переключить, а на непонятный текст `text2command` может ответить в чате. Поэтому выбирайте ключевые слова `Tafel:` и `Essen` так, чтобы на них не реагировало ни одно правило, и пишите сообщения без слов из правил.

Если бот отвечает на `Tafel: ...` фразой "Ich verstehe ... nicht", это приходит от `text2command`, а не от скрипта. Этот ответ можно игнорировать: скрипт всё равно обработал сообщение. Если вы не хотите его видеть, включите в `text2command` опцию "Nicht mit „Ich verstehe nicht“ antworten, wenn keine Regeln gefunden wurden". Тогда это будет относиться ко всем сообщениям.

## План питания

![План питания в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/meal-plan.png)

**Назначение:** блюдо на сегодня и завтра с подходящим символом.

**Адаптер:** `ical` с отдельным календарём для плана питания, по желанию `telegram`.

**Шаги:**

1. Создайте отдельный календарь (например, в Google Календаре "Essensplan"), для каждого дня добавьте событие на весь день, название = блюдо.
2. Добавьте iCal-адрес календаря в адаптер `ical` как ещё один календарь, название "Essensplan". Секретный адрес отображается только там.
3. Создайте скрипт `oepl-meal-plan`. Для немецкого языка в `CONFIG`:
   - `calendarName: 'Essensplan'`
   - `keyword: 'Essen'`, `today: 'heute'`, `tomorrow: 'morgen'`
   - `weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']`
   - добавьте в `icons` немецкие слова, например `noodles: ['spaghetti', 'nudeln', 'lasagne']`
4. Скопируйте шаблон "Essensplan"; измените заголовок и подписи "Today"/"Tomorrow" в редакторе на немецкие.

**Telegram дополняет и имеет приоритет:** `Essen heute: Pizza`, `Essen morgen: Suppe`, `Essen Fr: Fisch` (день недели означает ближайший такой день, начиная с сегодня). `Essen Fr: -` отменяет дополнение. Скрипт никогда не пишет в календарь; дополнения хранятся в состоянии `overrides` и удаляются после своего дня.

**Триггер:** при изменении, **Запускающие состояния** `0_userdata.0.oepl.meal_plan.today` и `0_userdata.0.oepl.meal_plan.tomorrow`, **Не чаще раза в день** 10.

**Скрипт:** [`oepl-meal-plan.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.js), [`oepl-meal-plan.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.blockly.xml)

## Списки покупок Bring и Alexa

![Список покупок в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/shopping-bring.png)

**Назначение:** открытые пункты списка покупок с количеством в заголовке. Небольшие ярлыки показывают меньше строк, большие показывают их крупнее или в два столбца.

**Адаптер:** `bring` (вход с адресом электронной почты и паролем учётной записи Bring! в настройках экземпляра; если вы входите в Bring! только через Google или Apple, сначала задайте пароль для учётной записи) или `alexa2` с опцией "Listen synchronisieren (z. B. Todo)".

**Шаги:**

1. **Bring:** на вкладке Objekte найдите под `bring.0` список (папка называется так же, как внутренний ID списка, его название указано в столбце Name) и введите ID его состояния `content` в `CONFIG.source` в `oepl-shopping-bring`. **Alexa:** в адаптере `alexa2` включите "Listen synchronisieren (z. B. Todo)". Под `alexa2.0.Lists` найдите список и введите ID его состояния `json` в `CONFIG.source` в `oepl-shopping-alexa`. Выполненные пункты скрипт не показывает.
2. Запустите скрипт. Он записывает `item1` в `item12` и `count`.
3. Скопируйте шаблон "Einkaufsliste Bring" или "Einkaufsliste Alexa"; измените заголовок в диалоге ярлыка в параметре **title**, например на "EINKAUF".

**Триггер:** при изменении, **Пауза группировки** 120 с, **Минимальный интервал** 15 мин, **Время покоя** 22:00 до 06:00, **Не чаще раза в день** 20. Так не будет отправляться каждый отдельный пункт во время покупок.

**Скрипт:** [`oepl-shopping-bring.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.js), [`oepl-shopping-bring.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.blockly.xml), [`oepl-shopping-alexa.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.js), [`oepl-shopping-alexa.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.blockly.xml)

## Доска объявлений

![Доска объявлений в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/pinboard.png)

**Назначение:** короткое сообщение для всех в доме, отправленное через Telegram, с указанием отправителя и времени.

**Адаптер:** `telegram` (см. [Telegram: кто может писать](#telegram-wer-schreiben-darf)).

**Шаги:**

1. Создайте скрипт `oepl-pinboard`. Для немецкого языка `keyword: 'Tafel:'`. В `allowedUserIds` укажите разрешённых пользователей.
2. Скопируйте шаблон "Pinnwand" и измените заголовок в параметре **title**.
3. Напишите сообщение: `Tafel: Bin um 18 Uhr zurück, Essen steht im Kühlschrank.` `Tafel: -` очищает доску объявлений. Остальные сообщения скрипт не учитывает.

Скрипт удаляет управляющие и направляющие знаки и сокращает длинные тексты (`textLength`, значение по умолчанию 200 знаков). Если текст не помещается на ярлык, он заканчивается `...`.

**Триггер:** При изменении, **Пауза на объединение** 10 с, **Не более в день** 20.

**Скрипт:** [`oepl-pinboard.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.js),
[`oepl-pinboard.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.blockly.xml)

## Мусор и события

![Мусор и события в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/waste-agenda.png)

**Назначение:** Какой контейнер завтра будет вывезен (выделен акцентным цветом), праздник или каникулы, а также события на сегодня и завтра.

**Адаптер:** `ical` с календарями мусора и событий, по желанию `feiertage` и `schoolfree`.

**Шаги:**

1. Создайте скрипт `oepl-waste-agenda`. В `CONFIG`:
   - `calendars`: Названия календарей из настроек `ical`, пусто = все
   - `excludeCalendars`: Календари, которые никогда не должны появляться, например `['Essensplan']`
   - `wasteCalendars`: Календари, все события которых считаются вывозом мусора, например `['Abfall']` для календаря вывоза мусора муниципалитета. Это надёжный способ.
   - `wasteWords`: Слова мусорных событий, для немецкого, например `['restmüll', 'biotonne', 'papiertonne', 'gelber sack']`. Подходит и часть слова: `'tonne'` находит "Biotonne", но также и "Tonnenweise Laub", `'papier'` также находит "Papiere zum Steuerberater". Берите слова, которые не встречаются ни в одном другом событии.
   - `labels`: `{ tomorrow: 'Morgen', schoolHolidays: 'Ferien' }`
   - `holidays`, `schoolHolidays`: Экземпляры `feiertage` и `schoolfree`, `''` без
2. Запустите скрипт. Он пересчитывает при старте, при каждом изменении календарей и каждые 15 минут.
3. Скопируйте шаблон "Müll und Termine", измените заголовок в параметре **title**, например на "TERMINE".

**Триггер:** При изменении, **Период покоя** с 22:00 до 05:00, **Не более в день** 10.

**Скрипт:** [`oepl-waste-agenda.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.js),
[`oepl-waste-agenda.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.blockly.xml)

## Погода на день

![Погода на день в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/weather-day.png)

**Назначение:** Максимальная и минимальная температура, описание и вероятность дождя на день. Начиная с порога дождя, отображается символ дождя. Если грозит гололёд, внизу появляется "Ice" с предупреждающим символом в акцентном цвете.

**Адаптер:** адаптер погоды с прогнозом на день, например `daswetter` (состояния находятся в `daswetter.0.location_1.ForecastDaily.Day_1`), по желанию `iceroad` для гололёда. Скрипт не нужен: шаблон читает состояния напрямую.

**Шаги:**

1. Скопируйте шаблон "Wetter des Tages".
2. В диалоге ярлыка задайте параметры:
   - **max**, **min**: Максимальная и минимальная температура (для `daswetter` `Temperature_Max`, `Temperature_Min`)
   - **description**: Описание (`symbol_description`)
   - **rain**: Вероятность дождя в процентах (`Rain_Probability`), **rainLimit**: с этого значения показывается символ дождя (по умолчанию 50)
   - **ice**: Состояние с `true` при гололёде, например `iceroad.0.<n>.forecastIsIce`
   - **unit**: Единица измерения, по умолчанию ` °C`
3. Без `iceroad`: в редакторе удалите символ `ice-icon`, текст `ice-text` и параметр **ice**. Каждый параметр обязателен, пока макет его использует.

Порог дождя сравнивает числа. Если адаптер погоды передаёт вероятность как текст, сравнение работает ненадёжно.

**Триггер:** По такту, **Расписание** "Cron-выражение" `0 5,11,16 * * *`, **Не более в день** 3.

## Обратный отсчёт

![Обратный отсчёт в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/countdown.png)

**Назначение:** Количество дней до ближайшего события, крупно по центру, ниже событие и дата. Дни рождения повторяются каждый год; ближайшие каникулы можно при желании взять из `schoolfree`.

**Адаптер:** не нужен, по желанию `schoolfree`.

**Шаги:**

1. Создайте скрипт `oepl-countdown`. В `CONFIG`:
   - `events`: Список событий, например `[{ title: 'Sommerfest', date: '2027-07-18' }, { title: 'Geburtstag Alex', date: '03-21' }]`. `JJJJ-MM-TT` действует один раз, `MM-TT` каждый год (29 февраля в другие годы считается 1 марта). В Blockly каждое событие - это список из названия и даты: `[['Sommerfest', '2027-07-18'], ['Geburtstag Alex', '03-21']]`.
   - `schoolHolidays`: Экземпляр `schoolfree`, `''` без
   - `labels`: `{ days: 'Tage bis', day: 'Tag bis', today: 'heute', schoolHolidays: 'Ferien' }`
2. Запустите скрипт. Он пересчитывает при старте, ежедневно в 00:01 и когда `schoolfree` меняет ближайшие каникулы. Событие без корректной даты отображается в логе предупреждением с его номером.
3. Скопируйте шаблон "Countdown". Если предстоящего события нет, скрипт записывает `days` -1; тогда шаблон показывает только заголовок.

**Триггер:** При изменении, **Не более в день** 2.

**Скрипт:** [`oepl-countdown.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.js),
[`oepl-countdown.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.blockly.xml)

## Солнечная энергия

![Солнечная энергия в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/pv-board.png)

**Назначение:** Текущая мощность крупно, ниже выработка за сегодня и прогноз на завтра, внизу график мощности за последние 24 часа.

**Адаптер:** адаптер инвертора, например `opendtu`, по желанию `pvforecast` для прогноза, а также адаптер истории (`history`, `influxdb` или `sql`) для графика. Скрипт не нужен.

**Шаги:**

1. Включите журналирование состояния мощности в адаптере истории (вкладка **Объекты**, шестерёнка у состояния). Без истории график останется пустым.
2. Скопируйте шаблон "Солнечный ток".
3. В диалоге метки задайте параметры:
   - **power**: мощность в Вт, например `opendtu.0.<Seriennummer>.power` или `opendtu.0.total.power`
   - **yieldToday**: выработка за сегодня в Вт·ч, например `opendtu.0.total.yieldday`
   - **forecastTomorrow**: прогноз на завтра в Вт·ч, например `pvforecast.0.summary.energy.tomorrow`
   - **powerUnit**, **energyUnit**: единицы измерения, по умолчанию ` W` и ` kWh`

Шаблон пересчитывает выработку и прогноз из Вт·ч в кВт·ч (коэффициент 0,001). Если адаптер уже отдаёт кВт·ч, в редакторе для значений `yieldToday` и `forecastTomorrow` установите **коэффициент** равным 1. Без прогноза удалите значение `forecastTomorrow` и параметр **forecastTomorrow**.

**Триггер:** по расписанию, **Расписание** "Каждые n минут" с **Интервалом (мин)** 30, **Период покоя** с 21:00 до 06:00, **Не чаще раза в день** 30.

## Отопление по комнатам

![Отопление по комнатам в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/heating-rooms.png)

**Назначение:** до четырёх комнат с фактической и целевой температурой. Если окно открыто, символ показывает открытое окно, а символ и фактическая температура выводятся акцентным цветом.

**Адаптер:** термостаты и контакты окон, независимо от того, из какого адаптера они получены. Скрипт не нужен.

**Шаги:**

1. Скопируйте шаблон "Отопление по комнатам" нужного размера метки. Маленькие метки показывают меньше комнат, очень маленькие не показывают целевую температуру; тогда в шаблоне остаются только параметры отображаемых комнат.
2. В диалоге метки задайте параметры для каждой комнаты:
   - **label1** – **label4**: название комнаты
   - **actual1** – **actual4**: фактическая температура
   - **target1** – **target4**: целевая температура
   - **window1** – **window4**: контакт окна, `true` при открытом окне
3. Если комнат меньше, в редакторе удалите строки остальных комнат (символ, название, фактическую и целевую температуру), затем их параметры. Комната без контакта окна получает собственное состояние с `false`, либо вы удаляете её символ и параметр **window**.

**Триггер:** по изменению, **Триггерные состояния** – контакты окон и целевые значения, **Минимальный интервал** 15 мин, **Не чаще раза в день** 24. Фактическая температура меняется часто и поэтому не запускает обновление; она попадает на метку при следующей отправке.

## Подсказка о проветривании

![Подсказка о проветривании в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/ventilate.png)

**Назначение:** влажность воздуха в комнате. По достижении порога появляются надпись "VENTILATE" и капля с восклицательным знаком акцентным цветом.

**Адаптер:** датчик влажности, независимо от того, из какого адаптера он получен. Скрипт не нужен.

**Шаги:**

1. Скопируйте шаблон "Подсказка о проветривании".
2. В диалоге метки задайте параметры:
   - **label**: название комнаты
   - **humidity**: влажность воздуха в процентах
   - **limit**: значение, начиная с которого показывается подсказка (по умолчанию 65)
3. Текст "VENTILATE" при необходимости измените в редакторе, например на "ПРОВЕТРИТЬ".

Порог сравнивает числа. Если датчик передаёт влажность как текст, срабатывание будет ненадёжным.

**Триггер:** по изменению, **Триггерные состояния** – датчик влажности, **Минимальный интервал** 30 мин, **Период покоя** с 22:00 до 06:00, **Не чаще раза в день** 24.

## Наблюдатель батарей

![Наблюдатель батарей в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/battery-watch.png)

**Назначение:** устройства с низким зарядом батареи и устройства без связи. Сверху два счётчика (от 1 – акцентным цветом), ниже сами устройства.

**Адаптер:** `device-watcher`. Он собирает устройства многих адаптеров в списки `devices.lowBatteryList` и `devices.offlineList`.

**Шаги:**

1. В адаптере `device-watcher` выберите адаптеры устройств.
2. Создайте скрипт `oepl-battery-watch`. В `CONFIG`:
   - `instance`: экземпляр `device-watcher`
   - `labels`: `{ offline: 'offline' }`, текст за устройством без связи
   - `rows`: строки с 1 по 12
3. Запустите скрипт. Он читает оба списка при старте и при каждом изменении. Названия столбцов списков зависят от языка `device-watcher`; скрипт берёт первый текст как название устройства, а последнее значение как уровень заряда батареи.
4. Скопируйте шаблон "Наблюдатель батарей".

**Триггер:** по изменению, **Триггерные состояния** `0_userdata.0.oepl.battery_watch.lowCount` и `0_userdata.0.oepl.battery_watch.offlineCount`, **Минимальный интервал** 60 мин, **Не чаще раза в день** 12. Если меняется только уровень заряда батареи, он попадает на метку при следующей отправке.

**Скрипт:** [`oepl-battery-watch.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.js), [`oepl-battery-watch.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.blockly.xml)

## Кухонный термометр для гриля

![Кухонный термометр для гриля в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/grill.png)

**Назначение:** до двух датчиков с температурой и целевым значением. По достижении целевого значения температура выводится акцентным цветом.

**Адаптер:** кухонный термометр, например через `mqtt` или собственный адаптер. Скрипт не нужен.

**Шаги:**

1. Скопируйте шаблон "Кухонный термометр для гриля". Маленькие метки показывают только первый датчик; тогда в шаблоне остаются только его параметры.
2. В диалоге метки задайте параметры:
   - **name1**, **name2**: название датчика, например "Стейк" и "Гриль"
   - **temp1**, **temp2**: температура
   - **target1**, **target2**: целевое значение в виде числа (по умолчанию 56 и 250)
   - **unit**: единица измерения, по умолчанию ` °C`
3. С помощью датчика в редакторе удалите строку второго (имя, температура, целевое значение), затем его параметры.

**Триггер:** по такту, **Расписание** "Каждые n минут" с **Тактом (мин)** 15, **Не более раз в день** 40. После гриля снова "Только по команде".

## Статус сервера

![Статус сервера в 296x128, 400x300 и 640x384](../../../de/docs/images/de/examples/server-status.png)

**Назначение:** загрузка CPU, оперативной памяти и диска в процентах с полосками, ниже - последняя резервная копия. От 90 % значение отображается цветом акцента.

**Адаптер:** адаптер со значениями в процентах, например `proxmox` (`proxmox.0.node_<Name>.cpu`, `proxmox.0.node_<Name>.memory.used_lev`, `proxmox.0.storage.<Speicher>.used_lev`). Скрипт для этого не нужен.

**Шаги:**

1. Скопируйте шаблон "Статус сервера".
2. В диалоге метки задайте параметры:
   - **cpu**, **ram**, **disk**: загрузка в процентах
   - **lastBackup**: время последней резервной копии в виде временной метки. Если подходящего состояния нет, создайте собственное без значения; шаблон тогда покажет "Backup -".
   - **dateFormat**: формат времени, по умолчанию `DD.MM. hh:mm`

**Триггер:** по такту, **Расписание** "Cron-выражение" `0 */2 * * *`, **Не более раз в день** 12.

## Статус устройства с device-reminder

![Статус устройства в 384x168](../../../de/docs/images/de/examples/device-status-384x168.png)

**Назначение:** стиральная машина, сушилка или посудомоечная машина: статус, прогресс в виде полоски и оставшееся время. После окончания отображается "Done" до следующего запуска, но не более 12 часов.

**Адаптер:** `device-reminder`. Он определяет начало и конец по потреблению электроэнергии, но не знает ни прогресса, ни оставшегося времени. Скрипт оценивает оба значения по длительности последнего цикла: прогресс ступенями по 25 %, оставшееся время с округлением до 10 минут. Так метка не отправляет данные при каждом измерении.

**Шаги:**

1. Добавьте устройство в `device-reminder` и дайте ему поработать один раз. Только после этого появится время последнего цикла; при первом запуске оставшееся время остается `--`.
2. Создайте скрипт `oepl-device-progress`. В `CONFIG`:
   - `device`: устройство, например `device-reminder.0.Washing machine`
   - `labels`: `{ running: 'Läuft', done: 'Fertig', off: 'Aus' }`
   - `doneHours`: как долго остается отображаться "Готово"
3. Запустите скрипт. Он читает текст для "работает" из настроек `device-reminder`, пересчитывает при каждом изменении и каждые 5 минут.
4. Скопируйте шаблон "Статус устройства" и в диалоге метки задайте **status**, **progress** и **remaining** равными `0_userdata.0.oepl.device_progress.status`, `.progress` и `.remaining`. Текст " min left" редактор меняет при значении `remaining` (поле **Единица**).

**Триггер:** при изменении, **Минимальный интервал** 10 мин, **Не более раз в день** 48. Цикл продолжительностью 2,5 часа дает около 16 отправок. Если лимит достигнут, адаптер отправляет изменения только на следующий день, и метка до следующего изменения показывает старое оставшееся время вместо "Готово". Поэтому лимита должно хватать на все циклы за день.

**Скрипт:** [`oepl-device-progress.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.js), [`oepl-device-progress.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.blockly.xml)

Изображения рисует рендерер адаптера с вымышленными тестовыми значениями шаблонов.
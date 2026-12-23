---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/13-examples.md
title: Примеры
hash: gDLpg4DttUmgrn+028EUzbceq2Ggu/ETSIwskvcO0Yo=
---
# Примеры

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md) | Следующий:
[Кнопки и светодиод](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md)

Примеры связывают библиотечный шаблон с данными других адаптеров: списки покупок, календари, Telegram, погода, солнечная энергия, отопление и устройства. Если данные поступают не в подходящем виде, небольшой скрипт подготавливает их и записывает в собственную папку в `0_userdata.0`. Шаблон читает эту папку. Каждый скрипт существует в виде JavaScript и в виде Blockly с одинаковым действием.

| Пример                                                                                                                     | Шаблон                    | Данные из                                           | Сценарий               |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------- | --------------------------------------------------- | ---------------------- |
| [План питания](#meal-plan)                                                                                                 | План питания              | календаря (`ical`), Telegram                        | `oepl-meal-plan`       |
| [Список покупок Bring](#shopping-lists-bring-and-alexa)                                                                    | Список покупок Bring      | `bring`                                             | `oepl-shopping-bring`  |
| [Список покупок Alexa](#shopping-lists-bring-and-alexa)                                                                    | Список покупок Alexa      | `alexa2`                                            | `oepl-shopping-alexa`  |
| [Доска объявлений](#pinboard)                                                                                              | Доска объявлений          | Телеграмма                                          | `oepl-pinboard`        |
| [Мусор и встречи](#waste-and-appointments)                                                                                 | Мусор и встречи           | календаря (`ical`), `feiertage`, `schoolfree`       | `oepl-waste-agenda`    |
| [Погода на день](#weather-of-the-day)                                                                                      | Погода на день            | адаптера погоды, при необходимости `iceroad`        | без скрипта            |
| [Обратный отсчет](#countdown)                                                                                              | Обратный отсчет           | собственных событий, при необходимости `schoolfree` | `oepl-countdown`       |
| [Солнечная энергия](#solar-power)                                                                                          | Солнечная энергия         | инвертора, история                                  | без скрипта            |
| [Отопление по комнатам](#heating-by-room)                                                                                  | Отопление по комнатам     | термостатов, контактов окон                         | без скрипта            |
| [Подсказка по вентиляции](#ventilation-hint)                                                                               | Подсказка по вентиляции   | датчика влажности                                   | без скрипта            |
| [Контроль батарей](#battery-watch)                                                                                         | Контроль батарей          | `device-watcher`                                    | `oepl-battery-watch`   |
| [Состояние устройств](#device-status-with-device-reminder)                                                                 | Состояние устройства      | `device-reminder`                                   | `oepl-device-progress` |
| [Термометр для гриля](#grill-thermometer)                                                                                  | Термометр для гриля       | щупов, например через `mqtt`                        | без скрипта            |
| [Состояние сервера](#server-status)                                                                                        | Состояние сервера         | например `proxmox`                                  | без скрипта            |
| [Уведомление у двери](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples)              | уведомление (без шаблона) | дверного звонка                                     | `oepl-notice-doorbell` |
| [Стиральная машина закончила](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples)      | уведомление (без шаблона) | розетки с измерением мощности                       | `oepl-notice-washer`   |
| [Изображение метки через Telegram](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples) | никто                     | Телеграмма                                          | `oepl-telegram-image`  |

Скрипты находятся в репозитории по адресу
[`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts):
`<name>.js` для JavaScript, `<name>.blockly.xml` для Blockly.

## Перед первым примером

1. **Загрузите символьный шрифт.** Новые шаблоны используют символы из второго символьного шрифта `oepl-mdi-2.ttf` (столовые приборы,
   корзина для покупок, булавка и другие). Для передачи в формате JSON он должен быть на всех точках доступа: загрузите его на вкладке **Настройки AP**
   в разделе **Шрифты и место** или в редакторе из подсказки "Символьные шрифты не на всех AP". Без него макет передается как изображение.
2. **Создайте скрипт.** Создайте новый скрипт в адаптере `javascript` (версия 7 или новее):
   - **JavaScript:** выберите тип "JavaScript" и вставьте содержимое `<name>.js`.
   - **Blockly:** выберите тип "Blockly", в панели инструментов выберите **Импорт блоков** и вставьте содержимое `<name>.blockly.xml`.
     Версия Blockly считывает состояния стандартными блоками; для этого опция "Не подписываться на все состояния при
     запуске" в настройках адаптера `javascript` должна быть выключена (по умолчанию).
3. **Настройте параметры.** В начале скрипта находится `CONFIG` (в Blockly - первые блоки "установить ... в"). В начале
   скрипта объясняется каждый параметр. `folder` - это целевая папка, и она должна находиться внутри `0_userdata.0`.
4. **Запустите скрипт.** Скрипт создает свои состояния в целевой папке и заполняет их. Ошибки и подсказки находятся в
   журнале адаптера `javascript`; скрипт никогда не записывает в журнал тексты из списков и сообщений.
5. **Скопируйте шаблон.** На вкладке **Макеты** скопируйте шаблон нужного размера для метки с помощью **Из библиотеки**
   ([Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#library)). Параметр **folder** задает папку, которую читает шаблон
   (по умолчанию совпадает со скриптом). Если вы меняете `folder` в скрипте, укажите ту же папку как параметр в диалоге
   метки.
6. **Назначьте метку** с рекомендуемым триггером ([Метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#triggers)), затем нажмите **Отправить пробный запрос**.

**Длинные списки передаются как изображение.** Каждая строка TrueType требует от AP времени на отрисовку. Начиная примерно с восьми строк, адаптер оценивает время отрисовки сверх предела и отправляет макет как изображение. Это задумано и выглядит так же.

**Максимум строк:** у переносимых текстов в редакторе есть поле **Максимум строк**. Если текст не умещается в это количество
строк, последняя строка заканчивается на `...`. Шаблоны используют его для блюд и текстов доски объявлений. Адаптеры до версии 0.6.1 не знают
этого поля и выводят все строки.

**Экспорт:** шаблоны читают состояния вида `{{param.folder}}.item1`. **Экспорт** превращает их в параметр без
значения по умолчанию, как и любое состояние ([Экспорт и импорт](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)). Если вы импортируете
экспортированный пример, заново выберите состояния в диалоге метки или еще раз скопируйте шаблон из библиотеки.

## Telegram: кто может писать

Доска объявлений и план питания принимают сообщения от адаптера `telegram`. Это не дает посторонним писать на метку:

- **В скрипте:** заполните `allowedUserIds` идентификаторами пользователей Telegram, например `['123456789']`. Состояние
  `telegram.0.communicate.requestUserId` показывает идентификатор последнего сообщения. Писать могут только эти пользователи.
- **Или в адаптере `telegram`:** включите "Не принимать новых пользователей". Тогда при пустом списке писать может каждый пользователь, уже известный адаптеру.

Если список пуст и "Не принимать новых пользователей" выключено, скрипт не принимает сообщения и выдает предупреждение при запуске. Одного пароля
в адаптере `telegram` скрипту недостаточно: скрипты не могут определить, задан ли он.

Учитываются только личные сообщения боту. Скрипт никогда не принимает записи в группах и каналах, даже от разрешённых пользователей: для сообщений канала адаптер `telegram` не сообщает отправителя, поэтому кто угодно, у кого есть собственный канал, мог бы написать иначе.
`allowedUserIds` должен быть списком в квадратных скобках, иначе скрипт остановится с предупреждением.

Каждое сообщение Telegram также передаётся в `text2command`, если адаптер `telegram` настроен так. Отдельное слово правила может тогда что-то переключить, а для неизвестного текста `text2command` может ответить в чате. Поэтому выбирайте ключевые слова вроде `Board:` и `Meal`, на которые не реагирует ни одно из ваших правил, и пишите сообщения без слов из правил.

Если бот отвечает `Board: ...` фразой «I don't understand ...», ответ приходит от `text2command`, а не от скрипта. Его можно не учитывать: скрипт в любом случае обработал сообщение. Чтобы скрыть этот ответ, включите в `text2command` опцию «Do not answer "I don't understand" if no rules found». Она действует для всех сообщений.

## План питания

![План питания в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/meal-plan.png)

**Для чего:** Блюдо на сегодня и завтра с подходящим символом.

**Адаптеры:** `ical` с собственным календарём для плана питания, при необходимости `telegram`.

**Шаги:**

1. Создайте собственный календарь (например, «План питания» в Google Календаре), одно весь-день событие на каждый день, название = блюдо.
2. Введите iCal-адрес календаря как ещё один календарь в адаптере `ical`, название «План питания». Секретный адрес хранится только там.
3. Создайте скрипт `oepl-meal-plan`. По умолчанию в `CONFIG` заданы английские значения (`keyword: 'Meal'`, `today`, `tomorrow`, `Sun` до `Sat`); `calendarName` должно совпадать с названием в настройках `ical`. Добавьте свои слова в `icons`.
4. Скопируйте шаблон «Plan питания».

**Telegram добавляет и выигрывает:** `Meal today: Pizza`, `Meal tomorrow: Soup`, `Meal Fri: Fish` (день недели означает ближайший такой день начиная с сегодняшнего). `Meal Fri: -` отменяет добавление. Скрипт никогда не пишет в календарь; добавления хранятся в состоянии `overrides` и удаляются после своего дня.

**Триггер:** При изменении, **Триггерные состояния** `0_userdata.0.oepl.meal_plan.today` и `0_userdata.0.oepl.meal_plan.tomorrow`, **Не чаще раза в день** 10.

**Скрипт:** [`oepl-meal-plan.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.js), [`oepl-meal-plan.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.blockly.xml)

## Списки покупок Bring и Alexa

![Список покупок в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/shopping-bring.png)

**Для чего:** Открытые позиции списка покупок с их количеством в заголовке. Небольшие теги показывают меньше строк, большие показывают их крупнее или в два столбца.

**Адаптеры:** `bring` (войдите с адресом электронной почты и паролем аккаунта Bring! в настройках экземпляра; если вы входите в Bring! только через Google или Apple, сначала задайте для аккаунта пароль) или `alexa2` с опцией «Synchronize Lists (e.g. Todo)».

**Шаги:**

1. **Bring:** На вкладке Объекты найдите список в `bring.0` (папка называется по внутреннему id списка, а его название указано в столбце Name) и введите id его состояния `content` в `CONFIG.source` в `oepl-shopping-bring`. **Alexa:** Включите «Synchronize Lists (e.g. Todo)» в адаптере `alexa2`. Найдите список в `alexa2.0.Lists` и введите id его состояния `json` в `CONFIG.source` в `oepl-shopping-alexa`. Скрипт не показывает выполненные позиции.
2. Запустите скрипт. Он записывает `item1` в `item12` и `count`.
3. Скопируйте шаблон «Shopping list Bring» или «Shopping list Alexa»; измените заголовок в диалоге тега как параметр **title**.

**Триггер:** При изменении, **Пауза сбора** 120 с, **Минимальный интервал** 15 мин, **Тихое время** с 22:00 до 06:00, **Не чаще раза в день** 20. Так во время покупок отправляется не каждая отдельная позиция.

**Скрипт:** [`oepl-shopping-bring.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.js), [`oepl-shopping-bring.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.blockly.xml), [`oepl-shopping-alexa.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.js), [`oepl-shopping-alexa.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.blockly.xml)

## Доска объявлений

![Доска объявлений в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/pinboard.png)

**Для чего:** Короткое сообщение для всех дома, написанное через Telegram, с отправителем и временем.

**Адаптеры:** `telegram` (см. [Telegram: кто может писать](#telegram-who-may-write)).

**Шаги:**

1. Создайте скрипт `oepl-pinboard`. Укажите разрешённых пользователей в `allowedUserIds`. По умолчанию `keyword` равно `Board:`.
2. Скопируйте шаблон «Pinboard», измените заголовок как параметр **title**.
3. Напишите сообщение: `Board: Back at 6 pm, dinner is in the fridge.` `Board: -` очищает доску. Скрипт игнорирует другие сообщения.

Скрипт удаляет управляющие и направляющие символы и сокращает длинные тексты (`textLength`, по умолчанию 200 символов). Если текст не помещается в тег, он заканчивается на `...`.

**Триггер:** При изменении, **Пауза сбора** 10 с, **Не более раз в день** 20.

**Скрипт:** [`oepl-pinboard.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.js),
[`oepl-pinboard.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.blockly.xml)

## Отходы и встречи

![Отходы и встречи в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/waste-agenda.png)

**Назначение:** Какой контейнер вывозится завтра (цветом акцента), государственные или школьные каникулы, а также сегодняшние и завтрашние встречи.

**Адаптеры:** `ical` с календарями отходов и встреч, при необходимости `feiertage` и `schoolfree`.

**Шаги:**

1. Создайте скрипт `oepl-waste-agenda`. В `CONFIG`:
   - `calendars`: названия календарей из настроек `ical`, пусто = все
   - `excludeCalendars`: календари, которые никогда не показываются, например `['Meal plan']`
   - `wasteCalendars`: календари, все встречи которых считаются вывозом отходов, например `['Waste']` для календаря отходов вашего города. Это безопасный способ.
   - `wasteWords`: слова встреч, связанных с отходами, например `['waste', 'recycling', 'trash']`. Часть слова тоже считается: `'bin'` найдёт также "Robin" и "Cabinet". Выбирайте слова, которых нет ни в одной другой встрече.
   - `labels`: тексты на теге
   - `holidays`, `schoolHolidays`: экземпляры `feiertage` и `schoolfree`, `''` без
2. Запустите скрипт. Он вычисляется при старте, при каждом изменении календарей и каждые 15 минут.
3. Скопируйте шаблон "Отходы и встречи", измените заголовок в параметре **title**.

**Триггер:** При изменении, **Время тишины** 22:00 - 05:00, **Не более раз в день** 10.

**Скрипт:** [`oepl-waste-agenda.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.js),
[`oepl-waste-agenda.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.blockly.xml)

## Погода на день

![Погода на день в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/weather-day.png)

**Назначение:** Наибольшее и наименьшее значение, описание и вероятность дождя на день. Начиная с порога дождя на символе отображается дождь. Если есть риск гололёда, внизу цветом акцента появляется "Гололёд" с символом предупреждения.

**Адаптеры:** адаптер погоды с суточным прогнозом, например `daswetter` (состояния ниже `daswetter.0.location_1.ForecastDaily.Day_1`), при необходимости `iceroad` для гололёда. Скрипт не нужен: шаблон читает состояния напрямую.

**Шаги:**

1. Скопируйте шаблон "Погода на день".
2. Задайте параметры в диалоге тега:
   - **max**, **min**: наибольшее и наименьшее значение (с `daswetter` `Temperature_Max`, `Temperature_Min`)
   - **description**: описание (`symbol_description`)
   - **rain**: вероятность дождя в процентах (`Rain_Probability`), **rainLimit**: начиная с этого значения отображается символ дождя (по умолчанию 50)
   - **ice**: состояние, которое равно `true` при гололёде, например `iceroad.0.<n>.forecastIsIce`
   - **unit**: единица измерения, по умолчанию ` °C`
3. Без `iceroad`: удалите символ `ice-icon`, текст `ice-text` и параметр **ice** в редакторе. Каждый параметр обязателен, пока им пользуется макет.

Порог дождя сравнивает числа. Если адаптер погоды передаёт вероятность в виде текста, это работает ненадёжно.

**Триггер:** По интервалу, **Расписание** "Выражение cron" `0 5,11,16 * * *`, **Не более раз в день** 3.

## Обратный отсчет

![Обратный отсчёт в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/countdown.png)

**Назначение:** Количество дней до следующего события, крупно по центру, ниже событие и дата. Дни рождения повторяются каждый год; следующие школьные каникулы берутся из `schoolfree`, если это нужно.

**Адаптеры:** не требуются, при необходимости `schoolfree`.

**Шаги:**

1. Создайте скрипт `oepl-countdown`. В `CONFIG`:
   - `events`: список событий, например `[{ title: 'Summer party', date: '2027-07-18' }, { title: 'Birthday Alex', date: '03-21' }]`. `YYYY-MM-DD` учитывается один раз, `MM-DD` каждый год (29 февраля - 1 марта в другие годы). В Blockly каждое событие - это список из названия и даты: `[['Summer party', '2027-07-18'], ['Birthday Alex', '03-21']]`.
   - `schoolHolidays`: экземпляр `schoolfree`, `''` без
   - `labels`: тексты на теге
2. Запустите скрипт. Он вычисляется при старте, каждый день в 00:01 и при изменении `schoolfree` пересчитывает ближайшие каникулы. Событие без корректной даты обозначается своим номером в предупреждении в журнале.
3. Скопируйте шаблон "Обратный отсчёт". Если предстоящих событий нет, скрипт записывает `days` -1; шаблон тогда показывает только заголовок.

**Триггер:** При изменении, **Не более раз в день** 2.

**Скрипт:** [`oepl-countdown.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.js),
[`oepl-countdown.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.blockly.xml)

## Солнечная энергия

![Солнечная энергия в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/pv-board.png)

**Назначение:** текущая мощность крупно, ниже - выработка за сегодня и прогноз на завтра, внизу - мощность за последние 24 часа в виде графика.

**Адаптеры:** адаптер инвертора, например `opendtu`, при необходимости `pvforecast` для прогноза, и адаптер истории (`history`, `influxdb` или `sql`) для графика. Скрипт не нужен.

**Шаги:**

1. Запишите состояние питания в адаптер истории (вкладка **Objects**, шестерёнка у состояния). Без истории график останется пустым.
2. Скопируйте шаблон «Solar power».
3. Задайте параметры в диалоге тега:
   - **power**: мощность в Вт, например `opendtu.0.<serial number>.power` или `opendtu.0.total.power`
   - **yieldToday**: выработка за сегодня в Вт·ч, например `opendtu.0.total.yieldday`
   - **forecastTomorrow**: прогноз на завтра в Вт·ч, например `pvforecast.0.summary.energy.tomorrow`
   - **powerUnit**, **energyUnit**: единицы измерения, по умолчанию ` W` и ` kWh`

Шаблон переводит выработку и прогноз из Вт·ч в кВт·ч (коэффициент 0,001). Если адаптер уже выдаёт кВт·ч, установите **Factor** для значений `yieldToday` и `forecastTomorrow` равным 1 в редакторе. Если прогноза нет, удалите значение `forecastTomorrow` и параметр **forecastTomorrow**.

**Триггер:** по интервалу, **Schedule** «Every n minutes» с **Interval (min)** 30, **Quiet time** с 21:00 до 06:00, **At most per day** 30.

## Отопление по комнатам

![Отопление по комнатам в размерах 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/heating-rooms.png)

**Назначение:** до четырёх комнат с фактической и целевой температурой. Если окно открыто, отображается символ открытого окна, а символ и фактическая температура выделяются акцентным цветом.

**Адаптеры:** термостаты и датчики открытия окон из любых адаптеров. Скрипт не нужен.

**Шаги:**

1. Скопируйте шаблон «Heating by room» в размере тега. Маленькие теги показывают меньше комнат, очень маленькие не выводят целевое значение; тогда в шаблоне остаются только параметры отображаемых комнат.
2. Задайте параметры каждой комнаты в диалоге тега:
   - **label1** до **label4**: название комнаты
   - **actual1** до **actual4**: фактическая температура
   - **target1** до **target4**: целевая температура
   - **window1** до **window4**: датчик окна, который равен `true`, когда окно открыто
3. Для меньшего числа комнат удалите в редакторе строки остальных комнат (символ, название, фактическая и целевая температура), затем их параметры. Для комнаты без датчика окна создайте собственное состояние со значением `false` или удалите её символ и параметр **window**.

**Триггер:** при изменении, **Triggering states** - датчики окон и целевые значения, **Minimum interval** 15 мин, **At most per day** 24. Фактическая температура меняется часто, поэтому не запускает обновление; она передаётся вместе со следующей отправкой.

## Подсказка о проветривании

![Подсказка о проветривании в размерах 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/ventilate.png)

**Назначение:** влажность в комнате. Начиная с порогового значения появляются надпись «VENTILATE» и падающая стрелка с восклицательным знаком в акцентном цвете.

**Адаптеры:** датчик влажности из любого адаптера. Скрипт не нужен.

**Шаги:**

1. Скопируйте шаблон «Ventilation hint».
2. Задайте параметры в диалоге тега:
   - **label**: название комнаты
   - **humidity**: влажность в процентах
   - **limit**: с этого значения выводится подсказка (по умолчанию 65)
3. При желании измените текст «VENTILATE» в редакторе.

Порог сравнивает числа. Если датчик передаёт влажность как текст, работа не гарантирована.

**Триггер:** при изменении, **Triggering states** - датчик влажности, **Minimum interval** 30 мин, **Quiet time** с 22:00 до 06:00, **At most per day** 24.

## Контроль батарей

![Контроль батарей в размерах 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/battery-watch.png)

**Назначение:** устройства с низким зарядом батареи и устройства без связи. Вверху два счётчика (от 1 в акцентном цвете), ниже - сами устройства.

**Адаптеры:** `device-watcher`. Он собирает устройства многих адаптеров в списках `devices.lowBatteryList` и `devices.offlineList`.

**Шаги:**

1. Выберите адаптеры устройств в адаптере `device-watcher`.
2. Создайте скрипт `oepl-battery-watch`. В `CONFIG`:
   - `instance`: экземпляр `device-watcher`
   - `labels`: `{ offline: 'offline' }`, текст после устройства без связи
   - `rows`: строки с 1 по 12
3. Запустите скрипт. Он читает оба списка при старте и при каждом изменении. Названия столбцов списков различаются в зависимости от языка `device-watcher`; скрипт берёт первый текст как название устройства, а последнее значение как уровень заряда батареи.
4. Скопируйте шаблон «Battery watch».

**Триггер:** при изменении, **Triggering states** `0_userdata.0.oepl.battery_watch.lowCount` и `0_userdata.0.oepl.battery_watch.offlineCount`, **Minimum interval** 60 мин, **At most per day** 12. Если меняется только уровень заряда, он передаётся вместе со следующей отправкой.

**Скрипт:** [`oepl-battery-watch.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.js), [`oepl-battery-watch.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.blockly.xml)

## Термометр для гриля

![Термометр для гриля в размерах 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/grill.png)

**Назначение:** до двух щупов с температурой и целевым значением. Начиная с целевого значения температура выделяется акцентным цветом.

**Адаптеры:** термометр для гриля, например через `mqtt` или собственный адаптер. Скрипт не нужен.

**Шаги:**

1. Скопируйте шаблон «Grill thermometer». Маленькие теги показывают только первый щуп; тогда в шаблоне остаются только его параметры.
2. Задайте параметры в диалоге тега:
   - **name1**, **name2**: название щупа, например «Steak» и «Grill»
   - **temp1**, **temp2**: температура
   - **target1**, **target2**: целевое значение в виде числа (по умолчанию 56 и 250)
   - **unit**: единица измерения, по умолчанию ` °C`
3. При одном щупе удалите в редакторе строку второго (название, температура, целевое значение), затем его параметры.

**Триггер:** по интервалу, **Schedule** «Every n minutes» с **Interval (min)** 15, **At most per day** 40. После жарки верните «Only by command».

## Статус сервера

![Статус сервера в 296x128, 400x300 и 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/server-status.png)

**Назначение:** загрузка ЦП, памяти и накопителя в процентах в виде полос, под ними - последнее резервное копирование. Начиная с 90 % значение выводится акцентным цветом.

**Адаптеры:** адаптер со значениями в процентах, например `proxmox` (`proxmox.0.node_<name>.cpu`, `proxmox.0.node_<name>.memory.used_lev`, `proxmox.0.storage.<storage>.used_lev`). Скрипт не нужен.

**Шаги:**

1. Скопируйте шаблон "Server status".
2. Задайте параметры в диалоге тега:
   - **cpu**, **ram**, **disk**: загрузка в процентах
   - **lastBackup**: время последнего резервного копирования в виде временной метки. Если подходящего состояния нет, создайте собственное без значения; тогда шаблон покажет "Backup -".
   - **dateFormat**: формат времени, по умолчанию `DD.MM. hh:mm`

**Триггер:** по интервалу, **Расписание** "Cron expression" `0 */2 * * *`, **Не чаще, чем раз в день** 12.

## Статус устройства с device-reminder

![Статус устройства в 384x168](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/device-status-384x168.png)

**Назначение:** стиральная машина, сушилка или посудомоечная машина: статус, прогресс в виде полосы и оставшееся время. После окончания надпись "Done" остаётся до следующего запуска, но не более 12 часов.

**Адаптеры:** `device-reminder`. Он определяет начало и окончание работы по потреблению энергии, но не знает ни прогресса, ни оставшегося времени. Скрипт оценивает и то, и другое по длительности последнего цикла: прогресс с шагом 25 %, оставшееся время округляется вверх до 10 минут. Так тег не отправляет данные при каждом измерении.

**Шаги:**

1. Создайте устройство в `device-reminder` и дайте ему поработать один раз. Только после этого появится время последнего цикла; во время первого цикла оставшееся время остаётся `--`.
2. Создайте скрипт `oepl-device-progress`. В `CONFIG`:
   - `device`: устройство, например `device-reminder.0.Washing machine`
   - `labels`: `{ running: 'Running', done: 'Done', off: 'Off' }`
   - `doneHours`: сколько времени остаётся надпись "Done"
3. Запустите скрипт. Он считывает текст для "running" из настроек `device-reminder` и производит расчёт при каждом изменении и каждые 5 минут.
4. Скопируйте шаблон "Device status" и задайте в диалоге тега **status**, **progress** и **remaining** равными `0_userdata.0.oepl.device_progress.status`, `.progress` и `.remaining`. Текст " min left" меняется в редакторе у значения `remaining` (поле **Unit**).

**Триггер:** При изменении, **Минимальный интервал** 10 мин, **Не чаще, чем раз в день** 48. Цикл продолжительностью 2,5 часа даёт около 16 отправок. Как только лимит исчерпан, адаптер отправляет изменения снова только на следующий день, а до следующего изменения тег показывает старое оставшееся время вместо "Done". Поэтому лимита должно хватать на все циклы за день.

**Скрипт:** [`oepl-device-progress.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.js), [`oepl-device-progress.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.blockly.xml)

Изображения нарисованы рендерером адаптера с придуманными тестовыми значениями шаблонов.
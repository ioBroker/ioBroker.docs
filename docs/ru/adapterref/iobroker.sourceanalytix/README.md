---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sourceanalytix/README.md
title: SourceAnalytix
hash: 3A8rXw6sqzIUbwCFjOqX9EVfYdr9glt6TUe4c7W8IRE=
---
![Версия NPM](https://img.shields.io/npm/v/iobroker.sourceanalytix.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.sourceanalytix.svg)
![Количество установок (последнее)](https://iobroker.live/badges/sourceanalytix-installed.svg)
![Количество установок (stable)](https://iobroker.live/badges/sourceanalytix-stable.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/sourceanalytix/svg-badge.svg)
![Тестирование и выпуск](https://github.com/DrozmotiX/ioBroker.sourceanalytix/actions/workflows/test-and-release.yml/badge.svg)

<img src="admin/sourceanalytix.png" alt="SourceAnalytix logo" width="120" align="right">

# SourceAnalytix

**SourceAnalytix показывает, что потребляет, производит и чего стоит ваш дом** - по дням, неделям, месяцам, кварталам и годам, для электричества, газа, воды, тепла или чего-либо другого, что можно измерить в ioBroker. Скрипты не нужны.

📖 **Документация:** [English](https://drozmotix.github.io/adapter/sourceanalytix/) · [Deutsch](https://drozmotix.github.io/de/adapter/sourceanalytix/)

![Обзор всех источников](../../../en/adapterref/iobroker.sourceanalytix/admin/readmeDocu/overview.png)

> Этот адаптер использует библиотеки Sentry для автоматической отправки исключений и ошибок кода разработчикам. Подробности о том, что такое Sentry.io и как его отключить, см. в разделе [What is Sentry.io](#what-is-sentryio-and-what-is-reported-to-the-servers-of-that-company).

## Зачем нужен SourceAnalytix?

Большинство устройств сообщают только показание счётчика (`48213 kWh`) или текущую мощность (`850 W`). SourceAnalytix превращает эти данные в ответы: _Сколько я потребил сегодня? Во что обошёлся прошлый месяц? Лучше ли этот год, чем прошлый? Сколько заработала моя фотоэлектрическая система?_

| У вас есть                                    | Вы получаете                                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| показание счётчика (кВт·ч, м³, л, кг, …)      | потребление и затраты по дням, неделям, месяцам, кварталам и годам, а также за предыдущие периоды |
| значение мощности (Вт, кВт)                   | Энергия, рассчитанная на её основе, как если бы у вас был измерительный прибор.                   |
| счётчик импульсов (S0, ESPHome)               | потребление в единицах вашего тарифа                                                              |
| фотоэлектрический или подающий в сеть счетчик | поставку и выручку                                                                                |

## Основные моменты

- 🖥️ **Страница настроек с мастером** - добавьте источник за несколько шагов и увидите все источники и их статус одним взглядом
- 💶 **Тарифы, соответствующие вашему счёту** - фиксированные, действующие с определённой даты, динамические (Tibber, Awattar) или дневной/ночной тариф, абонентская плата, расчётный год, авансовые платежи и годовой прогноз
- 🔧 **Корректировки без скриптов** - выравнивание показаний счётчика, замена счётчика, переключение точки данных, пересчёт, экспорт в CSV
- 🛡️ **Надёжный подсчёт** - корректно продолжает работу после перезагрузок устройств, замены счётчиков и сбоев питания, наверстывает пропущенные смены периодов
- 🩺 **Вкладка «Проблемы» и уведомления** - находит отсутствующие единицы измерения, молчащие источники и пропадающие счётчики; большинство проблем исправляется одним нажатием
- 🧮 **Группы сумм и единицы** - складывайте несколько источников, газ и котельное топливо в кВт·ч; единицы одного рода пересчитываются автоматически
- 🌍 **11 языков**, результаты готовы для VIS, Grafana, InfluxDB или скриптов

![Подробная информация об источнике данных, включая значения, настройки и действия.](../../../en/adapterref/iobroker.sourceanalytix/admin/readmeDocu/detail.png)

## Установка

Требуется Admin 8.0.0+, js-controller 6.0.11+ и Node.js 22+. Установите SourceAnalytix на вкладке «Адаптеры», создайте тарифы и добавьте первый источник кнопкой «Add source».

Пошагово: [Getting started](https://drozmotix.github.io/adapter/sourceanalytix/erste-schritte/installation) · [Erste Schritte](https://drozmotix.github.io/de/adapter/sourceanalytix/erste-schritte/installation)

Обнаружили ошибку или отсутствует функция? Создайте [заявку на GitHub](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues) , приложив отладочный лог затронутого исходного кода.

## Что такое Sentry.io и какая информация передается на серверы этой компании?

Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде. Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. в разделе [Документация по плагину Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Отправка сообщений Sentry используется начиная с js-controller 3.0.

При сбое адаптера или возникновении другой ошибки в коде сообщение об ошибке, которое также отображается в журнале ioBroker, отправляется в Sentry. Если вы разрешили ioBroker GmbH собирать диагностические данные, в них будет включен идентификатор вашей установки. Это анонимный идентификатор, не содержащий личной информации, такой как ваше имя или адрес электронной почты. Он позволяет группировать ошибки и показывать, сколько установок затронуто.

## Кредиты

История этого адаптера восходит к публикации на [форуме ioBroker](https://forum.iobroker.net/viewtopic.php?f=21\&t=2262) в 2016 году:

Впоследствии он был усовершенствован. `@hadering` и опубликовано как [homematic\_verbrauchszaehler](https://github.com/hdering/homematic_verbrauchszaehler) .

Спасибо `@softwarecrash` за многочисленные вклады (тарифы, действующие с определённой даты, переключение тарифов, усреднённая мощность, JSON статистики, ID выходных данных) и `@cavernerg` за тщательный code review перед версией 1.0.

## Поддержите меня

Если вам нравится мое творчество, пожалуйста, рассмотрите возможность личного пожертвования.

Это персональная ссылка для пожертвований DutchmanNL и не имеет отношения к проекту ioBroker.

[![Пожертвовать](https://raw.githubusercontent.com/DrozmotiX/ioBroker.sourceanalytix/main/admin/button.png)](https://paypal.me/DutchmanNL)

<!--
    Placeholder for the next version (at the beginning of the line):
    ### __WORK IN PROGRESS__
-->

### 1.0.0-beta.1 (2026-12-09)

- Семь виджетов для VIS-2: источник, плитка значения, авансовый платёж и прогноз, сравнение месяцев, обзор по поставщику, общий счёт и отдельные потребители. Они только показывают значения, настройки остаются в настройках экземпляра.

### 1.0.0-beta.0 (2026-12-07)

- Бета-версия SourceAnalytix 1.0: последний раунд тестирования перед стабильной версией. Пожалуйста, сообщайте о проблемах на GitHub.
- Ежемесячный авансовый платёж по каждому источнику: показывает, что уплачено в текущем (расчётном) году и ожидается ли возврат или доплата ([#3](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/3)).
- Группы сумм: источники с одинаковым именем «Sum group» суммируются под `groups.<name>` ([#60](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/60)).
- Состояния периодов получили понятные переведённые названия (например, «Consumption · today»); энергетические состояния получили роли `value.energy.consumed` и `value.energy.produced` ([#1318](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1318)).
- Проблемы всех источников в `info.problems` и `info.problemCount`; новые ошибки передаются как уведомление ioBroker один раз ([#1317](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1317)).
- Новые единицы для объёма данных: `B`, `kB` … `PB`, `KiB` … `TiB` и `bit` … `Gbit` ([#240](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/240)).
- Прогноз на весь год в `09_forecastYear`, основанный на данных прошлого года по месяцам, где они доступны ([#151](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/151)).
- «Export data» скачивает все значения и годы источника в виде CSV-файла ([#873](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/873)).
- «Switch datapoint» переносит источник со всеми настройками и значениями на другую точку данных, итог продолжается ([#1271](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1271)).
- Страница настроек переведена на все 11 языков ([#1314](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1314)).
- Тайм-аут Sentry больше не помечает релиз как неудачный ([#1321](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1321)).

### 0.8.0 (2026-12-07)

- Затраты на часть до полуночи также добавляются к неделе, месяцу, кварталу и году, когда интервал делится в полночь ([#1299](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1299)).
- Изменение только цены за единицу или только абонентской платы с новой датой «Valid from» больше не переносит запись истории другой цены ([#1298](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1298)).
- Пустые начальные значения (новые источники мощности и приращений, очищенные поля) один раз заполняются текущим итогом; 0 остаётся допустимым начальным значением ([#1302](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1302)).
- Интервал мощности, продолженный через предыдущую границу дня, закрывается также на следующей полуночи ([#1301](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1301)).
- Сброс затрат использует рассчитанные смены периодов вместо названий дней недели и месяцев ([#1309](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1309)).
- Проверка проблем учитывает «Pulses per unit» так же, как адаптер ([#1303](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1303)); ошибка порядка между двумя начальными значениями показывается у обоих полей ([#1304](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1304)).
- Источники мощности оцениваются по времени значения (`ts`), как и в интеграции ([#1300](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1300)).
- Значения, поступающие во время смены периода, буферизуются и обрабатываются затем в порядке поступления ([#1270](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1270)).
- «Delete data» удаляет только папки источников и никогда `info`, `priceHistory`, `basicPriceHistory` или `priceDefinitions`; при сохранении источника принимаются только известные настройки; команды, изменяющие данные, принимаются только от Admin, скриптов и Node-RED; каждое сообщение получает ответ ([#1305](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1305)).
- История цен точки данных цены сохраняет цены с начала предыдущего года, а поиск цен выполняется быстрее ([#1308](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1308)).
- «Деактивировать» приостанавливает источник вместо его отключения, поэтому Admin больше не удаляет его настройки при сохранении точки данных на вкладке «Объекты» ([#1306](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1306)).
- После переключения на определение цены в другой единице того же типа (кВт·ч и МВт·ч, м³ и л) сохранённые количества, начальные значения и смещение однократно пересчитываются; единицы другого типа останавливают источник с сообщением о проблеме. Категории определения цены не должны быть пустыми или повторяться ([#1310](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1310)).
- Страница настроек: подтверждение перед изменениями, которые удаляют данные; ошибки отображаются вместо сообщения об успехе; местные даты; без разделителя тысяч при замене счётчика; проверяемые числовые поля ([#1311](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1311)) ([#1312](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1312)).
- Мастер: поле для импульсов на единицу, окно ожидания, которое можно закрыть, предустановка обнаружения сброса только для Shelly и Tasmota ([#1313](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1313)).
- Страница настроек: цены в системной валюте, руководства на английском языке, если язык администратора не немецкий, исправленные тексты ([#1314](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1314)).
- Несколько экземпляров в компактном режиме больше не используют общее состояние расчётов ([#1307](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1307)).
- Неиспользуемые параметры, код и файлы удалены ([#1316](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1316)); пакет администратора проверяется в CI и собирается при выпуске релиза ([#1315](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1315)).
- Газ и жидкое топливо можно пересчитывать в кВт·ч: введите «кВт·ч на м³» (теплотворная способность × поправочный коэффициент) или «кВт·ч на л» для источника ([#6](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/6), [#935](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/935)).
- Новые единицы `h`, `min` и `s` для времени работы, например моточасов ([#918](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/918)).
- Расчётный год, который начинается не в январе: «Расчётный год начинается в» в основных настройках добавляет `06_currentBillingYear` и `06_previousBillingYear` для потребления и затрат ([#2](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/2), [#496](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/496), [#595](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/595)).
- Документация на немецком и английском языках переработана.

### 0.7.1 (2026-11-14)

- Страница настроек не запускалась в актуальных версиях Admin («Пользовательский компонент ... не был запущен»): её компоненты теперь объявляют поколение GUI API 2 и включают свой манифест module federation.

### 0.7.0 (2026-11-14)

- Определения цен: при изменении цены без новой даты «Действует с» поля помечаются подсказкой, а адаптер записывает предупреждение с шагами исправления, потому что новая цена тогда задним числом заменяет старую ([#1293](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1293)).
- «Восстановить периоды» на странице настроек и на вкладке «Проблемы» обрабатывает только выбранный источник; `sendTo('recoverPeriods', {source})` делает то же для скриптов, без `source` (и кнопки `info.recoverPeriods`) все источники обрабатываются, как и прежде ([#1292](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1292)).
- Пользовательские настройки SourceAnalytix в точке данных только включают или выключают источник и ссылаются на настройки экземпляра, где он настраивается; включение там использует те же значения по умолчанию, что и страница настроек. Существующие настройки остаются без изменений ([#1286](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1286)).
- Подробная информация об источнике на странице настроек теперь содержит все параметры источника: начальные значения (проверяются, как в мастере), максимальный разрыв и усреднение для источников мощности, импульсы на единицу, «Каждое обновление добавляет своё значение» и технический ID ([#1285](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1285)).
- Значения мощности, переданные текстом с запятой, например `"1,5"`, читаются так же, как показания счётчика; значение, которое не является числом, пропускается с предупреждением, а не записывает недопустимый интервал для каждого значения ([#1288](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1288)).
- Страница настроек: подсказки называют вкладку «Определения цен» так же, как и саму вкладку; «Quarters» переведено как «Квартале»; одна запятая или точка всегда является десятичным разделителем (`1.283` равно 1.283, как в адаптере); технический ID в мастере принимает те же символы, что и адаптер ([#1287](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1287)).
- Новая страница настроек экземпляра (требуется admin 8): вкладки «Обзор» и «Проблемы» со всеми источниками, мастер добавления источника, страница подробностей для каждого источника и действия, которые работают сразу без перезапуска ([#1269](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1269)).
- Действие «Выровнять показания счётчика»: установите общий итог равным значению, которое показывает счётчик; сегодняшнее потребление и закрытые периоды остаются без изменений ([#640](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/640)).
- Действие «Счётчик заменён»: введите конечное показание старого счётчика и начальное показание нового; общий итог продолжается без скачка ([#1269](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1269)).
- Действие «Пересчитать затраты с даты» с историей цен, для одного источника или для всех источников определения цены ([#947](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/947)).
- Действие «Удалить данные» удаляет папку вывода источника вместе со всеми годами ([#1265](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1265)).
- Исправлено неверное преобразование между `km³`, `dm³`, `cm³`, `mm³` и между `µm`, `nm`; определения единиц теперь входят в состав адаптера, а неподдерживаемая зависимость `iobroker-adapter-helpers` удалена ([#1278](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1278)).
- Проверка единиц в настройках состояния теперь принимает те же написания, что и адаптер (`m3`, `kwh`, `L`, …), поэтому такие источники можно сохранить с «Определять автоматически» ([#1278](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1278)).
- Отклонять источники, единицу которых нельзя преобразовать в единицу выбранного определения цены (например, `W` с `m³` или `kg` с `kWh`), при запуске с понятной ошибкой, вместо расчёта неверных значений или записи ошибки для каждого показания ([#1278](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1278)).
- Показания счётчика, равные ровно 0, снова записываются в показания счётчика ([#1253](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1253)).
- Источники мощности (`W`, `kW`, …): энергия между последним значением и полуночью относится к завершающемуся дню, а не теряется при смене дня ([#1254](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1254)).
- Показания счётчиков, отправленные в виде текста, например `"12,5"`, а также начальные значения с запятой принимаются; значение, которое не является числом, игнорируется с предупреждением ([#1255](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1255)).
- Значения недель с 29 по 31 декабря и начала января сохраняются в правильном календарном году недели и больше не перезаписывают первую неделю ([#1256](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1256)).
- После ручной коррекции общего значения или замены счётчика источник продолжает работу и отсчитывает от известного общего значения, а не останавливается ([#1257](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1257)).
- Если устройство на короткое время передаёт низкое значение, а затем возвращается к предыдущим показаниям, общая сумма больше не удваивается: обнаруженный сброс откатывается ([#1258](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1258)).
- Цена с будущей датой "Valid from" становится текущей ценой в эту дату без перезапуска ([#1259](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1259)).
- Если около полуночи не поступает показание, потребление за промежуток делится между обоими днями, а не относится к новому дню ([#1260](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1260)).
- Ошибки всегда записываются в журнал ioBroker, а Sentry получает их дополнительно ([#1261](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1261)).
- Падающие значения источников без обнаружения сброса (например, резервуар с мазутом) записываются только на уровне debug ([#1262](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1262)).
- Неиспользуемое значение `valueAtDeviceInit` больше не записывается; существующие значения игнорируются ([#1263](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1263)).
- Единицы измерения, например `m3` или `kwh`, которые передают многие устройства, распознаются вместо сообщения "No unit defined" ([#1264](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1264)).
- Повторные записи в объект источника игнорируются, если настройки SourceAnalytix, имя источника и единица измерения не изменились; это предотвращает ненужную повторную инициализацию выходных объектов и высокую нагрузку на процессор ([#1233](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1233)).
- Выходные объекты (состояния устройства, периода и памяти) записываются только тогда, когда их определение действительно меняется, поэтому повторная инициализация источника обновляет значения состояний без перезаписи всего дерева объектов ([#1233](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1233)).
- Начальные значения в настройках состояний проверяются перед сохранением: принимаются запятая и точка, начальное значение не может быть больше текущего общего значения, показанного в диалоге, а период, начавшийся раньше, не может иметь большее начальное значение, чем более поздний (неделя определяется по дате начала). Пустые поля считаются начиная с текущего момента. Появляется подсказка, если начальное значение подошло бы после деления на 1000 (введено в Вт·ч вместо кВт·ч). Противоречивые начальные значения также записываются в журнал при запуске ([#1267](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1267)).
- Все единицы мощности (`W`, `kW`, `MW`, …) обрабатываются одинаково: начальное значение не инициализируется по первому показанию, а выполняющиеся интервалы `kW` закрываются в полночь так же, как интервалы `W` ([#1267](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1267)).
- Новая настройка источника "Maximum gap between power values" для источников мощности: интервал без нового значения, который длиннее этой настройки, не экстраполируется по последнему значению мощности, а считается равным 0 и записывается в журнал. Так отказ устройства или сети больше не приводит к огромному потреблению и затратам. Пустое значение (по умолчанию) сохраняет прежнее поведение для устройств, которые передают данные только при изменении ([#1266](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1266)).
- В настройках состояний появляется подсказка, если другой источник с тем же определением цены уже включает базовый сбор, поскольку каждый такой источник учитывает полный базовый сбор; адаптер записывает ту же подсказку при запуске. Расчёт не меняется ([#1268](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1268)).
- Новая единица `piece` с коэффициентом 1 для счётчиков без физической единицы, например для количества запусков горелки; распознаются написания `pcs`, `pc`, `pieces`, `Stk` и `Stück`, а в определениях цен можно использовать `piece` ([#304](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/304)).
- Импульсные счётчики: источник с единицей `piece` (количество импульсов) или `piece/min` (частота импульсов, интегрируемая во времени как мощность, например ESPHome `pulses/min`) преобразуется в единицу определения цены с помощью новой настройки источника "Pulses per unit of the price definition" (например, 1000 для 1000 imp/kWh) ([#74](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/74)).
- Новая настройка источника "Each update adds its value" для точек данных, которые передают одно обновление на импульс или приращение потребления, а не показание счётчика: каждое обновление прибавляется, в том числе неизменившееся значение, например `0.001` кВт·ч на импульс S0, а `true` считается одним импульсом ([#479](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/479)).

## License
MIT License

Copyright (c) 2022-2026 DrozmotiX Services B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
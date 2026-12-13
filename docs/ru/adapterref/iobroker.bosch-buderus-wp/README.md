---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.bosch-buderus-wp/README.md
title: ioBroker.bosch-buderus-wp
hash: 4TIAM6ypoh0dD5FvXmq2D//AvLxc1UPYbqV9XPZIbVs=
---
![Логотип](../../../en/adapterref/iobroker.bosch-buderus-wp/admin/bosch-buderus-wp.png)

![Тестирование и выпуск](https://github.com/septa-cr/ioBroker.bosch-buderus-wp/workflows/Test%20and%20Release/badge.svg)
![Лицензия](https://img.shields.io/github/license/septa-cr/ioBroker.bosch-buderus-wp)
![Пожертвовать](https://img.shields.io/badge/Donate-PayPal-ffc439.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.bosch-buderus-wp.svg)
![Количество установок](https://iobroker.live/badges/bosch-buderus-wp-installed.svg)
![NPM](https://nodei.co/npm/iobroker.bosch-buderus-wp.png?downloads=true)

# ioBroker.bosch-buderus-wp

**[🇩🇪 Инструкция на немецком языке](https://github.com/septa-cr/ioBroker.bosch-buderus-wp/blob/main/docs/de/README.md)**

## Адаптер Buderus MX400 / Bosch K 40 RF для ioBroker

Этот адаптер считывает данные **теплового насоса** (Buderus и других производителей) через официальный **локальный API** **LAN- и радиомодуля Buderus MX400 / Bosch K 40 RF**. Соединение работает напрямую в вашей домашней сети. Учётная запись в облаке не нужна.

<img src="docs/img/mx400.png" alt="Buderus LAN and radio module MX400 (left) and Bosch Connect-Key K 40 RF (right)" width="420">

_LAN- и радиомодуль Buderus MX400 (слева) и Bosch Connect-Key K 40 RF (справа). Адаптер взаимодействует с этим модулем и был протестирован с MX400._

MX400 - это интернет-шлюз и радиомодуль отопительной системы. Он устанавливается в слот теплового насоса и подключает его к домашней сети по LAN или Wi-Fi. По данным производителя, тот же локальный API предоставляют также Bosch Connect-Key K 40 RF и модуль K 40 RF от IVT, Vulcano и Worcester. Адаптер разработан и протестирован с Buderus MX400.

Производитель: [Buderus](https://www.buderus.de) · [Информация о продукте MX400 (Buderus, PDF)](https://www.buderus.de/resource/blob/84532/5f174d97fdbaf3201210da560b2364a7/18_Buderus_ISH-2025_LAN-%20und-Funkmodul-MX400.pdf)

> **Примечание:** API производителя в настоящее время работает только **на чтение**. Адаптер может отображать все значения, но не может изменять настройки теплового насоса.

## Функции

- **Автоматически считывает все доступные значения.** При запуске адаптер проверяет каждый ресурс, описанный в спецификации API производителя, и создаёт точки данных только для тех, которые действительно предоставляет ваша система. Кроме того, считываются все сигналы, которые сообщает само устройство.
- **Названия на 11 языках** для всех точек данных (английский, немецкий, русский, португальский, нидерландский, французский, итальянский, испанский, польский, украинский, китайский), с правильными единицами измерения (°C, kWh, %, л/ч …) и соответствующими ролями
- **Счётчики энергии** (например, общее потребление, отопление, горячая вода) как отдельные точки данных для выработанного тепла, компрессора и электрического нагревателя
- **Данные истории** по потреблению, пускам, времени работы и температурам: суточные значения за последние 31 день, месячные значения за последние 12 месяцев, а также _сегодня_ и _этот месяц_. Температуры отображаются как средние значения, значения энергии - как суммы.
- **Составные ответы**, такие как сообщения об ошибках или системная информация, разбиваются на отдельные точки данных, а полный ответ также доступен в формате JSON.
- **Специальные значения датчиков** (короткое замыкание, обрыв цепи, слишком низкий расход …) не отображаются как измеренные значения, вместо этого точка данных остаётся пустой.
- **Индикатор соединения** (`info.connection`) в списке экземпляров
- **Бережная работа с устройством:** значения, которые редко меняются (данные истории, список Wi-Fi), считываются только раз в час. Ресурсы, которые не ответили при запуске, повторно запрашиваются каждый час. Список ресурсов, найденных на вашем MX400, сохраняется, поэтому адаптер готов к работе сразу после перезапуска. Список обновляется раз в сутки или при нажатии кнопки в настройках.
- **Записываются только реальные изменения:** значение записывается в точку данных только тогда, когда оно изменилось, что снижает нагрузку на адаптеры журналирования, такие как History или InfluxDB.

<img src="docs/img/display.jpg" alt="System overview on the display of the heat pump" width="500">

_Обзор системы на дисплее теплового насоса. Такие значения, как температура наружного воздуха, температура подачи и обратки, температура горячей воды и рабочее давление, также доступны в ioBroker._

## Требования

- Тепловой насос Buderus с **LAN- и радиомодулем MX400** (или другим поддерживаемым шлюзом K 40 RF) с **прошивкой шлюза 15.00.01 или новее**
- MX400 и ioBroker должны находиться в одной локальной сети.
- **API-токен** для MX400 (см. ниже)
- ioBroker с js-controller 6.0.11 или новее и Admin 7.6.20 или новее
- Node.js 22 или новее

## Создание API-токена

Токен создаётся **один раз** с помощью значений `Login` и `Pass`, указанных на наклейке или в информационном листе MX400. Срок действия токена не ограничен, поэтому храните его в надёжном месте и обращайтесь с ним как с паролем.

### Вариант 1: непосредственно в настройках адаптера (рекомендуется)

Экземпляр адаптера должен быть запущен (зелёный в списке экземпляров), так как запущенный экземпляр запрашивает токен.

1. Введите в настройках **IP-адрес** MX400.
2. Введите **Login** и **Pass** (дефисы удаляются автоматически). Эти два значения не сохраняются.
3. Нажмите одновременно кнопки **WLAN** и **Wireless** на MX400 и удерживайте их одну секунду. Светодиоды кратковременно мигнут синим.
4. **В течение 5 минут** нажмите в настройках **Request API token**. Токен появится в поле _API token_. Чтобы сохранить резервную копию токена вне ioBroker (например, в менеджере паролей), установите флажок **Show API token** под полем. Тогда токен будет отображён, и его можно скопировать с помощью расположенной рядом кнопки.
5. Нажмите **Save**.

Запрашивайте токен только один раз и сохраните его: каждый запрос создаёт новый токен на MX400, а объём памяти для токенов ограничен (ошибка `507 Token database full`). По данным производителя, токен можно отозвать только с помощью самого токена, см. руководство производителя.

### Вариант 2: вручную с помощью curl

Краткое изложение руководства производителя:

1. Найдите IP-адрес MX400 в вашем роутере.

2. Удалите все дефисы из значения `Pass`.

3. Нажмите одновременно кнопки **WLAN** и **Wireless** на MX400 и удерживайте их одну секунду. Светодиоды кратковременно мигнут синим.

4. **В течение 5 минут** запросите токен (порт 9442):

   ```bash
   curl --insecure --request POST "https://IP-ADDRESS:9442/auth/token" \
     --header "Content-Type: application/x-www-form-urlencoded" \
     --data-urlencode "grant_type=password" \
     --data-urlencode "username=LOGIN" \
     --data-urlencode "password=PASS-WITHOUT-HYPHENS" \
     --data-urlencode "client_name=iobroker"
   ```

   В Windows (PowerShell) напишите `curl.exe` вместо `curl` и запишите команду в одну строку без `\`.

5. Скопируйте значение `access_token` из ответа и введите его в поле _API token_.

Полное руководство с решением проблем: [Документация K 40 RF API (Bosch Home Comfort)](https://github.com/bosch-home-comfort/api-docs/blob/main/docs/k-40-rf.md)

## Установка

Установите адаптер через список адаптеров ioBroker Admin: откройте **Adapters**, найдите _Buderus MX400_ и установите его. Затем создайте экземпляр адаптера.

## Конфигурация

| Параметр                  | Описание                                                                    |
| ------------------------- | --------------------------------------------------------------------------- |
| IP-адрес MX400            | IP-адрес MX400 в вашей сети, например `192.168.178.xxx`                     |
| API-токен                 | Токен, созданный описанным выше способом. Он хранится в зашифрованном виде. |
| Login / Pass              | Нужны только один раз для запроса токена. Не сохраняются.                   |
| Интервал опроса (секунды) | Как часто считываются значения. По умолчанию 60, минимум 10                 |

При первом запуске адаптер проверяет все ресурсы API. Это занимает примерно одну-две минуты. Затем в журнале выводится, сколько ресурсов предоставляет ваша система, например: _"Search finished: 1286 paths checked, 118 present …"_.

## Точки данных

| Папка                                      | Содержание                                                                                                                         |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                          | Подключение к MX400 (true/false)                                                                                                   |
| `info.discoveredPaths`                     | Внутренний список ресурсов, найденных на вашем MX400 (JSON)                                                                        |
| `info.diagnosis`                           | Отчет диагностики для сообщений на форуме (JSON, только если включен, см. ниже)                                                    |
| `signals.*`                                | Все сигналы, которые передает устройство, например температура наружного воздуха, температура подачи, частота вращения компрессора |
| `heatSources.*`                            | Тепловой насос: температуры, мощность компрессора, давление в системе, счетчики энергии                                            |
| `heatingCircuits.hc1.*`                    | Контур отопления 1: температура в помещении, заданные значения, насос и состояние                                                  |
| `dhwCircuits.dhw1.*`                       | Горячая вода: температура, заданное значение, состояние                                                                            |
| `devices.device1.*`                        | Сопряженные радиоустройства, например комнатные контроллеры                                                                        |
| `recordings.*`                             | Данные истории (`daily`, `monthly`, `today`, `thisMonth`)                                                                          |
| `calculated.cop.*`                         | Рассчитанный коэффициент производительности (COP), см. ниже                                                                        |
| `calculated.schema`                        | Данные для схемы установки (JSON, только если включено, см. ниже)                                                                  |
| `system.*`, `gateway.*`, `notifications.*` | Системная информация, шлюз, сообщения об ошибках                                                                                   |

Какие папки и значения появляются, зависит от вашей системы.

### Расчетные значения (COP)

Адаптер сам рассчитывает коэффициент производительности (COP) и записывает его в `calculated.cop`: полученное тепло, деленное на потребленную электроэнергию. Эти значения **рассчитываются адаптером**, устройство их не передает.

| Папка                    | Ценности                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `calculated.cop.heating` | COP отопления: `today`, `yesterday`, `thisMonth`, `lastMonth`                                                             |
| `calculated.cop.dhw`     | COP горячей воды: `today`, `yesterday`, `thisMonth`, `lastMonth`                                                          |
| `calculated.cop.total`   | COP общий: `today`, `yesterday`, `thisMonth`, `lastMonth` и `sinceStart` (с момента запуска счетчиков энергии устройства) |

- Полученное тепло и электроэнергия берутся из данных истории и счетчиков энергии устройства (`recordings.heatSources.emon.*` и `heatSources.emon.*`). Электроэнергия - это энергия компрессора плюс электрического нагревателя, как ее передает устройство. API не сообщает, включены ли насосы и вентилятор, поэтому COP рассчитывается только на основе компрессора и электрического нагревателя.
- Если в течение периода электроэнергия не использовалась (например, горячая вода ранним утром), значение остается пустым, вместо того чтобы показывать неверное число.
- Данные истории запрашиваются раз в час, поэтому значения для `today` и `yesterday` могут отставать до часа. Для прошедших месяцев устройство передает целые киловатт-часы, поэтому `lastMonth` немного менее точно, чем `today`.
- Значения создаются только в том случае, если ваше устройство предоставляет соответствующие данные истории.

### Определение рабочего состояния

- `heatSources.hs1.refrigerant.status` показывает, что делает холодильный контур: `heating`, `cooling`, `defrost`, `dhw` (зарядка горячей воды), `idle` и другие. Возможные значения зависят от устройства и могут немного отличаться от описания производителя. Адаптер использует список, который устройство передает само. На Buderus WLW186i во время операции согласования наблюдались значения `heating`, `defrost` и `dhw`.
- `heatSources.flameStatus` ("Heat source in operation") только показывает, работает ли источник тепла (вкл/выкл). Он остается `on` во время отопления, зарядки горячей воды и разморозки, потому что компрессор продолжает работать во всех трех случаях.
- Сигналы `signals.SRC.IntDHW.HeatUpActive`, `DHURunning` и `ExtraActive` в наших тестах **не** показывали зарядку горячей воды (`DHURunning` и `ExtraActive` оставались выключенными, пока `refrigerant.status` был `dhw`; `HeatUpActive` имеет состояния FALSE, HEAT и POSTHEAT, но мы не проверяли, что он показывает во время зарядки горячей воды). Пожалуйста, используйте для этого `refrigerant.status`.

### Отчет диагностики

Если что-то отсутствует или выглядит неправильно в вашей системе, адаптер может создать короткий отчет, который можно вставить в сообщение на форуме. Включите его в настройках адаптера, на вкладке **Diagnosis** (по умолчанию он выключен), и сохраните. После этого появится точка данных `info.diagnosis`. Если вы снова выключите его, точка данных будет удалена.

Отчет содержит версию адаптера, некоторые свойства устройства (марка, прошивка, тип системы, тип теплового насоса), пути, у которых пока нет читаемого имени, и фиксированные значения, для которых пока нет текста. Он **не содержит измеренных значений, IP-адреса, серийных номеров и других персональных данных**. Тем не менее, пожалуйста, просмотрите его перед публикацией.

Чтобы скопировать отчет, откройте объект `bosch-buderus-wp.0.info.diagnosis` в интерфейсе admin (вкладка Objects), щелкните по значению и скопируйте текст. Также укажите в сообщении модель вашего теплового насоса. Пожалуйста, публикуйте отчет в блоке кода (кнопка `</>` в редакторе форума), чтобы тема оставалась аккуратной.

### Схема установки (экспериментально)

Адаптер может предоставить страницу, которая показывает рабочее состояние теплового насоса (отопление, горячая вода, оттайка) и несколько значений. Она **еще находится в разработке**: страница рисует мнемосхему установки: наружный блок с контуром хладагента, внутренний блок, бойлер горячей воды и радиатор. Трубы меняют цвет в зависимости от рабочего состояния, а температуры отображаются у своих датчиков. Значения также перечислены в таблице под рисунком.

- Включите функцию в настройках адаптера, на вкладке **Мнемосхема** (по умолчанию она выключена), и сохраните. После этого адаптер записывает точку данных `calculated.schema` (короткий текст JSON с рабочим состоянием и значениями) и поддерживает её в актуальном состоянии. Если вы снова выключите функцию, точка данных удаляется.
- Страницу отдает адаптер ioBroker **web adapter**, поэтому должен быть установлен веб-экземпляр. Кнопка **Открыть мнемосхему** на этой же вкладке открывает страницу (адаптер берет порт из первого включенного веб-экземпляра, а адрес из хоста; это пока не проверено при нескольких сетевых картах). Или откройте её вручную в браузере по адресу `http://<IP of ioBroker>:<web port>/bosch-buderus-wp/index.html` (например, `http://192.168.1.10:8082/bosch-buderus-wp/index.html`).
- На этой же вкладке вы выбираете оформление страницы: автоматическое (как в браузере), светлое или темное.
- Мягко движущиеся точки показывают направление потока в активных трубах. Это можно отключить на той же вкладке ("Animate the flow direction").
- Страница читает только одну точку данных `calculated.schema` (и `info.connection`) каждые пять секунд и только пока она открыта в браузере.
- Схема нарисована для теплового насоса WLW186i/176i с внутренним блоком TP70. В других системах значения могут отсутствовать или быть присвоены неверно.
- Названия датчиков (T0, TC0, TC3 и так далее) соответствуют примерной схеме Buderus для WLW186i/176i TP70. T0 (подача отопления) и TC0 (обратка) совпадают с приложением Buderus; другие назначения, например TC1 (подача теплового насоса, `signals.SRC.IntFlowTemp`) и расположение датчиков на схеме, производителем не подтверждены.

### Графики истории (экспериментально)

Адаптер может показывать изменение значений во времени (например, температур за последние 12 часов) на второй странице. Адаптер **не** хранит значения сам: страница читает их из уже установленного адаптера истории (InfluxDB, History или SQL). Поэтому история значений сохраняется и после перезапуска.

- Выберите экземпляр адаптера в настройках адаптера на вкладке **History charts**. Там же вы можете настроить до четырех диаграмм (заголовок, линейная или столбчатая, период при открытии страницы) и до пяти точек данных для каждой диаграммы. Для каждой диаграммы задан фиксированный номер (от 1 до 4; вы выбираете его в таблице точек данных), а также флажок **Active**: снимите его, чтобы скрыть диаграмму на странице, не удаляя её точки данных. В столбце **Chart** таблицы точек данных можно выбрать **Off**, чтобы оставить точку данных в таблице, но не показывать её. Некоторые примеры уже заполнены; измените их по своему усмотрению и сохраните.
- **Адаптер истории должен записывать точки данных.** Включите запись для каждой выбранной точки данных самостоятельно (вид «Объекты», значок шестеренки у точки данных, затем ваш экземпляр истории). Адаптер делает это не за вас. Только записываемые точки данных дают значения.
- Рекомендуемые настройки для каждой записываемой точки данных (в том же диалоге): включите **записывать только изменения** и установите **записывать одинаковые значения все равно (секунды)** равным **300**. Без второй настройки значение, которое не меняется, не сохраняется повторно, и линия на графике может выглядеть прерванной. Время блокировки (например, 60000 мс, не более одного значения в минуту) необязательно и полезно только для значений, которые меняются очень быстро, например скорость компрессора. Точные названия полей зависят от вашего адаптера истории.
- После сохранения настроек адаптер записывает точку данных `calculated.charts` (короткий текст JSON с экземпляром истории, графиками, названиями и единицами измерения точек данных). Без экземпляра истории она удаляется.
- Страницу отдает адаптер ioBroker **web adapter**, как и мнемосхему, а кнопка **Открыть графики истории** на этой же вкладке открывает её (или откройте `http://<IP of ioBroker>:<web port>/bosch-buderus-wp/charts.html` вручную). Страница запрашивает значения у адаптера истории через веб-адаптер (для этого нужен веб-адаптер без входа), только пока она открыта, и обновляет значения раз в минуту.
- На странице вы можете выбрать период для всех графиков (от 10 минут до 7 дней) или ввести свободный диапазон ("Custom range"), а также переключать каждый график между линией и столбцами. Столбцы показывают среднее значение на каждый столбец. Точки данных с разными единицами измерения в одном графике получают вторую ось справа (не более двух разных единиц на график). Оформление (автоматическое, светлое или темное) берется с вкладки **Мнемосхема**.
- Страница запрашивает усредненные значения (около 300 точек на точку данных). Если адаптер истории это не поддерживает, используются сохраненные значения.

## Примечания по безопасности

- MX400 использует самоподписанный сертификат. Как рекомендует производитель, адаптер поэтому не проверяет сертификат только для этого соединения. Данные все равно передаются в зашифрованном виде. Используйте адаптер только в доверенной локальной сети.
- Токен хранится в ioBroker в зашифрованном виде и доступен только самому адаптеру.

## Поддерживать

Адаптер бесплатный. Если вы хотите угостить меня кофе, я буду признателен:

- **Ошибки и идеи:** сообщайте о них в виде [issue на GitHub](https://github.com/septa-cr/ioBroker.bosch-buderus-wp/issues).
- **Вопросы и отчеты о тестировании:** пишите на [форуме ioBroker](https://forum.iobroker.net/topic/85916) в тестовой теме адаптера.

## Примечание об участии ИИ

Этот адаптер разработан с помощью ИИ-ассистента (Claude от Anthropic). Тестирование проводилось на реальном Buderus MX400 на Raspberry Pi 5. Переводы названий точек данных на русский, португальский, нидерландский, французский, итальянский, испанский, польский, украинский и китайский языки также созданы с помощью ИИ и не проверены носителями языка. Исправления приветствуются.

## Отказ от ответственности

Этот адаптер является частным проектом и не связан с Bosch Thermotechnik GmbH или Buderus. Все названия продуктов и компаний являются товарными знаками их соответствующих владельцев. Используйте на свой страх и риск.

## Changelog

### 0.3.2 (2026-12-01)

- (septa-cr) History charts: the lines are no longer redrawn at every renewal of the values, so the page stays calm; the default titles are empty (the page shows "Chart 1" to "Chart 4")
- (septa-cr) Plant diagram and history charts: a button in the header leads to the other page
- (septa-cr) Plant diagram: the status display has a fixed width, defrosting is greyish blue, and hot water is blue and fills with the colour of heating as the cylinder reaches the target temperature

### 0.3.1 (2026-11-29)

- (septa-cr) History charts: each chart has a fixed number (1-4) and an "Active" checkbox in the settings
- (septa-cr) History charts: lines are now also drawn for short periods (10 minutes, 1 hour); fixed the axis for series with constant values
- (septa-cr) Settings: one "Add data point" button instead of two plus signs, narrower table columns

### 0.3.0 (2026-11-29)

- (septa-cr) History charts (experimental): new page with up to four charts (lines or bars) that read their values from a history adapter (InfluxDB, History or SQL); the new tab "History charts" in the settings holds the history instance, the charts and their data points, and the button "Open history charts" opens the page; period from 10 minutes to 7 days or a free range, second axis for another unit, latest, minimum, maximum and average values
- (septa-cr) Plant diagram: the list of all values stands next to the diagram (a button shows or hides it), and on phones the diagram uses the full width of the screen (the legend is left out there, the header and the button are smaller, zooming still works)
- (septa-cr) Plant diagram: the button and the legend stand a little higher and no longer reach into the box of the indoor unit; the note below the diagram names the hydraulic scheme of the manufacturer as its source
- (septa-cr) Update of @iobroker/testing to 6.3.4; the integration test uses the latest stable js-controller until js-controller 8 is stable

### 0.2.2 (2026-11-28)

- (septa-cr) Plant diagram: the drip pan temperature TA4 is shown below the evaporator, the low and high pressure (PL1, PH1) moved into the compressor box, and while defrosting the labels of the suction gas and the hot gas change sides, because the sensors sit at the compressor
- (septa-cr) Plant diagram: new values are shown where the system delivers them: the state and power of the additional heater (instead of "operation unknown"), room temperature, humidity and dew point at the radiator, the target and the after-heating of the hot water cylinder, TR1 at the compressor and the speed of the pump PC0
- (septa-cr) Plant diagram: soft moving dots show the flow direction in the active pipes; the new option "Animate the flow direction" in the tab "Plant diagram" switches them off

### 0.2.1 (2026-11-28)

- (septa-cr) Plant diagram: the radiator card now shows the flow target and the room target, the labels of the heating circuit flow (T0) and the heat pump return (TC0) are clearer, and the system pressure is shown in the heading of the indoor unit
- (septa-cr) The settings tab "Plant diagram" now says that a change of the appearance can take up to one polling interval to show
- (septa-cr) Clearer names: the evaporator temperature TL2 is named neutrally, and the pump flows carry their codes PC0 and PC1

### 0.2.0 (2026-11-28)

- (septa-cr) New experimental plant diagram: in the new tab "Plant diagram" of the settings you can switch on the data point `calculated.schema` (off by default). A page for the web adapter draws the plant diagram with the operating state (heating, hot water, defrosting) and the current values; the appearance can be light, dark or automatic, and a button opens the page. It is drawn for a heat pump WLW186i/176i with indoor unit TP70
- (septa-cr) The donate button now sits at the top right of the connection tab

### 0.1.0 (2026-11-27)

- (septa-cr) New calculated data points `calculated.cop.*`: the coefficient of performance (COP) for heating, hot water and in total, for today, yesterday, this month and last month, and in total since the start of the counters
- (septa-cr) Code comments are now English; the README no longer claims that `HeatUpActive` stayed off during hot water charging; the downloads and stable badges were removed

### 0.0.13 (2026-11-26)

- (septa-cr) The data point "Burner in operation" is now called "Heat source in operation", which fits a heat pump better
- (septa-cr) The data points for the pumps PC0 and PC1 now say which pump it is: primary circuit pump and heating circuit pump (meaning taken from the glossary of a community knowledge base)
- (septa-cr) The status of the refrigerant circuit now also has texts for the values off, dhw (hot water), pool and pool_heat, which Buderus devices report; the README now explains how to recognise the operating state

### 0.0.12 (2026-11-25)

- (septa-cr) Units are now written the usual way: "min" instead of "mins" and "dB" instead of "db"; the parts of the installation date (day, month, year) no longer show a unit
- (septa-cr) The fields of the update, system information and device lists (e.g. gateway ID, timestamp, module serial number) and their folders now have readable names in all languages
- (septa-cr) Status values with fixed values (e.g. refrigerant circuit status, heating circuit status) now show a readable text next to the value in the object list (English, taken from the manufacturer's API description)
- (septa-cr) New diagnosis report for forum posts: in the new tab "Diagnosis" of the settings you can switch on the data point `info.diagnosis` (off by default). It contains the adapter version, device type, paths without a name and fixed values without a text, but no measured values and no personal data
- (septa-cr) Status texts now also match values that the gateway writes differently (upper/lower case, underscores) and use the value list reported by the gateway, so more values show a readable text
- (septa-cr) Data points with a list of states (e.g. EEBUS status, holiday mode) no longer stay empty: the value is kept and the object list shows the text next to it

### 0.0.11 (2026-11-24)

- (septa-cr) The sensor designation T0 (confirmed with the manufacturer's app) is now part of the name of the system flow temperature
- (septa-cr) The system pressure is now called "Systemdruck" in German, as in the manufacturer's app
- (septa-cr) The second return temperature (TC0, from the signal list) is now named "Heat pump return temperature" so that the two data points can be told apart
- (septa-cr) The names of the data points for dehumidification and the groundwater pump and of their folders are now translated in all languages

### 0.0.10 (2026-11-24)

- (septa-cr) Fixed: a data point with custom settings (e.g. logging) is no longer deleted when an old data point has to be replaced; a warning is written to the log instead
- (septa-cr) The error text for a full token memory (HTTP 507) was corrected: according to the manufacturer a token can only be revoked with the token itself
- (septa-cr) The warning about a timer when the adapter is stopped no longer appears
- (septa-cr) Update of `@iobroker/testing` to 6.3.2, badges added to the README

### 0.0.9 (2026-11-14)

- (septa-cr) Fixed: no data point is created below another data point any more (error messages); an old data point of this kind is removed automatically
- (septa-cr) The energy counters (kWh) now use the role `value.energy` instead of the outdated `value.power.consumption`, the system pressure (bar) uses the role `value`
- (septa-cr) Log messages and error texts are now in English
- (septa-cr) The polling interval is now also limited to 10 to 3600 seconds in the code
- (septa-cr) The sensor designations TC0, TC1, TW1 and TR4 are now part of the names of the matching temperature data points

### 0.0.8 (2026-11-03)

- (septa-cr) New: the API token can be displayed in the settings (checkbox "Show API token" with a copy button), so that a backup of it can be kept outside ioBroker
- (septa-cr) The sensor designations PH1, PL1, TR1, TR3, TR5, TR6, TC3 and TA4 are now part of the names of the matching temperature data points

### 0.0.7 (2026-11-02)

- (septa-cr) The adapter was renamed from buderus-mx400 to bosch-buderus-wp, as it supports several brands (instance and data point IDs change, please create a new instance)
- (septa-cr) Title, description and keywords now also name the Bosch K 40 RF (and IVT, Vulcano, Worcester)
- (septa-cr) README: new photo of the modules, note on AI involvement

### 0.0.6 (2026-10-23)

- (septa-cr) Data point names are now available in all recommended languages (Russian, Portuguese, Dutch, French, Italian, Spanish, Polish, Ukrainian, Chinese) in addition to German and English
- (septa-cr) The file with the names is more compact: numbered names (heating circuit 1 to 4 etc.) are generated from templates
- (septa-cr) The field `_pass` is now declared as protected and encrypted in `io-package.json`

### 0.0.5 (2026-10-23)

- (septa-cr) New: the API token can be requested directly in the adapter settings (Login and Pass of the MX400, button "Request API token"), curl is no longer needed
- (septa-cr) New: the list of resources found on the MX400 is stored and reused at the next start, it is refreshed once a day or via a button in the settings
- (septa-cr) Values are only written when they change (`setStateChanged`)
- (septa-cr) Documentation: required Admin version corrected (7.6.20)

### 0.0.4 (2026-10-22)

- (septa-cr) Adjusted to the requirements of the ioBroker repository: minimum Node.js 22, tests with Node.js 22, 24 and 26, automated releases via trusted publishing, updated contact address and installation notes

Older changelog entries can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 septa-cr <septamobile@gmail.com>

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
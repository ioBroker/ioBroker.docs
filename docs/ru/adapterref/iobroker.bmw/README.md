---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.bmw/README.md
title: ioBroker.bmw
hash: FBpRsKYQi/08nGBvNwhhq1zkCN+8cHyqf708jUcy8BE=
---
![Версия NPM](https://img.shields.io/npm/v/iobroker.bmw.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.bmw.svg)
![node-lts](https://img.shields.io/node/v-lts/iobroker.bmw?style=flat-square)
![Статус зависимостей Libraries.io для последнего релиза](https://img.shields.io/librariesio/release/npm/iobroker.bmw?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/TA2k/iobroker.bmw?style=flat-square)
![Размер репозитория GitHub](https://img.shields.io/github/repo-size/TA2k/iobroker.bmw?logo=github&style=flat-square)
![Активность коммитов на GitHub](https://img.shields.io/github/commit-activity/m/TA2k/iobroker.bmw?logo=github&style=flat-square)
![Последний коммит на GitHub](https://img.shields.io/github/last-commit/TA2k/iobroker.bmw?logo=github&style=flat-square)
![Issues на GitHub](https://img.shields.io/github/issues/TA2k/iobroker.bmw?logo=github&style=flat-square)
![Статус рабочего процесса GitHub](https://img.shields.io/github/actions/workflow/status/TA2k/iobroker.bmw/test-and-release.yml?branch=master&logo=github&style=flat-square)
![Известные уязвимости SNYK](https://snyk.io/test/github/TA2k/ioBroker.bmw/badge.svg)
![Бета](https://img.shields.io/npm/v/iobroker.bmw.svg?color=red&label=beta)
![Стабильный](https://iobroker.live/badges/bmw-stable.svg)
![Установлен](https://iobroker.live/badges/bmw-installed.svg)
![NPM](https://nodei.co/npm/iobroker.bmw.png?downloads=true)

<img src="admin/bmw.png" alt="Logo" width="200">

# IoBroker.bmw
## Версии
## Адаптер BMW для ioBroker
Этот адаптер интегрирует автомобили BMW в ioBroker с помощью нового BMW CarData API с аутентификацией OAuth2 и потоковой передачей данных MQTT в реальном времени. Он обеспечивает комплексный мониторинг данных автомобиля для всех моделей BMW, привязанных к вашей учетной записи BMW.

## Sentry
Этот адаптер использует библиотеки Sentry для автоматической отправки разработчикам отчетов об исключениях и ошибках в коде. Подробнее о том, как узнать больше и отключить отправку отчетов об ошибках, обратитесь к [Документация Sentry-плагина](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!

## Обновление данных во время зарядки
Во время зарядки может случиться, что уровень заряда батареи не обновляется через поток, потому что автомобиль находится в спящем режиме/режиме ожидания. При включении автомобиля данные будут обновлены. Вы можете инициировать обновление через API `bmw.0.vin.remote.fetchViaAPI`

## Описание точки данных
Подробное описание состояния вы можете найти здесь [telematic.json](https://github.com/TA2k/ioBroker.bmw/blob/master/telematic.json)

## Инструкции по установке
### 1. Настройка портала BMW ConnectedDrive
1. Откройте портал BMW ConnectedDrive: **https://www.bmw.de/de-de/mybmw/vehicle-overview** или https://www.mini.de/de-de/mymini/vehicle-overview
2. Перейдите в раздел **BMW CarData** (вы увидите различные категории сервисов)

![Обзор портала BMW](../../../en/adapterref/iobroker.bmw/img/bmw-portal-overview.png)

3. Нажмите кнопку **"CarData Client erstellen"** (Create CarData Client)
4. Скопируйте client_id
5. Подождите 30 секунд
6. Нажмите на CarData API
7. Подождите 30 секунд
8. Нажмите CarData Streaming

![Настройка клиента CarData](../../../en/adapterref/iobroker.bmw/img/cardata-client-setup.png)

## **КРИТИЧНО**: Нажмите на одну службу и подождите 30 секунд, если видите сообщение об ошибке, затем нажмите снова. Не нажимайте на "Gerät Authentifizieren/Devict authentication". Введите client_id в настройках iobroker. Если это не работает, попробуйте написать все буквы строчными.
### 2. Настройка потоковой передачи CarData
**НЕОБХОДИМО НАСТРОИТЬ ПОТОКОВУЮ ПЕРЕДАЧУ CARDATA И ВЫБРАТЬ ВСЕ 244 ТОЧКИ ДАННЫХ**

После создания вашего Client ID настройте потоковую передачу:

1. В разделе CarData найдите **"CARDATA STREAMING"**
2. Вы должны увидеть статус конфигурации **"ready"**
3. Обратите внимание на метку времени "Letztes Konfigurationsupdate" (Last Configuration Update)

![Настройка потоковой передачи CarData](../../../en/adapterref/iobroker.bmw/img/cardata-streaming-setup.png)

4. Нажмите кнопку **"Datenauswahl ändern"** (Изменить выбор данных)
5. **Выберите ВСЕ категории** (Vehicle Status, Charging, Trip Data и т. д.)
6. **Вручную проверьте ВСЕ 244 отдельных точки данных**
7. Или введите это в консоли разработчика Google: нажмите F12 `document.querySelectorAll('label.chakra-checkbox:not([data-checked])').forEach(l => l.click());`
8. Сохраните конфигурацию. Если нужно сбросить настройки, нажмите **"Stream löschen"** и настройте всё заново.

**Если не выбрать все точки данных, потоковая передача MQTT не будет предоставлять полные данные!**

### 3. Настройка адаптера
1. Введите ваш **Client ID** в настройках адаптера
2. Выберите **марку** вашего автомобиля (BMW, Mini, Toyota Supra)
3. Установите **интервал обновления** (минимум 10 минут из-за квоты API)
4. При необходимости настройте **список игнорируемых VIN**

### 3a. Необязательно: телеметрия в реальном времени для A Better Routeplanner (ABRP)
Адаптер может передавать телеметрию высоковольтной батареи BMW в ABRP без OBD-адаптера. Эта функция по умолчанию отключена и не создает дополнительных вызовов API BMW. Она использует только актуальные данные, которые адаптер уже получает через потоковую передачу BMW MQTT или настроенное обновление телематики. Основным источником SoC является `vehicle.drivetrain.batteryManagement.header`; `vehicle.powertrain.electric.battery.stateOfCharge.displayed` используется как резервный источник для совместимости.

Вам понадобятся два набора учётных данных ABRP:

1. Создайте бесплатный **ключ API Telemetry** на странице https://abetterrouteplanner.com/home/app/api-keys/telemetry.
В ABRP сохраните и выберите свой автомобиль, откройте его настройки данных в реальном времени, подключите провайдера **Generic** и скопируйте токен, предназначенный для конкретного автомобиля.
3. Включите ABRP в настройках адаптера BMW и введите Telemetry API key.
4. Добавьте по одной строке на каждый автомобиль с его VIN BMW и соответствующим токеном ABRP Generic.
5. Сохраните и перезапустите экземпляр, затем дождитесь нового обновления состояния SoC для BMW.

Передаются только следующие значения:

- `soc`: текущий процент заряда высоковольтной батареи
- `utc`: исходная временная метка измерения BMW
- `is_charging`: `1`, пока идёт зарядка, иначе `0`
- `is_dcfc`: `1` для зарядки постоянным током (DC) и `0` для переменного тока (AC), отправляется только во время зарядки
- `est_battery_range`: оставшийся запас хода на электротяге в километрах

Адаптер не передает в ABRP VIN, местоположение, скорость, маршрут или историю поездок. Ключи API и токены Generic хранятся как защищенные зашифрованные настройки и никогда не записываются в состояния адаптера или журналы.

Конфигурация ABRP требует ioBroker Admin 8.2.0 или новее, чтобы токены транспортных средств внутри таблицы конфигурации корректно шифровались и расшифровывались. Установки, затронутые более старой конфигурацией двойного шифрования, восстанавливаются во время работы. После обновления повторно введите и сохраните каждый Generic token один раз, чтобы перенести сохраненную настройку.

Ключ API ABRP Telemetry передается в заголовке `Authorization: APIKEY ...` API v1. Только специфичный для автомобиля Generic-токен и JSON телеметрии отправляются как параметры запроса, закодированные для URL; ключ API не помещается в URL запроса.

ABRP разрешает не более двух телеметрических запросов в секунду на один API-ключ. Адаптер применяет один общий ограничитель ко всем настроенным автомобилям, повторным попыткам и ручной отправке. Если BMW MQTT присылает пакет данных сразу, более старые неотправленные значения заменяются самым новым SoC для этого VIN, а не ставятся в очередь на неопределенное время.

Статус доступен в `bmw.0.VIN.abrp.*`. Эти объекты создаются на основе локальной конфигурации ABRP до обнаружения автомобилей BMW, поэтому они доступны и тогда, когда квота BMW REST исчерпана. `lastAttempt` фиксирует отправляемый запрос, `lastSuccess` и `lastSoc` обновляются только после того, как ABRP принял его, а `lastError` содержит HTTP-статус и очищенное сообщение об ошибке от ABRP, если оно доступно. Адаптер также записывает в лог первое принятое обновление на уровне info, а отклонённые обновления - на уровне warning. Кнопка `sendNow` повторно отправляет только кэшированное, ещё актуальное значение SoC и никогда не инициирует запрос к API BMW. Режим «Live» по-прежнему зависит от того, когда BMW CarData публикует новое значение SoC; у автомобиля в спящем режиме обновление может появиться не сразу.

После каждого запуска адаптера последнее действительное сохранённое значение SoC однократно отправляется как текущее начальное значение. Это позволяет проверить подключение к ABRP, пока автомобиль припаркован или находится в спящем режиме. Это одноразовое стартовое значение использует в качестве `utc` время отправки; все последующие обновления в реальном времени используют исходную временную метку измерения BMW и должны проходить обычную проверку актуальности. Для стартового значения дополнительный запрос к API BMW не выполняется.

### 4. Процесс аутентификации
1. Запустите адаптер
2. Проверьте логи на наличие URL-адреса авторизации OAuth2
3. Перейдите по URL-адресу и войдите в свою учетную запись BMW
4. Авторизуйте приложение
5. Адаптер автоматически продолжит работу после авторизации

## Структура данных
Данные об автомобиле организованы в `bmw.0.VIN.*`, где `VIN` обозначает ваш идентификационный номер транспортного средства (VIN):

### Структура основных папок
- ** `bmw.0.VIN.api.*` ** - Данные API (периодические обновления)
- Данные получаются через REST API BMW CarData с помощью .remote.
- Расходует квоту API (50 вызовов за 24 часа)

- ** `bmw.0.VIN.stream.*` ** - Потоковые данные (MQTT в реальном времени)
- Данные, полученные через потоковую передачу MQTT в реальном времени или remote.fetchViaAPI
- Мгновенные обновления при изменении данных автомобиля
- Включает все 244 настроенных точки данных

### Доступные конечные точки API (настраиваемые)
Вы можете включать и отключать эти эндпоинты в настройках адаптера (BMW CarData API v1):

- `bmw.0.VIN.api.basicData.*` - Информация об автомобиле, модель, марка, серия ✅ **(По умолчанию: включено)**
- `bmw.0.VIN.api.chargingHistory.*` - Сессии зарядки и история ✅ **(По умолчанию: включено)**
- `bmw.0.VIN.api.image.*` - Изображение автомобиля для отображения
- `bmw.0.VIN.api.locationBasedChargingSettings.*` - Настройки и предпочтения зарядки для конкретного местоположения
- `bmw.0.VIN.api.smartMaintenanceTyreDiagnosis.*` - Состояние шин и диагностика системы интеллектуального технического обслуживания

### Метаданные
- `bmw.0.VIN.lastStreamViaAPIUpdate` - Временная метка последнего обновления данных (API)
- `bmw.0.VIN.lastStreamUpdate` - метка времени последнего обновления потока MQTT

## Обновления в реальном времени
Адаптер получает обновления в реальном времени через потоковую передачу MQTT, когда:

- Автомобиль не находится в спящем режиме или режиме ожидания
- Изменения состояния автомобиля (двери, окна, освещение)
- Обновления статуса зарядки
- Изменение местоположения во время движения
- Активация управления климатом
- Сервисные уведомления

## Удалённые команды
**Доступные пульты дистанционного управления:**

API BMW CarData доступен только для чтения, поэтому этот адаптер не предоставляет функций отправки команд автомобилю напрямую. Чтобы запускать команды, например управление климатом, из ioBroker, см. [Обходной путь для iOS Shortcuts](#ios-shortcuts-workaround) ниже. Для возможностей дистанционного управления используйте:

**Официальные решения BMW:**

- **MyBMW Mobile App** - Полный функционал дистанционного управления
- **BMW ConnectedDrive Portal** - Веб-портал для управления автомобилем
- **BMW Alexa Skill** - голосовое управление через интеграцию с Amazon Alexa для команд вроде:
- "Alexa, попроси BMW заблокировать мою машину"
- "Alexa, попроси BMW запустить климат-контроль"
- "Alexa, попроси BMW мигнуть моими фарами"

**Пульты дистанционного управления, доступные в этом адаптере:**

- `fetchViaAPI` - Получение последних телематических данных через API контейнера
- `basicData` - Обновляет базовую информацию об автомобиле (модель, марка, серия)
- `chargingHistory` - Получает сеансы зарядки за последние 30 дней
- `image` - Получение текущего изображения автомобиля
- `locationBasedChargingSettings` - Получение настроек зарядки на основе местоположения
- `smartMaintenanceTyreDiagnosis` - Получение данных диагностики шин

_Примечание: Это только команды для получения данных - никакие команды управления автомобилем не поддерживаются API BMW CarData._

### Обходное решение для iOS Shortcuts
С помощью iPhone и приложения My BMW можно запускать команды для автомобиля, например управление климатом, из ioBroker. ioBroker отправляет на ваш iPhone письмо или сообщение в Telegram, автоматизация в приложении Apple **Shortcuts** распознает его, и действие BMW в Shortcuts запускает управление климатом. Команду для автомобиля отправляет приложение My BMW; это не добавляет поддержку команд в CarData API.

#### Подготовка iPhone
1. Откройте **приложение My BMW**, перейдите в свой профиль и настройте или разрешите **"Siri und iOS-Steuerung"** (Siri и управление iOS).
2. Откройте **Команды** ("Kurzbefehle") и создайте автоматизацию. В зависимости от версии iOS используйте **Автоматизация > +** или создайте команду с помощью **+**, выберите **Изменить** ("Bearbeiten") и добавьте триггер автоматизации в разделе **Когда** ("Wenn"). Если ваша версия предлагает команды, созданные ИИ, вы также можете описать автоматизацию, а затем проверить её триггер, фильтры и действие BMW в редакторе.
3. Добавьте действие My BMW **"Klimaanlage starten"** или **"Climatize (Control Center)"** и выберите свой автомобиль, если система это запросит. Используйте именно действие BMW, а не действие, которое только открывает приложение. Запустите его вручную один раз, чтобы предоставить все необходимые разрешения, и проверьте, что оно работает.
4. Включите автоматизацию и настройте её на запуск без подтверждения: выберите **Run Immediately** или отключите **"Vor dem Ausführen bestätigen"**, в зависимости от интерфейса. При необходимости разрешите запуск команды, когда iPhone заблокирован, в настройках конфиденциальности. Для работы без присмотра выбранное действие BMW также должно выполняться без дополнительной проверки Face ID или другого подтверждения.

#### Вариант 1: Email
1. Настройте принимающий почтовый ящик в **Apple Mail** на iPhone. Письмо должно действительно поступать в этот почтовый ящик на устройстве.
2. Выберите триггер **Email** ("Wenn ich eine E-Mail erhalte"). Задайте оба фильтра: **Sender** - адрес, который использует ioBroker, и **Subject contains** - `BMW Klima an`. Используйте отдельную тему, чтобы посторонние письма не запускали команду.
3. Используйте действие BMW для климата и настройки автоматического выполнения, описанные выше.
4. В ioBroker отправляйте письмо на этот почтовый ящик с помощью вашего адаптера e-mail каждый раз, когда срабатывает нужный вам триггер, например нажатие кнопки или расписание. Используйте настроенного отправителя и тему `BMW Klima an`.

Пример ниже показывает фильтры по отправителю/теме, включенную автоматизацию, отключенное подтверждение и действие климатизации BMW:

![Автоматизация электронной почты iOS с темой "BMW Klima an" и действием BMW climate](../../../en/adapterref/iobroker.bmw/img/siri.png)

#### Вариант 2: Telegram
1. Настройте адаптер ioBroker Telegram так, чтобы он отправлял сообщение в аккаунт Telegram на вашем iPhone. Убедитесь, что уведомления для получающего чата включены и доходят до устройства.
2. В приложении Shortcuts выберите триггер **Notification** ("Mitteilung") и выберите **Telegram**: **"Wenn ich eine Mitteilung von Telegram erhalte"**. Этот вариант требует версию iOS, в которой доступен триггер уведомлений. Если он недоступен на вашем устройстве, используйте вариант с электронной почтой.
3. Отфильтруйте текст уведомления так, чтобы он точно совпадал с текстом команды, например `BMW Klima an`. При необходимости добавьте перед действием BMW условие **Если** ("Wenn") для сравнения текста. Запускайте действие только тогда, когда текст совпадает.
4. Добавьте **"Klimaanlage starten"** или **"Climatize (Control Center)"** из My BMW и включите автоматическое выполнение, как описано выше.
5. Настройте ioBroker так, чтобы он отправлял ровно `BMW Klima an` при срабатывании выбранного триггера. Входящее уведомление Telegram затем запускает действие BMW.

SMS - это ещё один вариант, если ваша установка ioBroker может отправлять SMS: используйте триггер **Message** с ожидаемым отправителем и текстом команды, затем выполните то же действие BMW.

Проверьте весь процесс при заблокированном iPhone. iPhone должен быть онлайн и иметь возможность получить письмо или уведомление; задержки доставки также задерживают команду для автомобиля. Другие команды можно настроить таким же образом, если My BMW предоставляет подходящее действие shortcut для вашего автомобиля.

Apple описывает настройку автоматизаций и разрешения в [Руководство пользователя по ярлыкам](https://support.apple.com/guide/shortcuts/add-automations-apdfbdbd7123/ios). Названия пунктов меню и доступные триггеры могут отличаться в версиях iOS и My BMW.

## Устранение неполадок
### Проблемы с аутентификацией (400 Bad Request)
Если вы столкнулись с ошибками аутентификации:

1. Убедитесь, что CarData API активирован для вашего Client ID
2. Убедитесь, что CarData Streaming включён
3. Убедитесь, что выбраны все 244 точки данных
4. Рассмотрите возможность перегенерации вашего Client ID

### Нет данных MQTT
Если вы не получаете обновления в реальном времени:

1. Убедитесь, что подписка на CarData Streaming оформлена и активна
2. Убедитесь, что выбраны все дескрипторы данных (244 точки)
3. Проверьте, что ваш автомобиль поддерживает потоковую передачу CarData
4. Перезапустите адаптер после изменения конфигурации дескриптора

### Превышена квота API
Адаптер автоматически управляет лимитом в 50 вызовов API за 24 часа:

- **Отключите ненужные конечные точки API** в настройках адаптера, чтобы снизить использование квоты
- Увеличьте интервал обновления, если часто достигаете лимитов квоты
- Потоковая передача через MQTT не учитывается в квоте API и обеспечивает данные в реальном времени
- Каждая включённая конечная точка API использует один запрос квоты за интервал обновления

### Отсутствующие данные в папке API
Если вы не видите ожидаемых данных в `VIN.api.*`:

1. Проверьте, включена ли соответствующая конечная точка в настройках адаптера
2. Проверьте, не превышена ли квота API (проверьте логи адаптера)
3. Некоторые конечные точки могут быть недоступны для всех типов автомобилей
4. Проверьте логи адаптера на наличие ошибок конкретных эндпоинтов (404, 403 и т. д.)

### Понимание источников данных
- ** `VIN.api.*` ** - Обновляется периодически в зависимости от интервала и включенных конечных точек
- ** `VIN.stream.*` ** - Обновляется в реальном времени через MQTT при изменении данных автомобиля
- ** `VIN.lastUpdate` ** - Временная метка последнего обновления данных (API или MQTT)
- ** `VIN.lastStreamUpdate` ** - Временная метка последнего обновления потока MQTT

## Источник
Этот адаптер доступен по адресу: [https://github.com/TA2k/ioBroker.bmw](https://github.com/TA2k/ioBroker.bmw)

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**

- (HombachC) add unit tests for token refresh, reverse-geocode debounce, telematic container fallback and charging history paging
- (HombachC) retry vehicle discovery and always schedule periodic telematic updates when the vehicle lookup fails at startup (e.g. DNS not ready after a host reboot); network errors without a server response no longer count against the daily API quota
- (HombachC) updated @iobroker/testing to 6.3.4
- (HombachC) updated dependencies
- (HombachC) add @iobroker/types as a direct devDependency

### 5.0.6 (2026-11-18)

- (HombachC) report MQTT as connected only after a successful subscription acknowledgement
- (TA2k) add optional ABRP live telemetry using per-vehicle Generic tokens
- (TA2k) send charging state, DC charging state, and estimated electric range alongside SoC
- (TA2k) enforce the ABRP limit of two requests per second and API key across all vehicles and retries
- (TA2k) encrypt and protect ABRP credentials and expose sanitized delivery status states
- (TA2k) create ABRP diagnostics independently of BMW REST quota and log ABRP response errors without credentials
- (TA2k) stop further BMW CarData REST calls temporarily after the server reports quota error `CU-429` and preserve that cooldown across adapter restarts
- (TA2k) prevent BMW OAuth refresh tokens from appearing in debug logs
- (HombachC) updated iobroker/testing
- (HombachC) updated dependencies

### 5.0.5 (2026-10-26)

- (TA2k) container now includes non-streaming data keys again (e.g. charging level), so the adapter shows more values
- (TA2k) existing installations update to the new container automatically

### 5.0.4 (2026-10-19)

- (TA2k) fixed unnecessary container cleanup that used up the daily API request limit
- (TA2k) fixed telematic data fetching (CU-400): the container now uses only the data keys BMW accepts
- (TA2k) existing installations update to the new container automatically
- (HombachC) fixed repochecker error
- (HombachC) fixed translations
- (HombachC) updated dependencies

### 5.0.2 (2026-08-11)

- (TA2k) added a staged telematic container fallback on CU-403: full catalogue (294) -> without endpoint-bound keys (290) -> all streaming-capable keys plus extras (252) -> curated reduced set (75), keeping as much coverage as BMW accepts instead of failing
- (TA2k) expanded the reduced/fallback container to a curated 75-key set covering EV charging/HV battery, range/mileage/fuel, location, doors, windows, tyres, service and status for both EV and combustion vehicles
- (TA2k) log the active container's state, version and name for diagnostics
- (TA2k) auto-upgrade an outdated reduced container via a version marker in the container purpose, while never deleting a working full container

### 5.0.1 (2026-08-10)

- (TA2k) fixed CU-103 "token-scope is not CarData" by requesting the cardata:api:read scope explicitly in the device code flow
- (TA2k) fixed MQTT streaming: use the token gcid as username and topic prefix (matching BMW's broker ACL), fixing the "Unspecified error" subscribe failure
- (TA2k) fixed container cleanup deleting with an undefined containerId (CU-121)
- (TA2k) removed the CarData Streaming Username setting - the gcid is now taken automatically from the token
- (TA2k) added an option to create a reduced telematic container (workaround for CU-403 on container creation)
- (HombachC) updated adapter-core
- (HombachC) fixed adapterchecker errors: downgraded @types/node to ^22, added Sentry notice to README, added @iobroker/adapter-dev
- (HombachC) replaced native setInterval/setTimeout with adapter-managed equivalents in main.js
- (HombachC) moved all jsonConfig.json inline translations to i18n files
- (HombachC) updated dependencies

### Old Changes see CHANGELOG OLD

## License

MIT License

Copyright (c) 2021-2026 TA2k <tombox2020@gmail.com>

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
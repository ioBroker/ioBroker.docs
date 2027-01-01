---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.nuki-extended/README.md
title: ioBroker.nuki-extended
hash: +SB+plHLL/2k7sIHlg2S7PnIZILPM4GmSaIgQamRqG4=
---
![Логотип](../../../en/adapterref/iobroker.nuki-extended/admin/nuki-extended.png)

![Количество установок](https://iobroker.live/badges/nuki-extended-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.nuki-extended.svg)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.nuki-extended/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/nuki-extended/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.nuki-extended.svg)

# ioBroker.nuki-extended

Этот адаптер ioBroker (ранее ioBroker.Nuki2) позволяет управлять и отслеживать состояние [Nuki Smart Lock](https://nuki.io/de/smart-lock/) и/или [Nuki Opener](https://nuki.io/de/opener/) с помощью [Nuki Bridge API (v1.9.0, 06.05.2019)](https://developer.nuki.io/page/nuki-bridge-http-api-170/4/#heading--introduction) и [Nuki Web API (v1.2.0, 31.05.2019)](https://developer.nuki.io/page/nuki-web-api-111/3/).

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

**Оглавление**

1. [Функции](#features)
2. [Установка](#installation)
   1. [Nuki Bridge API](#nuki-bridge-api)
   2. [Nuki Web API](#nuki-web-api)
3. [Каналы и штаты](#channels--states)
4. [Интеграция системы «Умный дом» / Alexa с использованием ioBroker.javascript](#smart-home--alexa-integration-using-iobrokerjavascript)
   1. [Запирать дверь в 22:00 вечера](#lock-door-at-10pm-in-the-evening)
   2. [Позволить Alexa сообщать вам об изменениях замка](#let-alexa-inform-you-about-lock-changes)
   3. [Позволить Telegram сообщать вам об изменениях замка](#let-telegram-inform-you-about-lock-changes)
   4. [Позволить Alexa и Telegram сообщать вам о звонке через Opener](#let-telegram-and-alexa-inform-you-about-somebody-ringing-via-opener)
5. [Список изменений](#changelog)
6. [Лицензия](#license)

## Функции

- Поддержка Nuki Smartlock и Nuki Opener
- Поддержка как Nuki Bridge API, так и Nuki Web API
- ~~Поддержка хешированного токена на аппаратных мостах (см. <https://developer.nuki.io/page/nuki-bridge-http-api-190/4#heading--token>)~~
- Переход на Nuki Web API в случае сбоя выполнения действий через Nuki Bridge API, например из-за ошибки моста 503 (см. <https://developer.nuki.io/t/random-http-503-unavailable/909/85?u=zefau>)
- Повторная попытка в случае сбоя выполнения действий через Nuki Bridge API (когда Nuki Web API не используется)
- Возможность регулярной синхронизации вместо использования обратного вызова Bridge API (который может задерживаться из-за аппаратного моста)
- Обновление всех состояний Nuki Web API при получении обратного вызова через Nuki Bridge API
- Получение авторизованных пользователей для Nuki Smartlock и Nuki Opener (см. ниже [Каналы и состояния](#general-information))
- Получение конфигурации для Nuki Smartlock и Nuki Opener (см. ниже [Каналы и состояния](#general-config))
- Получение настроек уведомлений Nuki (см. ниже [Каналы и состояния](#users))
- Веб-интерфейс, который показывает последние события с ваших Nuki Smartlock и Nuki Opener:
  ![Веб-интерфейс Nuki Extended](../../../en/adapterref/iobroker.nuki-extended/img/screenshot_adapter-interface.png)

## Установка

### Nuki Bridge API

Запустите экземпляр, откройте его конфигурацию и нажмите `Search for bridges`. Нажмите кнопку на мосте в течение 30 секунд, затем проверьте и сохраните конфигурацию.

Либо получите токен вашего аппаратного моста вручную (не работает для программных мостов):

1. Выполните вызов `http://<bridge_ip>:<bridge_port>/auth` из любого браузера в вашей сети. Мост включит светодиод.
2. Нажмите кнопку на мосте в течение 30 секунд.
3. Результат вызова в браузере должен выглядеть примерно так:
   ```
   {
      "token":"token123",
      "success":true
   }
   ```
4. Используйте сгенерированный токен в адаптере nuki-extended.

### Nuki Web API

Чтобы использовать Nuki Web API, выполните следующие действия:

1. Получите токен на <https://web.nuki.io/de/#/admin/web-api>
2. Используйте этот токен в адаптере nuki-extended
3. Убедитесь, что ваши устройства Nuki опубликованы в Nuki Web API (используйте приложение для смартфона через Настройки `Activate Nuki Web`)

## Диспетчер устройств

Все устройства отображаются вместе с их состоянием, датчиком двери и батареей на вкладке `Devices` настроек экземпляра и в пункте меню `Config manager` в admin.
Их также можно заблокировать, разблокировать и открыть там. Каждое действие, которое открывает дверь или может открыть её при следующем звонке,必须 подтверждаться.

## Веб-компонент

Карточка `Nuki lock` (`<iob-nuki-lock>`) отображает и управляет Smart Lock или Opener в любом хосте [веб-компонентов ioBroker](https://github.com/ioBroker/web-components), например, в vis-2 (палитра `Nuki Smartlock & Opener`).
Выберите экземпляр и устройство в настройках карточки, больше ничего не требуется.

- Кольцо вокруг замка замкнуто, пока дверь заперта. Оно вращается, пока замок движется, и отображается `?` или `!`, если неясно, заперта ли дверь.
- Каждое действие, которое открывает дверь или может открыть её при следующем звонке, должно подтверждаться.
- Маленькая карточка показывает только состояние. Нажатие на неё открывает большую карточку.
- При включённой опции `Only show, do not control` карточка не имеет кнопок. Это не защита доступа: для этого используйте права пользователей ioBroker на состояния `_ACTION`.

## Каналы и штаты

Если вы успешно настроили ioBroker.nuki-extended, создаются следующие каналы и состояния:

### Мосты (с Nuki Bridge API)

Мост создается как устройство с шаблоном имени `bridge__<name of bridge>`. В каждом мосте создаются следующие каналы и состояния:

| Канал                  | Состояние                | Описание                                                                                                              |
| :--------------------- | :----------------------- | :-------------------------------------------------------------------------------------------------------------------- |
| -                      | \_подключено             | Флаг, указывающий, подключен ли мост к серверу Nuki                                                                   |
| -                      | unreachable              | Флаг, указывающий, отключен ли мост или не подключен к серверу Nuki (инверсия \_connected, проверяется каждую минуту) |
| -                      | имя                      | Имя моста / сервера                                                                                                   |
| -                      | bridgeId                 | ID моста / сервера                                                                                                    |
| -                      | bridgeIp                 | IP-адрес моста                                                                                                        |
| -                      | bridgePort               | Порт моста                                                                                                            |
| -                      | bridgeType               | Тип моста                                                                                                             |
| -                      | hardwareId               | ID аппаратного моста (только для аппаратного моста)                                                                   |
| -                      | refreshed                | Отметка времени последнего обновления                                                                                 |
| -                      | время безотказной работы | Время работы моста в секундах                                                                                         |
| -                      | versFirmware             | Версия прошивки моста (только для аппаратного моста)                                                                  |
| -                      | versWifi                 | Версия прошивки модуля WiFi (только для аппаратного моста)                                                            |
| -                      | versApp                  | Версия приложения моста (только для программного моста)                                                               |
| callbacks              | -                        | Обратные вызовы моста                                                                                                 |
| callbacks              | список                   | Список обратных вызовов                                                                                               |
| callbacks._callbackId_ | \_delete                 | Удалить обратный вызов                                                                                                |
| callbacks._callbackId_ | url                      | URL обратного вызова                                                                                                  |

### Общая информация

| Канал                                                      | Состояние      | Описание                                                                                                                                                                            |
| :--------------------------------------------------------- | :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| -                                                          | связь          | Состояние подключения адаптера                                                                                                                                                      |
| -                                                          | bridgeApiSync  | Указывает, активирована ли синхронизация через Bridge API                                                                                                                           |
| -                                                          | bridgeApiLast  | Временная метка последней синхронизации Bridge API                                                                                                                                  |
| -                                                          | webApiSync     | Указывает, активирована ли синхронизация через Web API                                                                                                                              |
| -                                                          | webApiLast     | Временная метка последней синхронизации Web API                                                                                                                                     |
| уведомления                                                | -              | Уведомления                                                                                                                                                                         |
| notifications._notificationIndex_                          | -              | -                                                                                                                                                                                   |
| notifications._notificationIndex_.settings                 | -              | Настройки уведомлений                                                                                                                                                               |
| notifications._notificationIndex_.settings._settingsIndex_ | -              | -                                                                                                                                                                                   |
| notifications._notificationIndex_.settings._settingsIndex_ | authIds        | Набор ID авторизации для фильтрации push-уведомлений для определенных пользователей или клавиатур. Если записей нет, push-уведомления отправляются всем пользователям и клавиатурам |
| notifications._notificationIndex_.settings._settingsIndex_ | smartlockId    | ID Smart Lock; если не задан, для push-уведомлений включаются все Smart Lock аккаунта                                                                                               |
| notifications._notificationIndex_.settings._settingsIndex_ | triggerEvents  | Набор событий, при которых отправляются push-уведомления: lock, unlock, unlatch, lockngo, open, ring, doorsensor, warnings, smartlock                                               |
| notifications._notificationIndex_                          | язык           | Язык push-сообщений                                                                                                                                                                 |
| notifications._notificationIndex_                          | lastActiveDate | Дата последней активности                                                                                                                                                           |
| notifications._notificationIndex_                          | notificationId | Уникальный notificationId для уведомления                                                                                                                                           |
| notifications._notificationIndex_                          | os             | Операционная система<br>`{"0": 'Android', "1": 'iOS', "2": 'Webhook'}`                                                                                                              |
| notifications._notificationIndex_                          | pushId         | ID push-уведомления или URL POST-запроса для webhook                                                                                                                                |
| notifications._notificationIndex_                          | referenceId    | Reference ID - идентификатор для связи со внешней системой                                                                                                                          |
| notifications._notificationIndex_                          | secret         | 40-байтовая hex-строка для подписи контрольной суммы POST-данных, если уведомление является webhook (os=2)                                                                          |
| notifications._notificationIndex_                          | статус         | Текущее состояние активации<br>`{"0": 'INIT', "1": 'ACTIVE', "2": 'FAILED'}`                                                                                                        |

### Замки и Opener (с Nuki Bridge API)

Замок создается как устройство с шаблоном имени `door__<name of door>`. В каждом замке (при использовании Nuki Bridge API) создаются следующие каналы и состояния:

| Канал  | Состояние           | Описание                              |
| :----- | :------------------ | :------------------------------------ |
| -      | \_ACTION            | Запуск действия на замке              |
| -      | идентификатор       | ID Nuki                               |
| -      | имя                 | Имя Nuki                              |
| -      | тип                 | Тип устройства                        |
| -      | bridgeId            | ID моста Nuki                         |
| статус | -                   | Текущее состояние замка               |
| статус | batteryCritical\*\* | Уровень заряда батареи критический    |
| статус | lockState\*\*       | Текущее состояние замка Nuki          |
| статус | locked\*\*          | Показывает, заперта ли дверь          |
| статус | refreshed\*\*       | Отметка времени последнего обновления |

_\*\* Состояния, отмеченные знаком \*\*, обновляются при действии с Nuki, если задан callback_

### Смарт-замки и Opener (с Nuki Web API)

Замок создаётся как устройство с именем по шаблону `door__<name of door>`. Для каждого замка создаются следующие каналы / состояния (при использовании Nuki Web API):

| Канал | Состояние     | Описание (возможные значения) |
| :---- | :------------ | :---------------------------- |
| -     | \_ACTION      | Запуск действия на замке      |
| -     | идентификатор | ID Nuki                       |
| -     | имя           | Имя Nuki                      |
| -     | тип           | Тип устройства                |
| -     | logs          | Журналы / история Nuki        |
| -     | bridgeId      | ID моста Nuki                 |

#### Информация

| Канал      | Состояние       | Описание (возможные значения)                                                                                          |
| :--------- | :-------------- | :--------------------------------------------------------------------------------------------------------------------- |
| информация | -               | Дополнительная информация                                                                                              |
| информация | accountId       | ID аккаунта                                                                                                            |
| информация | authId          | ID авторизации                                                                                                         |
| информация | favorite        | Флаг избранного                                                                                                        |
| информация | firmwareVersion | Версия прошивки                                                                                                        |
| информация | hardwareVersion | Версия аппаратного обеспечения                                                                                         |
| информация | operationId     | ID операции - если задан, устройство заблокировано для другой операции                                                 |
| информация | serverState     | Состояние сервера<br>`{"0": 'OK', "1": 'UNREGISTERED', "2": 'AUTH UUID INVALID', "3": 'AUTH INVALID', "4": 'OFFLINE'}` |
| информация | adminPinState   | Состояние административного PIN-кода<br>`{"0": 'OK', "1": 'MISSING', "2": 'INVALID'}`                                  |
| информация | virtualDevice   | Флаг, указывающий на виртуальный смарт-замок                                                                           |
| информация | dateCreated     | Дата создания                                                                                                          |
| информация | dateUpdated     | Дата обновления                                                                                                        |

#### Состояние

| Канал     | Состояние       | Описание (возможные значения)                                                                                    |
| :-------- | :-------------- | :--------------------------------------------------------------------------------------------------------------- |
| состояние | -               | Текущее состояние замка                                                                                          |
| состояние | batteryCritical | Уровень заряда батареи критический                                                                               |
| состояние | closed          | Показывает, закрыта ли дверь (логическое значение от doorState), только при наличии датчика двери                |
| состояние | doorState       | Текущее состояние двери Nuki                                                                                     |
| состояние | lastAction      | Последнее выполненное действие                                                                                   |
| состояние | lockState       | Текущее состояние замка Nuki                                                                                     |
| состояние | заблокировано   | Показывает, заперта ли дверь                                                                                     |
| состояние | режим           | Режим смарт-замка<br>`{"0": 'UNINITIALIZED', "1": 'PAIRING', "2": 'NORMAL', "3": 'UNKNOWN', "4": 'MAINTENANCE'}` |
| состояние | ringToOpenTimer | Оставшееся время для открытия по звонку                                                                          |
| состояние | refreshed       | Отметка времени последнего обновления                                                                            |
| состояние | курок           | Триггер состояния<br>`{"0": 'SYSTEM', "1": 'MANUAL', "2": 'BUTTON', "3": 'AUTOMATIC', "4": 'WEB', "5": 'APP'}`   |

#### Последнее открытие

Последнее успешное открытие из журнала активности Nuki Web API. Обновляется при следующем опросе Web API, а не сразу.
Все состояния записываются до `date`, поэтому в скриптах используйте `date` в качестве триггера: оно также меняется, если тот же пользователь снова откроет дверь.

| Канал       | Состояние | Описание (возможные значения)                                                                                                                                                          |
| :---------- | :-------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| lastOpening | -         | Последнее открытие двери                                                                                                                                                               |
| lastOpening | имя       | Пользователь или устройство, открывшее дверь (пусто, если неизвестно, например, если дверь открыта вручную)                                                                            |
| lastOpening | действие  | Действие, которое открыло дверь                                                                                                                                                        |
| lastOpening | курок     | Триггер открытия<br>`{"0": 'SYSTEM', "1": 'MANUAL', "2": 'BUTTON', "3": 'AUTOMATIC', "4": 'WEB', "5": 'APP', "6": 'AUTO LOCK', "7": 'ACCESSORY', "254": 'NUKI MODE', "255": 'KEYPAD'}` |
| lastOpening | дата      | Время открытия                                                                                                                                                                         |

#### Общие настройки

| Канал        | Состояние          | Описание (возможные значения)                                                                                                        |
| :----------- | :----------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| конфигурация | -                  | Конфигурация                                                                                                                         |
| конфигурация | advertisingMode    | Режим рекламы Bluetooth (экономия батареи)<br>`{"0": 'AUTOMATIC', "1": 'NORMAL', "2": 'SLOW', "3": 'SLOWEST'}`                       |
| конфигурация | autoUnlatch        | True, если дверь должна открываться защёлкой при разблокировке (ручка)                                                               |
| конфигурация | buttonEnabled      | True, если кнопка на смарт-замке включена                                                                                            |
| конфигурация | возможности        | Возможности указывают, возможно ли открытие двери через приложение, RTO или оба способа                                              |
| конфигурация | daylightSavingMode | Режим перехода на летнее время                                                                                                       |
| конфигурация | fobAction1         | Действие брелока при однократном нажатии кнопки<br>`{"0": 'NONE', "1": 'UNLOCK', "2": 'LOCK', "3": 'LOCK_N_GO', "4": 'INTELLIGENT'}` |
| конфигурация | fobAction2         | Действие брелока при двойном нажатии кнопки<br>`{"0": 'NONE', "1": 'UNLOCK', "2": 'LOCK', "3": 'LOCK_N_GO', "4": 'INTELLIGENT'}`     |
| конфигурация | fobAction3         | Действие брелока при тройном нажатии кнопки<br>`{"0": 'NONE', "1": 'UNLOCK', "2": 'LOCK', "3": 'LOCK_N_GO', "4": 'INTELLIGENT'}`     |
| конфигурация | fobPaired          | True, если брелок сопряжён со смарт-замком                                                                                           |
| конфигурация | gpsLatitude        | Широта                                                                                                                               |
| конфигурация | gpsLongitude       | Долгота                                                                                                                              |
| конфигурация | homekitState       | Состояние HomeKit<br>`{"0": 'UNAVAILABLE', "1": 'DISABLED', "2": 'ENABLED', "3": 'ENABLED & PAIRED'}`                                |
| конфигурация | keypadPaired       | True, если клавиатура сопряжена со смарт-замком                                                                                      |
| конфигурация | ledBrightness      | Яркость светодиода: от 0 (выключен) до 5 (максимум)                                                                                  |
| конфигурация | ledEnabled         | True, если светодиод на смарт-замке включён                                                                                          |
| конфигурация | имя                | Имя смарт-замка для новых пользователей                                                                                              |
| конфигурация | operatingMode      | Режим работы Opener                                                                                                                  |
| конфигурация | pairingEnabled     | True, если сопряжение разрешено через кнопку смарт-замка                                                                             |
| конфигурация | singleLock         | True, если смарт-замок должен запираться только один раз (вместо двух)                                                               |
| конфигурация | timezoneId         | ID часового пояса                                                                                                                    |
| конфигурация | timezoneOffset     | Смещение часового пояса (в минутах)                                                                                                  |

#### Расширенные настройки

| Канал          | Состояние                               | Описание (возможные значения)                                                                                                                                                  |
| :------------- | :-------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| advancedConfig | -                                       | Расширенные настройки                                                                                                                                                          |
| advancedConfig | autoLockTimeout                         | Количество секунд до автоматического повторного запирания смарт-замка после разблокировки. Автоматическое запирание отключено, если значение 0.                                |
| advancedConfig | automaticBatteryTypeDetection           | Флаг, показывающий, включено ли автоматическое определение типа батареек                                                                                                       |
| advancedConfig | Тип батареи                             | Тип батареек в смарт-замке<br>`{"0": 'ALKALI', "1": 'ACCUMULATOR', "2": 'LITHIUM'}`                                                                                            |
| advancedConfig | detachedCylinder                        | Флаг, указывающий, что внутренняя сторона используемого цилиндра отделена от внешней                                                                                           |
| advancedConfig | doubleButtonPressAction                 | Желаемое действие при двойном нажатии кнопки<br>`{"0": "NO_ACTION", "1": "INTELLIGENT", "2": "UNLOCK", "3": "LOCK", "4": "UNLATCH", "5": "LOCK_N_GO", "6": "SHOW_STATUS"}`     |
| advancedConfig | lngTimeout                              | Тайм-аут в секундах для функции Lock 'n' Go                                                                                                                                    |
| advancedConfig | lockedPositionOffsetDegrees             | Смещение, изменяющее положение запирания                                                                                                                                       |
| advancedConfig | singleButtonPressAction                 | Желаемое действие при однократном нажатии кнопки<br>`{"0": "NO_ACTION", "1": "INTELLIGENT", "2": "UNLOCK", "3": "LOCK", "4": "UNLATCH", "5": "LOCK_N_GO", "6": "SHOW_STATUS"}` |
| advancedConfig | singleLockedPositionOffsetDegrees       | Смещение, изменяющее положение одиночного запирания                                                                                                                            |
| advancedConfig | totalDegrees                            | Абсолютное общее положение в градусах, достигнутое при калибровке                                                                                                              |
| advancedConfig | unlatchDuration                         | Продолжительность в секундах удержания защёлки в открытом положении                                                                                                            |
| advancedConfig | unlockedPositionOffsetDegrees           | Смещение, изменяющее положение разблокировки                                                                                                                                   |
| advancedConfig | unlockedToLockedTransitionOffsetDegrees | Смещение, изменяющее положение перехода из разблокированного в заблокированное состояние                                                                                       |

#### Расширенные настройки Opener

| Канал                | Состояние                     | Описание (возможные значения)                                                                                                    |
| :------------------- | :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| openerAdvancedConfig | -                             | Настройки Opener                                                                                                                 |
| openerAdvancedConfig | intercomId                    | ID в базе данных подключённого домофона                                                                                          |
| openerAdvancedConfig | busModeSwitch                 | Способ переключения между цифровым и аналоговым режимом<br>`{"0": 'DATA MODE', "1": 'ANALOGUE MODE'}`                            |
| openerAdvancedConfig | shortCircuitDuration          | Длительность короткого замыкания для переключения режима шины в мс                                                               |
| openerAdvancedConfig | electricStrikeDelay           | Задержка активации электрического замка в мс (после действия запирания 3 - срабатывание электрического замка)                    |
| openerAdvancedConfig | randomElectricStrikeDelay     | Случайная задержка electricStrikeDelay (диапазон 3000 - 7000 мс), имитирующая срабатывание электрического замка человеком внутри |
| openerAdvancedConfig | electricStrikeDuration        | Длительность срабатывания электрического замка в мс (действие запирания 3 - срабатывание электрического замка)                   |
| openerAdvancedConfig | disableRtoAfterRing           | Флаг отключения RTO после звонка                                                                                                 |
| openerAdvancedConfig | rtoTimeout                    | По истечении этого периода в минутах RTO автоматически деактивируется                                                            |
| openerAdvancedConfig | doorbellSuppression           | Режим подавления дверного звонка<br>`{"0": 'NEVER', "1": 'ALWAYS', "2": 'RTO', "3": 'CONTINUOUS', "4": 'CONTINUOUS + RTO'}`      |
| openerAdvancedConfig | doorbellSuppressionDuration   | Длительность подавления дверного звонка в мс (только в режиме работы 2 - цифровой домофон)                                       |
| openerAdvancedConfig | soundRing                     | Звук звонка                                                                                                                      |
| openerAdvancedConfig | soundOpen                     | Звук открытия                                                                                                                    |
| openerAdvancedConfig | soundRto                      | Звук RTO                                                                                                                         |
| openerAdvancedConfig | soundCm                       | Звук CM                                                                                                                          |
| openerAdvancedConfig | soundConfirmation             | Звук подтверждения                                                                                                               |
| openerAdvancedConfig | soundLevel                    | Уровень звука                                                                                                                    |
| openerAdvancedConfig | singleButtonPressAction       | Желаемое действие при однократном нажатии кнопки                                                                                 |
| openerAdvancedConfig | doubleButtonPressAction       | Желаемое действие при двукратном нажатии кнопки                                                                                  |
| openerAdvancedConfig | Тип батареи                   | Тип батареек в смарт-замке<br>`{"0": 'ALKALI', "1": 'ACCUMULATOR', "2": 'LITHIUM'}`                                              |
| openerAdvancedConfig | automaticBatteryTypeDetection | Флаг, показывающий, включено ли автоматическое определение типа батареек                                                         |
| openerAdvancedConfig | operationId                   | Идентификатор операции - если задан, устройство заблокировано для другой операции                                                |

#### Users

| Канал            | Состояние        | Описание (возможные значения)                                                                                                      |
| :--------------- | :--------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| users            | -                | Пользователи замка                                                                                                                 |
| users._userName_ | -                | Пользователь _userName_                                                                                                            |
| users._userName_ | allowedFromDate  | Дата начала разрешенного доступа                                                                                                   |
| users._userName_ | allowedUntilDate | Дата окончания разрешенного доступа                                                                                                |
| users._userName_ | allowedWeekDays  | Разрешенные дни недели<br>`{64: 'Monday', 32: 'Tuesday', 16: 'Wednesday', 8: 'Thursday', 4: 'Friday', 2: 'Saturday', 1: 'Sunday'}` |
| users._userName_ | allowedFromTime  | Время начала разрешенного доступа (в минутах от полуночи)                                                                          |
| users._userName_ | allowedUntilTime | Время окончания разрешенного доступа (в минутах от полуночи)                                                                       |
| users._userName_ | authId           | Идентификатор авторизации смартлока                                                                                                |
| users._userName_ | dateCreated      | Дата создания                                                                                                                      |
| users._userName_ | dateUpdated      | Дата обновления                                                                                                                    |
| users._userName_ | dateLastActive   | Дата последней активности                                                                                                          |
| users._userName_ | включено         | True, если пользователь включен                                                                                                    |
| users._userName_ | идентификатор    | Уникальный идентификатор пользователя                                                                                              |
| users._userName_ | lockCount        | Счетчик блокировок                                                                                                                 |
| users._userName_ | имя              | Имя пользователя                                                                                                                   |
| users._userName_ | remoteAllowed    | True, если авторизация имеет удаленный доступ                                                                                      |
| users._userName_ | smartlockId      | Nuki ID                                                                                                                            |
| users._userName_ | тип              | Тип авторизации<br>`{"0": 'APP', "1": 'BRIDGE', "2": 'FOB', "3": 'KEYPAD', "13": 'KEYPAD CODE', "14": 'Z-KEY', "15": 'VIRTUAL'}`   |

## Интеграция системы «Умный дом» / Alexa с использованием ioBroker.javascript

Несколько примеров возможной интеграции в вашу умную систему дома.

### Запирать дверь в 22:00 вечером

```javascript
var states = {
    "0": "uncalibrated",
    "1": "locked",
    "2": "unlocking",
    "3": "unlocked",
    "4": "locking",
    "5": "unlatched",
    "6": "unlocked (lock n go)",
    "7": "unlatching",
    "254": "motor blocked",
    "255": "undefined"
};

schedule('0 22 * * *', function()
{
    var status = (getState('nuki-extended.0.smartlocks.home_door.state.lockState').val);
    var msg = 'Main Door door is ' + (states[status]) + '. ';

    if (status == '3')
    {
        setState('nuki-extended.0.smartlocks.home_door._ACTION', 2);
        msg += 'Locking door..'
    }
    else
        msg += 'No action taken.'

    log(msg, {m: 'Nuki', o: ['msg']});
});
```

**Замените `nuki-extended.0.door__home_door.status.lockState` на lockState вашего замка!** Вы также можете настроить сообщение через `msg`.

### Пусть Alexa сообщает вам об изменениях замка

Для этого требуется адаптер ioBroker ioBroker.alexa2 (<https://github.com/Apollon77/ioBroker.alexa2>).

Чтобы использовать голосовой вывод Alexa, мы определяем функцию `say`. Поместите следующую функцию в скрипт в папке "global" ioBroker.javascript. ВАЖНО: замените #YOUR ALEXA ID# (вместе с символами #) на ваш Alexa ID. Найти Alexa ID можно в дереве объектов ioBroker `alexa2.0.Echo-Devices`.

```javascript
/**
 * Say something with Alexa.
 * 
 * @param       {string}        message         Message to say
 * @param       {string|array}  alexas          Alexa Device to say the voice message
 * @return      void
 * 
 */
function say(message, alexas = '#YOUR ALEXA ID#') // use alexas = ['#YOUR ALEXA ID 1#', '#YOUR ALEXA ID 2#'] for default voice output from multiple devices (also replace #)
{
    alexas = typeof alexas === 'string' ? [alexas] : alexas;
    alexas.forEach(function(alexa)
    {
        setState('alexa2.0.Echo-Devices.' + alexa + '.Commands.speak', message);
    });
}
```

Вы можете использовать эту функцию внутри ioBroker.javascript, чтобы произнести фразу через Alexa `say('Hello World')` или `say('Hello World', ['#YOUR ALEXA ID 1#', '#YOUR ALEXA ID 2#'])` для голосового вывода с нескольких устройств.

Создайте скрипт в папке "common" ioBroker.javascript и добавьте в него следующий слушатель. ВАЖНО: замените #LOCK STATE ID# (вместе с символами #) на состояние, в котором хранится статус замка (например, `nuki-extended.0.door__home_door.status.lockState`):

```javascript
const DOOR_STATES = {
    "0": "uncalibrated",
    "1": "locked",
    "2": "unlocking",
    "3": "unlocked",
    "4": "locking",
    "5": "unlatched",
    "6": "unlocked (lock n go)",
    "7": "unlatching",
    "254": "motor blocked",
    "255": "undefined"
};

/*
 * LISTEN TO CHANGES TO LOCK STATE
 * 
 */
on({id: 'nuki-extended.0.smartlocks.home_door.state.lockState', change: 'any'}, function(obj)
{
    if (obj !== undefined && obj.state !== undefined)
      say('Door is ' + DOOR_STATES[obj.state.val] + '!')
});
```

### Пусть Telegram сообщает вам об изменениях замка

Для этого требуется адаптер ioBroker ioBroker.telegram (<https://github.com/iobroker-community-adapters/ioBroker.telegram>).

Чтобы использовать вывод сообщений в Telegram, мы определяем функцию `msg` и `messenger`. Поместите следующую функцию в скрипт в папке "global" ioBroker.javascript:

```javascript
/**
 * Send something via telegram.
 * 
 * @param       {string}        message         Message to print
 * @param       {string|array}  receiver        Users to send the message to
 * @return      void
 * 
 */
function msg(message, receiver = 'ALL')
{
    if (receiver == 'ALL')
        messenger(message);
    
    else
    {
        receiver = typeof receiver == 'string' ? [receiver] : receiver;
        receiver.forEach(function(user)
        {
            messenger(message, user);
        });
    }
}
```

```javascript
/**
 * Sends a message / text.
 * 
 * @param   {string}            content         Message to send
 * @param   {string}            user            (optional) Specific user to send the message to (defaults to all registered users)
 * @return  void
 * 
 */
function messenger(content, user = '')
{
    var config = {
        text: content,
        parse_mode: 'HTML',
        reply_markup: {
            resize_keyboard: true,
            one_time_keyboard: false
        }
    };
    
    sendTo('telegram', user ? Object.assign({user: user}, config) : config);
}
```

Вы можете использовать эту функцию внутри ioBroker.javascript, чтобы отправить что угодно в Telegram через `msg('Hello World')` (всем пользователям) или `msg('Hello World', 'Zefau')` (конкретным пользователям).

Создайте скрипт в папке "common" ioBroker.javascript и добавьте в него следующий слушатель. ВАЖНО: замените #LOCK STATE ID# (вместе с символами #) на состояние, в котором хранится статус замка (например, `nuki-extended.0.door__home_door.status.lockState`):

```javascript
const DOOR_STATES = {
    "0": "uncalibrated",
    "1": "locked",
    "2": "unlocking",
    "3": "unlocked",
    "4": "locking",
    "5": "unlatched",
    "6": "unlocked (lock n go)",
    "7": "unlatching",
    "254": "motor blocked",
    "255": "undefined"
};

/*
 * LISTEN TO CHANGES TO LOCK STATE
 * 
 */
on({id: 'nuki-extended.0.smartlocks.home_door.state.lockState', change: 'any'}, function(obj)
{
    if (obj !== undefined && obj.state !== undefined)
      msg('Door is ' + DOOR_STATES[obj.state.val] + '!')
});
```

ПРИМЕЧАНИЕ: если вы используете и скрипт для Alexa, и скрипт для Telegram, можно определить только один слушатель для обоих действий:

```javascript
const DOOR_STATES = {
    "0": "uncalibrated",
    "1": "locked",
    "2": "unlocking",
    "3": "unlocked",
    "4": "locking",
    "5": "unlatched",
    "6": "unlocked (lock n go)",
    "7": "unlatching",
    "254": "motor blocked",
    "255": "undefined"
};

/*
 * LISTEN TO CHANGES TO LOCK STATE
 * 
 */
on({id: 'nuki-extended.0.smartlocks.home_door.state.lockState', change: 'any'}, function(obj)
{
    if (obj !== undefined && obj.state !== undefined)
    {
      say('Door is ' + DOOR_STATES[obj.state.val] + '!')
      msg('Door is ' + DOOR_STATES[obj.state.val] + '!')
    }
});
```

### Пусть Telegram и Alexa сообщают вам, когда кто-то звонит через Opener

Для этого требуются адаптер ioBroker ioBroker.telegram (<https://github.com/iobroker-community-adapters/ioBroker.telegram>) и адаптер ioBroker ioBroker.alexa2 (<https://github.com/Apollon77/ioBroker.alexa2>).

```javascript
/*
 * Alexa and Telegram to notify on Opener Ringing state
 *
 */
let phrase = 'Somebody is ringing the doorbell.'; // Es hat an der Tür geklingelt
on({id: 'nuki-extended.0.openers.opener.state.ringStateUpdate', change: "any", ack: true}, function (s) {
  let state= s && s.state;

  if (state.val === true) {
    setState("alexa2.0.Echo-Devices.#YOUR ALEXA ID#.Commands.speak"/*speak*/, phrase);
    sendTo("telegram", "send", { text: phrase });
  }
});
```

## Changelog
Please see [release page](https://github.com/iobroker-community-adapters/ioBroker.nuki-extended/releases) for changelog and detailed information.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 3.2.0 (2026-12-29)
- (GermanBluefox) Added the web component `<iob-nuki-lock>` for vis-2 and other hosts: a card that shows and controls a Smart Lock or an Opener

### 3.1.0 (2026-12-29)
- (GermanBluefox) The devices can be viewed and controlled in the config manager of admin and in the settings of the instance. Opening the door must be confirmed
- (GermanBluefox) An action that was rejected by the bridge is no longer reported as successful
- (GermanBluefox) Added the channel `lastOpening`, which shows who opened the door, when and how (#415)

### 3.0.0 (2026-12-28)
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires node.js >= 22.19.0 now
- (GermanBluefox) Fixed the actions LOCK_N_GO and LOCK_N_GO_WITH_UNLATCH (#562)
- (GermanBluefox) Fixed `info.connection` being false after every second restart (#536)
- (GermanBluefox) Replaced the deprecated `localLink` with `localLinks`
- (GermanBluefox) Added state 'unreachable' (role 'indicator.maintenance.unreach') for bridges as inverted counterpart of '_connected' (#580)
- (GermanBluefox) Action buttons are now reset after every use and not only after the first one
- (GermanBluefox) Fixed a crash, if the callback cannot be added to the bridge, and report an occupied callback port
- (GermanBluefox) The configuration dialog was redesigned (JsonConfig). The existing settings are kept
- (GermanBluefox) The instance is shown as not connected, if neither a bridge nor the Nuki Web API is configured
- (GermanBluefox) An interval below 5 seconds for polling the Nuki Web API is set to 5 seconds
- (GermanBluefox) Actions are sent via the Nuki Web API, if the device is not known by a bridge (#403, #255)
- (GermanBluefox) The devices are read once at the start, if the polling of the Nuki Web API is turned off (#324)
- (GermanBluefox) Wrong types of existing states are corrected (#209)
- (GermanBluefox) The battery states are written with all received data, so their time can be checked (#99)
- (GermanBluefox) `closed` is also updated via the Nuki Bridge API
- (GermanBluefox) The requests to the Nuki Web API reuse their connections, so there are fewer DNS requests (#270)
- (GermanBluefox) `closed` is `false`, if the state of the door is unknown
- (GermanBluefox) The tokens are stored encrypted now. Existing tokens are taken over automatically (#558)
- (ooooli) Every ring of the Opener is written to `ringState` and not only the first one

### 2.8.2 (2026-05-14)
- (mcm1957) Missing translations have been added.
- (mcm1957) Dependencies have been updated

### 2.8.1 (2026-05-13)
- (copilot) Migrated linting setup to ESLint 9 with the shared `@iobroker/eslint-config`.
- (copilot) Resolved ESLint error findings in adapter core files and aligned linting ignores for legacy frontend scripts.

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2019-2022 Zefau <zefau@mailbox.org>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
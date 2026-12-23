---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md
title: Облачные подключения Philips DA IoT
hash: FOcetGctrbJWtwGdBg71HJ9pU0tYe/1vRiA4wZ5v5xY=
---
# Облачные подключения Philips DA IoT

Статическая справка о подключениях для APK, указанного в [инвентаре подключений](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence). Дата анализа: 2026-10-26. Названия классов и методов относятся к этому артефакту. Эта статическая справка отделена от последующих авторизованных тестов учетной записи и тестов MQTT только на чтение на AC0651; см. [облачная настройка и ограничения](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Команды для оборудования не тестировались.

## Маршрутизация и конфигурация приложения

`classes2.dex`, `mj1.p` направляет CTN `AC0651` на `uj1`, базовая цепочка которого `ri1 -> qi1 -> aj1` получает `IoTConnect.getRemoteClient()`. Конкретная реализация - `DaIotConnect`, которая создает `DaRemoteControlClient` с клиентами MQTT и HTTP. AC0650 вместо этого выбирает `tj1`. Это доказывает наличие маршрута удаленного управления через приложение, но не отсутствие отдельного LAN-интерфейса прошивки.

`dm1.h` выбирает `pj1` для `Testing`, `rj1` для `Staging`, а в остальных случаях - `qj1`. Следующие значения являются входными данными конфигурации, а не проверенными работающими сервисами или универсальными адресами для каждой учетной записи:

| Конфигурация                 | Арендатор | REST-хост                                                            | Входные данные MQTT-хоста                 |
| ---------------------------- | --------- | -------------------------------------------------------------------- | ----------------------------------------- |
| Производственная среда `qj1` | `da`      | `prod.eu-da.iot.versuni.com`                                         | `ats.prod.eu-da.iot.versuni.com`          |
| Стейджинг `rj1`              | `da`      | `acc.eu-da.iot.versuni.com`                                          | `ats.acc.eu-da.iot.versuni.com`           |
| Тестовая `pj1`               | `ref`     | Условный `acc.eu-da.iot.versuni.com` или `dev.eu-da.iot.versuni.com` | Совпадающий `ats.acc...` или `ats.dev...` |

Производственная среда дополнительно предоставляет:

```text
https://prod.global-da.iot.versuni.com/configuration
https://air.prod.eu-da.iot.versuni.com/api
```

Стейджинг предоставляет `https://acc.global-da.iot.versuni.com/configuration` и `https://air.acc.eu-da.iot.versuni.com/api`. Тестовая среда предоставляет `https://dev.global-da.iot.versuni.com/configuration` и тот же air API, что и стейджинг. Условный выбор хоста в конструкторе тестовой среды не должен сводиться к одному производственному адресу.

`FusionConfiguration.getArchPlatformBaseUrl...` создает `https://<platformRestApiBaseUrl>/api/<tenant>`. Маппер динамической конфигурации `com.philips.cl.daconnect.l.apply` берет поля ответа `api` и `iot` и переносит их в конфигурацию REST и MQTT. `DaIotConnect.configure` также принимает явно заданный `IoTConfiguration`. Динамический ответ содержит поля `version`, `region`, `iot`, `api`. Проверенный маппер использует `api` и `iot`, но применяет регион по умолчанию конструктора `eu-west-1`, а не регион из ответа `region`. Это наблюдаемое поведение приложения, а не доказательство истинного региона каждой учетной записи. `DaIotConnect.c` формирует GET-URL, добавляя `countryCode=<country>` к глобальному URL обнаружения. `mj1.<init>` возвращает код страны текущей локали; если его длина не равна двум символам, подставляется `GB`. Worker `DaIotConnect$b.a(HttpUrl)` использует отдельный HTTP-клиент, разбирает `DynamicConfigurationResponse`, сопоставляет `api`/`iot`, а затем обновляет конфигурацию. В перегрузке с резервной конфигурацией `$c.a` устанавливает статический резерв **при подписке**, до получения динамических значений; `$d.a` возвращает `Configuration.STATIC`, если обнаружение в итоге не удалось. Повторный вызов передает счетчик 2 и `IoTConnect.DYNAMIC_CONFIG_RETRY_DELAY`. Это не гарантия универсального региона и не доказательство того, что конфигурация конечных точек никогда не меняется.

## Подключение учетной записи OneID / Home.ID

Основания: `classes2.dex`, `uz0`; `classes.dex`, `com.airmatters.oneid.OneIdAuth` и `cn`.

`uz0` выбирает эти конечные точки, когда окружение учетной записи равно `Production`; другие значения выбирают приемочную среду:

| Цель                                 | Production                                                           | Acceptance                                                           |
| ------------------------------------ | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Базовый адрес интерфейса авторизации | `https://www.accounts.home.id/authui`                                | `https://acc.accounts.home.id/authui`                                |
| Базовый адрес OIDC                   | `https://cdc.accounts.home.id/oidc/op/v1.0/4_JGZWlP8eQHpEqkvQElolbA` | `https://cdc.accounts.home.id/oidc/op/v1.0/4_iX8FG_ECkagDbamClfS7Fg` |

| Базовый адрес | Суффикс                          | Назначение в проверенной конфигурации          |
| ------------- | -------------------------------- | ---------------------------------------------- |
| OIDC          | `/authorize`                     | Запрос кода авторизации в интерактивном режиме |
| OIDC          | `/oauth/token`                   | Конечная точка обмена кода и обновления        |
| OIDC          | `/userinfo`                      | Информация о пользователе                      |
| Auth UI       | `/client/account`                | UI учетной записи                              |
| Auth UI       | `/api/autologin`                 | Конечная точка автологина                      |
| Auth UI       | `/api/Account/self`              | Профиль учетной записи                         |
| Auth UI       | `/api/Account/self/ConsentGrant` | Предоставление согласия                        |
| Auth UI       | `/api/Consent`                   | Информация о согласии                          |

Конфигурация приложения передает `com.philips.air://loginredirect` как redirect URI. `OneIdAuth.a` также распознает хост `accounteditredirect` в той же схеме. Эти Android-обратные вызовы не являются реализацией обратного вызова ioBroker. `uz0.getClientId` декодирует литерал, зависящий от среды, с помощью `tj0.d`; точные декодированные идентификаторы, разбор токенов, сохранение и поведение при обновлении описаны в [аутентификация учетной записи](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md).

Проверенный поток - код авторизации с PKCE:

1. `OneIdAuth.u` формирует `/authorize` с `client_id`, `code_challenge`, `code_challenge_method`, `response_type=code`, redirect URI, локалью и областями доступа (scopes). Области доступа включают `openid`, `email`, `profile`, `address`, `offline_access` и разрешения на учетную запись/профиль/согласие/подписку.
2. `cn.d/e` генерирует верификатор из 64 `SecureRandom` байтов, закодированных в Base64 с URL-безопасным алфавитом, без дополнения и переносов строк. `cn.c` хеширует его байты ISO-8859-1 с помощью SHA-256 и применяет то же кодирование Base64. `cn.f` возвращает `S256`, если SHA-256 доступен; вспомогательная функция содержит резервный вариант `plain` на случай недоступности SHA-256. Этот резервный вариант - наблюдаемое поведение приложения, а не рекомендация для нового клиента.
3. Обработчик обратного вызова `OneIdAuth.b` считывает авторизацию `code`. `OneIdAuth.z` формирует поля формы `client_id`, `code`, `grant_type=authorization_code`, redirect URI и `code_verifier`. `OneIdAuth.Q` выполняет отправку форм методом POST.
4. `OneIdAuth.y` формирует форму обновления с `client_id`, `grant_type=refresh_token`, URL-кодированными refresh- и access-токенами. `OneIdAuth.G` добавляет bearer-авторизацию для запроса профиля. Сохранение учетной записи, планирование истечения срока действия и все пути обработки ошибок по-прежнему требуют трассировки на уровне реализации и подтвержденного доказательства работы во время выполнения.

Коды авторизации, верификаторы, токены refresh, access и ID, а также данные профиля являются закрытыми данными времени выполнения. Журналирование приложением URL аутентификации или значений токенов не должно копироваться в диагностику адаптера.

## Идентификация платформы, авторизация REST и подпись MQTT

Все пути ниже указаны относительно базового адреса платформы, заданного выше. Доказательства находятся в `classes2.dex` в разделе `com.philips.cl.daconnect`.

| Источник                                           | Запрос или поведение                                                                                                                                                                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `UserIdProvider$Companion.a`                       | `POST user/self/get-id`, JSON `{"idToken":"<ID token>"}`                                                                                                                                                                             |
| `MqttConnectionInfoProvider$fetch$2`               | `GET user/self/signature`; кэшированная подпись повторно используется только для соответствующего ей access-токена                                                                                                                   |
| `ClientAuthenticationInterceptor.signRequest`      | Получает access-токен и добавляет авторизацию через `RequestKt.addAuthorization...`                                                                                                                                                  |
| Тот же перехватчик, HTTP 401 с обработчиком ошибки | Сериализует восстановление с помощью мьютекса, повторно считывает текущий токен, очищает хранилище подписи MQTT и вызывает `refreshAccessToken`, если неудачный токен все еще является текущим; повторяет запрос с выбранным токеном |
| `DaAuthenticationService`                          | Предоставляет ID пользователя, информацию о подключении MQTT, инвалидацию, выход из системы и очистку пользовательских данных                                                                                                        |

Подпись получается для токена учетной записи. Это не фиксированный устаревший секрет CoAP, и его не следует жестко прописывать в коде. Проверенная ветка восстановления после ошибки 401 не устанавливает одинаковую обработку для HTTP 403 и не предусматривает неограниченных безопасных повторов.

## MQTT через WebSocket

Доказательства: `DaMqttClientImpl.createMqttConnectOptions`, его рабочий процесс публикации `d`, `TopicPublish`, `TopicSubscribe`, `TopicSubscribe$Companion.a` и `RemotePortCommand`, все в `classes2.dex`.

`FusionConfiguration.getAwsIotDeviceControlUrl...` предоставляет хост брокера. `MqttConnectionInfoProvider$fetch$2` оборачивает его в `core.models.WebSocketUrl`, метод `getUrl...` которого создает ровно `wss://<host>:443/mqtt`. Для входных данных резервного варианта в производственной среде это `wss://ats.prod.eu-da.iot.versuni.com:443/mqtt`. Динамическое обнаружение может предоставить другой хост. Строка конструктора `wss://localhost.com` перезаписывается с помощью `setServerURIs`; это заглушка, а не брокер, к которому нужно подключаться.

Пользовательские заголовки WebSocket:

```text
x-amz-customauthorizer-name: CustomAuthorizer
x-amz-customauthorizer-signature: <account MQTT signature>
token-header: Bearer <access token>
tenant: <configured tenant>
content-type: application/json
```

Параметры подключения: таймаут 10 секунд, keepalive 30 секунд, clean session true, автоматическое переподключение Paho false. Верхние уровни SDK управляют жизненным циклом: `pauseInternal` / `doResumeInternal`, а рабочий процесс событий `l` может отключаться и возобновлять или восстанавливать подключение при изменениях жизненного цикла, пользователя или устройства. Отключенный флаг Paho не означает, что полный SDK никогда не переподключается; восстановленные правила повторов и жизненного цикла приведены ниже.

Здесь `<thing>` - это идентификатор thing в SDK, а не маркетинговый номер модели и не обязательно идентификатор устройства на платформе:

| Операция                         | Тема                                                       |
| -------------------------------- | ---------------------------------------------------------- |
| Публикация чтения shadow         | `$aws/things/<thing>/shadow/get`                           |
| Публикация изменения shadow      | `$aws/things/<thing>/shadow/update`                        |
| Подписка на результат чтения     | `$aws/things/<thing>/shadow/get/accepted` и `/rejected`    |
| Подписка на результат обновления | `$aws/things/<thing>/shadow/update/accepted` и `/rejected` |
| Публикация команды порта         | `<tenant>_ctrl/<thing>/to_ncp`                             |
| Подписка на ответ порта          | `<tenant>_ctrl/<thing>/from_ncp`                           |

Отклоненные суффиксы shadow заменяют `accepted`; они не добавляются к нему. `TopicSubscribe` по умолчанию задает пять подписок с `AT_MOST_ONCE` (QoS 0). `RemotePortCommand` формирует `_ctrl/<thing>/to_ncp`; издатель MQTT добавляет префикс настроенного tenant. Не путайте это с `Philips/.../ai-notice` Gaoda и его фильтрами подписки, описанными в разделе [Подключения Gaoda](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md).

## Команды портов и чтение shadow через REST

`RemotePortCommand.toJson` формирует:

```json
{"cid":"<correlation ID>","time":"<request time>","type":"command","cn":"getPort","ct":"mobile","data":{"portName":"<port>"}}
```

Имена команд включают `getPort`, `setPort`, `updatePort` и `getAllPorts`. Для сериализации требуются непустые correlation ID и имя команды; `data` необязательно. `DaRemoteControlClient.G` формирует полезную нагрузку get-port с `portName`; `m` добавляет свойства для запроса set-port. Операции с портами имеют сообщения о таймауте через 30 секунд и различают `SUCCESS`, `ERROR` и `BUSY`. Сериализация временных меток и корреляция описаны ниже; сопоставление портов и свойств AC0651 задокументировано в разделе [команды AC0651](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md). Публикация на уровне транспорта или принятое желаемое состояние не является физическим подтверждением.

Помимо MQTT есть также чтение по HTTP:
`device_control.remote.DaRemoteControlClient$t.a` формирует
`GET <platformBase>/device/<deviceId>/shadow`. Для этого используется идентификатор устройства платформы из `RemoteControlInfo`, а не предположение, что он совпадает с именем объекта (thing name) MQTT. Его преобразователь ошибок переводит HTTP 404 в `DeviceUnavailableException`, 408 в `ResponseTimeoutException`, а прочие HTTP-ошибки платформы в `ServiceUnavailableException`. Сам этот метод не доказывает, что каждый сбой MQTT приводит к запасному вызову REST.

Значения управления AC0651 должны оставаться специфичными для модели. В частности, не преобразуйте `D0310D` вслепую в логическое значение питания: существующие данные модели используют его для уровня вентилятора. Сброс фильтров, семантика отчетов и все элементы управления по-прежнему требуют очищенных ответов устройства и приемки на реальном устройстве.

## Точные полезные нагрузки команд и сопоставление ответов

Источники: `RemotePortCommand.toJson`, `NcpRequestTime`, `UIntKt.generateId`,
`DaMqttClientImpl$d.a`, `DaRemoteControlClient.G/m/o`, `$l`, `$n`,
`NcpHeaderResponse`, аннотации полей и `PortResponse`.

Полезная нагрузка порта в формате JSON в кодировке UTF-8 отправляется напрямую как тело сообщения MQTT, без счетчиков CoAP, Base64 и прикладного AES. QoS публикации порта по умолчанию - `AT_LEAST_ONCE` (1); издатель использует значение по умолчанию из `MqttMessage` без сохранения сообщения (non-retained). `NcpRequestTime` берет текущее время UTC и форматирует его в `yyyy-MM-dd'T'HH:mm:ss'Z'` без долей секунды, например `2026-01-01T12:00:00Z`.

Каждая попытка публикации присваивает новый `cid` и новую метку времени перед сериализацией. `UIntKt.generateId` получает случайное беззнаковое 32-битное целое, меняет порядок его четырех байтов на обратный, затем выводит результат в нижнем регистре в шестнадцатеричной системе (основание 16) **без дополнения**. Например, входное значение `0x12345678` дает `78563412`; входное значение `0x01000000` дает `1`. Это строковый идентификатор, а не идентификатор сообщения MQTT.

Приведенные ниже синтетические примеры показывают точную оболочку и структуру данных; метки времени, идентификаторы и свойства являются заполнителями, а не значениями, снятыми с устройства.

```json
{"cid":"1234abcd","time":"2026-01-01T12:00:00Z","type":"command","cn":"getPort","ct":"mobile","data":{"portName":"Status"}}
```

```json
{"cid":"1234abcd","time":"2026-01-01T12:00:00Z","type":"command","cn":"setPort","ct":"mobile","data":{"portName":"Control","properties":{"D0310D":1}}}
```

Для `getAllPorts` `DaRemoteControlClient.o` не передает объект данных:

```json
{"cid":"1234abcd","time":"2026-01-01T12:00:00Z","type":"command","cn":"getAllPorts","ct":"mobile"}
```

`ControlCommand$GetCurrentState` публикует двухбайтовое JSON-тело `{}` в
`$aws/things/<thing>/shadow/get`. Это отличается от пустого тела сообщения Gaoda.
`ControlCommand$UpdateTimeZone` публикует
`{"state":{"desired":{"timezones":{"posix":"<POSIX>","iana":"<IANA>"}}}}`
в shadow/update. Это дополнительные операции с теневым состоянием (shadow), а не команды порта NCP. Отдельная команда теневого состояния питания использует эту оболочку в `$aws/things/<thing>/shadow/update`:

```json
{"state":{"desired":{"powerOn":true}}}
```

`NcpHeaderResponse` разбирает поля `cid` (строка), `time` (строка), `ct`
(строка), `type` (перечисление типа сообщения), `status` (целое число), `cn` (перечисление команд)
и `data`. Точные литералы типа сообщения: `command`, `error`, `event`,
`response` (аннотации перечислений DEX). Преобразователь `device_control.mappers.c.a` разбирает
время по тому же шаблону метки времени только с секундами, отображает статус 0 в SUCCESS, 1 в BUSY, прочие статусы в ERROR, а неизвестные коды в CLIENT\_API\_UNDEFINED. Результат порта использует `data.portName` и `data.properties`, а не свойства непосредственно на верхнем уровне. `PortResponse.getProperties` возвращает пустую карту, если свойства отсутствуют. Неизвестные некорректные ответы не должны сообщаться как успешная физическая команда.

Наблюдаемый объект команды ожидает подключения MQTT. Он прослушивает заголовки NCP и сопоставляет их с ID, возвращенным издателем; `$l.test` принимает совпадающий `cid` при сравнении строк без учета регистра. `$n.a` пропускает SUCCESS без изменений, а ERROR или BUSY преобразует в `NcpException`. `createRetryingNcpCommandObservable` повторяет попытку только для `CLIENT_API_BUSY` (`DaRemoteControlClient.E`), не более трех повторов, со случайной задержкой из настроенного диапазона 300-1000 мс. Каждая повторная публикация получает собственный новый идентификатор корреляции. Охватывающие операции задают документированный тайм-аут ответа 30 секунд; у публикации MQTT собственный тайм-аут 10 секунд. Не повторяйте автоматически записи с истекшим тайм-аутом так, будто известно, что они не выполнялись.

Числовые значения `NcpStatusCode` берутся из аргумента responseCode его конструктора, а не из порядкового номера перечисления:

| Код | Значение                                               |
| --- | ------------------------------------------------------ |
| -3  | Неверное направление порта для этой операции           |
| -2  | Подписка на устройство остановлена                     |
| -1  | Неопределенный/нечитаемый ответ                        |
| 0   | OK                                                     |
| 1   | Устройство занято                                      |
| 2   | Ошибка структуры/разбора JSON                          |
| 3   | Отсутствует/некорректный идентификатор корреляции      |
| 4   | Отсутствует/некорректный тип клиента                   |
| 5   | Отсутствует/некорректное время                         |
| 6   | Отсутствует/некорректный тип сообщения                 |
| 7   | Отсутствует/некорректное имя команды                   |
| 8   | Отсутствует/некорректный порт или отсутствует свойство |
| 9   | Запись в порт только для чтения                        |
| 10  | Чтение из порта только для записи                      |
| 11  | Ошибка сериализации MQTT                               |
| 12  | Ошибка отправки MQTT                                   |

Наблюдение за портом идет по двум путям. `observeNcpPortProperties` фильтрует входящие сообщения NCP по `type=event`, команде `updatePort`, а затем по запрошенному имени порта. `observePort(PortInfo)` сначала проверяет направление чтения и получает начальный порт. Перегрузка `observePort(Port)` задает начальное состояние потока свойств и объединяет последующие обновления с помощью scan. При получении частичного обновления сохраняйте предыдущие свойства.

`doVirtualSubscription` также объединяет путь обновления `getPort`: он комбинирует начальное значение таймера `-1`, за которым следует **единственный** таймер на 14 минут, с локальными событиями. Его предикат принимает таймер после истечения или `MQTTReconnected`. `$q.apply` запускает `getPort` и подавляет эту ошибку обновления. В проверенном коде используется `timer`, а не `interval`; его нельзя описывать как гарантированный периодический цикл опроса каждые 14 минут. Завершающие события устройства или пользователя завершают поток.

## Жизненный цикл MQTT и контракт повторных попыток

Доказательства: `DaMqttClientImpl.<init>`, `h`, `handleReconnect`, `pauseInternal`, `resumeInternal`, `logout`, воркеры `$e/$f/$g`, `MQTTConnectionConfiguration$RetryConfiguration`, `ExponentialDelay` и `ObservableKt$retry$2` с их вложенными функциями.

- Идентификатор клиента - `<platform user ID>_<random UUID>`, используется хранение в памяти. Таймаут Paho `setTimeToWait` составляет 10 000 мс.
- Connection публикует состояния DISCONNECTED, CONNECTING или CONNECTED. Воркер подключения не выполняет второе подключение во время CONNECTING и переиспользует уже подключенный клиент.
- Количество повторных попыток SDK по умолчанию равно пяти, с функцией задержки `1000 ms * 1.5^n`, где нумерация повторов начинается с `n=1` (преобразование в миллисекунды отбрасывает дробные миллисекунды). Это отличается от включения автоматического переподключения Paho. Внешний таймаут получения соединения равен сумме настроенных задержек плюс одна секунда, поэтому медленные попытки подключения могут исчерпать этот внешний таймаут раньше, чем завершится каждый повтор.
- Предикат повтора проверяет `hasConnectivity`; `handleReconnect` возвращает управление, когда этот флаг равен false. `shouldReconnectOnInternetReachability` по умолчанию равен false. При явном включении он отслеживает проверку подключения SDK; `mj1.<init>` использует конфигурацию MQTT по умолчанию в этом пути приложения.
- При восстановлении `$e.a` заново привязывает каждый ненулевой субъект устройства ко всем пяти топикам. Когда попытки восстановления исчерпаны, `$f.a` завершает субъекты устройств ошибкой сервиса, очищает оба отображения subject/observable и устанавливает DISCONNECTED.
- Приостановка в фоне отписывает от топиков устройств. Возобновление отменяет любое предыдущее задание возобновления и планирует новое; обработка на переднем плане может снова привязать их. `$o.connectionLost` планирует возобновление, если не приостановлено; `$o.a` запрашивает задержку 800 мс при включенном мониторинге подключения, иначе нулевую задержку. Этот жизненный цикл Android не является требованием приостанавливать демон ioBroker.
- Освобождение ресурсов удаляет субъект устройства и отписывает его топики. Выход из системы отключает, закрывает и сбрасывает лениво создаваемый клиент MQTT. При завершении работы также необходимо отменить ожидающие задания, таймеры повторов и наблюдатели.

Это статические правила SDK. Истечение сеанса на сервере, ограничение частоты запросов, ошибки прав доступа и поведение долгосрочного переподключения по-прежнему требуют наблюдений с авторизованной учетной записью и оборудованием.

## Вспомогательная привязка учетных записей и общий доступ

Это подключения приложения или учетной записи, отдельные от транспортов устройств. Доказательства: `classes2.dex`, `AirSettingsActivity$b.b`, `AlexaActivity.onCreate` и `ProfileFragment.Y`.

- Общий доступ формирует `https://www.api.air.philips.com/airplus/share/<runtime code>`.
- Обработка связки приложения Alexa формирует `https://www.api.air.philips.com/accountlink/alexa/authorize?code=<runtime code>&type=applinking` и сверяет метку времени состояния с состоянием приложения.
- Согласие на привязку учетной записи запускает `https://alexa.amazon.com/spa/skill-account-linking-consent` или резервный `https://www.amazon.com/ap/oa`, с областью `alexa::skills:account_linking`, этапом `live` и перенаправлением `https://www.api.air.philips.com/applink/alexa`.

Коды общего доступа во время выполнения, коды привязки учетных записей и подписанные URL не являются общими секретами протокола. Эти точки входа не документируют полную серверную реализацию привязки учетных записей Amazon или Philips.

## Продление сеанса адаптера

Адаптер планирует продление за 60 секунд до истечения токена доступа, используемого каждым сеансом MQTT. Он получает текущие учетные данные учетной записи и соответствующую подпись до закрытия старого клиента, затем создает новый клиент и подписывается повторно. Обновления токенов учетной записи используют общий уже выполняющийся запрос и путь зашифрованного хранения; более новый токен с другого устройства может быть переиспользован.

Запланированное переключение записывается в журнал на уровне debug. Неожиданный сбой продолжительностью 60 секунд создает одно предупреждение с оставшимся временем жизни токена сессии. Более короткие сбои и их восстановление записываются в журнал на уровне debug. При неудачном обновлении используется существующий механизм повторного подключения с ограничением числа попыток. Ожидающие команды отклоняются с неизвестным результатом и не повторяются. При отключении и завершении работы таймер обновления отменяется, а поздно пришедшие ответы с учетными данными игнорируются.

Это поведение адаптера, отдельное от проверенного жизненного цикла приложения выше.

## Оставшееся подтверждение

Этот справочник описывает обнаруженные семейства подключений и изученные операции, но не готовый облачный адаптер. Подробная информация об [аутентификации](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md), [REST/device и API сопряжения](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md) и [свойствах и командах AC0651](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md) дополняет правила, приведенные выше. Проверка на живых аккаунте и устройстве, а также недокументированное поведение прошивки и сервера по-прежнему необходимы; реконструкция по исходному коду их не подтверждает. Подготовка и доставка сертификатов описаны в [онбординге](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md).
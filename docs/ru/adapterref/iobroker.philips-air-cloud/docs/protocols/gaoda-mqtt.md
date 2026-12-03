---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md
title: Gaoda / MXCHIP: облачный MQTT и локальная маршрутизация
hash: PsDS2H8mZyS75ar/P5Sb500DINF1UBKuQ6f2RU0pm8s=
---
# Gaoda / MXCHIP облачный MQTT и локальная маршрутизация
Статическая справка по SDK Gaoda в предоставленном APK-файле Philips для Android.
Запись [обзор подключения](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence) фиксирует имя артефакта, SHA-256 и метод анализа. В этом документе используется тот же APK, а не другой релиз SDK. Приложение не запускалось, вход в облачный сервис не выполнялся, захват пакетов и связь с устройством не проводились. Имена вроде `bn` - это идентификаторы DEX, специфичные для конкретного релиза.

## Область применения и выбор транспорта
Приложение использует комбинированный локальный/облачный транспорт для пути работы с устройствами MXCHIP.
Это отличается от удаленного клиента Philips DA IoT, описанного в [Обзор](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md). Наличие класса MQTT не означает, что все модели Philips относятся к нему.

Доказательства: `classes2.dex`, `e01.v2`, `bo`, `wv0`, `bn`, `qc2`.

```text
e01.v2():
    if deviceRecord.m:
        transport = qc2(context, deviceId)       # asset simulator
    else:
        transport = bo([
            wv0(context, deviceId, localHost, option),
            bn(deviceId)
        ])
```

`qc2` представляется как `Simulator` и загружает `simulator/<deviceId>` из Android assets. Это не другой сетевой протокол.

Ветка без симулятора имеет следующее поведение:

| Метод | Наблюдаемое поведение |
| --- | --- |
| `bo.a` | Прикрепляет обратные вызовы и запускает оба дочерних транспорта. |
| `bo.i`, нет подключенного дочернего элемента | Добавляет строку команды в список в памяти. |
| `bo$b.c` / `bo.q` | При обратном вызове состояния передает состояние и повторно выполняет первую команду в очереди. |
| `bo.l` | Передает локальные обновления адреса/опций дочерним элементам. |
| `bo.m` | Передает информацию о хосте MQTT дочерним процессам. |
| `bo.b` | Отсоединяет колбэки и отключает оба дочерних элемента. |
| `bo.b` | Отсоединяет обратные вызовы и отключает оба дочерних элемента. |

Это выбор и резервирование на основе подключения. Проверяемый отправитель не повторяет отправку отдельной команды через MQTT после локальной ошибки отправки; он выбирает один из транспортов, который в данный момент подключён. Запуск облачного и LAN-подключения одновременно также означает, что некорректно описывать начало облачного подключения только после истечения времени ожидания CoAP.

## Сторона LAN комбинированного транспорта
Доказательства: `classes2.dex`, `wv0.a`, `wv0.e`, `wv0.i`, `wv0.l`, `wv0$b`; `classes.dex`, `com.gaoda.sdk.coap.FogCoap`.

`wv0.a()` требует, чтобы локальный хост был не null, а состояние подключения было равно нулю. Он устанавливает состояние в единицу, создаёт `FogCoap(String.valueOf(option), deviceId, host)` и создаёт наблюдение. `wv0.e()` считает LAN доступной только тогда, когда его внутреннее состояние равно двум и Android сообщает о подключённой сети типа один (Wi-Fi). Команды передаются в `FogCoap.sendMessage`. Изменения локального хоста или соответствующей информации об опциях уничтожают старый объект CoAP и заново запускают подключение.

Фактические движки CoAP без шифрования, с устаревшим шифрованием и с согласованным секретом выбираются внутри `FogCoap`, как описано в [Обзор](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md).
Сам комбинированный транспорт не вводит четвертого шифра CoAP.

## Информация о брокере и настройка облака
Доказательства: `classes.dex`, `com.gaoda.sdk.mqtt.MxMqttClient` конструкторы, `MxMqttClient$d.run`; `classes2.dex`, `f71.<init>`, `bn.m`, `bn.s`.

`f71` наследует `com.gaoda.sdk.bean.mqtt.HostBean`. Его JSON-конструктор выглядит так:

```json
{
  "device_id": "<device identifier>",
  "client_id": "<MQTT client identifier>",
  "endpoint": "<server supplied>",
  "host": "<server supplied broker URI>",
  "path": "<server supplied>"
}
```

Он преобразует `device_id` в одноэлементный `device_list`, который ожидает `HostBean`. `bn.m` сохраняет эту информацию и запускает MQTT-клиент.
Конструктор `HostBean` класса `MxMqttClient` принимает `host`, `client_id` и первый элемент `device_list`. Второй конструктор принимает `MqttInfoBean.MqttInfos` и вместо него его единственное число `device_id`. Это два варианта формата входных данных для одного и того же клиента, а не признак двух разных протоколов MQTT.

`MxMqttClient$d.run` создаёт Paho `MqttClient(host, clientId, MemoryPersistence)`, installs callbacks, creates `MqttConnectOptions`, устанавливает `skipPortDuringHandshake` в true и вызывает `connectWithResult`.
В этом методе явно не задаются имя пользователя и пароль MQTT, сертификаты или фабрика SSL-сокетов. URI берётся из предоставленного сервером `host`, и его фактическую схему, порт, подписанные параметры запроса и срок действия по одному этому методу определить нельзя. В частности, не следует делать вывод о том, что брокер допускает анонимный доступ, из отсутствия явного метода для задания пароля.

SDK также содержит следующие HTTP-методы обнаружения брокеров:

| Метод | Запрос |
| --- | --- |
| `HttpRequestManager.getDeviceHost` | GET `<HOST>enduser/mqttInfo/`, query `device_id` |
| `HttpRequestManager.getDeviceHostV2` | POST `<HOST>enduser/v2/mqttInfo/`, JSON `device_id`, содержащий массив идентификаторов |

Доказательства: `classes.dex`, `HttpRequestManager.getDeviceHost`, `getDeviceHostV2`, `ge.getHostUrl`, `ge.getHostUrlV2`.
Приложение использует метод V2, а не просто неиспользуемую точку входа SDK. Восстановленная цепочка вызовов такова:

```text
za1.B(deviceIds)
  → ab1.O(deviceIds, listener)
  → HttpRequestManager.getDeviceHostV2
  → POST <HOST>enduser/v2/mqttInfo/
  → ab1$c.onSuccess: response.data.mqttinfos[]
  → f71(each item)
  → za1$a: look up device by f71.deviceId
  → e01.b3 → bo.m → bn.m → bn.s → MxMqttClient
```

Тело запроса: `{"device_id":["<id>","<id>"]}`.
`za1.B` использует булев флаг in-flight, чтобы подавлять параллельные запросы. И callback успешного выполнения, и callback ошибки в `za1$a` сбрасывают этот флаг. Исключение при разборе JSON в `ab1$c.onSuccess` только выводит исключение в проверяемом методе, поэтому этот путь выполнения явно не сбрасывает флаг менеджера.

### Регион и окружение
Доказательства: `classes2.dex`, `mk1.w`, `a5.G`, `App.m`, `App.s`, `od`; `ab1.<init>`, `tj0.e`, `tj0.f`, `tj0.h`.

`mk1.w()` формирует конфигурацию, переданную через `bb1.w()`, в `ab1`. `a5.G(region)` сравнивает регион с `CN`, не учитывая регистр. `App.m()` возвращает выбранный приложением регион бэкенда; если он не задан, по умолчанию используется `UK`, при этом происходит переключение на `CN`, когда `App.h()` возвращает `CN`, и выбор сохраняется. Окружение берётся из `App.s()`. У `Development`, `Testing` и `Staging` есть явные ветки; остальные значения окружения попадают в ветку production.

Следующие базовые URL-адреса были восстановлены из констант в `mk1.w` с помощью операций декодирования строк в APK. Оба вложенных тега аутентификации AES-GCM прошли проверку при локальном декодировании. Это расшифровывает встроенные строки конфигурации, но не сетевой трафик и не приватные данные учетной записи.

| Окружение | `CN` бэкенд | Другой регион бэкенда |
| Разработка | `https://philipsapi.fogcloud.io/` | `https://philipsapi.fogcloud.io/` |
| Тестирование | `https://philipsapi-cn.fogcloud.io/` | `https://philipsapi-de.fogcloud.io/` |
| Staging | `https://airapi.fogcloud.io/` | `https://airapifr.fogcloud.io/` |
| Производственная ветка | `https://www.api.air.philips.com.cn/` | `https://www.api.air.philips.com/` |
| Ветка production | `https://www.api.air.philips.com.cn/` | `https://www.api.air.philips.com/` |

Это точные значения конфигурации APK, а не утверждение, что каждый сервис сейчас доступен. `ab1.<init>` задает хост SDK, секрет подписи приложения и любой сохраненный токен учетной записи из этой конфигурации. Идентификаторы приложений и секреты подписи также различаются в зависимости от ветки; их не следует путать с паролем пользователя, токеном учетной записи, секретом CoAP или идентификатором клиента MQTT.

### Фиксированные ID приложений и секреты подписи
Это общие константы приложения, встроенные в путь `mk1.w` этого APK, а не личные учетные данные, токены аккаунта или URL брокера. В таблице записан точный декодированный текст. Передайте в HMAC байты секрета в кодировке ASCII/UTF-8, включая его префикс `a_`. Не декодируйте из hex ID приложения и сам секрет. Для получения этих значений не читались ни аккаунт, ни действующая конфигурация.

| Бэкенд/окружение | App ID (`od.a`) | Секрет подписи (`od.b`) |
| CN / Разработка | `85de0a4ff14c11e8ac91f8cab81d2c1a` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| CN / Тестирование | `60ddc560960211e8b3a9066cf4d4679c` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| CN / Staging | `bae27e8698b111e9b4d90619fb770252` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| Ветка CN / Production | `9b6cb0e09c6b11e98cf8062e84275fee` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| Прочее / Разработка | `85de0a4ff14c11e8ac91f8cab81d2c1a` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| Прочее / Тестирование | `cf9ccc28c14811e892040afc02e5d660` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| Другое / Staging | `942a9e9498b211e9a50b02539fbc60ac` | `a_z6hq010n55mdtu7u234tbz3f4lbviktz` |
| Прочее / Производственная ветка | `9fd505fa9c7111e9a1e3061302926720` | `a_c57842684d0411f184bfacde48001122` |
| Другое / Производственная ветка | `9fd505fa9c7111e9a1e3061302926720` | `a_c57842684d0411f184bfacde48001122` |

Ветка CN назначает общий секрет до выбора окружения. Ветка не-CN назначает его отдельно для Development и Testing и использует отдельные секреты, показанные для Staging и production. Эта область действия важна: сопоставление только по суффиксу хоста или использование секрета по умолчанию из конструктора SDK не воспроизводит все ветки приложения.

### Получение токена учетной записи
Доказательства: `classes2.dex`, `ab1.J`, `ab1.F`, `mk1.b`, `ab1$k`, `xa1`; `classes.dex`, `HttpRequestManager.getTokenV2`, `HttpRequestManager$a.onSuccess`, `HMACSHA256Utils.sha256_HMAC`, `ge.getServerTimeUrl`, `ge.getTokenV2Url`, `fe.OkEncryptionPost`.

`ab1.J()` вызывает `getTokenV2(context, username, configuredAppId, callback)`.
`mk1.b()` передает имя пользователя как `PHILIPS:<account field b>`, когда у приложения есть запись учетной записи, или как `ahc:id=<App.e()>`, когда ее нет. Последний случай, согласно журналу ошибок `dn0$q`, соответствует пути анонимной учетной записи; обычный путь учетной записи определяется по `dn0$m`. Это не позволяет установить, как получить реальный идентификатор учетной записи Philips вне подсистемы учетных записей приложения.

SDK выполняет:

1. GET `<HOST>device/serverTime/`.
2. Прочитайте `timestamp2` из JSON, закодированного в ответе `data`.
3. Создайте JSON, содержащий `timestamp`, неэкранированный `username` и `app_id`.
4. Сформируйте текст для подписи в точно указанном порядке:

`app_id=<appId>&timestamp=<timestamp>&username=<urlEncodedUsername>`.
Кодировка имени пользователя - Java `URLEncoder.encode(username, "utf-8")`.

5. Вычислите HMAC-SHA256 этого текста в шестнадцатеричном виде в нижнем регистре, используя настроенное приложение

секрет. Вычислите второй HMAC-SHA256 в нижнем регистре в виде hex-строки от этой **hex-строки**, используя исходное имя пользователя в качестве ключа.

6. Отправьте JSON методом POST на `<HOST>enduser/v2/getToken/` со вторым результатом в

`Signature` заголовок.

`sha256_HMAC` принимает `(message, key)`. Вызовы `getBytes()` SDK используют кодировку платформы по умолчанию; явно заданная кодировка для URL-кодирования - UTF-8.
`OkEncryptionPost` - это имя метода; его проверяемое тело записывает JSON без дополнительного шифрования полезной нагрузки. Его непустой существующий токен, если он есть, также добавляется как `Authorization: jwt <token>`.

`xa1` принимает ответ, у которого `meta.code` равен нулю, и читает `data.enduser_id`, `data.token` и `data.ur_id`. `ab1$k.onSuccess` устанавливает новый токен в HTTP-клиенте, сохраняет сессию через `bb1.c` или обновляет её токен через `bb1.r` и вызывает обработчик запроса. Реализация `mk1` сохраняет эти данные в хранилище приложения `sb0`. `ab1.q()` очищает сессию в памяти и токен SDK.

Последующие GET/POST-запросы SDK, включая обнаружение брокера, используют `Authorization: jwt <token>`, если это настроено. `dn0.W0`, `dn0.i0` и `dn0.X0` вызывают `ab1.J`. После успешного обратного вызова входа продолжается инициализация списка устройств или сессии. Пароль в этот запрос токена Gaoda напрямую не передается. Более широкая процедура аутентификации Philips/OneID остается отдельной подсистемой и не описана в этом документе как восстановленный API входа.

### Граница обновления брокера
`ab1$c` не формирует и не подписывает WebSocket-URL. Он копирует `host`, `path`, `endpoint`, `client_id` и `device_id` из ответа сервера через `f71`.
`MxMqttClient` передает `host` в Paho без изменений. В восстановленной цепочке не встречаются ключ доступа AWS, подписчик SigV4, парсер срока действия URL или продление подписанного запроса.
Это подтверждает, что конфигурация брокера предоставляется сервером, но не определяет конкретный формат URI и не показывает, содержит ли возвращенный хост подпись.

Приложение обновляет информацию о брокере при проверках отключенного транспорта, как описано ниже. В этой цепочке оно не обновляет URI подключенного брокера по таймеру истечения срока действия. Точный URI, выданный сервером, и срок его действия требуют очищенного образца ответа сервера. Придумывать фиксированный хост брокера или схему подписи, сформированную клиентом, означало бы выйти за пределы имеющихся данных.

## Темы MQTT
Доказательства: `classes.dex`, `g71.a` по `g71.g`, `MxMqttClient.o`, `MxMqttClient$b.run`, `MxMqttClient$f.messageArrived`.
Здесь `<id>` - это идентификатор устройства, передаваемый в `MxMqttClient`.
Написание и регистр названий топиков ниже - это буквальные константы APK.

| Помощник | Тема | Использование в проверяемом клиенте |
| --- | --- | --- |
| `g71.f` | `$aws/things/<id>/shadow/get/#` | Подписаться после подключения; отписаться после успешного первоначального чтения. |
| `g71.a` | `$aws/things/<id>/shadow/update/accepted` | Подписаться. |
| `g71.e` | `$aws/things/<id>/shadow/update/rejected` | Подписаться. |
| `g71.b` | `Philips/<id>/ai-notice` | Подписка на уведомления ИИ и их распознавание. |
| `g71.d` | `$aws/things/<id>/shadow/get` | Публикация пустого сообщения MQTT для чтения состояния. |
| `g71.g` | `$aws/things/<id>/shadow/update` | Публикация управляющего payload. |
| `g71.g` | `$aws/things/<id>/shadow/update` | Публикация управляющего payload. |

`MxMqttClient.o` подписывается на четыре перечисленных фильтра подписки, публикует начальное пустое сообщение чтения состояний и запускает таймер. `n` планирует этот таймер немедленно и затем каждые 20 000 мс. Таймер проверяет подключение и публикует еще одно пустое чтение состояний, когда `isPublishGetDataTopic()` слушателя возвращает true. Слушатель приложения `bn$b` всегда возвращает true. Эти чтения не связаны с keepalive-механизмом протокола MQTT; в рассматриваемом методе connect явного переопределения keepalive не происходит.

Тесты входящих слушателей проверяют принятый топик чтения, префикс топика обновления и топик AI-уведомлений. Метод преобразует MQTT-сообщение напрямую в бин JSON-ответа и передает слушателю приложения обе формы: разобранную и исходную.
Тест обновления использует `contains`, поэтому он охватывает как принятые, так и отклоненные суффиксы. Однако один этот метод не подтверждает полной обработки отклоненных значений.

## Управление и полученное состояние
Доказательства: `classes.dex`, `MxMqttClient$b.run`, `com.gaoda.util.ControlUtils.getContent`, `MxMqttClient.m`; `classes2.dex`, `bn$b.onMessageArrived`.

Вызывающая сторона передает строку с JSON-объектом. `ControlUtils.getContent` оборачивает его в желаемое состояние в формате AWS shadow:

```json
{"state":{"desired":{"<model-specific-key>":"<value>"}}}
```

Издатель отправляет этот JSON как байты сообщения с QoS 1 и retained false в `$aws/things/<id>/shadow/update`. В этом проверенном пути публикации и приёма MQTT нет преобразования на уровне приложения: ни AES, ни Base64, ни дайджеста или подписи. Это отличается от локального зашифрованного формата кадров CoAP. Безопасность транспорта по-прежнему зависит от URI, переданного сервером, и от соединения.

`bn$b.onMessageArrived` обрабатывает необработанный JSON следующим образом:

- Свойство верхнего уровня `D0BJ80` или `eco` направляет выполнение по пути callback-функции notice.
- В противном случае он ищет объект верхнего уровня `state`.
- `state.desired` без `state.reported` вызывает callback команды.
- Другие объекты состояний используют путь обратного вызова для данных состояния.

Таким образом, ответ с желаемым состоянием автоматически не является подтверждением того, что устройство применило команду управления. Сообщаемые моделью значения, единицы измерения, принимаемые команды управления и время подтверждения по-прежнему требуют отдельной проверки.

## Переподключение и ограничения
Доказательства: `classes.dex`, `MxMqttClient.reConnect`, `disconnect`, `l`, `MxMqttClient$a.run`; `classes2.dex`, `bn$b.onConnectionLost`, `bn.h`.

Таймер MQTT сигнализирует о потере соединения, когда Paho отключён.
`MxMqttClient$e.connectionLost` также отменяет таймер и уведомляет слушателя.
Слушатель приложения `bn$b` сбрасывает свой статус соединения, вызывает `reConnect` для существующего клиента и передаёт информацию о потере соединения родительскому компоненту. `reConnect` вызывает `reconnect()` в Paho и запускает `MxMqttClient$c`, который каждые 500 мс опрашивает `isConnected()`. После подключения он повторно подписывается и возобновляет чтение состояний через `o`.
В этом цикле рабочего потока не видно ни тайм-аута опроса, ни флага отмены.
Callback `onFailure` действия подключения в исследуемом методе только записывает в лог.

Над Paho находится второй уровень восстановления:

```text
za1.D starts appliance connections and schedules za1$d
za1$d message 3 runs every 20,000 ms
  → za1.k gathers devices where e01.F2() is true
  → e01.F2 → combinedTransport.h → bn.h
  → za1.B requests fresh MQTT configuration
  → response → bn.m → bn.s creates a new MxMqttClient
```

`bn.h` запрашивает информацию, когда Paho отключён, за исключением случаев, когда статус равен one и текущая попытка подключения моложе 30 000 мс. `bn.s` устанавливает этот статус/время, отключает существующий клиент MQTT и создаёт новый с использованием последнего ответа сервера. `za1.o` останавливает периодическое сообщение менеджера и отключает его активные транспорты appliance. Это описывает способ на уровне приложения получить новые URL брокера, выданные сервером, после сбоя; этот способ не зависит от переподключения по старому URI Paho. Интервал тика составляет 20 секунд; он не гарантирует точный повтор через 30 секунд, а также не задаёт общего ограничения числа повторов и экспоненциальной задержки. Политика обработки сбоев HTTP/аккаунта помимо этих обратных вызовов не определена.

`disconnect()` отсоединяет обработчики событий и отменяет/очищает таймер MQTT.
`onPause()` вызывает `close()` при подключении; это отдельный метод жизненного цикла, а не признак корректной отписки или обновления истёкшего URL.

Очередь combined-транспорта - это `ArrayList<String>`, принадлежащая `bo`. Команды добавляются в очередь только тогда, когда ни один дочерний элемент не подключен. `bo.q` удаляет первый элемент и отправляет его через `bo.i`. Если соединение всё ещё отсутствует, эта отправка снова добавляет элемент в очередь. Один callback с данными состояния продвигает очередь на один элемент, и последующие callback-и состояния могут продолжать её опустошение. В проверенных методах `bo` не встречаются ограничение размера, сохранение на диск, срок действия, дедупликация или явная очистка очереди.
Сбой публикации уже выбранного транспорта только записывается в лог в воркере SDK. Команда не возвращается в эту очередь и не отправляется автоматически через другой транспорт. Это наблюдения за приложением, а не рекомендуемая семантика очереди для адаптера.

Незавершенная работа перед реализацией другого клиента:

Восстановить получение идентификатора учетной записи Philips/OneID при реализации облачной части

вход вне приложения; проверка срока действия учетной записи и восстановление после ошибок.

- Получить обезличенный реальный ответ брокера, чтобы установить схему URI и механизм подписи

параметры и срок действия, а не выводить их из Paho.

- Сопоставьте точные модели и версии прошивки для этого комбинированного транспорта и DA IoT.
- Получите очищенные фикстуры для discovery, состояний MQTT и безопасного управления.
- Проверить переход между локальным и облачным режимом, отклонение команд, повторное подключение и истечение срока сессии

и выключения с использованием авторизованного тестового устройства/учетной записи.

Здесь не заявляется ни о доступности облачных сервисов, ни об успешной работе локального резервного варианта, ни о совместимости с прошивкой, ни об исчерпывающей инвентаризации всего сетевого кода в APK.
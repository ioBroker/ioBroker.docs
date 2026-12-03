---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md
title: DA IoT REST API и идентификация устройства
hash: FTF2USL/NWIZNBk6nm3YMz6Lb0SNH/13hqoX1yJFR+w=
---
# Идентификация устройств и REST API DA IoT

Статическая инвентаризация по APK, из которого получены [источники и доказательства](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence), проверена 2026-10-26. Запросы не отправлялись. Это построители запросов и модели ответов SDK, а не публичный контракт сервиса и не проверенные ответы сервера. Аутентификация, выбор окружения и MQTT описаны в [облачных подключениях](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md); локальное provisioning - в [онбординге](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md).

## Соглашения о запросах

Все пути ниже добавляются к `FusionConfiguration.getArchPlatformBaseUrl...`:

```text
https://<configured platform REST host>/api/<tenant>
```

Производственные входные данные в этом артефакте: `prod.eu-da.iot.versuni.com`, тенант `da`; динамическая конфигурация может заменить хосты. Используйте её фактический результат, а не вычисляйте хост по модели. `ClientAuthenticationInterceptor` подписывает запросы токеном доступа аккаунта. Восстановление аутентификации описано в облачном справочнике.

`IoTServiceClient` формирует компоненты пути с помощью `HttpUrl.Builder.addPathSegment`, а параметры запроса с помощью `addQueryParameter`: кодируйте каждое значение, не склеивайте неэкранированные ID или коды. Тела JSON используют `StringKt.toRequestBodyWithJsonMediaType`; операции, названные «пустым POST» ниже, используют `RequestKt.EMPTY_REQUEST`. Операции DELETE используют стандартный для OkHttp DELETE с пустым телом. Точный медиатип пустого запроса здесь не установлен.

Ссылки на методы опускают суффикс имени, генерируемый Kotlin. Все методы API из таблиц конечных точек принадлежат `com.philips.cl.daconnect.iot.IoTServiceClient`, `classes2.dex`, если не указан другой источник. Имена полей ответа ниже сверены с аннотациями DEX Gson `SerializedName`, а не выведены из имён геттеров Java.

## Обнаружение уже сопряжённых устройств

| Метод                | Запрос                                                       | Результат, декодируемый SDK                             |
| -------------------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| `getUserDevices`     | `GET user/self/device`                                       | Массив верхнего уровня из `DeviceResponse`              |
| `getDevicesFromHome` | `GET home/{homeId}/device`                                   | Список устройств                                        |
| `updateDevice`       | `PATCH device/{deviceId}` с `{"friendlyName":"<name>"}`       | Завершение                                              |
| `deleteDevice`       | `DELETE device/{deviceId}?option=confirm` или `option=force` | Завершение; публикует `DeviceDeletedEvent` после успеха |
| `getDeviceUsers`     | `GET device/{deviceId}/users`                                | Пользователи устройства                                 |
| `updateDeviceUser`   | `PATCH device/{deviceId}/users/{userId}`                     | Тело обновления участника приведено ниже                |
| `removeDeviceUser`   | `DELETE device/{deviceId}/users/{userId}`                    | Завершение                                              |

`getUserDevices -> IoTServiceClient$m0 -> iot.u$b.onResponse` разбирает `DeviceResponse[]` напрямую; в этом декодере нет обёртки `data`. Синтетическая структура, только со значениями-заглушками:

```json
[
  {
    "id": "<platform-device-id>",
    "homeId": "<home-id>",
    "localCredentials": "<private-runtime-value>",
    "macAddress": "<device-mac>",
    "thingName": "<mqtt-thing-name>",
    "ctn": "<model-ctn>",
    "friendlyName": "<user-name>",
    "isOwner": true,
    "role": "OWNER"
  }
]
```

| Поле               | Декодируемый тип и назначение                                                          |
| ------------------ | -------------------------------------------------------------------------------------- |
| `id`               | Строка; платформа `DeviceId`, используется в путях REST для устройств                  |
| `homeId`           | Строка, допускающая null; сопоставляется с необязательным `HomeId`                     |
| `thingName`        | Строка; отдельный `ThingName`, используется в темах MQTT                               |
| `localCredentials` | Строка в модели ответа; приватные данные, а не фиксированный секрет протокола          |
| `macAddress`       | Строка; доступна в информации для локального управления                                |
| `ctn`              | Строка; идентификатор модели или продукта                                              |
| `friendlyName`     | Строка; имя устройства, заданное пользователем                                         |
| `isOwner`          | Логическое значение (Boolean) в модели сетевого ответа                                 |
| `role`             | Сериализованное перечисление `OWNER` или `USER`; используется маппером доменной модели |

`iot.mappers.h.toDomainModel` сопоставляет `id` и `thingName` независимо. Для построения доменного `Device.myMemberRole` используется `role`, а не `isOwner`. `Device.getRemoteControlInfo` сохраняет оба идентификатора; REST-чтения shadow используют `deviceId`, MQTT использует `thingName`. `Device.getLocalControlInfo` использует ID устройства и MAC-адрес. Не подставляйте CTN, MAC-адрес, ID приглашения или ID заявки на сопряжение вместо любого из удалённых идентификаторов.

Обе перегрузки `device(...)` выполняют локальный поиск по результату `getUserDevices` с помощью `mapOptional`; они не задают отдельную конечную точку подробной информации `GET device/{id}`. `device(LocalDeviceInfo)`, `canControlDevice` и `isOwner` основаны на поиске устройства и информации о роли.

## Provisioning и сопряжение с аккаунтом

| Метод                             | Запрос                                                                      | Декодируемый ответ                     |
| --------------------------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| `getDeviceProvisionConfiguration` | `GET provision-configuration/{model}`                                       | `DeviceProvisionConfigurationResponse` |
| `createTemporaryProvisionClaim`   | Пустой `POST provisioning-templates/{templateName}/provisioning-claim`      | `TemporaryProvisionClaimResponse`      |
| `createPairingClaim`              | `POST user/self/pairing-claim`, `{"claimCertificateId":"<certificate-id>"}` | `PairingClaimResponse`                 |
| `getPairingClaimState`            | `GET user/self/pairing-claim/{claimId}`                                     | `PairingClaimStateResponse`            |

Поля конфигурации provisioning:

```json
{
  "defaultWifiProvisionType": "BLE",
  "minFirmwareVersion": "<minimum-version>",
  "provisionTemplateName": "<template>",
  "provisionType": "CLAIM",
  "supportedWifiProvisionTypeDetails": {
    "ap": {"searchConfig": {"ssidPrefix": "<prefix>"}},
    "ble": {"searchConfig": {"namePrefix": "<prefix>"}}
  }
}
```

Это иллюстрация полей, а не утверждение, что оба транспорта возвращаются для каждого устройства. Сериализованные перечисления: `AP` / `BLE` и `CLAIM` / `TRUSTED_USER`. Поле BLE в протоколе называется в единственном числе `namePrefix`; маппер `iot.mappers.a` оборачивает его в доменный список `namePrefixes`. Не отправляйте в API имя поля доменного списка.

Структура ответа с временным сертификатом:

```json
{
  "certificateId": "<id>",
  "certificatePem": "<certificate-pem>",
  "expiration": 0,
  "keyPair": {"PrivateKey": "<private-key-pem>", "PublicKey": "<public-key-pem>"}
}
```

`expiration` декодируется как `BigDecimal`; единица измерения времени этой моделью не установлена. `PrivateKey` и `PublicKey` пишутся с заглавной буквы. Значения сертификатов и ключей являются учётными данными времени выполнения; их никогда не следует подставлять как литералы в фикстуры или записывать в логи. В [справочнике по онбордингу](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md) описано, как они попадают в устройство.

Поля создания сопряжения: `id`, `thingName`, `status`. Поля статуса сопряжения: `thingName`, `status`, `deviceId`; не предполагайте, что ответ на заявку уже содержит ID устройства платформы. Строковые значения статуса в протоколе: `PENDING`, `ACTIVE`, `FAILED`, `DELETED` (аннотации `StatusResponse`).

`pollActivePairingClaim` сразу считывает статус и повторяет запрос, пока `PENDING`, с постоянной задержкой в три секунды. Применяется общий таймаут, заданный вызывающей стороной. `IoTServiceClient$s0` обрабатывает конечный статус: `ACTIVE` возвращает результат; `FAILED` выбрасывает `CLOUD_PAIRING_CLAIM_FAILED`; `DELETED` выбрасывает `CLOUD_PAIRING_CLAIM_DELETED`; таймаут приводит к выбросу `CLOUD_PAIRING_CLAIM_ACTIVE_PAIRING_STATE_TIMEOUT`. Ошибки запросов к платформе преобразуются в `CLOUD_GET_PAIRING_CLAIM_STATUS_UPDATE_FAILED`. `subscribeToActivePairingClaimState` отбрасывает возвращенный объект; `subscribeToDeviceActive` извлекает `deviceId` и завершается ошибкой `CLOUD_PAIRING_CLAIM_FAILED`, если его нет. Эти названия описывают опрос REST, а не подписку MQTT.

Признаками использования в приложении служат вызовы `io.airmatters.philips.daconnect.PDAProvisioning` методов конфигурации провижининга и временной привязки, а затем вызов `createPairingClaim` его рабочим процессом `$f`. Наличие эндпоинта провижининга само по себе не доказывает, что каждое устройство использует именно этот тип провижининга или что повторная привязка идемпотентна.

## Дома и совместное использование

| Метод                        | Запрос                                   | Тело/запрос                   |
| ---------------------------- | ---------------------------------------- | ----------------------------- |
| `getUserHomes`               | `GET user/self/home`                     | Никто                         |
| `createHome`                 | `POST user/self/home`                    | `HomeInfo` JSON               |
| `updateHome`                 | `PUT home/{homeId}`                      | `HomeInfo` JSON               |
| `deleteHome`                 | `DELETE home/{homeId}`                   | Никто                         |
| `attachDeviceToHome`         | `POST home/{homeId}/device`              | `{"deviceId":"<device-id>"}`  |
| `detachDeviceFromHome`       | `DELETE home/{homeId}/device/{deviceId}` | Никто                         |
| `getHomeMembers`             | `GET home/{homeId}/member`               | Никто                         |
| `updateHomeMember`           | `PATCH home/{homeId}/member/{memberId}`  | JSON обновления участника     |
| `deleteHomeMember`           | `DELETE home/{homeId}/member/{memberId}` | Никто                         |
| `createHomeInvitation`       | `POST home/{homeId}/share`               | `{"nickname":"<nickname>"}`   |
| `getActiveHomeInvitations`   | `GET home/{homeId}/share`                | Никто                         |
| `acceptHomeInvitation`       | Пустое `POST home/{homeId}/member`       | Запрос `code`, `invitationId` |
| `createDeviceInvitation`     | `POST device/{deviceId}/share`           | `{"nickname":"<nickname>"}`   |
| `getActiveDeviceInvitations` | `GET device/{deviceId}/share`            | Никто                         |
| `acceptDeviceInvitation`     | Пустое `POST device/{deviceId}/accept`   | Запрос `code`, `invitationId` |

`HomeInfo` содержит `country`, `locale`, `name`, `timezone`, `nickname`. Он сериализуется напрямую через Gson, без обертки. `HomeResponse` содержит `country`, `id`, `locale`, `name`, `timezone`, `isOwner`, `role`. `HomeInvitationResponse` содержит `id`, `code`, `homeId`, `nickname`, `expiresAt`; `DeviceInvitationResponse` использует `deviceId` вместо `homeId`. Оба поля срока действия имеют тип Java `long`; единица измерения и принудительное исполнение на сервере не проверены.

Поля обновления участника: `nickname` и `role`; запрос напрямую сериализует `MemberUpdateParams`. В запросе используется доменное перечисление `ResourceMemberRole`, объявленные константы которого: `OWNER`, `USER`, без аннотаций переименования полей. При стандартной сериализации перечислений Gson они дают одинаковые строки в верхнем регистре; пользовательский адаптер перечисления здесь не установлен. Идентификатор пользователя устройства в ответе имеет JSON-ключ `userId`, хотя поле Java называется `id`. Идентификатор участника дома - это JSON `id`. Оба включают `name`, `nickname`, `isOwner`, `role`, `me`. Принятые приглашения к ресурсам публикуют `ResourceAcceptedEvent` после завершения.

Вызовы из приложения включают `q7.J -> createDeviceInvitation`, `DeviceShareDelegate.d` и `MujiDevActivity.D2 -> acceptDeviceInvitation`, а также `MujiDevActivity.L2 -> getActiveDeviceInvitations`. Операции с домами остаются возможностями SDK в проверенном инвентаре прямых вызывающих. Эти эндпоинты могут менять владение, участие или ресурсы учетной записи. Их инвентарь - статическое свидетельство, а не разрешение на их использование. Использование в приложении нужно устанавливать для каждой функции отдельно; SDK включает функциональность, выходящую за рамки наблюдаемого потока управления очистителем воздуха.

## Расписания устройств

| Метод                      | Запрос                                           | Результат         |
| -------------------------- | ------------------------------------------------ | ----------------- |
| `getDeviceTaskSchedules`   | `GET device/{deviceId}/schedule`                 | Список расписаний |
| `createDeviceTaskSchedule` | `POST device/{deviceId}/schedule`                | Расписание        |
| `updateDeviceTaskSchedule` | `PUT device/{deviceId}/schedule/{scheduleId}`    | Завершение        |
| `deleteDeviceTaskSchedule` | `DELETE device/{deviceId}/schedule/{scheduleId}` | Завершение        |

Построители создания/обновления (`iot.mappers.g`, `iot.mappers.x`) формируют одинаковые ключи тела:

```json
{
  "friendlyName": "<schedule-name>",
  "startTime": "<schedule-time-string>",
  "configuration": {
    "runWhenOffline": false,
    "standbyTask": false,
    "enabled": true
  },
  "taskCommand": {"<model-property>": "<value>"},
  "portName": "<port>"
}
```

`TaskScheduleResponse` содержит эти поля плюс `id`. Доменные имена SDK отличаются: `name -> friendlyName`, `scheduledTime -> startTime`, `command -> taskCommand`. Особенно важно, что `standbyTask = !requireWakeUp` в обоих мапперах запроса; маппер ответа инвертирует это логическое значение. Отсутствующее значение `portName` в ответе по умолчанию принимает значение `Control` в `iot.mappers.x`. API принимает строку для `startTime`; её грамматика, часовой пояс и семантика повторения этими построителями не установлены. Карта команд специфична для модели и не является универсальным контрактом D-кодов. Класс приложения `br1` вызывает все четыре операции с расписаниями; они используются приложением, а не являются просто неиспользуемыми методами SDK.

## Возможности, миграция и вспомогательные API

| Метод                           | Запрос                                                                               | Тело/результат                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `getDeviceCapabilities`         | `GET device/{deviceId}/capabilities?proposition={ctn}&version={hostFirmwareVersion}` | Декодер SDK ориентирован на JSON-строку (`iot.l$b`); не предполагайте схему простого объекта |
| `getDeviceOTAJobs`              | `GET device/{deviceId}/jobs`                                                         | Модель заданий OTA устройства                                                                |
| `getDeviceMigration`            | `GET user/self/device-migration?ctn={ctn1}&ctn={ctn2}`                               | Повторяющийся параметр запроса, по одному на каждый входной CTN                              |
| `migrate`                       | `POST user/self/device-migration`                                                    | `DeviceMigrationRequest` ниже                                                                |
| `currentUser`                   | `GET user/self`                                                                      | Модель пользователя (`id`, `name`)                                                           |
| `updateUser`                    | `PATCH user/self`                                                                    | `{"name":"<username>"}`; аннотация wire переименовывает `username`                           |
| `convertTimeZone`               | `GET timezone/convert?inputtzFmt={format}&desttzFmt={format}&value={timezone}`       | Результат преобразования; значения перечисления формата требуют отдельной трассировки        |
| `enableExternalControlService`  | `POST control/link/{deviceId}`                                                       | `{"skillId":"<id>","service":"<service>","ports":["<port-name>"]}`                           |
| `disableExternalControlService` | `DELETE control/link/{deviceId}/{service}/{skillId}`                                 | Завершение                                                                                   |

Тело миграции содержит точные поля `sourceAppId`, `deviceIds` (массив строк platform ID), необязательное поле `homeId`. `iot.mappers.d` сопоставляет `Application.appId` с `sourceAppId`. Модели ответа миграции включают `application: {"appId":"<id>"}` и `devices` (список ответов устройств). Запрос чтения миграции добавляет один query-параметр на каждый CTN. Построитель запроса записи миграции перебирает пустой список CTN, поэтому проверенный метод `migrate` не добавляет query-параметров CTN.

`DeviceOTAJobResponse` содержит `deviceId`, `jobs`; каждый `OTAJobResponse` содержит `executionNumber` (integer), `jobId`, `lastUpdatedAt`, `queuedAt` (строки). Это раскрывает информацию о задачах, а не проверенный API запуска обновления прошивки. `ControlServiceRequest` сериализует объекты портов как список их строковых `portName`, а не как карты свойств.

Приложение `aj1` вызывает `updateDevice` и `convertTimeZone`; `mj1.F` вызывает `getUserDevices`, `mj1.q` вызывает `deleteDevice`, `mj1.s` вызывает `currentUser`, а `mj1$f.b` вызывает `removeDeviceUser`. Эндпоинты в этом разделе в остальном остаются возможностями SDK, если не прослежен конкретный вызов из приложения. Не отождествляйте доступность в SDK с функцией, включённой для AC0651, поддерживаемым сторонним клиентом или разрешением, предоставленным конкретной учётной записи.

## Обработка ошибок и граница независимого клиента

Модели сетевых ответов включают `ErrorResponse` с целочисленным `code` и строковым `message`. `iot.u$b` различает ошибки сетевого ввода-вывода (код SDK 1002, HTTP-статус -1), исключения разбора (1001), отсутствие обязательных данных (1000) и неуспешные HTTP-ответы, которые разбирает `CallKt.parseErrorResponse`. Массивы передаются через свою ветку обработки массивов; это не доказывает полноту элементов и не подтверждает наличие серверного валидатора схемы. Проверяйте недоверенные ответы явно в новом клиенте.

Минимальный клиент для уже сопряжённого устройства требует аутентификации учётной записи, динамической конфигурации, перечисления устройств, сохранения обоих ID, установления подписи и сессии MQTT, портов, специфичных для модели, и безопасного обновления токена. Дома, совместный доступ, записи расписания, удаление, миграция и первичная настройка (provisioning) - отдельные возможности; ни одна из них не нужна только для чтения уже сопряжённого очистителя.

Нерешённые вопросы: живые фикстуры ответов и права учётных записей; пагинация и ограничения частоты запросов; точные байты пустого POST; единицы измерения и формат времени и срока действия; формат содержимого capability за пределами декодера строк; идемпотентность и безопасность повторов для записей; правила выбора миграции; маршрутизация учётной записи и региона во время выполнения; принятие прошивки устройством. Из этой инвентаризации не следует никакого утверждения о совместимости со средой выполнения, учётной записью или устройством.

## Доказательства воспроизведения

Все перечисленные выше классы взяты из `classes2.dex` зафиксированного APK. Локальные рабочие артефакты, исключённые из рантайм-зависимостей протокола:

- `tmp/apk-onboarding-analysis/com_philips_cl_daconnect_iot_IoTServiceClient.txt`: полные построители запросов и опрос.
- Тот же каталог, `com_philips_cl_daconnect_iot_response_*.txt`, `..._mappers_*.txt` и основные `Device`: дизассемблирование для сопоставления моделей и создания полезной нагрузки.
- `tmp/apk-rest-analysis/schema.py` / `schema.txt`: типы полей и точные аннотации полей и перечислений Gson, извлечённые с помощью Androguard.
- `tmp/apk-rest-analysis/callers.py` / `callers.txt`: прямые вызовы `DaIoTServiceClient` извне SDK во всех трёх файлах DEX.

Валидация представляет собой статическую перекрёстную проверку построителей, аннотаций, целевых объектов декодера и вызывающих сторон. Эти артефакты не содержат захваченных токенов учётных записей, живых ответов устройств или результатов выполнения запросов.
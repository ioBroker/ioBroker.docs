---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md
title: Справочник по wire-протоколу provisioning Espressif
hash: nJx5HQUkKIhSBLa9zB6D/4oSEHWZcDXxmsgMxqEYo/4=
---
# Справочник по протоколу provisioning Espressif

Дополнение к [подключениям при onboarding](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md). Источником служит тот же предоставленный APK, указанный в [подключениях устройств](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md), статически проанализированный 2026-10-26. Это восстановленные проводные контракты и поведение APK, а не подтверждение проверенной совместимости с оборудованием.

## Кодировка и конечные точки

`proto-ver` обменивается JSON с версией и возможностями. `ESPDevice$14` отправляет ASCII-строку `ESP` через транспорт. `ESPDevice.initSession` считывает `prov.ver` и `prov.sec_ver` из возвращенного JSON. Последнее выбирает схему безопасности 0, 1 или 2, как описано в справочнике по onboarding.

`prov-session` обменивается **незашифрованными protobuf-конвертами сеанса**. Встроенные поля проверки сами могут содержать зашифрованные байты. После установки сеанса запросы `prov-config`, `prov-scan` и Philips `da-iot-service` проходят через `Session.sendDataToDevice` и его шифр безопасности; `Session$2.onSuccess` расшифровывает ответы перед разбором. Заголовка фрагмента Philips FF/length вокруг `prov-session`, `prov-config` или `prov-scan` нет. Этот заголовок относится только к пользовательской конечной точке Philips.

В таблицах ниже описано каждое поле в сгенерированных сообщениях APK. Обозначения: `number name:type`; `bytes` и вложенные сообщения используют тип проводного формата protobuf 2, `string` - UTF-8 тип 2, перечисления, логические значения и целые числа - тип 0. Отрицательный `int32` использует обычное варинт-кодирование protobuf, а не zigzag. Поля, не перечисленные здесь, в этих дескрипторах сообщений не определены. Обычные значения по умолчанию proto3 можно опускать, но явно выбранное пустое командное сообщение все равно имеет тег с длиной и нулевую длину.

## Сессионные protobuf-сообщения

Имена сгенерированных классов используют `espressif.<family>$<message>`.

| Сорт                  | Поля                                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Session$SessionData` | `2 sec_ver:SecScheme`; oneof `10 sec0:Sec0Payload`, `11 sec1:Sec1Payload`, `12 sec2:Sec2Payload`                        |
| `Sec0$Sec0Payload`    | `1 msg:Sec0Msg`; oneof `20 sc:S0SessionCmd`, `21 sr:S0SessionResp`                                                      |
| `Sec0$S0SessionCmd`   | Пустой                                                                                                                  |
| `Sec0$S0SessionResp`  | `1 status:Status`                                                                                                       |
| `Sec1$Sec1Payload`    | `1 msg:Sec1Msg`; oneof `20 sc0:SessionCmd0`, `21 sr0:SessionResp0`, `22 sc1:SessionCmd1`, `23 sr1:SessionResp1`         |
| `Sec1$SessionCmd0`    | `1 client_pubkey:bytes`                                                                                                 |
| `Sec1$SessionResp0`   | `1 status:Status`, `2 device_pubkey:bytes`, `3 device_random:bytes`                                                     |
| `Sec1$SessionCmd1`    | `2 client_verify_data:bytes`                                                                                            |
| `Sec1$SessionResp1`   | `1 status:Status`, `3 device_verify_data:bytes`                                                                         |
| `Sec2$Sec2Payload`    | `1 msg:Sec2Msg`; oneof `20 sc0:S2SessionCmd0`, `21 sr0:S2SessionResp0`, `22 sc1:S2SessionCmd1`, `23 sr1:S2SessionResp1` |
| `Sec2$S2SessionCmd0`  | `1 client_username:bytes`, `2 client_pubkey:bytes`                                                                      |
| `Sec2$S2SessionResp0` | `1 status:Status`, `2 device_pubkey:bytes`, `3 device_salt:bytes`                                                       |
| `Sec2$S2SessionCmd1`  | `1 client_proof:bytes`                                                                                                  |
| `Sec2$S2SessionResp1` | `1 status:Status`, `2 device_proof:bytes`, `3 device_nonce:bytes`                                                       |

| Перечисление / класс APK | Числовые значения                                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| SecScheme / `i92`        | 0 SecScheme0, 1 SecScheme1, 2 SecScheme2                                                                                              |
| Sec0Msg / `j62`          | 0 S0\_Session\_Command, 1 S0\_Session\_Response                                                                                       |
| Sec1Msg / `l62`          | 0 Session\_Command0, 1 Session\_Response0, 2 Session\_Command1, 3 Session\_Response1                                                  |
| Sec2Msg / `n62`          | 0 S2Session\_Command0, 1 S2Session\_Response0, 2 S2Session\_Command1, 3 S2Session\_Response1                                          |
| Status / `ir`            | 0 Success, 1 InvalidSecScheme, 2 InvalidProto, 3 TooManySessions, 4 InvalidArgument, 5 InternalError, 6 CryptoError, 7 InvalidSession |

Security0 отправляет SecScheme0/Sec0Payload/sc, получает sr, после чего оставляет байты приложения без изменений. Синтетический полный запрос: `52 03 A2 01 00` (схема и перечисления сообщения равны своим нулевым значениям по умолчанию).

## Рукопожатие и порядок шифрования Security1

Доказательство: `Security1.getStep0Request/getStep1Request`, `processStep0Response/processStep1Response`, `encrypt/decrypt` и `lw2`.

1. Сгенерируйте новый 32-байтовый закрытый ключ Curve25519 `a` и открытый ключ `A`. Отправьте SessionData `sec_ver=1`, `sec1.msg=0`, `sec1.sc0.client_pubkey=A`.
2. Получите `sec1.sr0.device_pubkey=B` и `device_random=IV`. Оба открытых ключа представлены в виде необработанных 32 байт Curve25519, а не в PEM или hex. Вычислите `shared = X25519(a, B)`.
3. Если подтверждение владения (proof of possession) не пустое, замените `shared` на `shared XOR SHA256(proofOfPossession.getBytes())`. Конструктор использует для этого кодировку строк Android по умолчанию. Пустое подтверждение не добавляет хэш из нулевых байтов или пустой строки.
4. Инициализируйте **один** шифр AES-256-CTR с этим 32-байтовым ключом и случайным значением устройства в качестве IV (`AES/CTR/NoPadding`, режим шифрования). Зашифруйте `B` с помощью `cipher.update`: эти 32 байта - `client_verify_data`.
5. Отправьте SessionData `sec_ver=1`, `sec1.msg=2`, `sec1.sc1.client_verify_data=<ciphertext>`.
6. Получите `sec1.sr1.device_verify_data`, пропустите его через следующий `update` того же шифра и убедитесь, что он равен `A`.
7. Продолжайте использовать **тот же продвигающийся поток CTR** для шифрования запросов приложения и расшифровки ответов в фактическом порядке обмена. Ни один из методов не переинициализирует шифр и не добавляет новый IV в начало.

`Session.init` рекурсивно отправляет вывод `getNextRequestInSession` в `prov-session`; нулевой следующий запрос означает, что установка завершена. Код использует один шифр для обоих направлений, поэтому независимые счетчики передачи и приема, которые сбрасываются при первом сообщении приложения или при параллельных запросах, не воспроизвели бы поведение этого клиента.

Вспомогательная функция закрытого ключа выполняет клэмпинг скаляра для X25519 и использует базовую точку 9. Общий ключ и IV устанавливаются во время выполнения; в этом пути нет фиксированного AES-ключа Security1. Обработка сбоев аутентификации и ошибок требует независимой проверки реализации: некоторые исключения при разборе и криптографических операциях в исследованном SDK записываются в журнал, а не последовательно передаются дальше.

## Security2: SRP и GCM в реализации данного APK

Подтверждающие данные: `Security2`, `SRP6ClientSession.step2_for_client_evidence`,
`XRoutineWithUserIdentity`, `ClientSRP6Routines`, `SRP6Routines`,
`BigIntegerUtils` и `SRP6CryptoParams`.

1. Конструктор вызывает SRP `step1(username, password)`; в качестве пароля используется настроенное доказательство владения (proof of possession). SRP использует группу на 3072 бита, генератор **5** и SHA-512.
2. Отправляются `sec_ver=2`, `sec2.msg=0`,
   `sc0.client_username=username.getBytes()` и
   `sc0.client_pubkey=A`, где `A=g^a mod N`.
3. Получаются `sr0.device_pubkey=B` и `device_salt`. Проверяется `B mod N != 0`; вычисляются общий ключ SRP и клиентское доказательство `M1`.
4. Отправляются `sec2.msg=2`, `sc1.client_proof=M1`.
5. Получаются `sr1.device_proof=M2` и `device_nonce`. `step3` сравнивает серверное доказательство; AES-ключ становится первыми 32 байтами беззнаковой сериализованной формы общего ключа SRP `K`.

Точные байтовые вычисления, используемые стандартными процедурами:

```text
H = SHA512
U(n) = unsigned big-endian integer bytes without leading zero bytes
PAD(n) = U(n) left-padded with zeroes to 384 bytes
I = UTF-8 username; P = UTF-8 password
s = U(unsigned_integer(device_salt))
k = unsigned_integer(H(PAD(N) || PAD(g)))
u = unsigned_integer(H(PAD(A) || PAD(B)))
x = unsigned_integer(H(s || H(I || ASCII(":") || P)))
S = (B - k * g^x)^(a + u*x) mod N
K = unsigned_integer(H(U(S)))
M1 = H((H(U(N)) XOR H(PAD(g))) || H(I) || s || U(A) || U(B) || U(K))
M2 = H(U(A) || U(unsigned_integer(M1)) || U(K))
```

Клиент передает доказательства после сериализации беззнаковых целых, поэтому ведущий нулевой байт хеша может исчезнуть. Соль аналогичным образом преобразуется в беззнаковое целое и сериализуется повторно на этом пути. Эти детали важны при выборе универсальной реализации SRP. `N` - это 3072-битный модуль, встроенный в `SRP6CryptoParams.N_3072`, воспроизведенный ниже.

```text
FFFFFFFFFFFFFFFFC90FDAA22168C234C4C6628B80DC1CD129024E088A67CC74
020BBEA63B139B22514A08798E3404DDEF9519B3CD3A431B302B0A6DF25F1437
4FE1356D6D51C245E485B576625E7EC6F44C42E9A637ED6B0BFF5CB6F406B7ED
EE386BFB5A899FA5AE9F24117C4B1FE649286651ECE45B3DC2007CB8A163BF05
98DA48361C55D39A69163FA8FD24CF5F83655D23DCA3AD961C62F356208552BB
9ED529077096966D670C354E4ABC9804F1746C08CA18217C32905E462E36CE3B
E39E772C180E86039B2783A2EC07A28FB5C55DF06F4C52C9DE2BCBF695581718
3995497CEA956AE515D2261898FA051015728E5A8AAAC42DAD33170D04507A33
A85521ABDF1CBA64ECFB850458DBEF0A8AEA71575D060C7DB3970F85A6E1E4C7
ABF5AE8CDB0933D71E8C94E04A25619DCEE3D2261AD2EE6BF12FFA06D98A0864
D87602733EC86A64521F2B18177B200CBBE117577A615D6C770988C0BAD946E2
08E24FA074E5AB3143DB5BFCE0FD108E4B82D120A93AD2CAFFFFFFFFFFFFFFFF
```

Для каждой операции шифрования и расшифровки `Security2` создает AES-ключ из этих первых 32 байт и `IvParameterSpec` из сохраненного `device_nonce`, повторно инициализирует `AES/GCM/NoPadding`, затем вызывает `doFinal`. Метод содержит **никакого инкремента nonce, никакого передаваемого префикса nonce, никакого AAD и никакой явной установки длины тега**. Он возвращает вывод GCM провайдера напрямую; при расшифровке этот вывод напрямую передается в `doFinal`. Длина тега в провайдере Android, принятие nonce и то, поддерживают ли реальные выбранные устройства именно эту ветку, остаются непроверенными. Не подменяйте это выведенным протоколом на основе счетчика nonce и не описывайте поведение данного APK как рекомендованную схему шифрования.

## Protobuf-структуры конфигурации Wi-Fi

| Сорт                               | Поля                                                                                                                                                                                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `WifiConfig$WiFiConfigPayload`     | `1 msg:ConfigMsg`; oneof `10 cmd_get_status:CmdGetStatus`, `11 resp_get_status:RespGetStatus`, `12 cmd_set_config:CmdSetConfig`, `13 resp_set_config:RespSetConfig`, `14 cmd_apply_config:CmdApplyConfig`, `15 resp_apply_config:RespApplyConfig` |
| `WifiConfig$CmdGetStatus`          | Пустой                                                                                                                                                                                                                                            |
| `WifiConfig$CmdSetConfig`          | `1 ssid:bytes`, `2 passphrase:bytes`, `3 bssid:bytes`, `4 channel:int32`                                                                                                                                                                          |
| `WifiConfig$CmdApplyConfig`        | Пустой                                                                                                                                                                                                                                            |
| `WifiConfig$RespSetConfig`         | `1 status:Status`                                                                                                                                                                                                                                 |
| `WifiConfig$RespApplyConfig`       | `1 status:Status`                                                                                                                                                                                                                                 |
| `WifiConfig$RespGetStatus`         | `1 status:Status`, `2 sta_state:WifiStationState`; oneof `10 fail_reason:WifiConnectFailedReason`, `11 connected:WifiConnectedState`                                                                                                              |
| `WifiConstants$WifiConnectedState` | `1 ip4_addr:string`, `2 auth_mode:WifiAuthMode`, `3 ssid:bytes`, `4 bssid:bytes`, `5 channel:int32`                                                                                                                                               |

| Перечисление / класс APK        | Числовые значения                                                                                                             |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| ConfigMsg / `at2`               | 0 TypeCmdGetStatus, 1 TypeRespGetStatus, 2 TypeCmdSetConfig, 3 TypeRespSetConfig, 4 TypeCmdApplyConfig, 5 TypeRespApplyConfig |
| WifiStationState / `ft2`        | 0 Connected, 1 Connecting, 2 Disconnected, 3 ConnectionFailed                                                                 |
| WifiConnectFailedReason / `et2` | 0 AuthError, 1 NetworkNotFound                                                                                                |
| WifiAuthMode / `dt2`            | 0 Open, 1 WEP, 2 WPA\_PSK, 3 WPA2\_PSK, 4 WPA\_WPA2\_PSK, 5 WPA2\_ENTERPRISE, 6 WPA3\_PSK, 7 WPA2\_WPA3\_PSK                  |

`ESPDevice.sendWiFiConfig` формирует запрос set-config из байтов SSID и пароля, затем `applyWiFiConfig` применяет его, а `pollForWifiConnectionStatus` запрашивает статус. Синтетический открытый текст приложения: get-status `52 00`; apply-config `08 04 72 00`. Эти байты должны пройти через выбранный сеансовый шифр до вызова транспорта `prov-config`. Дополнительные поля BSSID и канала в схеме не доказывают, что интерфейс Philips их передает.

## Protobuf-структуры сканирования Wi-Fi

| Сорт                       | Поля                                                                                                                                                                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `WifiScan$WiFiScanPayload` | `1 msg:ScanMsg`, `2 status:Status`; oneof `10 cmd_scan_start:CmdScanStart`, `11 resp_scan_start:RespScanStart`, `12 cmd_scan_status:CmdScanStatus`, `13 resp_scan_status:RespScanStatus`, `14 cmd_scan_result:CmdScanResult`, `15 resp_scan_result:RespScanResult` |
| `WifiScan$CmdScanStart`    | `1 blocking:bool`, `2 passive:bool`, `3 group_channels:uint32`, `4 period_ms:uint32`                                                                                                                                                                               |
| `WifiScan$RespScanStart`   | Пустой                                                                                                                                                                                                                                                             |
| `WifiScan$CmdScanStatus`   | Пустой                                                                                                                                                                                                                                                             |
| `WifiScan$RespScanStatus`  | `1 scan_finished:bool`, `2 result_count:uint32`                                                                                                                                                                                                                    |
| `WifiScan$CmdScanResult`   | `1 start_index:uint32`, `2 count:uint32`                                                                                                                                                                                                                           |
| `WifiScan$RespScanResult`  | `1 entries:repeated_WiFiScanResult`                                                                                                                                                                                                                                |
| `WifiScan$WiFiScanResult`  | `1 ssid:bytes`, `2 channel:uint32`, `3 rssi:int32`, `4 bssid:bytes`, `5 auth:WifiAuthMode`                                                                                                                                                                         |

ScanMsg / APK `ht2`: 0 TypeCmdScanStart, 1 TypeRespScanStart,
2 TypeCmdScanStatus, 3 TypeRespScanStatus, 4 TypeCmdScanResult,
5 TypeRespScanResult. Перечисления статуса и аутентификации общие с приведенными выше.

`ESPDevice.startNetworkScan`, `getFullWiFiList`, `getWiFiScanList` и их функции обратного вызова для ответов реализуют постраничную передачу start/status/result через `prov-scan`. Синтетический открытый текст запроса статуса: `08 02 62 00`. В этом анализе не выполнялись живое сканирование, проверка граничного случая кодирования локали и SSID, тестовый вектор SRP или сравнение с криптопровайдером Android.
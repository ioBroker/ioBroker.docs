---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md
title: Восстановление аутентификации Home.ID / OneID
hash: G9SgoCKvhqG3zCR3r9fYrUSlr7s3x04vsKbB6M8vgHI=
---
# Реконструкция аутентификации Home.ID / OneID

Статическая спецификация для APK HomeCare 3.19.0 (112), выявленного в [инвентаризации](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence) и проверенного 2026-10-26. Это дополняет [подключения к облаку DA](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md). Реконструкция ниже является статическим свидетельством. Более поздние авторизованные проверки во время выполнения завершили вход в аккаунт, обмен токенов, обнаружение устройств и мониторинг состояния MQTT только для чтения; см. [Настройка облака и ограничения проверки](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Команды устройствам не отправлялись. Названия классов и методов ниже являются свидетельствами, специфичными для данного артефакта, а не стабильными SDK API.

## Окружение и публичная конфигурация клиента

Свидетельства: `classes2.dex`, `uz0.<init>`, его реализация `wh1` и `uz0.getClientId`; `classes2.dex`, `tj0`.

Только точное значение окружения учетной записи `Production` выбирает production; другие значения выбирают acceptance. Этот переключатель учетной записи независим от переключателя Testing/Staging/Production платформы DA.

| Значение                              | Production                                                           | Acceptance                                                           |
| ------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Публичный идентификатор клиента OAuth | `-XsK7O6iEkLml77yDGDUi0ku`                                           | `CmNYj6q1wBk-IEX38KRRkVVl`                                           |
| Базовый адрес OIDC                    | `https://cdc.accounts.home.id/oidc/op/v1.0/4_JGZWlP8eQHpEqkvQElolbA` | `https://cdc.accounts.home.id/oidc/op/v1.0/4_iX8FG_ECkagDbamClfS7Fg` |
| Базовый адрес интерфейса авторизации  | `https://www.accounts.home.id/authui`                                | `https://acc.accounts.home.id/authui`                                |

Эти идентификаторы клиентов являются фиксированными идентификаторами приложения, декодированными из распространяемого APK, а не персональными учетными данными. Секрет клиента OAuth проверенными построителями авторизации, кода и обновления токена не передается. Это не означает, что сервер разрешает регистрировать другой redirect URI или использовать этот клиент в адаптере.

| Метод            | Конечная точка                                                          |
| ---------------- | ----------------------------------------------------------------------- |
| `uz0.h`          | Базовый адрес OIDC + `/authorize`                                       |
| `uz0.f`, `uz0.c` | Базовый адрес OIDC + `/oauth/token`                                     |
| `uz0.a`          | Базовый адрес OIDC + `/userinfo`                                        |
| `uz0.d`          | Базовый адрес интерфейса авторизации + `/client/account`                |
| `uz0.e`          | Базовый адрес интерфейса авторизации + `/api/autologin`                 |
| `uz0.i`          | Базовый адрес интерфейса авторизации + `/api/Account/self`              |
| `uz0.l`          | Базовый адрес интерфейса авторизации + `/api/Account/self/ConsentGrant` |
| `uz0.m`          | Базовый адрес интерфейса авторизации + `/api/Consent`                   |

`uz0.j/k` оба возвращают `com.philips.air://loginredirect`. Внешний обработчик URI `OneIdAuth.a` проверяет схему `com.philips.air`, затем хост `loginredirect` или `accounteditredirect`. Последний завершает редактирование учетной записи. Точно такая же конфигурация callback `j/k` делает устаревший путь WebView `OneIdAuth.J` пригодным для отдельной проверки перед повторным использованием: его проверка `j` предшествует его проверке `k`. Callback для Android не является рабочим callback для ioBroker.

## Воспроизведение декодированных идентификаторов клиентов

`tj0.b(s,n)` выполняет Base64-декодирование `s`, преобразует результат в строку или символы, добавляет `n` к каждому символу UTF-16 по модулю 65536 и возвращает результат. Конструктор принимает `(encodedKey, encodedIV, shift)`: ключом является `Base64Decode(b(encodedKey,-shift))`; IV - это байты `b(encodedIV,+shift)`. `tj0.h` выполняет Base64-декодирование своего аргумента и расшифровывает его с помощью `AES/GCM/NoPadding`, 128-битного тега, этого ключа и этого IV, без переданных AAD. Шифротекст GCM содержит 16-байтный тег, добавленный в конец. Эти промежуточные ASCII-значения делают преобразования кодировки по умолчанию в приложении однозначными для этих констант.

`tj0.f` создает внешний декодер со сдвигом 35. `tj0.d` сначала декодирует свои аргументы конструктора с помощью `f`, затем создает второй декодер со сдвигом 51. Получившийся фиксированный материал декодера:

| Декодер | Ключ AES (hex)                                                     | IV / nonce (ASCII, 16 байт) |
| ------- | ------------------------------------------------------------------ | --------------------------- |
| `f`     | `3e14544db37ec42a5df11ce1295d0de313803a9b18a2c8368f26c42f05f66336` | `X&BY5bEYgvUcxfh=`          |
| `d`     | `5aac93ab1bfdf14a545a4f078e527bb1265b76f7172b777f72f48b2bbcac753d` | `AdZY#K7GQ3bPbF9=`          |

Шифротексты `uz0.getClientId`, использующие декодер `d`:

```text
Production: CbImEfRB4oD93x55+5rcD3eTMCGUQZY3guW2tGlqfRLE/y8GSiHFcg==
Acceptance: Z4cbA6k4pdjP9jk53uizRQufJiaWJ6suc8XJWOBN4thlkAPw5xseiw==
```

Офлайн-воспроизведение состоит из `Base64Decode(ciphertext)`, после которого следует расшифровка AES-256-GCM с использованием строки `d`. Обе проверки тега прошли успешно и дали указанные выше идентификаторы. Синтетический тест кругового преобразования открытого текста подтвердил работу механики декодера. Эти ключи раскрывают распространяемые константы; они не являются токенами аккаунта, подписями MQTT или секретом клиента OAuth. Фиксированные nonce GCM являются наблюдаемой обфускацией приложения и не должны копироваться как общая схема хранения учетных данных.

## Дополнительные общие декодеры APK

Тот же конструктор `tj0` и механика GCM также раскрывают эти фиксированные общие константы. `tj0.c` лениво создает поле `tj0.g`, используя сдвиг 88; `tj0.e` создает поле `tj0.f`, используя сдвиг 53. Оба сначала распаковывают свои аргументы конструктора с помощью внешнего декодера `tj0.f(String)`, описанного выше. Не путайте перегруженные имена методов со статическими именами полей экземпляра.

| Точка входа / использование                                                                 | Ключ AES (hex)                                                     | Длина ключа        | IV / nonce (ASCII) | Длина IV |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------ | ------------------ | -------- |
| `tj0.c` / `tj0.j`, экземпляр `g`, чтение и запись столбца базы данных приложения            | `40dbb62c479c8759faddf98e0ea5ba6dab7671610e02f928`                 | 24 байта (AES-192) | `MR6obSnB8mSFthr=` | 16 байт  |
| `tj0.e`, экземпляр `f`, общая конфигурация, включая константы приложения, связанные с Gaoda | `613a1bc8d70d2f0c3766c82d90134197529ec40f9dba37971ab7bb953e8d8e02` | 32 байта (AES-256) | `e7CwUERuKJb6w&jg` | 16 байт  |

Ключи декодера `f` и `d`, использованные ранее, имеют длину по 32 байта (AES-256), а IV - по 16 байт. Все пути GCM здесь используют 16-байтовый тег аутентификации, который добавляется к шифротексту, и не используют дополнительные аутентифицированные данные (AAD). `tj0.i` - это отдельный считыватель AES/CBC/PKCS5Padding, который использует ключ и IV экземпляра `g`; сам `tj0.c` вызывает считыватель GCM `h`. Наличие этого метода совместимости не меняет подтверждённый путь записи и чтения `sb0` через Cursor, описанный ниже.

Воспроизводимые синтетические фикстуры, открытый текст в UTF-8 `synthetic-storage-fixture`, с использованием точного фиксированного материала, приведённого выше (шифротекст + тег GCM, стандартный Base64):

```text
g / AES-192-GCM: vf1wkQPqqO06eQA7WqQCHrpERetGcMvQFffsfPOmBEheH/0qIptRHUw=
f / AES-256-GCM: CkwR6PvYH4YvKTWwCXHLVunwIDCXRRXdd6RJj9VZiRs3XBHudaJnoio=
```

Автономные проверки восстановили оба ключа из исходных обёрнутых литералов, подтвердили точную длину байтов ключа и IV, воспроизвели эти аутентифицированные шифротексты, расшифровали их обратно в синтетический открытый текст и отвергли изменение тега на один бит. Приватная база данных или персональный токен не открывались. Это встроенные константы обфускации и хранения, а не свидетельство наличия ключа сеанса устройства или хранилища с аппаратной защитой; их схему с фиксированным nonce нельзя повторно использовать для хранения новых учётных данных.

## Интерактивная авторизация и PKCE

Подтверждение: `classes.dex`, `OneIdAuth.r/s/u`, `cn.c/d/e/f`,
`OneIdAuth.a/b`, `OneIdAuth.z`, `OneIdAuth$g.a`.

1. `r` (WebView) или `s` (внешний браузер или Custom Tab) создаёт новый верификатор с помощью `cn.d`, сохраняет его в поле экземпляра `OneIdAuth.d`, затем вызывает `u`. Проверенное хранилище находится в памяти; сохранение верификатора незавершённой авторизации при завершении процесса не установлено.
2. `cn.d/e` использует 64 байта из SecureRandom. Флаг Base64 для Android, равный 11, означает URL-безопасное кодирование без дополнения и без переноса строк; длина верификатора составляет 86 ASCII-символов.
3. `cn.c` вычисляет хеш байтов верификатора в кодировке ISO-8859-1 с помощью SHA-256 и применяет то же кодирование. `cn.f` возвращает `S256`, если SHA-256 доступен, в противном случае `plain`; простой запасной вариант - это поведение приложения, а не рекомендация.
4. `u` формирует следующий GET-запрос для браузера. `D` формирует `ui_locales` из текущей локали в виде `language-country` (например, `de-DE`).

```text
<oidc>/authorize?client_id=<client ID>
  &code_challenge=<base64url(SHA256(verifier))>
  &code_challenge_method=S256
  &response_type=code
  &redirect_uri=com.philips.air://loginredirect
  &ui_locales=<language-country>
  &scope=<space-separated scopes, URL-encoded>
```

Области доступа (scopes) в порядке, в котором они заданы в приложении:

```text
openid email profile address offline_access DI.Account.read DI.Account.write
DI.AccountProfile.read DI.AccountProfile.write DI.AccountGeneralConsent.read
DI.AccountGeneralConsent.write DI.GeneralConsent.read subscriptions
profile_extended consents DI.AccountSubscription.read DI.AccountSubscription.write
```

`u` не содержит параметра `state` или `nonce`, а `b` читает только `code` и `reason`; проверка state или nonce в этих методах не обнаружена. Это наблюдаемое ограничение проверенного потока. Новый callback должен проверять ожидаемый redirect и связывать попытку авторизации с запросом; принятие такого изменения клиента сервером не проверялось.

`b` передаёт непустой code в callback авторизации, если `reason` не равно `LOGOUT` (без учёта регистра); отсутствующий или пустой code, как и выход из системы, вызывает callback завершения. `W` запускает `OneIdAuth$g`, который отправляет следующий POST-запрос с формой, используя `z` и `Q`:

```http
POST <oidc>/oauth/token
Content-Type: application/x-www-form-urlencoded

client_id=<client ID>&code=<authorization code>&grant_type=authorization_code&redirect_uri=com.philips.air://loginredirect&code_verifier=<original verifier>
```

Приложение напрямую объединяет code, redirect и verifier в `z`; оно не вызывает URLEncoder для каждого из них. Реализация должна использовать настоящий кодировщик форм, чтобы специальные символы не могли изменить поля. Задача обмена кода не добавляет заголовок Basic или client secret.

Синтетическая детерминированная фикстура PKCE (байты 0..63, никогда не используйте её как рабочий верификатор):

```text
verifier: AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8gISIjJCUmJygpKissLS4vMDEyMzQ1Njc4OTo7PD0-Pw
challenge: wsNdZaf3VpLTsEDmR5gPk2C6xYVWxKb0xcaG3O6kX10
```

## Ответ с токеном, профиль и срок действия

Подтверждение: `PHAccount.<init>(String)`, `PHAccount.a`, `OneIdAuth.G`,
`OneIdAuth$g.a`, `OneIdAuth$e.a`, `com.philips.ph.homecare.bean.c.p/q/l`.

| Член JSON       | Поле PHAccount           | Значение                                                                |
| --------------- | ------------------------ | ----------------------------------------------------------------------- |
| `token_type`    | `b`                      | Разобранная строка; заголовки bearer задаются жёстко отдельно           |
| `access_token`  | `d`                      | Токен доступа учётной записи                                            |
| `refresh_token` | `c`                      | Токен обновления учётной записи                                         |
| `id_token`      | `e`                      | Токен идентификации, передаваемый в поиск федеративного пользователя DA |
| `expires_in`    | `j` после преобразования | Абсолютный срок действия `nowMillis + expires_in * 1000`                |

Строки используют `optString`; срок действия использует `optLong`. Поэтому отсутствующие члены могут становиться пустыми строками или нулевой продолжительностью, а не ошибкой разбора. Некорректный JSON вызывает исключение, которое перехватывается задачей. Этот конструктор не выполняет проверку подписи JWT, издателя (issuer), аудитории (audience) или `exp`; не делайте вывод о проверенных утверждениях ID-токена только на основании успешного разбора.

`PHAccount.a()` возвращает true, когда прошло `expiry-now <= 60000` миллисекунд, включая уже истёкшие токены. Получение токена DA проверяет этот запас в 60 секунд при использовании; периодический таймер обновления в этом пути не найден. Отдельный `l()` сохраняемого bean-компонента приложения проверяет `expiry <= now` без этого запаса; это разные предикаты, и их нельзя смешивать.

`OneIdAuth.G` выполняет GET-запрос к `/userinfo` с `Authorization: Bearer <access_token>`.
Он заполняет name (`i`), picture (`h`) и email (`f`): если name пустое, используется given/family name, а затем локальная часть email. Начальный `OneIdAuth$g.a` вызывает этот вспомогательный метод, затем выполняет GET-запрос к Auth UI `/api/Account/self` с bearer access token и требует JSON-строку `uid` в качестве поля account `a`. Отсутствие ответа, отсутствие обязательного uid или исключение приводят к возврату null. Nullable-результат вспомогательного метода игнорируется начальной задачей, поэтому сбой обогащения профиля сам по себе не обязательно фатален, если последующий запрос account-self выполнен успешно.

## Обновление и сохранение

Подтверждение: `OneIdAuth.U/y/L`, `OneIdAuth$e.a/b`, `dm1$a$a/$b`, их `$a`
callbacks, `sb0.i0/y0/J0`, bean учетной записи приложения `c.<init>(Cursor)/p/q`.

POST-запрос обновления использует тот же token endpoint и тот же тип содержимого формы (Content-Type):

```text
client_id=<client ID>&grant_type=refresh_token&refresh_token=<URL-encoded refresh token>&access_token=<URL-encoded access token>
```

Оба токена кодируются при помощи `URLEncoder.encode(token,"utf-8")` в `y`.
Поле access-token явно входит в форму обновления этого приложения, поэтому не удаляйте его, основываясь только на общем примере OAuth. `U` синхронизирован, добавляет callback, если его еще нет, и запускает один AsyncTask только тогда, когда не существует незавершенной и не отмененной задачи обновления. Завершенная задача вызывает поставленные в очередь callbacks в обратном порядке списка, передавая итоговую учетную запись или null, после чего очищает список.

`OneIdAuth$e.a` разбирает новый PHAccount, вызывает обогащение профиля и возвращает его; возвращаемое значение вспомогательного метода профиля также игнорируется. Он не копирует старые refresh- или ID-токен, если ответ их не содержит. Callbacks DA восстанавливают старый UID учетной записи в результате, обновляют bean приложения с помощью `p`, сохраняют с помощью `sb0.y0`, а затем передают запрошенные access/ID-токены. Все возвращенные поля токенов вместе со сроком действия заменяют предыдущие значения, поэтому пустые пропущенные поля в наблюдаемой реализации могут заменить ранее заполненные поля. Неизвестно, всегда ли провайдер возвращает все поля.

Таблица SQLite `t_user` содержит `user_id`, `email`, `access_token`, `id_token`,
`refresh_token`, `expires`, `account_platform`, поля профиля и время входа. `sb0.i0` транзакционно удаляет предыдущие строки платформы `V`/`P` и вставляет новую учетную запись `V`. `y0` транзакционно обновляет токены и срок действия по UID, добавляя nickname только если он не пустой. `J0` отдельно обновляет email/name/avatar. UID, email и токены проходят через `tj0.j` при записи и через `tj0.c` при чтении Cursor; для этого используется общий экземпляр AES-GCM `tj0.g`, а не декодер OAuth `d`. Это подтверждает наличие зашифрованных на уровне приложения столбцов с материалом декодера, встроенным в APK, но не аппаратно защищенное хранилище. Приватная база данных не проверялась.

## Подключение аутентификации DA и граница восстановления

`dm1.h` передает конкретный провайдер `dm1$a` через `mj1$b` в `mj1`.
`mj1.C` вызывает `IoTConnect.setAuthenticationProvider` перед тем, как запрашивать `authenticationService.federatedUserId()`. Провайдер реализует `getAccessToken` и `getIdToken` через отдельные подклассы Rx Single.

Каждый из них читает текущую учетную запись приложения `App.t().q()`. Отсутствие учетной записи или тестового флага `UDIFakeEmpty` приложения приводит к `Failed to get Token`; `dm1$a.e` рассылает событие аутентификации и сообщает о RuntimeException. Иначе возвращается сохраненный токен, если флаг принудительного обновления равен false и осталось более 60 секунд. Если обновление принудительное или срок действия близок к истечению, он сбрасывает этот флаг и вызывает `OneIdAuth.U`. Результаты обновления null используют тот же маршрут ошибки и рассылки. Успешные callbacks восстанавливают UID и сохраняют новый набор токенов, как описано выше. `mj1$b.a(boolean)` позволяет владеющему уровню пометить провайдер для обновления.

SDK DA дополнительно определяет `ClientAuthenticationFailureHandler`. `ClientAuthenticationInterceptor.a` подписывает начальный REST-запрос с помощью access token. Для ответа 401 при настроенном обработчике ошибок он блокирует mutex, повторно читает токен провайдера, сравнивает его с неуспешным токеном, очищает кэшированную подпись MQTT и вызывает `refreshAccessToken` только если токен не изменился. Он закрывает тело исходного ответа и повторяет исходный запрос один раз с выбранным токеном. Этот метод не выполняет цикл по повторным ответам 401 и не обрабатывает 403 так же. Проверенная регистрация провайдера в приложении подтверждает передачу токена; конкретная регистрация в приложении отдельного необязательного обработчика ошибок не установлена, поэтому возможности SDK нельзя представлять как гарантированное выполнение в приложении при каждом 401.

UID платформы DA получается отдельно из `POST user/self/get-id` с JSON `idToken`. Он не совпадает автоматически с uid профиля Home.ID. Подписи MQTT получаются из `GET user/self/signature` и кэшируются вместе с соответствующим access-токеном. См. [подробности подключения к облаку](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md#platform-identity-rest-authorization-and-mqtt-signature).

## Обработка ошибок и пробелы в реализации

`OneIdAuth.Q` задает таймаут подключения 15000 мс, тип содержимого POST form и считает успешными ответы с кодами 200..299. В остальных случаях он читает поток ошибок и возвращает null. Исключения после очистки тоже приводят к null. В этом методе не задан таймаут чтения и не выполняется структурированное сопоставление ошибок OAuth (`invalid_grant`, retry-after и т. д.). Задачи обновления и получения кода перехватывают исключения и возвращают аккаунт null. Они не задают политику повторных попыток с backoff, истечения срока входа или отзыва доступа. В некоторых отладочных путях приложение записывает в лог URL, тела запросов и PHAccount.toString (в которой есть токены). Никогда не копируйте такое логирование в адаптер.

Более позднее авторизованное тестирование приняло зарегистрированный мобильный callback с PKCE/state этого адаптера, обменяло токены и обнаружило AC0651. Локальный прототип прокси-сервера также автоматически перехватил callback. Это результат выполнения для одного аккаунта, а не обязательство поддержки со стороны провайдера и не разрешение регистрировать другой callback.

Теперь адаптер использует прямой поток входа по одноразовому коду из email и пассивный PKCE, описанный в [интеграции Home Assistant Home.ID](https://github.com/renaudallard/homeassistant_philips_homeid/blob/ea3d1b76834adee15abc39165fe4f4e4333d126a/custom_components/philips_homeid/cloud_auth.py). Он вызывает `accounts.auth.otp.email.sendCode`, проверяет код через `accounts.auth.otp.email.login`, получает контекст OAuth с помощью `prompt=none`, запрашивает `gmidTicket` у `socialize.getIDs` и завершает `authorize/continue` до обмена кода на endpoint `/token`, адрес которого объявлен в discovery. Браузерного прокси больше нет. Email сохраняется вместе с токенами аккаунта. Код подтверждения и сессия Gigya не хранятся в нативной конфигурации. Актуальное поведение для пользователя и ограничения проверки см. в разделе [Настройка облака](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md).

Еще не подтверждено: вход по коду из email через интегрированный Admin, различия при миграции по странам и аккаунтам, другие пути согласия и входа, точные ответы об ошибках, правила ротации и срока жизни refresh-токенов, поведение при выходе и отзыве доступа, восстановление после завершения процесса, опциональная регистрация обработчика ошибок SDK, а также поведение живых аккаунта и устройств. Публичные константы и офлайн-фикстуры делают воссоздание повторяемым, но они не подтверждают работоспособность облачной интеграции и не дают права повторно использовать серверную регистрацию мобильного клиента.

## Сохранение учетных данных адаптера

Реализация адаптера находится в [`cloudAccount.js`](https://github.com/reloxx13/ioBroker.philips-air-cloud/blob/master/lib/cloudAccount.js), [`cloudAdmin.js`](https://github.com/reloxx13/ioBroker.philips-air-cloud/blob/master/lib/cloudAdmin.js) и [`cloudTokenStore.js`](https://github.com/reloxx13/ioBroker.philips-air-cloud/blob/master/lib/cloudTokenStore.js).

При явном входе access-, refresh- и ID-токены сохраняются в плоских нативных полях, объявленных и в `encryptedNative`, и в `protectedNative`. Email аккаунта указан в `protectedNative`. Код подтверждения и сессия верификации Gigya остаются временными. Сообщения Admin требуют идентичности встроенного администратора или члена группы `system.group.administrator`, переданной контроллером. Поле `user`, переданное в теле запроса, не считается доверенным. Отсутствие контекста пользователя или неудачный поиск группы приводят к отказу в доступе.

Обычное обновление токенов сохраняет JSON-конверт в `auth.tokens`. Его полезная нагрузка с токенами шифруется секретом установки через `adapter.encrypt()`. Состояние защищено ACL для объектов и состояний, доступных только администратору, и не может быть записано пользователем. Списки защиты нативных данных не шифруют состояния. Шифрование и расшифровка выполняются явно. Начальный отпечаток нативного refresh-токена привязывает конверт к сохраненному входу. Если состояния нет, используются нативные учетные данные. Поврежденное состояние приводит к отказу (fail closed), поскольку нативные учетные данные могли быть заменены в результате ротации у провайдера.

При явном входе сначала обновляется нативная конфигурация, и только потом заменяется конверт. Поэтому неудачная нативная запись сохраняет предыдущую ротацию. `adapter.updateConfig()` перезапускает экземпляр адаптера. Обновление вместо этого записывает runtime-состояние и оставляет экземпляр работающим. При остановке запросы аккаунта прерываются, а восстановление и сохранение токенов завершаются до окончания выгрузки. Файл токенов или пользовательский каталог резервных копий файлов не используются.

`info.cloudTokenExpiresAt` показывает срок действия access-токена в миллисекундах Unix (`value.time`). Если при запуске сохраненного токена нет, значение равно нулю. Состояние доступно только для чтения, имеет подтверждение и обновляется после восстановления и сохранения токенов. Оно описывает access-токен, а не срок жизни refresh-токена или текущее состояние сервиса. Сбой его диагностической записи не делает недействительным успешно сохраненный refresh-токен.

Для этого используются поддерживаемые [API шифрования](https://github.com/ioBroker/ioBroker.docs/blob/master/docs/en/dev/adaptersecurity.md#manually-encrypt-and-decrypt-sensitive-data) и [API состояний](https://github.com/ioBroker/ioBroker.js-controller/blob/master/packages/controller/doc/classes/AdapterClass.md). Администраторы установки по-прежнему могут получить доступ к учетным данным. Синтетические тесты охватывают хранение, изменения входа и остановку. Реальная ротация у провайдера и восстановление после перезапуска пока не проверены.
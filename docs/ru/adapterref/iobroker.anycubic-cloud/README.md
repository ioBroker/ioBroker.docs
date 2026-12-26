---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.anycubic-cloud/README.md
title: ioBroker.anycubic-cloud
hash: quXWsL1c+9WnjghXrmVGpdTqp8u44temtqMjoLndIJg=
---
# ioBroker.anycubic-cloud

![NPM-версия](https://img.shields.io/npm/v/iobroker.anycubic-cloud.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.anycubic-cloud.svg)
![Тестирование и выпуск](https://github.com/hwiedermann/ioBroker.anycubic-cloud/actions/workflows/test-and-release.yml/badge.svg)

[Deutsche Anleitung](docs/de/README.md)

## Описание

Считывает статус 3D-принтеров Anycubic и блока филаментов ACE Pro / ACE 2 Pro из облака Anycubic: задание печати, температуры, вентиляторы, слоты ACE и расход филамента по каждому слоту; на Kobra X также каналы, встроенные в печатающую головку. Адаптер работает только на чтение и не отправляет принтеру никаких команд.

Кроме того, он может

- отправлять **уведомления в Telegram** (печать завершена, прервана, ошибка, пауза, проблемы с токеном, токен скоро истекает, потеря связи во время печати),
- заранее предупреждать об **истечении срока действия токена слайсера** (в журнал, `info.tokenExpiring`, в Telegram) и показывать оставшиеся дни в настройках,
- записывать **необработанные сообщения облака** для диагностики и скачивать их в виде анонимизированного ZIP-архива.

Протестировано на [Kobra S1](https://www.anycubic.com/products/kobra-s1-combo) и ACE 2 Pro, производитель: [Anycubic](https://www.anycubic.com) . Другие модели, совместимые с приложением Anycubic, также должны работать; отзывы приветствуются.

> \[!WARNING] Неофициально. У Anycubic нет публичного API. Адаптер использует те же облачные запросы, что и Anycubic Slicer Next, и загружает учетные данные и сертификаты приложения из проекта с открытым исходным кодом [anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) во время выполнения. Если Anycubic изменит свое облако, адаптер может перестать работать.

Принтер должен быть подключен к облаку Anycubic. В режиме работы только по локальной сети он недоступен.

## Установка

Адаптер находится в репозитории ioBroker **latest**. В админке откройте «Адаптеры», найдите «anycubic» и установите его (в системных настройках должен быть выбран репозиторий latest; адаптер пока не входит в стабильный репозиторий).

Требования: Node.js 22.19 или новее, js-controller 6.0.11 или новее, Admin 7.6.20 или новее.

## Конфигурация

Настройки экземпляра состоят из трёх вкладок: **Общие** (токен и интервалы), **Уведомления** (Telegram) и **Необработанные данные** (запись для диагностики). Расположение элементов и тексты работают на компьютере и на телефоне.

### Общий

Вкладка начинается с кратких пояснений (только чтение, нужно подключение к облаку, нужен токен) и кнопки перехода к руководству по получению токена ниже.

| Параметр                | Описание                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Токен среза             | Токен доступа к Anycubic Slicer Next см. ниже.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| REST-синхронизация      | Интервал полной синхронизации через REST в минутах (по умолчанию 10)                                                                                                                                                                                                                                                                                                                                                                                               |
| Предупреждение о токене | Дней до истечения срока (1–90, по умолчанию 14), когда задан `info.tokenExpiring`, при достижении порога в журнал записывается предупреждение и, если включено, отправляется сообщение в Telegram; проверка выполняется каждый час во время работы. Вне окна предупреждения оставшийся срок действия при запуске записывается в журнал как информационное сообщение. Ниже этого порога оставшийся срок действия токена показывается в днях (`info.tokenDaysLeft`). |

### Уведомления

Вкладка «Уведомления» отправляет сообщения через экземпляр Telegram. Пока не выбран экземпляр Telegram, ничего не отправляется; до этого переключатели неактивны (серые), но уже показывают свои значения по умолчанию. Каждое событие имеет собственный переключатель и сообщается один раз; тексты следуют системному языку ioBroker.

| Событие                                                                                                                                                          | По умолчанию |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Печать завершена (файл, длительность, использованный филамент)                                                                                                   | на           |
| Печать прервана (файл, прогресс)                                                                                                                                 | на           |
| Ошибка печати (файл, сообщение принтера)                                                                                                                         | на           |
| Печать приостановлена не пользователем (файл, причина)                                                                                                           | выключенный  |
| Проблема с токеном (нет связи с облаком), с отбоем тревоги, когда связь восстанавливается                                                                        | на           |
| Токен скоро истекает: один раз при входе в окно предупреждения (см. «Предупреждение о токене») и ещё раз за 3 дня до истечения, с указанием даты окончания срока | на           |
| Потеря связи с принтером во время печати, с отбоем тревоги, когда принтер снова доступен; выключение принтера в простое не вызывает никаких сообщений            | выключенный  |

### Запись необработанных данных

Вкладка «Необработанные данные» может записывать каждое сообщение облака Anycubic без изменений. Это помогает анализировать ошибки и поддерживать модели принтеров, которые адаптер пока知 плохо знает (например, Kobra X или второй ACE).

- Один файл на день в папке данных экземпляра (`iobroker-data/anycubic-cloud.0/raw/`); хранятся последние 7 дней, более старые файлы удаляются. Файл одного дня ограничен 5 МБ.
- Запись автоматически выключается ровно через 7 дней после включения; записанное сохраняется. При режиме «Записывать непрерывно» запись продолжается, а 7-дневное окно постоянно обновляется.
- Сообщения накапливаются в памяти и записываются раз в минуту, поэтому запись почти не нагружает носитель, в том числе на Raspberry Pi с SD-картой.
- **Что записывается:** статус принтера и коды ошибок, температуры, вентиляторы, подсветка, слоты ACE (материал, цвет, остаток), прогресс печати, слои и время, версии прошивки и слайсера, уровень сигнала Wi-Fi; кроме того, серийный номер, ключ принтера, сетевые адреса и названия ваших файлов для печати и моделей.
- **Скачать необработанные данные, анонимизированные** упаковывает дни в ZIP-архив (дата и время в имени файла) и удаляет всё личное: серийный номер, ключ принтера, имя принтера, сетевые адреса, данные учётной записи и ссылки; названия файлов и моделей заменяются нейтральными заглушками (`file1.gcode`, `model1`), превью-изображения не включаются, принтеры нумеруются (`printer1` …). Действия принтера сохраняются, так как они нужны для анализа.
- **Скачать необработанные данные, полные** предназначено только для просмотра собственных данных. Они содержат серийный номер, ключ принтера, сетевые адреса и названия ваших файлов и моделей: пожалуйста, никогда не публикуйте их.

Чтобы помочь: включите запись, дождитесь ошибки или выполните печать, затем скачайте анонимизированный файл и загрузите его в [тестовую тему на форуме ioBroker](https://forum.iobroker.net/topic/85723/) или прикрепите к [задаче на GitHub](https://github.com/hwiedermann/ioBroker.anycubic-cloud/issues/new) с кратким описанием.

### Получение токена

Anycubic не предоставляет возможность входа через API с использованием имени пользователя и пароля. Адаптер использует токен доступа, который Anycubic Slicer Next сохраняет после входа в систему. Он действителен примерно 90 дней.

> \[!TIP]
> **Стало гораздо проще с декабря 2026:** текущие версии слайсера (проверено на 2.0.0.7) записывают токен в свои журналы отладки. Текущий `get-token.ps1` считывает его оттуда, поэтому в большинстве случаев **файл дампа больше не нужен**: запустите слайсер, войдите в учётную запись, запустите скрипт и вставьте токен. Файл дампа — только запасной вариант.

В Windows за работу отвечает скрипт [`tools/get-token.ps1`](https://github.com/hwiedermann/ioBroker.anycubic-cloud/blob/main/tools/get-token.ps1). Он не входит в npm-пакет, его нужно загрузить с GitHub. На немецкой Windows скрипт говорит по-немецки, в остальных случаях - по-английски.

1. Запустите Anycubic Slicer Next и войдите в учетную запись (принтер должен отображаться в слайсере).
2. Запустите `powershell -ExecutionPolicy Bypass -File .\get-token.ps1` (или щелкните правой кнопкой мыши и выберите "Запустить с помощью PowerShell").
3. Скрипт проведет вас через три шага и попросит вашего участия, когда это понадобится:
   - **Поиск токена:** сначала скрипт читает конфигурацию слайсера, затем журналы отладки слайсера (`%APPDATA%\AnycubicSlicerNext\log\debug_*.log`): текущие версии слайсера (проверено на 2.0.0.7) записывают токен туда открытым текстом, и скрипт берёт самый новый токен, который ещё действителен. Только если ни в одном из источников токена нет, скрипт объясняет, как создать файл дампа (Диспетчер задач, вкладка «Подробности», правая кнопка мыши по `AnycubicSlicerNext.exe`, «Создать файл дампа»), и ждёт его. Он находит файл в `%TEMP%` и показывает его возраст: используйте только файл дампа, созданный после вашего последнего входа в слайсер.
   - **Проверка в облаке (необязательно, Enter = да):** Скрипт один раз входит в облако Anycubic, так же как адаптер при каждом запуске, чтобы вы сразу узнали, будет ли токен работать. Для этого он загружает учетные данные приложения слайсера из пакета PyPI `anycubic-cloud-api`, точно так же, как это делает адаптер. Токен отправляется только в Anycubic. Если PyPI или облако недоступны, скрипт сообщит об этом и спросит, нужно ли скопировать токен без проверки.
   - **Копирование:** Токен копируется в буфер обмена. Вставьте его в настройки экземпляра.
4. Если вы создавали файл дампа, удалите его после использования: он содержит данные вашего входа в слайсер.

Скрипт не подписан, поэтому Windows может запросить подтверждение (`Unblock-File .\get-token.ps1` или "Подробнее, Выполнить в любом случае"). Большие файлы дампов (несколько ГБ) скрипт читает блоками.

Без скрипта: старые версии слайсера хранят токен в открытом виде в `%APPDATA%\AnycubicSlicerNext\AnycubicSlicerNext.conf` (`anycubic_cloud.access_token`). В файле дампа токен представляет собой длинную строку, которая начинается с `eyJ` и содержит две точки. Файл дампа часто содержит токен несколько раз, частично обрезанным или с другими символами после него; полной считается только та копия, у которой последняя часть (подпись) имеет длину ровно 342, 512 или 683 символа.

### Токен отклонен

В логе затем появляется `token exchange rejected`, а `info.status` имеет значение `token rejected`; кроме того, установлено `info.tokenExpiring`. Получите новый токен, как описано выше, и используйте онлайн-проверку скрипта.

В декабре 2026 года такая ошибка была зафиксирована в слайсере 2.0.0.7, хотя срок действия токена не истек (#49). Причина крылась в скрипте для поиска токена, который использовался до этого: из файла дампа этой версии слайсера он мог выбрать копию с лишними символами в конце. Загрузите актуальный `tools/get-token.ps1` и запустите его снова.

Облако может отклонить токен, который ещё не истёк (наблюдалось в декабре 2026); и здесь помогает свежий токен. `info.tokenCertificate` показывает сертификат, которым подписан токен. Пока токен отклоняется или связь остаётся потерянной, адаптер повторяет предупреждение в журнале раз в час.

## Штаты

Одно устройство на один принтер, именуемое по его облачному идентификатору.

| Состояние                                                      | Описание                                                                                                                                                                                                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `status`                                                       | бездействие, загрузка, проверка, выравнивание, обогрев, печать, пауза, возобновление, завершено, остановка, остановлено, ошибка                                                                                                            |
| `online`, `busy`, `model`, `firmware`, `firmwareUpdate`        | Информация о принтере                                                                                                                                                                                                                      |
| `unreachable`                                                  | Инверсия `online` (роль `indicator.maintenance.unreach`), чтобы vis и iot могли определять состояние онлайн                                                                                                                                |
| `light`, `lightBrightness`                                     | Световой индикатор камеры (основной свет; второй свет типа 3, светодиод камеры Kobra 3 V2, игнорируется)                                                                                                                                   |
| `job.*`                                                        | Файл, ход выполнения, оставшееся и прошедшее время, слои, тип нити (мм, г, запланированный), начало, конец, причина паузы.                                                                                                                 |
| `temperature.*`                                                | Сопло и основание, течение и цель                                                                                                                                                                                                          |
| `fan.*`                                                        | Система частичного охлаждения, вспомогательный вентилятор и вентилятор ACE                                                                                                                                                                 |
| `ace.*`                                                        | Температура, влажность, активный слот, сушка                                                                                                                                                                                               |
| `ace.slotN.*`                                                  | Цвет, материал, SKU, оставшийся запас в %. `manual` означает, что катушки введены вручную без RFID; для них нет значения остатка. То же относится к принтерам, которые сообщают 0 % для каждой катушки с RFID (Kobra 3 V2).                |
| `head.*`, `head.slotN.*`                                       | Только для Kobra X: четыре канала, встроенные в печатающую головку, с активным слотом и теми же значениями слотов, что и у ACE. Если подключен ACE, канал 4 является подачей ACE. Создаются только в том случае, если принтер их передает. |
| `usage.last`, `usage.history`                                  | Количество филамента, использованного в каждом слоте для последней печати и последних 30 отпечатков (JSON)                                                                                                                                 |
| `event.finished`                                               | true, когда печать завершена, false, когда начинается следующая.                                                                                                                                                                           |
| `message.*`                                                    | Последняя ошибка или уведомление от принтера                                                                                                                                                                                               |
| `ai.*`                                                         | Мониторинг принтера с помощью ИИ (включен, чувствительность), если принтер его поддерживает                                                                                                                                                |
| `statistics.*`, `storage.usedPercent`                          | Итоговые показатели принтера (печати, время печати, материал) и использованное место в хранилище                                                                                                                                           |
| `info.connection`, `info.status`, `info.lastMessage`           | Подключение к облаку, состояние адаптера (например, `connected`, `token rejected`), время последнего сообщения MQTT                                                                                                                        |
| `info.messageCounts`                                           | Количество сообщений MQTT по типам с момента запуска (JSON), помогает при поиске неисправностей                                                                                                                                            |
| `info.tokenExpiry`, `info.tokenDaysLeft`, `info.tokenExpiring` | Срок действия токена истекает                                                                                                                                                                                                              |
| `info.rawRecording`, `info.rawSince`                           | Состояние записи исходных данных (выкл. / до … / непрерывно) и время ее начала                                                                                                                                                             |
| `info.tokenCertificate`                                        | Сертификат (kid), которым подписан токен                                                                                                                                                                                                   |

Принтер часто передает температуры только тогда, когда открыты приложение или слайсер; в остальное время значения обновляются при повторной синхронизации через REST.
Если печать завершается, когда адаптер находится в офлайне или перезапускается, факт завершения берется из списка проектов в облаке при следующей повторной синхронизации, поэтому `status`, `event.finished` и расход материала догоняются с опозданием.
Температура и влажность ACE берутся только из MQTT: ответ REST сообщает для них фиксированные значения.
На Kobra X активный слот следует за сменами филамента, о которых принтер сообщает во время печати; собственное значение облака во время печати устаревает и используется только до тех пор, пока принтер не сообщит свое. Дополнительные блоки ACE, помимо первого, пока не считываются.

### Не поддерживается

- Управление принтером (пауза, остановка, подсветка, сушка). Возможно через облако, но пока не реализовано.
- Изображения с камеры. Облачное хранилище предоставляет только прямую трансляцию, снимки недоступны.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.2 (2026-12-20)

- (hwiedermann) Light: some printers report a second light (Kobra 3 V2: type 3, which switches with the camera, most likely its LED). `light` and `lightBrightness` now follow only the main light; before they switched with the camera. Kobra S1 unchanged
- (hwiedermann) Fans: `fan.auxiliary` and `fan.ace` are also taken from the printer's report about once a minute, because the Kobra 3 V2 sends them only there. A fan message without these values no longer empties them
- (hwiedermann) ACE slots: a printer that reports 0 % for every RFID spool (Kobra 3 V2) has no real measurement, so `remaining` stays empty instead of showing 0 %. As soon as a unit reports a value above 0 (Kobra S1), 0 % is shown as it comes
- (hwiedermann) Raw data: the day file gets a marker line when the recording starts and stops (adapter start or stop, end of the 7 days), so a gap can be told from a quiet time
- (hwiedermann) Dependencies: mqtt 5.17.0

### 0.4.1 (2026-12-15)

- (hwiedermann) Settings page tidied up: the sections of each tab sit in frames, the notifications are split into two columns ("Print" and "Connection and token"), the three notes on the first tab are one info box
- (hwiedermann) The token field is a password field now, so the token no longer shows in plain text (for example on screenshots)
- (hwiedermann) Raw data: the note about the automatic switch-off after 7 days only shows when continuous recording is off
- (hwiedermann) The description in the adapter list names Anycubic printers in general, with ACE Pro and ACE 2 Pro, instead of only the Kobra S1
- (hwiedermann) The news in the update dialog are listed one change per line, also for 0.3.6 to 0.4.0

### 0.4.0 (2026-12-13)

- (hwiedermann) Telegram notifications: new tab "Notifications" with the Telegram instance and one switch per event (print finished, aborted, error, paused not by the user, token problem with all-clear, token expires soon, connection lost during a print with all-clear); texts in all ioBroker languages; nothing is sent without a selected instance
- (hwiedermann) Raw recording: new tab "Raw data" records the cloud messages, one file per day, the newest 7 days kept; switches itself off after 7 days unless "continuous" is set; download as ZIP, anonymized for sharing in the forum or on GitHub (no serial number, keys, network data, file or model names), or complete for your own use; the tab lists what the data contains
- (hwiedermann) Kobra X: the channels built into the print head are read as `head.*` (slots, active slot), also without an ACE; the active slot follows the filament changes reported during a print instead of the value that freezes after the first changes; progress updates without task ID are applied to the running job
- (hwiedermann) The log message for a rejected token now asks for the current `tools/get-token.ps1` from GitHub, since older versions could pick a damaged copy of the token
- (hwiedermann) The token expiry is now checked hourly, not only at start: `info.tokenDaysLeft` and `info.tokenExpiring` stay current and the warning comes even if the adapter runs for weeks; a token that expires while running stops the connection like an expired token at start; outside the warning window the remaining validity is logged once at start as info
- (hwiedermann) Admin: tabs with icons, notes as short lines in normal font size, a prominent button to the token guide, layout for phone and desktop; the remaining validity of the token in days is shown below the token warning, which now goes up to 90 days
- (hwiedermann) New state `<printer>.unreachable` (role `indicator.maintenance.unreach`), the inverse of `online`, so vis and iot detect the printer's online/offline status; the deprecated `online` (role `indicator.reachable`) stays for compatibility (#48)
- (hwiedermann) A print that ends while the adapter is offline or restarting (missed MQTT messages) is now closed on the next poll: the final result is read from the project list, so `status`, `event.finished` and the filament usage catch up instead of the job staying stuck on "printing"
- (hwiedermann) New state `info.tokenCertificate` shows the certificate (kid) the slicer token is signed with; this helps tell a certificate change on the cloud side apart from an expired token
- (hwiedermann) While a rejected/expired token or a long connection loss lasts, the warning with the fix hint is repeated once an hour instead of only once, so it is not missed in the log
- (hwiedermann) `tools/get-token.ps1`: reads the token from the slicer debug logs (`%APPDATA%\AnycubicSlicerNext\log\debug_*.log`), where newer slicer versions write it in clear text, so a dump file is only needed as a fallback; takes the newest still-valid token across all logs
- (hwiedermann) `tools/get-token.ps1`: picks only a complete token (exact signature length); with Slicer 2.0.0.7 it could take a copy with extra characters, which the cloud rejected (#49)
- (hwiedermann) `tools/get-token.ps1`: optional online check of the token, guided steps, German or English by system language, no longer fails on dump files over 2 GB

### 0.3.8 (2026-12-06)

- (hwiedermann) Kobra X: the ACE 2 Pro is read instead of the channels built into the print head (#43)
- (hwiedermann) Target temperatures are no longer cleared by messages that do not contain them (reported for Kobra 3 V2)
- (hwiedermann) A token rejected by the cloud is reported clearly (log error, `info.status` = `token rejected`, `info.tokenExpiring`), also while running: after 15 min without MQTT connection the login is checked
- (hwiedermann) `tools/get-token.ps1` reads large dump files block by block instead of running out of memory, and picks the complete token if a dump holds cut-off copies

### 0.3.7 (2026-10-31)

- (hwiedermann) Printer IDs from the cloud are restricted to letters, digits, `-` and `_`, every other character becomes `_`
- (hwiedermann) Adapter requires Node.js >= 22.19.0 now

### 0.3.6 (2026-10-27)

- (hwiedermann) Requests to the Anycubic cloud and to PyPI time out after 30 s instead of waiting indefinitely
- (hwiedermann) Printer IDs from the cloud are cleaned of forbidden characters before they are used as object IDs

### 0.3.5 (2026-10-08)

- (hwiedermann) ACE humidity no longer jumps to a fixed cloud value (e.g. 22 %) with every REST resync, only MQTT reports the real value

## License

GPL-3.0-or-later, see [LICENSE](LICENSE) and [COPYING](COPYING). Based on findings of the
[anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) project (GPL-3.0).

Copyright (c) 2026 Hendrik <iobroker@hwiedermann.de>
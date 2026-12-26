---
chapters: {"pages":{"en/adapterref/iobroker.freekiosk/README.md":{"title":{"en":"ioBroker.freekiosk"},"content":"en/adapterref/iobroker.freekiosk/README.md"},"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md":{"title":{"en":"Third-party notices"},"content":"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.freekiosk/README.md
title: ioBroker.freekiosk
hash: qEF+bn0y+px318iWiWRtP2hkWlTF/iX7S8y8oLNTWEQ=
---
![Логотип](../../../en/adapterref/iobroker.freekiosk/admin/freekiosk.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.freekiosk.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.freekiosk.svg)
![Количество установок](https://iobroker.live/badges/freekiosk-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/freekiosk-stable.svg)
![NPM](https://nodei.co/npm/iobroker.freekiosk.png?downloads=true)
![Тестирование и выпуск](https://github.com/typhosj/ioBroker.freekiosk/workflows/Test%20and%20Release/badge.svg)

# ioBroker.freekiosk

## Адаптер FreeKiosk для ioBroker

[FreeKiosk](https://freekiosk.app) ([RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk)) - это приложение-киоск с открытым исходным кодом для планшетов на Android, альтернатива Fully Kiosk Browser. Этот адаптер считывает состояние ваших планшетов FreeKiosk в состояния ioBroker и позволяет скриптам, Blockly и vis управлять ими: экраном, яркостью, громкостью, URL, заставкой, синтезом речи, скриншотами, фотографиями с камеры, обнаружением движения, удаленными клавишами и режимом отображения.

Каждый планшет взаимодействует с адаптером либо по REST (адаптер опрашивает планшет), либо по MQTT (планшет отправляет данные брокеру, встроенному в адаптер).

## Требования

- FreeKiosk 2.0.0 или новее, рекомендуется 2.1.1 или новее: более ранние версии теряют статус MQTT после переподключения и игнорируют некоторые команды MQTT, а переключение автояркости и открытие настроек требуют версии 2.1.0 (см. Известные ограничения).
- Node.js 22.19 или новее (требуется библиотекой MQTT-брокера aedes 2)
- ioBroker admin 7.8.21 или новее (список планшетов — это Device Manager адаптера admin)

## Настройка через REST

1. В FreeKiosk откройте Настройки > Дополнительно > REST API, включите его и запомните порт (по умолчанию 8080). При желании задайте API-ключ.
2. Включите в FreeKiosk опцию "Allow remote control", иначе планшет будет отклонять все команды.
3. Добавьте планшет, как описано в разделе «Tablets» ниже: транспорт `REST`, хост и порт планшета. Если вы задали API-ключ, введите его на вкладке REST.
4. На вкладке REST также задается интервал опроса в секундах (по умолчанию 30, допустимо от 5 до 3600; значения вне этого диапазона приводятся к границам). Новый опрос начинается только после завершения предыдущего.

## Настройка через MQTT

1. В настройках адаптера откройте вкладку MQTT и задайте порт (по умолчанию 1886), имя пользователя и пароль. Базовый топик (по умолчанию `freekiosk`) должен совпадать с базовым топиком в настройках MQTT FreeKiosk.
2. В FreeKiosk откройте Настройки > Дополнительно > MQTT и укажите в качестве брокера хост ioBroker, порт, тот же логин и пароль, тот же базовый топик и имя устройства.
3. Включите в FreeKiosk опцию "Allow remote control".
4. Добавьте планшет, как описано в разделе «Tablets» ниже, с транспортом `MQTT` и именем устройства FreeKiosk в качестве ID темы. Брокер запускается вместе с первым планшетом MQTT; до этого FreeKiosk выводит сообщение «connection refused». Планшет, подключившийся под ID темы, который не используется ни одним планшетом, записывается в журнал вместе с ID темы, который нужно добавить.
5. Пользователь и пароль на вкладке MQTT в форме необязательны, но планшетам MQTT они нужны: без них на карточке каждого планшета MQTT отображается проблема, и планшет не запускается.

Только через MQTT: обнаружение движения, постоянное обнаружение движения, периодические скриншоты и фотографии с камеры, а также их интервалы. Скриншоты и фотографии с камеры работают через оба транспорта: через REST адаптер загружает их напрямую при нажатии кнопки (скриншот в формате PNG, фото с камеры в формате JPEG); через MQTT планшет публикует их (JPEG) в брокер, но только для потоков изображений, включенных в настройках MQTT FreeKiosk. `images.screenshotEnabled` и `images.cameraEnabled` показывают, какие из них включены; съемка с выключенного потока отклоняется с предупреждением.

## Планшеты

Планшетами управляют в Device Manager ioBroker, который находится на вкладке «Tablets» в настройках экземпляра, а также в пункте Device Manager в боковом меню admin. Каждый планшет представлен карточкой с его именем, транспортом, хостом или ID темы и статусом. Используйте «Add tablet», чтобы создать планшет (не более 50), а кнопки на карточке — чтобы изменить, включить или отключить и удалить его. Вкладки REST и MQTT сохраняются кнопкой Save, и после сохранения адаптер перезапускается.

- Изменения на карточках применяются сразу и не требуют перезапуска: добавленный или включенный планшет запускается, отключенный или удаленный останавливается.
- Элементы управления карточки (экран, скринсейвер, яркость, громкость, перезагрузка) работают только тогда, когда планшет доступен. Admin 8.3.30 и новее отключает их, пока планшет офлайн; включение, редактирование и удаление остаются доступными.
- Список планшетов требует работающего экземпляра. Пока экземпляр остановлен, вкладка показывает «instance is not active». Адаптер работает без планшетов и без брокера, так что это важно только после сбоя.
- Удаление удаляет объекты планшета и сохраненные изображения. Если одно из его состояний имеет пользовательские настройки, например историю, адаптер ничего не удаляет и сообщает, какие состояния этому мешают (первые 10 и количество остальных); удалите пользовательские настройки, затем снова удалите планшет. Та же защита действует для состояний, относящихся только к MQTT, которые адаптер удаляет, когда планшет переключают на REST.
- Планшет, у которого сохраненные настройки отсутствуют или некорректны (например, объект, оставшийся после неудачного удаления, или созданный скриптом), отображается с ошибкой на карточке. Редактирование и удаление при этом работают; такой планшет не запускается.
- REST-планшет, который отвечает 401 (ключ API отсутствует или неверен), прекращает опрос и показывает это на своей карточке. Исправление ключа на вкладке REST перезапускает экземпляр; если же вы исправляете его в FreeKiosk, отключите и снова включите планшет.
- Страница "Health" в admin 8.4.0 и новее перечисляет каждый включённый планшет, который не работает, с той же причиной, что и на его карточке: неверные настройки, неудачный запуск, MQTT-брокер, который не запущен, или отклонённый ключ API. Она также предупреждает о каждом онлайн-планшете со свободным местом в хранилище менее 10 %, по последнему статусу. Планшет, который только офлайн, там не отображается: admin сообщает об офлайн-устройствах самостоятельно.

Поля планшета:

- **Name**: отображается на карточке, не более 64 символов. Если поле пустое, используется ID объекта.
- **Object ID**: латинские буквы, цифры, `_` и `-`, не более 32 символов, уникальный без учета регистра, и не `info`. После создания планшета его нельзя изменить, поскольку от него зависят объекты и их история. Чтобы использовать другой ID, создайте новый планшет и удалите старый.
- **Transport**: `REST` или `MQTT`. При переключении все поля сохраняются, поэтому при возврате восстанавливаются хост или ID темы.
- **Host and port** (только для REST): имя хоста или IP-адрес без `http://`, пути и зоны IPv6 (`%wlan0`); порт по умолчанию 8080.
- **ID топика** (только для MQTT): имя устройства FreeKiosk из его настроек MQTT, не более 64 символов; если поле пустое, используется ID объекта. FreeKiosk передает имя без изменений (например, название модели `KFTRPWI`); адаптер сравнивает его в нижнем регистре, игнорируя все символы, кроме `a-z`, `0-9`, `_` и `-`, которые приводятся как `_`, поэтому `KFTRPWI` и `kftrpwi`, или `Wall Display` и `wall_display`, - это один и тот же планшет. ID топиков должны быть уникальными в таком виде.

Пока вкладка MQTT не заполнена (порт, базовая тема, пользователь или пароль), планшет MQTT нельзя добавить или включить, а включенный планшет нельзя сохранить с MQTT, будь то переключение на MQTT или уже используемый MQTT; сообщение предлагает сначала заполнить вкладку MQTT. Отключенный планшет можно редактировать и переключать на MQTT, а включить его можно, когда вкладка MQTT заполнена полностью.

### Обновление с версии 0.1.x

При первом запуске этой версии таблица устройств в настройках экземпляра преобразуется в объекты устройств, по одному на каждую строку, с сохранением настроек таблицы. Ничего не удаляется. Строки без пригодного ID объекта, строки, чей ID объекта используется дважды (без учета регистра), и строки после 50-й не преобразуются: журнал выводит для каждой из них предупреждение с ее именем, транспортом, хостом, портом и ID темы, чтобы вы могли добавить их заново в Device Manager. Планшет, который версия 0.1.x удалила из таблицы, но сохранила из-за пользовательских настроек, например истории, отображается как отключенный с отсутствующими настройками в качестве ошибки; отредактируйте его, чтобы снова использовать, или удалите. После этого таблицы в настройках больше нет, и JSON-экспорт настроек экземпляра больше не содержит планшетов (резервная копия объектов их содержит).

Если вы впоследствии вернетесь к версии 0.1.x, она не найдет планшетов и ничего не удалит. Но сохранение настроек экземпляра 0.1.x записывает пустую таблицу, и при следующем запуске 0.1.x удаляется каждый планшет, у состояний которого нет пользовательских настроек. Перед сохранением заново введите планшеты с их прежними ID объектов в настройках 0.1.x.

## Безопасность

Встроенный брокер и REST API FreeKiosk не шифруются. Держите оба внутри локальной сети, никогда не пробрасывайте их порты в интернет и используйте пароль брокера, который нигде больше не применяется.

Любой, кто может отправлять сообщения экземпляру адаптера, может добавлять, изменять и удалять планшеты, а API-ключ REST отправляется на хост, указанный для планшета. ioBroker по умолчанию разрешает это только группе администраторов; оставьте разрешение `sendto` за администраторами. То же относится к тому, кто может изменять объекты адаптера, поскольку хост планшета хранится в его объекте устройства.

## Штаты

Каждый планшет — это объект устройства, названный по его ID объекта.

| Канал      | Содержание                                                                                                                                                                                                                                                                                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info`     | `unreachable` (истина, пока планшет не в сети), последнее обновление, транспорт, версия FreeKiosk, модель, производитель, версия Android, IP, владелец устройства и режим киоска                                                                                                                                                                    |
| `battery`  | уровень заряда, зарядка, температура                                                                                                                                                                                                                                                                                                                |
| `screen`   | включение и выключение экрана, яркость, заставка (активна, и переключатель, показывающий последнюю подтвержденную команду, поскольку FreeKiosk не сообщает эту настройку), переключатель автояркости                                                                                                                                                |
| `webview`  | текущий URL (доступен для записи для перехода), загрузка, возможность вернуться назад, ротация URL                                                                                                                                                                                                                                                  |
| `wifi`     | SSID, уровень сигнала (dBm и %)                                                                                                                                                                                                                                                                                                                     |
| `sensors`  | освещенность, приближение; через MQTT также движение и постоянное обнаружение движения                                                                                                                                                                                                                                                              |
| `audio`    | объем                                                                                                                                                                                                                                                                                                                                               |
| `system`   | занятая память, свободное место в хранилище                                                                                                                                                                                                                                                                                                         |
| `images`   | пути к последнему скриншоту и фотографиям с камеры с временем их создания; через MQTT также переключатели автосъемки и интервалы                                                                                                                                                                                                                    |
| `commands` | перезагрузка, пробуждение, перезапуск устройства, очистка кэша, блокировка, перезапуск интерфейса, открытие экрана PIN-кода настроек, остановка аудио и сигнал, скриншот, фотографии с камеры, запуск и остановка ротации URL, синтез речи, всплывающее уведомление (toast), запуск приложения, выполнение JavaScript, воспроизведение аудио, режим |
| `remote`   | D-pad и кнопки навигации, клавиша, комбинация клавиш и ввод текста                                                                                                                                                                                                                                                                                  |

- Кнопки: запись `true`.
- `screen.autoBrightness` позволяет FreeKiosk устанавливать яркость по датчику освещенности. Выключение этого параметра возвращает яркость, заданную вручную, а запись `screen.brightness` также его выключает. FreeKiosk игнорирует оба варианта, когда его управление яркостью отключено.
- `commands.openSettings` открывает экран ввода PIN-кода в настройках FreeKiosk; сам PIN-код все равно нужно ввести на планшете.
- `webview.url` принимает URL в формате http(s).
- `commands.audioPlay` принимает URL или JSON, например `{"url":"http://...","loop":false,"volume":50}`.
- `commands.mode` принимает `{"mode":"webview","url":"http://..."}`, `{"mode":"external_app","package":"com.example.app"}` или `{"mode":"media_player"}`. `url` должен быть http(s).
- Изображения хранятся в файловом хранилище экземпляра. Чтобы показать изображение в vis, используйте путь из `images.*`; веб-адаптер отдает его как `/freekiosk.0/<id>/<file>`.
- Если после отправки команды ничего не происходит, сначала проверьте в FreeKiosk, включена ли опция "Allow remote control". Если она выключена, REST отклоняет команды, а планшет с MQTT на них не подписывается. В обоих случаях адаптер записывает предупреждение в журнал и не подтверждает команду.
- Команда считается подтвержденной только после доставки: по REST - когда планшет ответил об успехе, по MQTT - когда брокер передал её в подписку команд планшета. Если планшет не в сети, команда отбрасывается с предупреждением и не ставится в очередь.

## Известные пределы

- Переключение автояркости и открытие экрана ввода PIN-кода настроек требуют FreeKiosk 2.1.0 или новее. Через REST старые версии отклоняют обе команды, и адаптер записывает предупреждение в лог; через MQTT они их игнорируют, и `screen.autoBrightness` возвращается к сообщенному значению при следующем статусе.
- FreeKiosk до версии 2.1.0 перестает отправлять свой статус по MQTT после переподключения к брокеру ([RushB-fr/freekiosk#328](https://github.com/RushB-fr/freekiosk/issues/328)): планшет остается онлайн в ioBroker и продолжает принимать команды, но его состояния могут перестать обновляться. Обновите FreeKiosk до версии 2.1.0 или новее. Планшеты с REST это не касается.
- Через MQTT FreeKiosk до версии 2.1.1 игнорирует команды перезапуска интерфейса, блокировки, нажатия клавиши, комбинации клавиш и ввода текста ([RushB-fr/freekiosk#438](https://github.com/RushB-fr/freekiosk/pull/438)). Обновите FreeKiosk до версии 2.1.1 или новее. Планшеты с REST это не касается.
- При каждом запуске адаптер восстанавливает имена, роли и единицы измерения своих состояний и каналов, поэтому имя, изменennoe в обозревателе объектов, не сохраняется. Имя самого планшета (его объект устройства) остается вашим и не меняется. Пользовательские настройки, например история, сохраняются.
- Один API-ключ и один логин к брокеру используются всеми планшетами.
- Шифрования нет: REST API FreeKiosk работает по обычному HTTP, а брокер не использует TLS, поэтому API-ключ, логин к брокеру и команды передаются по сети без шифрования. Держите планшеты в доверенной сети.
- Адаптер считывает конфигурацию планшета при запуске и при использовании Device Manager. Если вы измените или удалите объект устройства планшета в дереве объектов или с помощью скрипта, изменение вступит в силу при следующем запуске экземпляра; до этого планшет продолжает работать со старыми значениями, а его карточка показывает сохраненные.
- MQTT-брокер остается открытым после того, как последний MQTT-планшет был удален или отключен, и сохраняет свой порт до перезапуска экземпляра.

## Логотип

Значок адаптера создан на основе логотипа FreeKiosk из [RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk) (перерисован, с добавленными сигнальными волнами) и используется по лицензии MIT этого проекта. Текст лицензии поставляется вместе с адаптером в [THIRD-PARTY-NOTICES.md](/#/docs/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.0.1 (2026-12-21)
* (typhosj) Requires Node.js 22.19 or newer: the MQTT broker library needs it since 1.0.0

### 1.0.0 (2026-12-21)
* (typhosj) First stable version, without breaking changes against 0.3.0
* (typhosj) On the "Health" page of admin 8.4.0 and later, the adapter lists every enabled tablet that does not work and why: invalid settings, a failed start, an MQTT broker that does not run, or a rejected REST API key. It also warns about online tablets with less than 10 % free storage
* (typhosj) While a tablet is offline, the Device Manager disables the controls of its card (admin 8.3.30 and later)
* (typhosj) Requirements: FreeKiosk 2.1.1 or newer is recommended
* (typhosj) Dependencies updated: @iobroker/dm-utils 3.3.0
* (typhosj) REST: a tablet that answers 401 shows "API key rejected" or "API key required" on its Device Manager card

### 0.3.0 (2026-12-11)
* (typhosj) (breaking) `info.online` is replaced by `info.unreachable` (role `indicator.maintenance.unreach`), so vis and iot recognize offline tablets (issue #10). The value is inverted: `true` means the tablet is offline. Adjust scripts and vis views that read `info.online`. A tablet deletes its `info.online` when it starts; a state with custom settings such as history is kept until the custom settings are removed.
* (typhosj) `screen.autoBrightness` is now a switch, also on the Device Manager card (FreeKiosk 2.1.0 or newer)
* (typhosj) New button `commands.openSettings` opens the settings PIN screen on the tablet (FreeKiosk 2.1.0 or newer)
* (typhosj) Known limits updated: the MQTT status after a reconnect is fixed in FreeKiosk 2.1.0; over MQTT, FreeKiosk before 2.1.1 ignores restart UI, lock and the keyboard commands; the REST API key and the broker login travel unencrypted

### 0.2.0 (2026-12-06)
* (typhosj) (breaking) Tablets are now added, edited and deleted in the Device Manager (tab "Tablets" and admin sidebar) instead of the table in the instance settings; changes apply at once without a restart (issue #5). The first start migrates the table to device objects. Requires admin 7.8.21 or newer. After a downgrade to 0.1.x, re-enter the tablets before saving the settings.
* (typhosj) `info.connection` is true only while at least one tablet is enabled, every enabled tablet runs and every running tablet is online.
* (typhosj) The MQTT broker starts with the first MQTT tablet and is tried again when an MQTT tablet is added, edited or enabled.
* (typhosj) The Device Manager cards have controls for screen, screensaver, brightness, volume and page reload, and a details dialog with FreeKiosk version, Android version, IP address and battery level
* (typhosj) Objects with custom settings such as history are no longer deleted: deleting such a tablet is refused with a list of these states, and a tablet switched to REST keeps its MQTT-only states until the custom settings are removed
* (typhosj) MQTT: the broker closes a connection that sends no login within 10 s and accepts at most 4 connections without login from one address, so idle connections from one host can no longer lock the tablets out
* (typhosj) MQTT: a subscription with a wildcard in place of the topic ID is refused
* (@GermanBluefox) The port of the MQTT broker is reported to js-controller 8, which warns when a port is used twice

### 0.1.0 (2026-11-05)
* (typhosj) MQTT: an empty image from the tablet no longer replaces the last stored image
* (typhosj) MQTT: commands are refused with a warning while "Allow remote control" is off in FreeKiosk, instead of being acknowledged
* (typhosj) MQTT: new states `images.screenshotEnabled` and `images.cameraEnabled`; a screenshot or camera capture of a stream that is off in FreeKiosk is refused with a warning instead of being acknowledged
* (typhosj) MQTT: the broker closes a client that publishes to a `$SYS/` topic
* (typhosj) MQTT: topic IDs match regardless of case and of characters other than a-z, 0-9, _ and -, because FreeKiosk sends its device name unchanged (such as `KFTRPWI`); commands go out in the spelling the tablet uses
* (typhosj) MQTT: the log says when the broker does not start because no MQTT tablet is configured, and names the topic ID to enter for a tablet that is not in the device table
* (typhosj) Screenshots and camera photos are stored one at a time per tablet and kind, so an older image can no longer overwrite a newer one; over REST, presses during a download lead to one more download
* (typhosj) The adapter now stops at once even while a connection to the broker is still being set up
* (typhosj) Names, roles and units of the adapter's objects are restored on every start
* (typhosj) The time states `info.lastUpdate` and `images.*Time` have the unit ms
* (typhosj) The web view URL and the display mode URL must start with http:// or https://; spaces around the web view URL are removed before it is sent
* (typhosj) The settings check object IDs, hosts, topic IDs, the base topic and the MQTT login before saving; object IDs and topic IDs must be unique
* (typhosj) REST: a host with an IPv6 zone (such as `%wlan0`) is rejected, because no URL can be built from it
* (typhosj) The objects and images of a tablet whose row was deleted from the device table are deleted at the next start
* (typhosj) REST: a tablet that answers 401 while no API key is set is logged as "requires an API key"; error messages keep the HTTP status even when the tablet's error answer is too large

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 typhosj <typhosj@gmx.de>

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
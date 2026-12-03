---
chapters: {"pages":{"en/adapterref/iobroker.freekiosk/README.md":{"title":{"en":"ioBroker.freekiosk"},"content":"en/adapterref/iobroker.freekiosk/README.md"},"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md":{"title":{"en":"Third-party notices"},"content":"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.freekiosk/README.md
title: ioBroker.freekiosk
hash: yDfx65TBq3mML535rozWvhDFRz0uQzlGuWmdkXMNSt0=
---
![Логотип](../../../en/adapterref/iobroker.freekiosk/admin/freekiosk.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.freekiosk.svg)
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

- FreeKiosk 2.0.0 или новее (проверено с 2.0.0 и 2.1.0-beta.1)
- Node.js 22.12 или новее

## Настройка через REST

1. В FreeKiosk откройте Настройки > Дополнительно > REST API, включите его и запомните порт (по умолчанию 8080). При желании задайте API-ключ.
2. Включите в FreeKiosk опцию "Allow remote control", иначе планшет будет отклонять все команды.
3. В настройках адаптера добавьте строку в таблицу устройств (см. ниже): транспорт `REST`, хост и порт планшета. Если вы задали API-ключ, введите его на вкладке REST.
4. На вкладке REST также задается интервал опроса в секундах (по умолчанию 30, допустимо от 5 до 3600; значения вне этого диапазона приводятся к границам). Новый опрос начинается только после завершения предыдущего.

## Настройка через MQTT

1. В настройках адаптера откройте вкладку MQTT и задайте порт (по умолчанию 1886), имя пользователя и пароль. Базовый топик (по умолчанию `freekiosk`) должен совпадать с базовым топиком в настройках MQTT FreeKiosk.
2. В FreeKiosk откройте Настройки > Дополнительно > MQTT и укажите в качестве брокера хост ioBroker, порт, тот же логин и пароль, тот же базовый топик и имя устройства.
3. Включите в FreeKiosk опцию "Allow remote control".
4. Добавьте строку в таблицу устройств (см. ниже) с транспортом `MQTT` и именем устройства FreeKiosk в качестве ID топика. Брокер запускается только после того, как в таблице появится MQTT-планшет; до этого FreeKiosk сообщает "connection refused". Планшет, который подключается под ID топика, отсутствующим в таблице, записывается в журнал с этим ID топика, который нужно внести.

Только через MQTT: обнаружение движения, постоянное обнаружение движения, периодические скриншоты и фотографии с камеры, а также их интервалы. Скриншоты и фотографии с камеры работают через оба транспорта: через REST адаптер загружает их напрямую при нажатии кнопки (скриншот в формате PNG, фото с камеры в формате JPEG); через MQTT планшет публикует их (JPEG) в брокер, но только для потоков изображений, включенных в настройках MQTT FreeKiosk. `images.screenshotEnabled` и `images.cameraEnabled` показывают, какие из них включены; съемка с выключенного потока отклоняется с предупреждением.

## Таблица устройств

Одна строка на планшет, до 50 строк. Строка, не прошедшая проверку, записывается в журнал и пропускается; остальные планшеты продолжают работать.

При удалении строки адаптер удаляет объекты этого планшета и сохраненные изображения при следующем запуске (сохранение настроек перезапускает адаптер). Если у одного из его состояний есть пользовательские настройки, например история, адаптер сохраняет все объекты и изображения этого планшета, записывает в журнал предупреждение с указанием этих состояний и удаляет их при первом запуске после того, как вы удалите пользовательские настройки. То же относится к состояниям, доступным только через MQTT, у планшета, переключенного на REST. Отключенная строка или строка, не прошедшая проверку, сохраняет свои объекты. Изменение ID объекта строки считается удалением старого планшета и добавлением нового.

- **ID объекта**: латинские буквы ASCII, цифры, `_` и `-`, не более 32 символов, уникальный без учета регистра, и не `info`.
- **Транспорт**: `REST` или `MQTT`.
- **Хост и порт** (только для REST): имя хоста или IP-адрес без `http://`, пути или зоны IPv6 (`%wlan0`); порт по умолчанию 8080. Строки MQTT не требуют ни того, ни другого.
- **ID топика** (только для MQTT): имя устройства FreeKiosk из его настроек MQTT, не более 64 символов; если поле пустое, используется ID объекта. FreeKiosk передает имя без изменений (например, название модели `KFTRPWI`); адаптер сравнивает его в нижнем регистре, игнорируя все символы, кроме `a-z`, `0-9`, `_` и `-`, которые приводятся как `_`, поэтому `KFTRPWI` и `kftrpwi`, или `Wall Display` и `wall_display`, - это один и тот же планшет. ID топиков должны быть уникальными в таком виде.

## Безопасность

Встроенный брокер и REST API FreeKiosk не шифруются. Держите оба внутри локальной сети, никогда не пробрасывайте их порты в интернет и используйте пароль брокера, который нигде больше не применяется.

## Штаты

Каждый планшет - это объект устройства, названный по его ID в таблице устройств.

| Канал      | Содержание                                                                                                                                                                                                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info`     | флаг online, время последнего обновления, транспорт, версия FreeKiosk, модель, производитель, версия Android, IP, владелец устройства и режим киоска                                                                                                                                              |
| `battery`  | уровень заряда, зарядка, температура                                                                                                                                                                                                                                                              |
| `screen`   | экран вкл./выкл., яркость, заставка (активна, а также переключатель, который показывает последнюю подтвержденную команду, поскольку FreeKiosk не сообщает эту настройку), автояркость (только чтение)                                                                                             |
| `webview`  | текущий URL (доступен для записи для перехода), загрузка, возможность вернуться назад, ротация URL                                                                                                                                                                                                |
| `wifi`     | SSID, уровень сигнала (dBm и %)                                                                                                                                                                                                                                                                   |
| `sensors`  | освещенность, приближение; через MQTT также движение и постоянное обнаружение движения                                                                                                                                                                                                            |
| `audio`    | объем                                                                                                                                                                                                                                                                                             |
| `system`   | занятая память, свободное место в хранилище                                                                                                                                                                                                                                                       |
| `images`   | пути к последнему скриншоту и фотографиям с камеры с временем их создания; через MQTT также переключатели автосъемки и интервалы                                                                                                                                                                  |
| `commands` | перезагрузка страницы, пробуждение, перезагрузка устройства, очистка кэша, блокировка, перезапуск интерфейса, остановка аудио и сигнал, скриншот, фотографии с камеры, запуск и остановка ротации URL, синтез речи, toast, запуск приложения, выполнение JavaScript, воспроизведение аудио, режим |
| `remote`   | D-pad и кнопки навигации, клавиша, комбинация клавиш и ввод текста                                                                                                                                                                                                                                |

- Кнопки: запись `true`.
- `webview.url` принимает URL в формате http(s).
- `commands.audioPlay` принимает URL или JSON, например `{"url":"http://...","loop":false,"volume":50}`.
- `commands.mode` принимает `{"mode":"webview","url":"http://..."}`, `{"mode":"external_app","package":"com.example.app"}` или `{"mode":"media_player"}`. `url` должен быть http(s).
- Изображения хранятся в файловом хранилище экземпляра. Чтобы показать изображение в vis, используйте путь из `images.*`; веб-адаптер отдает его как `/freekiosk.0/<id>/<file>`.
- Если после отправки команды ничего не происходит, сначала проверьте в FreeKiosk, включена ли опция "Allow remote control". Если она выключена, REST отклоняет команды, а планшет с MQTT на них не подписывается. В обоих случаях адаптер записывает предупреждение в журнал и не подтверждает команду.
- Команда считается подтвержденной только после доставки: по REST - когда планшет ответил об успехе, по MQTT - когда брокер передал её в подписку команд планшета. Если планшет не в сети, команда отбрасывается с предупреждением и не ставится в очередь.

## Известные пределы

- Автояркость пока можно считывать, но переключать пока нельзя.
- FreeKiosk до версии 2.1.0-beta.1 включительно перестает отправлять свой статус по MQTT после повторного подключения к брокеру ([RushB-fr/freekiosk#328](https://github.com/RushB-fr/freekiosk/issues/328)): планшет остается онлайн в ioBroker и по-прежнему принимает команды, но его состояния могут перестать обновляться. Исправление влито в FreeKiosk и войдет в его следующий релиз. Планшеты с REST не затронуты.
- Адаптер восстанавливает названия, роли и единицы измерения своих объектов при каждом запуске, поэтому название, изменённое в браузере объектов, не сохраняется. Пользовательские настройки, например история, сохраняются.
- Один API-ключ и один логин к брокеру используются всеми планшетами.
- Для брокера TLS не поддерживается.

## Логотип

Значок адаптера создан на основе логотипа FreeKiosk из [RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk) (перерисован, с добавленными сигнальными волнами) и используется по лицензии MIT этого проекта. Текст лицензии поставляется вместе с адаптером в [THIRD-PARTY-NOTICES.md](/#/docs/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (typhosj) Objects with custom settings such as history are no longer deleted: a tablet removed from the device table keeps its objects, and a tablet switched to REST keeps its MQTT-only states, until the custom settings are removed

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
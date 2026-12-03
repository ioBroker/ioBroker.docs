---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.heos/README.md
title: ioBroker.heos
hash: Rpc6npAz5/YjiTzaiIzuwaAoNHCAsTtJfCNQAdzZKX8=
---
![Логотип](../../../en/adapterref/iobroker.heos/admin/heos.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.heos.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.heos.svg)
![Количество установок (последнее)](https://iobroker.live/badges/heos-installed.svg)
![Количество установок (stable)](https://iobroker.live/badges/heos-stable.svg)
![Известные уязвимости](https://snyk.io/test/github/withstu/ioBroker.heos/badge.svg)
![NPM](https://nodei.co/npm/iobroker.heos.png?downloads=true)

# ioBroker.heos

Управляйте своими колонками и ресиверами HEOS (Denon, Marantz) из ioBroker: воспроизведение, пауза, громкость, выключение звука, группы, избранное, плейлисты и информация о текущем треке.

## Быстрый старт

1. **Установите** адаптер в ioBroker Admin (Адаптеры → поиск «heos») и создайте экземпляр.
2. **Необязательно: введите данные учетной записи HEOS** (вкладка «Настройки учетной записи»). Она нужна только для избранного (пресетов) и плейлистов. Всё остальное работает и без неё.
3. **Сохраните и запустите.** Адаптер сам находит ваши устройства HEOS в сети. Через несколько секунд каждое устройство появляется в `heos.0.players.<player id>`.
4. **Используйте.** Самые важные состояния каждого плеера:

| Состояние                                              | Что он умеет                                                                 |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `play`, `pause`, `stop`, `next`, `prev`                | Кнопки управления воспроизведением                                           |
| `volume`                                               | Громкость 0-100                                                              |
| `muted`                                                | Выключение звука вкл/выкл                                                    |
| `current_title`, `current_artist`, `current_image_url` | Что сейчас воспроизводится                                                   |
| `power`                                                | Устройство включено/в режиме ожидания (только на поддерживаемых устройствах) |

**Quick Select** (только на некоторых моделях, например Denon Home, Denon Home Sound Bar 550, HEOS Bar, AV-ресиверы): `quick_select_supported` показывает, поддерживает ли плеер эту функцию. Если да, папка `quick_selects` содержит по одной записи на каждый Quick Select с именем из приложения HEOS, кнопку `play` для вызова и кнопку `save` для сохранения текущего состояния. Что именно сохраняется, зависит от устройства (например, вход, режим звука, громкость).

**Пресеты групп** (HEOS 3.34 или новее): группы, сохраненные в приложении HEOS, появляются в папке `group_presets`. Для каждой указаны имя, плееры, их идентификаторы (`pids`; недоступные плееры отсутствуют), текущее состояние (Active, Inactive, Disabled) и кнопка `apply`, которая объединяет плееры в группу. `group_presets_supported` показывает, поддерживает ли ваша система HEOS эту функцию. HEOS не сохраняет ведущего группы в пресете. Чтобы выбрать его, запишите идентификатор плеера из пресета в `leader` перед нажатием `apply` (пусто = решает HEOS). Адаптер подтверждает корректное значение через `ack`. Идентификатор плеера, не входящего в пресет, только записывается в журнал как предупреждение. Значение сохраняется при обновлении пресетов. `state` сообщается устройством и не всегда обновляется после `apply`.

**AV-ресиверы (Denon, Marantz):** этот адаптер управляет всем, что работает через HEOS (потоковое воспроизведение, группы, избранное, информация о текущем треке). Для самого ресивера, то есть входов, зон, режимов звука и уровней каналов, используйте также [адаптер Denon/Marantz](https://github.com/iobroker-community-adapters/ioBroker.denon). Оба адаптера могут работать одновременно.

Чтобы воспроизвести избранное, один раз нажмите `heos.0.sources.1028.browse`. Затем адаптер создаст кнопку `play` для каждого избранного элемента в папке `heos.0.sources.1028`. Для плейлистов используйте `heos.0.sources.1025.browse`.

### Плееры не найдены?

- ioBroker и устройства HEOS должны находиться в **одной сети**. Поиск использует multicast (SSDP), который часто блокируется между VLAN или подсетями либо в сети Docker bridge.
- **ioBroker в Docker**: используйте сетевой режим `host` или `macvlan`, либо укажите IP-адрес одного из устройств HEOS в разделе «Расширенные настройки → Предпочтительные IP-адреса». Одного устройства достаточно, так как оно сообщает о всех остальных.
- Устройства должны принимать соединения по **TCP-порту 1255** (его можно отключить в расширенных настройках HEOS, `https://<device-ip>/settings/`).

## Объяснение настроек

**Настройки учетной записи**

- **Имя пользователя / Пароль**: ваша учетная запись HEOS. Нужна только для избранного и плейлистов.

**Общие настройки**

- **Настройки очереди**: что происходит при запуске плейлиста. Его можно воспроизвести сейчас, поставить следующим, добавить в конец или заменить очередь и начать воспроизведение.
- **Область команд**: какие плееры получают команду `scope/[cmd]` (все плееры, все ведущие групп или идентификаторы плееров из `heos.0.command_scope_pid`).
- **Шаг громкости**: на сколько изменяют громкость `volume_up` и `volume_down`.
- **Автоматическое воспроизведение**: автоматически запускает музыку после подключения плеера или выключения звука. Его можно отключить для каждого плеера состоянием `auto_play`.
- **Выключение звука по регулярному выражению**: выключает звук плеера, пока информация о песне соответствует шаблону текста, например чтобы заглушать рекламу. Пример для Spotify: `spotify:ad:|Advertisement`.
- **Перезагрузка при сбое**: перезагружает устройство HEOS, если адаптер определяет, что оно больше не отвечает должным образом.

**Расширенные настройки**: обычно здесь ничего менять не нужно.

- **Heartbeat**: как часто (мс) проверяется соединение и сколько неудачных проверок допускается до переподключения.
- **Поиск**: как долго (мс) и как часто (мс) адаптер ищет устройства.
- **Переподключение / Тайм-аут запроса**: время ожидания перед переподключением (мс) и время ожидания ответа от устройства (с).
- **Сеть**: исходный UDP-порт для поиска устройств (0 = автоматически), предпочтительные IP-адреса (через запятую, используются, если автоматический поиск не сработал) и возможность полностью отключить автоматический поиск. **Зашифрованное соединение**: подключение через TLS на порту 1265 вместо порта 1255 (HEOS 3.67 или новее). Нужно только если порт 1255 отключен на ваших устройствах или вы хотите зашифрованное соединение. Порт 1265 по умолчанию отключен на устройствах. Включите его для каждого устройства в приложении HEOS (Мои устройства → Расширенные настройки) или в `https://<device IP>/settings/`, иначе соединение будет отклонено.

Состояние плеера `ignore_broadcast_cmd` определяет, игнорирует ли плеер команды, отправленные всем плеерам (например, `player/set_mute&state=on` или кнопки `play` пресетов и плейлистов).

## Отказ от ответственности

HEOS, DENON и Marantz являются товарными знаками D\&M Holdings Inc. Разработчики данного модуля никоим образом не поддерживают и не связаны с D\&M Holdings Inc., а также с какими-либо связанными с ней дочерними компаниями, логотипами или товарными знаками.

## Ссылка

Используемый API HEOS (HEOS CLI) описан здесь: <https://rn.dmglobal.com/usmodel/HEOS_CLI_ProtocolSpecification-Version-1.24.pdf>

## Расширенное использование

### Государства и их значение

### Командное государство

Управлять плеером HEOS можно с помощью различных состояний плеера. Для более продвинутого управления плеерами можно использовать состояние команды. С одной стороны, существует одно глобальное состояние команды (heos.0.command) для управления всем адаптером или несколькими плеерами одной командой. С другой стороны, существует состояние команды для каждого плеера отдельно.

#### Состояние команды HEOS (heos.0.command)

- `system/connect` Попробуйте подключиться к HEOS.
- `system/disconnect` Отключитесь от HEOS
- `system/reconnect` Отключите и подключите
- `system/load_sources` Перезагрузить источники
- `system/reboot` Перезагрузите подключенный плеер.
- `system/reboot_all` Перезагрузите всех игроков.
- `group/set_group?pid=<pid1>,<pid2>,...`: Установить группу со списком идентификаторов игроков, например `group/set_group?pid=12345678,12345679`.
- `group/set_group?pid=<pid1>`: Удалить существующую группу, например, "group/set\_group?pid=12345678"
- `group/ungroup_all` Удалить все группы
- `group/group_all` Объедините всех игроков в одну группу.
- `player/[cmd]` Отправьте команду всем игрокам. Например: player/set\_mute\&state=on
- `leader/[cmd]` Отправьте команду всем ведущим игрокам. Например: leader/set\_mute\&state=on
- `scope/[cmd]`: Отправьте команду в указанную область видимости всем игрокам, игрокам, указанным в начале списка, или игрокам с идентификаторами, разделенными запятыми, в поле scope\_pids.
- `...` Все остальные команды пытаются отправить в HEOS (подробности см. в PDF-файле с описанием API HEOS).

#### Состояние команды игрока (heos.0.players.123456789.command)

Примечание: Возможно использование нескольких команд, если они разделены символом вертикальной черты, например: set\_volume\&level=20|play\_preset\&preset=1

- `set_volume?level=0|1|..|100` Установите громкость проигрывателя.
- `set_play_state?state=play|pause|stop`: Установить состояние игрока
- `set_play_mode?repeat=on_all|on_one|off&shuffle=on|off` Установите режим повтора и перемешивания.
- `set_mute?state=on|off`: Отключить звук у плеера
- `volume_down?step=1..10`: Меньший объем
- `volume_up?step=1..10`: Увеличьте громкость
- `play_next`: Воспроизвести далее
- `play_previous`: Воспроизвести предыдущую запись
- `play_preset?preset=1|2|..|n`: Воспроизвести предустановку n
- `play_stream?url=url_path`: Воспроизвести URL-поток
- `add_to_queue?sid=1025&aid=4&cid=[CID]` Воспроизвести плейлист с \[CID] на плеере (подсказки: 1 – воспроизвести сейчас; 2 – воспроизвести следующий; 3 – добавить в конец; 4 – заменить и воспроизвести)

### Пресеты и плейлисты

Каждый источник, например, предустановки/избранное или плейлисты, находится в папке состояния источников. `heos.0.sources` Ваши пресеты/избранное можно найти в подпапке с ID 1028, а плейлисты — в подпапке с ID 1025. Изначально адаптер не создает ваши индивидуальные пресеты и плейлисты, поскольку для запуска обновления необходимо установить следующие состояния в значение true:

- Предустановки/Избранное: `heos.0.sources.1028.browse`
- Плейлисты: `heos.0.sources.1025.browse` После этого адаптер создает состояния для предустановок или плейлистов, чтобы вы могли легко воспроизводить предустановку на всех плеерах.

### Извлечение цвета изображения

В версии 1.7.6 основные цвета обложки песни извлекаются и сохраняются в трех новых состояниях проигрывателя:

- **current\_image\_color\_palette** : Основные цвета, выбранные с помощью node-vibrant.
- **current\_image\_color\_background** : Цвет с наибольшим количеством элементов на изображении. Может использоваться в качестве фонового цвета для элементов управления проигрывателя в VIS.
- **current\_image\_color\_foreground** : Цвет, занимающий второе место по численности на изображении и обладающий хорошим контрастом по отношению к цвету фона. Может использоваться в качестве цвета текста для элементов управления проигрывателя в VIS.

## Искать

Функция перемотки работает не на всех источниках. Spotify и Amazon Music поддерживают перемотку.

## СкажиЭто

[Адаптер SayIt](https://github.com/ioBroker/ioBroker.sayit) поддерживается.

![Сайит](../../../en/adapterref/iobroker.heos/docs/media/sayit.png)
![Sayit Config](../../../en/adapterref/iobroker.heos/docs/media/sayit-config.png)

## Материальный пользовательский интерфейс

Поддерживается [адаптер Material UI](https://github.com/ioBroker/ioBroker.material) .

![Материал](../../../en/adapterref/iobroker.heos/docs/media/material-ui.png)

## ВИС

### Установка

- Создайте следующие строковые состояния:
  - 0\_userdata.0.heos.queue\_pid
  - 0\_userdata.0.heos.queue\_html
  - 0\_userdata.0.heos.browse\_result\_html

### Вид игрока

- Откройте файл: [player\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/player_view.json)
- Замените 123456789 на PID игрока.
- Импортируйте представление в VIS

![Вид игрока](../../../en/adapterref/iobroker.heos/docs/media/player-view.png)

### Предустановки

- Нажмите кнопку `heos.0.sources.1028.browse` для загрузки предустановок
- Откройте файл: [presets\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/presets_view.json)
- Импортируйте представление в VIS

![Конфигурация предустановок](../../../en/adapterref/iobroker.heos/docs/media/presets-config.png)
![Предустановки](../../../en/adapterref/iobroker.heos/docs/media/presets.png)

### Очередь

- Виджет очереди: [queue\_player\_widget.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/queue_player_widget.json)
- Просмотр очереди: [queue\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/queue_view.json)
- Скрипт генерации HTML-очереди: [queue.js](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/scripts/queue.js)

![Виджет очереди](../../../en/adapterref/iobroker.heos/docs/media/queue-widget.png)

### Просмотреть источники

- Виджет просмотра: [browse\_player\_widget.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/browse_player_widget.json)
- Просмотр: [browse\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/browse_view.json)
- Скрипт генерации HTML-кода для просмотра: [browser.js](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/scripts/browse.js)

![Просмотреть виджет](../../../en/adapterref/iobroker.heos/docs/media/browse-widget.png)
![Просмотрите источники](../../../en/adapterref/iobroker.heos/docs/media/browse-sources.png)
![Просмотрите меню на TuneIn](../../../en/adapterref/iobroker.heos/docs/media/browse-tunein.png)

В качестве альтернативы можно использовать скрипт от Uhula: <https://forum.iobroker.net/post/498779>

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (cavernerg) Encrypted connection: README and settings help explain that port 1265 has to be enabled on the devices first
* (cavernerg) Group presets: new states `pids` (player ids of the preset) and `leader` (optional player id that leads the group when the preset is applied, confirmed with ack if it is a player of the preset)
* (cavernerg) Group presets: a second `apply` of the same preset was skipped or logged as "Response timed out" (the request time of `apply_group_preset` was never cleared)

### 3.3.0 (2026-11-27)
* (Schimi1983) Player timers use the adapter timer functions, so they are cleaned up reliably when the adapter stops
* (Schimi1983) Fix warnings "State ...quick_selects.<n>.connected has no existing object" on start/stop
* (Schimi1983) Player objects are only written when they are new or changed (less load on start and on player changes, history/smartName settings are kept)
* (withstu) Update dependencies
* (Schimi1983) README: quick start, troubleshooting and plain-language explanation of all settings; removed dead badge, updated API link to spec v1.24
* (Schimi1983) Settings: the heartbeat interval field was labelled "Volume step"
* (Schimi1983) Fix state metadata: buttons are write-only, `volume_lock` uses role `switch`, `connected_ip` uses role `info.ip`, `group_volume` gets range 0-100, valid time units
* (Schimi1983) Remove roles from folder objects, set `dataSource` to `push`, translate the heartbeat header in the settings
* (Schimi1983) New player state `update_available`: shows if a firmware update is available (checked on connect and once a day)
* (Schimi1983) README: hint to the Denon/Marantz adapter for receiver functions (inputs, zones, sound modes)
* (cavernerg) fix: do not share one array between preferred and next connect IPs
* (cavernerg) fix: refill connect list when SSDP discovery is disabled
* (cavernerg) fix: abandon startPlayers when the connection changed meanwhile
* (Schimi1983) Quick Select: new player state `quick_select_supported` and folder `quick_selects` with name, `play` and `save` button per Quick Select (only on supported devices)
* (Schimi1983) Group presets: new folder `group_presets` with name, players, state and `apply` button per preset from the HEOS app, plus indicator `group_presets_supported`
* (Schimi1983) New option "Encrypted connection" (TLS, port 1265) in the advanced settings, for HEOS 3.67 or newer

### 3.2.4 (2026-10-04)
* (withstu) Update dependencies
* (withstu) Fix #549

### 3.2.3 (2026-09-27)
* (withstu) Fix cover colors
* (withstu) Update dependencies

### 3.2.2 (2026-08-19)
* (withstu) Fix repository checker findings

### 3.2.1 (2026-08-19)
* (withstu) Package update
* (withstu) Improve number casting

## License
MIT License

Copyright (c) 2025-2026 withstu <withstu@gmx.de>

derived from https://forum.iobroker.net/topic/10420/vorlage-denon-heos-script by Uwe Uhula
TTS derived from https://github.com/ioBroker/ioBroker.sonos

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
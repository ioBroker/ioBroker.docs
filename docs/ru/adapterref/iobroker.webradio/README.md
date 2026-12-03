---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.webradio/README.md
title: ioBroker.webradio
hash: C37h5je20O5sZeACfkY5wtCE5oQWq/K1y99iD4WgO4w=
---
![Логотип](../../../en/adapterref/iobroker.webradio/admin/webradio.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.webradio.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.webradio.svg)
![Лицензия](https://img.shields.io/github/license/sadam6752-tech/ioBroker.webradio.svg)
![NPM](https://nodei.co/npm/iobroker.webradio.png?downloads=true)
![Тестирование и выпуск](https://github.com/sadam6752-tech/ioBroker.webradio/workflows/Test%20and%20Release/badge.svg)

# ioBroker.webradio

## Интернет-радио для проигрывателей ioBroker

Адаптер хранит список избранных станций интернет-радио и воспроизводит их на любом проигрывателе ioBroker, который принимает URL:

- голосовые сателлиты [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant) (медиаплееры ESPHome),
- панели [ioBroker.satellite-display](https://github.com/sadam6752-tech/ioBroker.satellite-display),
- медиаплееры Dune HD ([ioBroker.dune-hd-remote](https://github.com/sadam6752-tech/ioBroker.dune-hd-remote)),
- любое другое состояние с ролью `media.url`.

Новые станции ищутся в открытом каталоге [radio-browser.info](https://www.radio-browser.info/) - из настроек или с помощью ИИ-агента, например [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent): адаптер описывает свои команды через сообщение `help`, поэтому «включи Radio Paradise на кухне» работает голосом.

### Как станция попадает на проигрыватель

Динамики ESPHome воспроизводят только простые MP3 или FLAC через `http` - без AAC, без HLS и без `https`. Для них адаптер запускает небольшой потоковый сервер: плеер запрашивает `http://<ioBroker>:8096/play/<player>.flac`, адаптер открывает станцию (следуя перенаправлениям и плейлистам), извлекает названия песен из потока (метаданные ICY) и `ffmpeg` конвертирует аудио в FLAC 48 кГц. Dune HD и другие плееры получают URL станции напрямую; второе соединение считывает названия (можно отключить).

## Настройки

**Станции** - введите название (и при желании код страны) в поиске, выберите результат и нажмите _Добавить в избранное_; станция появится в таблице, сохраните настройки. Строку можно также заполнить вручную: название, URL потока (`http://` или `https://`, плейлист `.pls`/`.m3u` тоже работает), URL логотипа, теги. Логотипы копируются в файловое хранилище экземпляра, `webradio.0.storage` → `logos/<station>.<ext>` (видны в админке в разделе **Файлы**, включаются в резервные копии), и отдаются потоковым сервером по адресу `/logo/<station>`, так как логотипы радиостанций часто меняют адрес или пропадают. Версия 0.0.1 хранила их в `webradio.0.logos`; при запуске они однократно переносятся, а старая папка удаляется. Логотип размером более 512 кБ уменьшается до PNG 256 пикселей.

Без названия поиск с кодом страны выводит самые популярные станции этой страны. _Импорт и экспорт_ под таблицей принимает плейлист M3U, PLS или JSON либо список URL (вставленный в поле) и добавляет его станции в таблицу; станции, URL которых уже есть в таблице, пропускаются. _Экспорт_ записывает таблицу в поле в виде M3U (логотип и теги как `tvg-logo` и `group-title`) или JSON, чтобы её можно было скопировать.

**Проигрыватели** - с кнопкой _Найти … самостоятельно_ каждый сателлит ioBroker.assistant с медиаплеером и каждая панель ioBroker.satellite-display становятся проигрывателем (сателлит, который также является панелью, учитывается один раз, как панель). Строки добавляют другие проигрыватели: состояние, которое воспроизводит URL, а при необходимости состояние и значение остановки, состояние громкости и состояние названия; пустые поля получают пресет (те же пресеты, что у ioBroker.airplay-receiver), `-` означает «нет». _Поток_ определяет, как отправляется станция: _Автоматически_ (прокси для проигрывателей ESPHome, URL станции для остальных), _URL станции_, _Прокси FLAC_ или _Прокси MP3_. Строка с состоянием URL воспроизведения найденного проигрывателя изменяет этот проигрыватель, выключенная строка скрывает его.

Станция, которую что-то другое (ИИ-агент, скрипт, другой адаптер) записывает прямо в проигрыватель - в том числе в голосовой сателлит устройства, которое webradio воспроизводит как панель, - распознаётся: URL избранного перехватывается (станция, названия, обложка, история, таймер сна и остановка работают как обычно), любой другой URL отображается в `targets.<player>.external`. Агентам всё же следует использовать сообщения адаптера; в справке об этом сказано прямо.

Остановка на самом проигрывателе (его кнопкой или собственным интерфейсом) распознаётся по его состоянию воспроизведения (состояние с ролью `media.state` рядом с состоянием URL, как оно есть у ioBroker.assistant и satellite-display): адаптер тоже останавливается, вместе с таймером сна и плавным нарастанием громкости будильника-радио. Изменение громкости на проигрывателе во время плавного нарастания прекращает его.

Проигрыватель, чьи объекты были удалены (удалённый сателлит), пропускается с одним предупреждением в журнале; в него ничего не записывается.

**Настройки** - порт (8096) и адрес потокового сервера, адрес хоста, по которому его достигают проигрыватели (пусто: первый сетевой адрес), чтение названий напрямую воспроизводимых станций, сохранение логотипов, обложка текущей песни (см. _Конфиденциальность_), ежедневная проверка избранного, фиксированный сервер radio-browser.info и путь к собственному ffmpeg (пусто: тот, что входит в состав адаптера), а также для **будильника-радио** громкость, до которой она доходит (40 %), и минуты, за которые громкость нарастает от 0 (5; 0 = сразу), одинаково для каждого проигрывателя.

**Ежедневная проверка** открывает каждую избранную станцию раз в сутки (впервые через две минуты после запуска; кнопка `info.checkStations` и сообщение `check_stations` запускают её немедленно) и записывает `stations.<station>.online`. Станция из radio-browser.info, которая не отвечает, получает URL, который сейчас указан в каталоге, если он отвечает; новый URL сохраняется в объекте станции и используется до тех пор, пока не изменится URL в настройках - сами настройки остаются без изменений.

**Device Manager** - вкладка _Devices_ в настройках (и вкладка _Devices_ в admin, которую, возможно, придётся включить через _Filter menu_) показывает карточку для каждого плеера: радио вкл./выкл. (resume / stop), станция, громкость, что играет сейчас, таймер сна, предыдущая и следующая станция; ниже - поток, следующее пробуждение и последние названия треков. Кнопка _Wake-up radio_ на карточке открывает форму с временем, днями недели и станцией. Действие экземпляра проверяет избранное.

**Multiroom** - сообщение `play` с `targets: ["kitchen", "bath"]` (или `room` и `all: true`) воспроизводит станцию сразу на нескольких плеерах. Плееры одного формата (все сателлиты ESPHome: FLAC 48 кГц моно) используют одно соединение со станцией и один ffmpeg; плеер, подключившийся позже, начинает со следующего фрейма. Плееры не синхронизированы с точностью до миллисекунды: каждый буферизует самостоятельно.

## Штаты

| Состояние                                                         | Значение                                                                                               |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `webradio.0.targets.<player>.station`                             | ID избранной станции; запись этого значения запускает станцию                                          |
| `webradio.0.targets.<player>.play` / `.stop`                      | кнопки (воспроизведение без выбранной станции: как resume)                                             |
| `webradio.0.targets.<player>.resume`                              | кнопка: станция, которая играла последней, иначе первая из избранного                                  |
| `webradio.0.targets.<player>.next` / `.prev`                      | кнопки: следующее / предыдущее избранное, с переходом по кругу (также когда остановлено)               |
| `webradio.0.targets.<player>.sleep`                               | таймер сна в минутах, 0 = выключено; за последние 30 с громкость плавно уменьшается                    |
| `webradio.0.targets.<player>.sleepLeft`                           | оставшиеся минуты таймера сна                                                                          |
| `webradio.0.targets.<player>.lastStation`                         | станция, которая играла последней (JSON), для resume                                                   |
| `webradio.0.targets.<player>.external`                            | URL, воспроизводимый из другого источника (не из избранного), пусто = нет                              |
| `webradio.0.targets.<player>.history`                             | последние 50 названий (JSON, сначала новые)                                                            |
| `webradio.0.targets.<player>.alarmTime` / `.alarmDays`            | радио-будильник: время `HH:MM` (пусто = выключено), дни недели `1-5`, `mo,we,fr` (пусто = каждый день) |
| `webradio.0.targets.<player>.alarmStation`                        | его станция (пусто = последняя)                                                                        |
| `webradio.0.targets.<player>.alarmNext`                           | следующее пробуждение (время в формате ISO)                                                            |
| `webradio.0.targets.<player>.playing`                             | станция этого адаптера воспроизводится на плеере                                                       |
| `webradio.0.targets.<player>.title`                               | что играет сейчас, как передаёт станция                                                                |
| `webradio.0.targets.<player>.cover`                               | обложка играющей песни (если найдена), иначе логотип станции                                           |
| `webradio.0.targets.<player>.volume`                              | громкость плеера, 0-100 %                                                                              |
| `webradio.0.targets.<player>.streamUrl`                           | URL, записанный в плеер                                                                                |
| `webradio.0.stations.<station>.name` / `.url` / `.logo` / `.tags` | избранное                                                                                              |
| `webradio.0.stations.<station>.online` / `.checked`               | станция ответила при последней проверке / время, когда она была проверена                              |
| `webradio.0.info.checkStations`                                   | кнопка: проверить избранное сейчас                                                                     |
| `webradio.0.info.stations` / `webradio.0.info.targets`            | избранное и плееры в JSON (виджет vis)                                                                 |

## виджет vis "Radio"

Адаптер приносит виджет для vis (версия 1): логотипы избранных станций в виде плиток, нажатие воспроизводит станцию на выбранном плеере; над ними - выбор плеера, кнопки предыдущая / последняя станция / следующая / стоп, кнопка сна (каждое нажатие: 15, 30, 60, 90 минут, выкл.; она показывает оставшиеся минуты), кнопка будильника (она показывает время пробуждения и открывает панель с временем, днями недели и станцией), громкость и то, что играет сейчас (логотип, станция, название, переданное станцией).

vis хранит собственную копию файлов виджета. После установки или обновления этого адаптера выполните `iobroker upload vis`, перезапустите vis и перезагрузите страницу (Ctrl+F5) - иначе vis может продолжать показывать старый виджет. В редакторе vis виджет находится в наборе виджетов **webradio** и называется **Radio**. Его атрибуты:

- **Экземпляр адаптера** - `webradio.0`, если вы не используете несколько экземпляров
- **Фиксированный плеер** - ID или имя плеера (`kitchen`, `Kitchen`); если пусто: список для выбора плеера, выбор запоминается на каждом устройстве
- **Колонки**, **Показывать текущую передачу**, **Показывать громкость**, **Названия станций под логотипами**
- **Цвета** - тема dark, light или auto (следует за устройством), а также собственные цвета для фона, текста, акцента и плиток

Виджет читает `info.stations`, `info.targets` и `targets.<player>.station`, `playing`, `title`, `volume`, `sleep`, `sleepLeft`, `alarmTime`, `alarmDays`, `alarmStation`, `alarmNext`, и записывает `station`, `stop`, `resume`, `next`, `prev`, `sleep`, `volume`, `alarmTime`, `alarmDays` и `alarmStation` - больше ничего. Логотипы берутся из хранилища файлов через адаптер web (`/webradio.0.storage/logos/…`, тот же адрес и протокол, что и у vis), иначе с сервера потоков.

vis 2 также может показывать виджеты vis 1; этот набор создан и проверен для vis 1.

## Сообщения (скрипты и ИИ-агенты)

`sendTo('webradio.0', '<command>', {...})` - команда `help` описывает все из них:

| Командование      | Сообщение                                   | Отвечать                                                                                     |
| ----------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `list_stations`   | `{}`                                        | `{stations: [{id, name, tags, url, logo}]}`                                                  |
| `search_stations` | `{query?, country?, tag?, limit?}`          | `{query, stations: [{uuid, name, url, country, tags, codec, bitrate}], hint?}`               |
| `list_targets`    | `{}`                                        | `{targets: [{id, name, rooms, kind, playing, station, title}]}`                              |
| `play`            | `{station, target?, room?, targets?, all?}` | `{ok, target, station, stationId, source, uuid?}`; несколько плееров: `targets`, `errors?`   |
| `resume`          | `{target?, room?}`                          | как `play`; `already: true`, когда воспроизводится                                           |
| `next` / `prev`   | `{target?, room?}`                          | как `play`                                                                                   |
| `sleep`           | `{minutes, target?, room?}`                 | `{ok, target, minutes, endsAt}`; `minutes: 0` = выкл.                                        |
| `stop`            | `{target?, room?}`                          | `{ok, stopped}`                                                                              |
| `now_playing`     | `{target?, room?}`                          | `{targets: [...]}`                                                                           |
| `history`         | `{target?, room?, limit?}`                  | `{targets: [{id, name, history: [{time, station, title}]}]}`                                 |
| `alarm`           | `{target?, room?, time?, days?, station?}`  | `{ok, target, alarm: {time, days, station, volume, fade, next}}`                             |
| `check_stations`  | `{}`                                        | `{stations: [{id, name, online, url, refreshed?, error?}]}`                                  |
| `export_stations` | `{format?}`                                 | `{format, text}` (M3U или JSON)                                                              |
| `import_stations` | `{text}`                                    | `{ok, format, added, skipped, restart}`; добавление меняет настройки и перезапускает адаптер |

`station` - это URL потока, избранное (id, название или часть названия; избранное имеет приоритет над станцией из каталога с тем же названием), uuid radio-browser.info или любое другое название; в этом случае берется наиболее популярное совпадение в radio-browser.info. Ответ `play` показывает, что это такое: `source` является `favourite` (с `stationId`), `catalog` (с `uuid`) или `url`. `room` - это помещение (`enum.rooms`) на любом языке.

`country` в `search_stations` - это код ISO, если он состоит из двух букв (`RU`, `DE`), в противном случае - часть английского названия страны из каталога (`Russian Federation`). Поле `query` в ответе показывает фильтры в том виде, в каком их получил каталог; `hint` возвращается, когда по фильтрам ничего не найдено.

## Конфиденциальность

Поиск, счетчик воспроизведений и обновление URL при ежедневной проверке передаются на radio-browser.info с User-Agent `ioBroker.webradio/<version>`; сами станции видят тот же User-Agent и адрес хоста ioBroker. При включенной настройке _Показывать обложку воспроизводимой песни_ (по умолчанию включена) исполнитель и название воспроизводимой песни передаются в iTunes Search API компании Apple (`itunes.apple.com`) не более 20 раз в минуту; выключите эту настройку, чтобы ничего не отправлялось туда. Больше ничего не отправляется.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.0.6 (2026-11-27)

- More robust: failures of background tasks are logged instead of becoming unhandled rejections, the daily
  station check keeps running after an error, the playback and volume states of a player count only when the
  player confirms them (ack), objects with custom settings are never deleted, also not by a migration

### 0.0.5 (2026-11-26)

- A favourite written straight into a player (by an agent, a script) is taken over and shows in webradio; any
  other URL shows in `external`; the other players of the same device are watched too; the help tells agents to use
  the messages

### 0.0.4 (2026-11-26)

- Set the wake-up radio without scripts: a form in the Device Manager card and an alarm panel in the vis widget

### 0.0.3 (2026-11-25)

- Cover of the playing song from the iTunes Search API (setting, on by default; artist and title go to Apple)
- Title history per player (`history` state and message)
- Daily check of the favourites; a station of radio-browser.info that does not answer gets its new URL from there
- Multiroom: one station on several players with one connection and one ffmpeg (`play` with `targets`)
- Wake-up radio per player (`alarm…` states and the message `alarm`); its volume and volume rise are settings
- A stop on the player itself is noticed (its playback state); a volume change by hand ends the fade-in
- Device Manager: a card per player with the radio switch, station, volume, sleep timer, previous / next (tab
  _Devices_ of the settings and of the admin)
- Import and export of the favourites (M3U, PLS, JSON, URL lists); the search without a name lists the most played
  stations of a country

### 0.0.2 (2026-11-25)

- Large station logos are scaled down to a PNG of 256 px instead of being left out
- Resume the last station, next and previous favourite: buttons, messages and the vis widget
- Sleep timer per player with a fade-out of the volume: state, message and the vis widget

Older entries are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
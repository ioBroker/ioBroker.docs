---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.airplay-receiver/README.md
title: ioBroker.airplay-receiver
hash: AatfGRmtZiKgPEk9iBKkVZDN0mBT1I4uIA1k489t2rA=
---
![Логотип](../../../en/adapterref/iobroker.airplay-receiver/admin/airplay-receiver.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.airplay-receiver.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.airplay-receiver.svg)
![Лицензия](https://img.shields.io/github/license/sadam6752-tech/ioBroker.airplay-receiver.svg)
![NPM](https://nodei.co/npm/iobroker.airplay-receiver.png?downloads=true)
![Тестирование и выпуск](https://github.com/sadam6752-tech/ioBroker.airplay-receiver/workflows/Test%20and%20Release/badge.svg)

# ioBroker.airplay-receiver

## Адаптер AirPlay-приёмника для ioBroker

Превращает проигрыватели ioBroker в AirPlay-колонки. iPhone, iPad или Mac показывает каждую настроенную колонку в своём списке AirPlay; музыка, отправленная туда, воспроизводится на любом проигрывателе ioBroker, который принимает URL:

- голосовые сателлиты [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant), например плата [Waveshare ESP32-S3-AUDIO](https://www.waveshare.com/wiki/ESP32-S3-AUDIO-Board) под управлением ESPHome,
- плиточные панели ioBroker.satellite-display, например Waveshare ESP32-S3-Touch-LCD-2 с усилителем MAX98357A,
- медиаплеер [Dune HD](https://dune-hd.com/) через ioBroker.dune-hd-remote,
- любой другой адаптер с состоянием, которое воспроизводит URL (роль `media.url`).

```
iPhone ──AirPlay 1 (RTSP/RTP, ALAC)──▶ adapter ──▶ ffmpeg ──FLAC/MP3 over HTTP──▶ player
                                          └── writes the stream URL into the player's play URL state
```

- **Ничего не нужно устанавливать в системе.** mDNS (Bonjour) реализован на чистом JavaScript, ffmpeg поставляется вместе с адаптером ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)). Docker, shairport-sync и avahi не нужны.
- **Без щелчков в Wi-Fi.** Потерянные UDP-пакеты запрашиваются повторно (дважды), прежде чем разрыв будет воспроизведён как тишина.
- **Громкость и название.** Громкость AirPlay задаёт громкость проигрывателя (по его собственной шкале), исполнитель и название передаются на его дисплей, если он есть.
- **Паузы не прерывают поток.** Пока iPhone на паузе, поток продолжается тишиной, поэтому проигрыватель не сбрасывает его; только пауза длиннее времени остановки останавливает проигрыватель.
- **Одна колонка - один проигрыватель.** Каждая колонка AirPlay воспроизводит звук ровно на одном проигрывателе. AirPlay 1 не поддерживает синхронизацию нескольких комнат, поэтому адаптер не распределяет один поток между несколькими проигрывателями.
- **Только AirPlay 1.** Современные iPhone и Mac по-прежнему передают звук на колонки AirPlay 1. Функции AirPlay 2 (синхронизация нескольких комнат с HomePod, приложение Home) недоступны.

## Требования

- Адаптер проигрывателя с состоянием, которое воспроизводит URL, например ioBroker.assistant версии 1.4.10 или новее (`assistant.0.satellites.<satellite>.controls.<player>.url`), ioBroker.satellite-display (`satellite-display.0.satellites.<panel>.media.url`) или ioBroker.dune-hd-remote (`dune-hd-remote.0.media.playUrl`).
- iPhone и хост ioBroker должны находиться в одной сети (mDNS не проходит через маршрутизаторы).
- Проигрыватель должен иметь доступ к HTTP-порту адаптера (по умолчанию 8095).

## Настройки

### Колонки

Одна строка на каждую колонку AirPlay. Нужны только имя и состояние URL воспроизведения; остальные поля берутся из пресета, который выбирает это состояние. Введите значение, чтобы переопределить пресет, или `-`, если значения не нужно.

| Столбец                       | Значение                                                                                                                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Имя AirPlay                   | Имя в списке AirPlay на iPhone, например `Gast`                                                                                                                              |
| Состояние URL воспроизведения | Состояние, которое воспроизводит URL; список предлагает все записываемые состояния с ролью `media.url`, или можно ввести своё                                                |
| Поток                         | _Авто_ (пресет) или FLAC/MP3 с 44,1/48 кГц, моно или стерео                                                                                                                  |
| Состояние остановки           | Состояние, в которое записывается значение для остановки проигрывателя                                                                                                       |
| Значение остановки            | Значение, записываемое в состояние остановки (`stop`, `true`, число …); если у проигрывателя есть собственное состояние остановки, по умолчанию оно получает значение `true` |
| Состояние громкости           | Громкость проигрывателя; значение масштабируется в диапазон от `min` до `max` (от 0 до 1, если максимума нет)                                                                |
| Состояние названия            | Текстовое состояние для «Исполнитель - Название»                                                                                                                             |
| Порт RTSP                     | 0 = любой свободный порт (объявляется через mDNS); задавайте фиксированный порт только для правила брандмауэра                                                               |

| Пресет (состояние URL воспроизведения)               | Поток                | Останавливаться                     | Объем                              | Заголовок                        |
| ---------------------------------------------------- | -------------------- | ----------------------------------- | ---------------------------------- | -------------------------------- |
| `assistant.0.satellites.<sat>.controls.<player>.url` | FLAC 48 кГц, моно    | `stop` записывается в состояние URL | `controls.<player>.volume` (0 … 1) | `controls.media_title` (48 байт) |
| `satellite-display.0.satellites.<panel>.media.url`   | FLAC 48 кГц, моно    | `media.stop` = `true`               | `media.volume` (0 … 100)           | `media.title` (48 байт)          |
| `dune-hd-remote.0.media.playUrl`                     | MP3 44,1 кГц, стерео | `control.stop` = `true`             | `control.volume` (0 … 100)         | никто                            |
| любое другое состояние                               | MP3 44,1 кГц, стерео | пустой текст в состояние URL        | никто                              | никто                            |

MP3 передаётся как поток интернет-радио (`audio/mpeg`, без тега ID3), который принимают большинство проигрывателей. Для Chromecast выберите состояние `url2play` адаптера ioBroker.chromecast и задайте его состояние остановки.

Если строк нет, _одна колонка для каждого сателлита с медиаплеером_ создаёт колонку для каждого сателлита ioBroker.assistant с его именем. Строки версии 0.0.x (сателлитный проигрыватель вместо состояния URL воспроизведения) конвертируются один раз при запуске.

Удаление строки удаляет объекты этой колонки (`airplay-receiver.0.receivers.<name>`) при следующем запуске. Если у одного из её состояний есть настройки History, InfluxDB, SQL или другие пользовательские настройки, объекты сохраняются, а в журнале указываются эти состояния; удалите настройки и перезапустите адаптер, чтобы удалить их.

### Настройки

| Параметр                                             | По умолчанию  | Значение                                                                                                |
| ---------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------- |
| Экземпляр ioBroker.assistant                         | `assistant.0` | Для поиска сателлитов и строк версии 0.0.x                                                              |
| HTTP-порт потока / Слушать на                        | 8095, все     | Проигрыватель запрашивает `http://<host>:8095/<name>.flac` или `.mp3`                                   |
| Адрес этого хоста для проигрывателя                  | пустой        | Пусто = адрес, по которому iPhone подключился; задайте его, если у ioBroker несколько сетей             |
| Громкость отправителя задаёт громкость проигрывателя | на            | AirPlay от -30 до 0 дБ → состояние громкости, отключение звука → его минимум                            |
| Ожидание потерянного пакета                          | 350 мс        | Как долго разрыв ожидает повторной передачи                                                             |
| Аудио хранится до подключения проигрывателя          | 1500 мс       | Начало песни не теряется, пока проигрыватель открывает поток                                            |
| Остановить проигрыватель после паузы длительностью   | 60 с          | Тишина поддерживает поток открытым до этого момента; более длительная пауза останавливает проигрыватель |
| Путь к ffmpeg                                        | пустой        | Пусто = встроенный ffmpeg                                                                               |

### Устройства

Вкладка **Устройства** показывает карточку для каждой работающей колонки (Диспетчер устройств в admin; экземпляр должен быть запущен):

- объявлена ли она и воспроизводит ли она звук или простаивает,
- подключённый отправитель (например, имя iPhone) с его аудиоформатом и проигрыватель, на котором идёт воспроизведение, кратко (`assistant · Gast`, `satellite-display · panel-mobil`, `dune-hd-remote.1`; полное состояние - в подробностях),
- предупреждение, если состояние проигрывателя больше не существует в ioBroker (например, его сателлит удалён в ioBroker.assistant),
- ползунок громкости проигрывателя (0-100 % его собственного диапазона), если у колонки есть состояние громкости,
- действие _Завершить сеанс AirPlay_: отправитель отключается, а проигрыватель останавливается,
- подробности: имя AirPlay, порт RTSP, аудио от отправителя, поток к проигрывателю, URL потока и состояния проигрывателя.

Действие экземпляра _Найти плееры_ выводит список плееров ioBroker.assistant и ioBroker.satellite-display, которых ещё нет в таблице динамиков. Сателлит, который известен обоим адаптерам (один и тот же адрес в `native.esphome` ioBroker.assistant и в `native.host` ioBroker.satellite-display), является одним устройством: его два состояния URL воспроизведения выводятся в одной строке. Если динамик уже воспроизводит звук на этом сателлите через другой адаптер, сателлит выводится отдельно, и строка для него не нужна. Динамики по-прежнему добавляются, удаляются и изменяются на вкладке Speakers.

Если состояние плеера отсутствует, лог выводит предупреждение один раз для каждого состояния, и в это состояние ничего не записывается, пока оно снова не появится (вместо предупреждения "has no existing object" при каждом воспроизведении, остановке и изменении громкости).

## Что происходит

1. Адаптер анонсирует `_raop._tcp` для каждого динамика. Имя на iPhone - это имя AirPlay.
2. iPhone подключается (RTSP), отправляет зашифрованный ключ сессии и начинает передавать ALAC по UDP.
3. Когда приходит аудио, адаптер записывает URL потока в состояние URL воспроизведения, и плеер открывает HTTP-поток. Каждый слушатель получает собственный ffmpeg, который преобразует ALAC в FLAC или MP3.
4. Изменения громкости на iPhone передаются в состояние volume, исполнитель и название трека - в состояние title.
5. Пауза на iPhone: поток продолжается с тишиной. При остановке, выборе другого динамика или паузе, которая длиннее времени остановки, адаптер записывает значение остановки.

## Задержка

AirPlay 1 не позволяет задерживать воспроизведение плеера относительно iPhone, поэтому задержка равна тому, сколько плеер буферизует:

| Игрок                                 | Задержка     |
| ------------------------------------- | ------------ |
| Сателлит ioBroker.assistant           | около 2-3 с  |
| Dune HD, Chromecast, другие приставки | около 3-10 с |

Для музыки это приемлемо; видео на iPhone не подстраивается под задержку.

## Штаты

Для каждого динамика ниже `airplay-receiver.0.receivers.<name>`:

| Состояние   | Значение                       |
| ----------- | ------------------------------ |
| `connected` | Отправитель подключён          |
| `playing`   | Аудио поступает                |
| `client`    | Имя отправителя (iPhone)       |
| `title`     | Название трека                 |
| `artist`    | Художник                       |
| `album`     | Альбом                         |
| `volume`    | Громкость отправителя, 0-100 % |
| `streamUrl` | URL, который запрашивает плеер |

`info.connection` имеет значение true, пока динамики анонсируются.

## Справка для ИИ-агентов и скриптов

Адаптер объявляет `common.supportedMessages.help` и отвечает на сообщение `help` описанием себя и своих состояний (`{ help, commands }`, js-controller 8). ИИ-агенты, например ioBroker.pi-agent, читают эти данные, чтобы ответить на вопросы «Что играет через AirPlay?» или «Куда уходит звук с iPhone?». Команд, которые что-либо меняют, нет: воспроизведение запускается и останавливается на iPhone, а динамики настраиваются в параметрах.

```js
sendTo('airplay-receiver.0', 'help', {}, answer => log(answer.help));
```

## Используемые порты

С js-controller 8 адаптер объявляет свои фиксированные порты в реестре используемых ресурсов хоста (`system.host.<host>.usedResources.tcpPort`), поэтому админка показывает их как занятые: HTTP-порт потоков и каждый фиксированный порт RTSP. RTSP-порт 0, UDP-порты RTP (выбираемые системой) и mDNS (UDP 5353, общий) не объявляются. Перед открытием порта адаптер выводит предупреждение, если этот порт объявлен другим экземпляром. Старые контроллеры не затрагиваются.

## Поиск неисправностей

| Симптом                                          | Причина и средство устранения                                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Динамик не появляется                            | iPhone и ioBroker находятся в разных сетях или VLAN; брандмауэр блокирует UDP 5353 (mDNS)           |
| Динамик появляется, но ничего не воспроизводится | Посмотрите в лог: записывает ли адаптер URL? Может ли плеер обратиться к порту 8095 хоста ioBroker? |
| iPhone подключается и сразу отключается          | Брандмауэр блокирует порт RTSP или UDP; задайте фиксированный порт RTSP и откройте его вместе с UDP |
| Неверный адрес в URL потока                      | Задайте _Адрес этого хоста для плеера_                                                              |
| Плеер отказывается воспроизводить поток          | Выберите другой _Поток_ (MP3 44,1 кГц, стерео - самый совместимый вариант)                          |
| Обрывы звука                                     | Слабый Wi-Fi у плеера; увеличьте _Ожидание потерянного пакета_                                      |

## Происхождение

Код протокола написан для этого адаптера по открытым описаниям протокола. Ключ RSA AirPort Express в `lib/airport-key.js` публичен с 2011 года и используется каждым открытым приёмником AirPlay 1; проекты shairport-sync и nodetunes использовались только как справочные материалы по протоколу. AirPlay - товарный знак Apple Inc.; этот адаптер не связан с Apple.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.1.6 (2026-11-25)

- (sadam6752-tech) Answers the message `help` (`common.supportedMessages.help`): AI agents such as ioBroker.pi-agent
  learn what the adapter does and which states tell what plays
- (sadam6752-tech) New tab Devices (Device Manager): a card per speaker with playing or idle, the sender and its audio
  format, the player it plays on, its volume and "End the AirPlay session"; the instance action "Find players" lists
  the players of ioBroker.assistant and ioBroker.satellite-display that are not in the table yet, one device (same
  address in both adapters) on one line
- (sadam6752-tech) A state of a player that no longer exists (e.g. a deleted satellite) is warned once in the log and
  marked on its card, instead of a warning for every write

### 0.1.5 (2026-11-18)

- (sadam6752-tech) A network outage writes one mDNS warning instead of one per packet (25 in 18 s when the router
  restarted); the repeats are counted, and one info line says when mDNS works again

### 0.1.4 (2026-11-16)

- (sadam6752-tech) The objects of a removed speaker are kept when one of its states has History, InfluxDB, SQL or
  other custom settings; the log names them, and the settings say so
- (sadam6752-tech) The README links the older changes in CHANGELOG_OLD.md

### 0.1.3 (2026-11-13)

- (sadam6752-tech) No gap of silence in the music after the process stood still for a moment (e.g. a slow start of
  ffmpeg): the packets that wait in the socket come first; this also made a test fail now and then
- (sadam6752-tech) The state `connected` of a speaker has the role `indicator` (`indicator.connected` is meant for the
  instance only); the stream choice _Auto_ is translated; the message command `listPlayers` of 0.0.x is removed
- (sadam6752-tech) A stop while the adapter is still starting no longer logs "Cannot open the HTTP port"

### 0.1.2 (2026-11-10)

- (sadam6752-tech) Preset for the tile panels of ioBroker.satellite-display: the `media.url` state fills stop,
  volume (0 … 100 %), title (48 bytes) and a FLAC 48 kHz mono stream by itself
- (sadam6752-tech) The stream is sent without chunked encoding, like an internet radio: an ESPHome player (ESP-IDF
  HTTP client) hung when it stopped the endless chunked stream; starting and switching are faster now

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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
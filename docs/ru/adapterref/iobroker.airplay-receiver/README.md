---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.airplay-receiver/README.md
title: ioBroker.airplay-receiver
hash: 0PXcHdSVgUDsGlJqcDFjHpyeSC63RYeI9uk5CBczdNQ=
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
| Состояние названия            | Текстовое состояние для «Исполнитель – Название»; `-` для спутника без дисплея (например, Echo Dot)                                                                          |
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
- для динамика автоматического поиска (таблица динамиков пуста): _Перенести найденные динамики в таблицу динамиков_,
  что создаёт строку для каждого найденного динамика (одна строка завершает поиск, поэтому переносятся все они),
- подробности: имя AirPlay, порт RTSP, аудио от отправителя, поток к проигрывателю, URL потока и состояния проигрывателя.

Действие экземпляра _Найти плееры_ перечисляет плееры ioBroker.assistant и ioBroker.satellite-display, которых
ещё нет в таблице динамиков; у каждого есть флажок. Отмеченные получают строку после подтверждения (по одной на устройство). Спутник, который известен обоим адаптерам (одинаковый адрес в `native.esphome` ioBroker.assistant и `native.host` ioBroker.satellite-display), является одним устройством: над его двумя состояниями URL воспроизведения есть строка об этом, и он выводится отдельно, без необходимости в строке, если на нём уже воспроизводится динамик через другой адаптер. Новая строка содержит только имя устройства и его состояние URL воспроизведения; остальное заполняет предустановка, а плеер без состояния названия получает там `-`. Экземпляр перезапускается с новыми строками: закройте настройки без сохранения и откройте их снова. Динамики изменяются и удаляются на вкладке Динамики.

У спутника без дисплея (например, Echo Dot) нет `controls.media_title`. Если состояние названия берётся из предустановки и не существует, динамик запускается без названия, и об этом один раз выводится информационное сообщение в журнале; `-` в состоянии названия его строки указывает на это намеренно.

Если состояние плеера отсутствует, лог выводит предупреждение один раз для каждого состояния, и в это состояние ничего не записывается, пока оно снова не появится (вместо предупреждения "has no existing object" при каждом воспроизведении, остановке и изменении громкости).

### Выходы AirPlay

Обратное направление: динамик AirPlay в сети (AV-ресивер, AirPort Express, динамик с AirPlay) становится плеером для ioBroker. URL, записанный в `airplay-receiver.0.outputs.<name>.url`, воспроизводится там; ffmpeg получает поток, декодирует его в PCM (44,1 кГц, 16 бит, стерео), а адаптер отправляет его как ALAC по AirPlay. Другие адаптеры могут использовать выход как любой плеер с ролью `media.url` (в ioBroker.webradio выберите состояние в его таблице настроек).

| Состояние (ниже `outputs.<name>`) | Значение                                                                                            |
| --------------------------------- | --------------------------------------------------------------------------------------------------- |
| `url`                             | URL для воспроизведения (запишите его, `ack: false`); пустое значение останавливает воспроизведение |
| `volume`                          | Громкость динамика, 0–100 %                                                                         |
| `stop`                            | Кнопка: останавливает                                                                               |
| `playing`                         | Сейчас воспроизводится                                                                              |
| `found`                           | Динамик найден в сети (mDNS `_raop._tcp`)                                                           |

Настройте выходы на вкладке **Выходы AirPlay** (одна строка на динамик; в списке показаны динамики, найденные в сети) или отметьте их в разделе _Найти динамики AirPlay_ на вкладке **Устройства**, где у каждого выхода также есть карточка с громкостью и кнопкой остановки. Ресиверы этого адаптера не входят в список, иначе поток воспроизводился бы сам в себя.

Динамики AirPlay 1 (например, AV-ресиверы Onkyo и Pioneer) воспроизводят через AirPlay 1. Динамик, который отклоняет AirPlay 1 (ANNOUNCE 403, например JBL BAR или Apple TV), подключается так же, как это делает iPhone, без PIN-кода (временное сопряжение), и получает поток по AirPlay 2 (зашифрованный RTSP, аудио ChaCha20-Poly1305); адаптер запоминает такой динамик до перезапуска. Если динамик AirPlay 2 останавливается сам (JBL BAR делает это через некоторое время), выход переподключается, но не чаще одного раза в минуту.

- Apple TV, HomePod или Mac воспроизводят только тогда, когда для них в AirPlay задан доступ «Все» (Apple TV: Настройки → AirPlay и HomeKit → Разрешить доступ; Mac: Разрешить AirPlay для); в противном случае в журнале появится сообщение `pair-setup: 470 Connection Authorization Required`.
- Динамик с паролем (`pw=true`) или PIN-кодом не поддерживается.
- **Группы (мультирум):** на вкладке **Выходы AirPlay** группа объединяет два или более выхода. Она получает те же состояния ниже `outputs.<group>` и воспроизводит один поток на всех своих динамиках синхронно: один ffmpeg, одни часы, каждый кадр с одним и тем же временем RTP передаётся на каждый динамик, который воспроизводит его после собственной фиксированной задержки около 2 с (динамики AirPlay 1 и AirPlay 2 можно смешивать). Динамик, который потерялся или сам остановился, снова присоединяется с текущего момента; динамик, который не найден, исключается, а остальные продолжают воспроизведение. Динамик воспроизводит одно за раз: когда запускается группа, её выходы останавливаются; выход, используемый отдельно, выходит из группы, которая продолжает воспроизведение.
- **Один и тот же URL синхронно (группа не нужна):** выход, который получает URL, уже воспроизводимый другим выходом, присоединяется к этому потоку и воспроизводит синхронно с ним, начиная с текущего момента; каждый динамик сохраняет собственную громкость и задержку. Поэтому такой плеер, как webradio, добавляет динамик к воспроизведению, записывая тот же URL в его выход, и убирает его пустым значением url; остальные продолжают воспроизводить. Опция **Выходы с одним и тем же URL воспроизводят синхронно** на вкладке Выходы AirPlay (по умолчанию включена) отключает это: тогда каждый выход воспроизводит собственный поток.
- **Громкость в группе:** громкость группы задаёт громкость всех её динамиков сразу; громкость отдельного выхода в группе - это его доля: громкость динамика = громкость группы × громкость выхода / 100. Например, установите выход более громкого динамика на 60 %, а другого на 100 %: ползунок группы будет двигать оба, сохраняя баланс; ползунок на карточке участника меняет громкость только этого динамика, в том числе во время воспроизведения группы. При отдельном воспроизведении выход использует свою громкость, как обычно.
- **Выравнивание группы:** каждый динамик добавляет собственную задержку (DSP AV-ресивера, буфер саундбара), которую протокол точно не сообщает, поэтому динамики разных производителей могут отличаться на десятки и сотни миллисекунд, в особенности динамики AirPlay 1 и AirPlay 2. Столбец _Задержка (мс)_ выхода заставляет его играть на столько позже (-500 … 2000 мс): подберите значение на слух для динамика, который играет первым. Там, где динамики сообщают свою задержку в ответе RECORD (`Audio-Latency`), группа выравнивает её сама.

Веб-поток получает сам адаптер и передаёт его ffmpeg через канал: статические сборки ffmpeg падают на некоторых Linux-хостах, как только открывают URL самостоятельно.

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

Код протокола написан для этого адаптера на основе публичных описаний протокола. RSA-ключ AirPort Express в `lib/airport-key.js` является публичным с 2011 года и используется каждым открытым приемником AirPlay 1. Проекты вроде shairport-sync и nodetunes использовались только как справочный материал по протоколу. Отправитель выходов AirPlay (`lib/raop-sender.js`, `lib/airplay-output.js`) портирован из All2Play Audio, отправителя AirPlay для Windows/Linux того же автора, распространяемого под лицензией MIT. AirPlay является товарным знаком Apple Inc.; этот адаптер не связан с Apple.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.3.1 (2026-12-10)

- (sadam6752-tech) Same URL in sync: writing the URL again to an output whose speaker dropped out of the stream
  connects it at once (before, it waited 10–30 s for the next try and the write did nothing)

### 0.3.0 (2026-12-10)

- (sadam6752-tech) Groups of AirPlay outputs (multiroom): one stream on several AirPlay speakers in sync, with the same
  states as an output; a lost speaker joins again at the running point, an output used on its own leaves the group
- (sadam6752-tech) Delay (ms) per output to bring the speakers of a group together by ear; a latency the speakers
  report (Audio-Latency) is evened out by itself
- (sadam6752-tech) In a group, the volume of each member output is its share of the group volume, so speakers of
  different loudness can be evened out
- (sadam6752-tech) Outputs that get the same URL play one stream in sync, without a group: a speaker joins what plays
  at the running point and keeps its own volume (option "Outputs with the same URL play in sync", on by default)

### 0.2.1 (2026-12-10)

- (sadam6752-tech) AirPlay outputs: switching to a new URL while one plays no longer clears the url state (webradio
  took the output for stopped and its stop button did nothing); the url state shows the URL that plays
- (sadam6752-tech) No warning "setTimeout called, but adapter is shutting down" when the adapter stops while an output
  plays

### 0.2.0 (2026-12-10)

- (sadam6752-tech) AirPlay outputs: a URL written to `outputs.<name>.url` plays on an AirPlay speaker of the network,
  over AirPlay 1 (AV receiver, AirPort Express) or AirPlay 2 (transient pairing, e.g. JBL BAR, Apple TV with access
  "Everyone"); volume, stop, playing and found states, a tab for the output table, cards and "Find AirPlay speakers"
  in the tab Devices; the receivers of this adapter are left out
- (sadam6752-tech) A web stream for an output is fetched by the adapter and handed to ffmpeg through a pipe (the static
  ffmpeg crashed on some Linux hosts when it opened a URL itself); a live stream that breaks off is fetched again

### 0.1.7 (2026-12-09)

- (sadam6752-tech) Tab Devices: players are taken into the speaker table with one click; "Find players" has a
  checkbox per player, and a speaker of the automatic search has "Take the found speakers into the speaker table"
- (sadam6752-tech) A satellite without a display (e.g. an Echo Dot) no longer warns at every start: a preset title
  state that does not exist is switched off, and the settings explain `-` in the title state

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
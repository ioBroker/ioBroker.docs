---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.bluetooth-player/README.md
title: ioBroker.bluetooth-player
hash: CRSRBAcYVOHQmUhGz2LK7gA0V8iYVX6YGMc/Nu8hOE4=
---
<img src="admin/bluetooth-player.svg" alt="ioBroker.bluetooth-player" width="120"/>

# ioBroker.bluetooth-player

Превращает обычные **Bluetooth-колонки** в сетевые плееры. Адаптер подключается к одной или нескольким
Bluetooth-колонкам и воспроизводит на них:

- **любой URL**: интернет-радио, файлы mp3/aac/flac/ogg, HLS, `.m3u` / `.pls`-плейлисты (декодируются с помощью `ffmpeg`)
- **Music Assistant** через **Sendspin**: протокол, который Music Assistant использует для собственных плееров и
  для колонок, например Third Reality. Каждая колонка появляется в Music Assistant как плеер и может
  быть объединена в группу с другими плеерами.
- **AirPlay**: каждая колонка также может быть приемником AirPlay (через `shairport-sync`)

На одной колонке одновременно играет только один источник. Тот источник, который запущен последним, перехватывает воспроизведение.

## Требования

- Linux с **BlueZ** (`bluetoothctl`) и Bluetooth-контроллер (встроенный или USB-адаптер)
- Аудиосистема, которая может воспроизводить звук на Bluetooth-колонки: **bluez-alsa** или **PipeWire / PulseAudio**
- `ffmpeg` для воспроизведения URL
- `shairport-sync` (необязательно) для AirPlay
- `avahi-daemon` (необязательно, обычно уже установлен) для обнаружения AirPlay

Встроенного Bluetooth Raspberry Pi обычно хватает для одной-двух колонок с надежной работой. Для большего
количества колонок или когда WLAN и Bluetooth используют один чип, используйте USB-адаптер Bluetooth.

## Настройка системы

Ничего не нужно настраивать в командной строке. При каждом запуске (и по кнопке **Check system**)
адаптер сам настраивает хост, если включена опция **Audio output → Set up the system automatically**
(по умолчанию она включена):

- устанавливает недостающие пакеты через apt: `bluez`, `bluez-alsa-utils`, `libasound2-plugin-bluez`,
  `alsa-utils`, `ffmpeg` (при использовании PipeWire: `pulseaudio-utils`, при AirPlay: `shairport-sync`)
- разрешает пользователю ioBroker использовать Bluetooth и bluez-alsa с помощью политики D-Bus
  `/etc/dbus-1/system.d/iobroker-bluetooth-player.conf`. Это работает без членства в группе, поэтому
  перезапускать ioBroker не нужно.
- снимает блокировку Bluetooth (`rfkill`) и включает контроллер
- запускает и включает службы `bluetooth` и `bluealsa`
- останавливает мешающие службы: `bluealsa`, если используется PipeWire / PulseAudio, и
  системную службу `shairport-sync`, так как адаптер запускает собственные приемники AirPlay

Для этого адаптер использует права sudo, которые установщик ioBroker выдает пользователю `iobroker`
(`systemd-run` и `apt-get` без пароля). Каждое изменение записывается в журнал. При установке без этих прав
(опция установщика `--hardened`) адаптер ничего не меняет и
вместо этого записывает в журнал команды, которые нужно выполнить один раз вручную.

bluez-alsa и PipeWire/PulseAudio не должны работать одновременно, так как оба претендуют на владение профилем Bluetooth-аудио.

### bluez-alsa (по умолчанию, рекомендуется для систем без графической оболочки, например Raspberry Pi OS Lite)

Ничего делать не нужно: **Audio output → Audio system** по умолчанию установлен в **bluez-alsa (aplay)**, и
адаптер настраивает все необходимое сам.

### PipeWire для пользователя ioBroker (для опытных пользователей)

Выберите **Audio system → PulseAudio / PipeWire**. Адаптер установит `pulseaudio-utils` и остановит
bluez-alsa. Сам PipeWire должен работать для пользователя `iobroker`:

```bash
sudo apt install pipewire pipewire-pulse wireplumber libspa-0.2-bluetooth
sudo loginctl enable-linger iobroker
sudo -u iobroker XDG_RUNTIME_DIR=/run/user/$(id -u iobroker) \
     systemctl --user enable --now pipewire pipewire-pulse wireplumber
iobroker restart
```

WirePlumber по умолчанию включает Bluetooth только для пользователя с активной сессией входа. Без входа в систему (headless) Bluetooth-аудио остается выключенным, пока вы не отключите эту проверку для пользователя `iobroker`:

- WirePlumber 0.5: создайте `~iobroker/.config/wireplumber/wireplumber.conf.d/80-no-seat.conf` со следующим содержимым
  `wireplumber.profiles = { main = { monitor.bluez.seat-monitoring = disabled } }`
- WirePlumber 0.4 (Debian 12): скопируйте `/usr/share/wireplumber/bluetooth.lua.d/50-bluez-config.lua` в
  `~iobroker/.config/wireplumber/bluetooth.lua.d/` и задайте `["with-logind"] = false`

Затем перезапустите WirePlumber (или перезагрузите систему). Поле **Pulse server** оставьте пустым. Адаптер сам найдет сокет
в `/run/user/<uid of iobroker>`.

### Уже работающие PipeWire / PulseAudio на рабочем столе

Если пользователь рабочего стола уже использует PipeWire или PulseAudio, пользователь `iobroker` не может
напрямую обратиться к их сокету. Включите протокол TCP в этой сессии (например, `pactl load-module module-native-protocol-tcp auth-ip-acl=127.0.0.1`)
и укажите в поле **Pulse server** значение `tcp:127.0.0.1:4713`.

## Проверки и тестовый звук

Для каждой части есть отдельная кнопка в настройках экземпляра. Проверка сначала устанавливает недостающее
(с теми же правами, что и при автоматической настройке), а затем показывает, что в порядке (✔), что неисправно (✘) и
дополнительную информацию (•):

| Кнопка                   | Вкладка                   | Проверки                                                                                                               |
| ------------------------ | ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Play test**            | Колонки                   | Проигрывает короткий сигнал на выбранной (сохраненной) колонке; при необходимости подключает ее                        |
| **Check system**         | Колонки                   | Повторно запускает настройку и все проверки ниже                                                                       |
| **Check audio output**   | Вывод звука               | Служба bluez-alsa и вывод A2DP для каждой колонки, либо приемники PulseAudio, либо команда                             |
| **Check shairport-sync** | Music Assistant и AirPlay | Версия, вывод в stdout, AirPlay 2 / nqptp, Avahi, приемники колонок                                                    |
| **Check ffmpeg**         | Передовой                 | Устанавливает ffmpeg, если его нет, конвертирует тестовый тон, проверяет HTTPS / HLS, MP3 / AAC / Opus / FLAC / Vorbis |
| **Check bluetoothctl**   | Передовой                 | Служба Bluetooth, rfkill, доступ к D-Bus, контроллеры, колонки (сопряжены / подключены)                                |

## Используемые ресурсы (js-controller 8)

Начиная с js-controller 8 адаптер сообщает, какие ресурсы он занимает на хосте, чтобы другие экземпляры могли их избегать:

- Bluetooth-контроллер колонок (`bluetooth`, например `hci0`);
- TCP-порт каждого плеера Sendspin и приемника AirPlay;
- UDP-порты каждого приемника AirPlay (по 10 на приемник, начиная с 6001).

Bluetooth-контроллеры, зарегистрированные другими экземплярами, никогда не используются.

## Bluetooth-контроллер

Если на хосте несколько Bluetooth-контроллеров (например, встроенный и USB-адаптер), выберите тот, который нужен для колонок, в поле **Bluetooth-контроллер** на первой вкладке. Все контроллеры отображаются в списке. Те, которые используются другими программами, помечаются и никогда не занимаются этим адаптером:

- контроллеры, которые другой экземпляр на том же хосте зарегистрировал как используемые (js-controller 8), либо контроллеры, на которые он настроен (параметр вроде `hciDevice` с адресом или `hciN`, например для шлюза BLE);
- контроллеры, которые BlueZ не видит, потому что их монопольно занимает какая-либо программа.

**Автоматически** выбирает первый свободный контроллер.

## Сопряжение колонки

1. Переведите колонку в режим сопряжения.
2. В настройках экземпляра нажмите **Сканировать**. Через 15 секунд найденные колонки появятся в списке (сначала аудиоустройства; датчики и маячки BLE не показываются).
3. Выберите колонку, нажмите **Сопрячь и добавить**, а затем **сохраните** настройки.

Колонку можно также добавить вручную, указав её Bluetooth-адрес (`AA:BB:CC:DD:EE:FF`), например, если она ранее была сопряжена с `bluetoothctl`.

Для каждой колонки можно задать:

| Столбец                 | Значение                                                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Поддерживать соединение | Автоматически переподключать колонку. В противном случае она подключается только тогда, когда что-то воспроизводится. |
| Music Assistant         | Предлагать колонку Music Assistant как плеер Sendspin                                                                 |
| AirPlay                 | Предлагать колонку как приёмник AirPlay                                                                               |
| Задержка вывода         | Задержка Bluetooth-цепочки для воспроизведения синхронно с другими плеерами (пусто = по умолчанию)                    |
| Порт Sendspin           | TCP-порт плеера Sendspin (пусто = автоматически: 8928, 8929, …)                                                       |
| Порт AirPlay            | Порт приёмника AirPlay (пусто = автоматически: 7000, 7001, …)                                                         |

## Штаты

Для каждой колонки в `bluetooth-player.0.speakers.<address without colons>`:

| Состояние                                 | Описание                                                                               |
| ----------------------------------------- | -------------------------------------------------------------------------------------- |
| `url`                                     | Запишите URL, чтобы его воспроизвести. Пустое значение останавливает воспроизведение.  |
| `announce`                                | Объявление поверх того, что играет, см. [Объявления](#announcements-sayit)             |
| `stop`                                    | Останавливает всё, что играет (URL, Music Assistant, AirPlay), и объявления            |
| `volume`, `muted`                         | Громкость 0–100 % (программная громкость, синхронизируется с Music Assistant)          |
| `connected`                               | Bluetooth-соединение. Запишите `true`/`false`, чтобы подключить или отключить колонку. |
| `state`, `source`, `error`                | `idle` / `connecting` / `playing` / `error` и источник, который воспроизводится        |
| `title`, `artist`, `album`, `cover`       | Метаданные из Music Assistant или название потока ICY радиостанции                     |
| `outputDelay`                             | Задержка вывода в мс для синхронизации с Music Assistant                               |
| `sendspin.connected`, `.server`, `.group` | Подключение к Music Assistant                                                          |
| `sendspin.play/pause/next/previous`       | Управляет очередью Music Assistant этого плеера                                        |
| `sendspin.pairingToken`                   | Токен для постоянного сопряжения плеера с Music Assistant                              |

Для нескольких колонок сразу:

| Состояние          | Описание                                                              |
| ------------------ | --------------------------------------------------------------------- |
| `control.url`      | Воспроизводит URL на всех колонках, перечисленных в `control.targets` |
| `control.targets`  | Имена или адреса через запятую. Пусто = все колонки                   |
| `control.announce` | Объявление на всех колонках или на `speakers` из JSON                 |
| `control.stop`     | Останавливает все колонки                                             |
| `control.volume`   | Устанавливает громкость всех колонок                                  |

`speakers.<id>.url` и `control.url` имеют роль `media.url`. Адаптеры, которые передают поток на плееры, например spotify-connect, airplay-receiver или webradio, предлагают эти состояния в качестве цели, поэтому Bluetooth-колонка может воспроизводить Spotify, AirPlay или радиостанцию через эти адаптеры.

Из скриптов:

```js
sendTo('bluetooth-player.0', 'play', { url: 'https://stream.example.com/radio.mp3', speakers: ['Kitchen'] });
sendTo('bluetooth-player.0', 'stop', { speakers: ['Kitchen'] });
sendTo(
    'bluetooth-player.0',
    'announce',
    { url: 'http://192.168.1.10/gong.mp3', volume: 60, speakers: ['Kitchen'] },
    res => log(res.error || 'played'),
);
```

Когда URL воспроизводится на нескольких колонках, один `ffmpeg` передаёт поток всем им. У каждой колонки своя Bluetooth-задержка, поэтому колонки звучат близко, но не точно синхронно по сэмплам. Для синхронного воспроизведения используйте группы Music Assistant.

## Объявления (sayit)

Объявление воспроизводится поверх того, что играет на колонке, после чего воспроизведение продолжается:

- URL или файл (радио, подкаст) ждёт и продолжается с того места, где остановился. Если URL воспроизводится на нескольких колонках, он продолжается на остальных, а эта колонка пропускает эту часть;
- Music Assistant и AirPlay продолжаются без звука и возобновляются синхронно (также в группе Music Assistant);
- на колонке, которая ничего не воспроизводит, адаптер при необходимости подключает её и проигрывает объявление.

Объявления воспроизводятся одно за другим. Источник, который запускается в это время, ждёт их окончания. `stop` тоже их завершает.

Запишите в `speakers.<id>.announce` (или в `control.announce` для всех колонок):

- URL или локальный файл, например `http://192.168.1.10:8082/sounds/gong.mp3`
- или JSON: `{"url": "...", "volume": 60}` или `{"file": "/sayit.0/tts.mp3"}` для файла из файлового хранилища ioBroker. Адаптер читает файл сам, поэтому веб-сервер не нужен, в том числе на подчинённом хосте. `volume` (0–100) - громкость объявления; если её нет, используется громкость колонки. Для `control.announce`: `"speakers": ["Kitchen", "AA:BB:CC:DD:EE:FF"]`, по умолчанию все колонки.

**sayit** имеет тип вывода _Bluetooth-колонки (bluetooth-player)_: выберите экземпляр (все колонки) или одну колонку. sayit генерирует текст, а адаптер воспроизводит его с громкостью sayit (`tts.volume`).

## Music Assistant

Music Assistant находит колонки самостоятельно через mDNS (`_sendspin._tcp`) и подключается к ним. Хост ioBroker и Music Assistant должны находиться в одной сети, а порты (8928, 8929, …) должны быть доступны из Music Assistant.

- Колонка появляется в Music Assistant как гостевой плеер без дополнительной настройки.
- Для постоянного сопряжения используйте токен из `speakers.<id>.sendspin.pairingToken`, когда Music Assistant запрашивает код сопряжения плеера.
- **Синхронное воспроизведение** в группах: Bluetooth добавляет примерно 150–300 мс задержки. Задайте задержку в настройках плеера Music Assistant или в состоянии `outputDelay`, чтобы колонка играла синхронно с другими плеерами группы. Увеличьте значение, если колонка опережает, и уменьшите, если она отстаёт.
- Громкость, отключение звука и метаданные (название, исполнитель, обложка) синхронизируются в обе стороны.
- Когда колонку занимает другой источник (URL, AirPlay), плеер сообщает Music Assistant, что он недоступен.

## AirPlay

Включите **AirPlay** для колонки. При следующем запуске адаптер установит `shairport-sync`, остановит
его системную службу и запустит по одному `shairport-sync` на каждую колонку с именем этой колонки (Avahi делает
их видимыми в сети). Пакет Debian поддерживает классический AirPlay. Для AirPlay 2
shairport-sync должен быть собран с поддержкой AirPlay 2, и `nqptp` должен быть запущен. **Проверьте shairport-sync**,
чтобы увидеть, что установлено.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.7 (2026-12-12)

- (@GermanBluefox) Objects of a removed speaker or of switched off Music Assistant are not deleted if other adapters have settings for them (`common.custom`, e.g. history); a warning lists them
- (@GermanBluefox) Roles: `outputDelay` is `level.timer`, `sendspin.connected` is `indicator`
- (@GermanBluefox) The trace of the Sendspin messages comes with the log level "silly" instead of the environment variable `SENDSPIN_TRACE`

### 0.1.6 (2026-12-05)

- (@GermanBluefox) Sendspin: playback works again after stop (active roles are kept when server/activate omits them) (#8)
- (@GermanBluefox) Dependencies were updated, Dependabot waits 7 days for new versions and skips major updates of TypeScript and @types/node (#5)

### 0.1.5 (2026-11-30)

- (@GermanBluefox) Version 0.1.4 was not published, its changes come with this version. The integration tests now also run with js-controller 8 (@iobroker/testing 6.3.4)
- (@GermanBluefox) The states `url` and `control.url` have the role `media.url`: spotify-connect, airplay-receiver and webradio offer the speakers as a target
- (@GermanBluefox) Added the email address of the author to io-package.json (#1)

### 0.1.3 (2026-11-28)

- (@GermanBluefox) The package declares Linux as its only operating system (package.json "os"), the tests run on Linux

### 0.1.2 (2026-11-28)

- (@GermanBluefox) The settings are translated into all languages of ioBroker
- (@GermanBluefox) Node.js 22.12 or newer is required (the mDNS library needs it)
- (@GermanBluefox) All timers are the ones of the adapter: nothing runs on after the instance stopped
- (@GermanBluefox) Without a Bluetooth controller the log, the controller selection and "Check system" tell why, e.g. for an LXC container (Proxmox), which cannot use Bluetooth
- (@GermanBluefox) The controller list of the settings is no longer empty when it is opened while the instance starts

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>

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
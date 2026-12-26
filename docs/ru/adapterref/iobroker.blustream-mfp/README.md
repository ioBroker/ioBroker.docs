---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.blustream-mfp/README.md
title: ioBroker.blustream-mfp
hash: EXc4jVee/OsALjbdywE4GBW9duYd54QU33prbAMjGQE=
---
# ioBroker.blustream-mfp

![NPM-версия](https://img.shields.io/npm/v/iobroker.blustream-mfp.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.blustream-mfp.svg)
![Количество установок](https://iobroker.live/badges/blustream-mfp-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/blustream-mfp-stable.svg)
![NPM](https://nodei.co/npm/iobroker.blustream-mfp.png?downloads=true)
![Тестирование и выпуск](https://github.com/AlanSRU/ioBroker.blustream-mfp/workflows/Test%20and%20Release/badge.svg)

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Для получения более подробной информации и инструкций по отключению сообщений об ошибках, пожалуйста, обратитесь к [документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Использование системы отчетности Sentry начинается с версии js-controller 3.0.

## Адаптер Blustream AV Switcher для ioBroker

Управляйте AV-микшерами Blustream серий AMF/MFP/WMF через последовательный интерфейс RS232 или IP/Telnet-соединение.

### Поддерживаемые устройства

| Модель        | Описание                                                           | Связь       |
| ------------- | ------------------------------------------------------------------ | ----------- |
| **AMF42AU**   | 4x2 Усовершенствованный многоформатный коммутатор                  | IP (Телнет) |
| **МФП62**     | Многоформатный презентационный коммутатор 6x2 4K                   | IP (Телнет) |
| **МФП72**     | Многоформатный презентационный коммутатор 4x2                      | RS232 / IP  |
| **MFP112**    | Многоформатный презентационный коммутатор 5x2 с поддержкой HDBaseT | IP (Телнет) |
| **WMF51**     | Презентатор беспроводных медиа                                     | IP (Телнет) |
| **WMF72**     | Беспроводной медиапрезентер с двумя дисплеями                      | IP (Телнет) |
| **C66 / C88** | Матрица HDBaseT для подрядчиков 6x6 / 8x8                          | RS232 / IP  |

**Расширенный диапазон (v0.5.3) — маршрутизация, разрешение вывода, PoC и предустановки:**

| Семья                               | Модели                                                                                   | Тип                                                       |
| ----------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Подрядчик C (CSC)                   | C44-KIT, C44CS-KIT, C66CS, C88CS                                                         | Матрица HDBaseT                                           |
| HMXL                                | HMXL42ARC, HMXL44CS, HMXL44ARC, HMXL66ARC, HMXL88ARC, HMXL88-V2                          | Матрица HDBaseT                                           |
| HMX 18G                             | HMX44-18G-KIT, HMX88-18G                                                                 | Матрица HDBaseT 3.0                                       |
| Платина (PLA)                       | ПЛА88КС, ПЛА88АРК-В2, ПЛА88Л-В2                                                          | Матрица HDBaseT                                           |
| Про / Пользовательский Профессионал | PRO48HBT70(CS), PRO88HBT70CS, PRO88HDMI-V2, PRO16HBT70CS, CUSTOMPRO-HUB, CUSTOMPRO-HUB16 | Матрица HDBaseT (до 16x16 / модульная)                    |
| CMX (HDMI)                          | CMX42CS, CMX44CS-V2, CMX44AB, CMX88CS, CMX88AB                                           | HDMI-матрица                                              |
| MX (HDMI)                           | MX22AB-8K, MX44AB-V2                                                                     | HDMI-матрица                                              |
| коммутаторы SW                      | SW41HDBT, SW41AB-V2, SW41AB-8K, SW42DA, SW21AB-V2, SW21AB-V3                             | HDMI/HDBaseT-переключатель                                |
| Видеостена / Многоракурсная съемка  | MX44VW, MX44AVW, MV41                                                                    | режим/маршрутизация/рамка/MV-аудио + выбор входа HDMI/VGA |
| USB / KVM                           | MX44KVM                                                                                  | Маршрутизация USB-хост↔устройство + предустановки         |

Эти семейства также получают **управление EDID** (все матрицы), **управление CEC** (HMX-18G, SW41HDBT) и **аудио** (аудиоматрица HMX-18G; встраивание/отключение звука Pro-Matrix). Аудио CMX/MX следует за видеовыходом (отдельного управления нет). **Обратная связь STATUS (считывание) анализируется** для каждого семейства фиксированной ширины — маршрутизация, разрешение вывода, PoC, CEC, EDID, аудиоматрица, сеть, режим видеостены и мастер-аудио SW42DA Dante — на основе реальных захватов устройства. MX44KVM имеет собственный формат ответа, из которого считываются маршрутизация хоста, режимы GPIO и каскадирование USB (его сетевая таблица не считывается). Единственное исключение — **MV41** , заголовки STATUS которого не имеют разделителей столбцов. Пока не поддерживаются: **AMF41W** (отдельный API Linux-CLI), **MFP31** и **SW12USB** (документация отсутствует); Расширенные функции PIP/вращения MX44AVW и MV41 являются предварительными. См. `MODEL-EXPANSION-PLAN.md`.

Для получения более подробной информации о продукции Blustream посетите [веб-сайт Blustream](https://www.blustream.co.uk/) .

## Требования

- Node.js 22 или новее
- js-controller 6.0.11 или новее
- admin 7.6.20 или новее

## Установка

Установите адаптер через административный интерфейс ioBroker (Адаптеры → найдите "blustream").

## Конфигурация

### Настройки подключения

Адаптер поддерживает два типа подключения:

#### IP-соединение (Телнет)

- **IP-адрес** : IP-адрес вашего устройства Blustream.
- **Порт** : TCP-порт (по умолчанию: 23 для Telnet)
- **Согласование IAC через Telnet** : включите, если ваше устройство использует согласование протокола Telnet.

#### Последовательное соединение RS232

- **Последовательный порт** : путь к последовательному устройству (например, `/dev/ttyUSB0` в Linux, `COM3` (в Windows)
- **Скорость передачи данных** : скорость последовательной связи (обычно 57600 для серии МФУ).

### Модель устройства

Выберите конкретную модель вашего устройства Blustream из выпадающего списка. Адаптер автоматически настроит доступные состояния и элементы управления в соответствии с возможностями выбранной модели.

### Опрос

- **Интервал опроса** : Как часто запрашивать у устройства информацию о состоянии (в миллисекундах, по умолчанию: 30000)
- **Интервал переподключения**: время ожидания перед первой попыткой переподключения после потери соединения (в миллисекундах, по умолчанию: 10000). Пока устройство остается недоступным, время ожидания удваивается, но не более 5 минут

## Штаты и контроль

Адаптер динамически создает состояния в зависимости от выбранной модели устройства. К распространенным состояниям относятся:

### Информация (`info.*`)

- `info.connection` - Состояние подключения устройства
- `info.model` - Идентификатор модели устройства

### Команды (`commands.*`)

- `commands.raw` - Отправка необработанных команд на устройство
- `commands.getStatus` - Запрос текущего состояния устройства

### Управление выходом (`output.*`)

- `output.X.source` - Выберите источник входных данных для выходных данных X
- `output.X.enabled` - Включить/выключить вывод X
- `output.X.videoMute` - Затемнить видео на выходе X

### Аудио (`audio.*`)

- `audio.volume` - Уровень общей громкости
- `audio.mute` - Мастер-заглушение

### Управление системой (`system.*`)

- `system.power` - Включение/выключение питания
- `system.beep` - Включение/выключение звукового сигнала кнопки
- И это зависит от модели устройства...

### Сетевые настройки (`network.*`)

- `network.dhcp` - Включение/отключение DHCP
- `network.ip` - IP-адрес устройства
- `network.gateway` - Адрес шлюза
- `network.subnet` - Маска подсети

## Характеристики по моделям

| Особенность                           | AMF42AU | МФП62 | МФП72 | MFP112 | WMF51 | WMF72 | C66 | C88 |
| ------------------------------------- | ------- | ----- | ----- | ------ | ----- | ----- | --- | --- |
| Сетевое управление                    | Да      | Да    | -     | Да     | Да    | Да    | Да  | Да  |
| Управление RS232                      | -       | -     | Да    | -      | -     | -     | Да  | Да  |
| Матричная маршрутизация               | -       | -     | -     | -      | -     | -     | Да  | Да  |
| Контроль CEC                          | Да      | -     | -     | -      | -     | -     | -   | -   |
| Микрофон                              | Да      | Да    | -     | -      | -     | -     | -   | -   |
| Предустановки                         | Да      | -     | -     | -      | -     | -     | Да  | Да  |
| Управление изображением               | Да      | -     | -     | -      | -     | -     | -   | -   |
| Управление по Wi-Fi                   | -       | -     | -     | -      | Да    | Да    | -   | -   |
| Многооконный режим                    | -       | -     | -     | -      | Да    | Да    | -   | -   |
| HDBaseT                               | -       | -     | -     | Да     | -     | -     | Да  | Да  |
| PoC (для каждого выходного параметра) | -       | -     | -     | -      | -     | -     | Да  | Да  |

## Сообщения для скриптов и агентов искусственного интеллекта.

Адаптер отвечает на сообщение `help` (`sendTo('blustream-mfp.0', 'help', {})`) описанием адаптера и его состояний на английском языке для ИИ-агентов (например, pi-agent) и авторов скриптов. В ответе также перечислены все команды, и у каждой указано `write`, показывающее, меняет ли она что-либо. `help` - единственная команда: устройством управляют через состояния, указанные выше.

## Поиск неисправностей

### Проблемы с подключением

1. **Сбой подключения по IP** : проверьте IP-адрес и порт. Убедитесь, что соединение не блокируется брандмауэром. Попробуйте отключить согласование IAC через Telnet, если ваше устройство его не поддерживает.

2. **Сбой подключения по RS232** : проверьте путь к последовательному порту и скорость передачи данных. Убедитесь, что у вас есть права доступа к последовательному порту (в Linux добавьте своего пользователя в список разрешенных пользователей). `dialout` группа).

3. **Команды не работают** : Некоторые устройства требуют небольшой задержки между командами. Адаптер обрабатывает это автоматически с помощью очереди команд.

### Режим отладки

Включите отладочное логирование в административной панели ioBroker, чтобы просмотреть подробную информацию о взаимодействии с устройством:

1. Перейти к экземплярам
2. Щелкните по экземпляру адаптера
3. Установите уровень логирования на «отладка».

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->
### 0.5.7 (2026-12-24)
* (Alan Paris) Added error reporting via Sentry (can be switched off, see README)
* (Alan Paris) Updated @iobroker/adapter-core to 3.5.0, which is tested with js-controller 8
* (Alan Paris) Added the message "help": a description of the adapter and its states for AI agents (e.g. pi-agent), and common.supportedMessages.help
* (@GermanBluefox) In serial mode, the used serial port is reported to js-controller 8, which warns when a port is used twice
* (Alan Paris) info.connection now shows whether the device answers: it turns false after 2 unanswered STATUS polls, e.g. when a switcher behind an IP-to-RS232 converter is switched off
* (Alan Paris) Reconnecting backs off up to 5 minutes while the device is unreachable, and an outage is logged once instead of every 10 seconds
* (Alan Paris) Fixed: with a polling interval over 30 seconds the connection was cut and rebuilt every 30 seconds
* (Alan Paris) Changing the device model no longer deletes the history and logging settings (common.custom) and Alexa/Google names (common.smartName) of the states
* (Alan Paris) Corrected roles: audio.preMuteVolume and the SW42DA audio.volume are value.volume, input.N.edidCopyFrom is readable

### 0.5.6 (2026-10-15)
* (Alan Paris) MFP: mute now works on firmware without a MUTE command. MFP72 FW 2.06 answers "MUTE ON" with "[ERROR]Command not found" and has no Mute column in STATUS, while FW 2.11 has both; the adapter now detects this per unit from its own STATUS. Without native mute it mutes by storing the volume (new state `audio.preMuteVolume`) and sending `VOL 00`, and unmute restores it. Raising the volume while muted clears the mute. Units with native mute are unchanged

### 0.5.5 (2026-09-27)
* (Alan Paris) MFP72/MFP112: zoom-out and overscan read back as the correct step. A device value such as "4%" was stored as 4 (which means 8%) instead of 2, so any non-zero setting showed double its value in the dropdown (10%–16% were out of range and showed no label); unrecognised values now leave the state unchanged

### 0.5.4 (2026-09-27)
* (Alan Paris) MFP72/MFP112: output mode, scaler resolution and frequency mode are now read back from the STATUS reply. The devices pad short cells with two tabs, which shifted every later column, so these states stayed empty (or, on the MFP112, frequency mode showed the resolution). Resolution and frequency are also read from the MFP72's `ScalerAudio` row, and the MFP72 no longer writes output-enable states it does not have
* (Alan Paris) Maintenance: updated `@iobroker/testing` to 6.x and `@iobroker/adapter-core` to 3.4.3, added Node.js 26 to the test matrix, and completed a missing Ukrainian translation

### 0.5.3 (2026-08-03)
* (Alan Paris) Added support for 39 further Blustream models, taking the total to 47: the HDBaseT matrices (C-series and C-CS, HMXL, HMX-18G, PLA/Platinum, Pro and Custom-Pro, up to 16x16), the HDMI matrices (CMX/MX), the SW-series HDMI and HDBaseT switchers, the video-wall and multi-view processors (MX44VW, MX44AVW, MV41) and the MX44KVM USB/KVM matrix
* (Alan Paris) Routing, output enable, PoC and preset recall now follow each model's own command form, so the differing firmware families (spaced `OUT 01 FR 04` versus `OUT01FR04`, the three PoC verbs, single-output switches without an output index) are each addressed correctly
* (Alan Paris) Added per-input EDID management on all matrices, CEC actions on the HMX-18G and SW41HDBT, the HMX-18G audio matrix, Pro-Matrix audio embedding, video-wall mode and bezel compensation, and USB routing on the MX44KVM
* (Alan Paris) Device status read-back is now parsed per model family from the fixed-width STATUS/INSTA/OUTSTA/CTRLSTA/AUDSTA tables, matching columns by header name so power, routing, output enable, PoC, CEC, EDID, audio, network and video-wall values are reflected in the states. Unrecognised tables are ignored rather than guessed at
* (Alan Paris) Added the device command references and the captured status replies used to build the parser under `protocols/`, plus unit tests that replay every capture
* (Alan Paris) Pre-release review fixes: EDID commands now use each model's own spacing (the CMX/MX matrices document only the unspaced form); command confirmations naming an output the model does not have no longer create a stray state; status replies whose divider is prefixed by the device prompt (MX44VW/MX44AVW) no longer stall the command queue or grow the captured-response buffer without limit; a status column reported as `N/A` now leaves its state untouched instead of writing "off"; and stopping the instance no longer schedules a reconnect after shutdown

## License

MIT License

Copyright (c) 2026 Alan Paris <alan.paris@scottish.rugby>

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
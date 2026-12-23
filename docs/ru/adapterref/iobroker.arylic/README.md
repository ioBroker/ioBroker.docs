---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.arylic/README.md
title: ioBroker.arylic
hash: wct/wtIvDd8lDqhGCQtZ9dRNw6tLMIj0h7NsZ32IDMY=
---
![Логотип](../../../en/adapterref/iobroker.arylic/admin/arylic.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.arylic.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.arylic.svg)
![Тестирование и выпуск](https://github.com/schnti/ioBroker.arylic/workflows/Test%20and%20Release/badge.svg)

# ioBroker.arylic

Управляет усилителями [Arylic](https://www.arylic.com/) по сети — настройками, которых нет ни в AirPlay, ни в веб-интерфейсе: максимальная громкость, тембр, вход, светодиоды, режим ожидания.

Воспроизведение остаётся за AirPlay, DLNA или Music Assistant. Этот адаптер ничего не воспроизводит.

## Поддерживаемые устройства

| Устройство                                                           | Статус                                                               |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Arylic LA50                                                          | протестировано                                                       |
| Up2Stream Mini/Pro/Amp V3, S10+ и другие устройства на базе LinkPlay | используйте [ioBroker.wiim](https://github.com/KaiIOB/ioBroker.wiim) |

LA50 не имеет HTTP API; он пересылает простой текст по TCP-порту 2018 на микросхему усилителя в формате [Arylic UART API](https://developer.arylic.com/uartapi/). Устройства с HTTP API LinkPlay поддерживаются ioBroker.wiim.

## Требования

- Node.js 22 или новее
- js-controller 6.0.11 или новее
- admin 7.8.1 или новее

## Поиск устройств

При включённом параметре **Find devices automatically** адаптер прослушивает объявления AirPlay (mDNS), которые содержат `manufacturer=Arylic`. Серийный номер является идентификатором объекта устройства; сеть опрашивается повторно каждые 5 минут, поэтому новый IP-адрес будет обнаружен в течение этого времени. Ранее найденные устройства подключаются сразу после перезапуска. ioBroker должен находиться в том же сегменте сети; в Docker используйте сетевой режим host.

Устройства в другой подсети можно добавить по IP-адресу.

Найденные устройства перечислены в настройках экземпляра и в диспетчере устройств админки, с их состоянием подключения, моделью, серийным номером и версией прошивки.

## Штаты

Для каждого устройства, ниже `arylic.0.<serial>`:

| Состояние                                     | Командование               | Записываемый | Примечания                                                                                     |
| --------------------------------------------- | -------------------------- | ------------ | ---------------------------------------------------------------------------------------------- |
| `volume`                                      | `VOL`                      | да           | 0–100                                                                                          |
| `maxVolume`                                   | `MXV`                      | да           | 30–100, верхняя граница для каждого источника; сохраняется после сброса к заводским настройкам |
| `mute`                                        | `MUT`                      | да           |                                                                                                |
| `source`                                      | `SRC`                      | да           | варианты из `sources`                                                                          |
| `sources`                                     | `LST`                      | нет          | доступные входы                                                                                |
| `playing`                                     | `PLA`                      | нет          |                                                                                                |
| `playPause`, `stop`, `next`, `previous`       | `POP`, `STP`, `NXT`, `PRE` | кнопка       |                                                                                                |
| `standby`                                     | `SYS:STANDBY`              | кнопка       | ⚠️ см. ниже                                                                                    |
| `sound.bass`, `sound.mid`, `sound.treble`     | `BAS`, `MID`, `TRE`        | да           | −10…10 дБ                                                                                      |
| `sound.balance`                               | `BAL`                      | да           | −100…100                                                                                       |
| `sound.virtualBass`                           | `VBS`                      | да           |                                                                                                |
| `sound.eqEnabled`, `sound.eqPreset`           | `EQE`, `EQS`               | да           | варианты из `sound.eqPresets` (`PEQ`)                                                          |
| `sound.crossover`, `sound.crossoverFrequency` | `CFE`, `CFF`               | да           | для сабвуфера, 50–300 Гц                                                                       |
| `settings.led`                                | `LED`                      | да           |                                                                                                |
| `settings.beep`                               | `BEP`                      | да           | сигнал подтверждения                                                                           |
| `settings.name`                               | `NAM`                      | да           | имя устройства, также имя в AirPlay                                                            |
| `settings.muteDelay`                          | `DLY`                      | да           | секунды без сигнала до отключения выхода (mute)                                                |
| `settings.powerOnSource`                      | `POM`                      | да           | вход после включения питания, `NONE` = последний использованный                                |
| `settings.autoSwitch`                         | `ASW`                      | да           | переключаться обратно на предыдущий вход                                                       |
| `settings.volumeStep`                         | `VST`                      | да           | шаг для увеличения/уменьшения громкости, 0–10                                                  |
| `settings.fixedVolume`                        | `VOF`                      | да           | фиксированный уровень выхода, 0 = выключено                                                    |
| `settings.standbyOnPower`                     | `SOP`                      | да           | запуск в режиме ожидания после включения питания                                               |
| `info.connected`                              |                            | нет          | TCP-соединение с устройством                                                                   |
| `info.unreachable`                            |                            | нет          | обратное значение `info.connected`                                                             |
| `info.ip`                                     | `IPA`                      | нет          |                                                                                                |
| `info.ethernet`, `info.wifi`                  | `ETH`, `WIF`               | нет          | проводное / беспроводное подключение                                                           |
| `info.multiroomChannel`, `info.multiroomMode` | `CHN`, `MRM`               | нет          |                                                                                                |
| `info.mcuVersion`                             | `VER`                      | нет          | прошивка микросхемы усилителя                                                                  |
| `info.model`, `info.serial`, `info.firmware`  |                            | нет          | из объявления mDNS                                                                             |

Не включены: `PMT` и `COE` перезапускают устройство при каждом изменении; название, исполнитель и альбом по TCP не передаются; `WWW` (интернет) на LA50 с доступом в интернет оставался `0`.

Запись - это команда (`ack=false`). Ответ устройства снова устанавливает значение через `ack=true` - если оно остаётся `ack=false`, значит, устройство не приняло команду.

⚠️ **Режим ожидания:** ничто по сети не выводит LA50 из режима ожидания - веб-интерфейс тоже отключается, а в UART API нет команды пробуждения. Вернуть его к работе может только ИК-пульт. Это относится к кнопке `standby` и к `settings.standbyOnPower`, который заставляет устройство запускаться в режиме ожидания после каждого отключения питания.

## Разработка

- `npm test` - модульные тесты и проверки пакета
- `npm run live` - находит устройства через mDNS и считывает все значения без ioBroker; ничего не записывает. `npm run live -- 10.0.0.61` подключается к одному адресу.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.5 (2026-12-17)

- (Timo Schneider) new state `info.unreachable` with the role `indicator.maintenance.unreach`
- (Timo Schneider) `info.model` and `info.serial` use the roles `info.model` and `info.serial`
- (Timo Schneider) outdated states with custom settings (history, InfluxDB, …) are kept and reported in the log instead of deleted
- (Timo Schneider) the next poll starts one poll interval after the previous one is through, so slow rounds never overlap
- (Timo Schneider) README points LinkPlay devices to ioBroker.wiim

### 0.1.4 (2026-12-11)

- (Timo Schneider) integration tests run against js-controller 8
- (Timo Schneider) Ethernet and Wi-Fi states use the role `indicator.reachable` instead of `indicator.connected`
- (Timo Schneider) device ids from configured names contain only `a-z`, `0-9`, `_` and `-`; umlauts become `ae`, `oe`, `ue`, `ss`
- (Timo Schneider) poll interval is capped at 3600 s in the adapter as well
- (Timo Schneider) connecting to an unreachable device gives up after 10 s
- (Timo Schneider) README links to the manufacturer

### 0.1.2 (2026-10-14)

- (Timo Schneider) maximum volume uses the role `level` instead of the unknown `level.volume.max`
- (Timo Schneider) names of states, channels and device manager labels in all ioBroker languages

### 0.1.1 (2026-10-14)

- (Timo Schneider) readable names (English, German) for all states and channels; buttons start with a value

### 0.1.0 (2026-10-14)

- (Timo Schneider) sound (balance, EQ, virtual bass, crossover), settings, playback buttons, network status
- (Timo Schneider) states grouped into `sound`, `settings`, `info`; outdated states are removed — **state ids changed**
- (Timo Schneider) choices for input and EQ preset come from the device
- (Timo Schneider) device manager: found devices with status, details, refresh and a link to the web interface (admin 7.8.1 or newer)
- (Timo Schneider) written values are checked: `"false"`/`"0"` count as false, numbers are limited to their range, text must not contain `;`
- (Timo Schneider) a device that stops answering is reconnected; an address change is picked up within 5 minutes
- (Timo Schneider) the device name comes from the device; quick button presses are no longer merged

### 0.0.2 (2026-10-13)

- (Timo Schneider) published through GitHub Actions (npm trusted publishing)

### 0.0.1 (2026-10-13)

- (Timo Schneider) initial release

## License

MIT License

Copyright (c) 2026 Timo Schneider <timo@schnti.de>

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
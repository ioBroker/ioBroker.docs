---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.sungrow-wifi-v31-local.svg
BADGE-Test and Release: https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/actions/workflows/test-and-release.yml/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sungrow-wifi-v31-local/README.md
title: ioBroker.sungrow-wifi-v31-local (Немецкий)
hash: OfDvHYrM2iVOAwfT6LPppxWImjpbF9e0sbsv1a1iNuQ=
---
# ioBroker.sungrow-wifi-v31-local (Deutsch)

**English description:** [README.md](https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/blob/main/README.md)

Считывает **локально** по Modbus TCP данные со строковых инверторов [Sungrow](https://en.sungrowpower.com/) через WLAN-модуль, полностью без облака.
Протестировано с **SG3K6-D** и WLAN-модулем с прошивкой WiFi V31\_001\_247.

- Автоматически определяет, использует ли модуль шифрование AES, характерное для новых прошивок Sungrow, и в этом случае обменивается данными в зашифрованном виде.
- Разрывает соединение после каждого запроса, так как модули часто допускают только **одно** соединение одновременно. Зависшее соединение иначе блокирует все последующие.

## Требования

- ioBroker с js-controller ≥ 6.0.11 и Admin ≥ 7.6.20
- Node.js 22 или новее
- Строковый инвертор Sungrow с WLAN-модулем в той же сети

## установка

Установите адаптер из списка адаптеров в интерфейсе ioBroker-Admin, а затем создайте экземпляр.

## конфигурация

| Поле                                     | Значение                                                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| IP-адрес                                 | IP-адрес WLAN-модуля. Назначьте его в роутере статически.                                                    |
| Порт / ID ведомого устройства (Slave-ID) | 502 / 1                                                                                                      |
| Шифрование                               | „Автоматически определять“ (по умолчанию), „Всегда шифровать“ или „Выкл“                                     |
| Интервал запроса                         | По умолчанию 30 с, от 5 с до 3600 с                                                                          |
| Удерживать соединение открытым           | По умолчанию выключено. Включайте только в том случае, если к модулю не обращается никакая другая программа. |

Никакой другой Modbus-клиент не должен одновременно обращаться к модулю, например адаптер Modbus ioBroker или evcc.

## Точки данных

`sungrow-wifi-v31-local.0.inverter.*`

| Точка данных                     | Регистры    | Единица     |
| -------------------------------- | ----------- | ----------- |
| `activePower`                    | 5031–5032   | В           |
| `dcPower`                        | 5017–5018   | В           |
| `dailyYield`                     | 5003        | кВт·ч       |
| `totalYield`                     | 5004–5005   | кВт·ч       |
| `mppt1Voltage` / `mppt1Current`  | 5011 / 5012 | В / А       |
| `mppt2Voltage` / `mppt2Current`  | 5013 / 5014 | В / А       |
| `gridVoltage` / `gridCurrent`    | 5019 / 5022 | В / А       |
| `gridFrequency`                  | 5036        | Гц          |
| `temperature`                    | 5008        | °C          |
| `powerFactor`                    | 5035        |             |
| `reactivePower`                  | 5033–5034   | вар         |
| `runningTime`                    | 5006–5007   | ч           |
| `workState` / `workStateText`    | 5038        | Код / текст |
| `deviceTypeCode`, `nominalPower` | 5000, 5001  | –, кВт      |

`workStateText` содержит рабочее состояние в виде английского текста:

| текст                           | Значение                                  |
| ------------------------------- | ----------------------------------------- |
| `Running`                       | Работа                                    |
| `Running with warning`          | Работа с предупреждением                  |
| `Derating`                      | Снижение мощности                         |
| `Dispatch run`                  | Ограничение со стороны сетевого оператора |
| `Starting`                      | Запуск                                    |
| `Standby` / `Initial standby`   | Режим ожидания / Начальный режим ожидания |
| `Stopped` / `Key stop`          | Остановлен / Остановлен (кнопкой)         |
| `Emergency stop`                | Аварийная остановка                       |
| `Fault` / `Communication fault` | Ошибка / ошибка связи                     |

`sungrow-wifi-v31-local.0.info.*`

| Точка данных | Значение                           |
| ------------ | ---------------------------------- |
| `connection` | `true`, пока инвертор отвечает     |
| `lastUpdate` | Время последнего успешного запроса |

Регистры взяты из протокола Sungrow для строковых инверторов. Это входные регистры с задокументированными номерами; адрес в протоколе равен номеру минус 1. Значения U32 хранятся с младшим словом впереди.

Ночью инвертор выключен и не отвечает. `info.connection` в это время принимает значение `false`, последние значения сохраняются. Это фиксируется в журнале один раз как информационное сообщение, а не как предупреждение.

Имена состояний, которые вы изменили сами, адаптер сохраняет при перезапуске.

## День благодарения

Шифрование реализовано по образцу сообщественной библиотеки
[SungrowModbusTcpClient](https://github.com/rpvelloso/Sungrow-Modbus).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.3 (2026-12-16)
- (Exc3pt10n) Stopping the instance now also aborts a running poll and key handshake; info.connection is set to false
- (Exc3pt10n) Names of data points changed by the user are kept on restart
- (Exc3pt10n) More specific roles: value.energy.produced for the yields, value.power.active for the AC power, value.power for the nominal power
- (Exc3pt10n) "No data from inverter" (e.g. at night) is logged as info instead of warning
- (Exc3pt10n) A host consisting only of spaces is reported as missing
- (Exc3pt10n) Documentation links in the admin (common.docs); test files are no longer part of the npm package

### 0.6.2 (2026-12-13)
- (Exc3pt10n) Socket timeouts use the adapter timers, so no timer survives stopping the instance
- (Exc3pt10n) Admin texts moved to translation files (admin/i18n), layout fixed for small screens
- (Exc3pt10n) Removed duplicate test dependencies already contained in @iobroker/testing

### 0.6.1 (2026-12-07)
- (Exc3pt10n) Updated dependencies (security fixes for cross-spawn and node-forge)

### 0.6.0 (2026-11-26)
- (Exc3pt10n) **Breaking:** The adapter is now distributed via npm; installing from GitHub is no longer supported
- (Exc3pt10n) **Breaking:** Data point names, log messages and the texts in `inverter.workStateText` are now English (e.g. `Running` instead of `Betrieb`); adjust scripts that compare these texts
- (Exc3pt10n) **Breaking:** Requires js-controller 6.0.11 and admin 7.6.20
- (Exc3pt10n) Instance settings translated into all ioBroker languages
- (Exc3pt10n) Poll interval, port and slave ID are validated in the adapter as well
- (Exc3pt10n) `info.lastUpdate` is created on installation

Older entries: CHANGELOG_OLD.md

## License

MIT License, see [LICENSE](LICENSE)

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>
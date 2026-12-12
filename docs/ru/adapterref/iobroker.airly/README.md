---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.airly/README.md
title: ioBroker.airly
hash: fWfqxiBaUYih0xODCJl0+umROhHCqVT4oopZgY062Do=
---
# IoBroker.airly

Адаптер считывает данные о качестве воздуха (PM2.5, PM10, индекс CAQI) для вашего местоположения из [Эйрли](https://airly.org).

Этот адаптер доступен в официальном репозитории ioBroker **stable**, поэтому его можно установить непосредственно со вкладки «Адаптеры» в интерфейсе администратора.

## Конфигурация

| Параметр        | Значение                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `apikey`        | Ключ API Airly (developer.airly.org)                                                                                            |
| `latitude`      | Ваша долгота                                                                                                                    |
| `longitude`     | Ваша долгота                                                                                                                    |
| `mode`          | `point` - интерполированные данные для ваших точных координат (по умолчанию); `nearest` - данные с ближайшей физической станции |
| `maxDistanceKM` | Радиус поиска ближайшей станции (км); используется только в режиме `nearest`                                                    |
| `pollInterval`  | Как часто получать данные измерений (в минутах)                                                                                 |

Каждый опрос отправляет один запрос к конечной точке Airly `measurements/point` (или `measurements/nearest`), которая получает ваши координаты напрямую — отдельного поиска станции не требуется.

Airly ограничивает количество вызовов своего бесплатного публичного API до **100 в день** — примерно один вызов каждые 15 минут. Чтобы комфортно оставаться в пределах квоты, поддерживайте значение `pollInterval` на уровне **20 минут или дольше** (≈72 вызова в день). Оставшаяся суточная квота записывается в отладочный журнал при каждом опросе.

## Штаты

| Состояние           | Описание                                 |
| ------------------- | ---------------------------------------- |
| `pm25.value`        | Концентрация PM2.5 (мкг/м³)              |
| `pm25.limitPercent` | Концентрация PM10 (мкг/м³)               |
| `pm10.value`        | PM10 в % от нормы                        |
| `pm10.limitPercent` | Значение индекса CAQI                    |
| `caqi.value`        | Значение индекса CAQI                    |
| `caqi.level`        | Уровень CAQI (например, `LOW`, `MEDIUM`) |
| `caqi.description`  | API доступен / данные действительны      |
| `info.connection`   | Отметка времени последнего измерения     |
| `info.lastUpdate`   | Отметка времени последнего измерения     |

`caqi.level` и `caqi.description` — это текстовые значения, возвращаемые непосредственно API Airly. Их язык выбирается Airly (на основе запроса/API по умолчанию, обычно английский) и **не** переводится адаптером, поэтому он может не совпадать с языком пользовательского интерфейса ioBroker.

## Установка

Откройте вкладку **Адаптеры** в административной панели ioBroker, найдите **Airly** и нажмите кнопку **+**, чтобы установить его и добавить экземпляр. Затем откройте настройки экземпляра и введите свой API-ключ Airly и координаты.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.0.0 (2026-11-10)
* (tnowak) First stable release — marks the adapter as production-ready for the ioBroker stable repository (no functional changes since 0.3.8)

### 0.3.8 (2026-11-10)
* (tnowak) Maintenance: added Node.js 26 to the CI matrix, bumped the ioBroker testing actions to v2 and @iobroker/adapter-core to 3.4.3, raised the admin dependency to 7.8.23, grouped Dependabot updates, and removed the pull_request_target automerge workflow

### 0.3.7 (2026-08-07)
* (tnowak) Review feedback: removed the incomplete Sentry plugin configuration, enforced the poll-interval minimum (5 min) in code, and documented that caqi.level/description are API-provided and not translated

### 0.3.6 (2026-07-11)
* (tnowak) Read coordinates fresh on every poll and skip the request (instead of sending NaN) when they are invalid, logging the offending value; set info.connection = false on stop

### 0.3.5 (2026-07-08)
* (tnowak) Fixed the jsonConfig schema URL in .vscode/settings.json and bumped @iobroker/adapter-dev

Older entries are kept in CHANGELOG_OLD.md.

## License

The MIT License (MIT)

Copyright (c) 2026 tnowak <tnowak@netventure.pl>

See [LICENSE](LICENSE) for the full text.
---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.pvnode/README.md
title: ioBroker.pvnode
hash: nK2OWFnF1S52EtyW0Q7m1D5jBYPJHcbsul0Ff5TMNHQ=
---
![Логотип](../../../en/adapterref/iobroker.pvnode/admin/pvnode.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.pvnode.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.pvnode.svg)
![Количество установок](https://iobroker.live/badges/pvnode-installed.svg)
![Тестирование и выпуск](https://github.com/AlPi-BRV/ioBroker.pvnode/actions/workflows/test-and-release.yml/badge.svg)
![Лицензия](https://img.shields.io/github/license/AlPi-BRV/ioBroker.pvnode)
![Угостите меня кофе](https://img.shields.io/badge/Buy%20me%20a%20coffee-%E2%98%95-yellow)
![NPM](https://nodei.co/npm/iobroker.pvnode.png?downloads=true)

# IoBroker.pvnode
<a href="https://buymeacoffee.com/alpi_brv"><img src="admin/coffee.png" alt="Угостите меня кофе" width="200"></a>

**Прогноз выработки солнечной энергии (PV) от [pvnode.com](https://pvnode.com) (API v2) для ioBroker.**

🇩🇪 [Немецкое руководство](https://github.com/AlPi-BRV/ioBroker.pvnode/blob/main/docs/de/README.md)

## Возможности
- pvnode **API v2** с сохранёнными сайтами (Site ID) - API v1 будет отключён pvnode 31.12.2026
- **Все тарифы** (Free, Light, Plus): функции определяются автоматически по ответу API, настройка тарифа не требуется
- **Экономное по квоте опрашивание**: адаптер запрашивает данные только тогда, когда pvnode вычислил новый прогноз (`next_poll_at`), сохраняет последний прогноз после перезапуска и показывает оставшееся количество запросов за месяц
- Значения **для каждой строки** (зона модулей), например, восточная/западная крыши
- Вычисляется локально каждые 5 минут, без запросов к API: текущая мощность, энергия за следующий час, **оставшаяся энергия на сегодня**, ожидаемая энергия к текущему моменту, пиковая мощность и время пика
- Ежедневный прогноз на срок до 7 дней (в зависимости от тарифа)
- Опционально: погода, инсоляция, мощность при ясном небе - и на платных тарифах - **диапазон изменчивости** (мин/макс)
- JSON-серии для графиков в VIS

## Настройка
1. Создайте сайт со своими строками на [pvnode.com](https://pvnode.com/sites/new) и скопируйте ваш API-ключ.
2. Установите адаптер и введите API-ключ.
3. Выберите сайт (если сайт только один, можно оставить поле пустым).

## Состояния
| Состояние | Описание |
| --- | --- |
| `now.power` | Прогнозируемая мощность текущего 15-минутного интервала (Вт) |
| `today.energy` / `tomorrow.energy` | Прогноз на день (кВт·ч) |
| `today.remaining` | Оставшаяся энергия на сегодня с этого момента (кВт·ч) |
| `today.expected_so_far` | Ожидаемая выработка энергии на данный момент (кВт·ч) - сравните с вашей реальной выработкой |
| `today.peak_power` / `today.peak_time` | Пик за день |
| `days.N.*` | Прогноз на день, N = 0 сегодня … 6 |
| `strings.N.*` | Для каждой строки: текущая мощность, сегодня / завтра / оставшаяся энергия, ориентация, наклон, kWp |
| `weather.*` | Погода и солнечная инсоляция текущего интервала (необязательно) |
| `*_min` / `*_max` | Диапазон вариативности (только для платных тарифов) |
| `json.today` / `json.forecast` | Серия `[{t, pv, s0, s1, …}]`, t = epoch ms, мощность в Вт |
| `json.daily` | Ежедневные значения, возвращаемые pvnode |
| `html.today` / `html.tomorrow` | Готовая SVG-кривая мощности (темная тема) - отображение в VIS с помощью базового виджета "String (unescaped)" |
| `html.days` | Готовая столбчатая диаграмма SVG суточного потребления энергии |
| `info.requestsRemaining` | Оставшиеся запросы в этом месяце (`-1` = безлимитный тариф) |
| `info.nextPoll` | Время следующего запроса к API |
| `control.refresh` | Запросить новый прогноз сейчас (расходует один запрос) |
| `control.refresh` | Запросить новый прогноз сейчас (расходует один запрос) |

## Планы и запросы
| План | Прогноз | Новый прогноз | Запросов / месяц |
| --- | --- | --- | --- |
| Бесплатный | сегодня + завтра | 1× в день | 250 |
| Свет | 7 дней | 24× в день | 3 000 |
| Plus | 7 дней, диапазон изменчивости | до 144× в день | 3,000 |

Адаптер следует `next_poll_at`, поэтому на тарифе Free ему требуется примерно один запрос в день.

## Почему этот адаптер?
С существующими решениями нам не удавалось надежно передавать прогнозы pvnode в ioBroker - в нашей установке мы получали только пустые значения. Поэтому мы решили создать простой и неприхотливый адаптер, который делает ровно одну вещь: передает прогноз pvnode в ioBroker, при этом с как можно меньшим количеством настроек и запросов.

## Отказ от ответственности и благодарности
Этот адаптер является независимым проектом сообщества. Мы **не аффилированы с pvnode** ни в каком виде, и pvnode не предоставляет поддержку для этого адаптера. pvnode - товарный знак его владельца.

Большое спасибо команде pvnode за предоставление их сервиса и публичного API, благодаря которым стал возможен этот адаптер.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.5 (2026-11-26)

- Numbers in the SVG charts use the decimal separator from the ioBroker system settings instead of a fixed German format (review by mcm1957)
- Local 5-minute computation uses a setTimeout chain instead of setInterval, so runs can never overlap

### 0.2.4 (2026-11-22)

- States with custom settings (e.g. history, InfluxDB, SQL) are no longer deleted when they are not needed anymore; a warning is logged instead
- Random delay of up to 90 seconds per installation before each forecast request, so not all installations ask pvnode at the same second
- Chart texts fall back to English if the system language cannot be read
- Small code cleanups (English compass abbreviations, handled promise for `info.nextPoll`)

### 0.2.3 (2026-11-22)

- All object names (states and channels) translated into the 11 ioBroker languages (repository checker E6001)
- `info.requestsLimit` and `info.requestsRemaining` are now numbers; `-1` means unlimited ("unmetered") plan (E3005/E1009)
- Units and roles refined: wind speed in m/s, snow water equivalent in mm, irradiance with role `value.radiation`, `now.slot_start` with role `date`
- String channel names no longer fixed in German
- Existing objects are updated on adapter start
- Dependabot: open pull request limit raised to 15

### 0.2.2 (2026-11-17)

- Settings page: layout for extra-wide screens added (repository checker)

### 0.2.1 (2026-11-15)

- Settings translated into all ioBroker languages
- Publishing via npm trusted publishing (with provenance)
- Tested with Node.js 22, 24 and 26

### 0.2.0 (2026-11-15)

- First public release
- Requires Node.js 22 or newer

### 0.1.4 (2026-11-12)

- Ready-made SVG charts for VIS (`html.today`, `html.tomorrow`, `html.days`)

### 0.1.3 (2026-11-12)

- Much lower memory and CPU usage (date formatters are cached)

### 0.1.2 (2026-11-12)

- Coffee cup button in the settings

### 0.1.1 (2026-11-12)

- Smaller donation link in the settings
- Buy me a coffee link added

### 0.1.0 (2026-11-12)

- Initial release

## License

MIT License

Copyright (c) 2026 AlPi-BRV <alex@1-5worlds.de>

See [LICENSE](https://github.com/AlPi-BRV/ioBroker.pvnode/blob/main/LICENSE).
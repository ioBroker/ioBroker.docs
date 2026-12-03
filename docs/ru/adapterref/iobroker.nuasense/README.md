---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.nuasense/README.md
title: ioBroker.nuasense
hash: VSAbngh31Kk7WiaPzlYO8uJGDx93ULQrGtQCoDZuusM=
---
![Логотип](../../../en/adapterref/iobroker.nuasense/admin/nuasense.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.nuasense.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.nuasense.svg)
![Тестирование и выпуск](https://github.com/nuasense/ioBroker.nuasense/workflows/Test%20and%20Release/badge.svg)

# ioBroker.nuasense

## Адаптер NuaSense для ioBroker

Что ваша метеостанция значит для дома и сада, по данным ioBroker, а если хотите, то и передача вашей станции из ioBroker в [NuaSense](https://nuasense.com). Первые три станции в аккаунте NuaSense подключаются бесплатно.

### Читать

Создайте API-ключ в [консоли NuaSense](https://platform.nuasense.com) в разделе **API Keys** (область действия `ingest:write`; с его помощью читаются ваши собственные станции), вставьте его в адаптер и укажите, что в саду в основном растет (газон, овощи, клумбы и кустарники), а также скорость полива дождевателя в мм в час (дождеватель с выдвижными головками примерно 10, капельная линия 2-4; 0, если нужны только миллиметры). Каждые 15 минут (настраивается) адаптер записывает для каждой станции:

| состояние                                                                    | значение                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tonight.low`, `tonight.at`, `tonight.frost`, `tonight.grassLow`             | предстоящую ночь: минимум в °C, когда, `none` / `watch` (на уровне травы может быть заморозок: горшки внесите в помещение) / `frost`, оценка на уровне травы                                                                       |
| `garden.wateringMm`, `garden.wateringMinutes`                                | что нужно саду сегодня: испарение минус дождь за последние 24 ч и прогноз дождя на следующие 24 ч; `0` означает пропустить полив. Минуты при скорости вашего дождевателя, готовые для скрипта, который открывает клапан раз в день |
| `garden.rainNext24h`, `garden.rainLast24h`, `garden.et0`, `garden.et0Source` | исходные значения этих расчетов; ET0 берется с вашей станции, когда накопятся данные за сутки, а до этого - из прогноза                                                                                                            |
| `plausibility.verdict`, `.reading`, `.model`, `.difference`                  | ваше последнее показание в сравнении с прогностической моделью на этот час: `plausible`, или `implausible`, если они различаются более чем на 5 °C (неверная единица измерения, датчик в помещении) - причина не угадывается       |
| `lastUpload`, `device`                                                       | когда станция последний раз передавала данные и откуда                                                                                                                                                                             |

**Advanced** (флажок) добавляет агрономические значения для ферм, виноградников и питомников: `spray.*` (ближайшее штилевое сухое окно) и `hourly.*` (ET0 в час, часы смачивания листьев, качество опрыскивания, VPD, delta T, почасовые средние значения).

`info.connection` показывает, ответил ли NuaSense на этот ключ.

### Отправка

Любая метеостанция, которая уже есть в ioBroker - через адаптеры Ecowitt, Sainlogic, Bresser, Netatmo или MQTT либо через rtl\_433 - может стать станцией NuaSense:

1. В консоли NuaSense: **External stations → Add a station**, выберите _Home Assistant / weewx / Meteobridge / Node-RED_, задайте название и местоположение. На последнем экране показан путь вида `/station/kw7n-4hpd-x2vt`; часть после `/station/` - это токен.
2. На вкладке адаптера _Forward a station_: включите пересылку, вставьте токен и выберите состояния, которые содержат температуру (°C), влажность (%), давление на уровне станции (гПа), ветер (м/с или км/ч), порывы, направление, суммарное количество осадков (мм, счетчик, который только растет) и солнечную радиацию или освещенность.
3. Адаптер отправляет данные раз в минуту, точно так же, как консоль Ecowitt. `forward.lastStatus` показывает ответ приемника; консоль показывает первую передачу в течение минуты.

Отсутствующие значения просто не отправляются. Путь станции привязан к первому идентификатору устройства, который его использует, поэтому идентификатор устройства следует сохранять неизменным.

### Ваши данные

Когда вы подключаете станцию, NuaSense сохраняет ее показания и на их основе вычисляет ваш прогноз, окна для опрыскивания и риски. Показания используются в агрегированном и обезличенном виде для улучшения прогнозов и моделей для всех пользователей; без вашего явного согласия они никогда не передаются в индивидуальном виде. Вы можете в любой момент отключить станцию в консоли и удалить все ее данные.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.2.2 (2026-11-09)
* (NuaSense) object structure for the review: folders and channels for all states, valid roles, no null values

### 0.2.1 (2026-11-05)
* (NuaSense) checker fixes: workflow and tooling

### 0.2.0 (2026-11-05)
* (NuaSense) house & garden first: frost tonight, watering today in mm and minutes, rain next 24 h, plausibility; agronomy values behind Advanced

### 0.1.1 (2026-11-03)
* (NuaSense) checker fixes: Node.js 22, i18n for the admin UI, responsive sizes, trusted-publishing workflow, node:crypto

### 0.1.0 (2026-11-03)
* (NuaSense) first release: first look and hourly agronomy as states; optional forwarding of a station from ioBroker to NuaSense

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 NuaSense <manuel@nuasense.com>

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
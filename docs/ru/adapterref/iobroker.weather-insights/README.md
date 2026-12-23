---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.weather-insights/README.md
title: ioBroker.weather-insights
hash: B1ct+V08ZzRaazRmW390w5MZynBVoi7X5GxPjMc7bF0=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.weather-insights.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.weather-insights.svg)
![Тестирование и выпуск](https://github.com/ioBroker/ioBroker.weather-insights/workflows/Test%20and%20Release/badge.svg)

<img src="admin/weather-insights.png" width="100" />

# ioBroker.weather-insights

Погодные адаптеры передают значения. Этот адаптер делает из них **выводы**: падение давления означает, что может приближаться шторм,
рост давления - улучшение погоды, небольшая разница между температурой и точкой росы - туман и так далее.

Он работает с вашими собственными датчиками (любым состоянием в ioBroker: метеостанция, BME280, Zigbee, Homematic …), с бесплатным
прогнозом [Open-Meteo](https://open-meteo.com) (без API-ключа) или с обоими источниками. Каждый датчик необязателен: если вход не
настроен, его значение берётся из прогноза на текущий час.

## Что вы получите

| Канал          | Выводы                                                                                                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pressure`     | давление приведённое к уровню моря, изменение за 1/3/6/12/24 ч, тенденция давления (шкала Met Office −4…+4), характеристика тенденции по WMO (код 0…8), прогноз по **Zambretti** на 6–12 ч |
| `storm`        | риск шторма 0…3 по падению или росту давления за 3 ч, циклогенез "бомба" за 24 ч и по измеренным порывам; риск шторма сегодня и завтра по прогнозным порывам                               |
| `humidity`     | точка росы, точка инея, абсолютная влажность, разница (spread) между температурой и точкой росы, высота основания облаков, духота                                                          |
| `indoor`       | точка росы и абсолютная влажность в помещении, риск плесени, **совет по проветриванию** (высушит ли открытое окно комнату?)                                                                |
| `wind`         | скорость в м/с, шкала Бофорта для ветра и порывов, коэффициент порывистости, изменение направления за 3 ч (вращение по и против часовой стрелки)                                           |
| `temperature`  | ощущаемая температура, охлаждение ветром, тепловой индекс, индекс Humidex, изменение за 3 ч                                                                                                |
| `frost`        | риск заморозков 0…3 (возможен заморозок на земле, ожидается заморозок в ближайшие 18 ч, заморозок сейчас), риск изморози и гололёда                                                        |
| `fog`          | риск тумана 0…3                                                                                                                                                                            |
| `thunderstorm` | риск грозы по локальной духоте и падающему давлению, а также по прогнозному CAPE; сегодня и завтра                                                                                         |
| `front`        | прошёл холодный фронт (минимум давления, затем рост и падение температуры) или приближается тёплый фронт                                                                                   |
| `health`       | **чувствительность к погоде / мигрень** на сегодня, завтра и послезавтра, дневник мигрени и анализ                                                                                         |
| `forecast`     | разница между измеренным и прогнозным давлением и температурой (показывает неверно заданную высоту или плохо расположенный датчик)                                                         |
| `summary`      | самое высокое из действующих метеопредупреждений и его текст                                                                                                                               |

`pressure.course` хранит почасовое давление, приведённое к уровню моря, от 24 ч назад до 48 ч вперёд в виде JSON (`[[ts, hPa, 0 measured | 1 forecast]]`); прогнозная часть сдвигается на разницу между датчиком и прогнозом, поэтому кривая не имеет скачка.

`info.sources` показывает для каждого входа, получено ли значение от датчика или из прогноза.

Текстовые состояния записываются на немецком, если системный язык немецкий, в остальных случаях - на английском.

## Виджет

Веб-компонент `<iob-weather-insights>` показывает давление с тенденцией и прогноз Zambretti, ход давления (измеренное - сплошной линией, прогнозное - пунктиром, окна самого сильного изменения затенены цветом уровня чувствительности к погоде), активные предупреждения и уровни на сегодня, завтра и послезавтра. Он доступен в vis-2, devices и Aura, а также на вкладке **Overview** настроек экземпляра (admin 8.3.10 или новее).

Щелчок по виджету (или по кнопке в его правом верхнем углу) открывает его увеличенным в диалоговом окне с часовыми отметками графика каждые 6 ч и легендой. Настройка **Enlarge on click** отключает это. В режиме редактирования хоста щелчок ничего не делает.

## Конфигурация

**Датчики**: выберите состояния ваших датчиков. Единицы измерения читаются из объектов (hPa, Pa, inHg, mmHg; °C, °F, K; m/s, km/h, mph, kn). Датчик абсолютного давления измеряет давление на станции; оно приводится к уровню моря с учётом высоты. Кнопка "Detect automatically" один раз при запуске сравнивает значение с прогнозом (или со стандартной атмосферой) и записывает результат в журнал.

Только подтверждённые значения (`ack = true`) считаются измерениями: значение с `ack = false` является командой или значением, которое никакой адаптер не подтвердил, и оно игнорируется (с записью в журнал один раз для каждого состояния). Скрипт, который записывает значение датчика в `0_userdata.0`, должен записывать его с `ack = true`: `setState(id, value, true)`.

Если состояние давления записывает экземпляр истории по умолчанию, адаптер при запуске загружает данные за последние 24 часа, поэтому тенденция доступна сразу. Иначе сначала нужны данные за 3 часа. Ход значений хранится в каталоге данных экземпляра и сохраняется при перезапусках.

**Местоположение и прогноз**: по умолчанию используется местоположение из системных настроек. Оставьте высоту пустой, чтобы использовать высоту ячейки сетки прогноза; для точного давления над уровнем моря введите реальную высоту датчика.

**Чувствительность к погоде**: чувствительность (низкая/нормальная/высокая) и то, какие направления важны - рост, падение или оба.

## Чувствительность к погоде (мигрень)

Для каждого дня адаптер находит самое сильное изменение давления, приведённого к уровню моря, в любом 6-часовом окне (для справки также 3, 12 и 24 часа) и относит его к уровню:

| Изменение за 6 ч | Уровень           |
| ---------------- | ----------------- |
| меньше 2 гПа     | 0 - низкий        |
| 2–4 гПа          | 1 - умеренный     |
| 4–6 гПа          | 2 - повышенный    |
| 6–9 гПа          | 3 - сильный       |
| больше 9 гПа     | 4 - очень сильный |

Чувствительность "высокая" умножает пороги на 0,7, "низкая" - на 1,3. `health.today.text` показывает, например, `Moderate: pressure falling 4.2 hPa, 14:00-20:00`.

Это технические стартовые значения, **не медицински проверенные пороги**. Чтобы подогнать их под себя, нажмите `health.migraineToday` (или `health.migraineYesterday`) в дни с мигренью. Адаптер хранит наибольшее изменение за 6 ч каждого дня в `health.diary` (JSON, редактируемый). При наличии не менее 14 дней и 3 дней с мигренью `health.analysis` сравнивает обе группы, а `health.suggestedSensitivity` называет чувствительность, которая лучше всего их разделяет (`low`, `normal` или `high`; `null`, пока дневник слишком короткий).

Значение, которое пока нельзя вычислить - тенденция давления без 3 часов данных, датчик, который не настроен и не берётся из прогноза, - равно `null`, значению ioBroker для "нет значения".

## Использованные правила

- Тенденция давления: термины Met Office Соединённого Королевства (steady < 0,1 гПа, slowly 0,1–1,5, rising/falling 1,6–3,5, quickly 3,6–6,0, very rapidly > 6,0 гПа за 3 ч); характеристика по таблице кодов WMO 0200.
- Шторм: падение давления за 3 ч на 3,6 / 6 / 8 гПа → уровень 1 / 2 / 3; быстрый рост давления после минимума также сопровождается сильным ветром; падение давления за 24 ч на 24 гПа × sin(широта)/sin(60°) → уровень 3; порывы ветра по шкале Бофорта 8 / 9-10 / 11+ → уровень 1 / 2 / 3.
- Замбретти: Negretti & Zambra, таблицы, как в широко используемой реализации beteljuice, с учетом направления ветра и сезона.
- Точка росы: формула Магнуса; индекс жары: NOAA; ощущаемая температура (охлаждающий эффект ветра): JAG/TI; высота нижней границы облаков: 125 м на каждый К разницы температуры и точки росы.
- Туман: разница температуры и точки росы ≤ 3 / 2 / 1 K при слабом ветре. Заморозки: температура воздуха сейчас ≤ 0 °C, прогнозируемый минимум ≤ 0 °C через 18 ч, возможны заморозки на поверхности почвы при ≤ 3 °C.
- Грозы: CAPE ≥ 300 / 1000 / 2500 Дж/кг; локально температура ≥ 25 °C при точке росы ≥ 16 °C, вероятность выше при падающем давлении.

## Changelog

<!--
   Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**
-->
### 0.0.4 (2026-12-13)

- (@GermanBluefox) a sensor value is taken only if it is confirmed (`ack = true`); a value with `ack = false` is ignored and logged once
- (@GermanBluefox) the buttons `health.migraineToday` and `health.migraineYesterday` are write-only (`read: false`), as the role `button` requires
- (@GermanBluefox) the absolute humidity (`humidity.absolute`, `indoor.absolute`) has the role `value.humidity.absolute`

### 0.0.3 (2026-11-29)

- (@GermanBluefox) widget: a click shows it enlarged in a dialog, with a finer chart (every 6 h) and a legend; can be switched off in the settings

### 0.0.2 (2026-11-29)

- (@GermanBluefox) the integration tests use `@iobroker/testing` instead of `@iobroker/legacy-testing`; they work with js-controller 8 now, which has no install script any more
- (@GermanBluefox) first release with npm trusted publishing (provenance)

### 0.0.1 (2026-11-25)

- (@GermanBluefox) initial release: pressure tendency, Zambretti, storm, humidity, ventilation, wind, frost, fog, thunderstorms, fronts and weather sensitivity
- (@GermanBluefox) web component for vis-2, devices, Aura and the admin overview

## License

MIT License

Copyright (c) 2026 bluefox <dogafox@gmail.com>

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
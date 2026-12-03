---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.jetframe/README.md
title: ioBroker.jetframe
hash: keoEJr60YLWCiF8i+jxS8RV1YkWMaAbgjXpaBZJPTkY=
---
![Логотип](../../../en/adapterref/iobroker.jetframe/admin/jetframe.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.jetframe.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.jetframe.svg)
![NPM](https://nodei.co/npm/iobroker.jetframe.png?downloads=true)

# ioBroker.jetframe

## JetFrame

**JetFrame** - это адаптер ioBroker для отслеживания полетов в реальном времени на основе данных ADS-B. Он обнаруживает самолеты, пролетающие мимо вашего окна, и показывает их в веб-приложении: самолет отображается как модель в профиль в ливрее авиакомпании на фоне неба, которое соответствует положению солнца и реальной погоде у вашего дома. Рядом выводятся данные о рейсе, маршрут и статистика.

## Функции

- **Отслеживание полетов в реальном времени** через публичные API ADS-B (adsb.fi, adsb.lol как резервный, airplanes.live)
- **Обнаружение через окно** - показываются только самолеты, пролетающие через ваше поле зрения
- **Отрисованные самолеты** - 120 типов самолетов в виде моделей в профиль, окрашенных в ливрею авиакомпании в реальном времени (около 545 авиакомпаний, специальные ливреи, операторы вертолетов), правый и левый борт
- **Небо и погода** - небо следует за солнцем и реальной погодой у вашего дома (день, сумерки, ночь, облака, дождь, снег, туман, гроза); испарения с крыла при влажных заходах на посадку
- **Детали** - шасси, которое следует за фазой полета, позиционные огни, маячки и стробоскопы, вращающиеся винты и роторы
- **Галерея** - все модели, ливреи и кили хвостов с поиском, фильтрами, переключателями шасси и зеркального отображения
- **Тепловая карта** - ежедневная статистика с анализом времени наблюдения и определением лучшего времени для наблюдения
- **Статистика** - рекордные дни, отслеживание тяжелых самолетов, обнаружение специальных ливрей, рейтинги
- **Определение ВПП** - показывает вероятную взлетную/посадочную полосу
- **Голосовой вывод** - необязательный, через браузерный TTS или внешние объекты ioBroker
- **Режим пролетов** - необязательное обнаружение самолетов, пролетающих непосредственно над головой
- **Обнаружение аварийных ситуаций** - коды squawk 7500/7600/7700 выделяются
- **Адаптивный веб-интерфейс** - оптимизирован для iPhone, iPad и настольных компьютеров (портретная и альбомная ориентация)

## Требования

- ioBroker js-controller ≥ 6.0.11
- Node.js ≥ 22
- Покрытие ADS-B в вашем районе (используются публичные API, собственный приемник не требуется)

## Конфигурация

После установки настройте адаптер в разделе **Admin → JetFrame → Instance → Settings**. Карта в разделе _Location_ показывает дом, аэропорт и окно:

| Параметр                           | Описание                                                                                                                                                                          |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Координаты дома**                | Широта и долгота вашего местоположения (также используются для расчета положения солнца и погоды); поиск по адресу заполняет их автоматически                                     |
| **Аэропорт**                       | Код IATA, название и координаты ближайшего аэропорта; выберите его из списка и примените его данные                                                                               |
| **Радиус поиска (nm)**             | Радиус вокруг аэропорта, используемый для запросов ADS-B                                                                                                                          |
| **Направление окна / поле зрения** | Компасный азимут, в котором смотрит ваше окно (0° = север), и его поле зрения в градусах                                                                                          |
| **Ограничения высоты**             | Минимальная/максимальная высота (фут), на которой показываются самолеты                                                                                                           |
| **Интервалы опроса**               | Как часто выполняется поиск новых самолетов и как часто обновляется отслеживаемый самолет                                                                                         |
| **Приоритеты**                     | Какие рейсы имеют преимущество, когда в поле зрения находится несколько (специальные ливреи, тяжелые самолеты, военные/государственные, аварийные ситуации)                       |
| **Пролеты**                        | Обнаружение самолетов, пролетающих непосредственно над головой, с ограничениями по расстоянию и высоте                                                                            |
| **Голосовой вывод**                | Браузерный TTS, внешний объект ioBroker, оба варианта или выключено; произносимый текст можно редактировать                                                                       |
| **Веб-сервер**                     | Порт, язык веб-страниц и источник отображения по умолчанию                                                                                                                        |
| **Ливреи хвостов и логотипы**      | Ливреи хвостов авиакомпаний на самолетах (включено по умолчанию), необязательные логотипы авиакомпаний из Soaring Symbols или logo.dev (собственный ключ), см. _Aircraft display_ |

## Веб-интерфейс

JetFrame работает на собственном встроенном веб-сервере - Simple-API или другой адаптер не требуется. Веб-приложение доступно напрямую по адресу:

```
http://<iobroker-ip>:<webPort>/index.html
```

Порт (`webPort`, по умолчанию `8189`) настраивается в настройках адаптера.

### Страницы

| Страница           | URL            | Описание                                                                                                                                         |
| ------------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Главная**        | `index.html`   | Обзор, состояние системы, навигация                                                                                                              |
| **Live Frame**     | `frame.html`   | Отображение самолетов в реальном времени с маршрутом, значениями и информационной панелью                                                        |
| **Тепловая карта** | `heatmap.html` | Ежедневная статистика и лучшее время для наблюдения                                                                                              |
| **Статистика**     | `stats.html`   | Рекорды, рейтинги за все время, история по дням                                                                                                  |
| **Галерея**        | `gallery.html` | Все модели самолетов, ливреи и кили хвостов; нажмите на карточку, чтобы открыть большой предпросмотр с шасси, зеркальным отображением и наклоном |

Все страницы используют общий фон неба, который следует за солнцем и погодой у вас дома.

### Параметры URL

| Параметр   | Пример               | Описание                                                                                                                 |
| ---------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `instance` | `?instance=1`        | Экземпляр адаптера (по умолчанию: `0`)                                                                                   |
| `source`   | `?source=overflight` | Режим отображения live frame: `current`, `airport`, `overflight`                                                         |
| `sky`      | `?sky=night`         | Предпросмотр неба: `clear`, `dusk`, `night`, `overcast`, `rain`, `snow`, `fog`, `nightrain`, `storm` (на всех страницах) |
| `wingfx`   | `?wingfx=1`          | Принудительно показать (`1`) или скрыть (`off`) испарения с крыла в live frame                                           |

### Язык

Веб-страницы следуют системному языку ioBroker (английский или немецкий) или языку, выбранному в настройках. Административная страница переведена на все 11 поддерживаемых языков ioBroker. Необязательные голосовые объявления (`speechText`, настраиваемые через `speechTemplate`) по умолчанию на немецком; шаблон можно изменить на любой язык.

## Состояния ioBroker

Адаптер создает следующие состояния под `jetframe.0.*`.

### Статус

| Состояние                                      | Тип        | Описание                                                                   |
| ---------------------------------------------- | ---------- | -------------------------------------------------------------------------- |
| `enabled`                                      | логический | Включение/выключение адаптера                                              |
| `status`                                       | нить       | Текст текущего состояния                                                   |
| `lastUpdate`                                   | нить       | Время последнего обновления                                                |
| `allCount` / `matchCount`                      | число      | Самолеты в зоне действия / самолеты, соответствующие фильтру окна и высоты |
| `airportjson`, `airportjsonLastUpdate`         | нить       | Список самолетов в зоне аэропорта (JSON) и его время                       |
| `specialLiveries`, `specialLiveriesLastUpdate` | нить       | Специальные ливреи, замеченные в данный момент (JSON), и их время          |
| `speechEnabled`                                | логический | Главный переключатель голосового вывода                                    |
| `speechMode`, `speechTemplate`                 | нить       | Режим голосового вывода и шаблон текста                                    |

### Рейсы (`current.*`, `airport.*`, `overflight.*`)

Те же состояния существуют для рейса в окне (`current`), вылетающего/прибывающего рейса в аэропорту (`airport`) и пролета над головой (`overflight`). Наиболее важные из них:

| Состояние                                                                             | Описание                                                                                      |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `callsign`, `operationalCallsign`, `routeCallsign`, `hex`                             | Позывной (IATA), оперативный позывной, позывной, используемый для маршрута, ICAO hex-код      |
| `airlineName`, `airlineIata`, `airlineIcao`, `ownerName`                              | Авиакомпания и владелец                                                                       |
| `registration`, `aircraftType`, `aircraftModel`, `aircraftTypeText`, `manufacturer`   | Самолет (например, `A21N`, `Airbus A321`)                                                     |
| `aircraftSize`                                                                        | Класс размера (`Narrowbody`, `Widebody`, `Jumbo`, …)                                          |
| `routeDisplayText`, `routeCodesText`, `routeText`, `routeTextLong`                    | Маршрут в виде текста (`Frankfurt → Munich`) и в виде кодов IATA (`FRA → MUC`)                |
| `originIata`, `destIata`, `originName`, `destName`                                    | Пункт отправления и пункт назначения                                                          |
| `routeSource`, `routeReliable`, `routeWarning`                                        | Источник маршрута, его надежность и предупреждение, если маршрут ненадежен                    |
| `altitudeFt`, `speedKt`, `verticalRate`, `trackDeg`                                   | Высота (фут), скорость (узлы), скорость набора/снижения (фут/мин), путевой угол               |
| `distHomeNm`, `distanceKm`, `distAirportNm`                                           | Расстояния до вашего дома и до аэропорта                                                      |
| `mode`, `modeVisText`, `flightPhase`                                                  | Взлет, посадка или пролет и фаза полета                                                       |
| `probableRunway`, `probableRunwayText`, `probableRunwayHeading`, `runwayConfidence`   | Вероятная взлетно-посадочная полоса (например, `RWY 25L`) и степень достоверности этой оценки |
| `windowPositionText`, `windowPositionClass`, `windowDiffDeg`, `bearingHomeDeg`        | Положение относительно окна (например, `left of window · 12°`)                                |
| `isSpecial`, `specialLiveryVisText`, `specialLiveryTitle`, `specialLiveryDescription` | Специальная ливрея (например, `100th Anniversary`)                                            |
| `squawk`, `isEmergency`, `emergencyType`, `emergencyText`                             | Код транспондера (squawk) и информация о чрезвычайной ситуации (7500/7600/7700)               |
| `speechText`, `speechTrigger`                                                         | Текст для голосового вывода и кнопка для его повторного воспроизведения                       |

### Статистика (`statistics.*`)

| Канал                                                                                                              | Содержание                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `today.*`, `yesterday.*`                                                                                           | Дата, рейсы, посадки, вылеты, пролеты, первое/последнее обнаружение, последний рейс, главная авиакомпания и маршрут, лучший час для наблюдения, почасовые рейсы, час пик (сегодня), счетчики A380/B747/тяжелых самолетов и самолетов со специальной ливреей, рейтинги |
| `alltime.*`                                                                                                        | Лучший день, лучший час, лучшая авиакомпания и маршрут, лучший тип самолета, счетчики тяжелых самолетов и самолетов со специальной ливреей, рейтинги                                                                                                                  |
| `history.*`                                                                                                        | Ежедневная история (JSON и текст)                                                                                                                                                                                                                                     |
| `flightLogHistory`, `flightLogHistoryText`                                                                         | Журнал последних рейсов                                                                                                                                                                                                                                               |
| Рейтинги (`airlineRanking`, `routeRanking`, `aircraftTypeRanking`, `registrationRanking`, `runwayUsageRanking`, …) | Варианты JSON и `…Text` для каждого                                                                                                                                                                                                                                   |

## Отображение самолетов

Страница в реальном времени рисует самолеты по нейтральным моделям, поставляемым вместе с адаптером, и наносит на них ливрею авиакомпании. JetFrame не загружает фотографии самолетов или логотипы авиакомпаний и производителей.

Все модели самолетов, все ливреи (схемы окраски, надписи, рисунки на хвосте) и маски к ним созданы с помощью ИИ. Это художественные приближения, а не официальные или соответствующие реальному масштабу изображения самолетов, авиакомпаний или их ливрей. Исключение составляют рисунки хвостового оперения авиакомпаний от abbyfour (см. ниже).

Рисунки хвостового оперения авиакомпаний взяты из [abbyfour/airline-tails](https://github.com/abbyfour/airline-tails) (лицензия Apache License 2.0). Я поставляю их вместе с адаптером, подогнанными под контур киля и отзеркаленными для левого борта; текст лицензии и список изменений находятся в `admin/aircraft/tails` (`LICENSEabbyfour`, `NOTICE.md`). Авиакомпании, которых там нет, используют упрощенные киля, которые я также создал с помощью ИИ.

По желанию настоящие логотипы авиакомпаний можно разместить на хвостовом оперении и на фюзеляже. Они никогда не поставляются вместе с адаптером: браузер загружает их во время работы из [Soaring Symbols](https://www.npmjs.com/package/soaring-symbols) или из [logo.dev](https://logo.dev) (собственный бесплатный ключ в настройках) и кэширует. Строка с указанием источника отображается везде, где появляются логотипы. Без этой опции используются нарисованные киля.

Небо, шасси, огни и испарения с крыла - это визуальные симуляции: ADS-B не передает данные о состоянии шасси или огней, поэтому состояние оценивается по высоте, скорости и фазе полета. Погода берется из [Open-Meteo](https://open-meteo.com) по координатам вашего дома.

## Конфиденциальность & юридическое уведомление

JetFrame обращается к публичным API:

- **[adsb.fi](https://adsb.fi)** - основной источник данных ADS-B
- **[adsb.lol](https://adsb.lol)** - резервный источник ADS-B
- **[airplanes.live](https://airplanes.live)** - последний резервный источник ADS-B
- **[HexDB.io](https://hexdb.io)** - информация о маршрутах и авиакомпаниях
- **[adsbdb](https://www.adsbdb.com)** - резервный источник маршрутов
- **[API маршрутов adsb.lol](https://api.adsb.lol/docs)** (ODbL) - последний резервный источник маршрутов, сверяется с положением самолета
- **[Open-Meteo](https://open-meteo.com)** - погода для неба; отправляются только координаты вашего дома (округленные)

Только если вы их включили: логотипы авиакомпаний загружаются вашим браузером из Soaring Symbols (через jsDelivr) или logo.dev.

Все данные хранятся исключительно локально в ioBroker. Никакие пользовательские данные не передаются третьим лицам.

Данные ADS-B представляют собой общедоступные сигналы, передаваемые самолетами. Их использование законно в большинстве стран и терпимо авиационными властями. Ответственность за законное использование лежит на операторе.

Все товарные знаки, логотипы и названия авиакомпаний остаются собственностью их законных правообладателей. JetFrame не аффилирован с какими-либо авиакомпаниями, аэропортами, производителями самолетов, поставщиками ADS-B или сервисами отслеживания полетов, не одобрен ими и не имеет с ними официальной связи.

Этот адаптер предназначен исключительно для частной, информационной, некоммерческой локальной визуализации. Пользователи несут ответственность за соблюдение лицензий и условий использования API настроенных внешних сервисов.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.0.4 (2026-12-01)

- (backfisch88) Fixed: overflight is no longer shown as takeoff or landing.
- (backfisch88) Fixed: wing vapour only at the wing tip.
- (backfisch88) Fixed: Virgin tails.

### 2.0.3 (2026-11-30)

- (backfisch88) Changed: new settings page (Admin UI) with airport and address search and a map preview.
- (backfisch88) Changed: speaker button is hidden when speech output is off.
- (backfisch88) Changed: overflight and scan radius are on the first settings page, above the map.

### 2.0.2 (2026-11-29)

- (backfisch88) Removed: PDF export of the gallery.

### 2.0.1 (2026-11-29)

- (backfisch88) Fixed: airline tails, liveries and gear images were missing in the package (2.0.0 shows no liveries).

### 2.0.0 (2026-11-29)

- (backfisch88) New: complete redesign. The aircraft is drawn as a side-view model (120 types) in the airline's livery (about 545 airlines) instead of a photo. All models and liveries are AI-generated approximations.
- (backfisch88) New: sky on all pages follows the sun and the real weather at home (clouds, rain, snow, fog, thunderstorm).
- (backfisch88) New: landing gear, lights, turning propellers and rotors, wing vapour on approach.
- (backfisch88) New: gallery of all models, liveries and fins with search, gear and mirror toggle.
- (backfisch88) New: window arrow turns live to the aircraft; adsb.lol as route fallback.
- (backfisch88) Changed: tail fins from abbyfour/airline-tails (Apache-2.0); logos only load at run time (Soaring Symbols / logo.dev).
- (backfisch88) Removed: classic view, photo and logo downloads, Flightradar24 and Flightera scraping and the obsolete states `logoUrl`, `jetphotosUrl`, `jetphotosImageUrl`, `localLogoUrl`, `localImageUrl`, `finalImageUrl`, `manufacturerLogoText`, `manufacturerLogoUrl`, `clearImageCache` (deleted on start).

Older entries can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Henrik Schönhofen <henrik.schoenhofen@icloud.com>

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
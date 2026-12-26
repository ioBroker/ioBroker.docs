---
chapters: {"pages":{"en/adapterref/iobroker.pollenflug/README.md":{"title":{"en":"Pollen risk index"},"content":"en/adapterref/iobroker.pollenflug/README.md"},"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md":{"title":{"en":"Biowetter"},"content":"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.pollenflug/README.md
title: индекс риска пыльцы
hash: GQV/Ebx+3DlYtaxcvMBvGv90oWDKvzaVxz4YuGDB9+M=
---
![Логотип](../../../en/adapterref/iobroker.pollenflug/admin/pollenflug.png)

![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.pollenflug/actions/workflows/test-and-release.yml/badge.svg)
![Количество установок](https://iobroker.live/badges/pollenflug-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.pollenflug.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.pollenflug.svg)
![NPM](https://nodei.co/npm/iobroker.pollenflug.png?downloads=true)

# индекс риска пыльцы

![DWDLogo](../../../en/adapterref/iobroker.pollenflug/docs/dwdlogo.png)

Немецкая метеорологическая служба DWD ежедневно готовит прогнозы индекса риска пыльцевой опасности. Прогнозируются следующие виды пыльцы: лещина, ольха, ясень, береза, злак, рожь, полынь и амброзия на сегодня и завтра, а также на послезавтра (воскресенье) в пятницу. Ежедневное обновление утром. Информацию по пыльцевым районам можно найти по адресу: [https://www.dwd.de/pollenflug.](https://www.dwd.de/pollenflug) Авторские права на используемые данные о пыльце: © Deutscher Wetterdienst (Источник: Deutscher Wetterdienst)

## Установка и настройка

Выберите округ в конфигурации адаптера ioBroker. Вы получите индекс риска пыльцы для этого округа. Индекс обновляется один раз в день, примерно в 11 часов. В объектах info.today, info.tomorrow и info.dayaftertomorrow будет указан период действия. Возможно, например, что сегодня пятница, но в объекте info.today указан четверг. Это правильно, потому что данные DWD все еще относятся к четвергу и до сих пор не обновлены. Обновление обычно происходит в 11 часов.

При наличии немецких округов:

- Шлезвиг-Гольштейн и Гамбург (регионы 11 и 12)
  - Инсельн и Маршен (регион 11)
  - Гест, земли Шлезвиг-Гольштейн и Гамбург (регион 12)
- Мекленбург-Передняя Померания (регион 20)
- Нидерсаксония и Бремен (регионы 31 и 32)
  - Вестл. Нидерсаксен/Бремен (регион 31)
  - Эстл. Нидерсаксен (регион 32)
- Северный Рейн-Вестфалия (регионы 41, 42 и 43)
  - Рейн-Вестфаль. Тифланд (регион 41)
  - Оствестфален (регион 42)
  - Средний Рейн-Вестфалия (регион 43)
- Бранденбург и Берлин (регион 50)
- Саксония-Анхальт (регионы 61 и 62)
  - Тифланд Саксония-Анхальт (регион 61)
  - Гарц (регион 62)
- Тюрингия (регионы 71 и 72)
  - Тифланд Тюринген (регион 71)
  - Миттельгебирге Тюринген (регион 72)
- Саксония (регионы 81 и 82)
  - Тифланд-Саксония (регион 81)
  - Миттельгебирге Саксония (регион 82)
- Гессен (регионы 91 и 92)
  - Нордессен и Гесс. Миттельгебирге (регион 91)
  - Рейн-Майн (регион 92)
- Рейнланд-Пфальц и Саар (регионы 101, 102 и 103)
  - Рейн, Пфальц, Наэ и Мозель (регион 101)
  - Миттельгебиргсберайх Рейнланд-Пфальц (регион 102)
  - Саарланд (регион 103)
- Баден-Вюртемберг (регионы 111, 112 и 113)
  - Oberrhein und unteres Neckartal (регион 111)
  - Гогенлоэ/миттлерер Неккар/Обершвабен (регион 112)
  - Миттельгебирге Баден-Вюртемберг (регион 113)
- Бавария (регионы 121, 122, 123 и 124)
  - Альгой/Обербаерн/Бэй. Вальд (121 регион)
  - Donauniederungen (регион 122)
  - Бавария Нёрдль. дер Донау, о. Байр. Вальд, о. Майнфранкен (регион 123)
  - Майнфранкен (регион 124)

![ioBroker1](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-config.png)

Исходные значения индекса риска DWD 0, 0-1, 1, 1-2, 2, 2-3 и 3 изменены на 0, 1, 2, 3, 4, 5 и 6. Такой формат проще использовать в ioBroker.

| Индекс | Индекс DWD | описание                                           |
| ------ | ---------- | -------------------------------------------------- |
| -1     | -1         | Данные отсутствуют                                 |
| 0      | 0          | концентрация пыльцы отсутствует                    |
| 1      | 0-1        | низкая или практически нулевая концентрация пыльцы |
| 2      | 1          | низкая концентрация пыльцы                         |
| 3      | 1-2        | низкая или средняя концентрация пыльцы             |
| 4      | 2          | средняя концентрация пыльцы                        |
| 5      | 2-3        | средняя или высокая концентрация пыльцы            |
| 6      | 3          | высокая концентрация пыльцы                        |

**Пример полета пыльцы:**![ioBroker2](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug2.png)

![ioBroker3](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug3.png)

URL-адрес изображений пыльцы из DWD

![ioBroker4](https://www.dwd.de/DWD/warnungen/medizin/pollen/pollen_1_0.png)

## Биопогода

Адаптер также может считывать официальный прогноз биопогоды DWD с сайта
`https://opendata.dwd.de/climate_environment/health/alerts/biowetter.json`.
Эта функция включена по умолчанию и может быть отключена в настройках адаптера.
При отключении объекты биопогоды удаляются.

DWD публикует одиннадцать зон, независимо от региона пыльцы:

- A Шлезвиг-Гольштейн, Гамбург, северная Нижняя Саксония, Бремен
- B Мекленбург-Передняя Померания
- C Юго-западная Нижняя Саксония, Северный Рейн-Вестфалия
- D Восточная и южная Нижняя Саксония
- E Берлин, Бранденбург и северная часть Саксонии-Анхальт
- F Гессен, Рейнланд-Пфальц, Саар
- G Южная Саксония-Анхальт, Тюрингия, Саксония
- H Баден
- I Вюртемберг, Франкония без восточной части Верхней Франконии
- J Нижняя Бавария, Верхний Пфальц, восточная часть Верхней Франконии
- K Швабия, Верхняя Бавария

Каждая зона имеет пять периодов: `today_afternoon`, `tomorrow_morning`, `tomorrow_afternoon`,
`dayafter_to_morning` и `dayafter_to_afternoon`.

Дерево объектов:

- `pollenflug.0.biowetter.last_update` и `next_update`
- `pollenflug.0.biowetter#K.today_afternoon.asthma` текст DWD
- `pollenflug.0.biowetter#K.today_afternoon.asthma_index` 0 отсутствует или положительное, 1 низкое, 2 умеренное, 3 высокое, -1 неизвестно
- `pollenflug.0.biowetter#K.today_afternoon.general_sleep_quality` текст побочного эффекта
- `pollenflug.0.biowetter#K.today_afternoon.recommendation_general` рекомендация DWD

![Объекты биопогоды](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-biowetter.png)

Этот же адаптер предоставляет два веб-компонента для AURA, vis, vis-2 и других хостов:
`iob-pollenflug-overview` и `iob-biowetter-overview`.
Обзор биопогоды показывает семь основных эффектов и все рекомендации, которые не равны `keine`.
Побочные эффекты остаются доступны как состояния.
В vis и vis-2 высота блока виджета фиксирована; карточка биопогоды занимает только свое содержимое (`:host` прозрачен).
Используйте высоту виджета около 420 px, если могут появиться до четырех рекомендаций, сохраняйте прозрачный фон виджета или вручную уменьшите высоту, если показывается меньше рекомендаций.
AURA может подстроить высоту виджета под содержимое (`size.autoHeight` в манифесте). Тогда компоненты используют свою естественную высоту и скрывают внутренний заголовок, поскольку заголовок виджета уже выводит AURA.
Списки регионов и зон - это статические поля `select`, так как vis 1.6.2 отображает `selectSendTo` и `autocompleteSendTo` как текстовое поле.
После запуска адаптер сужает список регионов пыльцы до регионов, загруженных этим экземпляром.
Если адаптер загружает только одну федеральную землю, при отсутствии региона или зоны выводится подсказка.

![Обзорные виджеты vis-2](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-vis2.png)

![Обзорные виджеты AURA](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-aura.png)

Подробнее: [docs/en/biowetter.md](/#/docs/adapterref/iobroker.pollenflug/docs/en/biowetter.md), [docs/de/biowetter.md](https://github.com/iobroker-community-adapters/ioBroker.pollenflug/blob/master/docs/de/biowetter.md).

Авторское право на используемые данные биопогоды: © Deutscher Wetterdienst (Источник: Deutscher Wetterdienst)

## Пример

Если поступят новые данные от DWD (сегодняшняя дата изменится), скрипт отобразит индекс риска пыльцы для Хазеля и Эрле.

```
on({id: "pollenflug.0.info.today"/*Today*/, change: "ne"}, (obj) => {
    let hasel = getState("pollenflug.0.region#12.Hasel.text_today"/*today*/).val;
    let erle  = getState("pollenflug.0.region#12.Erle.text_today"/*today*/).val;
    console.log("Haselnuss Belastung " + hasel);
    console.log("Erle Belastung " + erle);
});
```

## Кредиты

Создание этого адаптера было бы невозможно без замечательной работы schmupu ( <https://github.com/schmupu> ), который разработал версию 1.xx этого адаптера.

## Changelog

### **WORK IN PROGRESS**
- (crunchip77) Added screenshots of the adapter configuration, biowetter objects and overview widgets

### 2.2.0 (2026-12-26)
- (crunchip77) Added DWD biowetter states, numeric indexes, recommendations and overview web components for AURA, vis and vis-2

### 2.1.1 (2026-12-24)
- (crunchip77) Removed obsolete sentry_enable setting from admin configuration
- (crunchip77) Removed unused lib/tools.js leftover from the old translation helper
- (crunchip77) Replaced Travis and AppVeyor badges with the GitHub Actions badge
- (crunchip77) Removed unused pollInterval setting; updates follow the DWD next_update time

### 2.1.0 (2026-12-23)
- (crunchip77) Admin UI migrated to jsonConfig
- (crunchip77) Replaced deprecated request with native fetch
- (copilot) Adapter requires Node.js >= 22.19.0, js-controller >= 6.0.11 and admin >= 7.7.22 now

### 2.0.0 (2024-07-24)
* (mcm1957) This adapter hase been moved to iobroker-community-adapters organization
* (mcm1957) Adapter requires node.js >= 18 and js-controller >= 5 now.
* (mcm1957) Dependencies have been updated

### 1.0.6 (03.05.2019)
* (Stübi) User can enable/disable sentry logging

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020 Thorsten Stueben <thorsten@stueben.de> / <https://github.com/schmupu>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
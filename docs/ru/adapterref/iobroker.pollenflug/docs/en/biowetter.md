---
chapters: {"pages":{"en/adapterref/iobroker.pollenflug/README.md":{"title":{"en":"Pollen risk index"},"content":"en/adapterref/iobroker.pollenflug/README.md"},"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md":{"title":{"en":"Biowetter"},"content":"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.pollenflug/docs/en/biowetter.md
title: Биопогода
hash: uz9iD707gjXC+ejkvpB8+i/lK/zA2twVrKxKekbgwNU=
---
# Биопогода

Адаптер также может считывать официальный прогноз биопогоды DWD:
`https://opendata.dwd.de/climate_environment/health/alerts/biowetter.json`.
По умолчанию эта функция включена, отключить её можно в настройках адаптера.
При отключении объекты биопогоды удаляются.

DWD публикует одиннадцать зон, от A до K. Эти зоны не зависят от региона пыльцы.

| Зона | Область                                                      |
| ---- | ------------------------------------------------------------ |
| А    | Шлезвиг-Гольштейн, Гамбург, северная Нижняя Саксония, Бремен |
| Б    | Мекленбург-Передняя Померания                                |
| С    | Юго-западная Нижняя Саксония, Северный Рейн-Вестфалия        |
| Д    | Восточная и южная Нижняя Саксония                            |
| E    | Берлин, Брандербург и северная Саксония-Анхальт              |
| F    | Гессен, Рейнланд-Пфальц, Саар                                |
| G    | Южная Саксония-Анхальт, Тюрингия, Саксония                   |
| ЧАС  | Баден                                                        |
| I    | Вюртемберг, Франкония без восточной Верхней Франконии        |
| J    | Нижняя Бавария, Верхний Пфальц, восточная Верхняя Франкония  |
| К    | Швабия, Верхняя Бавария                                      |

Периоды: `today_afternoon`, `tomorrow_morning`, `tomorrow_afternoon`, `dayafter_to_morning`, `dayafter_to_afternoon`.

Примеры:

- `pollenflug.0.biowetter#K.today_afternoon.asthma` содержит текст DWD
- `pollenflug.0.biowetter#K.today_afternoon.asthma_index` содержит 0 - нет или положительно, 1 - низкая, 2 - средняя, 3 - высокая, -1 - неизвестно
- `pollenflug.0.biowetter#K.today_afternoon.recommendation_general` содержит рекомендацию

![Объекты биопогоды](../../../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-biowetter.png)

Адаптер также предоставляет веб-компоненты `iob-pollenflug-overview` и `iob-biowetter-overview` для AURA, vis, vis-2 и других хостов.
Обзор биопогоды показывает семь основных эффектов и все рекомендации, кроме `keine`.
Подэффекты остаются доступными как состояния.
AURA может подгонять высоту виджета под содержимое (`size.autoHeight` в манифесте). В этом случае компоненты используют свою естественную высоту и скрывают внутренний заголовок, так как заголовок виджета уже выводит AURA.
Списки регионов и зон являются статическими полями `select`, поскольку vis 1.6.2 отображает `selectSendTo` и `autocompleteSendTo` как текстовое поле.
После запуска адаптер сокращает список регионов пыльцы до регионов, загруженных этим экземпляром.
Если адаптер загружает только одну федеральную землю, при отсутствии региона или зоны выводится подсказка.

![Обзорные виджеты vis-2](../../../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-vis2.png)

![Обзорные виджеты AURA](../../../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-aura.png)

Источник: Немецкая метеорологическая служба (Deutscher Wetterdienst)
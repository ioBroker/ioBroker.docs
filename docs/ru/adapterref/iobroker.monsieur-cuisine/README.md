---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.monsieur-cuisine/README.md
title: ioBroker.monsieur-cuisine
hash: KHlAxuuDkFe5jDTtJxVOdChkqWq3a/cFU9a/pZc/XVA=
---
![Логотип](../../../en/adapterref/iobroker.monsieur-cuisine/admin/monsieur-cuisine.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.monsieur-cuisine.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.monsieur-cuisine.svg)
![Количество установок](https://iobroker.live/badges/monsieur-cuisine-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/monsieur-cuisine-stable.svg)
![NPM](https://nodei.co/npm/iobroker.monsieur-cuisine.png?downloads=true)
![Тестирование и выпуск](https://github.com/ChangNoi79/ioBroker.monsieur-cuisine/workflows/Test%20and%20Release/badge.svg)

# ioBroker.monsieur-cuisine

## Адаптер monsieur-cuisine для ioBroker

Считывает текущее состояние **Lidl Monsieur Cuisine Smart** (модель MC3.0) и
**Monsieur Cuisine Compact** (MC0.5) из облака производителя (Tecpal) и
передает его в виде состояний ioBroker: состояние (работает, на паузе, готово и т. д.), оставшееся время,
температура, скорость и - при приготовлении по пошаговому рецепту - текущий шаг рецепта
вместе с его текстом. Несколько приборов в одной учетной записи получают каждый свою папку.

| Модель          | Статус                                                                                                                                                           |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Smart (MC3.0)   | протестирован автором                                                                                                                                            |
| Compact (MC0.5) | **не протестирован автором** - обратная связь приветствуется; пошаговые рецепты на Compact не проверены, "готово" определяется по косвенным признакам (см. ниже) |

Прибор и производитель: [Monsieur Cuisine by Lidl](https://www.monsieur-cuisine.com)
(Smart: [страница товара](https://www.monsieur-cuisine.com/de/geraete/monsieur-cuisine-smart)).

Требования: Node.js 22 или новее, js-controller 6.0.11 или новее, admin 7.6.20 или новее.

Адаптер никогда не управляет прибором. Помимо чтения состояния он может только сохранять
ваши собственные рецепты в вашей учетной записи Monsieur Cuisine (см. [Собственные рецепты](#own-recipes)).

> **Отказ от ответственности:** Это неофициальный проект. Он не связан с Lidl, Tecpal или брендом Monsieur Cuisine, не аффилирован с ними и не одобрен ими.
> Используемый здесь облачный интерфейс не документирован и может измениться в любой момент.
> "Monsieur Cuisine" и "Lidl" являются товарными знаками их соответствующих владельцев.

### Кредиты

Облачный протокол (вход, шифрование, потоковая передача данных, декодирование состояния, шаги рецептов)
разработан **MrVain74** в интеграции для Home Assistant
[ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine)
(лицензия MIT, Copyright (c) 2026 MrVain74). Этот адаптер является портом этой логики на TypeScript.
Поддержка Compact (MC0.5) и нескольких приборов на одну учетную запись основана на предложении **giuseppe-falco** в
[ha-monsieur-cuisine PR 7](https://github.com/MrVain74/ha-monsieur-cuisine/pull/7). Спасибо!

### Авторизоваться

Вход в Lidl использует капчу и SMS-код, поэтому его нельзя (и не нужно) автоматизировать. Вы входите один раз сами в своем браузере. После входа Lidl
перенаправляет на адрес, который может открыть только приложение на телефоне (`lidl-com.monsieur-cuisine.Companion://login/prod?code=…`); браузеры
молча отбрасывают это перенаправление. Небольшая **закладка-помощник** считывает его за вас.

Один раз:

1. Откройте настройки адаптера и нажмите **Открыть закладку-помощник (один раз)**.
2. Перетащите кнопку **Get MC code** на панель закладок вашего браузера.

Авторизоваться:

1. Нажмите **1. Создать ссылку для входа в Lidl**. Откроется страница входа Lidl.
2. Войдите в свою учетную запись Lidl (пароль, SMS-код). Если после этого снова откроется страница входа, это нормально.
3. На странице Lidl нажмите закладку **Get MC code**. Она покажет адрес перенаправления и скопирует его в буфер обмена ("✓ Copied"). Кнопка
   **Copy address** при необходимости скопирует его еще раз.
4. Вставьте его в поле **2. Вставить адрес перенаправления** и нажмите **3. Войти**.
   Адрес действителен всего несколько минут.

Помощник работает только в вашем браузере на странице Lidl; он повторяет запрос на вход и читает ответ, который Lidl отправил бы приложению. Он никуда больше ничего не отправляет. Без закладки адрес можно найти в инструментах разработчика браузера (вкладка Network, "Preserve log", запрос `callback` со статусом
302, заголовок ответа `location`).

После этого адаптер сам поддерживает сессию активной. Если это когда-либо перестанет работать, `info.loginRequired` сменится на `true`, и вам нужно повторить шаги входа.

### Штаты

Учетная запись:

| Состояние            | Значение                                      |
| -------------------- | --------------------------------------------- |
| `info.connection`    | Потоковая передача данных в облако подключена |
| `info.loginRequired` | Требуется новый вход в Lidl                   |

Для каждого прибора ниже создается папка устройства, например `monsieur-cuisine.0.MC3_0_a1b2c3`
(модель плюс короткий код, полученный из идентификатора устройства; он никогда не меняется и
не содержит серийный номер). Имя папки показывает название, которое вы дали прибору в приложении.

| Состояние                                                     | Значение                                                                                                                   |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `<device>.info.online`                                        | Устройство сообщает, что оно онлайн                                                                                        |
| `<device>.info.unreach`                                       | Обратное значение `info.online` (для экранов обслуживания)                                                                 |
| `<device>.info.model`, `<device>.info.name`                   | Модель и название, сообщенные облаком                                                                                      |
| `<device>.status.state`                                       | prepare / pause / running / done / stop / …                                                                                |
| `<device>.status.running`                                     | Прибор сейчас готовит                                                                                                      |
| `<device>.status.finished`                                    | Становится `true`, когда прибор сообщает _done_, и `false` при следующем запуске                                           |
| `<device>.status.stepFinished`                                | Шаг рецепта завершен                                                                                                       |
| `<device>.status.mode`                                        | Режим работы (включая `clean` для программы очистки)                                                                       |
| `<device>.status.targetTemperature`                           | Целевая температура в °C                                                                                                   |
| `<device>.status.speed`, `<device>.status.direction`          | Скорость и направление                                                                                                     |
| `<device>.status.remainingTime`, `.elapsedTime`, `.totalTime` | Время в секундах                                                                                                           |
| `<device>.status.remainingTimeText`                           | Оставшееся время в формате мм:сс                                                                                           |
| `<device>.status.preheat`, `.scaleActive`, `.turbo`           | Флаги                                                                                                                      |
| `<device>.status.lastUpdate`                                  | Время последнего сообщения                                                                                                 |
| `<device>.recipe.*`                                           | Идентификатор рецепта, название, изображение, количество порций, номер шага, общее число шагов, текст шага и название шага |

Прибор **не** сообщает фактическую температуру, вес, состояние крышки или коды ошибок (Smart).

**Compact:** он не сообщает "готово". Когда он переключается с running обратно в prepare и обратный отсчет был не более 15 с от нуля, `finished` становится `true`;
в противном случае он считается остановленным. Что сообщает Compact при остановке вручную, пока не подтверждено - обратная связь приветствуется.

### Собственные рецепты

Адаптер может создавать ваши собственные рецепты в вашей учетной записи Monsieur Cuisine с настройками прибора для каждого шага (ручное приготовление с указанием времени, температуры, скорости и обратного вращения, либо
весы). Отправить рецепт можно из скрипта:

```js
sendTo('monsieur-cuisine.0', 'createRecipe', { recipe: {/* see examples/kirschragout.json */} }, res =>
    log(res.result),
);
```

Команды: `previewRecipe` (проверка для чтения, ничего не загружает), `createRecipe` (новый черновик или
обновление с `recipeId`), `listRecipes`, `getRecipe` (`{ id, own }`).

Новые рецепты сохраняются как **черновик**. Чтобы увидеть рецепт на приборе, откройте его один раз на
[monsieur-cuisine.com](https://www.monsieur-cuisine.com) → Мои рецепты, добавьте изображение и
категорию и сохраните как **приватный**. Последующие обновления через адаптер сохраняют изображение,
категорию и статус. Формат записи взят из
[ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine).

### Помогите поддержать вашу модель

Умные (MC3.0) и – пока не проверенные – Compact (MC0.5) уже расшифрованы. Владельцы других моделей могут помочь без каких-либо технических знаний: в настройках адаптера нажмите **Start diagnosis**, выполните шаг, показанный на устройстве (только вода, примерно 10 минут), и после каждого шага нажимайте **Step done - next**. В конце **Download diagnosis** откроет страницу, где можно сохранить файл и сообщить о нем на GitHub. Файл содержит только значения приготовления: user id, device id, serial number, device name и токены удаляются. Адаптер никогда ничего не отправляет самостоятельно.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.3 (2026-12-07)

- (Christian Hofmann) fix: after an update new and changed states (e.g. `info.unreach`) are created at adapter start, not only when the appliance is switched on (warning "has no existing object")
- (Christian Hofmann) fix: names of `info.*` get the new languages in existing installations too
- (Christian Hofmann) fix: warning "setTimeout called, but adapter is shutting down" when stopping the adapter

### 0.2.2 (2026-12-07)

- (Christian Hofmann) the bookmark is now called **"Get MC code"** (an existing bookmark keeps working); the bookmark helper page is English first
- (Christian Hofmann) log messages are English only; `info.unreach` added (role `indicator.maintenance.unreach`), `info.online` now has role `indicator`; `debug.lastFrame` is of type string
- (Christian Hofmann) old states are only removed when no history or other custom settings are configured on them
- (Christian Hofmann) diagnosis page works for every instance, not only `.0`
- (Christian Hofmann) names of all states in 11 languages; `status.remainingTime` has role `value.timer`, `status.totalTime` has role `value`
- (Christian Hofmann) reconnects to the cloud wait longer (5, 10, 20 s …) when connections last less than a minute
- (Christian Hofmann) diagnosis files are now called `mc-diagnosis-…json` in the folder `diagnosis`
- (Christian Hofmann) new adapter icon
- (Christian Hofmann) admin 7.6.20 or newer required; releases are built with Node.js 24

### 0.2.1 (2026-12-07)

- (Christian Hofmann) all timers run through the adapter (cleared on unload), waits use `adapter.delay()`
- (Christian Hofmann) admin 7.6.17 or newer required, tests also with Node.js 26, CI and Dependabot updated for the ioBroker repository checker, releases are published by GitHub Actions (trusted publishing)
- (Christian Hofmann) fix: at adapter start the values of the last run (e.g. state "running", remaining time) stayed until the appliance sent something; they are now reset and `info.online` is false until the first message (#8)

### 0.2.0 (2026-12-06)

- (Christian Hofmann) **Breaking – changed states:** every appliance now has its own folder, e.g. `monsieur-cuisine.0.MC3_0_a1b2c3`. Old → new: `status.*` → `<device>.status.*`, `recipe.*` → `<device>.recipe.*`, `device.online/model/name` → `<device>.info.online/model/name`. The names below `status` and `recipe` are unchanged. `info.connection`, `info.loginRequired` and `debug.lastFrame` stay where they are. The old folders `device`, `status` and `recipe` are removed automatically. **Please adjust scripts, Blockly and visualisations.**
- (Christian Hofmann) **Bookmark helper:** new button "Copy address". Drag the bookmark from the adapter settings into the bookmarks bar **again** (replace the old one) to get it.
- (Christian Hofmann) Monsieur Cuisine Compact (MC0.5): live status (not tested by the author, based on ha-monsieur-cuisine PR 7 by giuseppe-falco)
- (Christian Hofmann) several appliances per account
- (Christian Hofmann) fix: `status.elapsedTime` showed the remaining time during a countdown
- (Christian Hofmann) fix: a late "running" message right after "done" could set the state back to running (`finished` false). Older messages are now dropped (device time in the message), messages are processed strictly in order, and when the appliance goes offline `state` and `remainingTime` are reset as well (covered by tests, not yet verified with a running appliance)
- (Christian Hofmann) the device name shows the model ("Monsieur Cuisine Smart") instead of the factory name with the serial number

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Christian Hofmann <nextgen.ai.advisory@gmail.com>

Parts of this software are ported from [ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine),
Copyright (c) 2026 MrVain74, MIT License. Compact (MC0.5) and multi-device support based on a
contribution by giuseppe-falco ([PR 7](https://github.com/MrVain74/ha-monsieur-cuisine/pull/7)), MIT License.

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
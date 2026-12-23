---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.autodarts/README.md
title: Адаптер ioBroker для AUTODARTS
hash: FhO7sHZTuTo+/ZwnlsvsLpZKW9GPMQt4BoyW+SpXbP0=
---
![Логотип](../../../en/adapterref/iobroker.autodarts/admin/autodarts.svg)

![Количество установок](https://iobroker.live/badges/autodarts-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/autodarts-stable.svg)
![Версия NPM](https://nodei.co/npm/iobroker.autodarts.svg?style=shields&data=v,u,d&color=orange)
![Загрузки](https://img.shields.io/npm/dm/iobroker.autodarts.svg)
![СООБЩЕСТВО](https://img.shields.io/badge/community%20-ioBroker%20|%20forum-blue.svg)
![ОБСЛУЖИВАЮЩИЙ](https://img.shields.io/badge/maintainer-skvarel%20@%20inventwo-yellowgreen.svg)
![AI](https://img.shields.io/badge/ai%20assisted-cursor-blue.svg)
![Paypal Donation](https://img.shields.io/badge/paypal-donate%20|%20spenden-green.svg)

# Адаптер ioBroker для AUTODARTS

---

## Для чего нужен этот адаптер?

Подключается к Autodarts и предоставляет доступ к состояниям ioBroker для домашней автоматизации:

- Включите свет, когда начнётся игра.
- Воспроизвести звук в мишени
- Объявите следующий бросок с помощью преобразования текста в речь (TTS).
- Аппаратное обеспечение панели управления (освещение, питание)
- Запускайте любые другие сценарии автоматизации ioBroker на основе событий Dart.

## Совместимость

| Режим                        | Версия Autodarts                                                                    | Как это связано                                            |
| ---------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| **Локальный** (по умолчанию) | Клиентское приложение для доски объявлений / Настольный компьютер **(до версии 2)** | Местные опросы `IP:3180` (`/api/state`)                    |
| **Облако**                   | Autodarts **v2.0+** (Для настольных компьютеров / Терминала)                        | Облачный WebSocket Autodarts (логин + идентификатор доски) |

**Autodarts v2.0+:** Веб-интерфейс менеджера досок устарел. Локальный API на порту `3180` Возможно, он по-прежнему будет отвечать (на вопросы о подключении, камерах, состоянии платы), но **больше не будет предоставлять данные о броске** . `throws` /`numThrows` Используйте режим **облачного** подключения для обнаружения бросков в версии 2.

## Документация

- 🇺🇸 [Документация](./docs/en/README.md)
- 🇩🇪 [Документация](./docs/de/README.md)

## Функции

### Состояние игры и броски

- ** `visit.score` **: Общая сумма очков за последний завершенный подход (3 дротика)
- ** `throw.current` **: Числовое значение очков последнего брошенного дротика
- ** `trigger.isTriple` **: Логический флаг попаданий в тройные сегменты в настраиваемом диапазоне сегментов (по умолчанию: 1-20)
- ** `trigger.isDouble` **: Логический флаг только для попаданий в двойные сегменты (все сегменты)
- ** `trigger.isBullseye` **: Логический флаг только для попаданий в бычий глаз
- ** `trigger.isMiss` **: Логический флаг, который равен true, когда дротик не попадает ни в один допустимый сегмент для подсчета очков (чистый промах, без очков)

### Статус доски

- ** `online` **: Доска доступна (`indicator.reachable`, сохранено для совместимости)
- ** `unreachable` **: Доска недоступна, логическая инверсия `online` (`indicator.maintenance.unreach`, для typedetector / vis / iot)
- ** `status.boardStatus` **: Индикатор статуса события доски (например, `"Stopped"`, `"Calibration finished"`, `"Started"`).
- ** `status.trafficLightColor` **: HEX-цвет текущего статуса доски
- ** `status.trafficLightState` **: Индикатор статуса
  - `green` = Игрок может бросать
  - `yellow` = Удалите дротики
  - `red` = Плата недоступна/ошибка

### Информация о системе

- ** `system.software.*` **: Версии Autodarts (boardVersion, desktopVersion), сведения об ОС и платформе
- ** `system.hardware.*` **: Модель процессора, архитектура ядра, имя хоста
- ** `system.cams.cam0/1/2` **: Конфигурация камеры (ширина, высота, fps) в формате JSON
- ** `system.cams.calibrate` **: Кнопка запуска автоматической калибровки камеры через локальный API Board Manager (`POST /api/config/calibration/auto`). Использует **Board host/IP** и **Port** из Options (работает в локальном и облачном режиме, если `:3180` доступен).

### Управление оборудованием

- ** `system.hardware.light` **: Управление подсветкой доски (двунаправленное, с внешними состояниями)
- ** `system.hardware.power` **: Управление питанием доски (двунаправленное, с внешними состояниями)

### Конфигурация во время выполнения

- ** `config.tripleMinScore/tripleMaxScore` **: Настройка пороговых значений срабатывания тройного сегмента во время работы
- ** `config.triggerResetSec` **: Время автоматического сброса флагов тройного и двойного попадания, бычьего глаза и промаха

### Интеграция инструментов и дополнений

- ** `tools.RAW` **: Входное состояние для получения событий из браузерных инструментов (например, busted, gameon, gameshot, 180, matchshot, takeout).
- ** `trigger.is180/isBusted/isGameon/isGameshot/isMatchshot/isTakeout` **: Флаги-триггеры только для чтения, которые устанавливаются при получении соответствующих событий через `tools.RAW`.
- ** `tools.config.url*` **: Заранее сформированные HTTP-URL (вызовы simple-api), которые можно скопировать в расширение браузера Tools for Autodarts.

## Что этот адаптер НЕ делает

- ❌ Никакая история, статистика или персональные данные не хранятся, кроме тех, которые хранит ioBroker в штатах.
- ❌ Запрещен доступ к чужим доскам
- ❌ Без аналитики

**Политика конфиденциальности по режиму**

- **Локальный режим:** все данные с доски остаются в вашей сети; данный адаптер ничего не отправляет на серверы Autodarts.
- **Облачный режим:** адаптер аутентифицируется в вашей учетной записи Autodarts и получает события доски/матча с серверов Autodarts. Учетные данные остаются в конфигурации адаптера; не включайте двухфакторную аутентификацию для этой учетной записи, если используется вход по паролю.

## Конфигурация

![Скриншот настроек](../../../en/adapterref/iobroker.autodarts/docs/config-screenshot.png)

### Настройки адаптера разделены на четыре вкладки: **ПАРАМЕТРЫ** , **СОПОСТАВЛЕНИЯ** , **ИНТЕГРАЦИЯ ДОПОЛНЕНИЙ ИНСТРУМЕНТОВ** и **ПОМОЩЬ И ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ** .

### Вкладка: ПАРАМЕТРЫ

В **разделе «ПАРАМЕТРЫ»** вы настраиваете способ подключения адаптера к Autodarts:

- **Режим подключения**
  - `local` — Опросить клиентскую часть платы в вашей локальной сети (`IP:port` (по умолчанию для Autodarts до версии 2)
  - `cloud` — Учетная запись Autodarts + идентификатор доски (необходим для обнаружения бросков в Autodarts v2)

- **IP-адрес платы**\
  &#x20;IP-адрес вашего ПК для Autodarts (например) `192.168.178.50` или `127.0.0.1` Используется для локального опроса и калибровки камеры (в том числе в облачном режиме).

- **Порт**\
  &#x20;TCP-порт локального API платы (обычно) `3180` Необходимо для локального режима и для `system.cams.calibrate`.

- **Облачная электронная почта / пароль / идентификатор доски** (облачный режим)\
  &#x20;Ваши данные для входа в Autodarts и идентификатор доски из **раздела «Мои доски»** на [play.autodarts.io](https://play.autodarts.io) .\
  &#x20;Как найти идентификатор доски: войдите в систему → **Доски** / **Мои доски** → откройте свою доску → скопируйте UUID-идентификатор доски.\
  &#x20;Подробности: [FAQ на английском языке](./docs/en/faq.md) / [FAQ на немецком языке](./docs/de/faq.md) . Отключите двухфакторную аутентификацию, если вход по паролю не удался.

- **Диапазон действия тройного спускового крючка**\
  &#x20;Два выпадающих списка для определения **минимального** и **максимального** количества полей (1–20), которые следует учитывать. `trigger.isTriple`.\
  &#x20;Тройные удары, выходящие за пределы этого диапазона, не приведут к срабатыванию флага.

- **Сброс триггера (с)**\
  &#x20;Время в секундах, по истечении которого сбрасываются флажки, обозначающие тройной, двойной, точный и промах.\
  `0` Это означает отсутствие автоматического сброса.

- **Интервал опроса (с)**\
  &#x20;Как часто адаптер опрашивает диспетчер платы для получения новых данных (например) `0.5`, `1`, `2` секунд).

### Вкладка: СОПОСТАВЛЕНИЯ

В **разделе MAPPINGS** можно связать существующие состояния ioBroker с состояниями адаптера, относящимися к оборудованию:

- **Идентификатор световой цели**\
  &#x20;Идентификатор состояния ioBroker, синхронизированный с `system.hardware.light`\
  &#x20;(например `0_userdata.0.Autodarts.LIGHT` или состояние умного светильника/светодиодного кольца).

- **Идентификатор целевого источника питания**\
  &#x20;Идентификатор состояния ioBroker, синхронизированный с `system.hardware.power`\
  &#x20;(например `0_userdata.0.Autodarts.POWER` или состояние умной розетки).

При соответствующей настройке изменения с обеих сторон (состояние адаптера или внешнее состояние) синхронизируются в обоих направлениях, поэтому вы можете как управлять платой из ioBroker, так и реагировать на события платы.

### Вкладка: ИНТЕГРАЦИЯ ДОПОЛНЕНИЙ ИНСТРУМЕНТОВ

- Настройте IP-адрес, порт и экземпляр, чтобы адаптер мог генерировать HTTP-адреса, указывающие на вашу конечную точку ioBroker simple-api.
- Конечные URL-адреса для Busted, Game On и Gameshot отображаются в виде состояний в файле autodarts.X.tools.config.urlBusted/urlGameon/urlGameshot и могут быть скопированы в расширение для браузера Tools for Autodarts.

### Вкладка: ПОМОЩЬ и ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ

В разделе **«Помощь и часто задаваемые вопросы»** вы найдете общую информацию и справку по адаптеру и его настройке.

## Конфиденциальность и обработка данных

- **Локальный режим:** адаптер считывает данные только из клиентского приложения вашей доски Autodarts в вашей собственной сети.
- **Облачный режим:** адаптер подключается к серверам Autodarts с использованием вашей учетной записи для получения событий на доске/матче (необходимо для Autodarts v2).
- Данный адаптер не собирает и не передает никакую статистику или историю бросков за пределы ioBroker states.
- Этот адаптер предназначен для работы только с вашей собственной мишенью для дартса.

## Changelog
<!--
    ### **WORK IN PROGRESS**
-->
### 1.3.1 (2026-12-21)
- (skvarel) Raised minimum js-controller dependency to 7.0.7

### 1.3.0 (2026-12-21)
- (skvarel) Created missing `info` channel above `info.connection`

### 1.2.1 (2026-12-14)
- (skvarel) Added `unreachable` state with role `indicator.maintenance.unreach` as inverse of `online` (fixes #117)

### 1.2.0 (2026-10-15)
- (skvarel) Added `system.cams.calibrate` button to start auto camera calibration via local Board Manager API

### 1.1.1 (2026-10-03)
- (skvarel) Listed cloudPassword in protectedNative and replaced plain setTimeout in tools pulse helper (fixes #94)

## License
MIT License

Copyright (c) 2026 skvarel <sk@inventwo.com>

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
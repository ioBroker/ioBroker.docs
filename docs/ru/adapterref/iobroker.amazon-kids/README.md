---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.amazon-kids/README.md
title: ioBroker.amazon-kids
hash: trQNo9V/zq756eWT8J0EkyVCw2ht2UW7oWLaBljxl+o=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.amazon-kids.svg)
![Лицензия: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

<p align="center"><img src="admin/amazon-kids.png" alt="Logo" width="400"></p>

# ioBroker.amazon-kids

Неофициальный родительский контроль для профилей Amazon Kids (планшеты Fire, Fire Kids) в ioBroker.

## ⚠️ Важно: неофициальный, может перестать работать

Для этого я использую веб-эндпоинты [Amazon Kids Parent Dashboard](https://parents.amazon.com). Amazon не предоставляет публичного API, поэтому адаптер может перестать работать в любой момент, когда Amazon изменит панель. Эндпоинты взяты из проекта на Python [amazon\_parent\_dashboard](https://github.com/GrantGMiller/amazon_parent_dashboard) и из самой панели.

Этот адаптер не связан с Amazon и не одобрен компанией Amazon.

---

## Функции

- Профили детей, временные окна, лимит экранного времени, использованное и оставшееся время, использование по приложениям
- Приостановка и возобновление работы устройств одного ребенка или всех детей, добавление и удаление бонусного времени
- Изменение временных окон, лимита, режима learn-first и целей обучения на сегодня
- Недельный шаблон, который записывается обратно каждую ночь, поэтому разовые изменения не сохраняются
- Доступ к умному дому, явный языковой фильтр, заблокированные и разрешенные сайты для каждого ребенка
- Максимальная громкость, Prime Video, музыка и фильтр откровенных текстов песен для каждого устройства Kids (экспериментально)

## Установка

Установка через административный интерфейс ioBroker.

## Конфигурация

1. Выберите адрес Parent Dashboard вашей страны в настройках экземпляра (для Германии: `https://eltern.amazon.de`) и запустите экземпляр.
2. Возьмите адрес страницы входа из журнала или из состояния `info.loginUrl`. Он выглядит примерно так: `http://192.168.1.10:3457`.
3. Откройте этот адрес на телефоне или компьютере в домашней сети и войдите в учетную запись Amazon.
4. Дождитесь страницы, которая сообщает, что вход выполнен успешно. Только после этого адаптер начинает читать панель.

Вход работает так же, как в адаптере Alexa2: я использую библиотеку [alexa-cookie2](https://github.com/Apollon77/alexa-cookie), которая регистрирует адаптер как приложение-устройство в учетной записи Amazon и обновляет cookie сессии с помощью refresh token этого входа. Данные входа хранятся в зашифрованном виде в каталоге данных экземпляра.

Страница входа доступна только пока ожидается вход. Она работает по обычному HTTP, поэтому открывайте ее только внутри собственной сети. Запишите `true` в `info.login`, чтобы войти заново в любое время.

### Альтернатива: вставка cookie сессии

Используйте это, если страница входа не работает для вашей учетной записи.

1. Откройте Parent Dashboard в браузере на компьютере и войдите.
2. Откройте инструменты разработчика (F12) и перейдите на вкладку «Network» (Сеть).
3. Перезагрузите страницу и нажмите на первый запрос в списке.
4. Скопируйте полное значение заголовка запроса `cookie`.
5. Вставьте значение в поле «Session cookies» в настройках экземпляра.

Вставленные cookie не обновляются. Когда Amazon завершает сессию, адаптер записывает ошибку в журнал, и вам нужно вставить новые cookie.

## Точки данных

| Состояние                                                                     | Описание                                                                                                                                                  |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                                                             | Последний запрос к панели выполнен успешно                                                                                                                |
| `info.loginUrl`                                                               | Адрес страницы входа, пока ожидается вход                                                                                                                 |
| `info.login`                                                                  | Кнопка: начать новый вход в Amazon                                                                                                                        |
| `info.discover`                                                               | Кнопка: просканировать страницу панели на наличие веб-эндпоинтов и прочитать некоторые из них (диагностика, ничего не меняет)                             |
| `info.endpoints`                                                              | Результат этого сканирования в формате JSON                                                                                                               |
| `children.<name>.limits.enabledToday`                                         | Сегодня действует общий лимит экранного времени                                                                                                           |
| `children.<name>.limits.minutesToday`                                         | Общий лимит экранного времени на сегодня в минутах                                                                                                        |
| `children.<name>.limits.raw`                                                  | Полная конфигурация лимита времени в формате JSON                                                                                                         |
| `children.<name>.today.allowedWindows`                                        | Временные окна, в которые устройства можно использовать сегодня, например `06:00-07:30, 10:00-17:00`                                                      |
| `children.<name>.today.allowedNow`                                            | Текущее время попадает в одно из этих окон (обновляется каждую минуту)                                                                                    |
| `children.<name>.today.nextChange`                                            | Ближайшее начало или конец временного окна сегодня                                                                                                        |
| `children.<name>.today.learnFirst`                                            | Цели обучения должны быть выполнены до развлечений                                                                                                        |
| `children.<name>.today.usedMinutes`                                           | Использованное сегодня экранное время                                                                                                                     |
| `children.<name>.today.remainingMinutes`                                      | Оставшееся сегодня экранное время: лимит плюс бонус минус использованное время                                                                            |
| `children.<name>.today.usage`                                                 | Что использовалось сегодня, в виде списка JSON с названием, категорией и минутами                                                                         |
| `children.<name>.today.goals.*`                                               | Ежедневные цели обучения в минутах по категориям                                                                                                          |
| `children.<name>.limits.bonusMinutes`                                         | Бонусное время, которое предоставлено сейчас                                                                                                              |
| `children.<name>.schedule.windowsToday`                                       | Запишите новые временные окна для этого дня недели, например `06:00-07:30, 10:00-18:00`                                                                   |
| `children.<name>.schedule.limitToday`                                         | Общий лимит экранного времени в этот будний день. 0 = заблокировано с окном 02:00-02:01, -1 = без ограничения; показывает те же значения                  |
| `children.<name>.schedule.limitTomorrow`                                      | Общий лимит экранного времени на следующий день, изначально равен значению из шаблона, устанавливается в полночь. 0 = заблокировано, -1 = без ограничения |
| `children.<name>.schedule.learnFirstToday`                                    | Переключатель: цели обучения должны быть выполнены до развлечений в этот день недели                                                                      |
| `children.<name>.schedule.limitEnabledToday`                                  | Переключатель: общий лимит экранного времени действует в этот день недели                                                                                 |
| `children.<name>.schedule.goalAppToday`, `goalVideoToday`, `goalAudibleToday` | Запишите новую ежедневную цель обучения в минутах для этого дня недели                                                                                    |
| `children.<name>.schedule.saveTemplate`                                       | Кнопка: сохранить текущие недельные правила как шаблон                                                                                                    |
| `children.<name>.schedule.restoreTemplate`                                    | Кнопка: записать шаблон обратно в Amazon                                                                                                                  |
| `children.<name>.schedule.restoreDaily`                                       | Переключатель: восстанавливать шаблон каждую ночь сразу после полуночи                                                                                    |
| `children.<name>.schedule.template`                                           | Сохраненный шаблон в формате JSON                                                                                                                         |
| `children.<name>.schedule.backup`                                             | Недельные правила до последнего изменения адаптером                                                                                                       |
| `children.<name>.control.pause`                                               | Запишите минуты, чтобы приостановить все устройства ребенка; 0 возобновляет работу. После отправки значение возвращается к 0                              |
| `children.<name>.control.paused`                                              | Устройства приостановлены паузой, заданной через ioBroker                                                                                                 |
| `children.<name>.control.pausedUntil`                                         | Окончание этой паузы в виде временной метки, 0 если пауза не задана                                                                                       |
| `children.<name>.control.resume`                                              | Кнопка: возобновить работу устройств                                                                                                                      |
| `children.<name>.control.bonusTime`                                           | Запишите минуты, чтобы добавить бонусное время. После отправки значение возвращается к 0                                                                  |
| `children.<name>.control.clearBonus`                                          | Кнопка: удалить предоставленное бонусное время                                                                                                            |
| `children.<name>.access.smartHome`                                            | Переключатель: ребенок может управлять устройствами умного дома Alexa                                                                                     |
| `children.<name>.access.explicitFilter`                                       | Переключатель: явный языковой фильтр ребенка (Amazon не может вернуть текущее значение, отображается последнее отправленное)                              |
| `children.<name>.access.blockedWebsites`, `allowedWebsites`                   | Заблокированные и разрешенные сайты в виде списка JSON                                                                                                    |
| `children.<name>.access.blockWebsite`, `unblockWebsite`                       | Запишите адрес сайта, чтобы заблокировать или разблокировать его. После отправки поле очищается                                                           |
| `children.<name>.access.allowWebsite`, `disallowWebsite`                      | Запишите адрес сайта, чтобы добавить его в список разрешенных или удалить из него. После отправки поле очищается                                          |
| `devices.<name>.volume`                                                       | Максимальная громкость устройства Kids, от 10 до 100                                                                                                      |
| `devices.<name>.videoEnabled`, `musicEnabled`, `musicFilter`                  | Переключатели: Prime Video, музыка и фильтр откровенных текстов на устройстве Kids                                                                        |
| `household.pause`                                                             | Запишите минуты, чтобы приостановить устройства всех детей; 0 возобновляет работу. После отправки значение возвращается к 0                               |
| `household.resume`                                                            | Кнопка: возобновить работу устройств всех детей                                                                                                           |

## Сохранение недельных правил

Я часто меняю время на один конкретный день и хочу, чтобы на следующий день вернулись обычные правила. Так это настраивается:

1. Задайте правила в Parent Dashboard так, как они должны быть обычно.
2. Нажмите `schedule.saveTemplate` для ребенка.
3. Включите `schedule.restoreDaily`.

Каждую ночь адаптер сравнивает правила в Amazon с шаблоном и записывает шаблон обратно, если они отличаются.

Время остается неизменным, но лимит экранного времени меняется от дня к дню. `schedule.limitTomorrow` показывает лимит на следующий день из шаблона. Я изменяю его, когда лимит отличается. 0 блокирует планшет на этот день с окном 02:00-02:01 и оставляет лимит без изменений, -1 отключает лимит. В полночь адаптер сначала восстанавливает значение из шаблона, а затем устанавливает этот лимит на новый день, если он отличается от шаблона (без шаблона - от значения, показанного ранее). После этого состояние снова показывает значение шаблона на следующий день. Это также работает, когда `schedule.restoreDaily` отключен, но тогда ничего не восстанавливает прежний лимит. Чтобы разблокировать день, заблокированный с окном, восстановите шаблон.

## Ограничения

- Вход регистрирует в учетной записи Amazon приложение-устройство с именем «ioBroker Amazon Kids».
- Amazon хранит правила по дням недели. Поэтому изменение через `schedule.windowsToday`, `schedule.limitToday` или `schedule.learnFirstToday` действует также для того же дня недели в следующие недели, пока шаблон не будет восстановлен.
- Ночное восстановление выполняется до пяти минут после полуночи и только пока адаптер работает.
- `today.allowedNow` отражает только временные окна. Он не учитывает использованное экранное время, бонусное время или паузу.
- Время использования берется из отчета об активности на панели управления. Планшет загружает его с задержкой, поэтому `today.usedMinutes` и `today.remainingMinutes` могут отставать.
- Amazon не предоставляет способа узнать, приостановлены ли устройства. `control.paused` и `control.pausedUntil` знают только о приостановках, установленных через ioBroker.
- Настройки устройств Kids (`devices.<name>.*`) являются экспериментальными. Ответ Amazon для громкости и переключателей пока не проверен.

## Changelog

### 0.1.4 (2026-12-20)

- (backfisch88) New: `schedule.limitTomorrow` sets the screen time limit of the next day
- (backfisch88) New: `schedule.limitToday` takes 0 (locked all day) and -1 (no limit)
- (backfisch88) Fix: rejected commands start over with the login cookies, then renew the session
- (backfisch88) Fix: a failing command no longer sets `info.connection` to false
- (backfisch88) Fix: rejected or unchanged schedule values are acknowledged
- (backfisch88) Fix: a failing error handling no longer stops polling
- (backfisch88) Changed: smaller icon, `alexa-cookie2` limited to 5.0.x

### 0.1.3 (2026-11-27)

- (backfisch88) Fix: commands rejected with HTTP 403 renew the session and are sent again
- (backfisch88) Changed: a failed scheduled session refresh is logged as warning

### 0.1.2 (2026-11-17)

- (backfisch88) Fix: device states are only created for devices that support the setting
- (backfisch88) Fix: existing states also get updated units, ranges and defaults
- (backfisch88) Changed: Amazon answers are shortened in the debug log
- (backfisch88) Fix: profile and device IDs are unique when the case is ignored
- (backfisch88) Changed: one contact email in package.json and io-package.json

### 0.1.1 (2026-11-15)

- (backfisch88) Maintenance: dependencies, translation format

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Henrik Schönhofen (backfisch88) <henrik.schoenhofen@icloud.com>

See [LICENSE](https://github.com/backfisch88/ioBroker.amazon-kids/blob/main/LICENSE) for the full license text.
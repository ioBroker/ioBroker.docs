---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.nintendo-switch-parental/README.md
title: ioBroker.nintendo-switch-parental
hash: EJBNbfwnGvd0KDz3xuB8INCmWnYsAX1nv+3ozzYERWA=
---
![Логотип](../../../en/adapterref/iobroker.nintendo-switch-parental/admin/nintendo-switch-parental.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.nintendo-switch-parental.svg)
![Лицензия: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

# ioBroker.nintendo-switch-parental

Неофициальная интеграция [Nintendo Switch Parental Controls](https://www.nintendo.com/switch/parental-controls/) для ioBroker. С её помощью можно читать и изменять время игры, дневной лимит, дополнительное время, время отхода ко сну и многое другое. Интеграция работает с Nintendo Switch и Nintendo Switch 2 и обращается к облаку Nintendo, то есть к тому же сервису, который использует официальное приложение для смартфона. API облака и процесс входа портированы из [pynintendoparental](https://github.com/pantherale0/pynintendoparental), библиотеки, на которой основана интеграция Home Assistant.

**Nintendo** и **Nintendo Switch** являются товарными знаками Nintendo. Этот проект не связан с Nintendo и не одобрен ею. API не является публичным, и Nintendo может изменить или заблокировать его в любое время.

## Функции

- Время игры сегодня и за этот месяц, оставшееся время, последняя синхронизация для каждой консоли
- Дневной лимит, режим таймера (ежедневно / по дням недели) и режим приостановки ПО
- Дополнительное время: добавить или отменить
- Начало и конец времени отхода ко сну
- Шаблон: сохранить правила времени игры и записывать их обратно каждую ночь
- Приостановить на сегодня: заблокировать игру до полуночи
- Уровень ограничений (возрастной рейтинг)
- Время игры для каждого игрока и, при желании, для каждой игры (со списком разрешённых)
- Опрос каждые 1-60 минут (по умолчанию 5), команды отправляются сразу

## Требования

- Node.js 22 или новее, js-controller 6.0.11 или новее, admin 7.6.20 или новее
- Учётная запись Nintendo, которая является родителем или опекуном хотя бы одной консоли в приложении Nintendo Switch Parental Controls
- Консоль должна быть в сети, чтобы Nintendo могла получить текущее время игры

## Установка

Установка через административный интерфейс ioBroker.

## Конфигурация

Откройте настройки экземпляра и войдите в свою учётную запись Nintendo:

1. Нажмите **Create login link**. Откроется страница входа Nintendo.
2. Войдите в учётную запись. На странице _Linking an External Account_ нажмите правой кнопкой мыши на **Select this person** и скопируйте адрес ссылки. Не нажимайте на саму кнопку.
3. Вставьте ссылку в поле **Copied link** и нажмите **Complete login**.

Токен сессии хранится в зашифрованном виде, и адаптер перезапускается. Если Nintendo когда-либо отзовёт токен, в журнале появится сообщение о необходимости снова войти.

| Параметр                    | Описание                                                                         |
| --------------------------- | -------------------------------------------------------------------------------- |
| Интервал опроса             | Интервал в секундах между запросами к облаку (60-3600, по умолчанию 300)         |
| Часовой пояс                | Используется для «сегодня» и лимитов по дням недели (по умолчанию Europe/Berlin) |
| Язык                        | Язык облака Nintendo (по умолчанию de-DE)                                        |
| Create states for each game | Создаёт `apps.<applicationId>.*` для каждой игры                                 |

## Точки данных

Для каждой консоли в `devices.<deviceId>`:

| Состояние                   | Доступ | Описание                                                                                                                                                                          |
| --------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `model`, `firmware` | Р      | Метка консоли, модель (Switch / Switch 2) и версия прошивки (пусто, если Nintendo не передает её)                                                                                 |
| `lastSync`                  | Р      | Время последней синхронизации настроек консоли с Nintendo (`0`, если Nintendo не передает эту информацию)                                                                         |
| `lastUpdate`                | Р      | Последнее время, когда адаптер получил свежие данные от Nintendo                                                                                                                  |
| `playTimeToday`             | Р      | Минуты игры сегодня (все игроки)                                                                                                                                                  |
| `timeRemaining`             | Р      | Минуты, оставшиеся сегодня; учитываются лимит, дополнительное время и время отхода ко сну                                                                                         |
| `playTimeMonth`             | Р      | Минуты игры за этот месяц                                                                                                                                                         |
| `limit`                     | Р/В    | Дневной лимит в минутах, `-1` = без лимита, максимум 360. Применяется к правилу на сегодня (к дню недели в режиме по дням недели)                                                 |
| `extraTime`                 | Р      | Дополнительное время, предоставленное сегодня, в минутах, `-1` = без ограничений                                                                                                  |
| `addExtraTime`              | В      | Минуты дополнительного времени, которые нужно добавить сегодня, `-1` = без ограничений. Nintendo принимает 60 минут за один запрос, поэтому большее значение отправляется частями |
| `cancelExtraTime`           | В      | Кнопка, удаляет дополнительное время на сегодня                                                                                                                                   |
| `bedtimeAlarm`              | Р/В    | Начало времени отхода ко сну `HH:MM` (16:00-23:59), `00:00` = время отхода ко сну выключено                                                                                       |
| `bedtimeEnd`                | Р/В    | Конец времени отхода ко сну `HH:MM` (05:00-09:00), `00:00` = время отхода ко сну выключено                                                                                        |
| `suspendSoftware`           | Р/В    | `true`: ПО приостанавливается, когда время истекло, `false`: только сигнал тревоги                                                                                                |
| `timerMode`                 | Р/В    | `DAILY` или `EACH_DAY_OF_THE_WEEK`                                                                                                                                                |
| `restrictionLevel`          | Р/В    | `NONE`, `CHILDREN`, `YOUNG_TEENS`, `OLDER_TEENS` или `CUSTOM`                                                                                                                     |
| `alarmsEnabled`             | Р      | Отображаются ли будильники на консоли (`false`, если Nintendo не передает эту информацию; время отхода ко сну всё равно учитывается для `timeRemaining`)                          |
| `saveTemplate`              | В      | Кнопка, сохраняет текущие правила времени игры как шаблон                                                                                                                         |
| `restoreTemplate`           | В      | Кнопка, записывает шаблон обратно на консоль                                                                                                                                      |
| `restoreDaily`              | Р/В    | Переключатель, записывает шаблон обратно на консоль каждую ночь сразу после полуночи                                                                                              |
| `template`                  | Р/В    | Сохраненный шаблон в формате JSON                                                                                                                                                 |
| `pauseToday`                | В      | Кнопка, устанавливает лимит на сегодня равным 0 до полуночи                                                                                                                       |
| `resumeToday`               | В      | Кнопка, завершает паузу и восстанавливает предыдущий лимит                                                                                                                        |
| `pausedLimit`               | Р      | Лимит до паузы, пусто, если пауза не активна                                                                                                                                      |
| `players.<playerId>.*`      | Р      | Никнейм, изображение профиля и время игры сегодня для каждого пользователя                                                                                                        |
| `apps.<applicationId>.*`    | Р/В    | Только при включённой опции _Create states for each game_: название, время игры сегодня и `allowed` (список разрешённых, игнорирует возрастные ограничения)                       |

Экземпляр: `info.connection` имеет значение `true`, пока облако Nintendo доступно и вход действителен.

Пока дополнительное время активно, адаптер не позволяет менять лимит, время отхода ко сну, режим приостановки и режим таймера, поэтому сначала отмените дополнительное время. Недопустимые значения отклоняются с предупреждением, и состояние сразу возвращается к реальному значению.

## Шаблон и пауза

Шаблон содержит всё расписание: режим таймера, режим приостановки, лимиты всех дней и время отхода ко сну.

1. Настройте правила в приложении Nintendo так, как они должны быть обычно.
2. Нажмите `saveTemplate` один раз для каждой консоли.
3. Включите `restoreDaily`.

Каждую ночь сразу после полуночи адаптер сравнивает правила в Nintendo с шаблоном и записывает шаблон обратно, если они отличаются. Поэтому разовые изменения, например более длинный лимит на один день, не сохраняются. `restoreTemplate` делает то же самое по запросу. Шаблон также можно редактировать в формате JSON в `template`.

`pauseToday` устанавливает лимит на сегодня равным 0, поэтому консолью нельзя пользоваться. Предыдущий лимит сохраняется в `pausedLimit`. `resumeToday` или полночь возвращают его. В режиме по дням недели лимит относится к конкретному дню, поэтому без завершения паузы значение 0 сохранялось бы и в следующие недели.

## Примечания

- Изменения, сделанные здесь, попадут на консоль при следующем подключении к интернету.
- Пока дополнительное время активно, адаптер не позволяет менять лимит, время отхода ко сну, режим приостановки и режим таймера. Сначала отмените дополнительное время.
- Недопустимые значения отклоняются с предупреждением, и состояние возвращается к реальному значению.
- Смена PIN-кода не поддерживается.
- Ночное восстановление выполняется не позднее чем через пять минут после полуночи. Неудачное восстановление повторяется дважды с интервалом 15 минут. Если адаптер не работал в полночь, старые паузы завершаются, а шаблон восстанавливается при следующем запуске (`info.lastNightlyRun` хранит день последнего запуска).
- Пауза и восстановление не выполняются, пока активно дополнительное время.

## Кредиты

API облака и процесс входа следуют за [pynintendoparental](https://github.com/pantherale0/pynintendoparental) (лицензия MIT, Justin Hammond) и [pynintendoauth](https://pypi.org/project/pynintendoauth/).

## Changelog

### 0.1.8 (2026-12-20)
- (backfisch88) Change: shortened the news list in `io-package.json`

### 0.1.7 (2026-12-20)
- (backfisch88) Fix: `timeRemaining` counts the bedtime again when Nintendo's `/v3/` console list does not report the alarm setting

### 0.1.6 (2026-12-20)
- (backfisch88) Fix: Nintendo moved the console list and setting to `/v3/`, the adapter now falls back between `/v2/` and `/v3/` on its own

### 0.1.5 (2026-11-27)
- (backfisch88) Fix: Nintendo rejected the old app version (`update_required`), now sends 2.7.0 (740)
- (backfisch88) New: `lastUpdate` shows when the adapter last got data from Nintendo
- (backfisch88) Change: `lastSync` is described as the last settings sync of the console

### 0.1.3 (2026-11-18)
- (backfisch88) Fix: roles of `limit` and `addExtraTime` (`level`)
- (backfisch88) Fix: a nightly run that failed on the last attempt is caught up at the next start
- (backfisch88) Change: the nightly run reads a console again only if it changed something

### 0.1.2 (2026-11-17)
- (backfisch88) Fix: size attributes for all admin settings
- (backfisch88) Fix: a missed midnight (pause end, template restore) is caught up at the next start
- (backfisch88) Fix: nightly run loads the console list itself if the first poll failed
- (backfisch88) Fix: extra time 0 is ignored, `addExtraTime` has a maximum of 360
- (backfisch88) Change: existing states get updated definitions, admin messages use all translations
- (backfisch88) Change: translated adapter description, same contact address everywhere

### 0.1.1 (2026-11-16)
- (backfisch88) Fix: extra time above 60 minutes is sent in steps

### 0.1.0 (2026-11-16)
- (backfisch88) New: template (save, restore, nightly restore)
- (backfisch88) New: pause today

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Henrik Schönhofen (backfisch88) <henrik.schoenhofen@icloud.com>

See [LICENSE](https://github.com/backfisch88/ioBroker.nintendo-switch-parental/blob/main/LICENSE) for the full license text.
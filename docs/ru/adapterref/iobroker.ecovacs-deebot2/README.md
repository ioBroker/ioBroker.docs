---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ecovacs-deebot2/README.md
title: Ecovacs Deebot 2
hash: CGhsBJtwaT4hjfph+5uaMybBBAxmzhynL3PozZAzhXw=
---
# Ecovacs Deebot 2

Адаптер ioBroker для управления несколькими роботами-пылесосами Ecovacs DEEBOT через одну облачную учетную запись, с картами и управлением комнатами в одном адаптере. Производитель: [Ecovacs](https://www.ecovacs.com/).

## Статус выпуска

Версия 0.10.107 протестирована владельцем проекта, включая взаимодействие с пользовательскими областями и историю уборок. Это не подтверждает совместимость со всеми моделями. Приветствуются дополнительные тестировщики. Проект готовится к публичному распространению; включение в репозиторий Latest ioBroker пока не подтверждено.

## Функции

- Отдельные деревья устройств и подключения для нескольких роботов в одном экземпляре.
- Уборка всего дома, отдельных комнат, групп комнат и пользовательских областей с командами паузы, возобновления, остановки и возврата на станцию, где это поддерживается.
- Настройки уборки, такие как мощность всасывания, подача воды и режим уборки, в зависимости от данных, которые передает модель.
- Карты в форматах SVG и HTML с комнатами, позициями робота и станции, поворотом карты и следами уборки.
- Выбор комнат нажатием на карте и перемещаемые/изменяемые по размеру прямоугольники пользовательских областей в совместимых средах VIS.
- Редактируемые локальные названия комнат и группы комнат.
- Несколько сохраненных карт этажей, если они предоставляются роботом.
- Совмещенный текущий отчет и постоянная история уборок.
- Данные о батарее, расходных материалах, статистике уборок, устройстве и станции, предупреждения о воде и другие настройки, в зависимости от модели.
- Подтверждение по электронной почте Ecovacs и обновление сессии после отклонения токенов аутентификации.

Можно отображать только те данные, которые передает модель. Активность станции, фазы уборки и история могут требовать дополнительной проверки на других моделях. Предупреждения о воде являются отчетами о состоянии или ошибках, а не измеренным процентом заполнения бака.

## Требования и настройка

Текущий пакет требует Node.js 22 или новее, js-controller 5.0.19 или новее и Admin 6 или новее. Подготовленный рабочий процесс CI ориентирован на Node.js 22 и 24.

Укажите в настройках экземпляра учетную запись Ecovacs, двухбуквенный код страны и континент. Если `auth.status` сообщает `verificationRequired`, введите код, отправленный Ecovacs на электронную почту, в настройках адаптера и сохраните. После проверки не меняйте настроенный или автоматически определенный идентификатор клиента.

Адаптер взаимодействует с облаком Ecovacs с помощью входящей в состав измененной копии библиотеки протокола `ecovacs-deebot` 0.9.6-beta.12. Требуются подключение к интернету и работающая учетная запись Ecovacs.

Релизный пакет содержит скомпилированный JavaScript. Прямая установка из GitHub отключена с помощью `common.nogit`; для обычной установки через репозитории ioBroker требуется публикация в npm.

## Объекты и карты

Каждый робот имеет собственное дерево под `devices.<robot-name>`:

| Канал        | Цель                                                                   |
| ------------ | ---------------------------------------------------------------------- |
| `info`       | Подробные данные устройства и телеметрия, зависящая от модели          |
| `status`     | Информация об обнаружении и совместимости                              |
| `control`    | Команды уборки и настройки                                             |
| `rooms`      | Комнаты отображаемой карты, их названия, группы и выбор                |
| `customArea` | Координаты пользовательских областей, их отображение и команда запуска |
| `map`        | SVG/HTML-карта и выбор этажа                                           |
| `history`    | Текущий отчет и сохраненные события                                    |
| `appearance` | Настройки внешнего вида карты                                          |

Используйте `devices.<robot>.map.html` для интерактивной HTML-карты в совместимом HTML-виджете VIS. Выбирайте комнаты на карте или через их состояния `selected`, затем используйте соответствующее управление уборкой. Редактирование пользовательских областей выполняется с помощью `customArea.active` и `customArea.values`.

Используйте `map.multiFloor.selectedId`, чтобы выбрать карту, **отображаемую адаптером**. Пустое значение автоматически следует за последней картой. `map.multiFloor.list` показывает список известных карт. Выбранный идентификатор не отправляет роботу физическую команду переключения этажа, восстановления или перезаписи. Переместите робота на нужный этаж и дайте ему определить местоположение, если это требуется его моделью. Экспертные объекты `map.floors` сохраняют отдельные снимки карт; обычное управление комнатами находится в `rooms`.

`history.current` содержит текущий живой отчет; `history.events` содержит список сохраненных событий. История описывает переданные или выведенные переходы состояний; их доступность и точность зависят от телеметрии робота.

## Тестирование и обратная связь

Для отчетов укажите версию адаптера, модель робота, режим уборки, откуда поступила команда (из ioBroker или из приложения Ecovacs), а также последовательность событий с пометками о фактическом поведении. Перед тем как делиться экспортом, удалите учетные данные, токены и личную информацию.

## Разработка

Инструкции по настройке среды разработки и тестированию доступны в [DEVELOPMENT.md](/#/docs/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md).

## Безопасность зависимостей

См. [проверки безопасности зависимостей](/#/docs/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md) для протестированных версий, результатов аудита и оставшейся проверки на оборудовании и в CI. `npm run
test:security:all` проверяет дерево зависимостей для разработки. Это снимок результатов аудита, а не гарантия отсутствия уязвимостей. Более старые исходные коды протокола поддерживаются локально, чтобы модели, такие как DEEBOT 900, оставались доступными для тестирования.

## Changelog
### 0.10.123 (2026-12-11)

- Fix MQTT disconnect handling during adapter shutdown and restart.
- Prevent ioBroker shutdown timer warnings by using native Node.js timers.
- Improve MQTT unsubscribe error handling and socket cleanup.
- Update MQTT.js to 5.16.1 and refresh dependencies.
- Verify clean adapter restarts with two real Ecovacs robots.

### 0.10.122 (2026-12-10)

- Add a multilingual `info.unreachable` maintenance indicator for each robot, reflecting the inverse of its connection state.
- Move developer setup and testing instructions to `DEVELOPMENT.md`.
- Update ioBroker testing tools and pin `cross-spawn` to a patched version.

### 0.10.121 (2026-12-07)

- Add multilingual names for additional cleaning and auto-empty telemetry states.
- Add 11-language translations for Ecovacs system telemetry.
- Preserve individual floor names across all 11 ioBroker languages.

### 0.10.120 (2026-12-07)

- Add object name translations for all 11 supported ioBroker languages.
- Translate 185 object labels, including authentication and connection states.
- Add regression tests for multilingual object names and translation completeness.

### 0.10.119 (2026-12-05)

- Add German and English translations for ioBroker object names.
- Add regression tests for multilingual object names.
- Reduce npm package size by excluding TypeScript sources and tsconfig.json.

Earlier releases are documented in CHANGELOG_OLD.md.

## License

Copyright (c) 2026 Thomas H. (helfi9999@gmail.com). Distributed under **GPL-3.0-only**;
see [LICENSE](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/LICENSE). Original MIT notices for the earlier map project and
the Ecovacs adapter reference are preserved in [licenses](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/licenses).

This adapter uses Sascha Hölzel's GPL-licensed `ecovacs-deebot.js` library.
See [THIRD_PARTY_NOTICES.md](/#/docs/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md) for component origins,
retained notices, source availability and the original project icon.

This is an independent community project, not an official Ecovacs product.
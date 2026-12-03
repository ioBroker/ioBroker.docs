---
chapters: {"pages":{"en/adapterref/iobroker.coffeelink/README.md":{"title":{"en":"ioBroker.coffeelink"},"content":"en/adapterref/iobroker.coffeelink/README.md"},"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.coffeelink/README.md
title: ioBroker.coffeelink
hash: FBIMetJJEg8PEsLMkoCb71KA8x2kk2zqLjnf0C98s5s=
---
# ioBroker.coffeelink

Считывание состояния и счетчиков из облака De'Longhi Coffee Link. Включите LAN для прямой статистики и локального управления на машинах PrimaDonna Soul.

[Машины De'Longhi Coffee Link](https://www.delonghi.com/)

## Установка и тестовые релизы

Установите опубликованный пакет npm с помощью `iobroker add coffeelink`.

Предварительные сборки и примечания к релизам доступны на [странице релизов GitHub](https://github.com/chrvidal/ioBroker.coffeelink/releases). Локальное управление через LAN тестировалось на PrimaDonna Soul ECAM612.55. Отзывы о других моделях PrimaDonna Soul приветствуются.

## Настраивать

1. Добавьте экземпляр Coffee Link в ioBroker Admin.
2. Введите адрес электронной почты и пароль из приложения Coffee Link. ioBroker шифрует сохраненный пароль.
3. Сохраните экземпляр. Интервал опроса облака по умолчанию - 15 минут.

Облачный режим доступен только для чтения и работает без локального подключения к машине. Адаптер поддерживает учетные записи Coffee Link из Европы (EU). Учетная запись из другого региона может получить ошибку входа, даже с правильными учетными данными. Статус «онлайн» в облаке означает, что сервис сообщает, что машина в сети. Проверяйте временные метки статуса и счетчиков, если нужно знать, насколько актуально значение.

### Локальная сеть

Локальный доступ необязателен. Он тестировался на PrimaDonna Soul ECAM612.55. Адаптер распознает семейства ECAM610, ECAM612 и ECAM613 как PrimaDonna Soul. Другие модели Coffee Link показывают только ветку `cloud`. Если LAN включен, а в учетной записи нет поддерживаемой машины, статус LAN равен `unsupported-model`.

1. Выберите **Enable LAN** и введите IPv4-адрес машины в локальной сети. Адаптер использует адрес хоста, выбранный маршрутом до машины.
2. Сохраните настройки, чтобы включить локальную статистику и управление. Адаптер регистрирует одну машину за раз. Регистрация может прервать локальное подключение официального приложения Coffee Link.
3. Проверьте `info.lan.status`. Значение `verified` означает, что адаптер получил аутентифицированные данные машины. Если между хостом и машиной есть брандмауэр, машина должна иметь возможность подключиться к хосту по TCP-порту 10275. Существующие установки с пользовательским портом обратного вызова продолжают использовать его.

Если обратные вызовы LAN прекращаются на пять минут, адаптер перед повторной регистрацией проверяет соединение чтением. Локальное подключение приложения может быть прервано при повторной регистрации адаптера.

## Объекты

Каждая машина отображается в разделе `coffeelink.<instance>.machines.<id>`.

| Ветка                  | Содержание                                                                        |
| ---------------------- | --------------------------------------------------------------------------------- |
| `cloud.counters`       | Счетчики за весь срок службы, передаваемые Coffee Link                            |
| `cloud.diagnostics`    | Когда облако в последний раз изменяло итоги по кофе и молоку                      |
| `lan.statistics`       | Прямые общемашинные итоги по напиткам, воде, декальцинации и другому обслуживанию |
| `lan.control`          | Питание, остановка, задержка автоотключения и жесткость воды                      |
| `lan.control.profiles` | Именованные профили машины с кнопками напитков для ручного использования          |
| `lan.diagnostics`      | Кнопки чтения и результаты запросов LAN                                           |

Итоги в облаке могут отставать от значений на машине. Для сравнения с итогами на дисплее машины используйте статистику LAN. Если обновление статистики возвращает только часть страниц, адаптер сохраняет предыдущие значения для отсутствующих страниц и сообщает о частичном результате. Счетчики напитков, которые показывает адаптер, - это общемашинные итоги. Счетчики обслуживания в облаке могут отличаться от машины: на эталонной ECAM612.55 облачный счетчик фильтра показывал 0, тогда как статистика LAN - 35. Для итога по фильтру используйте `lan.statistics.filters`. Значение облачного счетчика кофейной гущи не проверено; не предполагайте, что он учитывает те же события, что и `lan.statistics.grounds`.

При обновлении устаревшие объекты с настройками History, SQL, InfluxDB или другими пользовательскими настройками сохраняются вместе с родительскими каналами. Эти устаревшие состояния больше не обновляются. Перенесите настройки в актуальные состояния, прежде чем удалять старые объекты вручную. Адаптер записывает предупреждение в журнал, когда сохраняет устаревший объект.

### Элементы управления

Чтобы нажать кнопку, запишите `true` со значением `ack: false`. Адаптер сбрасывает кнопку после получения запроса. Результат проверьте в `lan.diagnostics.result`. `pending` означает, что запрос на напиток еще выполняется. `sent` означает, что команда отправлена машине. Подтвердите действие с напитком или питанием на самой машине.

Используйте кнопки напитков, находясь у машины, когда меню напитков готово и чашка установлена. Для молочных напитков установите молочник. Машина может вернуть закэшированный отчет о готовности, поэтому перед нажатием кнопки напитка проверьте дисплей.

Откройте **Controls → Profiles** и выберите профиль и напиток. Адаптер использует имена, которые машина сообщает при запуске, и сохраняет номера слотов профилей в ID объектов. Каждая кнопка использует профиль своей папки независимо от выбора на дисплее машины. Перед запуском напитка адаптер считывает рецепт этого профиля по LAN. Если машина не может подтвердить его, кнопка сообщает `recipe-unconfirmed` и пропускает приготовление. Адаптер не изменяет сохраненный рецепт. Дисплей машины обрабатывает Coffee Pot и Tea.

На ECAM612.55 кофе, приготовленный по именованному профилю, соответствовал сохраненному размеру чашки. Теперь адаптер повторяет прерванные чтения состояния и рецепта и ждет, пока машина заберет поставленный в очередь запрос. Тесты повторных попыток автоматизированы. Запуск напитка при первом нажатии после пробуждения или повторного подключения LAN еще требует подтверждения на оборудовании. То же относится к дополнительным рецептам напитков и команде остановки.

Пробуждение из доступного режима ожидания и выключение проверены на ECAM612.55. Если модуль Wi-Fi перешел в офлайн, включите машину с помощью дисплея.

| Параметр        | Допустимые значения                        |
| --------------- | ------------------------------------------ |
| `autoOff`       | `0` 15 мин, `1` 30 мин, `2` 1 ч, `3` 3 ч   |
| `waterHardness` | От `0` до `3` для уровней дисплея с 1 по 4 |

Используйте `lan.diagnostics.readSettings`, чтобы загрузить текущие настройки. Запись считается подтверждённой после того, как машина вернёт совпадающее значение. Результаты отображаются в `autoOffResult` и `waterHardnessResult`. Ветка диагностики также предлагает `readStatus` и `readStatistics`.

### Обновление с версий для разработки

Новый переключатель LAN заменяет три переключателя для разработки. Существующие активные настройки LAN продолжают работать, пока вы не сохраните новый выбор. Существующие настройки LAN только для чтения сохраняют отключённые элементы управления, пока вы явно не включите новый переключатель. Если поле пустое, введите адрес машины перед сохранением.

Обновите скрипты и дашборды, которые используют старые пути **Drinks** или **Automation**. Кнопка напитка теперь находится в его профиле, например `lan.control.profiles.profile1.cappuccino` для профиля 1. Для диагностики LAN используйте `info.lan.status` и `info.lan.lastAuthenticatedAt`.

### Сообщение о проблеме

Укажите версию адаптера и модель машины. При проблемах с LAN скопируйте точные значения `info.lan.status` и `info.lan.lastAuthenticatedAt` из экземпляра. `registered` означает, что машина приняла адрес обратного вызова, `encrypted` означает, что ключи были обменяны, а `verified` означает, что получены аутентифицированные данные. Если вы видите `register-http-<code>` или другую ошибку, приложите полный статус.

Если команда на напиток не была выполнена, добавьте слот профиля, `lan.diagnostics.result` и укажите, только что ли машина вышла из спящего режима или переподключилась. Не публикуйте в открытых отчётах данные учётной записи, серийные номера машин и ключи LAN.

Документация для разработчиков доступна в [DEVELOPMENT.md](/#/docs/adapterref/iobroker.coffeelink/DEVELOPMENT.md).

## Changelog

Older releases are documented in CHANGELOG_OLD.md.

<!--
Unindent this heading when adding changes for the next release:
    ### **WORK IN PROGRESS**
-->

### 0.2.8

- Keep obsolete objects with custom settings and retain parent channels while child objects remain.
- Translate all configuration labels in the ten non-English languages.
- Move contributor instructions to DEVELOPMENT.md.
- Update the locked cross-spawn dependency to 7.1.2.

### 0.2.7

- Correct the machines container to a folder so devices precede channels.
- Create command buttons as write-only and migrate existing buttons without changing their IDs or personal settings.

### 0.2.6

- Use Intel macOS runners for all supported Node.js versions during arm64 runner capacity constraints.
- Keep update metadata limited to npm releases and use the token-free Trusted Publishing path.

### 0.2.5 (GitHub CI candidate; not published to npm)

- Remove GitHub-only preview versions from the ioBroker update metadata.
- Keep their development history in this README and CHANGELOG_OLD.md.

### 0.2.4

- Add shared ioBroker lint checks, updated test tools and dependency updates.
- Enable tag-triggered npm Trusted Publishing and GitHub releases after successful tests.
- Support a manually published first version without attempting to publish it twice.
- Add consistent release tooling and retain older release notes separately.
- Categorize the adapter under household devices.

### 0.2.3

- Retry undelivered LAN writes for auto-off delay and water hardness.
- Read the setting back if its acknowledgement is missing or the LAN session changes.

### 0.2.2

- Move unanswered or incomplete automatic LAN statistics reads to the debug log.
- Include ioBroker integration test diagnostics in Windows CI logs.

### 0.2.1

- Restore the PrimaDonna Soul LAN connection after a network or power outage.
- Check for a response before replacing an idle LAN session.
- Report unsupported LAN models and document what to include in a LAN bug report.

### 0.2.0

- Discover named machine profiles and give each profile its own drink buttons.
- Read the saved recipe over LAN for every drink, including Coffee and Espresso.
- Retry the notification for an uncollected LAN request and recover from a
  session change during recipe preparation.
- Report pending drink requests and ignore repeat presses while a request is active.
- Remove the old Drinks folder and the default drink-profile setting.

## License

MIT

Copyright (c) 2026 chrvidal <christian_vidal@icloud.com>

[License text](https://github.com/chrvidal/ioBroker.coffeelink/blob/main/LICENSE)
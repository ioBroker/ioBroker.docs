---
chapters: {"pages":{"en/adapterref/iobroker.tractive-gps/README.md":{"title":{"en":"ioBroker.tractive-gps"},"content":"en/adapterref/iobroker.tractive-gps/README.md"},"en/adapterref/iobroker.tractive-gps/README_DE.md":{"title":{"en":"ioBroker.tractive-gps"},"content":"en/adapterref/iobroker.tractive-gps/README_DE.md"},"en/adapterref/iobroker.tractive-gps/docs/DEVELOPMENT.md":{"title":{"en":"Developer documentation for ioBroker.tractive-gps"},"content":"en/adapterref/iobroker.tractive-gps/docs/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tractive-gps/README.md
title: ioBroker.tractive-gps
hash: CF75uarTuYuZAtmwcFoYxczKNsMe6TToZ3+iVPi3Dtg=
---
![Логотип](../../../en/adapterref/iobroker.tractive-gps/admin/tractive-gps.png)

![Лицензия GitHub](https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.tractive-gps)
![Загрузки](https://img.shields.io/npm/dm/iobroker.tractive-gps.svg)
![Размер репозитория GitHub](https://img.shields.io/github/repo-size/iobroker-community-adapters/ioBroker.tractive-gps)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/tractive-gps/svg-badge.svg)
![Активность коммитов на GitHub](https://img.shields.io/github/commit-activity/m/iobroker-community-adapters/ioBroker.tractive-gps)
![Коммиты GitHub с момента последнего релиза (по дате)](https://img.shields.io/github/commits-since/iobroker-community-adapters/ioBroker.tractive-gps/latest)
![GitHub last commit](https://img.shields.io/github/last-commit/iobroker-community-adapters/ioBroker.tractive-gps)
![GitHub issues](https://img.shields.io/github/issues/iobroker-community-adapters/ioBroker.tractive-gps)
![NPM-версия](https://img.shields.io/npm/v/iobroker.tractive-gps.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/tractive-gps-stable.svg)
![Количество установок](https://iobroker.live/badges/tractive-gps-installed.svg)

# ioBroker.tractive-gps

**Версия:**

## Отказ от ответственности

Все названия продуктов и компаний, логотипы и товарные знаки, упомянутые в этом проекте, принадлежат их соответствующим владельцам. Компания Tractive и связанные с ней названия, логотипы и товарные знаки являются собственностью Tractive GmbH или их соответствующих владельцев. Их использование осуществляется исключительно в целях идентификации и не подразумевает какой-либо связи, спонсорства или одобрения со стороны Tractive GmbH или ее дочерних компаний. Это частный, некоммерческий проект, разработанный в развлекательных целях.

## Sentry

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Для получения более подробной информации и инструкций по отключению сообщений об ошибках, пожалуйста, обратитесь к [документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Использование системы отчетности Sentry начинается с версии js-controller 3.0.

## Описание

Адаптер подключает ioBroker к учетной записи Tractive и предоставляет актуальную информацию о домашних животных и GPS-трекерах в виде состояний ioBroker. Это позволяет использовать данные о местоположении, уровне заряда батареи, состоянии подключения, информацию о домашних животных и поддерживаемых функциях трекеров в автоматизациях и визуализациях.

Адаптер использует неофициальный интерфейс сервиса Tractive. Для его работы необходимы действующая учетная запись Tractive и активная подписка на трекеры. Этот адаптер, созданный сообществом, не связан с Tractive и не поддерживается ею.

> [Немецкая документация](/#/docs/adapterref/iobroker.tractive-gps/README_DE.md)

## Требования

- Node.js 22.13 или более поздняя версия
- js-controller 7.2.2 или новее
- Администратор 7.8.23 или более поздняя версия
- VIS 1 или VIS 2 версии 2.20.x или новее, при использовании встроенного виджета.
- Учетная запись Tractive, имеющая как минимум один связанный трекер.

## Функции

- Получает фактические имена и данные о домашних животных, связанных с учетной записью.
- Предоставляет текущие GPS-координаты, высоту, скорость, точность определения местоположения, расстояние от заданного местоположения ioBroker и время последнего обновления.
- При необходимости преобразует координаты в читаемый адрес.
- Предоставляет информацию об уровне заряда батареи, состоянии зарядки и используемом источнике данных о положении батареи. `KNOWN_WIFI` /`GPS`), статус «дома/вне дома», состояние сети и режим энергосбережения.
- Предоставляет информацию о модели, прошивке, версии оборудования, возможностях, поле, дате рождения, росте, весе и другие доступные данные.
- Поддерживает отслеживание в реальном времени, управление светодиодами и звуковой сигналом, когда трекер сообщает о наличии соответствующей возможности.
- Предоставляет выбранные полезные данные в структурированном дереве локального состояния и хранит все полученные данные об учетной записи, подписке, совместном использовании, питомце, трекере, местоположении и оборудовании в одном JSON-снимке, за исключением паролей для входа и токенов доступа.
- Включает в себя интерактивные карточки для VIS 1 и VIS 2 с изображением питомца, интерактивной картой, отображением диапазона, статусом трекера и элементами управления.
- Поддерживается использование изображения, предоставленного Tractive, или пользовательского изображения, загруженного в ioBroker.
- Обнаруживает отсутствующие или устаревшие данные трекера без автоматического удаления существующих объектов.

## Конфигурация

Откройте экземпляр адаптера и настройте следующие параметры:

| Параметр                          | Описание                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Электронная почта                 | Адрес электронной почты, указанный в учетной записи Tractive.                                             |
| Пароль                            | Пароль от учетной записи Tractive. Он хранится в стандартном зашифрованном формате конфигурации ioBroker. |
| Интервал опроса                   | Интервал между регулярными обновлениями положения в секундах, от 120 до 3600 (от 2 до 60 минут).          |
| Преобразование координат в адрес. | Запрашивает читаемый адрес для текущих координат. Отключите эту опцию, если адрес не требуется.           |

Используйте **функцию «Проверить соединение»** , чтобы подтвердить введенные учетные данные. Сохраните все настройки с помощью обычной кнопки **«Сохранить»** в нижней части страницы конфигурации ioBroker.

Сохранённый пароль отображается в поле пароля в замаскированном виде и изменяется только при вводе нового пароля.

### график обновления данных

- Позиции обновляются в соответствии с заданным интервалом обновления.
- Информация о батарее и аппаратном обеспечении обновляется каждые 15 минут.
- Профили питомцев, изображения и другие статические данные обновляются во время ежедневной полной синхронизации.
- Полная синхронизация также выполняется после запуска адаптера.

Tractive может временно ограничивать запросы с HTTP-кодом 429. Адаптер распределяет запросы, приостанавливает все запросы при обнаружении такого ограничения и автоматически повторяет попытку. Успешное обновление отображается в `info.lastSuccessfulSync` и `info.dataFresh`.

## Объекты и состояния

Наиболее важные объекты сгруппированы следующим образом:

```text
tractive-gps.0
├── info
│   ├── connection
│   ├── dataFresh
│   ├── lastSync
│   ├── lastSuccessfulSync
│   ├── currentApi
│   ├── refresh
│   └── status
├── account.*
├── subscriptions.<subscription-id>.*
├── pets.<pet-id>
│   ├── info.*
│   ├── activity.*
│   └── media.*
├── trackers.<tracker-id>
│   ├── info.*
│   ├── status.*
│   ├── location.*
│   ├── hardware.*
│   └── commands.*
```

### Информация об адаптере

- `info.connection`: Указывает, была ли последняя синхронизация успешной.
- `info.dataFresh`: Указывает, доступны ли в данный момент пригодные для использования данные.
- `info.lastSync` Время последней попытки синхронизации.
- `info.lastSuccessfulSync` Время последней успешной синхронизации.
- `info.refresh` Кнопка для ручного запуска полной синхронизации.
- `info.status` Текущее состояние адаптера.
- `info.currentApi` Полный JSON-снимок доступных в данный момент данных о тяговом движении.

### Домашние животные

Ниже перечислены штаты. `pets.<pet-id>.*` Содержит полезную информацию о профиле питомца, назначение трекера, цели активности и фотографию профиля. Пустые поля и внутренние поля API опущены.

### Следопыты

Ниже перечислены штаты. `trackers.<tracker-id>.*` Содержит идентификационные данные трекера, информацию о рабочем и онлайн-статусе, местоположение, источник данных о местоположении, расстояние от местоположения системы ioBroker, адрес, информацию о батарее и поддерживаемые команды. `location.sensorUsed` Содержит источник данных о положении тяги. `status.home` получено из `KNOWN_WIFI` или `GPS` Дубликата нет. `connectionType` Состояние. Широта и долгота ioBroker задаются в системных настройках.

### Полные данные API

В качестве отдельных состояний создаются только значения, полезные для скриптов, автоматизации и визуализации. Пустые значения, метаданные API, внутренние поля версий и дублирующиеся представления опускаются. Полный, неизмененный объединенный ответ остается доступным в виде одного значения JSON. `info.currentApi` Пароли для входа и токены доступа никогда к нему не добавляются.

## Команды трекера

Следующие состояния, допускающие запись, создаются только при поддержке выбранного трекера:

- `trackers.<tracker-id>.commands.liveTracking`
- `trackers.<tracker-id>.commands.led`
- `trackers.<tracker-id>.commands.buzzer`

Установите желаемое состояние на `true` или `false` Состояние подтверждается после того, как компания Tractive принимает команду.

## Виджеты VIS

В комплект адаптера входит классический `PetTrackerCard` для VIS 1 и нативного `PetTrackerCard` для VIS 2 (версия 2.15.2 или новее). Классический виджет VIS 1 остается доступным наряду с обновленным виджетом VIS 2.

### Создайте карту

1. Откройте редактор VIS и добавьте `PetTrackerCard` из набора виджетов Tractive GPS.
2. Присвойте питомцу статус из `pets.<pet-id>` и соответствующие данные трекера получены из `trackers.<tracker-id>` Питомец `info.trackerId` определяет соответствующий трекер.
3. Выберите изображение, параметры карты и состояния команд, как описано ниже.
4. Сохраните представление и откройте режим выполнения, чтобы использовать параметры командной строки.

Добавьте отдельную карточку для каждого питомца или трекера. Адаптивная карточка группирует информацию по разделам: местоположение, трекер и питомец. Карточка VIS 2 соответствует выбранной светлой или темной теме и ее акцентному цвету.

На карте можно отобразить:

- имя питомца, вид, пол, возраст и вес.
- Название трекера и состояние онлайн-доступа.
- изображение питомца из местного `media.localProfilePictureUrl` состояние,
- Интерактивная карта Leaflet/OpenStreetMap.
- радиус позиции, указанный в отчете или заданный вручную.
- уровень заряда батареи, источник данных о местоположении, статус «дома/вне дома» и расстояние до ioBroker.
- Последнее обновление, адрес, режим энергосбережения, состояние зарядки, скорость, высота и точность определения местоположения.
- переключатели для звукового сигнала, светодиода и отслеживания в реальном времени на поддерживаемых трекерах.

Для отображения изображения, относящегося к тяговому механизму, выберите... `pets.<pet-id>.media.localProfilePictureUrl` в качестве состояния изображения. Оно содержит URL-адрес копии, хранящейся в локальном файловом хранилище ioBroker. Если изображение не возвращается или его невозможно загрузить, выберите или загрузите собственное изображение в разделе **«Внешний вид** » виджета.

Карта может автоматически подстраиваться под полный круг точности или дальности. В виджете можно настроить минимальный и максимальный масштаб, интерактивность, источник дальности и радиус вручную. При отображении карты загружаются фрагменты карты из OpenStreetMap.

Расстояние — это расстояние по прямой до заданного местоположения ioBroker, а не расстояние, пройденное в течение дня. Показатель "дома/вне дома" определяется на основе данных о местоположении: `KNOWN_WIFI` означает известное местоположение сети Wi-Fi; `GPS` Отображается как "отсутствует". Это не отдельно подтвержденная домашняя геозона.

Для использования командных переключателей назначьте соответствующие параметры. `trackers.<tracker-id>.commands.*` Состояния отображаются в разделе « **Команды»** виджета. Команды отключены во время редактирования представления VIS и активируются в режиме выполнения.

## Конфиденциальность и безопасность

- Пароль хранится с использованием механизма зашифрованной конфигурации ioBroker.
- Токены доступа хранятся в памяти и автоматически обновляются.
- Выбранная информация об учетной записи и подписке хранится в логическом дереве объектов. Полные полученные данные API хранятся локально. `info.currentApi`. Обеспечьте надлежащую защиту доступа к дереву объектов ioBroker.
- Пароли и токены доступа никогда не добавляются в дерево состояний API и остаются защищенными зашифрованной конфигурацией или в памяти.
- Точные координаты хранятся локально в состояниях ioBroker, поскольку они необходимы для работы адаптера.
- Обратное геокодирование является необязательным и при включении отправляет координаты в адресную службу Tractive.
- Система обработки ошибок Sentry работает в соответствии с глобальной конфигурацией ioBroker Sentry.
- Тела ответов API и полный локальный снимок не записываются в журнал адаптера и не отправляются явно в Sentry.

## Поиск неисправностей

- **Проверка соединения не удалась:** проверьте адрес электронной почты, пароль, интернет-соединение и исходящий HTTPS-доступ.
- **Домашние животные и трекеры не отображаются:** убедитесь, что трекеры назначены настроенной учетной записи Tractive, затем перезапустите экземпляр адаптера.
- **Данные не обновлены:** Проверьте `info.status`, `info.dataFresh`, и `info.lastSuccessfulSync`.
- **Сообщается об ошибке HTTP 429:** Оставьте экземпляр запущенным. Адаптер приостанавливает запросы и автоматически повторяет их после истечения лимита Tractive.
- **Адрес не отображается:** включите обратное геокодирование в конфигурации адаптера.
- **Отсутствует команда:** Трекер не сообщил о требуемой возможности.
- **Изображение питомца отсутствует:** Назначить `localProfilePictureUrl` к виджету или выберите собственное изображение.
- **Виджет VIS 2 отсутствует или отображается пустым после обновления:** Убедитесь, что версия VIS 2 — 2.15.2 или новее. Перезапустите VIS 2 и перезагрузите браузер без кэша. Существующие настройки виджета не нужно создавать заново для этого обновления виджета.

## Документация для разработчиков

Информация для участников проекта доступна в [документации для разработчиков](/#/docs/adapterref/iobroker.tractive-gps/docs/DEVELOPMENT.md) .

## Кредиты

Первоначально создан [xXBJXx](https://github.com/xXBJXx) и поддерживается организацией ioBroker community adapters.

## Changelog
### 4.1.0 (2026-12-20)
- (GermanBluefox) Trackers without active subscription (NO_SUBSCRIPTION) no longer cause a warning on every poll (#418)
- (GermanBluefox) Trackers in power saving mode no longer cause the warning "invalid tracker hardware response" every 15 minutes; the last known battery and hardware values are kept (#453)
- (GermanBluefox) The settings page uses the standard ioBroker configuration (JsonConfig) instead of an own React page
- (GermanBluefox) The adapter is installed from npm only; an installation from GitHub is no longer possible, because the repository no longer contains the built files

### 4.0.1 (2026-11-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (mcm1957) The native VIS 2 widget requires VIS 2 >=2.20.x due to React 19/MUI 9 usage

### 4.0.0 (2026-10-12)

- (xXBJXx) BREAKING: the native VIS 2 widget now requires VIS 2 >=2.15.2 for React 19/MUI 9 support; backend-only and classic VIS 1 installations remain supported.
- (xXBJXx) Kept the pet marker and accuracy circle visible when changing map zoom limits or interaction settings.
- (xXBJXx) Updated the locked Moment dependency to 2.31.0 to fix the locale path-traversal vulnerability and added regression tests (GHSA-4p3w-j4w9-5jqw).
- (xXBJXx) Updated the test dependencies and removed duplicate test packages while retaining the intentional development-server fork (#387; supersedes #379).
- (xXBJXx) Aligned Admin and widget dependencies, superseding overlapping updates (#324, #346, #347, #349, #350, #351, #352, #361, #363, #365, #367, #369, #372, #373, #374, #376, #380, #382, #385, #386).
- (xXBJXx) Kept VIS 2 optional for backend-only and VIS 1 installations and corrected the Ukrainian seconds translation (#355).
- (xXBJXx) Rebuilt the VIS 2 widget for React 19 and MUI 9 compatibility, updated the module-federation runtime, and replaced the React-Leaflet wrapper with direct Leaflet integration ([ioBroker/ioBroker.vis-2#689](https://github.com/ioBroker/ioBroker.vis-2/issues/689)).
- (xXBJXx) Fixed VIS 2 theme compatibility and updated the widget setup instructions; the classic VIS 1 widget remains available.

### 3.1.0 (2026-08-25)

- (xXBJXx) Addressed repository-checker findings for dependencies, metadata, documentation, and adapter-managed timers (#319).
- (xXBJXx) Added and correctly registered a classic VIS 1 pet tracker card alongside the native VIS 2 widget, including the pet image, Leaflet map, location and tracker details, automatic theme colors, and tracker command controls.

### 3.0.0 (2026-08-24)

- (xXBJXx) BREAKING: rewritten for Node.js 22, js-controller 7.2.2, and Admin 8.
- (xXBJXx) Configured Sentry through ioBroker's adapter integration (#4).
- (xXBJXx) Replaced stored authorization data with in-memory authentication, automatic token renewal, request validation, retry handling, and account-wide rate limiting (#16, #115, #213, #231).
- (xXBJXx) Added the `pets.*`, `trackers.*`, and health object structures.
- (xXBJXx) Fixed pet names and added all available pet profile states with corrected height and weight units.
- (xXBJXx) Fixed missing state definitions for API fields that were not known in advance (#81, #113, #305; supersedes #114 and #175).
- (xXBJXx) Replaced the duplicate API hierarchy with a curated account, subscription, pet, tracker, position, and hardware state tree while retaining the complete JSON snapshot.
- (xXBJXx) Restored `sensor_used` and distance-from-ioBroker information based on PR #3, added home/away information, and removed the duplicate `connectionType` state.
- (xXBJXx) Fixed Tractive CDN profile-picture URLs and added home/away status and distance to the VIS 2 card.
- (xXBJXx) Cached Tractive profile pictures in ioBroker so VIS 2 can display CDN files delivered as binary downloads.
- (xXBJXx) Fixed profile-picture storage by using a dedicated ioBroker `meta` file container.
- (xXBJXx) Added the local profile-picture URL, textual charging state, speed, and altitude to the curated states and VIS 2 card.
- (xXBJXx) Fixed recognition of relative ioBroker file URLs in `localProfilePictureUrl`.
- (xXBJXx) Added live tracking, LED, and buzzer commands for supported trackers.
- (xXBJXx) Added buzzer, LED, and live-tracking controls to the VIS 2 card.
- (xXBJXx) Reorganized the VIS 2 card into compact command, location, tracker, and pet sections.
- (xXBJXx) Updated the release tooling and added fixed-version Lerna support for the private npm workspaces.
- (xXBJXx) Rebuilt the adapter configuration for Admin 8 and removed the invalid jsonConfig configuration (#176).
- (xXBJXx) Added the VIS 2 `PetTrackerCard` widget with pet image, Leaflet/OpenStreetMap map, range display, and tracker information.
- (xXBJXx) Added support for Tractive profile images and custom ioBroker images.
- (xXBJXx) Added automatic light and dark theme colors to the VIS 2 widget.
- (xXBJXx) Added configurable map interaction, automatic range fitting, and minimum and maximum zoom.
- (xXBJXx) Switched password storage to ioBroker's server-side AES encryption and automatic migration of older passwords.
- (xXBJXx) Reduced recurring API traffic and added separate update intervals for positions, battery information, and static profile data.
- (xXBJXx) Added adaptive HTTP 429 handling, global request pauses, conservative retries, and cached address lookup.
- (xXBJXx) Migrated linting to ESLint 9 and `@iobroker/eslint-config` (#45).
- (xXBJXx) Added Node.js 24 to the CI test matrix (#116).
- (xXBJXx) Migrated automated npm releases to Trusted Publishing with GitHub OIDC (#169).
- (xXBJXx) Updated repository metadata and schema configuration, superseding maintenance PRs #214, #215, #216, and #291.
- (xXBJXx) Updated dependencies and workspace tooling, superseding PRs #91, #140, #147, #203, #211, #220, #256, #281, #298, #301, and #303.
- (xXBJXx) Updated tests, documentation, and privacy safeguards.

Earlier changes are documented in CHANGELOG_OLD.md.

## License

Copyright (c) 2023-2026 ioBroker Community Developers <iobroker-community-adapters@gmx.de>  
Copyright (c) 2023 xXBJXx <issi.dev.iobroker@gmail.com>

MIT License. See [LICENSE](https://github.com/iobroker-community-adapters/ioBroker.tractive-gps/blob/main/LICENSE).
---
chapters: {"pages":{"en/adapterref/iobroker.smartvis/README.md":{"title":{"en":"ioBroker.smartvis"},"content":"en/adapterref/iobroker.smartvis/README.md"},"en/adapterref/iobroker.smartvis/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.smartvis/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smartvis/README.md
title: ioBroker.smartvis
hash: eGPGU8KkuuXLSgYZXSc0UIYaiSVXCxkpDELbwgFpCyo=
---
![Логотип](../../../en/adapterref/iobroker.smartvis/admin/smartvis.svg)

![Тестирование и выпуск](https://github.com/Exc3pt10n/ioBroker.SmartVis/actions/workflows/test-and-release.yml/badge.svg?branch=main)

# ioBroker.smartvis

Самонастраивающаяся визуализация для ioBroker с приоритетом **мобильных устройств**.
SmartVis автоматически определяет устройства и комнаты и показывает их в виде устанавливаемого веб-приложения (PWA) - как на телефоне, так и в браузере - без ручного создания виджетов.

> **Статус:** версия 0.x - используется в повседневной работе и полностью пригодна к применению. До версии 1.0 настройки и формат хранения могут меняться; такие изменения отмечаются как **Breaking** в [журнале изменений](#changelog) и по возможности мигрируются автоматически.
> Определение устройств настроено на установке с Homematic (IP), Philips Hue (`hue`, `hue-v2` и `philips-hue`), QCells Q.HOME, KEBA, кондиционерами Toshiba и Echo. Для Shelly, Sonoff (Tasmota), Tuya, FRITZ!DECT, Zigbee, zigbee2mqtt и deCONZ действуют собственные правила, разработанные и протестированные на структурах объектов из исходного кода этих адаптеров (обратной связи от реальных установок пока нет). В других системах устройства могут отсутствовать или появляться лишние - их можно скрыть в режиме редактирования. **Меню Еще → Определение** показывает, какие каналы не получили плитку, и сохраняет анонимный отчет (только адаптер, ключи и роли точек данных). Если приложить его к issue, это поможет улучшить определение.
>
> Интерфейс доступен на **английском и немецком языках** и следует системному языку ioBroker (можно изменить в настройках экземпляра). Подробное описание на немецком языке находится в [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/docs/de/README.md).

> **Примечание для разработчиков:** SmartVis создан с помощью **Claude** (ИИ от Anthropic, через Claude Code). Большая часть кода написана Claude; требования, тестирование на реальной установке и проверку каждого изменения выполняет сопровождающий проекта. Каждое изменение проходит автоматические тесты (модульные, интеграционные и тесты установки на Node 22/24) до создания релиза.

## Функции

- **Автоматическое определение устройств** через [`@iobroker/type-detector`](https://github.com/ioBroker/ioBroker.type-detector), а также специфичные для адаптеров правила против лишних плиток (сервисные каналы, кнопки, вспомогательные точки данных …)
- **Комнаты** из нескольких источников; комнаты с одинаковым названием объединяются: `enum.rooms` (например, синхронизированные с Homematic CCU), комнаты Hue (`hue` / `hue-v2` / `philips-hue`) и названия устройств ("Wohnzimmer Deckenlicht" → комната _Wohnzimmer_, устройство _Deckenlicht_); повторное обнаружение после изменений объектов
- **Главная страница**: ключевые показатели (PV, батарея, потребление, включенный свет, открытые окна, режим охраны …, сначала предупреждения), погода с прогнозом и официальными предупреждениями DWD, избранное, карточки состояния по темам (включенный свет по комнатам с кнопкой "выключить", климат, открытые окна и двери, воспроизведение медиа, неисправности, слабые батареи); на компьютере - панель с колонками
- **Комнаты** с текущим состоянием (температура, свет, открытые окна …) и устройства, сгруппированные по типу; зоны Hue
- **Детальный просмотр** каждого устройства: свет (вкл/выкл, яркость, цветовая температура, цвет с переключением "белый | цвет", образцы цвета, оттенок и насыщенность), жалюзи (положение, вверх/стоп/вниз, автоматизация shuttercontrol), термостат, кондиционер, медиа, датчики с их текущим значением, все остальные значения; сцены Hue и умные сцены; отмена восстанавливает активную сцену Hue
- **История** из `sql`, `history` или `influxdb` для всех записанных значений (6 ч / 24 ч / 7 дней, мин/сред/макс, таблица)
- **Энергия**: энергетический поток (PV, дом, батарея, сеть, автомобиль), суточные значения и счетчики энергии через профили адаптеров - [qhome-ess-hyb-g2](https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2) (QCells Q.HOME+ ESS HYB-G2), `victron-cerbo` (устройства Victron GX в системах постоянного тока, например на лодках и в фургонах), `kecontact` (wallbox KEBA с зарядкой от излишков PV), прогноз PV от `pvforecast`
- **Климат**: кондиционеры `toshiba-ac`; вентиляторы из функции "вентиляция"
- **Затенение** через [shuttercontrol](https://github.com/simatec/ioBroker.shuttercontrol): все жалюзи, зоны, автоматизация, защита от солнца, режим отпуска
- **Погода**: локальная метеостанция (HmIP-SWO-\*, HM-WDS100, датчики освещенности HmIP-SLO) или `openweathermap`, `weatherunderground`, `daswetter`; официальные предупреждения от `dwd`
- **Безопасность**: режим охраны всех станций, тревога, датчики дыма, воды и CO, окна и двери, датчики движения; камеры eufy через [`eufy-next`](https://github.com/Exc3pt10n/ioBroker.eufy-next) (рекомендуется) или `eusec` с изображением события, распознаванием (человек, движение, животное, звук, плач, транспорт, звонок), **прямой трансляцией со звуком** (go2rtc), светом, поворотом и наклоном, уровнем сигнала батарейных камер и настройками камер; камеры Frigate (`frigate`) с текущим и живым изображением (веб-расширение frigate ≥ 3.4.0) или изображением последнего события, а также распознаванием; система тревоги адаптера `alarm`
- **Еще**: состояние ioBroker (хосты с ЦП, памятью, диском; экземпляры адаптеров - сначала с проблемами), обзор батарей с типом батареи по модели устройства (например, "2× AAA", "CR2450"; таблица из библиотеки [Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes), MIT), диагностика определения с анонимным отчетом
- **Дополнительные адаптеры устройств** с исправленными ролями и понятными названиями: `shelly`, `sonoff` (Tasmota), `tuya`, `fritzdect`, `zigbee`, `zigbee2mqtt`, `deconz`, `alexa2`, `hue`, `hue-v2`, `philips-hue` (свет, комнаты, зоны, сцены, умные сцены и датчики движения)
- **Режим редактирования** (✎): переименование, перемещение в другую или новую комнату, скрытие, добавление в избранное, упорядочивание плиток, комнат и разделов перетаскиванием; настройки **для каждого устройства** (телефон и планшет могут выглядеть по-разному), сохраняются в файловом хранилище ioBroker (`smartvis.0/overrides.json`, входит в резервные копии); может быть отключён в настройках экземпляра
- **Плитки любого размера** (до 4 × 4): широкие плитки напрямую управляют диммерами, жалюзи, термостатами и медиаплеерами; **веб-компоненты** других адаптеров (`common.webComponents`, как в vis-2 и devices) можно добавлять как плитки в комнатах и на главной странице (необязательно, по умолчанию выключено)
- Работает в **веб-адаптере** ioBroker (`/smartvis/`): вход в систему и HTTPS обеспечивает веб-экземпляр; приложение получает только обнаруженные состояния и может записывать только в разрешённые состояния
- Адаптивный интерфейс: нижняя навигация на телефонах, боковая панель начиная с размера планшета, светлая и тёмная тема переключаются автоматически

## Установка

Установите SmartVis, как любой другой адаптер, из интерфейса ioBroker Admin (_Адаптеры_) и создайте экземпляр. Собственного веб-сервера у SmartVis нет: он работает в **веб-адаптере**, поэтому нужен веб-экземпляр (со встроенным сокетом, по умолчанию, или экземпляр `ws`/`socketio`, но не "none"). Откройте `http://<iobroker>:<web port>/smartvis/` (порт веб-адаптера по умолчанию - `8082`, например `http://192.168.1.10:8082/smartvis/`); плитка на стартовой странице web и ссылка в списке экземпляров также ведут туда. На телефоне используйте "Добавить на главный экран", чтобы установить приложение.

Если экземпляров SmartVis несколько, выберите нужный с помощью `?instance=`: `/smartvis/?instance=1` откроет `smartvis.1` (без параметра: `smartvis.0`).

Требования: js-controller ≥ 6.0.11, Admin ≥ 7.6.20, web ≥ 7.0.3, Node.js ≥ 22.

**Вход в систему и права** определяются веб-экземпляром: включите аутентификацию (и HTTPS) там, если к SmartVis нужен доступ извне домашней сети. Пользователю нужно право отправлять сообщения экземплярам (`sendto`). При web ≥ 9.1.13 и js-controller ≥ 7.2.5 переключения выполняются с правами вошедшего пользователя; в более старых версиях SmartVis записывает с собственными правами и сообщает об этом в журнале при запуске. Каждое устройство изменяет только свои настройки; сброс настроек всех устройств или удаление другого устройства требует прав администратора. Без входа в web любой в сети может пользоваться SmartVis - используйте его только в домашней сети или через VPN. Режим редактирования можно отключить в настройках экземпляра.

### Плитки из других адаптеров (веб-компоненты)

Адаптеры могут поставлять свои плитки как веб-компоненты (они перечислены в `common.webComponents` их `io-package.json`, например `echarts`). После включения опции _Разрешить веб-компоненты других адаптеров_ в настройках экземпляра выберите _Изменить_ → _Добавить плитку_ в комнате или среди избранного на главной странице, выберите компонент (найдите его или выберите его адаптер), размер (до 4 × 4) и заполните его настройки. Компоненты на React требуют web ≥ 9.2.0.

Код такой плитки поступает из другого адаптера и выполняется в приложении. Он получает сокет web и вместе с ним права вошедшего в web пользователя - SmartVis не проверяет его запросы. Оставьте опцию выключенной, если она не нужна, и включите аутентификацию в web, если SmartVis могут открывать другие люди.

## Конфигурация

| Параметр                                       | По умолчанию         | Описание                                                                                                                                |
| ---------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Язык                                           | системный язык       | Язык интерфейса и автоматически формируемых имён устройств (немецкий или английский; также используется для многоязычных имён объектов) |
| Повторное обнаружение после изменения объектов | `10` с               | Задержка после изменений объектов; не позднее 5 минут после первого изменения, даже если объекты продолжают меняться                    |
| Игнорируемые адаптеры                          | `system,admin,…,iot` | Пропускаются при обнаружении                                                                                                            |
| Разрешить режим редактирования                 | на                   | Сохранять настройки из приложения                                                                                                       |
| Разрешить веб-компоненты других адаптеров      | выключенный          | Плитки с веб-компонентами других адаптеров в комнатах и на главной странице (см. выше)                                                  |

## Разработка

См. [DEVELOPMENT.md](/#/docs/adapterref/iobroker.smartvis/DEVELOPMENT.md).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.20.1 (2026-12-03)

- (Exc3pt10n) eufy-next ≥ 0.7.0: the camera light is switched with `light.spotlightEnabled` again (`light.isOn` became read-only, so the light switch had disappeared); older versions keep using `light.isOn`
- (Exc3pt10n) eufy-next ≥ 0.7.0: battery cameras show their signal strength (`link.rssi`, dBm with "strong/medium/weak") next to the battery level in the camera view, where the camera reports it
- (Exc3pt10n) Updated the dependencies `cross-spawn` and `node-forge` (npm audit)

### 0.20.0 (2026-11-28)

- (Exc3pt10n) **Breaking:** SmartVis now runs in the ioBroker web adapter at `http://<iobroker>:<web port>/smartvis/` instead of its own web server on port 8099; the settings "IP address" and "Port" are gone. Login and HTTPS come from the web instance, the app connects through the socket of web (requires web ≥ 7.0.3). Bookmarks and apps on the home screen must be created again with the new address
- (Exc3pt10n) **Breaking:** end devices register anew with the new address (the browser stores the device ID per address); take over previous customisations under *More → Customizations → Copy from*
- (Exc3pt10n) With web ≥ 9.1.13 and js-controller ≥ 7.2.5, switching is done with the rights of the logged-in web user; with older versions SmartVis writes with its own rights as before and says so in its log at start
- (Exc3pt10n) Customizations: every end device changes only its own (bound to its connection, not to the device ID in the request); resetting the customizations of all devices or removing another device needs an administrator
- (Exc3pt10n) If the first detection of the devices fails, the app shows an error instead of waiting forever; SmartVis tries again after a minute
- (Exc3pt10n) Cards from other adapters get the socket of web and with it the rights of the logged-in web user; their files come from web (`/adapter/<name>/`, `/lib/esm/`; components built with React need web ≥ 9.2.0)
- (Exc3pt10n) Camera pictures are loaded directly from the file storage via web; several SmartVis instances can be opened with `/smartvis/?instance=N`
- (Exc3pt10n) SmartVis appears as a tile on the start page of web
- (Exc3pt10n) Instance settings: the ignored adapters are entered as chips (one adapter per chip) instead of a comma-separated text; existing settings are kept
- (Exc3pt10n) Tile grid with sizes: tiles can span several columns and rows (up to 4 × 4). Dimmers, blinds, thermostats and media players can be made wide (2 × 1) in edit mode and are then operated directly on the tile (brightness, up/stop/down, setpoint, playback)
- (Exc3pt10n) Web components of other adapters (`common.webComponents`, contract of `@iobroker/web-components`, as in vis-2 and devices) can be added as tiles in edit mode: in a room (section "Tiles") or as favourites on the home page, with any size and the settings the component describes. React components need web ≥ 9.2.0
- (Exc3pt10n) `tile.html` shows a single web component for the WebView of native apps (only if the instance allows web components; it accepts messages only from an embedding page of the same origin); the placement of the tiles is a shared algorithm with test vectors (`src/shared/tileGrid.vectors.json`)
- (Exc3pt10n) Cards from other adapters of 0.19.0 are taken over as favourite tiles on the home page (size from their width and height, in their previous order at the end of the favourites); the components get the socket of web instead of the request gateway of SmartVis, with the rights of the logged-in web user. The instance setting *Allow web components of other adapters* stays and is off by default
- (Exc3pt10n) *Add tile*: the selection lists the web components by adapter with a search, as in devices
- (Exc3pt10n) Energy page for Victron GX devices (adapter `victron-cerbo`) in DC systems such as boats and vans: PV, shore power through a DC charger (labelled as such instead of "grid"), battery with state of charge and remaining time, and the consumption on the DC bus; without a recorded state of charge the battery history shows charging and discharging as two curves. Systems with a VE.Bus Multi are not shown yet
- (Exc3pt10n) Security page for [Frigate](https://frigate.video) cameras (adapter `frigate`): the current picture on the tile (every 10 s) and the live picture in the camera view through the web extension of frigate 3.4.0 (frigate must be installed on the host of the web instance, and that web instance must be selected in the settings of frigate), otherwise the picture of the last detected person; person/vehicle/pet detection, camera on/off and reachability. Frigate's raw motion is not shown as an event
- (Exc3pt10n) Alarm system of the adapter `alarm` as a security station: security mode At home (sharp inside), Away, Disarmed (also night rest and arming with delay as status) and burglary alarm
- (Exc3pt10n) Security: detections and alarms also count when the state is a number above 0 (e.g. the number of persons a camera sees, an alarm type), not only `true`
- (Exc3pt10n) Security: with a single security station, the mode line shows its name instead of "All cameras"
- (Exc3pt10n) ioBroker card on the page More: instances that run as a web extension and end their own process for it (`native.webInstance`, e.g. `mcp`) no longer show "not running" but the state of their web instance; `info.extension` decides where an adapter has it (e.g. `rest-api`), and adapters that keep running next to their web extension (e.g. `frigate`) keep their own state and connection
- (Exc3pt10n) Remaining battery time and sunshine duration in the language of the app (e.g. "3 h 5 min"); from one day on in whole hours, and at the limit of Victron (240 h) "lasts more than 10 days"
- (Exc3pt10n) Energy flow: a label wider than its circle (e.g. "discharging 43 W") gets a smaller font
- (Exc3pt10n) Detection (More): the headline counts all channels without a tile, the list shows the first 300

### 0.19.2 (2026-11-29)

- (GermanBluefox) Water, smoke and CO detectors show "Alarm"/"OK" and motion sensors "Motion"/"No motion" instead of "open"/"closed"; windows, doors and other sensors are unchanged
- (GermanBluefox) Rediscovery after object changes runs at the latest 5 minutes after the first change: on systems whose objects change every few seconds it never ran, so e.g. a newly enabled history only reached the app after a restart

### 0.19.1 (2026-11-29)

- (Exc3pt10n) Security fix: customizations sent by the app are only applied to own entries; IDs such as `__proto__`, `constructor` or `prototype` are rejected. Before, such an ID changed internal objects of the adapter (e.g. all devices were hidden until the adapter was restarted). Found while reviewing the tile PRs

### 0.19.0 (2026-11-28)

- (Exc3pt10n) Cards from other adapters: web components (`@iobroker/web-components`, e.g. echarts charts, openweathermap weather, dwd warnings, calendars) can be added to the home page in edit mode, with settings from the component's manifest, heading, height and width. Off by default (new instance setting *Allow web components of other adapters*); each card may only access the states chosen in its settings and its own adapter (#51)
- (Exc3pt10n) Edit mode: the label "hidden" of a hidden section is translated

### 0.18.3 (2026-11-27)

- (Exc3pt10n) eufy-next livestream stayed black since 0.18.1: SmartVis waits for `livestream.active` but did not subscribe to it (nor to `livestream.error`), so the app never learned that the stream was running and did not open the player

### 0.18.2 (2026-11-27)

- (Exc3pt10n) Camera view opened from "Just detected" on the home page stays open when the card disappears (event picture older than 10 minutes); before, the view closed with the card and stopped a running livestream

### 0.18.1 (2026-11-27)

- (Exc3pt10n) eufy-next livestream: the player page opens only when `livestream.active` reports a running stream (battery cameras need some seconds to wake up); if no stream arrives within 45 s, a clear hint with "Try again" is shown instead of the player's bare "Error" (an error text in `livestream.error` is shown if the adapter provides one)
- (Exc3pt10n) Air conditioner view: missing space between the first card (on/off, operating mode) and the temperature card

### 0.18.0 (2026-11-26)

- (Exc3pt10n) Support for the `philips-hue` adapter (Hue Bridge API v2): lights, rooms and zones from the bridge, "All lights" per room, scenes and smart scenes with the active scene, and motion sensors as one device with brightness and battery; dimmer switches, automations and the group "all" are hidden

### 0.17.1 (2026-11-25)

- (Exc3pt10n) Toshiba air conditioners: operating mode, its icons, the fireplace mode and the climate icons on the home page and room cards also work with toshiba-ac 0.2.0 and later, which reports the mode as a number (`1`–`5`, `FAN_ONLY`); older versions keep working
- (Exc3pt10n) Missing translation of the heading "Functions" in the climate view

### 0.17.0 (2026-11-24)

- (Exc3pt10n) User interface in English and German: texts in the app, generated device names, camera, wallbox and climate settings follow the ioBroker system language (setting "Language" in the instance, German or otherwise English); numbers and dates are formatted accordingly
- (Exc3pt10n) Log messages, object names (`info.*`) and the package description in English; the anonymous detection report is saved as `smartvis-diagnosis-<date>.json`
- (Exc3pt10n) Security: the WebSocket only accepts connections from pages served by SmartVis itself (`Origin` check), so other web pages cannot switch devices
- (Exc3pt10n) The delay for rediscovery is checked in the adapter as well (1–3600 s); a failed update of `info.clients` no longer causes an unhandled rejection
- (Exc3pt10n) Documentation: developer notes moved to `DEVELOPMENT.md`, outdated concept document removed

### 0.16.1 (2026-11-24)

- (Exc3pt10n) Release notes in the instance only list versions that are available on npm
- (Exc3pt10n) Version tags now start their own workflow run, as required by the ioBroker repository checker

### 0.16.0 (2026-11-24)

- (Exc3pt10n) Prepared for distribution via npm and the ioBroker repository: the adapter is now shipped pre-built (no build on the ioBroker host anymore). **Breaking** for testers who installed from GitHub source: installing from `…/tarball/main` or `…/tarball/release` is no longer possible; use the `.tgz` attached to each GitHub release until SmartVis is available in the repository
- (Exc3pt10n) Instance settings translated into all ioBroker languages
- (Exc3pt10n) Timers use the adapter's timer functions, so nothing keeps running after the instance stops
- (Exc3pt10n) README in English; German description moved to `docs/de/README.md`, older changelog entries to `CHANGELOG_OLD.md`

### 0.15.1 (2026-11-23)

- (Exc3pt10n) Lights counted correctly: a Hue room group with a smart scene (hue-v2, e.g. "Natural light") was split into "All lights" and an extra switch; "All lights" lost the link to its lamps and counted as one more lamp. Scene buttons and switches of a group are no longer detected as separate devices
- (Exc3pt10n) Room list: "All lights" no longer counts as an extra lamp when lamps of the group are in another room (e.g. after moving them in the app)
- (Exc3pt10n) eufy-next, checked against a real object tree: settings only when the camera reports their value (no write-only "set…" commands, no working mode as a bare number); missing German labels added; vehicle detection; all cameras uniformly "fixed battery"; battery health (`battery.health`) is no longer taken as battery level

### 0.15.0 (2026-11-15)

- (Exc3pt10n) eufy-next: livestream with sound in the camera view (from eufy-next 0.2.0, go2rtc page from `livestream.url`, start/stop via `livestream.start/stop`); the stream is stopped when the view is closed, after the adapter's maximum duration "continue watching" is offered. SmartVis only takes its own stills from the livestream for eusec – eufy-next stores them as event picture itself

### 0.14.0 (2026-11-15)

- (Exc3pt10n) Support for [`eufy-next`](https://github.com/Exc3pt10n/ioBroker.eufy-next) (eufy v6 cloud): cameras with event picture, detection (motion, person, pet, sound, crying, doorbell), reachability, battery, light, pan/tilt and settings; stations (HomeBase, indoor cameras with their own station) with security mode and alarm; battery overview with "fixed battery" for the cameras
- (Exc3pt10n) Camera view: "current picture" button for cameras that can take a fresh picture (eufy-next), with a hint for battery cameras

### 0.13.0 (2026-11-15)

- (Exc3pt10n) Battery type in the battery overview (e.g. "2× AAA", "CR2450"), determined from the device model using the device library of [Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes) (MIT)
- (Exc3pt10n) Fans: switch channels in the function "ventilation" (or with "Lüfter"/"Ventilator" in the name) appear as fans under "heating & climate" instead of switches
- (Exc3pt10n) Camera tiles show a still from the last livestream instead of the striped eufy event picture (eusec)
- (Exc3pt10n) Home page: status cards per topic instead of rows of tiles (lights on per room, climate, open windows & doors, playing media, faults, weak batteries) with quick actions such as "off" and "pause"; undo after switching lights off restores an active Hue scene
- (Exc3pt10n) Camera event log removed; stored event pictures under `smartvis.0/events` are deleted on start
- (Exc3pt10n) Smaller fixes: energy cards collapsible again on phones, sensors show their current value in the detail view, yes/no values shown as state, aligned reset buttons

Older changes: CHANGELOG_OLD.md (in German).

## License

MIT License – see [LICENSE](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/LICENSE).

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>
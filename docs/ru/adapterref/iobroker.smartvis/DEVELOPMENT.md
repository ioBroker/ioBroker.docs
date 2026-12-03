---
chapters: {"pages":{"en/adapterref/iobroker.smartvis/README.md":{"title":{"en":"ioBroker.smartvis"},"content":"en/adapterref/iobroker.smartvis/README.md"},"en/adapterref/iobroker.smartvis/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.smartvis/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smartvis/DEVELOPMENT.md
title: Разработка
hash: 9exVfHB3nGUy6AvUxUhQhW9pWFrqyfYDTj8cEf+ZaAM=
---
# Разработка

Заметки для участников. Документация для пользователей: [README.md](/#/adapters/smartvis) (на английском) и [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/docs/de/README.md) (на немецком).

## Установка и проверки

```bash
npm install
npm run build              # backend (build/) + frontend (www/)
npm test                   # unit and package tests
npm run test:integration   # adapter in a real js-controller test instance
npm run lint && npm run check
```

## Фронтенд без ioBroker

```bash
npm run build:www && npm run demo   # demo server with sample devices on :8099
npm run dev:www                     # Vite with hot reload against the demo server (:8099)
SMARTVIS_WEB=http://<iobroker>:8082 npm run dev:www   # Vite against a web instance with a running SmartVis
```

Демо-сервер (`scripts/devServer.ts`) существует только для разработки: он отдает `www/` и обменивается данными с приложением через собственный WebSocket по адресу `/ws`, используя тот же хаб, что и адаптер. Сам адаптер веб-сервера не имеет.

По умолчанию демо использует немецкие тексты; `SMARTVIS_LANG=en npm run demo` показывает англоязычный интерфейс.

Демо включает пример веб-компонента (`scripts/demo-components`). Компоненты реальных адаптеров можно опробовать с помощью `SMARTVIS_WC="echarts=<path>/iobroker.echarts/admin;openweathermap=<path>/iobroker.openweathermap/admin" npm run demo` (папка admin распакованного npm-пакета, рядом с ней `io-package.json`).

Камеры Frigate с реальными изображениями: `SMARTVIS_FRIGATE=http://<frigate>:5000 SMARTVIS_FRIGATE_CAMERAS=cockpit,inner npm run demo`. Демо-сервер перенаправляет пути веб-расширения frigate (`/frigate.0/<camera>/snapshot.jpg` и `stream.mjpeg`) к API Frigate, так же как это делает расширение в web.

## Архитектура

```
ioBroker objects / states / enums
        │
        ▼
SmartVis adapter (Node.js, TypeScript)
  discovery (type-detector + adapter profiles) → device model ← customizations per end device (overrides.json)
  hub: sessions of the apps, model per end device, batched updates, requests
        │  messages via js-controller: clientSubscribe / instance messages ("im") / sendTo
        ▼
web adapter: serves www/ (uploaded to the file storage as "smartvis") at /smartvis/, socket, login
        │  only detected states, batched updates; writes only to released states
        ▼
Frontend (React + Vite PWA, @iobroker/socket-client)
```

- Адаптер передает только модель устройства и текущие значения обнаруженных состояний; приложение никогда не получает доступа к произвольным состояниям.
- Приложение подключается через сокет web (`../_socket/info.js`, `../lib/js/socket.io.js`) и подписывается на сообщения экземпляра `smartvis.N` (`clientSubscribe`, тип `smartvis`). js-controller управляет этими подписками в адаптере (`uiClientSubscribe`/`uiClientUnsubscribe`): он сам отвечает на heartbeat известных подписок и завершает подписку, когда сокет отключается или heartbeat пропадает. Ответ на новую подписку содержит полные приветственные данные (модель и значения), а обновления отправляются с помощью `sendToUI`.
- Запросы приложения (`set`, `edit`, `client`, `history`, `diagnose`) - это команды `sendTo` экземпляру; для записи используется пользователь веб-подключения (`obj.user`, web ≥ 9.1.13 с js-controller ≥ 7.2.5), поэтому применяется ACL ioBroker.
- Вход, HTTPS и права на использование сокета соответствуют экземпляру web. Пользователю нужно разрешение `sendto`.
- Изображения с камер загружаются из файлового хранилища через web (`/smartvis.0/snapshots/…`, `/eufy-next.0/…`).
- Настройки, сделанные в режиме редактирования, сохраняются для каждого конечного устройства в файловом хранилище ioBroker (`smartvis.0/overrides.json`).

## Сетка плиток

Плитки имеют размер `w` столбцов × `h` строк (каждое от 1 до 4), сохраняется как `"2x1"` (`SvDevice.size`, `SvTile.size`). `src/shared/tileGrid.ts` - единое определение, которому следуют веб-приложение и нативные приложения (Kotlin, Swift):

- столбцы: 2 при ширине окна менее 600 px, иначе `floor((gridWidth + 12) / (170 + 12))`, но не менее 1; плитка шире сетки обрезается до числа столбцов
- строки: не менее 112 px, промежуток 12 px
- размещение "dense" (как CSS `grid-auto-flow: row dense`): каждая плитка в своем порядке занимает первое свободное место, сверху вниз, затем слева направо; более поздние маленькие плитки заполняют пустоты раньше более крупных
- `src/shared/tileGrid.vectors.json` содержит тестовые случаи (столбцы, размещения, ближайший размер к размеру в px). Каждая реализация должна их проходить; модульный тест `tileGrid` проверяет веб-реализацию

Плитки устройств получают больший размер только там, где плитка показывает больше (`src-www/src/tileSizes.ts`): диммеры, жалюзи, термостаты и медиаплееры предлагают 2 × 1 с прямым управлением.

## Веб-компоненты

Плитки с веб-компонентами других адаптеров следуют контракту [`@iobroker/web-components`](https://github.com/ioBroker/web-components), как это делают vis-2 и devices: адаптер перечисляет свои манифесты в `common.webComponents`, web отдает их по адресу `/adapter/<adapter>/`. Приложение читает манифесты один раз (`src-www/src/webComponents.ts`), импортирует модуль компонента, когда показывается его первая плитка, и передает элементу `socket` (сокет-подключение web), `settings`, `theme` (цвета SmartVis) и `editMode`. Выбор (`components/ComponentPicker.tsx`) группирует компоненты по адаптеру, с заголовком и значком из объекта экземпляра. Диалог настроек отображает подмножество JSON-Config контракта (`components/SettingsForm.tsx`). Плитка сохраняется в пользовательских настройках (`SvOverrides.tiles`, ID `tile:…`) с адаптером, тегом, размером, комнатой, признаком избранного и значениями своих настроек, и входит в модель (`SvModel.tiles`).

Плитки появляются, только если настройка экземпляра `webComponents` ("Allow web components of other adapters", по умолчанию выключена) их разрешает (`SvModel.webComponents`); сохраненные плитки остаются, когда настройка выключена. Карточки SmartVis 0.19.0 (`ui.widgets`, домашняя страница) становятся избранными плитками при чтении пользовательских настроек (`migrateWidgets` в `src/lib/overrides.ts`). В демо компоненты получают заменяющий сокет (`DemoSocket` в `src-www/src/connection.ts`), на который сервер разработки отвечает данными демо.

### Веб-компоненты в нативных приложениях

Нативные приложения отрисовывают всё нативно, кроме веб-компонентов, которые они показывают в WebView с `/smartvis/tile.html`:

- открыть `tile.html#` + URL-закодированный JSON плитки; adapter, tag и settings берутся из плитки в модели,
  `theme` - это `light`, `dark` или объект темы контракта (цвета нативного приложения):

  ```json
  { "adapter": "flow", "tag": "flow-diagram", "settings": {}, "theme": "dark", "editMode": false, "language": "de" }
  ```

- компонент загружается только тогда, когда экземпляр SmartVis разрешает веб-компоненты других адаптеров (экземпляр из `?instance=N`, по умолчанию `smartvis.0`), как и в веб-приложении

- изменить его позже без перезагрузки: задайте новый хеш (нативные приложения) или из встраивающей страницы того же источника `iframe.contentWindow.postMessage({ type: 'smartvis-tile', settings: { … } }, origin)`; сообщения из других
  окон или источников игнорируются

- страница передает `{ type: 'ready' }`, `{ type: 'error', message }` и `{ type: 'navigate', view }`
  (событие `iob-navigate` компонента) в iOS через WKScriptMessageHandler `smartvis`, в Android через
  объект `@JavascriptInterface` `SmartVisAndroid` (`postMessage(json)`), во iframe родительскому окну того же
  источника

- страница сама подключается к web (socket-client); при входе в web WebView нужен cookie сеанса

## Структура проекта

```
src/              adapter (TypeScript)
  main.ts           life cycle, subscriptions, writes
  lib/discovery     device and room detection (pure function, tested)
  lib/rooms         room name heuristics
  lib/profiles      adapter profiles for systems without standard roles (PV, wallbox, weather, climate, scenes …)
  lib/normalize     corrections for device adapters (Shelly, Tasmota, Tuya, FRITZ!DECT, Zigbee, deCONZ …)
  lib/overrides     customizations from edit mode; lib/clientOverrides: per end device
  lib/history       history from sql/history/influxdb
  lib/system        state of ioBroker (hosts, instances)
  lib/hub           sessions of the apps, model per end device, batched updates, requests (independent of the transport)
  lib/webClients    connection through the web adapter (subscriptions managed by js-controller, sendTo requests)
  shared/           protocol types, translations and helpers used by backend and frontend
  shared/tileGrid   tile sizes and placement, shared with the native apps (test vectors in tileGrid.vectors.json)
src-www/          frontend (React + Vite), built to www/
admin/            jsonConfig of the instance settings
scripts/demo.ts   demo server without ioBroker
scripts/devServer.ts  HTTP + WebSocket server for the demo (development only)
```

## Переводы

- Все тексты в коде пишутся на **английском** языке. Немецкие переводы находятся в `src/shared/i18n/de.ts`
  (английский текст → немецкий текст); плейсхолдеры вроде `{n}` заполняются через `t()`.
- Используйте `t('Text')` для фиксированных текстов и `tn(n, '{n} device', '{n} devices')` для количеств, как в адаптере, так и в приложении.
  Сообщения журнала остаются на английском и не переводятся.
- Язык определяется настройкой экземпляра (по умолчанию: системный язык ioBroker; немецкий, в остальных случаях английский) и
  передается в приложение вместе с моделью.
- Модульный тест `i18n` завершается с ошибкой, если текст, переданный в `t()`/`tn()`, не имеет немецкого перевода.

## Типы батарей

Таблица `src/lib/batteryModels.ts` генерируется из библиотеки устройств
[Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes) (MIT):

```bash
npx tsx scripts/battery-models.ts <library.json>
```
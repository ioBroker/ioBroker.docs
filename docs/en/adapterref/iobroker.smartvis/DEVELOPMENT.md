---
chapters: {"pages":{"en/adapterref/iobroker.smartvis/README.md":{"title":{"en":"ioBroker.smartvis"},"content":"en/adapterref/iobroker.smartvis/README.md"},"en/adapterref/iobroker.smartvis/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.smartvis/DEVELOPMENT.md"}}}
---
# Development

Notes for contributors. User documentation: [README.md](/#/adapters/smartvis) (English) and [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/docs/de/README.md) (German).

## Setup and checks

```bash
npm install
npm run build              # backend (build/) + frontend (www/)
npm test                   # unit and package tests
npm run test:integration   # adapter in a real js-controller test instance
npm run lint && npm run check
```

## Frontend without ioBroker

```bash
npm run build:www && npm run demo   # demo server with sample devices on :8099
npm run dev:www                     # Vite with hot reload against the demo server (:8099)
SMARTVIS_WEB=http://<iobroker>:8082 npm run dev:www   # Vite against a web instance with a running SmartVis
```

The demo server (`scripts/devServer.ts`) only exists for development: it serves `www/` and talks to the app over
its own WebSocket at `/ws`, with the same hub as the adapter. The adapter itself has no web server.

The demo uses German texts by default; `SMARTVIS_LANG=en npm run demo` shows the English user interface.

The demo brings an example web component (`scripts/demo-components`). Components of real adapters can be tried with
`SMARTVIS_WC="echarts=<path>/iobroker.echarts/admin;openweathermap=<path>/iobroker.openweathermap/admin" npm run demo`
(the admin folder of the unpacked npm package, `io-package.json` next to it).

Frigate cameras with real pictures: `SMARTVIS_FRIGATE=http://<frigate>:5000 SMARTVIS_FRIGATE_CAMERAS=cockpit,inner npm run demo`.
The demo server forwards the paths of frigate's web extension (`/frigate.0/<camera>/snapshot.jpg` and `stream.mjpeg`)
to Frigate's API, as the extension does in web.

## Architecture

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

- The adapter sends the device model and the current values of the detected states only; the app never gets
  access to arbitrary states.
- The app connects through the socket of web (`../_socket/info.js`, `../lib/js/socket.io.js`) and subscribes to
  instance messages of `smartvis.N` (`clientSubscribe`, type `smartvis`). js-controller manages these
  subscriptions in the adapter (`uiClientSubscribe`/`uiClientUnsubscribe`): it answers heartbeats of known
  subscriptions itself and ends a subscription when the socket disconnects or the heartbeat is missing. The answer to a
  new subscription carries the whole welcome (model and values), pushes go out with `sendToUI`.
- Requests of the app (`set`, `edit`, `client`, `history`, `diagnose`) are `sendTo` commands to the instance; the
  user of the web connection (`obj.user`, web ≥ 9.1.13 with js-controller ≥ 7.2.5) is used for writes, so the ACL
  of ioBroker applies.
- Login, HTTPS and the rights to use the socket are those of the web instance. The user needs the `sendto` permission.
- Camera pictures are loaded from the file storage through web (`/smartvis.0/snapshots/…`, `/eufy-next.0/…`).
- Customizations made in edit mode are stored per end device in the ioBroker file storage (`smartvis.0/overrides.json`).

## Tile grid

Tiles have a size of `w` columns × `h` rows (1–4 each), stored as `"2x1"` (`SvDevice.size`, `SvTile.size`).
`src/shared/tileGrid.ts` is the single definition the web app and the native apps (Kotlin, Swift) follow:

- columns: 2 below a window width of 600 px, otherwise `floor((gridWidth + 12) / (170 + 12))`, at least 1;
  a tile wider than the grid is cut to the number of columns
- rows: at least 112 px, gap 12 px
- placement "dense" (like CSS `grid-auto-flow: row dense`): each tile in its order goes to the first free place,
  top before bottom, left before right; later small tiles fill gaps before larger ones
- `src/shared/tileGrid.vectors.json` holds test cases (columns, placements, the size nearest to a size in px).
  Every implementation must pass them; the unit test `tileGrid` checks the web one

Device tiles get a larger size only where the tile shows more (`src-www/src/tileSizes.ts`): dimmers, blinds,
thermostats and media players offer 2 × 1 with direct controls.

## Web components

Tiles with web components of other adapters follow the contract of
[`@iobroker/web-components`](https://github.com/ioBroker/web-components), as vis-2 and devices do: an adapter
lists its manifests in `common.webComponents`, web serves them at `/adapter/<adapter>/`. The app reads the
manifests once (`src-www/src/webComponents.ts`), imports the module of a component when its first tile is shown
and hands the element `socket` (the socket-client connection of web), `settings`, `theme` (the colors of
SmartVis) and `editMode`. The selection (`components/ComponentPicker.tsx`) groups the components by adapter, with title and icon from
the instance object. The settings dialog renders the JSON-Config subset of the contract
(`components/SettingsForm.tsx`). A tile is stored in the customizations (`SvOverrides.tiles`, ID `tile:…`)
with adapter, tag, size, room, favorite and the values of its settings, and is part of the model (`SvModel.tiles`).

Tiles only appear if the instance setting `webComponents` ("Allow web components of other adapters", off by
default) allows them (`SvModel.webComponents`); stored tiles stay when it is switched off. Cards of SmartVis 0.19.0
(`ui.widgets`, home page) become favourite tiles when the customizations are read (`migrateWidgets` in
`src/lib/overrides.ts`). In the demo the components get a replacement socket (`DemoSocket` in
`src-www/src/connection.ts`) that the dev server answers from the demo data.

### Web components in the native apps

The native apps draw everything natively except web components, which they show in a WebView with
`/smartvis/tile.html`:

- open `tile.html#` + the URL-encoded JSON of the tile; adapter, tag and settings come from the tile in the model,
  `theme` is `light`, `dark` or a theme object of the contract (colors of the native app):

    ```json
    { "adapter": "flow", "tag": "flow-diagram", "settings": {}, "theme": "dark", "editMode": false, "language": "de" }
    ```

- the component only loads when the SmartVis instance allows web components of other adapters (instance from
  `?instance=N`, default `smartvis.0`), as in the web app
- change it later without reloading: set a new hash (native apps), or from an embedding page of the same origin
  `iframe.contentWindow.postMessage({ type: 'smartvis-tile', settings: { … } }, origin)`; messages from other
  windows or origins are ignored
- the page reports `{ type: 'ready' }`, `{ type: 'error', message }` and `{ type: 'navigate', view }`
  (event `iob-navigate` of the component) to iOS through the WKScriptMessageHandler `smartvis`, to Android through
  the `@JavascriptInterface` object `SmartVisAndroid` (`postMessage(json)`), in an iframe to a parent of the same
  origin
- the page connects to web itself (socket-client); with a login in web the WebView needs the session cookie

## Project structure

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

## Translations

- All texts in the code are **English**. German translations are in `src/shared/i18n/de.ts`
  (English text → German text); placeholders like `{n}` are filled in by `t()`.
- Use `t('Text')` for fixed texts and `tn(n, '{n} device', '{n} devices')` for counts, in the adapter as well as in the app.
  Log messages stay English and are not translated.
- The language follows the instance setting (default: ioBroker system language; German or otherwise English) and
  is sent to the app with the model.
- The unit test `i18n` fails if a text passed to `t()`/`tn()` has no German entry.

## Battery types

The table `src/lib/batteryModels.ts` is generated from the device library of
[Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes) (MIT):

```bash
npx tsx scripts/battery-models.ts <library.json>
```
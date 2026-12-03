---
chapters: {"pages":{"en/adapterref/iobroker.smartvis/README.md":{"title":{"en":"ioBroker.smartvis"},"content":"en/adapterref/iobroker.smartvis/README.md"},"en/adapterref/iobroker.smartvis/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.smartvis/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smartvis/DEVELOPMENT.md
title: Entwicklung
hash: 9exVfHB3nGUy6AvUxUhQhW9pWFrqyfYDTj8cEf+ZaAM=
---
# Entwicklung

Hinweise für Mitwirkende. Benutzerdokumentation: [README.md](/#/adapters/smartvis) (Englisch) und [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/docs/de/README.md) (Deutsch).

## Einrichtung und Prüfungen

```bash
npm install
npm run build              # backend (build/) + frontend (www/)
npm test                   # unit and package tests
npm run test:integration   # adapter in a real js-controller test instance
npm run lint && npm run check
```

## Frontend ohne ioBroker

```bash
npm run build:www && npm run demo   # demo server with sample devices on :8099
npm run dev:www                     # Vite with hot reload against the demo server (:8099)
SMARTVIS_WEB=http://<iobroker>:8082 npm run dev:www   # Vite against a web instance with a running SmartVis
```

Der Demo-Server (`scripts/devServer.ts`) existiert nur für die Entwicklung: Er liefert `www/` aus und kommuniziert mit der App über einen eigenen WebSocket unter `/ws`, mit demselben Hub wie der Adapter. Der Adapter selbst hat keinen Webserver.

Die Demo verwendet standardmäßig deutsche Texte; `SMARTVIS_LANG=en npm run demo` zeigt die englische Benutzeroberfläche.

Die Demo enthält eine Beispiel-Webkomponente (`scripts/demo-components`). Komponenten echter Adapter lassen sich mit `SMARTVIS_WC="echarts=<path>/iobroker.echarts/admin;openweathermap=<path>/iobroker.openweathermap/admin" npm run demo` ausprobieren (der admin-Ordner des entpackten npm-Pakets, `io-package.json` daneben).

Frigate-Kameras mit echten Bildern: `SMARTVIS_FRIGATE=http://<frigate>:5000 SMARTVIS_FRIGATE_CAMERAS=cockpit,inner npm run demo`. Der Demo-Server leitet die Pfade der Web-Erweiterung von Frigate (`/frigate.0/<camera>/snapshot.jpg` und `stream.mjpeg`) an die API von Frigate weiter, so wie es die Erweiterung im Web tut.

## Architektur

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

- Der Adapter sendet nur das Gerätemodell und die aktuellen Werte der erkannten Datenpunkte; die App erhält nie Zugriff auf beliebige Datenpunkte.
- Die App verbindet sich über den Socket von web (`../_socket/info.js`, `../lib/js/socket.io.js`) und abonniert Instanznachrichten von `smartvis.N` (`clientSubscribe`, Typ `smartvis`). js-controller verwaltet diese Abonnements im Adapter (`uiClientSubscribe`/`uiClientUnsubscribe`): Heartbeats bekannter Abonnements beantwortet er selbst, und ein Abonnement endet, wenn der Socket getrennt wird oder der Heartbeat ausbleibt. Die Antwort auf ein neues Abonnement enthält die vollständige Begrüßung (Modell und Werte), Aktualisierungen werden mit `sendToUI` versendet.
- Anfragen der App (`set`, `edit`, `client`, `history`, `diagnose`) sind `sendTo`-Befehle an die Instanz. Für Schreibzugriffe wird der Benutzer der Web-Verbindung verwendet (`obj.user`, web ≥ 9.1.13 mit js-controller ≥ 7.2.5), sodass die ACL von ioBroker greift.
- Anmeldung, HTTPS und die Rechte zur Nutzung des Sockets richten sich nach der Instanz web. Der Benutzer benötigt die Berechtigung `sendto`.
- Kamerabilder werden über web aus dem Dateispeicher geladen (`/smartvis.0/snapshots/…`, `/eufy-next.0/…`).
- Anpassungen, die im Bearbeitungsmodus vorgenommen werden, werden pro Endgerät im Dateispeicher von ioBroker gespeichert (`smartvis.0/overrides.json`).

## Kachelraster

Kacheln haben eine Größe von `w` Spalten × `h` Zeilen (jeweils 1-4), gespeichert als `"2x1"` (`SvDevice.size`, `SvTile.size`).
`src/shared/tileGrid.ts` ist die einzige Definition, an die sich die Web-App und die nativen Apps (Kotlin, Swift) halten:

- Spalten: 2 bei einer Fensterbreite unter 600 px, sonst `floor((gridWidth + 12) / (170 + 12))`, mindestens 1; eine Kachel, die breiter als das Raster ist, wird auf die Anzahl der Spalten gekürzt
- Zeilen: mindestens 112 px, Abstand 12 px
- Platzierung "dense" (wie CSS `grid-auto-flow: row dense`): jede Kachel wird in ihrer Reihenfolge an den ersten freien Platz gesetzt, oben vor unten, links vor rechts; spätere kleine Kacheln füllen Lücken vor größeren
- `src/shared/tileGrid.vectors.json` enthält Testfälle (Spalten, Platzierungen, die Größe am nächsten zu einer Größe in px). Jede Implementierung muss sie bestehen; der Unit-Test `tileGrid` prüft die Web-Implementierung.

Gerätekacheln erhalten nur dort eine größere Größe, wo die Kachel mehr anzeigt (`src-www/src/tileSizes.ts`): Dimmer, Rollläden, Thermostate und Medienwiedergabegeräte bieten 2 × 1 mit direkten Bedienelementen.

## Webkomponenten

Kacheln mit Webkomponenten anderer Adapter folgen dem Vertrag von [`@iobroker/web-components`](https://github.com/ioBroker/web-components), wie vis-2 und devices es tun: Ein Adapter listet seine Manifeste in `common.webComponents` auf, web stellt sie unter `/adapter/<adapter>/` bereit. Die App liest die Manifeste einmal (`src-www/src/webComponents.ts`), importiert das Modul einer Komponente, wenn ihre erste Kachel angezeigt wird, und übergibt das Element `socket` (die Socket-Client-Verbindung von web), `settings`, `theme` (die Farben von SmartVis) und `editMode`. Die Auswahl (`components/ComponentPicker.tsx`) gruppiert die Komponenten nach Adapter, mit Titel und Symbol aus dem Instanzobjekt. Der Einstellungsdialog rendert die JSON-Config-Teilmenge des Vertrags (`components/SettingsForm.tsx`). Eine Kachel wird in den Anpassungen (`SvOverrides.tiles`, ID `tile:…`) gespeichert, mit Adapter, Tag, Größe, Raum, Favorit und den Werten ihrer Einstellungen, und ist Teil des Modells (`SvModel.tiles`).

Kacheln erscheinen nur, wenn die Instanzeinstellung `webComponents` ("Allow web components of other adapters", standardmäßig deaktiviert) sie erlaubt (`SvModel.webComponents`); gespeicherte Kacheln bleiben erhalten, wenn sie ausgeschaltet wird. Karten von SmartVis 0.19.0 (`ui.widgets`, Startseite) werden beim Lesen der Anpassungen zu Favoriten-Kacheln (`migrateWidgets` in `src/lib/overrides.ts`). In der Demo erhalten die Komponenten einen Ersatz-Socket (`DemoSocket` in `src-www/src/connection.ts`), den der Entwicklungsserver aus den Demodaten beantwortet.

### Webkomponenten in den nativen Apps

Die nativen Apps zeichnen alles nativ, außer Web-Komponenten, die sie in einer WebView mit `/smartvis/tile.html` anzeigen:

- öffnen `tile.html#` + das URL-kodierte JSON der Kachel; Adapter, Tag und Einstellungen stammen aus der Kachel im Modell, `theme` ist `light`, `dark` oder ein Theme-Objekt des Vertrags (Farben der nativen App):

  ```json
  { "adapter": "flow", "tag": "flow-diagram", "settings": {}, "theme": "dark", "editMode": false, "language": "de" }
  ```

- die Komponente wird nur geladen, wenn die SmartVis-Instanz Web-Komponenten anderer Adapter erlaubt (Instanz aus `?instance=N`, Standard `smartvis.0`), wie in der Web-App

- Ändern Sie sie später ohne Neuladen: Setzen Sie einen neuen Hash (native Apps) oder von einer einbettenden Seite desselben Ursprungs aus `iframe.contentWindow.postMessage({ type: 'smartvis-tile', settings: { … } }, origin)`; Nachrichten von anderen Fenstern oder Ursprüngen werden ignoriert

- die Seite meldet `{ type: 'ready' }`, `{ type: 'error', message }` und `{ type: 'navigate', view }` (Ereignis `iob-navigate` der Komponente) an iOS über den WKScriptMessageHandler `smartvis`, an Android über das `@JavascriptInterface`-Objekt `SmartVisAndroid` (`postMessage(json)`), in einem iframe an ein übergeordnetes Element desselben Ursprungs

- die Seite verbindet sich selbst mit web (Socket-Client); bei einer Anmeldung in web benötigt die WebView das Sitzungs-Cookie

## Projektstruktur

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

## Übersetzungen

- Alle Texte im Code sind auf **Englisch** verfasst. Die deutschen Übersetzungen stehen in `src/shared/i18n/de.ts` (englischer Text → deutscher Text); Platzhalter wie `{n}` werden von `t()` befüllt.
- Verwenden Sie `t('Text')` für feste Texte und `tn(n, '{n} device', '{n} devices')` für Anzahlen, sowohl im Adapter als auch in der App. Log-Meldungen bleiben auf Englisch und werden nicht übersetzt.
- Die Sprache richtet sich nach der Einstellung der Instanz (Standard: Systemsprache von ioBroker; Deutsch oder sonst Englisch) und wird zusammen mit dem Modell an die App gesendet.
- Der Unit-Test `i18n` schlägt fehl, wenn ein an `t()`/`tn()` übergebener Text keinen deutschen Eintrag hat.

## Batterietypen

Die Tabelle `src/lib/batteryModels.ts` wird aus der Geräte-Bibliothek von [Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes) (MIT) generiert:

```bash
npx tsx scripts/battery-models.ts <library.json>
```
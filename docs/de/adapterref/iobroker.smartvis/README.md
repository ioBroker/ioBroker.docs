---
chapters: {"pages":{"en/adapterref/iobroker.smartvis/README.md":{"title":{"en":"ioBroker.smartvis"},"content":"en/adapterref/iobroker.smartvis/README.md"},"en/adapterref/iobroker.smartvis/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.smartvis/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smartvis/README.md
title: ioBroker.smartvis
hash: eGPGU8KkuuXLSgYZXSc0UIYaiSVXCxkpDELbwgFpCyo=
---
![Logo](../../../en/adapterref/iobroker.smartvis/admin/smartvis.svg)

![Testen und Release](https://github.com/Exc3pt10n/ioBroker.SmartVis/actions/workflows/test-and-release.yml/badge.svg?branch=main)

# ioBroker.smartvis

Selbstkonfigurierende, **mobile-first**-Visualisierung für ioBroker.
SmartVis erkennt Geräte und Räume automatisch und zeigt sie als installierbare Web-App (PWA) - auf dem Smartphone ebenso wie im Browser - an, ohne Widgets von Hand zu erstellen.

> **Status:** Version 0.x - im täglichen Einsatz und voll nutzbar. Bis zur Version 1.0 können sich Einstellungen und das Speicherformat noch ändern; solche Änderungen sind im [Changelog](#changelog) als **Breaking** gekennzeichnet und werden nach Möglichkeit automatisch migriert.
> Die Erkennung ist auf einer Installation mit Homematic (IP), Philips Hue (`hue`, `hue-v2` und `philips-hue`), QCells Q.HOME, KEBA, Toshiba-Klimaanlagen und Echo abgestimmt. Shelly, Sonoff (Tasmota), Tuya, FRITZ!DECT, Zigbee, zigbee2mqtt und deCONZ haben eigene Regeln, die anhand der Objektstrukturen aus dem Quellcode dieser Adapter entwickelt und getestet wurden (noch kein Feedback aus realen Installationen). Auf anderen Systemen können Geräte fehlen oder überflüssig sein - sie lassen sich im Bearbeitungsmodus ausblenden. **Mehr → Erkennung** zeigt, welche Kanäle keine Kachel erhalten haben, und speichert einen anonymen Bericht (nur Adapter, Schlüssel und Rollen der Datenpunkte); in einem Issue angehängt hilft er, die Erkennung zu verbessern.
>
> Die Benutzeroberfläche ist auf **Englisch und Deutsch** verfügbar und folgt der Systemsprache von ioBroker (in den Instanzeinstellungen änderbar). Eine ausführliche deutsche Beschreibung finden Sie in [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/docs/de/README.md).

> **Hinweis zur Entwicklung:** SmartVis wurde mithilfe von **Claude** (KI von Anthropic, über Claude Code) entwickelt. Der größte Teil des Codes wurde von Claude geschrieben; Anforderungen, Tests auf einer realen Installation und die Prüfung jeder Änderung übernehmen die Maintainer. Jede Änderung durchläuft automatisierte Tests (Unit-, Integrations- und Installationstests auf Node 22/24), bevor ein Release erstellt wird.

## Merkmale

- **Automatische Geräteerkennung** über [`@iobroker/type-detector`](https://github.com/ioBroker/ioBroker.type-detector), dazu adapterspezifische Regeln gegen überflüssige Kacheln (Wartungskanäle, Tasten, Hilfsdatenpunkte …)
- **Räume** aus mehreren Quellen; Räume mit gleichem Namen werden zusammengeführt: `enum.rooms` (z. B. synchronisiert von der Homematic CCU), Hue-Räume (`hue` / `hue-v2` / `philips-hue`) und Gerätenamen ("Wohnzimmer Deckenlicht" → Raum _Wohnzimmer_, Gerät _Deckenlicht_); erneute Erkennung nach Objektänderungen
- **Startseite**: Kennzahlen (PV, Batterie, Verbrauch, eingeschaltete Lichter, geöffnete Fenster, Sicherheitsmodus …, Warnungen zuerst), Wetter mit Vorhersage und amtlichen DWD-Warnungen, Favoriten sowie Statuskarten pro Thema (eingeschaltete Lichter pro Raum mit "off", Klima, geöffnete Fenster & Türen, laufende Medien, Störungen, schwache Batterien); auf dem Desktop ein Dashboard mit Spalten
- **Räume** mit Live-Status (Temperatur, Licht, geöffnete Fenster …) und nach Typ gruppierte Geräte; Hue-Zonen
- **Detailansicht** pro Gerät: Licht (ein/aus, Helligkeit, Farbtemperatur, Farbe mit "white | colour", Farbfelder, Farbton und Sättigung), Rollladen (Position, up/stop/down, Automatik über shuttercontrol), Thermostat, Klimaanlage, Medien, Sensoren mit ihrem aktuellen Wert, alle übrigen Werte; Hue-Szenen und Smart Scenes; Rückgängig stellt eine aktive Hue-Szene wieder her
- **Verlauf** aus `sql`, `history` oder `influxdb` für alle aufgezeichneten Werte (6 h / 24 h / 7 Tage, Min/Mittel/Max, Tabelle)
- **Energie**: Energiefluss (PV, Haus, Batterie, Netz, Auto), Tageswerte und Energiezähler über Adapterprofile - [qhome-ess-hyb-g2](https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2) (QCells Q.HOME+ ESS HYB-G2), `victron-cerbo` (Victron-GX-Geräte in Gleichstromsystemen wie auf Booten und in Wohnmobilen), `kecontact` (KEBA-Wallbox mit PV-Überschussladen), PV-Prognose von `pvforecast`
- **Klima**: Klimaanlagen von `toshiba-ac`; Ventilatoren aus der Funktion "ventilation"
- **Beschattung** über [shuttercontrol](https://github.com/simatec/ioBroker.shuttercontrol): alle Rollläden, Bereiche, Automatik, Sonnenschutz, Urlaub
- **Wetter**: lokale Wetterstation (HmIP-SWO-\*, HM-WDS100, HmIP-SLO-Lichtsensoren) oder `openweathermap`, `weatherunderground`, `daswetter`; amtliche Warnungen von `dwd`
- **Sicherheit**: Sicherheitsmodus aller Stationen, Alarm, Rauch-/Wasser-/CO-Melder, Fenster & Türen, Bewegungsmelder; eufy-Kameras über [`eufy-next`](https://github.com/Exc3pt10n/ioBroker.eufy-next) (empfohlen) oder `eusec` mit Ereignisbild, Erkennung (Person, Bewegung, Haustier, Geräusch, Weinen, Fahrzeug, Türklingel), **Livestream mit Ton** (go2rtc), Licht, Schwenken/Neigen, Signalstärke der Akku-Kameras und Kameraeinstellungen; Frigate-Kameras (`frigate`) mit dem aktuellen und dem Live-Bild (Web-Erweiterung von Frigate ≥ 3.4.0) oder dem letzten Ereignisbild sowie Erkennung; das Alarmsystem des Adapters `alarm`
- **Mehr**: ioBroker-Status (Hosts mit CPU, Speicher, Festplatte; Adapterinstanzen mit Problemen zuerst), Batterieübersicht mit Batterietyp aus dem Gerätemodell (z. B. "2× AAA", "CR2450"; Tabelle aus der Bibliothek [Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes), MIT), Diagnose der Erkennung mit anonymem Bericht
- **Weitere Geräteadapter** mit korrigierten Rollen und lesbaren Namen: `shelly`, `sonoff` (Tasmota), `tuya`, `fritzdect`, `zigbee`, `zigbee2mqtt`, `deconz`, `alexa2`, `hue`, `hue-v2`, `philips-hue` (Licht, Räume, Zonen, Szenen, Smart Scenes und Bewegungsmelder)
- **Bearbeitungsmodus** (✎): umbenennen, in einen anderen oder neuen Raum verschieben, ausblenden, als Favorit markieren, Kacheln, Räume und Abschnitte per Drag & Drop anordnen; Anpassungen **pro Endgerät** (Telefon und Tablet können unterschiedlich aussehen), gespeichert im Dateispeicher von ioBroker (`smartvis.0/overrides.json`, Teil der Backups); kann in den Instanzeinstellungen deaktiviert werden
- **Kacheln in beliebiger Größe** (bis 4 × 4): breite Kacheln bedienen Dimmer, Jalousien, Thermostate und Medienwiedergabe direkt; **Web-Komponenten** anderer Adapter (`common.webComponents`, wie in vis-2 und devices) können als Kacheln in Räumen und auf der Startseite hinzugefügt werden (optional, standardmäßig deaktiviert)
- Läuft im **Web-Adapter** von ioBroker (`/smartvis/`): Anmeldung und HTTPS kommen von der Web-Instanz; die App empfängt nur erkannte Datenpunkte und darf nur freigegebene Datenpunkte beschreiben
- Responsiv: untere Navigation auf Smartphones, Seitenleiste ab Tablet-Größe, automatischer Hell- und Dunkelmodus

## Installation

Installieren Sie SmartVis wie jeden anderen Adapter über die ioBroker-Admin-Oberfläche (_Adapter_) und legen Sie eine Instanz an. SmartVis hat keinen eigenen Webserver: Es läuft im **Web-Adapter**, daher wird eine Web-Instanz benötigt (mit ihrem integrierten Socket, dem Standard, oder einer `ws`/`socketio`-Instanz - nicht "none"). Öffnen Sie `http://<iobroker>:<web port>/smartvis/` (der Standardport von web ist `8082`, z. B. `http://192.168.1.10:8082/smartvis/`); die Kachel auf der Startseite von web und der Link in der Instanzliste führen ebenfalls dorthin. Auf dem Telefon verwenden Sie "Zum Home-Bildschirm hinzufügen", um die App zu installieren.

Bei mehr als einer SmartVis-Instanz wählen Sie sie mit `?instance=` aus: `/smartvis/?instance=1` öffnet `smartvis.1` (ohne den Parameter: `smartvis.0`).

Voraussetzungen: js-controller ≥ 6.0.11, Admin ≥ 7.6.20, web ≥ 7.0.3, Node.js ≥ 22.

**Anmeldung und Rechte** entsprechen denen der Web-Instanz: Aktivieren Sie dort die Authentifizierung (und HTTPS), wenn SmartVis von außerhalb des Heimnetzes erreichbar sein soll. Der Benutzer benötigt das Recht, Nachrichten an Instanzen zu senden (`sendto`). Mit web ≥ 9.1.13 und js-controller ≥ 7.2.5 verwendet das Schalten die Rechte des angemeldeten Benutzers; bei älteren Versionen schreibt SmartVis mit eigenen Rechten und weist beim Start im Log darauf hin. Jedes Endgerät ändert nur seine eigenen Anpassungen; das Zurücksetzen der Anpassungen aller Geräte oder das Entfernen eines anderen Geräts erfordert einen Administrator. Ohne Anmeldung in web kann jeder im Netzwerk SmartVis nutzen - verwenden Sie es nur im Heimnetz oder über VPN. Der Bearbeitungsmodus kann in den Instanzeinstellungen deaktiviert werden.

### Kacheln von anderen Adaptern (Web-Komponenten)

Adapter können eigene Kacheln als Web-Komponenten bereitstellen (aufgeführt in `common.webComponents` ihrer `io-package.json`, z. B. `echarts`). Nachdem Sie in den Instanzeinstellungen _Web-Komponenten anderer Adapter erlauben_ aktiviert haben, wählen Sie _Bearbeiten_ → _Kachel hinzufügen_ in einem Raum oder unter den Favoriten auf der Startseite, wählen eine Komponente aus (suchen Sie danach oder wählen Sie deren Adapter), anschließend deren Größe (bis 4 × 4) und füllen deren Einstellungen aus. Komponenten mit React benötigen web ≥ 9.2.0.

Der Code einer solchen Kachel stammt vom anderen Adapter und läuft in der App. Er erhält den Socket von web und damit die Rechte des angemeldeten web-Benutzers; SmartVis prüft seine Anfragen nicht. Lassen Sie die Option deaktiviert, wenn Sie sie nicht benötigen, und aktivieren Sie die Authentifizierung in web, wenn andere SmartVis öffnen können.

## Konfiguration

| Einstellung                              | Standard             | Beschreibung                                                                                                             |
| ---------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Sprache                                  | Systemsprache        | Benutzeroberfläche und generierte Gerätenamen (Deutsch oder Englisch; wird auch für mehrsprachige Objektnamen verwendet) |
| Neuerkennung nach Objektänderung         | `10` S               | Verzögerung nach Objektänderungen; spätestens 5 Minuten nach der ersten Änderung, auch wenn sich Objekte weiter ändern   |
| Ignorierte Adapter                       | `system,admin,…,iot` | Bei der Erkennung übersprungen                                                                                           |
| Bearbeitungsmodus erlauben               | An                   | Anpassungen aus der App speichern                                                                                        |
| Web-Komponenten anderer Adapter erlauben | aus                  | Kacheln mit Web-Komponenten anderer Adapter in Räumen und auf der Startseite (siehe oben)                                |

## Entwicklung

Siehe [DEVELOPMENT.md](/#/docs/adapterref/iobroker.smartvis/DEVELOPMENT.md).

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
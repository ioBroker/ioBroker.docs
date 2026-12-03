---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.aura/README.md
title: ioBroker.aura
hash: e7DD+ZT14l/UnyxXhL9rT877PFo0c9/Js4xirMkmHlU=
---
# ioBroker.aura

![Anzahl der Installationen](https://iobroker.live/badges/aura-installed.svg)
![Stabile Version](https://iobroker.live/badges/aura-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.aura.svg)

<img src="https://raw.githubusercontent.com/hdering/ioBroker.aura/main/admin/aura.png" width="80" align="right" alt="Aura logo">

**Aura** ist ein modernes, touchfreundliches Visualisierungs-Dashboard für [ioBroker](https://www.iobroker.net/).
Erstellen Sie Dashboards im Browser mit einem Drag-and-Drop-Editor - ohne Code, ohne separates VIS-Projekt -
und nutzen Sie sie auf Wand-Tablets, Smartphones und Desktop-Rechnern.

![Aura-Dashboard: Uhr, Wetter, Kalender, Verlauf, Statusübersicht, Müllabfuhr](https://raw.githubusercontent.com/hdering/ioBroker.aura/main/docs/public/readme/overview-dark.png)

|                                                                                           |                                                                                       |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 📖 **[Dokumentation](https://hdering.github.io/ioBroker.aura/)**                          | Alle Widgets, Einstellungen und Anleitungen mit Screenshots (auf Deutsch)             |
| 🚀 **[Erste Schritte](https://hdering.github.io/ioBroker.aura/start/)**                   | Richten Sie Ihr erstes Dashboard in der richtigen Reihenfolge ein                     |
| 🧩 **[Widgets](https://hdering.github.io/ioBroker.aura/widgets/)**                        | Lichter, Rollläden, Thermostate, Diagramme, Kameras, Listen, Statusübersicht und mehr |
| 💬 **[Forum (Hilfe & Fragen)](https://forum.iobroker.net/topic/84910/test-adapter-aura)** | Fragen, Tipps und Feedback im ioBroker-Forum                                          |
| 🐞 **[Fehler & Feature-Wünsche](https://github.com/hdering/ioBroker.aura/issues)**        | Auf GitHub melden                                                                     |

**Highlights:** Drag-and-Drop-Rastereditor · Themes mit hellem und dunklem Modus · eigene
Layouts für Tablet und Smartphone · Diagramme aus History-Adaptern · Gerätekarten und Popups · PIN-Schutz · Bildschirmschoner · Home-Screen-App · KI-Zugriff über einen integrierten MCP-Server.

![Energie-Tab von Aura: evcc-Energiefluss, PV-Ertrag pro Tag, Erzeugung und Verbrauch](https://raw.githubusercontent.com/hdering/ioBroker.aura/main/docs/public/readme/energy-dark.png)

> ⚠️ **Version 1.7.0 und neuer (Latest-Repository): Port 8095 ist veraltet.** Aura läuft jetzt innerhalb
> des Web-Adapters unter `http://<iobroker-ip>:<web-port>/aura/` (meist Port 8082). Bestehende
> Installationen behalten Port 8095 vorerst - wechseln Sie mit dem
> [Umzugsleitfaden](https://hdering.github.io/ioBroker.aura/anleitungen/umzug-web-adapter) (auf Deutsch) zum Web-Adapter.
> **Die stabile Version 1.0.x ist nicht betroffen** und öffnet sich weiterhin unter `http://<iobroker-ip>:8095/`.

---

## Installation

### Schritt 1 – Adapter installieren

Installieren Sie Aura über ioBroker Admin:

1. ioBroker-Admin öffnen
2. Gehe zu **Adapter**
3. Suche nach **Aura** und installiere es.

### Schritt 2 – Instanz erstellen

Nach der Installation muss eine neue **Aura-** Instanz erstellt werden (falls dies nicht automatisch erfolgt).

### Schritt 3 - Web-Instanz auswählen

Aura wird vom **Web-Adapter** (`iobroker.web`, Version 8.0.0 oder neuer, wird zusammen mit Aura installiert) unter
`/aura/` bereitgestellt. Öffnen Sie die Einstellungen der Instanz **Aura**:

| Einstellung              | Standard                                              | Bedeutung                                                                                                                                                                                                                                       |
| ------------------------ | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web-Instanz (/aura/)** | wird bei einer Neuinstallation automatisch ausgewählt | Die `iobroker.web`-Instanz, in der Aura läuft. Port, HTTPS, Zertifikat und Login dieser Instanz gelten für Aura. Für die Visu-App und den Fernzugriff über ioBroker.pro wählen Sie die Instanz, die in `cloud.0` festgelegt ist (meist `web.0`) |

Eine Web-Instanz bedient genau eine Aura-Instanz. Eine zweite Aura-Instanz benötigt eine eigene Web-Instanz
(z. B. `web.1` auf einem anderen Port).

> **Kommen Sie von Port 8095?** Bestehende Installationen behalten ihren eigenen Port, bis **Eigener Port (veraltet)**
> deaktiviert wird; der alte Port leitet danach jedes Gerät an `/aura/` weiter und übernimmt dessen Einstellungen.
> Checkliste (Kioske, Lesezeichen, Home-Screen-App, Reverse Proxy, MCP):
> [Umzug zum Web-Adapter](https://hdering.github.io/ioBroker.aura/anleitungen/umzug-web-adapter) (auf Deutsch).

**Falls etwas nicht funktioniert – beispielsweise ein leeres Dashboard, Widgets mit Ladefehlern oder leere Bilder –, klicken Sie zunächst in den Instanzeinstellungen _auf „Backend prüfen“_ .** Dadurch werden die Instanz, die Socket-Verbindung und die Dateiübertragung live getestet und die Fehler in verständlicher Sprache angezeigt. Der Bericht kann in einem Forum oder einem GitHub-Issue veröffentlicht werden. Aura führt diese Prüfung bei jedem Start durch und protokolliert das Ergebnis. `aura.0.info.backendCheck` Die

### Schritt 4 – Dashboard öffnen

Das Dashboard ist unter folgender Adresse erreichbar (Port und Protokoll der gewählten Web-Instanz):

```
http://<iobroker-ip>:8082/aura/
```

Die Administratoroberfläche unter:

```
http://<iobroker-ip>:8082/aura/#/admin
```

---

## HTTPS / Reverse-Proxy

HTTPS kommt von der Web-Instanz: Aktivieren Sie dort **Sicher (HTTPS)** und wählen Sie die Zertifikate aus. Aura wird dann als `https://<iobroker-ip>:8082/aura/` bereitgestellt.

> Das standardmäßige selbstsignierte Zertifikat löst eine Browserwarnung aus. Für eine saubere Einrichtung verwenden Sie gültige
> Zertifikate (z. B. Let's Encrypt) oder betreiben die Web-Instanz hinter einem Reverse Proxy.

### Reverse-Proxy

Richten Sie einen Reverse Proxy (z. B. **nginx**, **Nginx Proxy Manager**, **Caddy**) mit einem gültigen TLS-
Zertifikat auf die **Web-Instanz** aus und leiten Sie den **gesamten Host** weiter, nicht nur `/aura/`, mit
WebSockets. Das Frontend unter `/aura/` verwendet zudem die oberste Ebene der Domain: den Socket der Web-Instanz
auf `/` (`wss://<host>/?sid=…`), `/socket.io/socket.io.js` sowie `/adapter/…` und `/lib/…`
für Web-Komponenten. Ein schlichtes `location /aura/` auf einer gemeinsam genutzten Domain liefert eine Seite ohne Live-Werte -
verwenden Sie stattdessen eine eigene (Sub-)Domain für die Web-Instanz.

#### Nginx Proxy Manager – Beispielkonfiguration

| Feld                          | Wert                                                         |
| ----------------------------- | ------------------------------------------------------------ |
| Forward-System                | `http` (bzw. `https`, falls die Web-Instanz HTTPS verwendet) |
| Weiterleitung von Hostname/IP | `<iobroker-ip>`                                              |
| Weiterleitungshafen           | `8082` (Port der Web-Instanz)                                |
| WebSockets-Unterstützung      | ermöglicht                                                   |
| Assets zwischenspeichern      | aus (empfohlen)                                              |

Optional eine Weiterleitung von `/` zu `/aura/` (Reiter **Erweitert**):

```nginx
if ($request_uri = "/") {
    return 302 /aura/;
}
```

> **Nicht** `location = / { return 302 /aura/; }` - `location` prüft nur den Pfad und fängt daher auch den WebSocket `/?sid=…` ab (302 statt 101), sodass das Dashboard keine Werte erhält.
> `$request_uri` berücksichtigt den Query-String, daher wird `/?sid=…` durchgelassen.

Öffnen Sie danach `https://your-domain.com/aura/`. Beispiele für einfaches nginx und Caddy, Prüfungen mit `curl`
sowie eine Tabelle zur Fehlerbehebung: [Reverse Proxy](https://hdering.github.io/ioBroker.aura/anleitungen/reverse-proxy) (auf Deutsch).

> **Umzug von Port 8095:** Richten Sie den Proxy auf die Web-Instanz aus, **bevor** Sie den eigenen Port
> deaktivieren. Hinter einem Proxy kann der alte Port nicht weiterleiten (er würde Geräte an `<host>:8082` schicken); er zeigt
> stattdessen, was zu ändern ist.

---

## Nachrichten für Skripte und KI-Agenten

`sendTo('aura.0', 'help', {})` Antworten mit einer Beschreibung der Nachrichten (`notify`, Szenen, `staggeredWrite`, …) und die Befehlszustände von Aura für KI-Agenten (z. B. pi-agent) und Skriptautoren; die Antwort listet alle Befehle mit auf `write` (ob ein Befehl etwas verändert).

---

## Fehler & Funktionswünsche

Bitte melden Sie das Problem direkt auf GitHub:

**[github.com/hdering/ioBroker.aura/issues](https://github.com/hdering/ioBroker.aura/issues)**

---

## Versionierung

Aura verwendet ein einfaches Schema, sodass man stabile Versionen auf einen Blick von Testversionen unterscheiden kann:

| Version                             | Bedeutung                                                                                                                                                                  |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `0.10.2-next1`, `0.10.2-next2`, …   | **Testversionen** für die kommende `0.10.2` Veröffentlichung. Vorabversionen, nur zu Testzwecken veröffentlicht.                                                           |
| `0.10.1` im **neuesten** Repository | Eine veröffentlichte Version im _neuesten_ Repository von ioBroker. Verfügbar für alle, aber noch in der Testphase – noch nicht als _stabile Version (Stable)_ eingestuft. |
| `0.10.1` im **Stable-** Repository  | Dieselbe Version, nachdem sie sich im praktischen Einsatz als fehlerfrei erwiesen hat. Dies ist die wirklich stabile Version.                                              |

- Ein ** `-nextN`-Suffix** kennzeichnet eine Vorabversion. Die Zahl zählt die Testbuilds bis zur nächsten regulären Version (`next1`, `next2`, …). Vorabversionen werden in ioBroker **nicht** automatisch angeboten; Sie erhalten sie nur, wenn Sie diese Version explizit installieren.
- Eine **einfache Zahl** (`0.10.1`, `0.10.2`, …) wird zuerst im **Latest-** Repository von ioBroker veröffentlicht. Dadurch ist es allgemein verfügbar, aber _Latest_ dient als Testumgebung – ein Schritt vor der endgültigen Stabilität.
- Sobald eine _neueste_ Version lange genug ohne Fehler gelaufen ist, wird **sie** in das **Stable** -Repository aufgenommen. Erst dann gilt sie als vollständig stabil.

Der Ablauf einer jeden Veröffentlichung ist also folgender: `-nextN` Testversion → **Neueste Version** (veröffentlicht, auf Probe) → **Stabile Version** (wird nach Bestätigung der Fehlerfreiheit freigegeben).

---

## Changelog

_Older releases: see CHANGELOG_OLD.md._

### 1.12.1 (2026-12-01)
- 🌟 **New feature:** Theme - CSS variables tuned for a layout or section can be saved as an own theme ("Save as own theme" in the CSS variables card) ([#1048](https://github.com/hdering/ioBroker.aura/issues/1048))

### 1.12.0 (2026-12-01)
- 🐛 **Bug fix:** Theme editor - long CSS variable values (e.g. gradients) now wrap and stay fully readable, and a pencil button takes the preset value over for editing ([#1055](https://github.com/hdering/ioBroker.aura/issues/1055))
- 🌟 **New feature:** Announcements - a rule can also write its text to datapoints, e.g. a Sonos speaker or SayIt, each with its own volume (`80;Text`), and optionally skip the Aura devices ([#1049](https://github.com/hdering/ioBroker.aura/issues/1049))
- 🌟 **New feature:** AI/MCP - the dashboard overview and the create answers now name the layout, section and tab ids a "jump to tab" click action needs, and a rename can change the slug on request ([#1056](https://github.com/hdering/ioBroker.aura/issues/1056))

### 1.11.0 (2026-11-30)
- 🐛 **Bug fix:** Faster start after a long pause on phones - Aura reconnects within about 3 s instead of up to 20 s when the old connection died in the background, and the weather widget shows the last forecast right away until fresh data arrives ([#1039](https://github.com/hdering/ioBroker.aura/issues/1039))
- 🌟 **New feature:** Slideshow - the viewer bar has a refresh button that re-reads the folder at once, independent of the rescan interval ([#1044](https://github.com/hdering/ioBroker.aura/issues/1044))
- 🐛 **Bug fix:** iFrame - single-page apps like Paperless-ngx work through the proxy under `/aura/` again: Safari no longer ends on a 404 page after the login, and pages load when the web instance requires a login ([#1047](https://github.com/hdering/ioBroker.aura/issues/1047))
- 🌟 **New feature:** Theme - designs and CSS variables can be set separately for light and dark per layout and section, without switching "follow the browser" on and off; a new light/dark switching setting picks fixed, datapoint or browser ("fixed" hides the sun/moon button). Layout designs now also apply while the theme follows the browser ([#1048](https://github.com/hdering/ioBroker.aura/issues/1048))
- 🌟 **New feature:** HTML widget - new "Fill tab" switch under "Look", as with the iFrame: the widget covers the whole tab area ([#1050](https://github.com/hdering/ioBroker.aura/issues/1050))
- 🐛 **Bug fix:** Popup designer - custom CSS (e.g. a custom font) now also applies to the popup canvas in the admin when "also apply in the editor" is on, as in the dashboard editor ([#1052](https://github.com/hdering/ioBroker.aura/issues/1052))
- 🐛 **Bug fix:** Less load on large installations, especially with the jsonl database - the idle-state summary and the idle-return countdown no longer scan the whole object database several times a minute
- 🐛 **Bug fix:** Selection - the security prompt now also applies to "Selection" cells in the custom layout: a cell that writes the widget's datapoint asks with the widget's prompt, and every selection cell has its own "Security prompt" switch ([#1054](https://github.com/hdering/ioBroker.aura/issues/1054))

### 1.10.0 (2026-11-28)
- 🐛 **Bug fix:** AI/MCP - the datapoint check no longer reports the condition placeholders `{dp}` and `{list:...}` as missing datapoints ([#1045](https://github.com/hdering/ioBroker.aura/issues/1045))
- 🌟 **New feature:** Slideshow - new layout "Viewer" to browse a folder by hand (e.g. camera recordings): arrows above or below the picture, counter, play/pause, skip 10 s, seek bar and mute for videos, newest first, keyboard arrows and fullscreen ([#1044](https://github.com/hdering/ioBroker.aura/issues/1044))

### 1.9.2 (2026-11-28)
Release v1.9.2

### 1.9.1 (2026-11-27)
- 🐛 **Bug fix:** Mirror - the mirror now shows its source's header (title colour and size, symbol place, header items) and can format its own header (Appearance -> Header); settings it leaves unset follow the source ([#1042](https://github.com/hdering/ioBroker.aura/issues/1042))
- 🐛 **Bug fix:** Web component - after a reconnect the component kept the light theme instead of the dark one ([#1043](https://github.com/hdering/ioBroker.aura/issues/1043))

### 1.9.0 (2026-11-27)
- 🌟 **New feature:** Chart (extended) - the hover tooltip can be switched off (Behavior > Tooltip on hover) ([#1040](https://github.com/hdering/ioBroker.aura/issues/1040))
- 🌟 **New feature:** Mirror - follows the source's "fit height to content" (e.g. HTML widget); can be switched on or off for the mirror alone; new option "Same size as source" keeps the mirror at the source's width and height ([#1041](https://github.com/hdering/ioBroker.aura/issues/1041))
- 🌟 **New feature:** Collapsible widgets - new "Link group" option: widgets with the same group name either collapse the others when one expands (only one open at a time) or expand and collapse together ([#1038](https://github.com/hdering/ioBroker.aura/issues/1038))

### 1.8.0 (2026-11-27)
- 🌟 **New feature:** Alarm system - works without the alarm adapter: every control (state, modes, zones, contacts, countdown, notices, panic, PIN request) can be bound to your own datapoints; mode buttons and zones come from a list in the settings or from a JSON datapoint and get their own labels, icons and colours; systems with one boolean per mode are supported, and the PIN can be checked by Aura against a named PIN ([#1037](https://github.com/hdering/ioBroker.aura/issues/1037))

### 1.7.0 (2026-11-26)
- ⚠️ **Breaking change:** Aura moves into the web adapter - reachable as <web-port>/aura/, the own port 8095 is deprecated; please follow the upgrade notice ([#997](https://github.com/hdering/ioBroker.aura/issues/997))
- 🌟 **New feature:** Status overview - greatly extended: tabbed configuration dialog, table layout with configurable rows, battery voltage/percent with own thresholds (also for 1.5 V cells), additional battery/alarm/window/light datapoints, own device names, documenting battery changes, counts as header values
- 🌟 **New feature:** Chart - selectable bar interval for consumption series (incl. per quarter), smoother live updates, command datapoint keeps external from/to fields in step ([#1036](https://github.com/hdering/ioBroker.aura/issues/1036))
- 🌟 **New feature:** Device card - further datapoints under short names, usable as {{name}} in the card's widgets ([#1007](https://github.com/hdering/ioBroker.aura/issues/1007))
- 🌟 **New feature:** Grid & Mobile - own column count for phones in landscape ([#1030](https://github.com/hdering/ioBroker.aura/issues/1030))
- 🌟 **New feature:** Web components - bind the edited value to a datapoint; clear message when a component cannot be loaded ([#958](https://github.com/hdering/ioBroker.aura/issues/958))
- 🌟 **New feature:** Click actions accept datapoint placeholders in URLs; the datapoint picker can pin its filters ([#1006](https://github.com/hdering/ioBroker.aura/issues/1006))
- 🌟 **New feature:** History - VictoriaMetrics recognised as history source ([#1020](https://github.com/hdering/ioBroker.aura/issues/1020))
- 🌟 **New feature:** New Aura icon for adapter, browser tab, home screen and loading screen
- 🐛 **Bug fix:** Performance and stability - faster tab switching with groups, no more stalls of large installations after updates or reconnects, dashboards reload reliably after an update
- 🐛 **Bug fix:** MCP server - far fewer false warnings and refusals when AI agents edit dashboards
- All 65 changes: https://github.com/hdering/ioBroker.aura/releases/tag/v1.7.0

## License

MIT License

Copyright (c) 2026 hdering <aura@dering-online.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
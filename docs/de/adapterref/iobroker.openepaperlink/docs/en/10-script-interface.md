---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md
title: Skript-Oberfläche
hash: yt0gTgdrrJxsJR7l6VmbSIatBqfPnfpekQ6q2UUwZc4=
---
# Skript-Schnittstelle

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md) | Weiter:
[Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md)

Skripte (zum Beispiel im Adapter `javascript`) steuern den Adapter auf zwei Wegen: über Zustände und über `sendTo`.

## Staaten

Am einfachsten geht es über die Schaltflächen unter `openepaperlink.0.tags.<MAC>.cmd.*`:

```js
setState('openepaperlink.0.tags.<MAC>.cmd.send', true);
```

`cmd.send` rendert das zugewiesene Layout und sendet es, auch ohne Änderung des Inhalts. Ist der Inhalt unverändert, sendet der Adapter nach dem Upload zusätzlich den AP-Befehl `refresh`, damit der Tag es erneut zeichnet. Seit Version 0.8.0 gilt dies auch für Bildinhalte (Bildweg), sofern der AP `/current/<MAC>.raw` beibehält; andernfalls verwirft der AP ein identisches Bild. Zeichnet der AP geänderte Inhalte genau so, wie der Tag das Bild anzeigt (zum Beispiel ein verdecktes Element), sendet der Adapter `refresh` 5 Sekunden, nachdem der AP dies meldet. Bei Bildinhalten (Bildweg) funktioniert dies nur, wenn der AP das angezeigte Bild als `/current/<MAC>.raw` behält (Vorschau am AP eingeschaltet). Andernfalls gilt der Inhalt als angezeigt, da der Tag bereits genau dieses Bild anzeigt. Oberhalb des Tageslimits sendet `cmd.send` keine unveränderten Inhalte. Außerdem gibt es `cmd.refresh`, `cmd.clear`, `cmd.reboot`, `cmd.scan` und `cmd.deepSleep` (siehe [Zustände](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). Die Zuweisung selbst ändern Sie über `content.layout`, `content.params` und `content.trigger`. Zeigt ein Tag noch den Inhalt des AP (`content.source` = `ap`), senden Trigger erst nach dem ersten Versand des Layouts: Setzen Sie nach dem Schreiben der Zuweisung `cmd.send` einmalig auf `true`, oder drücken Sie im Tag-Dialog auf **Zuweisung speichern**.

## senden an

Alle Befehle antworten mit `{ok, error?, ...}`. `help` listet alle Befehle auf. Die meisten dienen der Oberfläche. Die folgenden
sind für Skripte gedacht.

### MAC eines Tags finden

Die Befehle benötigen die MAC des Tags. `getTags` liefert alle Tags mit Alias und MAC:

```js
sendTo('openepaperlink.0', 'getTags', {}, answer => {
    const tag = answer.tags.find(t => t.alias === 'Küche');
    log(tag ? tag.mac : 'nicht gefunden');
});
```

Für jeden Tag enthält die Antwort unter anderem `mac`, `alias`, `width`, `height`, `available`, `linkAp`,
`drawingAp`, `contentState`, `sendsToday` und `lastError`, sowie die Access Points unter `aps`.

### Layout senden

```js
const mac = '<MAC of the tag>';
sendTo('openepaperlink.0', 'render', { mac, layout: 'mein-layout', params: { raum: 'Küche' } }, answer => {
    log(JSON.stringify(answer));
});
```

- `layout`: ID eines gespeicherten Layouts.
- `params`: Werte der Parameter des Layouts (optional).
- `force: true` sendet auch ohne Änderung.

Die Antwort nennt unter anderem die Übertragung (`path`: `json` oder `image`), die Größe (`bytes`) und die geschätzte Renderzeit. `skipped: 'unchanged'` bedeutet: Der Tag zeigt diesen Inhalt bereits. `queued: true` bedeutet: Eine Übertragung ist noch offen, und das Ergebnis wird danach gesendet. Jedes Senden zählt gegen das Tageslimit. Oberhalb des Tageslimits sendet `render` weiterhin geänderte Inhalte (mit einer Warnung im Log). Identische Inhalte mit `force` werden dann verworfen (`skipped: 'dailyLimit'`). `render` ändert die Zuweisung nicht: Hat der Tag Trigger, sendet der nächste das zugewiesene Layout erneut.

### Befehle an einen Tag

```js
sendTo('openepaperlink.0', 'tagCmd', { mac, cmd: 'refresh' });
```

`cmd`: `refresh`, `clear`, `reboot`, `scan` oder `deepsleep`. `reboot` und `scan` funktionieren nur für Tags, die mit einem der eingetragenen APs verknüpft sind. Befehle erreichen den Tag bei seiner nächsten Anmeldung.

### Seiten

`page` ändert die Seite eines Tags (`{ mac, page }`, eine Zahl, `"next"`, `"prev"` oder `"home"`), `setPages` speichert `content.pages`, `getPagePlan` zählt die Sendungen eines Plans. Details: [Seiten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md#from-scripts).

### LED

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#00ff00', count: 2 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Lässt die LED blinken und beendet das Blinken (ab 0.9.0). Felder und Grenzwerte finden Sie unter [LED aus Skripten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts). Ein Skript reagiert auf Tastendrücke über die unten stehenden Zustände [`events`](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#events-for-scripts).

### KI-Bild

```js
sendTo('openepaperlink.0', 'aiStatus', {}, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'aiPrompt', { layout: 'weather', element: 'picture', mac }, answer => log(answer.prompt));
sendTo('openepaperlink.0', 'aiGenerate', { layout: 'weather', element: 'picture', mac, fresh: true }, answer => {
    log(JSON.stringify(answer));
});
```

- `aiStatus`: Provider, Modell, ob ein Schlüssel gesetzt ist (nie der Schlüssel selbst), Anfragen heute, Blöcke.
- `aiPrompt`: der fertige Prompt für ein Element und einen Tag.
- `aiGenerate`: fordert jetzt ein Bild an. Das kostet Geld und zählt gegen das tägliche Anfragelimit.
- `element`: ID des KI-Bildelements (`picture` in der Bibliotheksvorlage). `layout`: ID eines gespeicherten Layouts.
- `mac` (optional) wählt die Farben des Tags. Ohne `mac` gelten Schwarz, Weiß und Rot. Der Befehl übernimmt die Parameter aus den Testwerten des Layouts, nicht aus der Zuweisung.
- `fresh: true` fordert immer neu an (kostet Geld). Ohne `fresh` kann ein vorhandenes Bild ohne neue Anfrage zurückkommen (`requested: false`). Bei Fehlern nennt `errorKind` die Art (wie in `ai.lastError`).

### Bild speichern

```js
const base64 = require('fs').readFileSync('/path/to/picture.png').toString('base64');
sendTo('openepaperlink.0', 'uploadImage', { name: 'background.png', data: base64 }, answer => {
    log(JSON.stringify(answer));
});
```

Speichert ein PNG oder JPEG (als Base64, höchstens 2 MB und 2048 Pixel pro Seite) unter `openepaperlink.0.images/uploads/`. Die Antwort enthält `adapter`, `path`, `width`, `height` und `bytes`. Damit füllen Sie ein Bild-Element aus: `adapter` in **Adapter (Dateispeicher)**, `path` in **Pfad**. Der Adapter bereinigt den Dateinamen (Umlaute ersetzt, nur Buchstaben, Ziffern, `-` und `_`, höchstens 60 Zeichen). Eine vorhandene Datei wird nie ersetzt. Das Skript-Adapter muss das Lesen einer Datei mit `fs` erlauben.

### Tag nach Name

Ab Version 0.10.0 akzeptiert jeder Befehl mit `mac` außerdem `tag`: den Namen (Alias) oder die MAC des Tags, ohne Beachtung von Groß- und Kleinschreibung. Die Suche mit `getTags` ist damit nicht mehr nötig:

```js
sendTo('openepaperlink.0', 'send', { tag: 'Kitchen' });
```

Haben zwei Tags denselben Namen, lautet die Antwort `tag name is not unique: 2 tags`; ein unbekannter Name ergibt `unknown tag Kitchen`. `mac` hat Vorrang, wenn beide Angaben gemacht werden.

### Hinweis, Tag-Bild und Blockly

`notice` zeigt einen Hinweis auf einem Tag für eine Weile an, `noticeEnd` beendet ihn, `getTagImage` liefert das Bild, das ein Tag anzeigt, als PNG-Datei, und die Blockly-Blöcke rufen diese Befehle auf. Alle drei sind unter [Hinweis, Blockly und Tag-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md) erklärt.

## Alle Befehle

„Schreibt" bedeutet: Der Befehl ändert etwas (einen Tag, ein Layout, einen AP, eine Datei). `mac` kann immer durch `tag` ersetzt werden. Die Liste entspricht der Antwort von `help`. `preview` gab es in älteren Versionen der Spezifikation, existierte aber nie: `renderPreview` rendert ein Layout für den Editor, `getTagImage` zeigt, was ein Tag anzeigt.

| Befehl                | Daten                                                                                 | Schreibzugriffe | Zweck                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `help`                | -                                                                                     | NEIN            | Liste aller Befehle                                                                                                                |
| `render`              | `{mac, layout, params?, force?, forceImage?}`                                         | Ja              | Layout rendern und an einen Tag senden                                                                                             |
| `send`                | `{mac}`                                                                               | Ja              | zugewiesenes Layout eines Tags senden (wie cmd.send)                                                                               |
| `notice`              | `{mac, text \| layout, title?, icon?, color?, params?, seconds?, led?, ignoreQuiet?}` | Ja              | Hinweis auf einem Tag für eine Weile anzeigen, danach zur Seite zurückkehren                                                       |
| `noticeEnd`           | `{mac}`                                                                               | Ja              | Hinweis eines Tags sofort beenden                                                                                                  |
| `getTagImage`         | `{mac, scale?, fresh?, data?}`                                                        | NEIN            | Bild, das der Tag anzeigt, als PNG-Datei                                                                                           |
| `page`                | `{mac, page}`                                                                         | Ja              | zu einer Seite eines Tags wechseln                                                                                                 |
| `setPages`            | `{mac, pages}`                                                                        | Ja              | Seiten eines Tags prüfen und schreiben                                                                                             |
| `getPagePlan`         | `{mac, pages?}`                                                                       | NEIN            | Seitenplan und Versand eines Tages eines Tags                                                                                      |
| `setLayout`           | `{mac, layout, params?, trigger?}`                                                    | Ja              | Layout einem Tag zuweisen                                                                                                          |
| `setAssignment`       | `{mac, source, layout?, params?, trigger?, drawingApWanted?}`                         | Ja              | Zuweisung eines Tags (Quelle, Layout, Parameter, Trigger)                                                                          |
| `tagCmd`              | `{mac, cmd}`                                                                          | Ja              | Tag-Befehl: refresh, clear, reboot, scan, deepsleep                                                                                |
| `tagCommand`          | `{mac, cmd, confirm, deleteCustom?}`                                                  | Ja              | Tag-Befehl des Dialogs, mit Bestätigung                                                                                            |
| `led`                 | `{mac, color, count?, speed?, pause?, repeats?, flash?}`                              | Ja              | LED eines Tags blinken lassen                                                                                                      |
| `ledStop`             | `{mac}`                                                                               | Ja              | Blinken der LED eines Tags beenden                                                                                                 |
| `setTagConfig`        | `{mac, alias?, contentMode?, modeConfig?, rotate?, lut?, invert?, drawingAp?}`        | Ja              | Einstellungen eines Tags                                                                                                           |
| `setTagActions`       | `{mac, ...}`                                                                          | Ja              | Tastenaktionen eines Tags                                                                                                          |
| `sendTestMessage`     | `{mac, button, message}`                                                              | Ja              | Testnachricht einer Tastenaktion                                                                                                   |
| `sendProbe`           | `{mac, forceImage?}`                                                                  | Ja              | Probe-Versand des Tag-Dialogs                                                                                                      |
| `getTags`             | -                                                                                     | NEIN            | Liste der Tags und APs                                                                                                             |
| `getTag`              | `{mac}`                                                                               | NEIN            | Details eines Tags                                                                                                                 |
| `getContentCards`     | `{mac}`                                                                               | NEIN            | Inhaltskarten eines Tags                                                                                                           |
| `getAps`              | -                                                                                     | NEIN            | Liste der APs                                                                                                                      |
| `getApConfig`         | `{ap, live?}`                                                                         | NEIN            | Einstellungen eines APs                                                                                                            |
| `setApConfig`         | `{ap, values, confirm}`                                                               | Ja              | Einstellungen eines APs ändern, mit Bestätigung                                                                                    |
| `rebootAp`            | `{ap, confirm}`                                                                       | Ja              | AP neu starten, mit Bestätigung                                                                                                    |
| `discover`            | `{aps?}`                                                                              | NEIN            | APs suchen                                                                                                                         |
| `getLayouts`          | -                                                                                     | NEIN            | Liste der Layouts                                                                                                                  |
| `listLayouts`         | -                                                                                     | NEIN            | Liste der Layouts (alter Name von getLayouts)                                                                                      |
| `getLayout`           | `{id}`                                                                                | NEIN            | Layout lesen                                                                                                                       |
| `saveLayout`          | `{layout, expectedVersion, create?}`                                                  | Ja              | Layout speichern                                                                                                                   |
| `copyLayout`          | `{id, newId, name?}`                                                                  | Ja              | Layout kopieren                                                                                                                    |
| `deleteLayout`        | `{id, confirmed}`                                                                     | Ja              | Layout löschen, mit Bestätigung                                                                                                    |
| `exportLayout`        | `{id}`                                                                                | NEIN            | Layout als Datei exportieren                                                                                                       |
| `importLayout`        | `{file}`                                                                              | Ja              | Layout-Datei importieren                                                                                                           |
| `getLibrary`          | `{size?}`                                                                             | NEIN            | Vorlagen der Bibliothek                                                                                                            |
| `copyFromLibrary`     | `{id, newId, size, name}`                                                             | Ja              | Vorlage der Bibliothek kopieren                                                                                                    |
| `getChartData`        | `{layout, params?}`                                                                   | NEIN            | Verlaufsdaten für die Editor-Vorschau                                                                                              |
| `checkQr`             | `{tag, layout, params?}`                                                              | NEIN            | wie gut lesbar die QR-Codes eines Layouts auf dem Tag sind: Module, Pixel pro Modul, Grund                                         |
| `renderPreview`       | `{layout, mac?, size?, params?}`                                                      | NEIN            | Vorschau des Editors                                                                                                               |
| `previewSetup`        | `{layout, mac?, size?, params?}`                                                      | NEIN            | Render-Einstellungen der Editor-Vorschau                                                                                           |
| `getFonts`            | -                                                                                     | NEIN            | Schriftarten auf den APs und mitgelieferte Schriftarten, mit einem Vergleich aller APs und der Layouts pro Schriftart (`overview`) |
| `getFont`             | `{name, ap?}`                                                                         | NEIN            | Schriftdatei lesen                                                                                                                 |
| `getSymbols`          | -                                                                                     | NEIN            | Liste der Symbole mit Gruppen (`groups`) und Suchbegriffen (`terms`)                                                               |
| `planFontUpload`      | `{name}`                                                                              | NEIN            | Schriftupload auf die APs planen                                                                                                   |
| `uploadFont`          | `{name, token}`                                                                       | Ja              | Schriftart auf die APs hochladen, mit Bestätigung                                                                                  |
| `uploadImage`         | `{name, data}`                                                                        | Ja              | Bild im Adapter speichern                                                                                                          |
| `getGhosts`           | -                                                                                     | NEIN            | Liste der Geistereinträge                                                                                                          |
| `removeGhosts`        | `{confirm, objects, apEntries}`                                                       | Ja              | Geistereinträge entfernen, mit Bestätigung                                                                                         |
| `getVisProjects`      | `{instance?}`                                                                         | NEIN            | Liste der VIS-Projekte                                                                                                             |
| `importVis`           | `{instance?, project, views?, templates?, dryRun?}`                                   | Ja              | VIS-Ansichten als Layouts importieren                                                                                              |
| `getNotifyInstances`  | -                                                                                     | NEIN            | Messaging-Instanzen für Tastenaktionen                                                                                             |
| `getMonitorInstances` | -                                                                                     | NEIN            | Messaging-Instanzen für Überwachungsnachrichten                                                                                    |
| `sendMonitorTest`     | `{instance?, recipient?}`                                                             | Ja              | Testnachricht der Überwachung                                                                                                      |
| `monitorSummary`      | -                                                                                     | NEIN            | Text der laufenden Vorfälle                                                                                                        |
| `monitorHint`         | -                                                                                     | NEIN            | Hinweis zum notification-manager                                                                                                   |
| `aiStatus`            | -                                                                                     | NEIN            | Zustand des KI-Bildes                                                                                                              |
| `aiPrompt`            | `{mac?, layout, element, values?}`                                                    | NEIN            | Prompt eines KI-Bildes                                                                                                             |
| `aiGenerate`          | `{mac?, layout, element, values?, fresh?}`                                            | Ja              | KI-Bild erzeugen                                                                                                                   |

## Fehler

Bei `ok: false` steht der Grund in `error`, manchmal mit einem `code`:

| Code         | Bedeutung                                                  |
| ------------ | ---------------------------------------------------------- |
| `invalid`    | Ungültige Eingabe (bei Layouts mit einer Liste `problems`) |
| `unknown`    | Tag oder AP unbekannt                                      |
| `notFound`   | Layout, Schrift oder Vorlage nicht gefunden                |
| `exists`     | Name oder ID bereits vergeben                              |
| `inUse`      | Layout ist Kacheln zugewiesen                              |
| `confirm`    | Bestätigung erforderlich                                   |
| `blocked`    | Schreiben blockiert (Sendeschutz)                          |
| `failed`     | Anderer Fehler                                             |
| `params`     | Parameter nicht verwendbar (mit einer Liste `problems`)    |
| `conflict`   | Layout wurde zwischenzeitlich anderweitig geändert         |
| `deleted`    | Layout wurde zwischenzeitlich gelöscht                     |
| `unreadable` | Gespeichertes Layout nicht lesbar                          |

`render`, `tagCmd`, `uploadImage`, `aiStatus`, `aiPrompt` und `aiGenerate` antworten ohne ein `code`, nur mit `error`.
`aiGenerate` benennt die Art des Fehlers in `errorKind`.
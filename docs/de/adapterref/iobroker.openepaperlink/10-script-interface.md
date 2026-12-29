---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Skript-Schnittstelle

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md) | Weiter:
[Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)

Skripte (zum Beispiel im Adapter `javascript`) steuern den Adapter auf zwei Wegen: über Datenpunkte und über `sendTo`.

## Datenpunkte

Am einfachsten sind die Knöpfe unter `openepaperlink.0.tags.<MAC>.cmd.*`:

```js
setState('openepaperlink.0.tags.<MAC>.cmd.send', true);
```

`cmd.send` rendert das zugewiesene Layout und sendet es, auch ohne Änderung des Inhalts. Ist der Inhalt unverändert,
schickt der Adapter nach dem Upload zusätzlich den AP-Befehl `refresh`, damit das Etikett ihn neu zeichnet, seit Version
0.8.0 auch bei Bildinhalt (Bildweg), wenn der AP `/current/<MAC>.raw` aufhebt; ohne ihn verwirft der AP ein gleiches Bild. Zeichnet der AP geänderten Inhalt genauso wie das Bild, das das Etikett zeigt (zum
Beispiel ein verdecktes Element), schickt der Adapter `refresh` 5 Sekunden, nachdem der AP das meldet. Bei Bildinhalt (Bildweg) geht
das nur, wenn der AP das gezeigte Bild unter `/current/<MAC>.raw` aufhebt (Vorschau am AP an); sonst gilt der Inhalt als
angezeigt, weil das Etikett genau dieses Bild schon zeigt. Über der
Tagesgrenze sendet `cmd.send` unveränderten Inhalt nicht. Daneben gibt es `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` und `cmd.deepSleep` (siehe [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). Die Zuweisung selbst
änderst du über `content.layout`, `content.params` und `content.trigger`. Zeigt ein Etikett noch den Inhalt des AP
(`content.source` = `ap`), senden die Auslöser erst nach der ersten Sendung des Layouts: Nach dem Schreiben der
Zuweisung einmal `cmd.send` auf `true` setzen oder im Etikett-Dialog **Zuweisung speichern**.

## sendTo

Alle Befehle antworten mit `{ok, error?, ...}`. `help` listet alle Befehle; die meisten dienen der Oberfläche. Für
Skripte gedacht sind die folgenden.

### MAC eines Etiketts finden

Die Befehle brauchen die MAC des Etiketts. `getTags` liefert alle Etiketten mit Alias und MAC:

```js
sendTo('openepaperlink.0', 'getTags', {}, answer => {
    const tag = answer.tags.find(t => t.alias === 'Küche');
    log(tag ? tag.mac : 'nicht gefunden');
});
```

Die Antwort enthält je Etikett unter anderem `mac`, `alias`, `width`, `height`, `available`, `linkAp`, `drawingAp`,
`contentState`, `sendsToday` und `lastError`, dazu die Access Points unter `aps`.

### Layout senden

```js
const mac = '<MAC des Etiketts>';
sendTo('openepaperlink.0', 'render', { mac, layout: 'mein-layout', params: { raum: 'Küche' } }, answer => {
    log(JSON.stringify(answer));
});
```

- `layout`: ID eines gespeicherten Layouts.
- `params`: Werte der Parameter des Layouts (optional).
- `force: true` sendet auch ohne Änderung.

Die Antwort nennt unter anderem den Weg (`path`: `json` oder `image`), die Größe (`bytes`) und die geschätzte
Renderzeit. `skipped: 'unchanged'` heißt: Das Etikett zeigt diesen Inhalt schon. `queued: true` heißt: Eine Übertragung
ist noch offen, das Ergebnis wird danach gesendet. Jede Sendung zählt gegen die Tagesgrenze. Über der Tagesgrenze
sendet `render` geänderten Inhalt trotzdem (mit Warnung im Log); gleicher Inhalt mit `force` entfällt dann
(`skipped: 'dailyLimit'`). `render` ändert die Zuweisung nicht: Hat das Etikett Auslöser, sendet der nächste wieder das
zugewiesene Layout.

### Befehle an ein Etikett

```js
sendTo('openepaperlink.0', 'tagCmd', { mac, cmd: 'refresh' });
```

`cmd`: `refresh`, `clear`, `reboot`, `scan` oder `deepsleep`. `reboot` und `scan` gehen nur bei Etiketten, die mit
einem der eingetragenen APs verbunden sind. Befehle erreichen das Etikett beim nächsten Check-in.

### Seiten

`page` wechselt die Seite eines Etiketts (`{ mac, page }`, Zahl, `"next"`, `"prev"` oder `"home"`), `setPages` speichert
`content.pages`, `getPagePlan` zählt die Sendungen eines Plans. Einzelheiten: [Seiten](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md#aus-skripten).

### LED

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#00ff00', count: 2 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Lässt die LED blinken und beendet das Blinken (ab 0.9.0). Felder und Grenzen stehen unter
[LED aus Skripten](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten). Auf Tastendrücke reagiert ein Skript über die Datenpunkte unter
[`events`](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#ereignisse-in-skripten).

### KI-Bild

```js
sendTo('openepaperlink.0', 'aiStatus', {}, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'aiPrompt', { layout: 'wetter', element: 'picture', mac }, answer => log(answer.prompt));
sendTo('openepaperlink.0', 'aiGenerate', { layout: 'wetter', element: 'picture', mac, fresh: true }, answer => {
    log(JSON.stringify(answer));
});
```

- `aiStatus`: Anbieter, Modell, ob ein Schlüssel gesetzt ist (nie der Schlüssel selbst), Anfragen heute, Sperren.
- `aiPrompt`: der fertige Prompt für ein Element und ein Etikett.
- `aiGenerate`: fragt jetzt ein Bild an. Kostet Geld und zählt gegen die Tagesgrenze der Anfragen.
- `element`: ID des KI-Bild-Elements (in der Bibliotheksvorlage `picture`). `layout`: ID eines gespeicherten Layouts.
- `mac` (optional) wählt die Farben des Etiketts; ohne `mac` gelten Schwarz, Weiß und Rot. Parameter nimmt der Befehl aus
  den Testwerten des Layouts, nicht aus der Zuweisung.
- `fresh: true` fragt immer neu an (kostet Geld); ohne `fresh` kann ein vorhandenes Bild ohne Anfrage zurückkommen
  (`requested: false`). Bei Fehlern nennt `errorKind` die Art (wie in `ai.lastError`).

### Bild speichern

```js
const base64 = require('fs').readFileSync('/pfad/zum/bild.png').toString('base64');
sendTo('openepaperlink.0', 'uploadImage', { name: 'hintergrund.png', data: base64 }, answer => {
    log(JSON.stringify(answer));
});
```

Speichert ein PNG oder JPEG (als Base64, höchstens 2 MB und 2048 Pixel je Seite) unter
`openepaperlink.0.images/uploads/`. Die Antwort enthält `adapter`, `path`, `width`, `height` und `bytes`; damit trägst du
das Bild in ein Bild-Element ein: `adapter` in **Adapter (Dateispeicher)**, `path` in **Pfad**. Den Dateinamen bereinigt
der Adapter (Umlaute ersetzt, nur Buchstaben, Ziffern, `-` und `_`, höchstens 60 Zeichen). Eine vorhandene Datei wird
nie ersetzt. Das Lesen einer Datei mit `fs` muss der Skript-Adapter erlauben.

### Etikett über den Namen

Ab Version 0.10.0 nimmt jeder Befehl mit `mac` auch `tag`: den Namen (Alias) oder die MAC des Etiketts, ohne Rücksicht auf
Groß- und Kleinschreibung. Die Suche mit `getTags` entfällt dann:

```js
sendTo('openepaperlink.0', 'send', { tag: 'Küche' });
```

Haben zwei Etiketten denselben Namen, lautet die Antwort `tag name is not unique: 2 tags`; ein unbekannter Name ergibt
`unknown tag Küche`. Sind beide angegeben, gilt `mac`.

### Hinweis, Etikettbild und Blockly

`notice` zeigt eine Zeit lang einen Hinweis auf einem Etikett, `noticeEnd` beendet ihn, `getTagImage` liefert das Bild, das ein
Etikett zeigt, als PNG-Datei, und die Blockly-Blöcke rufen diese Befehle auf. Alle drei erklärt
[Hinweis, Blockly und Etikettbild](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md).

## Alle Befehle

"Schreibt" heißt: Der Befehl ändert etwas (ein Etikett, ein Layout, einen AP, eine Datei). `mac` lässt sich immer durch `tag`
ersetzen. Die Liste ist dieselbe wie die Antwort von `help`. `preview` stand in älteren Fassungen der Spezifikation, gab es aber
nie: `renderPreview` rendert ein Layout für den Editor, `getTagImage` zeigt, was ein Etikett anzeigt.

| Befehl | Daten | Schreibt | Wirkung |
|---|---|---|---|
| `help` | - | nein | Liste aller Befehle `{ok, help, commands: [{command, write, summary}]}` (`supportedMessages.help`), gleich dieser Tabelle |
| `render` | `{mac, layout, params?, force?, forceImage?}` | ja | rendern und senden (Herkunft "Befehl"); ändert die Zuweisung nicht |
| `send` | `{mac}` | ja | die Zuweisung senden wie `cmd.send` (ab 0.10.0) |
| `notice` | `{mac, text \| layout, title?, icon?, color?, params?, seconds?, led?, ignoreQuiet?}` | ja | Hinweisseite (3.13), Antwort von `render` plus `{notice, seconds, replaced, truncated?, ledError?}` (ab 0.10.0) |
| `noticeEnd` | `{mac}` | ja | Hinweis sofort beenden und zurückkehren, `{ok, ended}` (ab 0.10.0) |
| `getTagImage` | `{mac, scale?, fresh?, data?}` | nein | Bild, das das Etikett nach dem letzten Transfer zeigt (vom AP gelesen), als PNG: `{file, path, url, width, height, scale, readAt, state, data?}` (ab 0.10.0) |
| `page` | `{mac, page}` | ja | Seite wechseln (Zahl, `next`, `prev`, `home`) |
| `setPages` | `{mac, pages}` | ja | `content.pages` prüfen und schreiben |
| `getPagePlan` | `{mac, pages?}` | nein | Seitenplan und Sendungen eines Tages |
| `setLayout` | `{mac, layout, params?, trigger?}` | ja | Zuweisung ändern (Layout-ID oder Objekt) |
| `setAssignment` | `{mac, source, layout?, params?, trigger?, drawingApWanted?}` | ja | Zuweisung aus der Oberfläche |
| `tagCmd` | `{mac, cmd}` | ja | `refresh`, `clear`, `reboot`, `scan`, `deepsleep` |
| `tagCommand` | `{mac, cmd, confirm, deleteCustom?}` | ja | Etikett-Befehl des Dialogs, mit Bestätigung |
| `led` | `{mac, color, count?, speed?, pause?, repeats?, flash?}` | ja | LED blinken (Felder direkt in der Nachricht) |
| `ledStop` | `{mac}` | ja | LED stoppen |
| `setTagConfig` | `{mac, alias?, contentMode?, modeConfig?, rotate?, lut?, invert?, drawingAp?}` | ja | Einstellungen des Etiketts |
| `setTagActions` | `{mac, ...}` | ja | Tastenaktionen des Etiketts |
| `sendTestMessage` | `{mac, button, message}` | ja | Testnachricht einer Tastenaktion |
| `sendProbe` | `{mac, forceImage?}` | ja | Probesendung des Etikett-Dialogs |
| `getTags` | - | nein | Etiketten und APs für Skripte und Oberfläche |
| `getTag` | `{mac}` | nein | Einzelheiten eines Etiketts |
| `getContentCards` | `{mac}` | nein | Inhaltsarten des Etiketts |
| `getAps` | - | nein | Liste der APs |
| `getApConfig` | `{ap, live?}` | nein | Einstellungen eines AP |
| `setApConfig` | `{ap, values, confirm}` | ja | Einstellungen eines AP ändern, mit Bestätigung |
| `rebootAp` | `{ap, confirm}` | ja | AP neu starten, mit Bestätigung |
| `discover` | `{aps?}` | nein | AP-Suche |
| `getLayouts` | - | nein | Liste der Layouts |
| `listLayouts` | - | nein | wie `getLayouts` (alter Name) |
| `getLayout` | `{id}` | nein | Layout lesen |
| `saveLayout` | `{layout, expectedVersion, create?}` | ja | Layout speichern (Versionszähler) |
| `copyLayout` | `{id, newId, name?}` | ja | Layout kopieren |
| `deleteLayout` | `{id, confirmed}` | ja | Layout löschen, nur bestätigt |
| `exportLayout` | `{id}` | nein | Layout als Datei (3.13) |
| `importLayout` | `{file}` | ja | Layout-Datei importieren |
| `getLibrary` | `{size?}` | nein | Vorlagen der Bibliothek |
| `copyFromLibrary` | `{id, newId, size, name}` | ja | Vorlage der Bibliothek kopieren |
| `getChartData` | `{layout, params?}` | nein | Verlaufsdaten der Editor-Vorschau |
| `checkQr` | `{tag, layout, params?}` | nein | Lesbarkeit der QR-Codes eines Layouts am Etikett: Module, Pixel je Modul, Grund |
| `renderPreview` | `{layout, mac?, size?, params?}` | nein | Vorschau des Editors (nur rendern, Bild und Ampel zurück) |
| `previewSetup` | `{layout, mac?, size?, params?}` | nein | Render-Einstellungen der Editor-Vorschau |
| `getFonts` | - | nein | Schriften auf den APs und im Paket, mit Vergleich aller APs und den Layouts je Schrift (`overview`) |
| `getFont` | `{name, ap?}` | nein | Schriftdatei lesen |
| `getSymbols` | - | nein | Liste der Symbole mit Gruppen (`groups`) und Suchwörtern (`terms`) |
| `planFontUpload` | `{name}` | nein | Schrift-Upload planen |
| `uploadFont` | `{name, token}` | ja | Schrift auf die APs laden, nur bestätigt |
| `uploadImage` | `{name, data}` | ja | Bild (PNG, JPEG als Base64) im Adapter ablegen |
| `getGhosts` | - | nein | Geister-Einträge |
| `removeGhosts` | `{confirm, objects, apEntries}` | ja | Geister-Einträge entfernen, nur bestätigt |
| `getVisProjects` | `{instance?}` | nein | VIS-1-Projekte auflisten (3.16) |
| `importVis` | `{instance?, project, views?, templates?, dryRun?}` | ja | VIS-Ansichten als Startlayouts importieren (3.16) |
| `getNotifyInstances` | - | nein | Melder-Instanzen für Tastenaktionen |
| `getMonitorInstances` | - | nein | Melder-Instanzen als Liste `{label, value}` (Abschnitt "Meldungen", 3.14.8) |
| `sendMonitorTest` | `{instance?, recipient?}` | ja | Testnachricht der Überwachung, ohne Angaben mit den gespeicherten Werten; Antwort `{result}` oder `{error}` |
| `monitorSummary` | - | nein | Text "Laufende Vorfälle" |
| `monitorHint` | - | nein | Hinweis zu `notification-manager` (leer ohne dessen Instanz) |
| `aiStatus` | - | nein | Zustand des KI-Bildes |
| `aiPrompt` | `{mac?, layout, element, values?}` | nein | Prompt eines KI-Bildes |
| `aiGenerate` | `{mac?, layout, element, values?, fresh?}` | ja | KI-Bild jetzt anfordern |

## Fehler

Bei `ok: false` steht der Grund in `error`, manchmal mit einem `code`:

| code | Bedeutung |
|---|---|
| `invalid` | Eingabe ungültig (bei Layouts mit Liste `problems`) |
| `unknown` | Etikett oder AP unbekannt |
| `notFound` | Layout, Schrift oder Vorlage nicht gefunden |
| `exists` | Name oder ID schon vergeben |
| `inUse` | Layout ist Etiketten zugewiesen |
| `confirm` | Bestätigung nötig |
| `blocked` | Schreiben gesperrt (Sendesperre) |
| `failed` | sonstiger Fehler |
| `params` | Parameter nicht verwendbar (mit Liste `problems`) |
| `conflict` | Layout wurde inzwischen anderswo geändert |
| `deleted` | Layout wurde inzwischen gelöscht |
| `unreadable` | gespeichertes Layout nicht lesbar |

`render`, `tagCmd`, `uploadImage`, `aiStatus`, `aiPrompt` und `aiGenerate` antworten ohne `code`, nur mit `error`;
`aiGenerate` nennt die Fehlerart in `errorKind`.
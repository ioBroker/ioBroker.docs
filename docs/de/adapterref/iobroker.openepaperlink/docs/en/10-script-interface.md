---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md
title: Skript-Oberfläche
hash: 6M7YRTlvfnKTOeGZHgCCSw+POeOURiuC+498BJuLy2k=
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

`cmd.send` rendert das zugewiesene Layout und sendet es, auch ohne Änderung des Inhalts. Außerdem gibt es `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` und `cmd.deepSleep` (siehe [Zustände](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). Die Zuweisung selbst ändern Sie
über `content.layout`, `content.params` und `content.trigger`. Zeigt ein Tag noch den Inhalt des AP
(`content.source` = `ap`), senden Trigger erst nach dem ersten Senden des Layouts: Setzen Sie nach dem Schreiben der Zuweisung
`cmd.send` einmal auf `true`, oder drücken Sie im Tag-Dialog auf **Zuweisung speichern**.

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
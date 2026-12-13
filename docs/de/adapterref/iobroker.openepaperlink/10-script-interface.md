---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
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

`cmd.send` rendert das zugewiesene Layout und sendet es, auch ohne Änderung des Inhalts. Daneben gibt es `cmd.refresh`,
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
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Hinweis, Blockly und Etikettbild

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Seiten](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md) | Weiter:
[QR-Code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md)

Ab Version 0.10.0 kann ein Skript einen kurzen Hinweis auf einem Etikett zeigen, eigene Blockly-Blöcke nutzen und das Bild
abfragen, das ein Etikett zeigt.

## Hinweis

Ein Hinweis ist eine Seite, die der Adapter eine Zeit lang zeigt, zum Beispiel "Es hat an der Tür geklingelt", wenn die
Türklingel läutet. Danach kehrt das Etikett zu der Seite zurück, die es ohne den Hinweis zeigen würde. Der Adapter baut den
Hinweis in der Größe, den Farben und der Montage des Etiketts: eine Kopfzeile mit dem Titel, ein Symbol und der Text. Ein
Text, der auch in der kleinsten Schriftgröße nicht passt, endet mit `...`.

![Hinweise in 296x128, 128x296 (gedreht), 400x300 und 640x384](../../docs/images/de/notice.png)

### Hinweis zeigen

```js
sendTo('openepaperlink.0', 'notice', { tag: 'Flur', text: 'Es hat an der Tür geklingelt', icon: 'doorbell', led: true }, answer => {
    log(JSON.stringify(answer));
});
```

| Feld | Bedeutung | Vorgabe |
|---|---|---|
| `tag` oder `mac` | Name (Alias) oder MAC des Etiketts | Pflicht |
| `text` | Text des Hinweises, 1 bis 200 Zeichen | Pflicht, außer bei `layout` |
| `title` | Titel in der Kopfzeile, höchstens 60 Zeichen | "Hinweis" in der Systemsprache |
| `icon` | Symbol aus den mitgelieferten MDI-Symbolen, zum Beispiel `doorbell`, `washing-machine`, `alert` (Liste im Editor unter **Symbol**) | kein Symbol |
| `color` | Farbe des Symbols: `accent` (rot oder gelb, je nach Etikett) oder `black` | `accent` |
| `layout`, `params` | Ein eigenes Layout mit Parametern statt des Textes (wie bei `render`) | |
| `seconds` | Mindestdauer des Hinweises: 10 bis 86400, oder 0 bis zu einem Tastendruck oder `noticeEnd` (höchstens 24 Stunden) | 120 |
| `led` | `true` lässt die LED in der Akzentfarbe blinken, oder ein LED-Muster wie bei `led` ([LED aus Skripten](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten)) | keine LED |
| `ignoreQuiet` | Hinweis auch in der Ruhezeit des Etiketts zeigen | `false` |

Die Antwort ist die von `render`, dazu `notice` (`true`), `seconds`, `replaced` (ein älterer Hinweis war
zu sehen und wurde ersetzt) und `truncated` (der Text wurde gekürzt). Ohne Skript schreibst du den Text in `tags.<MAC>.cmd.notice`: einfacher Text
zeigt einen Hinweis mit den Vorgaben, ein Text, der mit `{` beginnt, gilt als JSON mit den Feldern oben, ein leerer Text beendet
den Hinweis. Fehler an diesem Datenpunkt landen in `content.lastError` und als Warnung im Log.

### Wie lange ein Hinweis bleibt

Das Etikett holt den Hinweis bei seinem nächsten Check-in. Erst dann beginnt die Zeit aus `seconds`; der Hinweis bleibt also
mindestens so lange. Holt das Etikett den Hinweis nicht binnen 10 Minuten, verfällt er, und das Etikett bekommt seine Seite
zurück. Ein Hinweis, der in der Schlafzeit des AP enden würde, endet eine Minute vor deren Beginn.

Solange ein Hinweis zu sehen ist:

- Auslöser, der Plan der Seiten und die Rückkehr zur Seite des Plans warten. Sie gehen nicht verloren: Endet der Hinweis,
  zeigt das Etikett die Seite, die dann fällig ist.
- Ein **Tastendruck** quittiert den Hinweis. Eine Taste für Seiten blättert danach wie immer.
- `render`, `send`, `cmd.send`, **Probe senden** und Seitenbefehle beenden den Hinweis, wenn sie ihren eigenen Inhalt senden.
- Eine neue Zuweisung (`setAssignment`, `setLayout`, Block "Layout zuweisen", `content.layout`) beendet den Hinweis nicht. Die
  Rückkehr zeigt dann die neue Zuweisung.
- Ein zweiter Hinweis ersetzt den ersten.

Die Rückkehr ist eine Sendung wie ein Befehl: Sie geht auch über die Tagesgrenze des Etiketts hinaus. Scheitert sie (AP offline,
Schlafzeit des AP), versucht der Adapter es erneut, sobald der AP wieder da ist, am Ende der Schlafzeit oder alle 5 Minuten, und
schreibt eine Warnung.

### Grenzen

Der Adapter lehnt einen Hinweis ab (Antwort `ok: false` mit dem Grund) und holt ihn nicht nach:

- in der Ruhezeit des Etiketts (`quiet time until 06:00`), außer mit `ignoreQuiet`;
- über **Hinweise je Etikett und Tag** (Instanzeinstellungen, Reiter **Schutzgrenzen**, Vorgabe 10, 0 schaltet Hinweise ab):
  `notice limit of 10 reached today`;
- wenn der AP offline ist, in der Schlafzeit des AP oder wenn das Etikett nicht erreichbar ist;
- wenn das Etikett Inhalt des AP zeigt (`notice needs content source "layout"`);
- wenn das Etikett kein Layout hat, zu dem es zurückkehren kann (`assigned layout <id> does not exist`, `notice needs an assigned layout to return to`).

Jeder Hinweis kostet zwei Sendungen: den Hinweis und die Rückkehr. Mit der Vorgabe von 10 Hinweisen kostet ein Skriptfehler also
höchstens 20 Sendungen am Tag.

**LED:** Das Etikett holt das LED-Muster beim Check-in nach dem Bild; die LED blinkt also kurz nach dem Erscheinen des Hinweises.
Solange ein Muster wartet, hält der Adapter Bilder bis zu 2 Minuten zurück; die Rückkehr eines kurzen Hinweises kann deshalb etwas
später kommen.

### Datenpunkte

| Datenpunkt | Bedeutung |
|---|---|
| `tags.<MAC>.cmd.notice` | Hinweis zeigen (Text oder JSON), leerer Text beendet ihn |
| `tags.<MAC>.content.notice` | Laufender Hinweis als JSON (`state`, `since`, `until`, `title`, `text` oder `layout`), leer ohne Hinweis |
| `tags.<MAC>.content.noticesToday` | Hinweise heute |

Ein laufender Hinweis übersteht einen Neustart des Adapters. Zurück auf 0.9.0: vorher die Hinweise mit `noticeEnd` beenden; 0.9.0
kennt sie nicht, die neuen Datenpunkte bleiben ohne Funktion.

## Blockly

Der Adapter bringt acht Blöcke für den Blockly-Editor des Adapters `javascript` mit. Sie stehen in der Kategorie **sendTo**:

![Blöcke des Adapters in der Kategorie sendTo](../../docs/images/de/blockly-blocks.png)

| Block | Befehl |
|---|---|
| Hinweis zeigen | `notice` |
| Hinweis beenden | `noticeEnd` |
| Seite wechseln | `page` (nächste, vorige, Seite des Plans oder eine Nummer) |
| Etikett senden | `send`, mit Layout `render` |
| Layout zuweisen | `setAssignment`, der Auslöser bleibt |
| LED blinken | `led` |
| Etikett-Befehl | `tagCmd` |
| Etikettbild holen | `getTagImage`, legt den Dateipfad in eine Variable und führt dann die Blöcke unter "dann" aus |

Jeder Block nimmt das Etikett über Namen oder MAC und wählt die Instanz. Parameter sind ein JSON-Text wie `{"room":"Küche"}`; ist er
kein gültiges JSON, schreibt der Block eine Warnung und sendet nichts. Fehler des Adapters (zum Beispiel "unknown tag") erscheinen als
Warnung im Log des Skripts. Die Blöcke erscheinen nach der Installation des Adapters; den Skript-Editor dafür einmal neu laden.
Skripte mit diesen Blöcken zeigen unter Versionen vor 0.10.0 unbekannte Blöcke.

## Etikettbild

`getTagImage` liefert das Bild, das ein Etikett zeigt, als PNG-Datei: das Bild, das der Adapter nach der letzten Übertragung vom AP
liest, nicht die Vorschau des Adapters. Es zeigt also auch Inhalte des AP.
[QR-Codes](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wo-das-passwort-steht) sind darin verdeckt.

```js
sendTo('openepaperlink.0', 'getTagImage', { tag: 'Küche', scale: 3 }, answer => {
    if (answer.ok) {
        sendTo('telegram.0', 'send', { text: answer.path, caption: answer.name });
    }
});
```

| Feld | Bedeutung | Vorgabe |
|---|---|---|
| `tag` oder `mac` | Name (Alias) oder MAC des Etiketts | Pflicht |
| `scale` | 1- bis 4-fache Pixel des Etiketts (ohne Glättung); die lange Seite hat höchstens 2048 Pixel | 2 |
| `fresh` | Das Bild vorher neu vom AP lesen | `false` |
| `data` | Das PNG zusätzlich als Base64 in `data` zurückgeben | `false` |

Die Antwort enthält `width`, `height`, `scale`, `readAt` (wann das Bild vom AP gelesen wurde), `state` (`content.state`; `sent` oder
`waiting` heißt: ein neues Bild ist unterwegs), `path` (Datei auf dem ioBroker-Host, für Melder auf demselben Host), `file`
(`iobfile://...`, für Melder, die den Dateispeicher lesen) und `url`. Gibt es noch kein Bild, lautet die Antwort
`no image of this tag yet`.

**Datenschutz:** Ein Bild, das ein Melder verschickt, verlässt das Haus und kann Privates zeigen (Kalender, Namen, wer zu Hause ist).

## Beispiele

| Skript | Was es tut |
|---|---|
| `oepl-notice-doorbell` | Türklingel läutet: Hinweis mit Symbol und LED, höchstens einer je Minute |
| `oepl-notice-washer` | Leistung der Waschmaschine nach einem Lauf 3 Minuten unter 3 W: Hinweis bis zu einem Tastendruck |
| `oepl-telegram-image` | Telegram-Frage "/bild Küche" oder "Was zeigt Küche?": der Bot antwortet mit dem Bild |

Die Skripte liegen in [`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts),
je als JavaScript und als Blockly (Import wie unter [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md#vor-dem-ersten-beispiel)). Das Telegram-Beispiel
antwortet nur auf private Nachrichten der Benutzer-IDs in `allowedUserIds` (in Blockly der Block "setze allowedUserIds"); mit leerer Liste antwortet es
niemandem. Deine ID steht nach einer Nachricht an den Bot in `telegram.0.communicate.requestUserId`, siehe
[Telegram: wer schreiben darf](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md#telegram-wer-schreiben-darf).
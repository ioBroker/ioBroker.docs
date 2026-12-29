---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md
title: Hinweis, Blockly und Tag-Bild
hash: ExnMiHNJs0fBC8qPjNkaO2W/GfBIXSDwbdS7deTR5bQ=
---
# Hinweis, Blockly und Tag-Bild

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorherige: [Seiten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md) | Nächste:
[QR-Code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)

Ab Version 0.10.0 kann ein Skript einen kurzen Hinweis auf einem Tag anzeigen, eigene Blockly-Bausteine verwenden und das Bild abfragen, das ein Tag anzeigt.

## Beachten

Ein Hinweis ist eine Seite, die der Adapter für eine Weile anzeigt, zum Beispiel "Jemand steht an der Tür", wenn die Türklingel läutet. Danach kehrt das Tag zu der Seite zurück, die es ohne den Hinweis anzeigen würde. Der Adapter baut den Hinweis in der Größe, den Farben und der Montageart des Tags auf: eine Kopfzeile mit dem Titel, ein Symbol und den Text. Ein Text, der selbst in der kleinsten Schriftgröße nicht passt, endet mit `...`.

![Hinweise in 296x128, 128x296 (gedreht), 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/notice.png)

### Hinweis anzeigen

```js
sendTo('openepaperlink.0', 'notice', { tag: 'Hall', text: 'Someone is at the door', icon: 'doorbell', led: true }, answer => {
    log(JSON.stringify(answer));
});
```

| Feld               | Bedeutung                                                                                                                                                                                      | Standard                             |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `tag` oder `mac`   | Name (Alias) oder MAC des Tags                                                                                                                                                                 | erforderlich                         |
| `text`             | Text des Hinweises, 1 bis 200 Zeichen                                                                                                                                                          | erforderlich, außer `layout`         |
| `title`            | Titel in der Kopfzeile, höchstens 60 Zeichen                                                                                                                                                   | "Hinweis" in der Sprache des Systems |
| `icon`             | Symbol aus den mitgelieferten MDI-Symbolen, zum Beispiel `doorbell`, `washing-machine`, `alert` (Liste im Editor unter **Symbol**)                                                             | kein Symbol                          |
| `color`            | Farbe des Symbols: `accent` (Rot oder Gelb, je nach Tag) oder `black`                                                                                                                          | `accent`                             |
| `layout`, `params` | Ein eigenes Layout mit Parametern anstelle des Textes (wie `render`)                                                                                                                           |                                      |
| `seconds`          | Mindestdauer, die der Hinweis angezeigt bleibt: 10 bis 86400, oder 0 bis zu einem Tastendruck oder `noticeEnd` (höchstens 24 Stunden)                                                          | 120                                  |
| `led`              | `true` lässt die LED in der Akzentfarbe blinken, oder ein LED-Muster wie `led` ([LED aus Skripten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts)) | keine LED                            |
| `ignoreQuiet`      | Den Hinweis auch in der Ruhezeit des Tags anzeigen                                                                                                                                             | `false`                              |

Die Antwort ist die von `render` plus `notice` (`true`), `seconds`, `replaced` (ein älterer Hinweis war sichtbar und wurde ersetzt) und `truncated` (der Text wurde gekürzt). Ohne Skript schreiben Sie den Text in `tags.<MAC>.cmd.notice`: Reiner Text zeigt einen Hinweis mit den Standardwerten an, ein Text, der mit `{` beginnt, wird wie die Felder oben als JSON gelesen, ein leerer Text beendet den Hinweis. Fehler dieses Zustands landen in `content.lastError` und als Warnung im Log.

### Wie lange ein Hinweis angezeigt bleibt

Das Tag holt den Hinweis bei seinem nächsten Check-in ab. Die Zeit in `seconds` beginnt dann, sodass der Hinweis mindestens so lange angezeigt bleibt. Holt das Tag den Hinweis nicht innerhalb von 10 Minuten ab, wird er verworfen und das Tag erhält wieder seine Seite. Ein Hinweis, der in der Schlafzeit des AP enden würde, endet eine Minute früher.

Solange ein Hinweis angezeigt wird:

- Trigger, der Seitenplan und die Rückkehr zur Seite des Plans warten. Sie gehen nicht verloren: Wenn der Hinweis endet, zeigt das Tag die Seite, die dann fällig ist.
- Ein **Tastendruck** bestätigt den Hinweis. Eine Taste für Seiten wechselt danach die Seite wie gewohnt.
- `render`, `send`, `cmd.send`, **Testsendung** und Seitenbefehle beenden den Hinweis, wenn sie ihren eigenen Inhalt senden.
- Eine neue Zuweisung (`setAssignment`, `setLayout`, Baustein "assign layout", `content.layout`) beendet den Hinweis nicht. Die Rückkehr zeigt dann die neue Zuweisung.
- Ein zweiter Hinweis ersetzt den ersten.

Die Rückkehr ist ein Versand wie ein Befehl: Sie geht auch über das Tageslimit des Tags hinaus. Schlägt sie fehl (AP offline, Schlafzeit des AP), versucht der Adapter es erneut, wenn der AP wieder erreichbar ist, am Ende der Schlafzeit oder alle 5 Minuten, und schreibt eine Warnung.

### Grenzen

Der Adapter lehnt einen Hinweis ab (Antwort `ok: false` mit dem Grund) und holt ihn nicht nach:

- in der Ruhezeit des Tags (`quiet time until 06:00`), außer `ignoreQuiet`;
- über **Hinweise pro Tag-Gerät und Tag** (Instanzeinstellungen, Reiter **Schutzgrenzen**, Standard 10, 0 schaltet Hinweise aus): `notice limit of 10 reached today`;
- wenn der AP offline ist, in der Schlafzeit des AP oder wenn das Tag nicht erreichbar ist;
- wenn das Tag Inhalte des AP anzeigt (`notice needs content source "layout"`);
- wenn das Tag kein Layout hat, zu dem es zurückkehren kann (`assigned layout <id> does not exist`, `notice needs an assigned layout to return to`).

Jeder Hinweis kostet zwei Versendungen: den Hinweis und die Rückkehr. Bei dem Standard von 10 Hinweisen kann ein Skriptfehler daher höchstens 20 Versendungen pro Tag kosten.

**LED:** Das Tag übernimmt das LED-Muster beim Check-in nach dem Bild, sodass die LED kurz nach dem Erscheinen des Hinweises blinkt. Solange ein Muster wartet, hält der Adapter Bilder bis zu 2 Minuten zurück, sodass die Rückkehr eines kurzen Hinweises etwas später kommen kann.

### Staaten

| Zustand                           | Bedeutung                                                                                                |
| --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `tags.<MAC>.cmd.notice`           | Hinweis anzeigen (Text oder JSON), leerer Text beendet ihn                                               |
| `tags.<MAC>.content.notice`       | Laufender Hinweis als JSON (`state`, `since`, `until`, `title`, `text` oder `layout`), leer ohne Hinweis |
| `tags.<MAC>.content.noticesToday` | Hinweise heute                                                                                           |

Der Adapter behält einen laufenden Hinweis über einen Neustart hinweg bei. Bei einer Rückkehr zu 0.9.0: Beenden Sie die Hinweise zuerst mit `noticeEnd`; 0.9.0 kennt sie nicht, die neuen Datenpunkte bleiben ohne Funktion.

## Blockly

Der Adapter bringt acht Bausteine für den Blockly-Editor des Adapters `javascript` mit. Sie befinden sich in der Kategorie **sendTo**:

![Bausteine des Adapters in der Kategorie sendTo](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/blockly-blocks.png)

| Block              | Befehl                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| Hinweis anzeigen   | `notice`                                                                                               |
| Hinweis beenden    | `noticeEnd`                                                                                            |
| Seite wechseln     | `page` (nächste, vorherige, Seite des Plans oder eine Nummer)                                          |
| Tag senden         | `send`, mit einem Layout `render`                                                                      |
| Layout zuweisen    | `setAssignment`, der Trigger bleibt                                                                    |
| LED blinken lassen | `led`                                                                                                  |
| Tag-Befehl         | `tagCmd`                                                                                               |
| Tag-Bild abrufen   | `getTagImage`, speichert den Dateipfad in einer Variablen und führt danach die Blöcke unter "then" aus |

Jeder Block nimmt den Tag über Namen oder MAC entgegen und wählt die Instanz aus. Die Parameter sind ein JSON-Text wie `{"room":"Kitchen"}`; ist er kein gültiges JSON, schreibt der Block eine Warnung und sendet nichts. Fehler des Adapters (zum Beispiel "unknown tag") erscheinen als Warnung im Log des Skripts. Die Blöcke erscheinen nach der Installation des Adapters; laden Sie den Skripteditor einmal neu. Skripte mit diesen Blöcken zeigen bei Versionen vor 0.10.0 unbekannte Blöcke an.

## Tag-Bild

`getTagImage` gibt das Bild, das ein Tag anzeigt, als PNG-Datei zurück: das Bild, das der Adapter nach der letzten
Übertragung aus dem AP liest, nicht die Vorschau des Adapters. Daher zeigt es auch Inhalte des AP.
[QR-Codes](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#where-the-password-is) werden darin behandelt.

```js
sendTo('openepaperlink.0', 'getTagImage', { tag: 'Kitchen', scale: 3 }, answer => {
    if (answer.ok) {
        sendTo('telegram.0', 'send', { text: answer.path, caption: answer.name });
    }
});
```

| Feld             | Bedeutung                                                                                    | Standard     |
| ---------------- | -------------------------------------------------------------------------------------------- | ------------ |
| `tag` oder `mac` | Name (Alias) oder MAC des Tags                                                               | erforderlich |
| `scale`          | 1- bis 4-fache Pixelgröße des Tags (ohne Glättung); die lange Seite hat höchstens 2048 Pixel | 2            |
| `fresh`          | Bild zuerst erneut vom AP lesen                                                              | `false`      |
| `data`           | PNG zusätzlich als Base64 in `data` zurückgeben                                              | `false`      |

Die Antwort enthält `width`, `height`, `scale`, `readAt` (wenn das Bild vom AP gelesen wurde), `state` (`content.state`; `sent` oder `waiting` bedeutet: ein neues Bild ist unterwegs), `path` (Datei auf dem ioBroker-Host, für Messaging-Adapter auf demselben Host), `file` (`iobfile://...`, für Messaging-Adapter, die den Dateispeicher lesen) und `url`. Ohne bisher vorhandenes Bild lautet die Antwort `no image of this tag yet`.

**Datenschutz:** Ein Bild, das ein Messaging-Adapter versendet, verlässt das Haus und kann private Dinge zeigen (Kalender, Namen, wer zu Hause ist).

## Beispiele

| Skript                 | Was es tut                                                                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| `oepl-notice-doorbell` | Türklingel ertönt: Benachrichtigung mit Symbol und LED, höchstens eine pro Minute                        |
| `oepl-notice-washer`   | Leistung der Waschmaschine unter 3 W für 3 Minuten nach einem Lauf: Benachrichtigung bis zum Tastendruck |
| `oepl-telegram-image`  | Telegram-Frage "/image Kitchen" oder "What does Kitchen show?": Der Bot antwortet mit dem Bild           |

Die Skripte liegen in [`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts), jeweils als JavaScript und als Blockly (Import wie in [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md#before-the-first-example)). Das Telegram-Beispiel antwortet nur auf private Nachrichten von den Benutzer-IDs in `allowedUserIds` (in Blockly über den Block "set allowedUserIds"); bei einer leeren Liste antwortet es niemandem. Ihre ID finden Sie in `telegram.0.communicate.requestUserId` nach einer Nachricht an den Bot, siehe [Telegram: Wer darf schreiben](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md#telegram-who-may-write).
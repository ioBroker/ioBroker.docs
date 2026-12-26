---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md
title: sendTo-API für ioBroker.google-spreadsheet
hash: +pw7uiUYRfuOot1aoQoL9W2rdVTkImQPVnrNvp4uJOo=
---
# sendTo-API für ioBroker.google-spreadsheet

Dieses Dokument beschreibt die `sendTo` API für den ioBroker-Adapter **Google Tabellen** . Die API verwendet die `command` Parameter zur Unterscheidung verschiedener Tabellenkalkulationsoperationen. Jeder Befehl erwartet eine spezifische Nutzlast. Die Rückruffunktion ist optional und kann verwendet werden, um das Ergebnis der Operation zu erhalten.

## Verwendung

```js
sendTo('google-spreadsheet.<instance>', <command>, <message>[, callback]);
```

- `<instance>` Die Instanznummer Ihres Adapters (z. B. `0`)
- `<command>` Einer der unten aufgeführten unterstützten Befehle.
- `<message>` Ein Objekt mit den erforderlichen Parametern für den Befehl
- `[callback]` (optional): Funktion zur Verarbeitung des Ergebnisses

## Unterstützte Befehle

| Befehl           | Beschreibung                                             | Parameter                             | Rückruffunktion bei Erfolg                                               |
| ---------------- | -------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------ |
| `append`         | Eine Zeile an ein Tabellenblatt anhängen                 | `sheet`, `values`, `alias?`           | `'Message received'`                                                     |
| `deleteRows`     | Zeilen aus einem Tabellenblatt löschen                   | `sheet`, `start`, `end`, `alias?`     | `'Message received'`                                                     |
| `createSheet`    | Neues Tabellenblatt erstellen                            | `sheet`, `alias?`                     | `'Message received'`                                                     |
| `deleteSheet`    | Löschen Sie ein Blatt                                    | `sheet`, `alias?`                     | `'Message received'`                                                     |
| `deleteSheets`   | Mehrere Tabellenblätter löschen                          | `sheets`, `alias?`                    | `'Message received'`                                                     |
| `duplicateSheet` | Ein Blatt duplizieren                                    | `source`, `target`, `index`, `alias?` | `'Message received'`                                                     |
| `getLastRow`     | Ermitteln Sie die Nummer der letzten nicht leeren Zeile. | `sheet`, `alias?`                     | Die Zeilennummer (`0`, wenn das Tabellenblatt leer ist)                  |
| `writeCell`      | In eine einzelne Zelle schreiben                         | `sheet`, `cell`, `value`, `alias?`    | `'Message received'`                                                     |
| `writeCells`     | In mehrere Zellen schreiben                              | `cells`, `alias?`                     | `'Message received'`                                                     |
| `readCell`       | Eine einzelne Zelle lesen                                | `sheet`, `cell`, `alias?`             | Der Zellwert selbst                                                      |
| `readRange`      | Lesen Sie einen rechteckigen Bereich                     | `sheet`, `range`, `alias?`            | Ein zweidimensionales Array mit Werten (`[]`, wenn der Bereich leer ist) |
| `writeRange`     | Schreibe einen rechteckigen Bereich                      | `sheet`, `range`, `values`, `alias?`  | `'Message received'`                                                     |
| `clearRange`     | Rechteckigen Bereich freiräumen                          | `sheet`, `range`, `alias?`            | `'Message received'`                                                     |
| `setCellFormat`  | Formatierung für einen Bereich festlegen                 | `sheet`, `range`, `format`, `alias?`  | `'Message received'`                                                     |
| `createChart`    | Erstellen Sie ein Diagramm                               | `sheet`, `chart`, `alias?`            | `'Message received'`                                                     |
| `updateChart`    | Aktualisieren Sie ein bestehendes Diagramm               | `sheet`, `chartId`, `chart`, `alias?` | `'Message received'`                                                     |
| `upload`         | Eine lokale Datei in Google Drive hochladen              | `source`, `target`, `parentFolder`    | `'Message received'`                                                     |
| `help`           | Alle Befehle für KI-Agenten beschreiben                  | keine (`{}`)                          | `{ help, commands }`                                                     |

Bei einem Fehler ruft jeder Befehl den Callback mit `{ error: string, code?: number }` auf. `code` ist der HTTP-Statuscode der Google-API, sofern verfügbar.

### Wiederholungen

Vorübergehende Google-Fehler (HTTP 429, 500, 502, 503, 504) werden mit exponentiellem Backoff und Jitter wiederholt; `Retry-After` wird berücksichtigt.

- **Mit Callback** (der Aufrufer wartet auf das Ergebnis): höchstens ein Wiederholungsversuch nach etwa 0,5 s; verlangt Google eine längere Pause, wird der Fehler sofort zurückgegeben.
- **Ohne Callback** (Fire-and-forget): bis zu 5 Versuche mit Wartezeiten von etwa 1 s, 2 s, 4 s und 8 s (insgesamt bis zu 90 s).

### Ergebnisdetails

- Befehle, die keine Daten zurückgeben, rufen die Rückruffunktion bei Erfolg mit der Zeichenkette `'Message received'` auf.
- `readCell` gibt den rohen Zellwert zurück (zum Beispiel `'Hello'` oder `'42'`), nicht ein Objekt. Eine leere Zelle wird als Fehler gemeldet: `{ error: 'No data found' }`.
- `readRange` gibt die Werte als zweidimensionales Array zurück (`[['a', 'b'], ['c', 'd']]`), nicht in einem Objekt verpackt.
- `getLastRow` gibt die Zeilennummer als Zahl zurück.
- `help` gibt `{ help, commands }` zurück: eine Textbeschreibung aller Befehle für KI-Agenten und eine Liste `{ command, write }` aller Befehle.
- Fehler werden immer an dieselbe Rückruffunktion wie bei `{ error: string }` gesendet. Prüfen Sie auf `result.error`, bevor Sie das Ergebnis verwenden.

```js
sendTo('google-spreadsheet.0', 'readCell', { sheet: 'Sheet1', cell: 'A1' }, result => {
    if (result && result.error) {
        console.error(result.error);
        return;
    }
    console.log('Cell value:', result);
});
```

### Parameterdetails

- `alias` ist optional und bezieht sich auf den Alias einer Tabelle in der Instanzkonfiguration. Wird es weggelassen, wird die als Standard markierte Tabelle verwendet. Hat keine Tabelle den angegebenen Alias, protokolliert der Adapter eine Warnung und verwendet die Standardtabelle.
- `sheet` ist der Name des Reiters (Tabellenblatts) innerhalb der Tabelle.
- `cell` muss eine einzelne Zelle in A1-Notation sein, etwa `A1` oder `AB12`. Ein Tabellenblatt-Präfix (`Sheet1!A1`) wird abgelehnt; verwenden Sie stattdessen `sheet` für den Namen des Tabellenblatts.
- Für `writeCells`, `cells` ist ein Array von Objekten: `{ sheet, cell, value }` Die

### Veraltete Parameternamen

Ältere Versionen verwendeten andere Parameternamen. Sie werden noch akzeptiert, neue Skripte sollten jedoch die aktuellen Namen verwenden.

| Aktueller Name | Veralteter Name | Befehle                                                                                     |
| -------------- | --------------- | ------------------------------------------------------------------------------------------- |
| `sheet`        | `sheetName`     | alle Befehle, die ein Tabellenblatt entgegennehmen, und die Einträge von `writeCells.cells` |
| `values`       | `data`          | `append`, `writeRange`                                                                      |
| `value`        | `data`          | `writeCell` und die Einträge von `writeCells.cells`                                         |
| `range`        | `cellRange`     | `readRange`, `writeRange`, `clearRange`, `setCellFormat`                                    |
| `sheets`       | `sheetNames`    | `deleteSheets`                                                                              |
| `chartId`      | `id`            | `updateChart`                                                                               |

`createSheet` und `deleteSheet` akzeptieren den Tabellenblattnamen auch als einfache Textnachricht, und `deleteSheets` akzeptiert zusätzlich ein einfaches Array. Beide Formen protokollieren eine Warnung zur Veralterung.

## Beispiel

```js
// Read a cell (with callback)
sendTo('google-spreadsheet.0', 'readCell', { sheet: 'Sheet1', cell: 'A1' }, result => {
    console.log('Cell value:', result);
});

// Write to a cell (with callback)
sendTo('google-spreadsheet.0', 'writeCell', { sheet: 'Sheet1', cell: 'A1', value: 'Hello' }, result => {
    console.log('Write result:', result);
});

// Write to a cell (without callback)
sendTo('google-spreadsheet.0', 'writeCell', { sheet: 'Sheet1', cell: 'A1', value: 'Hello' });
```

## Funktionsdokumentation

Detaillierte Informationen zur Verwendung und Beispiele der einzelnen Befehle finden Sie in den folgenden Dokumenten:

- [Anhängen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/append.md)
- [Arbeitsblatt erstellen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md)
- [Zeilen löschen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md)
- [Löschblatt](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md)
- [Tabellen löschen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md)
- [Duplikatblatt](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md)
- [Letzte Zeile abrufen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md)
- [Zelle lesen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md)
- [Lesebereich](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md)
- [Zelle schreiben](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md)
- [Zellen schreiben](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md)
- [Schreibbereich](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md)
- [Freie Reichweite](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md)
- [Zellenformat festlegen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md)
- [Diagramm erstellen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md)
- [Diagramm aktualisieren](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md)
- [Hochladen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/upload.md)
- [Hilfe für KI-Agenten](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/help.md)

---

Zurück zur [README.md](/#/adapters/google-spreadsheet)
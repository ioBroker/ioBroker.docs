---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md
title: Diagramm erstellen
hash: EjQDPIvr/zdNGJ/XUFzc9uVCLC6+d6jliQUgYnS0nAY=
---
# Diagramm erstellen

➡️ Die [Dokumentation zur sendTo-API](/#/docs/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md) enthält allgemeine Informationen zur Verwendung und alle verfügbaren Befehle.

Die Funktion „Diagramm erstellen" fügt einem Tabellenblatt ein einfaches Diagramm für einen Datenbereich hinzu.

Verwendeter API-Endpunkt: <https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets/batchUpdate> (`addChart`-Anfrage)

Die Funktion akzeptiert folgende Parameter:

- `sheet`: Der Name des Tabellenblatts. Das Diagramm wird auf diesem Tabellenblatt platziert und liest seine Daten von dort.
- `chart`: Die Diagrammkonfiguration:
  - `range` (erforderlich): Der Datenbereich, zum Beispiel `A1:C10`. Die erste Zeile wird als Kopfzeile verwendet, die erste Spalte als x-Achse, und jede weitere Spalte wird zu einer eigenen Datenreihe. Fügen Sie keinen Tabellennamen hinzu; ein in Anführungszeichen gesetztes Präfix wie `'Sheet1'!A1:C10` wird akzeptiert, aber ignoriert, ein nicht in Anführungszeichen gesetztes wie `Sheet1!A1:C10` wird mit `Invalid cell range` abgelehnt.
  - `title` (optional): Der Diagrammtitel. Standard: `Chart`.
  - `chartType` (optional): `line`, `bar`, `column`, `area`, `scatter` oder `pie` (Groß- und Kleinschreibung wird nicht berücksichtigt). Unbekannte Werte fallen auf `line` zurück. Standard: `line`.
  - `xAxis`, `yAxis` (optional): Achsentitel. Standard: `X` bzw. `Y`.
  - `legendPosition` (optional): Eine Google-Legendenposition wie `BOTTOM_LEGEND` (Standard), `RIGHT_LEGEND` oder `NO_LEGEND`.
  - `position` (optional): `{ row, column, width, height }`. `row` und `column` sind nullbasiert und geben die Zelle an, in der die linke obere Ecke des Diagramms platziert wird; `width` und `height` sind in Pixeln angegeben. Standard: `{ row: 0, column: 0, width: 640, height: 360 }`.
- `alias` (optional): Der Tabellenalias, falls Sie mehrere Tabellen konfiguriert haben.

Die Felder von `chart` können anstelle eines `chart`-Objekts auch direkt in die Nachricht eingefügt werden.

**Callback-Ergebnis:** `'Message received'` auf Erfolg oder `{ error: string }` im Fehlerfall.

Der Adapter gibt die ID des neuen Diagramms nicht zurück. Informationen darüber, wie Sie sie finden, finden Sie unter [Diagramm aktualisieren](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md#finding-the-chart-id).

## Blockly

Der Block **Diagramm in Tabellenblatt \[Instanz] erstellen … Titel … Bereich … Typ …** sendet `{ sheet, chart: { title, chartType, range }, alias }` und wartet, bis der Adapter geantwortet hat, bevor der nächste Block ausgeführt wird. Achsentitel, Legende und Position verwenden die Standardwerte; verwenden Sie JavaScript, wenn Sie diese ändern müssen.

## Javascript

```javascript
sendTo(
    'google-spreadsheet.0',
    'createChart',
    {
        sheet: 'Sheet1',
        chart: {
            title: 'Temperature',
            chartType: 'line',
            range: 'A1:B10',
            position: { row: 1, column: 4, width: 640, height: 360 },
            xAxis: 'Date',
            yAxis: '°C',
        },
        alias: 'main',
    },
    response => {
        console.log(response);
    },
);
```
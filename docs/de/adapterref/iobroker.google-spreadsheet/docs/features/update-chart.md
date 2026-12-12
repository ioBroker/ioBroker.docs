---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md
title: Diagramm aktualisieren
hash: ZC0oRWqBa/+2LTkYMNqaZIF5HLmc0NY9NcVYO1lUsCs=
---
# Diagramm aktualisieren

➡️ Die [Dokumentation zur sendTo-API](/#/docs/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md) enthält allgemeine Informationen zur Verwendung und alle verfügbaren Befehle.

Die Funktion „Diagramm aktualisieren“ ersetzt den Datenbereich, den Typ und die Beschriftungen eines bestehenden Diagramms.

Verwendeter API-Endpunkt: <https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets/batchUpdate> (`updateChartSpec`-Anfrage)

Die Funktion akzeptiert folgende Parameter:

- `sheet`: Der Name des Tabellenblatts, das den Datenbereich enthält.
- `chartId`: Die numerische ID des Diagramms, das aktualisiert werden soll (siehe unten). Der veraltete Name `id` wird weiterhin akzeptiert.
- `chart`: Die neue Diagrammkonfiguration mit denselben Feldern wie bei [Diagramm erstellen](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md): `range` (erforderlich), `title`, `chartType`, `xAxis`, `yAxis` und `legendPosition`.
- `alias` (optional): Der Tabellenalias, falls Sie mehrere Tabellen konfiguriert haben.

Die gesamte Diagrammspezifikation wird ersetzt, daher fallen Felder, die Sie weglassen, auf ihre Standardwerte zurück (zum Beispiel wird der Titel zu `Chart`). `position` wird ignoriert: Eine Aktualisierung verschiebt oder vergrößert bzw. verkleinert das Diagramm nicht.

**Callback-Ergebnis:** `'Message received'` auf Erfolg oder `{ error: string }` im Fehlerfall.

## Die Diagramm-ID ermitteln

Der Adapter gibt die ID beim Erstellen eines Diagramms nicht zurück, und Google Tabellen zeigt sie in der Benutzeroberfläche nicht an. Um sie zu finden, öffnen Sie den [`spreadsheets.get` API Explorer](https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets/get), während Sie mit einem Google-Konto angemeldet sind, das die Tabelle öffnen kann. Geben Sie die Tabellen-ID ein und setzen Sie `fields` auf `sheets(properties.title,charts(chartId,spec.title))`. Die Antwort listet jedes Diagramm mit seiner ID und seinem Titel auf.

## Blockly

Der Block **update chart in \[instance] sheet … chart id … title … range … type …** sendet `{ sheet, chartId, chart: { title, chartType, range }, alias }` und wartet, bis der Adapter geantwortet hat, bevor der nächste Block ausgeführt wird.

## Javascript

```javascript
sendTo(
    'google-spreadsheet.0',
    'updateChart',
    {
        sheet: 'Sheet1',
        chartId: 123456789,
        chart: {
            title: 'Monthly Temperature',
            chartType: 'bar',
            range: 'A1:B12',
            xAxis: 'Month',
            yAxis: '°C',
        },
        alias: 'main',
    },
    response => {
        console.log(response);
    },
);
```
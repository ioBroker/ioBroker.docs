---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md
title: Mehrere Zellen schreiben
hash: FEPvLlTiyg/fWnsMqtUp0vM/AqDRzVNgziq0XB3ivwc=
---
# Mehrere Zellen schreiben

➡️ Die [Dokumentation zur sendTo-API](/#/docs/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md) enthält allgemeine Informationen zur Verwendung und alle verfügbaren Befehle.

Der Block „Zellen schreiben“ schreibt Werte in mehrere Zellen in einer Anfrage. Die Zellen können sich auf verschiedenen Blättern derselben Tabelle befinden.

Verwendeter API-Endpunkt: <https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets.values/batchUpdate>

## Parameter

- `cells`: Array von Objekten mit den folgenden Eigenschaften:
  - `sheet`: Name des Blatts
  - `cell`: Zelladresse in A1-Notation (z. B. `A1`)
  - `value`: Zu schreibender Wert
- `alias` (optional): Der Tabellenalias, falls Sie mehrere Tabellen konfiguriert haben.

Die veralteten Namen `sheetName` und `data` werden in den Einträgen von `cells` weiterhin akzeptiert. Alle Einträge werden geprüft, bevor etwas geschrieben wird. Fehlt in einem Eintrag ein Feld oder ist eine Zelladresse ungültig, wird nichts geschrieben.

**Callback-Ergebnis:** `'Message received'` auf Erfolg oder `{ error: string }` im Fehlerfall.

## Blockly

![Blockly](../../../../../en/adapterref/iobroker.google-spreadsheet/docs/img/blockly-write-cells.png)

Verwenden Sie den Block **Zellen in \[Instanz] schreiben** und fügen Sie einen oder mehrere Zellblöcke hinzu.
Jeder Zellblock erlaubt Ihnen, Folgendes festzulegen:

- **Blatt** : Der Name des Blattes
- **Zelle** : Die Zelladresse (z. B. `A1`)
- **Daten** : Der zu schreibende Wert

Beispielhafte Blockly-Konfiguration:

- Zellen schreiben `google-spreadsheet.0`
  - Blatt: `Log` Zelle: `A1` Daten: `Hello`
  - Blatt: `Log` Zelle: `B1` Daten: `World`

Anders als die meisten anderen Blöcke wartet dieser Block nicht auf die Antwort des Adapters, bevor der nächste Block ausgeführt wird.

## JavaScript

```javascript
sendTo('google-spreadsheet.0', 'writeCells', {
    cells: [
        { sheet: 'Log', cell: 'A1', value: 'Temperature' },
        { sheet: 'Log', cell: 'B1', value: 22.5 },
    ],
});
```

Dies schreibt „Temperatur“ in Zelle A1 und 22.5 in Zelle B1 im Blatt „Log“.
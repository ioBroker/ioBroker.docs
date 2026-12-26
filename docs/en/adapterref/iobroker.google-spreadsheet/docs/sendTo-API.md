---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
---
# sendTo API for ioBroker.google-spreadsheet

This document describes the `sendTo` API for the ioBroker adapter **google-spreadsheet**. The API uses the `command` parameter to distinguish between different spreadsheet operations. Each command expects a specific payload. The callback is optional and can be used to receive the result of the operation.

## Usage

```js
sendTo('google-spreadsheet.<instance>', <command>, <message>[, callback]);
```

- `<instance>`: The instance number of your adapter (e.g., `0`)
- `<command>`: One of the supported commands listed below
- `<message>`: An object with the required parameters for the command
- `[callback]` (optional): Function to handle the result

## Supported Commands

| Command          | Description                               | Parameters                                   | Callback result on success |
|------------------|-------------------------------------------|----------------------------------------------|----------------------------|
| `append`         | Append a row to a sheet                   | `sheet`, `values`, `alias?`                  | `'Message received'`       |
| `deleteRows`     | Delete rows from a sheet                  | `sheet`, `start`, `end`, `alias?`            | `'Message received'`       |
| `createSheet`    | Create a new sheet                        | `sheet`, `alias?`                            | `'Message received'`       |
| `deleteSheet`    | Delete a sheet                            | `sheet`, `alias?`                            | `'Message received'`       |
| `deleteSheets`   | Delete multiple sheets                    | `sheets`, `alias?`                           | `'Message received'`       |
| `duplicateSheet` | Duplicate a sheet                         | `source`, `target`, `index`, `alias?`        | `'Message received'`       |
| `getLastRow`     | Get the number of the last non-empty row  | `sheet`, `alias?`                            | The row number (`0` if the sheet is empty) |
| `writeCell`      | Write to a single cell                    | `sheet`, `cell`, `value`, `alias?`           | `'Message received'`       |
| `writeCells`     | Write to multiple cells                   | `cells`, `alias?`                            | `'Message received'`       |
| `readCell`       | Read a single cell                        | `sheet`, `cell`, `alias?`                    | The cell value itself      |
| `readRange`      | Read a rectangular range                  | `sheet`, `range`, `alias?`                   | A 2D array of values (`[]` if the range is empty) |
| `writeRange`     | Write a rectangular range                 | `sheet`, `range`, `values`, `alias?`         | `'Message received'`       |
| `clearRange`     | Clear a rectangular range                 | `sheet`, `range`, `alias?`                   | `'Message received'`       |
| `setCellFormat`  | Set formatting for a range                | `sheet`, `range`, `format`, `alias?`         | `'Message received'`       |
| `createChart`    | Create a chart                            | `sheet`, `chart`, `alias?`                   | `'Message received'`       |
| `updateChart`    | Update an existing chart                  | `sheet`, `chartId`, `chart`, `alias?`        | `'Message received'`       |
| `upload`         | Upload a local file to Google Drive       | `source`, `target`, `parentFolder`           | `'Message received'`       |
| `help`           | Describe all commands for AI agents       | none (`{}`)                                  | `{ help, commands }`       |

On failure, every command calls the callback with `{ error: string, code?: number }`. `code` is the HTTP status of the Google API, if available.

### Retries

Transient Google errors (HTTP 429, 500, 502, 503, 504) are retried with exponential backoff and jitter; `Retry-After` is respected.

- **With callback** (the caller waits for the result): at most one retry after about 0.5 s; if Google asks for a longer pause, the error is returned immediately.
- **Without callback** (fire and forget): up to 5 attempts with waits of about 1 s, 2 s, 4 s, 8 s (up to 90 s in total).

### Result Details

- Commands that do not return data call the callback with the string `'Message received'` when they succeed.
- `readCell` returns the raw cell value (for example `'Hello'` or `'42'`), not an object. An empty cell is reported as an error: `{ error: 'No data found' }`.
- `readRange` returns the values as a 2D array (`[['a', 'b'], ['c', 'd']]`), not wrapped in an object.
- `getLastRow` returns the row number as a number.
- `help` returns `{ help, commands }`: a text description of all commands for AI agents and a list `{ command, write }` of all commands.
- Errors are always delivered to the same callback as `{ error: string }`. Check for `result.error` before using the result.

```js
sendTo('google-spreadsheet.0', 'readCell', { sheet: 'Sheet1', cell: 'A1' }, result => {
    if (result && result.error) {
        console.error(result.error);
        return;
    }
    console.log('Cell value:', result);
});
```

### Parameter Details

- `alias` is optional and refers to the alias of a spreadsheet in the instance configuration. If it is omitted, the spreadsheet marked as default is used. If no spreadsheet has the given alias, the adapter logs a warning and uses the default spreadsheet.
- `sheet` is the name of the tab (sheet) inside the spreadsheet.
- `cell` must be a single cell in A1 notation, such as `A1` or `AB12`. A sheet prefix (`Sheet1!A1`) is rejected; use `sheet` for the sheet name.
- For `writeCells`, `cells` is an array of objects: `{ sheet, cell, value }`.

### Deprecated parameter names

Older versions used other parameter names. They are still accepted, but new scripts should use the current names.

| Current name | Deprecated name | Commands |
|--------------|-----------------|----------|
| `sheet`      | `sheetName`     | all commands that take a sheet, and the entries of `writeCells.cells` |
| `values`     | `data`          | `append`, `writeRange` |
| `value`      | `data`          | `writeCell` and the entries of `writeCells.cells` |
| `range`      | `cellRange`     | `readRange`, `writeRange`, `clearRange`, `setCellFormat` |
| `sheets`     | `sheetNames`    | `deleteSheets` |
| `chartId`    | `id`            | `updateChart` |

`createSheet` and `deleteSheet` also accept the sheet name as a plain string message, and `deleteSheets` accepts a plain array. Both forms log a deprecation warning.

## Example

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

## Feature Documentation

For detailed usage and examples of each command, see the following documents:

- [Append](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/append.md)
- [Create Sheet](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md)
- [Delete Rows](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md)
- [Delete Sheet](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md)
- [Delete Sheets](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md)
- [Duplicate Sheet](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md)
- [Get Last Row](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md)
- [Read Cell](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md)
- [Read Range](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md)
- [Write Cell](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md)
- [Write Cells](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md)
- [Write Range](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md)
- [Clear Range](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md)
- [Set Cell Format](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md)
- [Create Chart](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md)
- [Update Chart](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md)
- [Upload](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/upload.md)
- [Help for AI agents](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/help.md)

---

Back to [README.md](/#/adapters/google-spreadsheet)
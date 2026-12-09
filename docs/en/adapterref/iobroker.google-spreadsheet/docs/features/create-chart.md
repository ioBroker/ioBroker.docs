---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
---
# Create Chart

➡️ See the [sendTo API documentation](/#/docs/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md) for general usage and all available commands.

The create chart feature adds a basic chart for a data range to a sheet.

Used API endpoint: https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets/batchUpdate (`addChart` request)

The feature accepts the following parameters:
- `sheet`: The name of the sheet. The chart is placed on this sheet and reads its data from it.
- `chart`: The chart configuration:
  - `range` (required): The data range, for example `A1:C10`. The first row is used as header, the first column as x-axis, and every further column becomes one series. Do not add a sheet name; a quoted prefix such as `'Sheet1'!A1:C10` is accepted but ignored, an unquoted one such as `Sheet1!A1:C10` is rejected with `Invalid cell range`.
  - `title` (optional): The chart title. Default: `Chart`.
  - `chartType` (optional): `line`, `bar`, `column`, `area`, `scatter` or `pie` (case does not matter). Unknown values fall back to `line`. Default: `line`.
  - `xAxis`, `yAxis` (optional): Axis titles. Default: `X` and `Y`.
  - `legendPosition` (optional): A Google legend position such as `BOTTOM_LEGEND` (default), `RIGHT_LEGEND` or `NO_LEGEND`.
  - `position` (optional): `{ row, column, width, height }`. `row` and `column` are 0-based and give the cell where the chart's top left corner is placed; `width` and `height` are in pixels. Default: `{ row: 0, column: 0, width: 640, height: 360 }`.
- `alias` (optional): The spreadsheet alias if you have multiple spreadsheets configured.

The fields of `chart` can also be put directly into the message instead of a `chart` object.

**Callback result:** `'Message received'` on success, or `{ error: string }` on failure.

The adapter does not return the ID of the new chart. See [Update Chart](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md#finding-the-chart-id) for how to find it.

## Blockly

The block **create chart in [instance] sheet … title … range … type …** sends `{ sheet, chart: { title, chartType, range }, alias }` and waits until the adapter has answered before the next block runs. Axis titles, legend and position use the defaults; use JavaScript if you need to change them.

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
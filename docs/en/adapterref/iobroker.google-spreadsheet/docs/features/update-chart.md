---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
---
# Update Chart

➡️ See the [sendTo API documentation](/#/docs/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md) for general usage and all available commands.

The update chart feature replaces the data range, type and labels of an existing chart.

Used API endpoint: https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets/batchUpdate (`updateChartSpec` request)

The feature accepts the following parameters:
- `sheet`: The name of the sheet that contains the data range.
- `chartId`: The numeric ID of the chart to update (see below). The deprecated name `id` is still accepted.
- `chart`: The new chart configuration with the same fields as in [Create Chart](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md): `range` (required), `title`, `chartType`, `xAxis`, `yAxis` and `legendPosition`.
- `alias` (optional): The spreadsheet alias if you have multiple spreadsheets configured.

The whole chart specification is replaced, so fields you leave out go back to their defaults (for example the title becomes `Chart`). `position` is ignored: an update does not move or resize the chart.

**Callback result:** `'Message received'` on success, or `{ error: string }` on failure.

## Finding the chart ID

The adapter does not return the ID when it creates a chart, and Google Sheets does not show it in its interface. To find it, open the [`spreadsheets.get` API Explorer](https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets/get) while signed in with a Google account that can open the spreadsheet, enter the spreadsheet ID and set `fields` to `sheets(properties.title,charts(chartId,spec.title))`. The response lists every chart with its ID and title.

## Blockly

The block **update chart in [instance] sheet … chart id … title … range … type …** sends `{ sheet, chartId, chart: { title, chartType, range }, alias }` and waits until the adapter has answered before the next block runs.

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
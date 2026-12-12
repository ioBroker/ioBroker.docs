---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md
title: Создать диаграмму
hash: EjQDPIvr/zdNGJ/XUFzc9uVCLC6+d6jliQUgYnS0nAY=
---
# Создать диаграмму

➡️ Для получения информации об общем использовании и всех доступных командах см. [документацию по API sendTo](/#/docs/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md) .

Функция «Создать диаграмму» добавляет на лист простую диаграмму для диапазона данных.

Используемая конечная точка API: <https://developers.google.com/sheets/api/reference/rest/v4/spreadsheets/batchUpdate> (`addChart` запрос)

Данная функция принимает следующие параметры:

- `sheet`: Имя листа. Диаграмма размещается на этом листе и считывает из него свои данные.
- `chart`: Конфигурация диаграммы:
  - `range` (обязательно): Диапазон данных, например `A1:C10`. Первая строка используется как заголовок, первый столбец как ось X, а каждый следующий столбец становится отдельным рядом данных. Не добавляйте имя листа; заключённый в кавычки префикс, например `'Sheet1'!A1:C10`, принимается, но игнорируется, а незаключённый, например `Sheet1!A1:C10`, отклоняется с ошибкой `Invalid cell range`.
  - `title` (необязательно): Заголовок диаграммы. По умолчанию: `Chart`.
  - `chartType` (необязательно): `line`, `bar`, `column`, `area`, `scatter` или `pie` (регистр не имеет значения). Неизвестные значения заменяются на `line`. По умолчанию: `line`.
  - `xAxis`, `yAxis` (необязательно): Заголовки осей. По умолчанию: `X` и `Y`.
  - `legendPosition` (необязательно): Положение легенды в формате Google, например `BOTTOM_LEGEND` (по умолчанию), `RIGHT_LEGEND` или `NO_LEGEND`.
  - `position` (необязательно): `{ row, column, width, height }`. `row` и `column` задаются с нуля и определяют ячейку, в которую помещается левый верхний угол диаграммы; `width` и `height` задаются в пикселях. По умолчанию: `{ row: 0, column: 0, width: 640, height: 360 }`.
- `alias` (необязательно): псевдоним электронной таблицы, если у вас настроено несколько электронных таблиц.

Поля `chart` также можно передавать непосредственно в сообщении вместо объекта `chart`.

**Результат обратного вызова:** `'Message received'` в случае успеха или `{ error: string }` при неудаче.

Адаптер не возвращает ID новой диаграммы. Способ его получения описан в разделе [Update Chart](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md#finding-the-chart-id).

## Blockly

Блок **create chart in \[instance] sheet … title … range … type …** отправляет `{ sheet, chart: { title, chartType, range }, alias }` и ждёт ответа адаптера, прежде чем выполнится следующий блок. Заголовки осей, легенда и положение используют значения по умолчанию; если их нужно изменить, используйте JavaScript.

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
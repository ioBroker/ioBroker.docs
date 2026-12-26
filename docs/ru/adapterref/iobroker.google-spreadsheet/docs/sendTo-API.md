---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md
title: API sendTo для ioBroker.google-spreadsheet
hash: +pw7uiUYRfuOot1aoQoL9W2rdVTkImQPVnrNvp4uJOo=
---
# API sendTo для ioBroker.google-spreadsheet

В этом документе описывается `sendTo` API для адаптера ioBroker **google-spreadsheet** . API использует `command` Параметр, позволяющий различать различные операции с электронными таблицами. Каждая команда ожидает определенную полезную нагрузку. Функция обратного вызова является необязательной и может использоваться для получения результата операции.

## Использование

```js
sendTo('google-spreadsheet.<instance>', <command>, <message>[, callback]);
```

- `<instance>`: Номер экземпляра вашего адаптера (например, `0`)
- `<command>`: Одна из поддерживаемых команд, перечисленных ниже.
- `<message>` Объект, содержащий необходимые параметры для команды.
- `[callback]` (необязательно): Функция для обработки результата

## Поддерживаемые команды

| Командование     | Описание                                  | Параметры                             | Результат вызова при успешном выполнении             |
| ---------------- | ----------------------------------------- | ------------------------------------- | ---------------------------------------------------- |
| `append`         | Добавить строку в таблицу                 | `sheet`, `values`, `alias?`           | `'Message received'`                                 |
| `deleteRows`     | Удаление строк из таблицы                 | `sheet`, `start`, `end`, `alias?`     | `'Message received'`                                 |
| `createSheet`    | Создать новый лист                        | `sheet`, `alias?`                     | `'Message received'`                                 |
| `deleteSheet`    | Удалить лист                              | `sheet`, `alias?`                     | `'Message received'`                                 |
| `deleteSheets`   | Удалить несколько листов                  | `sheets`, `alias?`                    | `'Message received'`                                 |
| `duplicateSheet` | Сделайте дубликат листа                   | `source`, `target`, `index`, `alias?` | `'Message received'`                                 |
| `getLastRow`     | Получите номер последней непустой строки. | `sheet`, `alias?`                     | Номер строки (`0`, если таблица пуста)               |
| `writeCell`      | Запись в одну ячейку                      | `sheet`, `cell`, `value`, `alias?`    | `'Message received'`                                 |
| `writeCells`     | Запись в несколько ячеек                  | `cells`, `alias?`                     | `'Message received'`                                 |
| `readCell`       | Прочитать отдельную клетку                | `sheet`, `cell`, `alias?`             | Само значение ячейки                                 |
| `readRange`      | Прочитайте прямоугольный диапазон         | `sheet`, `range`, `alias?`            | Двумерный массив значений (`[]`, если диапазон пуст) |
| `writeRange`     | Напишите прямоугольный диапазон           | `sheet`, `range`, `values`, `alias?`  | `'Message received'`                                 |
| `clearRange`     | Очистите прямоугольную площадь            | `sheet`, `range`, `alias?`            | `'Message received'`                                 |
| `setCellFormat`  | Задать форматирование для диапазона       | `sheet`, `range`, `format`, `alias?`  | `'Message received'`                                 |
| `createChart`    | Создайте диаграмму                        | `sheet`, `chart`, `alias?`            | `'Message received'`                                 |
| `updateChart`    | Обновить существующую диаграмму           | `sheet`, `chartId`, `chart`, `alias?` | `'Message received'`                                 |
| `upload`         | Загрузить локальный файл в Google Drive   | `source`, `target`, `parentFolder`    | `'Message received'`                                 |
| `help`           | Описать все команды для ИИ-агентов        | нет (`{}`)                            | `{ help, commands }`                                 |

При ошибке каждая команда вызывает callback с `{ error: string, code?: number }`. `code` - это HTTP-статус ответа Google API, если он доступен.

### Повторные попытки

Временные ошибки Google (HTTP 429, 500, 502, 503, 504) повторяются с экспоненциальной задержкой и случайным разбросом (jitter); `Retry-After` учитывается.

- **С callback** (вызывающий код ждет результата): не более одной повторной попытки примерно через 0,5 с; если Google просит более длительную паузу, ошибка возвращается сразу.
- **Без callback** (отправить и забыть): до 5 попыток с ожиданием около 1 с, 2 с, 4 с, 8 с (всего до 90 с).

### Подробности результатов

- Команды, которые не возвращают данные, при успешном выполнении вызывают обратный вызов со строкой `'Message received'`.
- `readCell` возвращает необработанное значение ячейки (например, `'Hello'` или `'42'`), а не объект. Пустая ячейка сообщается как ошибка: `{ error: 'No data found' }`.
- `readRange` возвращает значения в виде двумерного массива (`[['a', 'b'], ['c', 'd']]`), не обернутого в объект.
- `getLastRow` возвращает номер строки как число.
- `help` возвращает `{ help, commands }`: текстовое описание всех команд для ИИ-агентов и список `{ command, write }` всех команд.
- Ошибки всегда передаются в тот же обратный вызов, что и `{ error: string }`. Проверьте наличие `result.error` перед использованием результата.

```js
sendTo('google-spreadsheet.0', 'readCell', { sheet: 'Sheet1', cell: 'A1' }, result => {
    if (result && result.error) {
        console.error(result.error);
        return;
    }
    console.log('Cell value:', result);
});
```

### Подробная информация о параметрах

- `alias` необязателен и указывает на псевдоним таблицы в конфигурации экземпляра. Если он опущен, используется таблица, помеченная как используемая по умолчанию. Если таблицы с таким псевдонимом нет, адаптер записывает предупреждение в журнал и использует таблицу по умолчанию.
- `sheet` - это имя вкладки (листа) внутри таблицы.
- `cell` должен быть одной ячейкой в нотации A1, например `A1` или `AB12`. Префикс листа (`Sheet1!A1`) отклоняется; для имени листа используйте `sheet`.
- Для `writeCells`, `cells` представляет собой массив объектов: `{ sheet, cell, value }`.

### Устаревшие имена параметров

В более ранних версиях использовались другие имена параметров. Они по-прежнему принимаются, но в новых скриптах следует использовать текущие имена.

| Текущее имя | Устаревшее имя | Команды                                                            |
| ----------- | -------------- | ------------------------------------------------------------------ |
| `sheet`     | `sheetName`    | все команды, которые принимают лист, и элементы `writeCells.cells` |
| `values`    | `data`         | `append`, `writeRange`                                             |
| `value`     | `data`         | `writeCell` и элементы `writeCells.cells`                          |
| `range`     | `cellRange`    | `readRange`, `writeRange`, `clearRange`, `setCellFormat`           |
| `sheets`    | `sheetNames`   | `deleteSheets`                                                     |
| `chartId`   | `id`           | `updateChart`                                                      |

`createSheet` и `deleteSheet` также принимают имя листа как простую строку сообщения, а `deleteSheets` принимает простой массив. Обе формы записывают предупреждение об устаревании в журнал.

## Пример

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

## Документация по функциональным возможностям

Подробное описание использования и примеры применения каждой команды см. в следующих документах:

- [Добавить](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/append.md)
- [Создать лист](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md)
- [Удалить строки](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md)
- [Удалить лист](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md)
- [Удалить листы](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md)
- [Дубликат листа](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md)
- [Добраться до последнего ряда](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md)
- [Прочитать ячейку](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md)
- [Диапазон чтения](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md)
- [Записать ячейку](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md)
- [Запись ячеек](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md)
- [Диапазон записи](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md)
- [Чистый диапазон](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md)
- [Установить формат ячейки](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md)
- [Создать диаграмму](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md)
- [Обновить диаграмму](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md)
- [Загрузить](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/upload.md)
- [Справка для ИИ-агентов](/#/docs/adapterref/iobroker.google-spreadsheet/docs/features/help.md)

---

Вернуться к [файлу README.md](/#/adapters/google-spreadsheet)
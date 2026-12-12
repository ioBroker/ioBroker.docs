---
chapters: {"pages":{"en/adapterref/iobroker.google-spreadsheet/README.md":{"title":{"en":"ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/README.md"},"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md":{"title":{"en":"sendTo API for ioBroker.google-spreadsheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md":{"title":{"en":"Append"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/append.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md":{"title":{"en":"Delete Rows"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-rows.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md":{"title":{"en":"Create Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md":{"title":{"en":"Delete Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md":{"title":{"en":"Delete multiple sheets"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/delete-sheets.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md":{"title":{"en":"Duplicate Sheet"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/duplicate-sheet.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md":{"title":{"en":"Get Last Row"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/get-last-row.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md":{"title":{"en":"Read Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md":{"title":{"en":"Read Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/read-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md":{"title":{"en":"Write Cell"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cell.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md":{"title":{"en":"Write multiple cells"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-cells.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md":{"title":{"en":"Write Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/write-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md":{"title":{"en":"Clear Range"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/clear-range.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md":{"title":{"en":"Set Cell Format"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/set-cell-format.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md":{"title":{"en":"Create Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/create-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md":{"title":{"en":"Update Chart"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/update-chart.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md":{"title":{"en":"Upload"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/upload.md"},"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md":{"title":{"en":"Help"},"content":"en/adapterref/iobroker.google-spreadsheet/docs/features/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.google-spreadsheet/docs/features/upload.md
title: Hochladen
hash: UN5SCkb8ZrhxLM3aMi9D03CJ/Y5UgBmqN6IyaN1w7Tw=
---
# Hochladen

➡️ Die [Dokumentation zur sendTo-API](/#/docs/adapterref/iobroker.google-spreadsheet/docs/sendTo-API.md) enthält allgemeine Informationen zur Verwendung und alle verfügbaren Befehle.

Die Upload-Funktion kopiert eine Datei vom ioBroker-Host in einen Ordner in Google Drive. Sie ist nicht an eine Tabelle gebunden, daher wird `alias` nicht verwendet.

Verwendeter API-Endpunkt: <https://developers.google.com/drive/api/reference/rest/v3/files/create>

Die Funktion akzeptiert folgende Parameter:

- `source`: Der Pfad der Datei auf dem ioBroker-Host, zum Beispiel `/opt/iobroker/backups/report.csv`. Der Adapterprozess muss berechtigt sein, sie zu lesen.
- `target`: Der Dateiname in Google Drive.
- `parentFolder`: Die ID des Drive-Ordners. Sie ist der letzte Teil der Ordner-URL: `https://drive.google.com/drive/folders/<parentFolder>`.

Die Datei wird als `application/octet-stream` hochgeladen. Jeder Aufruf erstellt eine neue Datei; eine bestehende Datei mit demselben Namen wird nicht ersetzt.

**Rückgabewert des Callbacks:** `'Message received'` bei Erfolg oder `{ error: string }` bei einem Fehler, zum Beispiel `Source file for upload not found: <path>`, wenn die Datei nicht existiert.

## Aufstellen

1. Aktivieren Sie die **Google Drive API** im selben Google-Cloud-Projekt wie die Sheets API.
2. Teilen Sie den Zielordner mit der E-Mail-Adresse des Dienstkontos und geben Sie ihm die Rolle **Editor**.
3. Dienstkonten haben kein eigenes Speicherkontingent. Ein Upload in einen Ordner im persönlichen "Meine Ablage" schlägt in der Regel mit `Service Accounts do not have storage quota` fehl. Verwenden Sie einen Ordner in einem **geteilten Laufwerk** (Google Workspace) und fügen Sie das Dienstkonto als Mitglied mit mindestens der Rolle **Beitragende** hinzu.

## Blockly

Für den Upload gibt es keinen Blockly-Block. Verwenden Sie einen JavaScript-Block oder ein Skript.

## Javascript

```javascript
sendTo(
    'google-spreadsheet.0',
    'upload',
    {
        source: '/opt/iobroker/backups/report.csv',
        target: 'report.csv',
        parentFolder: '1AbCdEfGhIjKlMnOpQrStUvWxYz',
    },
    response => {
        console.log(response);
    },
);
```
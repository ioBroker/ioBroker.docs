---
chapters: {"pages":{"en/adapterref/iobroker.sdui/README.md":{"title":{"en":"ioBroker.sdui"},"content":"en/adapterref/iobroker.sdui/README.md"},"en/adapterref/iobroker.sdui/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sdui/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sdui/DEVELOPMENT.md
title: Entwicklung
hash: UGBPOWQOo2sS5Tf7UJcHodVkeIWF219ADDcgGULv47U=
---
# Entwicklung

Der Quellcode des Adapters befindet sich im Projektstammverzeichnis.
Der Quellcode des VIS-2-Widgets befindet sich in `src-widgets/`.

## Installieren Sie die Abhängigkeiten und führen Sie die Tests des Pakets aus.

```bash
npm ci
npm run test:package
```
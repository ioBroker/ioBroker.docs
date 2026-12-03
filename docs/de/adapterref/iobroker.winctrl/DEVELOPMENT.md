---
chapters: {"pages":{"en/adapterref/iobroker.winctrl/README.md":{"title":{"en":"ioBroker.winctrl"},"content":"en/adapterref/iobroker.winctrl/README.md"},"en/adapterref/iobroker.winctrl/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.winctrl/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.winctrl/DEVELOPMENT.md
title: Entwicklung
hash: C6dX0bmkBrY5MkTcjwMdioKKU32H9bx6RVEyrJsdxwU=
---
# Entwicklung

```text
npm ci
npm run check:syntax
npm run lint
npm test
npm run test:integration
```

Mit npm test werden Helper-Unit-Tests und die Validierung der Paketdateien ausgeführt. Der Integrationstest verwendet derzeit JS-Controller 7.2.5 und prüft den grundlegenden Start des Adapters. Bei einem leeren Standard-Token protokolliert der Start einen Konfigurationsfehler und überspringt die HTTP-Initialisierung. Dieser Smoke-Test prüft nicht, ob Befehle erfolgreich ausgeführt werden.
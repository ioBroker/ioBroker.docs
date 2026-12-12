---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md
title: Entwicklung
hash: 58gapxkOsh3mKEdsu5BfRlUYFAZf7ieq2McdhZ5au/w=
---
# Entwicklung

```bash
npm ci
npm test
npm run pack:adapter
```

Die `npm test` kompiliert TypeScript und führt die Node.js-Testsuite aus. Die `npm run test:package` prüft die Paketmetadaten und die Admin-Konfiguration anhand der ioBroker-Schemas. Die `npm run test:integration` installiert den Adapter mit einem echten js-controller und prüft den Start ohne Zugangsdaten. Der GitHub-Workflow führt diese Prüfungen unter Linux mit Node.js 22 und 24 aus. Hardware- und modellspezifisches Verhalten erfordert weiterhin praktische Tests.

Die übrigen Anforderungen für die Veröffentlichung finden Sie unter [Vorbereitung der Veröffentlichung](/#/docs/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md).
---
chapters: {"pages":{"en/adapterref/iobroker.philips-hue/README.md":{"title":{"en":"ioBroker.philips-hue"},"content":"en/adapterref/iobroker.philips-hue/README.md"},"en/adapterref/iobroker.philips-hue/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.philips-hue/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-hue/DEVELOPMENT.md
title: Entwicklung
hash: gWArs1nZptwfX5rLO4vYyWWWNvK1OR3SGWmK8G3n+XM=
---
# Entwicklung

Hinweise für Mitwirkende. Benutzerdokumentation: [README.md](/#/adapters/philips-hue).

## Einrichtung und Prüfungen

```bash
npm install
npm run build              # TypeScript → build/
npm test                   # unit and package tests
npm run test:integration   # adapter in a js-controller test instance against a simulated bridge
npm run lint && npm run check
```

## Architektur

```
Hue bridge (CLIP API v2)
   │  GET /clip/v2/resource          full snapshot at start, after reconnects and structural changes
   │  SSE /eventstream/clip/v2       pushed updates
   │  PUT /clip/v2/resource/<type>   commands, rate limited and merged per resource
   ▼
ResourceIndex (all resources by id)
   ▼
model.ts: object tree and state values (pure functions)
   ▼
main.ts: synchronizes objects, writes states, translates state writes via commands.ts
```

- Objekt-IDs werden aus den Namen in der Hue-App abgeleitet. Eine einmal erstellte ID wird über `native.id`/`native.type` beibehalten, daher bricht eine Umbenennung in der Hue-App keine Skripte.
- Aktualisierungen, die den Objektbaum verändern (`metadata`, `children`, `services`, hinzugefügte oder gelöschte Ressourcen), lösen eine vollständige Neusynchronisierung aus. Alle anderen aktualisieren nur die betroffenen Datenpunkte.

## Projektstruktur

```
src/
  main.ts            life cycle, object synchronisation, events, state writes, admin messages
  lib/hue/           Hue API v2 client: REST, event stream, command queue, bridge discovery, types
  lib/model.ts       object tree and state values from the resources
  lib/commands.ts    state writes → API v2 commands
  lib/color.ts       color conversion (xy, RGB, mirek)
  lib/resourceIndex.ts
test/
  unit/              unit tests of the pure logic
  integration/       simulated bridge (HTTPS + event stream)
  integrationAdapter.ts, packageFiles.ts
admin/               jsonConfig of the instance settings, translations, icon
```
---
chapters: {"pages":{"en/adapterref/iobroker.philips-hue/README.md":{"title":{"en":"ioBroker.philips-hue"},"content":"en/adapterref/iobroker.philips-hue/README.md"},"en/adapterref/iobroker.philips-hue/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.philips-hue/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-hue/DEVELOPMENT.md
title: Разработка
hash: gWArs1nZptwfX5rLO4vYyWWWNvK1OR3SGWmK8G3n+XM=
---
# Разработка

Заметки для участников. Документация для пользователей: [README.md](/#/adapters/philips-hue).

## Установка и проверки

```bash
npm install
npm run build              # TypeScript → build/
npm test                   # unit and package tests
npm run test:integration   # adapter in a js-controller test instance against a simulated bridge
npm run lint && npm run check
```

## Архитектура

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

- Идентификаторы объектов формируются на основе имён в приложении Hue. Однажды созданный идентификатор сохраняется благодаря `native.id`/`native.type`, поэтому переименование в приложении Hue не нарушает работу скриптов.
- Обновления, которые меняют дерево объектов (`metadata`, `children`, `services`, добавление или удаление ресурсов), запускают полную ресинхронизацию, все остальные обновляют только затронутые состояния.

## Структура проекта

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
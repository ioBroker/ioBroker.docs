---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md
title: Разработка
hash: 58gapxkOsh3mKEdsu5BfRlUYFAZf7ieq2McdhZ5au/w=
---
# Разработка

```bash
npm ci
npm test
npm run pack:adapter
```

`npm test` компилирует TypeScript и запускает набор тестов Node.js. `npm run test:package` проверяет метаданные пакета и конфигурацию Admin по схемам ioBroker. `npm run test:integration` устанавливает адаптер с реальным js-controller и проверяет запуск без учетных данных. Рабочий процесс GitHub запускает эти проверки в Linux с Node.js 22 и 24. Поведение, зависящее от оборудования и конкретной модели, по-прежнему требует практического тестирования.

Оставшиеся требования к релизу см. в разделе [Подготовка публикации](/#/docs/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md).
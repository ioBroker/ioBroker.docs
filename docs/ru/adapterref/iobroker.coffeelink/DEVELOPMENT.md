---
chapters: {"pages":{"en/adapterref/iobroker.coffeelink/README.md":{"title":{"en":"ioBroker.coffeelink"},"content":"en/adapterref/iobroker.coffeelink/README.md"},"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.coffeelink/DEVELOPMENT.md
title: Разработка
hash: lSBUtV9/CmWwvHBxgcgBbqCIqgOFbr9hfuh3w4/8A3I=
---
# Разработка

Требуется Node.js версии 22.19 или новее.

```sh
npm ci
npm run lint
npm run check
npm run test:package
npm run test:integration
```

Этот адаптер напрямую запускает обычный JavaScript и JSON-конфигурацию; компиляция или сборка фронтенда не требуются.

Для будущих релизов добавляйте в журнал изменений (changelog) раздел `### **WORK IN PROGRESS**` с фактическими изменениями, сохраняйте их коммитом и используйте `npm run release patch`. Инструменты релиза обновляют версии пакетов и примечания к релизу одновременно. Теги версий запускают матрицу тестов и, после её успешного прохождения, официальное действие развертывания ioBroker. Для npm Trusted Publishing требуется издатель, настроенный для пользователя GitHub `chrvidal`, репозитория `ioBroker.coffeelink` и рабочего процесса `test-and-release.yml` (без окружения). Первая версия npm должна быть опубликована интерактивно до настройки этого издателя.

Реализация для локальной сети (LAN) использует [заметки о протоколе PrimaDonna Soul](https://github.com/Styx85/cremaevolution-ha/blob/main/docs/ecam-lan-protocol.md) и [справочные материалы по статистике aioecam](https://github.com/Styx85/aioecam/blob/60c980f4584ec4085c185977d74f986ea7f08c41/src/aioecam/ecam/statistics.py).
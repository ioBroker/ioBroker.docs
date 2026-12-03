---
chapters: {"pages":{"en/adapterref/iobroker.winctrl/README.md":{"title":{"en":"ioBroker.winctrl"},"content":"en/adapterref/iobroker.winctrl/README.md"},"en/adapterref/iobroker.winctrl/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.winctrl/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.winctrl/DEVELOPMENT.md
title: Разработка
hash: C6dX0bmkBrY5MkTcjwMdioKKU32H9bx6RVEyrJsdxwU=
---
# Разработка

```text
npm ci
npm run check:syntax
npm run lint
npm test
npm run test:integration
```

Команда npm test запускает вспомогательные модульные тесты и проверку файлов package. Интеграционный тест в настоящее время использует JS-Controller 7.2.5 и проверяет базовый запуск адаптера. При пустом токене по умолчанию запуск записывает в лог ошибку конфигурации и пропускает инициализацию HTTP. Этот дымовой тест не проверяет успешное выполнение команд.
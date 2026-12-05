---
chapters: {"pages":{"en/adapterref/iobroker.sdui/README.md":{"title":{"en":"ioBroker.sdui"},"content":"en/adapterref/iobroker.sdui/README.md"},"en/adapterref/iobroker.sdui/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sdui/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sdui/DEVELOPMENT.md
title: Разработка
hash: UGBPOWQOo2sS5Tf7UJcHodVkeIWF219ADDcgGULv47U=
---
# Разработка

Исходный код адаптера находится в корне проекта.
Исходный код виджета VIS 2 находится в `src-widgets/`.

## Установите зависимости и запустите тесты пакета.

```bash
npm ci
npm run test:package
```
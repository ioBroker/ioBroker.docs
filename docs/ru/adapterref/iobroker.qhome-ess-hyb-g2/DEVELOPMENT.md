---
chapters: {"pages":{"en/adapterref/iobroker.qhome-ess-hyb-g2/README.md":{"title":{"en":"ioBroker.qhome-ess-hyb-g2"},"content":"en/adapterref/iobroker.qhome-ess-hyb-g2/README.md"},"en/adapterref/iobroker.qhome-ess-hyb-g2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.qhome-ess-hyb-g2/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.qhome-ess-hyb-g2/DEVELOPMENT.md
title: Разработка
hash: 7YLwhB9EC9wf9Bi41p2hxn2yix3gW2Wb9pXjlKOp90c=
---
# Разработка

## Установка и проверки

```bash
npm ci
npm run lint
npm test                 # unit tests (test/unit) and package file checks
npm run test:integration # starts the adapter in a test ioBroker instance (stable js-controller)
```

Модульные тесты находятся в `test/unit/`, а не рядом с исходниками в `lib/`: все, что находится в `lib/`, публикуется, а `release-guard` рассматривает любое изменение там как изменение пакета, требующее новой версии.

## Структура проекта

| Путь              | Содержание                                                                         |
| ----------------- | ---------------------------------------------------------------------------------- |
| `main.js`         | Адаптер: конфигурация, цикл опроса, создание состояний, сохранение счетчиков       |
| `lib/ess.js`      | Определения состояний и преобразование ответа ESS (`computeValues`)                |
| `lib/counters.js` | Счетчики энергии по периодам (интегрирование, смена периода, предыдущий период)    |
| `lib/external.js` | Дополнительные инверторы PV (подписанные внешние состояния, проверка актуальности) |
| `lib/i18n.js`     | Переводы всех названий объектов (11 языков)                                        |
| `admin/`          | Страница настроек (jsonConfig) и переводы (`admin/i18n/<lang>.json`)               |

## Переводы

Тексты в коде и сообщениях журнала написаны на английском языке. Имена объектов - это i18n-объекты на всех 11 языках, которые создаются с помощью `t("<English text>")` из `lib/i18n.js` (новые тексты добавляйте туда со всеми переводами); страница настроек использует `"i18n": true` с одним `<lang>.json` на каждый язык в `admin/i18n/` (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn; короткий формат, см. repochecker S5601).

## Проверено, не применимо

- **Диспетчер устройств (repochecker issue #22):** единственная таблица на странице настроек (`extPvSources`) содержит чужие ID состояний других адаптеров, а не устройства, принадлежащие этому адаптеру. Обнаружения, сопряжения и управления здесь нет, поэтому ничем управлять не требуется. Таблица остается без изменений.
- **ioBroker.discovery (repochecker issue #21):** ESS доступен только по имени хоста, которое задает пользователь (`http://<hostname>/R3EMSAPP_REAL.ems?file=ESSRealtimeStatus.json`); протокол mDNS, сканирование портов или широковещательная рассылка для Q.HOME+ ESS HYB-G2 не известны, поэтому обнаруживать нечего.

## Релизы

Релизы создаются центральным workflow [`Exc3pt10n/ioBroker-workflows`](https://github.com/Exc3pt10n/ioBroker-workflows) (`.github/workflows/test-and-release.yml`):

1. Pull request, который изменяет поставляемые файлы, повышает версию **один раз**: `version` в `package.json` / `package-lock.json`, `common.version`, а также новая запись в начале `common.news` (на всех 11 языках, не более 7 записей) в `io-package.json`, и раздел changelog `### X.Y.Z (YYYY-MM-DD)` в README. Проверка `release-guard` проверяет это в pull request.
2. После слияния в `main` задание релиза устанавливает тег `vX.Y.Z` и создает релиз на GitHub с упакованным `.tgz`; затем задание `deploy` публикует именно этот пакет в npm (Trusted Publishing).

Перед pull request проверьте наличие замечаний от инструмента проверки репозитория ioBroker:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2 <branch>
```

Тестировщики без npm могут установить `.tgz` из релиза на GitHub:

```bash
iobroker url https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2/releases/download/vX.Y.Z/iobroker.qhome-ess-hyb-g2-X.Y.Z.tgz qhome-ess-hyb-g2
```
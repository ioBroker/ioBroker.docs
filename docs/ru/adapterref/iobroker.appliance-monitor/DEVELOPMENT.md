---
chapters: {"pages":{"en/adapterref/iobroker.appliance-monitor/README.md":{"title":{"en":"ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/README.md"},"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md":{"title":{"en":"Development of ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md
title: Разработка ioBroker.appliance-monitor
hash: tkBcWn6ccDCQwppGyLSKr+7V3I/vyhKqAlWbPG0QIFo=
---
# Разработка ioBroker.appliance-monitor

Этот файл предназначен для тех, кто хочет работать над самим адаптером. Пользовательская документация: [README.md](/#/adapters/appliance-monitor) (на английском) и [doc/de/README.md](https://github.com/Kespri/ioBroker.appliance-monitor/blob/main/doc/de/README.md) (на немецком).

## Требования

- Node.js 22 или новее
- Единственная зависимость времени выполнения - `@iobroker/adapter-core`.

## Макет

| Путь                    | Содержание                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------------- |
| `main.js`               | адаптер: настройка, объекты, обработка состояний, сообщения административного интерфейса, миграции |
| `lib/detector.js`       | определение циклов по мощности (запуск, пауза, окончание, прерывание, отключение питания)          |
| `lib/statedetector.js`  | определение циклов по точке данных статуса                                                         |
| `lib/notifier.js`       | голосовой вывод и вывод сообщений, тихие часы                                                      |
| `lib/recipients.js`     | таблицы получателей и полезная нагрузка для каждого адаптера обмена сообщениями                    |
| `lib/format.js`         | оформление сообщений для каждого сервиса                                                           |
| `lib/advisor.js`        | предложения по пороговым значениям на основе обычных циклов                                        |
| `lib/learn.js`          | обучающий цикл                                                                                     |
| `lib/texts.js`          | текст по умолчанию, слова и единицы измерения                                                      |
| `lib/i18n.js`           | язык генерируемых текстов, многоязычные названия точек данных                                      |
| `lib/objnames.js`       | переводы названий точек данных                                                                     |
| `admin/jsonConfig.json` | страница администратора (конфигурация в формате JSON)                                              |

## Тесты и линтер

```
npm install
npm test               # unit tests (node --test) and package check
npm run lint           # ESLint + Prettier
npm run test:integration
```

Интеграционный тест запускает настоящий js-controller и выполняется в GitHub Actions.

## Языки

- Тексты административного интерфейса в `admin/jsonConfig.json` записаны английскими ключами; переводы находятся в `admin/i18n/<lang>.json`.
  `test/i18n.test.js` проверяет ключи и заполнители для каждого языка.
- Тексты, которые генерирует адаптер (сообщения по умолчанию, единицы измерения, ответы административного интерфейса), используют `t('German', 'English')` из
  `lib/i18n.js`: немецкий, если системный язык - немецкий, и английский во всех остальных случаях.
- Названия точек данных используют `I.name('German', 'English')`; остальные девять языков берутся из `lib/objnames.js`.
- Сообщения журнала выводятся только на английском языке и никогда не переводятся.

## Выпускать

1. Повысьте версию в `package.json` и `io-package.json`, добавьте `news` (для всех 11 языков, не более 7 записей) и
   запись в журнале изменений в `README.md`.
2. Отправьте тег `v<version>`. Задача `deploy` в `.github/workflows/test-and-release.yml` подготавливает пакет для npm
   (доверенная публикация с подтверждением происхождения) и создает релиз на GitHub.
3. Мейнтейнер подтверждает подготовленный пакет в npm.
---
chapters: {"pages":{"en/adapterref/iobroker.smart-text2command/README.md":{"title":{"en":"ioBroker.smart-text2command"},"content":"en/adapterref/iobroker.smart-text2command/README.md"},"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md":{"title":{"en":"Testanleitung ohne echte Geräte"},"content":"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md"},"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md":{"title":{"en":"Example sentences for smart-text2command (English)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md"},"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md":{"title":{"en":"Beispielsätze für smart-text2command (Deutsch)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md":{"title":{"en":"`sendTo`-API für andere ioBroker-Adapter"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md":{"title":{"en":"Konfigurierte `sendTo`-Aktion für eigene Intents"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md"},"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md":{"title":{"en":"Entwicklung und technische Architektur"},"content":"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md"},"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md":{"title":{"en":"ioBroker.smart-text2command – Technische Spezifikation"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md
title: Разработка и техническая архитектура
hash: fJE9Z9mF0LUIPp84xM18/Qp+3aayrRvv3Vnf3QPFvhQ=
---
# Разработка и техническая архитектура

Эта страница дополняет [руководство пользователя](/#/adapters/smart-text2command). Подробные форматы сообщений описаны в [SENDTO\_API.md](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md) и [SENDTO\_INTENT\_ACTION\_SPECIFICATION.md](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md).

## Локальная сборка и тесты

Требуются Node.js 22 или новее и ioBroker Admin 8 или новее. Бэкенд и интерфейс администрирования имеют отдельные зависимости.

```sh
npm ci
npm ci --prefix src-admin
npm run check
npm run check:admin
npm run build
npm run lint
npm run format:check
npm test
npm run test:integration
```

`npm run build` проверяет бэкенд и собирает React-интерфейс администрирования в `admin/`. Тесты TypeScript находятся в `test/`. `dev:watch` запускает dev-сервер ioBroker без процесса адаптера; `watch:react` пересобирает исходный код интерфейса администрирования при изменениях.

## Обработка

- `src/main.ts` инициализирует список устройств, модель, маршрутизатор `sendTo` и анализ через `input.text`.
- `src/devices/` находит устройства, каналы и состояния, сопоставляет помещения и функции и проверяет действующие разрешения. Идентификаторы устройств берутся в первую очередь у ближайшего родительского устройства, иначе - у канала или состояния.
- `src/nlp/` загружает немецкие и английские обучающие ресурсы, выполняет обучение в worker-процессе и активирует новую модель только после успешного прохождения регрессионных тестов. Псевдонимы устройств не требуют нового обучения модели.
- `src/commands/` определяет устройство и точку данных, планирует действие и перед доступом повторно проверяет текущее состояние ioBroker и его разрешение.
- `src/dialog/` управляет ограниченными по времени уточняющими вопросами раздельно по отправителю, пользователю и идентификатору сессии.
- `src/api/MessageRouter.ts` обрабатывает `processText`, а также команды администрирования. Административные команды требуют, чтобы отправитель был администратором и состоял в `system.group.administrator`.
- `src-admin/` содержит интерфейс на React 19. Тексты интерфейса администрирования находятся в `src-admin/src/myi18n/`; ответы во время выполнения - в `resources/messages/`, языковые правила - в `resources/language-rules/`, а обучающие предложения - в `resources/training/`.

## Хранение данных и ограничения

В каталоге данных экземпляра хранятся `devices-v1.json`, `training/user-intents-v1.json`, `audit-v1.json`, `test-lab-history-v1.json`, а версии моделей - в `models/`. История разговоров содержит не более 30 сессий, в каждой не более 50 запросов. Повреждённая активная модель может откатиться к предыдущей действительной версии; повреждённые данные разрешений или intent-данные препятствуют соответствующей инициализации.

Разрешения привязаны к отпечатку конкретной точки данных. Существенные изменения цели, типа, прав чтения/записи, области или сопоставления делают затронутое разрешение недействительным. Одно лишь переименование состояния не меняет отпечаток. Фактическое выполнение использует обращения к состояниям ioBroker или явно настроенный исходящий вызов `sendTo`; выполнение команд операционной системы через `exec` не предусмотрено.
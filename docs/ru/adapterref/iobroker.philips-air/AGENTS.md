---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/devices.md":{"title":{"en":"Devices and settings"},"content":"en/adapterref/iobroker.philips-air/docs/devices.md"},"en/adapterref/iobroker.philips-air/docs/devices_de.md":{"title":{"en":"Geräte und Einstellungen"},"content":"en/adapterref/iobroker.philips-air/docs/devices_de.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"},"en/adapterref/iobroker.philips-air/AGENTS.md":{"title":{"en":"AGENTS.md - rules for contributors and their AI assistants"},"content":"en/adapterref/iobroker.philips-air/AGENTS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air/AGENTS.md
title: AGENTS.md - правила для участников и их ИИ-ассистентов
hash: q0VmkQBlG2qyGP4AUjiuNKadNKKKcSWW0KcmHfAc39M=
---
# AGENTS.md - правила для участников и их ИИ-ассистентов

Эти правила действуют для каждого изменения в этом репозитории, будь то изменение, внесённое человеком или инструментом. Они намеренно короткие: каждое из них хотя бы раз уже стоило одного раунда ревью.

## Что представляет собой этот адаптер

ioBroker.philips-air работает с воздухоочистителями, вентиляторами и увлажнителями Philips **локально** - по зашифрованному CoAP для современных устройств и по HTTP для классических. Облака нет. Структура:

- `main.js` - адаптер: объекты состояний, подтверждение управления, подсказка «неправильная модель?»
- `lib/mapping.js` - все регистры устройств, известные адаптеру, по моделям
- `lib/coap.js`, `lib/http.js`, `lib/httpClient.js` - транспорт
- `admin/jsonConfig.json` - настройки экземпляра, включая список моделей
- `docs/devices.md` + `docs/devices_de.md` - пользовательская документация, одинаковое содержание на обоих языках
- `test/` - mocha, запускается командами в конце этого файла

## 1. `lib/mapping.js` - единственный источник истины

- Каждое состояние устройства создаётся во время выполнения по таблице соответствий. **Никогда** не добавляйте состояния устройств в `io-package.json`; там живёт только собственная инфраструктура адаптера (`info.*`, каналы).
- `STANDARD_MAPPING` содержит записи только для чтения, общие для всех моделей. `MODEL_MAPPING[model]` содержит управляющие элементы и всё, что относится к конкретной модели. Одновременно активна только одна таблица моделей, поэтому две модели могут по-разному интерпретировать один и тот же сырой регистр.
- Одно понятное имя означает одно и то же на всех моделях (`preFilterCleanInHours` всегда означает пару фильтра предварительной очистки на 720 ч). Если регистр означает на другой модели что-то иное, ему даётся собственное имя, а не переиспользуется старое.
- Таблицы могут опираться друг на друга (`...AC3221_CONTROLS`), если устройство действительно разделяет управляющие элементы - укажите это в комментарии и назовите подтверждающие данные.

## 2. Каждый регистр требует подтверждения

- Регистр можно сопоставить только при наличии **(а) измерения на устройстве** - значение изменилось после действия пользователя в приложении, либо устройство отреагировало на запись из ioBroker - **или (б) двух независимых источников** (например, существующие таблицы этого адаптера плюс kongo09/philips-airpurifier-coap или tinkerologie/ha-philips-airpurifier). Одной справочной таблицы недостаточно.
- Не подтверждено? Оставьте регистр в `unknownStates.*` и перечислите его в комментарии к таблице модели с наблюдаемым значением и тем, чего не хватает. Никогда не придумывайте семантику: неверное имя хуже сырого кода.
- Если измерение пользователя расходится со справочной таблицей, измерение пользователя важнее - укажите, какой вариант победил и почему.
- Запишите подтверждение рядом с записью: кто что измерил, номер issue на GitHub, наблюдаемое значение. Комментарии - это документация решения; позднейший читатель должен иметь возможность проверить его без обращения к issue.

## 3. Объекты состояний

- Указывайте конкретную роль в записи (`role: 'level.mode'` для списка выбора, `level.temperature`, `value.humidity`, ...). Справка: `docs/en/dev/stateroles.md` в ioBroker.docs. Роль `level.*` может стоять только у записываемого состояния.
- У управляющего элемента есть `control: true`, `rawType`, `options` (сырое -> понятное) и, если устройству при записи нужно другое сырое значение, `writeOptions`. Для числовых управляющих элементов задавайте `min`, `max`, `step` и `unit`, когда диапазон известен.
- Кнопки: `role: 'button'`, `type: 'boolean'`, `read: false`, `write: true`; подтверждайте состояние после выполнения действия.
- Записанный управляющий элемент подтверждается **следующим кадром статуса** (`confirmPendingControl` в `main.js`), а не ответом устройства `{"status":"success"}` - этот ответ означает только «запрос разобран».

## 4. Соглашения по кодированию

- Обычный JavaScript в стиле CommonJS, проверка типов через JSDoc с `npm run check`. JSDoc должен быть полным.
- Таймеры - только через `adapter.setTimeout` / `adapter.clearTimeout` (js-controller очищает их при выгрузке). `setImmediate` допустим.
- `npm run lint` и `npx prettier --check` без ошибок для каждого затронутого файла. Не переформатируйте файлы, которые вы не меняли.
- Логирование: неизвестный регистр - один раз на уровне info, неудачное управление - на уровне warn, всё остальное - на уровне debug.

## 5. Новая модель устройства поставляется со всем этим

1. Таблица в `MODEL_MAPPING` с комментариями-подтверждениями из правила 2.
2. Опция в выпадающем списке моделей в `admin/jsonConfig.json` (по алфавиту).
3. Тесты в `test/testMapping.js`: кадр статуса, переименованный сквозным образом, полезная нагрузка записи для каждого управляющего элемента и оба списка моделей (`bestMatchingModels`, `modelsOwningRawKey`) расширены.
4. Строка в таблице **и** короткий раздел в `docs/devices.md` и `docs/devices_de.md` - что работает, что подтверждено на реальном оборудовании, что остаётся в `unknownStates`.
5. Строка в журнале изменений под `### **WORK IN PROGRESS**` в `README.md`: написанная для пользователей (эффект, а не реализация), с `(your github name)` в начале и `(GitHub #issue)` в конце.

## Команды

```
npm run check         # tsc over the JSDoc types
npm run lint          # eslint
npm run test:js       # unit tests
npm run test:package  # package / io-package consistency
npm test              # test:js + test:package
```
---
chapters: {"pages":{"en/adapterref/iobroker.smart-text2command/README.md":{"title":{"en":"ioBroker.smart-text2command"},"content":"en/adapterref/iobroker.smart-text2command/README.md"},"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md":{"title":{"en":"Testanleitung ohne echte Geräte"},"content":"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md"},"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md":{"title":{"en":"Example sentences for smart-text2command (English)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md"},"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md":{"title":{"en":"Beispielsätze für smart-text2command (Deutsch)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md":{"title":{"en":"`sendTo`-API für andere ioBroker-Adapter"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md":{"title":{"en":"Konfigurierte `sendTo`-Aktion für eigene Intents"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md"},"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md":{"title":{"en":"Entwicklung und technische Architektur"},"content":"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md"},"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md":{"title":{"en":"ioBroker.smart-text2command – Technische Spezifikation"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smart-text2command/README.md
title: ioBroker.smart-text2command
hash: +OAayjbZkn+t1Ucz2Q1UOZl2tcpQvyLVTJbEsIEkoD4=
---
# IoBroker.smart-text2command
![Логотип](https://raw.githubusercontent.com/oweitman/ioBroker.smart-text2command/main/admin/smart-text2command.png)

![npm version](https://img.shields.io/npm/v/iobroker.smart-text2command.svg)
![загрузки npm](https://img.shields.io/npm/dm/iobroker.smart-text2command.svg)
![Установка](https://iobroker.live/badges/smart-text2command-installed.svg)
![Стабильная версия](https://iobroker.live/badges/smart-text2command-stable.svg)

**smart-text2command** понимает текстовые команды на немецком и английском языках для одобренных устройств ioBroker. Анализ текста и обработка команд выполняются локально.
Вы можете вводить команды в тестовой лаборатории, подключить другой адаптер через `sendTo` или записать текст в состояние `input.text` только для анализа. Адаптер не включает распознавание речи (STT); распознанный текст может предоставить внешний сервис.

## Быстрый старт
Вам понадобятся **Node.js 22 или новее** и **ioBroker Admin 8 или новее**.
Для первого теста достаточно виртуального состояния под `0_userdata.0`.
В [руководство по тестированию для конфигураций без физических устройств](/#/docs/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md) пошагово описано, как его создать.

1. Установите и включите `smart-text2command`. Дождитесь, пока `info.modelStatus`

является `ready`. Обучение может занять некоторое время при первом запуске или после изменения встроенных обучающих данных.

2. В **Enums** ioBroker назначьте устройство или его канал как минимум

одну **комнату или функцию**. Например, создайте канал "Lamp" в "Living room" с логическим состоянием `POWER`, ролью `switch`, `read: true` и `write: true`.

3. Откройте **Devices** в настройках адаптера и выберите **Rescan devices**, если

необходимо. Включите устройство и подтвердите нужные действия для его точки данных. Включённое устройство не может выполнить действие, пока это действие не подтверждено.

4. Откройте **Test lab**, выберите **Analyze** и введите

`Turn on the lamp in the living room`. Нажмите **Enter**, чтобы отправить его. Проверьте обнаруженное действие и целевое состояние. Только **Execute** отправляет одобренную операцию записи в ioBroker.

Вкладка «Устройства» показывает существующие устройства, которые имеют поддерживаемую возможность (capability) и по меньшей мере одно назначение комнаты или функции. Поиск устройств запускается при старте адаптера и при выборе <b>Пересканировать устройства</b>. Изменения объектов ioBroker, внесенные после запуска, появляются после пересканирования или перезапуска адаптера. Пересканирование скрывает объекты, которых больше не существует; удалять точки данных вручную не нужно.

## Поддерживаемые команды
| Назначение | Пример | Требование |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Переключение устройства | "Включи лампу в гостиной" / "Выключи её" | Доступное для записи логическое состояние с ролью `switch`; approve `turnOn`/`turnOff` |
| Установка числового значения | "Установи яркость на 40 процентов" или "Установи ламели в гостиной на 50 процентов" | Записываемое состояние с ролью `value`/`value.*` или `level`/`level.*`; одобрить `setValue` |
| Чтение значения | «Какая температура в спальне?» или «Каково значение ламелей жалюзи в гостиной?» | Состояние `value`/`value.*`, `level`/`level.*`, `sensor`/`sensor.*` или `indicator`/`indicator.*` доступно для чтения; одобрить `getValue` |
| Нажатие кнопки          | "Нажмите кнопку UP на жалюзи в гостиной"                                                                       | Записываемое логическое состояние с ролью `button`/`button.*`; подтвердить `press`                                                      |
| Нажатие кнопки | "Нажми кнопку ВВЕРХ на жалюзи в гостиной" | Записываемое логическое состояние с ролью `button`/`button.*`; подтвердите `press` |
| Вопросы о составе инвентаря | "Какие комнаты вам известны?", "Какие устройства есть в гостиной?", "Какие функции есть у лампы в гостиной?" | Доступные, включенные и одобренные устройства |

**Функция** ioBroker из `enum.functions.*` объединяет устройство, например, в группу "Освещение" или "Затенение". **Точка данных** - это имя, которое определяет конкретное свойство, например "Position" или "Slats". Адаптер сначала использует `common.name`, а затем последний сегмент ID состояния. Также можно задать псевдонимы устройств для каждого языка. Чтобы добавить новое название устройства, достаточно добавить его как псевдоним; повторное обучение модели для этого не требуется.

Логические состояния `sensor` и `indicator`, включая их подроли, доступны как общие значения только для чтения. Ответы содержат `On`/`Off` на английском языке или `An`/`Aus` на немецком, без вывода таких значений, как открыто/закрыто или тревога/норма, из подроли.

Числа могут поступать словами, например «fifty percent», «twenty-one point five» или «einundzwanzig Komma fünf». Если команда записи не содержит значения, адаптер запрашивает его. Если устройство, комната или точка данных неоднозначны, адаптер задает уточняющий вопрос. Достаточно короткого ответа, например «Living room», «Position» или «50 percent»; повторять всю команду не нужно. Если распознавание речи выдает похожее, но неточное название комнаты, устройства или функции, адаптер просит вас подтвердить предложенное название, прежде чем его использовать.

**Analyze** показывает только запланированный доступ. **Execute** может использовать только включенные устройства и явно одобренные действия. Отправка команды записи не подтверждает итоговое состояние устройства; действие чтения может вернуть считанное значение.
Изменения цели, типа, прав чтения/записи или диапазона значений точки данных могут сделать её одобрение недействительным. Проверьте и обновите соответствующее одобрение на вкладке Devices.

В двух документах дается обзор возможностей командных фраз.

- [Английский](/#/docs/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md)
- [Немецкий](/#/docs/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md)

## Управление устройствами и подтверждениями
В разделе **Устройства** можно фильтровать по имени, комнате, функции ioBroker и возможности.
Карточки можно развернуть по отдельности или все сразу. Технический ID отображается рядом с именем каждого устройства. Каждая карточка показывает назначения комнаты и функции, псевдонимы, а также доступные действия чтения и записи для каждой точки данных. Элементы управления для всего устройства позволяют одновременно разрешить или отозвать несколько действий чтения или записи. Отдельные элементы управления при этом остаются доступными.

Ниже подтверждений действий вы можете развернуть редактор алиасов, а для логических точек данных, доступных для чтения, также редактор выходных слов. Выходные слова необязательны и задаются отдельно для каждой точки данных и каждого языка. Если поля пустые, используются значения по умолчанию `An`/`Aus` или `On`/`Off`.

Новые устройства по умолчанию отключены. Перед подтверждением действия проверьте его целевое состояние, тип данных, диапазон значений и права на чтение/запись. Неизвестные или связанные с безопасностью роли, а также неразрешённые цели алиасов не предлагаются как исполняемые действия. Адаптер опирается на существующие права ioBroker и не выполняет команды операционной системы.

## Тестовая лаборатория и обсуждения
В Test lab ввод пользователя и ответы, которые можно озвучить, отображаются в виде чата. Под чатом технические диагностические данные показывают интент, уверенность, обнаруженные комнаты, кандидатов устройств и точек данных, а также запланированный доступ. **Выполнить** определяет, может ли одобренное действие фактически выполниться; **Enter** отправляет сообщение.

Вы можете ответить на уточняющий вопрос коротким сообщением в течение пяти минут. Пока вопрос открыт, сообщение вроде "Stop" или "Cancel" завершает разговор. **New session** запускает отдельный разговор. **Session history** сохраняет запросы Test lab и их технические результаты, чтобы вы могли снова открыть или удалить предыдущие разговоры. Хранится до 30 сессий по 50 запросов в каждой.

В **Настройках** вы можете выбрать язык по умолчанию и включить запись внешних `processText` запросов в ту же историю. Эта дополнительная запись **выключена по умолчанию**. Когда она включена, в истории отображаются источник и вызывающий адаптер. В [Руководство по API](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md) описаны отдельные сессии для нескольких пользователей, `clarificationId`, срок действия и форматы ответов.

## Пользовательские интенты
В **Intents** вы можете создавать собственные интенты с примерами для обучения и одним из следующих типов действий:

- **Действие с устройством**: `turnOn`, `turnOff`, `setValue`, `press`, `getState`, или

`getValue` на подходящей, утвержденной точке данных.

- **Шаблон ответа**: фиксированный ответ для каждого языка,

без обращения к устройству.

- **Вызов sendTo**: настроенный получатель, команда и шаблон сообщения в формате JSON.

Необязательные строковые и числовые параметры можно извлечь из текста или получить через уточняющие вопросы.

Пользовательскому интенту сейчас требуется **как минимум два обучающих примера на каждом настроенном языке**. Редактор изначально показывает только выбранный язык, а другие поддерживаемые языки можно добавить по одному. Примеры должны выражать один и тот же интент разными глаголами и синтаксическими конструкциями. Отличайте команды чтения от команд записи, а включение от выключения. Используйте реалистичные устройства, комнаты и значения, но избегайте неоднозначных команд с несколькими действиями и временных условий. После сохранения переобучите модель в разделе **Training**: новые примеры вступают в силу только после обучения. Новая модель заменяет активную только после прохождения проверок регрессии, а предыдущую модель можно восстановить в том же разделе.

Для строкового состояния с возможностью записи можно создать интент `Play favorite` с помощью **Действие устройства → Установить значение**. Примерами для обучения могут быть `Play favorite` и `Start favorite`, а также их немецкие варианты. После включения устройства, подтверждения действия записи и обучения `Play favorite SWR` записывает `SWR` в соответствующее состояние. Если значение не указано, адаптер запросит его.

**Промпт для генерации дополнительных вариантов для обучения:**

```text
Generate 10 German and 10 English training sentences for my ioBroker intent "<INTENT-ID>".
The intended action is: <ACTION AND MEANING>.
Examples that belong to it: <2–3 EXAMPLES>.
Similar but different intents are: <COUNTEREXAMPLES>.

Every sentence must express exactly this one intent. Vary sentence structure,
politeness, verbs, devices, rooms, and numbers/values where appropriate. Avoid
multiple actions, time conditions, exceptions, negation, and ambiguous wording.
Do not include near-duplicates or comments. Return two blocks, "de" and "en",
with one sentence per line so I can paste them directly into the input fields.
```

Проверяйте предложения, сгенерированные ИИ, перед сохранением: пример с неправильным смыслом может снизить точность распознавания для других интентов. Вы можете дублировать существующий пользовательский интент с помощью значка копирования, а затем отредактировать его.

### Подключение пользовательского интента через `sendTo`
Выберите **sendTo call**, укажите экземпляр получателя, например `javascript.0`, команду, например `toScript`, и корректный объект JSON. Если сообщение содержит только фиксированные значения, достаточно примеров для обучения, а параметры и шаблоны извлечения оставьте пустыми. Динамический параметр занимает целиком одно JSON-значение, например `{"$param":"value"}`. Для него задайте тип, уточняющий вопрос и шаблоны извлечения для каждого языка. Получатель должен вернуть через свой callback объект, например `{"version":1,"status":"success","text":"Done."}`.
Адаптер использует `text` в качестве ответа.
В [руководство по конфигурации](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md) приведен полный пример с целевым скриптом на JavaScript.

### Экспорт и импорт интентов
В разделе **Settings** можно выбрать, какие пользовательские интенты экспортировать. При импорте JSON-файла можно так же выбирать отдельные записи; они добавляются к существующим пользовательским интентам. Существующий ID никогда не перезаписывается.
Устройства, псевдонимы и подтверждения действий в файл не входят. После импорта переобучите модель.

Формат импорта - JSON в кодировке UTF-8 с `schemaVersion: 1` и массивом `intents`. Каждый ID начинается с буквы и далее может содержать только буквы, цифры, `_`, `-` или `.` (до 100 символов). ID, начинающиеся с `device.`, а также ID `None` зарезервированы. Каждая запись должна содержать `source: "user"`, `enabled`, не менее двух обучающих примеров на каждом настроенном языке и корректный `action`.

Пример шаблона ответа:

```json
{
    "schemaVersion": 1,
    "intents": [
        {
            "id": "user.greeting",
            "source": "user",
            "enabled": true,
            "utterances": {
                "de": ["Sag Hallo", "Begrüße mich"],
                "en": ["Say hello", "Greet me"]
            },
            "action": {
                "kind": "response",
                "response": { "de": "Hallo!", "en": "Hello!" }
            }
        }
    ]
}
```

Для действия устройства `action` может быть `{"kind":"capability","operation":"turnOn"}`.
В [Руководство по действию sendTo](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md) описывается формат исходящего вызова `sendTo`.

## Вызов из другого адаптера
Другой адаптер отправляет `processText` в `smart-text2command.0`. Каждому запросу необходимы `requestId`, `text` и `mode` (`analyze` или `execute`). Вызов требует callback, его результат находится в `reply.message`.

```json
{
    "requestId": "command-1",
    "sessionId": "living-room-voice-device",
    "language": "en",
    "text": "What is the temperature?",
    "mode": "execute"
}
```

Если результат содержит `status: "clarification"`, озвучьте его ответ и отправьте следующий пользовательский ввод с **новым** `requestId`, тем же `sessionId` и возвращенным `clarification.id` в качестве `clarificationId`. Без `clarificationId` ввод начинает новый запрос. В [Документация по API sendTo](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md) показан полный вызов, JSON-ответы и случаи ошибок.

В качестве альтернативы запишите текст в `smart-text2command.0.input.text`. Этот путь **только анализирует** текст и никогда не выполняет действие с устройством. Ответ появляется в `output.response`, а структурированный результат в `output.result`.

## Устранение неполадок
| Симптом                                          | Проверка                                                                                                   |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Устройство отсутствует на вкладке Devices | Назначение комнаты или функции, поддерживаемая роль состояния и `read`/`write`; затем используйте **Повторное сканирование устройств** |
| "Action planned" вместо изменения устройства | В Test lab всё ещё выбран **Analyze** |
| Устройство найдено, но действие отклонено | Устройство **включено**, есть соответствующее индивидуальное или общее для всех устройств разрешение, и точка данных по-прежнему существует |
| "Capability has changed"                         | Проверьте целевое состояние и метаданные; повторно подтвердите затронутое действие                                  |
| Срок действия уточняющего вопроса истекает                     | Ответьте в течение пяти минут, используя те же `sessionId` и `clarificationId`                              |
| Срок действия уточняющего вопроса истекает | Ответьте в течение пяти минут, используя тот же `sessionId` и `clarificationId` |

Дополнительная информация: [Руководство по тестированию](/#/docs/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md), [sendTo API](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md), [Конфигурация intent для sendTo](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md), [разработка и архитектура](/#/docs/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md) и [техническая спецификация](/#/docs/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md).

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**

-->
### 0.0.17 (2026-11-25)

- add roles sensor and indicator
- By default, the system responds to Boolean values ​​with "An/Aus" or "On/Off."
  It is also possible to define custom terms—for example, for a door, you could
  use "geöffnet/geschlossen" or "opened/closed."

### 0.0.16 (2026-11-25)

- add clarification functionality for sendto scripts

### 0.0.15 (2026-11-24)

- Performance improved; external objects are no longer continuously
  monitored for changes.

### 0.0.14 (2026-11-23)

- Implemented the option for relative values and color names

### 0.0.13 (2026-11-17)

- update advices of repochecker
- rework readme
- Own intents can now also be maintained in just a single language.
- fix test

## License

MIT. See [LICENSE](https://github.com/oweitman/ioBroker.smart-text2command/blob/main/LICENSE)
Copyright (c) 2026 oweitman <oweitman@gmx.de>".
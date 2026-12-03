---
chapters: {"pages":{"en/adapterref/iobroker.smart-text2command/README.md":{"title":{"en":"ioBroker.smart-text2command"},"content":"en/adapterref/iobroker.smart-text2command/README.md"},"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md":{"title":{"en":"Testanleitung ohne echte Geräte"},"content":"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md"},"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md":{"title":{"en":"Example sentences for smart-text2command (English)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md"},"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md":{"title":{"en":"Beispielsätze für smart-text2command (Deutsch)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md":{"title":{"en":"`sendTo`-API für andere ioBroker-Adapter"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md":{"title":{"en":"Konfigurierte `sendTo`-Aktion für eigene Intents"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md"},"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md":{"title":{"en":"Entwicklung und technische Architektur"},"content":"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md"},"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md":{"title":{"en":"ioBroker.smart-text2command – Technische Spezifikation"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md
title: API `sendTo` для других адаптеров ioBroker
hash: mbdfH9OTs30QzMiV3RMynhyB7jRW7H0cjhZB0VedYwA=
---
# `sendTo`-API для других адаптеров ioBroker
Это руководство описывает текущий вызов `smart-text2command` из другого экземпляра адаптера ioBroker. Целью является, например, `smart-text2command.0`. Для другого индекса экземпляра имя цели необходимо соответственно изменить.

## Вызов и ответ
Вызывающий адаптер отправляет команду `processText` с JSON-объектом целевому экземпляру. **Callback обязателен:** целевой экземпляр в настоящее время не обрабатывает сообщения без callback. В callback результат находится в `reply.message`. `sendTo` не возвращает результат обработки в виде прямого возвращаемого значения.

```ts
import { randomUUID } from 'node:crypto';

this.sendTo(
    'smart-text2command.0',
    'processText',
    {
        requestId: randomUUID(),
        sessionId: 'sprachgeraet-wohnzimmer',
        language: 'de',
        text: 'Welche Temperatur',
        mode: 'execute',
    },
    reply => {
        if (!reply || reply instanceof Error) {
            this.log.warn(`Keine Antwort von smart-text2command: ${String(reply)}`);
            return;
        }
        const result = reply.message as Record<string, unknown>;
        if (typeof result?.error === 'string') {
            this.log.warn(`API-Aufruf fehlgeschlagen: ${result.error}`);
            return;
        }
        // result.status und result.response auswerten;
        // bei status === 'clarification' result.clarification.id merken.
        this.log.info(String(result.response));
    },
    { timeout: 30_000 },
);
```

`reply.message` - это либо `CommandResult`, либо, если запрос отклонён маршрутизатором сообщений, объект `{ "error": "..." }`. Вызывающий адаптер также должен обрабатывать отсутствие callback-вызова или ошибку транспорта.

## Формат запроса
| Поле              | Обязательное        | Значение                                                                                                                                                                                      |
| ----------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `requestId`       | да                  | Новый уникальный ID **для каждого раунда диалога**. Идентичный запрос с тем же ID в течение пяти минут возвращает тот же результат; тот же ID с другим содержимым отклоняется. |
| `mode`            | да                  | `analyze` не планирует действия и не читает и не записывает состояние устройства; `execute` может выполнять разрешенные действия. При продолжении режим должен оставаться тем же.                                  |
| `sessionId`       | нет                 | Стабильный ID для **одного** независимого разговора, например сеанса голосового устройства или пользователя. При каждом продолжении используйте точно такой же.                                                 |
| `language`        | нет                 | Сейчас `de` или `en`; если не указано, используется настроенный язык по умолчанию. Тексты для конкретных языков находятся в языковых файлах.                                                                  |
| `clarificationId` | только при продолжении | ID из `result.clarification.id`. Связывает краткий ответ ровно с одним открытым уточняющим вопросом. |
| `selection`       | нет                | Необязательный технический ID из `result.clarification.options[].id`, например для кнопки. Для голосовых ответов достаточно `text`. `selection` требует `clarificationId`.             |
| `selection`       | нет                | Необязательный технический ID из `result.clarification.options[].id`, например для кнопки. Для голосовых ответов достаточно `text`. `selection` требует `clarificationId`.             |

Каждое из полей `requestId`, `sessionId` и `clarificationId` может содержать только от 1 до 100 символов из `A–Z`, `a–z`, `0–9`, `.`, `_`, `:` и `-`.
Для `selection` допускается не более 100 символов и не допускаются управляющие символы.
Маршрутизатор сообщений отклоняет сериализованные запросы длиной более 65 536 символов.

## Необязательная история сессии
В настройках адаптера в разделе **Настройки** администратор может включить опцию **Сохранять внешние запросы sendTo в истории сессий**. По умолчанию она выключена. Если опция включена, запросы `processText` и их ответы отображаются в истории сессий вместе с сессиями тестовой лаборатории. Там также показываются источник и вызывающий адаптер. Сохранение ограничено 30 сессиями, в каждой из которых может быть до 50 запросов.

Запросы с одинаковым `sessionId` от одного и того же отправителя и пользователя собираются в одну историю. Одинаковые session-ID других отправителей или пользователей остаются отдельными. Без `sessionId` каждый `requestId` получает собственную историю. Если сохранение не удалось, результат обработки сохраняется и дополнительно содержит `historyError: "HISTORY_SAVE_FAILED"`.

## Многоэтапные диалоги
Вызов **без** `clarificationId` всегда начинает новый запрос, даже если отправляется тот же `sessionId`. При этом ранее открытый уточняющий вопрос для той же комбинации отправителя, пользователя и сеанса завершается. Вызов **с** `clarificationId` пытается понять текст как ответ именно на этот уточняющий вопрос. Если ответ не подходит, адаптер повторяет вопрос с тем же ID и не выполняет текст как новую команду.

Пример продолжения после вопроса «Какая температура?»:

```json
{
    "requestId": "req-2",
    "sessionId": "sprachgeraet-wohnzimmer",
    "language": "de",
    "text": "Wohnzimmer",
    "mode": "execute",
    "clarificationId": "<id aus der vorigen Antwort>"
}
```

Если после «Wohnzimmer» остаются несколько подходящих устройств, адаптер выдаёт новый запрос уточнения с новым `clarificationId`. Вызывающая сторона заменяет сохранённый ID и в следующем раунде отправляет, например, только «Heizung».
Исходное намерение сохраняется. Так же продолжаются и запросы уточнения по помещению, функции и значению.

Открытый уточняющий вопрос истекает через пять минут или при перезапуске адаптера. Следующий ответ с этим ID получит `status: "rejected"`, `errorCode: "CLARIFICATION_EXPIRED"` и озвучиваемое пояснение. Неизвестный ID или ID из другой комбинации отправителя/пользователя/сессии так же будет отклонён. ID после успешного продолжения считается использованным.

Полные ответы вроде «Стоп», «Отмена» или «Забудь» завершают открытый уточняющий вопрос, если вызывающая сторона передаёт `clarificationId`. Результат содержит `status: "cancelled"` и озвучиваемый текст `response`. Уточняющий вопрос не называет эти варианты отмены. Если же нужно намеренно начать новую команду, вызывающая сторона опускает `clarificationId`.

## Оценка результата
Обработанный результат содержит как минимум `requestId`, `status`, `language` и текст `response`, подходящий для отображения или голосового вывода.

| `status`        | Значение для вызывающего кода                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `clarification` | `response` вывести или озвучить; `clarification.id` сохранить вместе с `sessionId` и `mode` для следующего ответа. `clarification.key` может быть, среди прочего, `room`, `device`, `capability`, `value`, `parameter` или `sendToOption`; при `parameter` `clarification.parameter` называет отсутствующий параметр. `options` при необходимости содержит технические ID и отображаемые имена. При `sendToOption` следующий ответ может быть ID опции или отображаемым именем; адаптер затем повторно вызывает настроенный получатель `sendTo`. |
| `success`       | `response` выводить или озвучивать. В режиме анализа `actions[].status: "planned"` только описывает план. В режиме выполнения `accepted` при операциях записи означает, что команда передана; подтверждённое состояние устройства этим не утверждается. Операции чтения могут вернуть подтверждённое значение.                                                                                                                                                                                                                                          |
| `cancelled`     | Вывести подтверждение отмены из `response`; удалить сохранённый ID уточняющего запроса.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `rejected` | Вывести `response`; проанализировать `errorCode` для технической обработки. Никаких действий не выполнено. |
| `error`         | Ошибка обработки или выполнения; проанализируйте `response` и, при необходимости, `errorCode`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `error`         | Ошибка обработки или выполнения; проанализируйте `response` и при необходимости `errorCode`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

`analysis`, `candidates`, `intent`, `confidence`, `modelVersion` и `durationMs` являются дополнительными диагностическими полями. Вызывающий адаптер должен опираться в управлении диалогом на `status` и `clarification`, а не на уверенность NLP или формулировку `response`. Ошибки маршрутизатора сообщений появляются как `{ "error": "..." }`, а не как `CommandResult`; текст этого поля не всегда является стабильным кодом ошибки. Известные технические ошибки маршрутизатора: `RATE_LIMITED` и `REQUEST_TOO_LARGE`.

### Примеры JSON для типов обратной связи
Следующие примеры показывают ** `reply.message` **, а не оболочку сообщения ioBroker. ID устройств и состояний приведены для примера; необязательные поля могут отсутствовать в зависимости от запроса.

**Уточняющий вопрос с выбором устройства** после `requestId: "req-1"` и «Какая температура»:

```json
{
    "requestId": "req-1",
    "status": "clarification",
    "language": "de",
    "intent": "device.getValue",
    "response": "Ich habe das Gerät nicht eindeutig verstanden. Meintest du Heizung (Wohnzimmer), Temperatursensor (Schlafzimmer)?",
    "clarification": {
        "id": "a89a5821-c40e-4e03-8810-0f2284c3563e",
        "key": "device",
        "options": [
            { "id": "0_userdata.0.test_heizung_wohnzimmer", "label": "Heizung (Wohnzimmer)" },
            { "id": "0_userdata.0.test_sensor_schlafzimmer", "label": "Temperatursensor (Schlafzimmer)" }
        ]
    }
}
```

**Несоответствующий ответ:** Уточняющий вопрос остается открытым с **тем же** ID. Вызывающая сторона может снова попросить пользователя ответить.

```json
{
    "requestId": "req-2",
    "status": "clarification",
    "language": "de",
    "intent": "device.getValue",
    "response": "Die Antwort passt nicht zur Rückfrage. Ich habe das Gerät nicht eindeutig verstanden. Meintest du Heizung (Wohnzimmer), Temperatursensor (Schlafzimmer)?",
    "errorCode": "INVALID_SELECTION",
    "clarification": {
        "id": "a89a5821-c40e-4e03-8810-0f2284c3563e",
        "key": "device",
        "options": [
            { "id": "0_userdata.0.test_heizung_wohnzimmer", "label": "Heizung (Wohnzimmer)" },
            { "id": "0_userdata.0.test_sensor_schlafzimmer", "label": "Temperatursensor (Schlafzimmer)" }
        ]
    }
}
```

**Уточнение значения:** при `key: "value"` может отсутствовать `options`. В качестве следующего ответа достаточно, например, `text: "25 Grad"` с этой `clarificationId`.

```json
{
    "requestId": "set-1",
    "status": "clarification",
    "language": "de",
    "intent": "device.setTemperature",
    "response": "Welchen Wert soll ich setzen?",
    "clarification": {
        "id": "27dd43e1-26c8-47fc-8175-e1259cb3988d",
        "key": "value"
    }
}
```

**Успешный анализ** (`mode: "analyze"`): `planned` означает, что состояние устройства не было ни прочитано, ни записано.

```json
{
    "requestId": "check-1",
    "status": "success",
    "language": "de",
    "intent": "device.getValue",
    "response": "Geplant: Wert von Heizung im Raum Wohnzimmer lesen.",
    "actions": [
        {
            "deviceId": "0_userdata.0.test_heizung_wohnzimmer",
            "stateId": "0_userdata.0.test_heizung_wohnzimmer.IST",
            "status": "planned"
        }
    ],
    "analysis": {
        "plan": {
            "action": "getValue",
            "operation": "read",
            "stateId": "0_userdata.0.test_heizung_wohnzimmer.IST"
        },
        "policyDecision": "allowed"
    }
}
```

**Успешное чтение** (`mode: "execute"`): `confirmed` содержит фактически прочитанное значение.

```json
{
    "requestId": "req-3",
    "status": "success",
    "language": "de",
    "intent": "device.getValue",
    "response": "Der Wert von Heizung im Raum Wohnzimmer beträgt 21 °C.",
    "actions": [
        {
            "deviceId": "0_userdata.0.test_heizung_wohnzimmer",
            "stateId": "0_userdata.0.test_heizung_wohnzimmer.IST",
            "status": "confirmed",
            "value": 21
        }
    ]
}
```

**Успешная запись** (`mode: "execute"`): `accepted` подтверждает передачу команды, но не последующее состояние устройства.

```json
{
    "requestId": "set-2",
    "status": "success",
    "language": "de",
    "intent": "device.setTemperature",
    "response": "Der Befehl, Solltemperatur von Heizung im Raum Wohnzimmer auf 25 °C zu setzen, wurde übergeben.",
    "actions": [
        {
            "deviceId": "0_userdata.0.test_heizung_wohnzimmer",
            "stateId": "0_userdata.0.test_heizung_wohnzimmer.SOLL",
            "status": "accepted"
        }
    ]
}
```

Для предоставленного логического состояния (boolean state) с ролью `button` или `button.*` адаптер использует действие `press`. Текст „Drücke AUF am Rollladen im Wohnzimmer“ запускает однократную операцию записи с `true`. Кнопка не поддерживает действия включения или выключения.

```json
{
    "requestId": "press-1",
    "status": "success",
    "language": "de",
    "intent": "device.press",
    "response": "Der Tastendruck für AUF von Rollladen im Raum Wohnzimmer wurde übergeben.",
    "actions": [
        {
            "deviceId": "0_userdata.0.test_rollladen_wohnzimmer",
            "stateId": "0_userdata.0.test_rollladen_wohnzimmer.AUF",
            "status": "accepted"
        }
    ]
}
```

**Отмена** открытого уточняющего запроса кнопкой „Abbrechen“ с действительным `clarificationId`:

```json
{
    "requestId": "cancel-1",
    "status": "cancelled",
    "language": "de",
    "response": "Okay, die Anfrage wurde abgebrochen."
}
```

**Запрос отклонён**, вот просроченный уточняющий вопрос. Другие причины отказа также описаны в `errorCode` и `response`.

```json
{
    "requestId": "req-4",
    "status": "rejected",
    "language": "de",
    "response": "Die Rückfrage ist abgelaufen. Bitte stelle die Anfrage erneut.",
    "errorCode": "CLARIFICATION_EXPIRED"
}
```

**Ошибка обработки** как `CommandResult`:

```json
{
    "requestId": "req-5",
    "status": "error",
    "language": "de",
    "response": "Verarbeitung fehlgeschlagen.",
    "errorCode": "PROCESSING_ERROR"
}
```

**Ошибка чтения:** здесь `actions[].status` содержит значение `failed`. Остальные поля остаются в формате `CommandResult`.

```json
{
    "requestId": "read-err-1",
    "status": "error",
    "language": "de",
    "intent": "device.getValue",
    "response": "Der Datenpunkt liefert derzeit keinen Wert.",
    "errorCode": "STATE_UNAVAILABLE",
    "actions": [
        {
            "deviceId": "0_userdata.0.test_heizung_wohnzimmer",
            "stateId": "0_userdata.0.test_heizung_wohnzimmer.IST",
            "status": "failed",
            "message": "STATE_UNAVAILABLE"
        }
    ]
}
```

**Действие, отклонённое при повторной проверке:** `actions[].status: "rejected"` может возникнуть, если разрешение перестаёт действовать непосредственно перед выполнением.

```json
{
    "requestId": "write-err-1",
    "status": "rejected",
    "language": "de",
    "intent": "device.setTemperature",
    "response": "Diese Aktion ist für das Gerät nicht freigegeben.",
    "errorCode": "ACTION_NOT_APPROVED",
    "actions": [
        {
            "deviceId": "0_userdata.0.test_heizung_wohnzimmer",
            "stateId": "0_userdata.0.test_heizung_wohnzimmer.SOLL",
            "status": "rejected",
            "message": "ACTION_NOT_APPROVED"
        }
    ]
}
```

**Ошибка маршрутизатора сообщений:** у этого формата нет `status`, нет `requestId` и нет пригодного для озвучивания `response`-текста. Его необходимо распознать как `CommandResult` до разбора.

```json
{
    "error": "RATE_LIMITED"
}
```

### Собственный intent с исходящим действием `sendTo`
Если собственный intent запускает вызов `sendTo`, настроенный администратором, внешний результат `processText` остаётся `CommandResult`. Недостающие параметры обрабатываются так же, как и другие уточняющие вопросы:

```json
{
    "requestId": "req-2001",
    "status": "clarification",
    "language": "de",
    "intent": "sendeWert",
    "response": "Bitte gib den Wert an.",
    "clarification": {
        "id": "clarification-2001",
        "key": "parameter",
        "parameter": "wert"
    }
}
```

После полного ввода адаптер берет произносимое `text` из версионированного объекта-получателя и использует его как `response`:

```json
{
    "requestId": "req-2002",
    "status": "success",
    "language": "de",
    "intent": "sendeWert",
    "response": "Der Befehl wurde ausgeführt."
}
```

Конфигурация и объект ответа получателя описаны в [SENDTO_INTENT_ACTION_SPECIFICATION.md](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md).

## Параллельные пользователи и права доступа
Адаптер привязывает уточняющие вопросы к отправителю ioBroker `message.from`, необязательному пользователю `message.user` и `sessionId`. Вызывающий адаптер должен назначать разные `sessionId` для одновременно идущих разговоров и отдельно сохранять соответствующий `clarificationId` для каждого разговора. Если у него есть **надежно аутентифицированный** ID пользователя ioBroker, он может передать его через параметр `sendTo` `user`. Адаптер может и сам технически задать это значение, поэтому оно не заменяет проверку в вызывающем адаптере. Двух человек у одного и того же голосового устройства без информации о личности от вызывающего сервиса надежно разделить невозможно.

`processText` не требует входа администратора от отправителя. Администратор постоянно разрешает устройства и конкретные действия или настраивает для собственных intent фиксированного получателя `sendTo` с командой и рамкой сообщения. `execute` проверяет разрешения устройств; для собственного intent `sendTo` используются исключительно настроенные цели и проверенные параметры. Если вызывающий адаптер принимает тексты от внешних или недоверенных пользователей, **он** должен решать, кто может использовать `execute`. `sessionId` и `clarificationId` не являются подтверждениями прав доступа. `input.text` - это отдельный интерфейс состояния, который только анализирует данные, и он не подходит для независимых многопользовательских диалогов.

Маршрутизатор в настоящее время ограничивает `processText` 30 вызовами в минуту на каждый отправляющий адаптер (`message.from`), то есть совместно для всех его пользователей.
Вызывающий адаптер при параллельных пользователях должен учитывать это ограничение и обрабатывать `RATE_LIMITED`.
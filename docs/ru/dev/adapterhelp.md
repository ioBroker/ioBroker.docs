---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/adapterhelp.md
title: Сообщение help для ИИ-агентов
lastChanged: 05.12.2026
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
hash: KpzB0IZsJQqJKQjT/KKrRnRjH9WsJLlmGrw4hpKXUIU=
---
# Сообщение `help` для ИИ-агентов

ИИ-агент, например ioBroker.pi-agent, MCP-сервер ioBroker или ioBroker.assistant, может обращаться к любому адаптеру
через `sendTo`. Но какие команды понимает адаптер, с какими параметрами и что он возвращает? Без описания агент знает
это только из своего обучения: он угадывает имена и параметры и часто ошибается. Та же проблема у автора скриптов,
который впервые имеет дело с адаптером.

Сообщение `help` отвечает на этот вопрос. Адаптер отвечает на `sendTo('<adapter>.0', 'help', {})` описанием самого
себя, написанным для агента, и объявляет об этом в своём `io-package.json`. Агент опрашивает каждый экземпляр, который
это объявил, и с этого момента знает, что умеет каждый из них.

## io-package.json

```json
"common": {
    "supportedMessages": {
        "help": true
    }
}
```

- `common.supportedMessages` уже есть: добавьте `"help": true`.
- Его ещё нет: создайте его с `"help": true`, а также с `"custom": true`, если `common.messagebox` равно `true`, с
  `"getHistory": true`, если `common.getHistory` равно `true`, и с `"stopInstance": <значение>`, если задано
  `common.supportStopInstance`. Оставьте `messagebox`, `getHistory` и `supportStopInstance` как есть: их читают старые
  контроллеры.

!> Как только `common.supportedMessages` становится объектом, js-controller игнорирует `common.messagebox`. Он создаёт
почтовый ящик (messagebox) экземпляра, если хотя бы одна запись в `supportedMessages` не равна `false`, поэтому одного
`"help": true` достаточно, чтобы получать сообщения.

Схема `io-package.json` и типы (typings) знают `supportedMessages.help`, начиная с js-controller 8.0
(`ioBroker.SupportedMessages`, тип ответа — `ioBroker.HelpAnswer`).

## Ответ

```ts
{
    help: string; // English, plain text
    commands: { command: string; write: boolean; standard?: string }[];
}
```

### commands

Каждая команда, на которую отвечает адаптер, по одному разу: в том числе сама `help` и команды, которые нужны только
для настроек в админке.

- `write: true` для каждой команды, которая что-то делает: отправляет сообщение, включает устройство или управляет
  им, записывает состояния или объекты, меняет конфигурацию, удаляет, запускает, останавливает или восстанавливает
  что-либо. `write: false` — только для команд, которые лишь возвращают информацию. Если сомневаетесь: `true`. По
  этому признаку агент отличает команды, которые только читают, от команд, которые действуют.
- `standard` (необязательно): команда соответствует каталогу [общих команд](/docs/dev/sharedcommands.md) и
  указывается как `"<семейство>.<команда>"`, например `{command: 'snapshot', write: false, standard: 'camera.snapshot'}`.
  Клиент находит все экземпляры, которые умеют что-то определённое, опрашивая `help` всех экземпляров и фильтруя по
  `standard`. Тип `ioBroker.HelpAnswer` в js-controller 8.0 пока не содержит этого поля: объявите тип списка сами,
  как в примере ниже.

### help

Простой текст на английском языке, строки не длиннее 120 символов, в таком порядке:

1. Один короткий абзац: что делает адаптер и что агент может с ним делать.
2. `Commands (sendTo <adapter>.0):` по одной записи на каждую команду, полезную для агента или скрипта:
   `- name {param, optional?}: what it does; answer {...}`. Называйте параметры точно так, как их читает код, с их
   типами, значениями по умолчанию и допустимыми значениями; назовите поля ответа. Команды, которые нужны только для
   настроек в админке (поиск устройств, тесты, вход в учётную запись, списки для полей выбора), — ОДНОЙ строкой в
   конце: «for the settings, not for agents».
3. `States (<adapter>.0.*):` только если агенту нужны состояния, чтобы действовать или понимать ответы, например
   мессенджер, который отправляет сообщение и при записи состояния, или плеер, содержимое которого выбирается записью
   состояний. Иначе пропустите этот раздел.
4. `How to talk to the user:` короткие правила: что спросить перед действием (какой чат, какой получатель, какое
   устройство), какие команды требуют явной просьбы или подтверждения пользователя (удаление, восстановление,
   отпирание, отправка другим людям) и как показывать ответы (имена вместо ID, местное время).

Всё должно быть верно для **этой** версии кода. Прочитайте обработчик сообщений и то, что он вызывает: README
помогает, но решает код. Не описывайте несуществующие команды и не придумывайте параметры. Агент доверяет тексту:
неверное имя параметра стоит неудачного вызова, а отсутствующее «сначала спроси» может отправить сообщение не тому
человеку.

## Пример

Текст и список — в отдельном модуле `src/lib/help.ts` (или `lib/help.js`), для мессенджера:

```ts
/** The commands `onMessage` answers; `write` = it changes something; `standard` = it follows the shared catalog */
export const COMMANDS: { command: string; write: boolean; standard?: string }[] = [
    { command: 'help', write: false },
    { command: 'send', write: true, standard: 'message.send' },
    { command: 'getRecipients', write: false, standard: 'message.getRecipients' },
    { command: 'testConnection', write: false },
];

export const HELP = `ioBroker.example: sends messages through the Example messenger. An agent can send a text or a
picture to a user or a group and list the possible recipients.

Commands (sendTo example.0):
- send {text, recipient?, file?}: sends text (string) to recipient (an id or a name from getRecipients, default the
  recipient of the settings); file = a picture as data URL or iobfile:// path; answer {ok: true, sent, id}
- getRecipients {}: the users and groups of the account; answer {recipients: [{id, name, kind: 'user' | 'group'}]}
- help {}: this text; answer {help, commands}
- testConnection: for the settings, not for agents

The commands send and getRecipients follow the shared catalog of sendTo commands (message.send, message.getRecipients).

How to talk to the user:
- Ask to whom before sending, unless the user named the recipient or there is only one.
- Send only on the user's request. Show names, not ids.`;
```

В обработчике сообщений `help` идёт первым, до всего, что может завершиться ошибкой или требует соединения: `help`
должна работать, даже когда устройство или сервис недоступны.

```ts
import { COMMANDS, HELP } from './lib/help';

// ...

private onMessage(obj: ioBroker.Message): void {
    if (typeof obj !== 'object' || !obj.command) {
        return;
    }
    const respond = (answer: object): void => {
        if (obj.callback) {
            this.sendTo(obj.from, obj.command, answer, obj.callback);
        }
    };

    switch (obj.command) {
        case 'help':
            respond({ help: HELP, commands: COMMANDS });
            break;

        // ... the other commands

        default:
            respond({ error: `Unknown command: ${obj.command}` });
            break;
    }
}
```

Адаптер без обработчика сообщений получает минимальный обработчик, который отвечает только на `help`. Каждое
сообщение с callback получает ответ, даже неизвестная команда: без ответа вызывающая сторона ждёт весь свой тайм-аут
(см. [Сообщения между экземплярами](/docs/dev/messagebox.md)).

## Тест

Если у адаптера есть модульные тесты, небольшой тест держит список и код в согласии: `COMMANDS` содержит каждую
команду, на которую отвечает обработчик, а `HELP` называет каждую из них.

```js
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { COMMANDS, HELP } = require('../../build/lib/help');

/** The commands of the switch in `onMessage` of src/main.ts */
function commandsOfMain() {
    const source = fs.readFileSync(path.join(__dirname, '../../src/main.ts'), 'utf8');
    const start = source.indexOf('private onMessage(');
    const end = source.indexOf('\n    }', start);
    return [...source.slice(start, end).matchAll(/case '([^']+)':/g)].map(m => m[1]);
}

describe('help', () => {
    it('lists exactly the commands onMessage answers', () => {
        assert.deepStrictEqual(COMMANDS.map(c => c.command).sort(), commandsOfMain().sort());
    });

    it('names every command', () => {
        for (const { command } of COMMANDS) {
            assert.ok(HELP.includes(command), command);
        }
    });

    it('keeps the lines short', () => {
        for (const line of HELP.split('\n')) {
            assert.ok(line.length <= 120, line);
        }
    });
});
```

## README и журнал изменений

- README: там, где адаптер описывает свои сообщения, добавьте `help`. Если он не описывает ни одного, добавьте
  короткий раздел «Messages for scripts and AI agents» (на языке README) с одним предложением о `help` и о том, что
  ответ перечисляет все команды с `write`.
- Журнал изменений (changelog), например: `Added the message "help": a description of all messages for AI agents
  (e.g. pi-agent), and common.supportedMessages.help`.

## Как клиент использует сообщение

Клиент читает объекты экземпляров, берёт те, у которых есть `common.supportedMessages.help`, и опрашивает каждый
работающий. Тайм-аут не даёт экземпляру, который не отвечает, задержать остальные.

```js
const view = await this.getObjectViewAsync('system', 'instance', {
    startkey: 'system.adapter.',
    endkey: 'system.adapter.香',
});
for (const row of view.rows) {
    if (row.value?.common?.supportedMessages?.help) {
        const instance = row.id.replace('system.adapter.', '');
        try {
            const answer = await this.sendToAsync(instance, 'help', {}, { timeout: 5000 });
            // answer.help: the text for the agent; answer.commands: [{command, write, standard?}]
        } catch {
            // not running or no answer in time
        }
    }
}
```

ioBroker.assistant делает именно это: он собирает команды, помеченные `standard`, и вызывает их напрямую, например
«покажи дверную камеру на кухонном дисплее» = `camera.snapshot` одного адаптера и `screen.show` другого. Какие имена,
параметры и ответы у этих команд, описано в разделе [Общие команды](/docs/dev/sharedcommands.md).
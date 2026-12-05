---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/adapterhelp.md
title: Die Nachricht help für KI-Agenten
lastChanged: 05.12.2026
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
hash: KpzB0IZsJQqJKQjT/KKrRnRjH9WsJLlmGrw4hpKXUIU=
---
# Die Nachricht `help` für KI-Agenten

Ein KI-Agent wie ioBroker.pi-agent, der MCP-Server von ioBroker oder ioBroker.assistant kann über `sendTo` mit jedem
Adapter sprechen. Aber welche Befehle versteht ein Adapter, mit welchen Parametern, und was kommt zurück? Ohne
Beschreibung kennt der Agent das nur aus seinem Training: Er rät Namen und Parameter, und oft rät er falsch. Wer zum
ersten Mal ein Skript für einen Adapter schreibt, hat dasselbe Problem.

Die Nachricht `help` beantwortet diese Frage. Der Adapter beantwortet `sendTo('<adapter>.0', 'help', {})` mit einer
Beschreibung seiner selbst, geschrieben für einen Agenten, und meldet in seiner `io-package.json` an, dass er das tut.
Ein Agent fragt jede Instanz, die das anmeldet, und weiß danach, was jede einzelne kann.

## io-package.json

```json
"common": {
    "supportedMessages": {
        "help": true
    }
}
```

- `common.supportedMessages` gibt es schon: `"help": true` ergänzen.
- Es gibt es noch nicht: mit `"help": true` anlegen, dazu `"custom": true`, wenn `common.messagebox` `true` ist,
  `"getHistory": true`, wenn `common.getHistory` `true` ist, und `"stopInstance": <Wert>`, wenn
  `common.supportStopInstance` gesetzt ist. `messagebox`, `getHistory` und `supportStopInstance` bleiben unverändert
  stehen: Ältere Controller lesen sie.

!> Sobald `common.supportedMessages` ein Objekt ist, ignoriert der js-controller `common.messagebox`. Er legt das
Nachrichtenfach der Instanz an, wenn mindestens ein Eintrag von `supportedMessages` nicht `false` ist. `"help": true`
allein genügt also, um Nachrichten zu empfangen.

Das Schema der `io-package.json` und die Typings kennen `supportedMessages.help` seit js-controller 8.0
(`ioBroker.SupportedMessages`, der Typ der Antwort heißt `ioBroker.HelpAnswer`).

## Die Antwort

```ts
{
    help: string; // English, plain text
    commands: { command: string; write: boolean; standard?: string }[];
}
```

### commands

Jeder Befehl, den der Adapter beantwortet, jeweils einmal: auch `help` selbst und auch die Befehle, die nur den
Einstellungen im Admin dienen.

- `write: true` für jeden Befehl, der etwas bewirkt: Er verschickt eine Nachricht, schaltet oder steuert ein Gerät,
  schreibt States oder Objekte, ändert die Konfiguration, löscht, startet, stoppt oder stellt etwas wieder her.
  `write: false` nur für Befehle, die ausschließlich Informationen liefern. Im Zweifel: `true`. An diesem Merkmal
  unterscheidet ein Agent Befehle, die nur lesen, von Befehlen, die handeln.
- `standard` (optional): Der Befehl folgt dem Katalog der [gemeinsamen Befehle](/docs/dev/sharedcommands.md),
  angegeben als `"<familie>.<befehl>"`, z. B. `{command: 'snapshot', write: false, standard: 'camera.snapshot'}`. Ein
  Client findet jede Instanz, die etwas Bestimmtes kann, indem er `help` aller Instanzen abfragt und nach `standard`
  filtert. Der Typ `ioBroker.HelpAnswer` von js-controller 8.0 kennt dieses Feld noch nicht: Den Typ der Liste selbst
  deklarieren, wie im Beispiel unten.

### help

Englischer Klartext, Zeilen mit höchstens 120 Zeichen, in dieser Reihenfolge:

1. Ein kurzer Absatz: was der Adapter tut und was ein Agent damit anfangen kann.
2. `Commands (sendTo <adapter>.0):` ein Eintrag je Befehl, der für einen Agenten oder ein Skript nützlich ist:
   `- name {param, optional?}: what it does; answer {...}`. Die Parameter genau so benennen, wie der Code sie liest,
   mit ihren Typen, Standardwerten und erlaubten Werten; die Felder der Antwort nennen. Befehle, die nur den
   Einstellungen im Admin dienen (Gerätesuche, Tests, Anmeldungen, Listen für Auswahlfelder), kommen in EINE Zeile am
   Ende: „for the settings, not for agents“.
3. `States (<adapter>.0.*):` nur, wenn ein Agent States braucht, um zu handeln oder die Antworten zu verstehen, z. B.
   ein Messenger, der auch sendet, wenn ein State geschrieben wird, oder ein Player, dessen Inhalt über States gewählt
   wird. Sonst weglassen.
4. `How to talk to the user:` kurze Regeln: was vor dem Handeln zu fragen ist (welcher Chat, welcher Empfänger,
   welches Gerät), welche Befehle die ausdrückliche Bitte oder Bestätigung des Nutzers brauchen (Löschen,
   Wiederherstellen, Aufschließen, Senden an andere Personen) und wie die Antworten darzustellen sind (Namen statt
   IDs, Ortszeit).

Alles muss für **diese** Version des Codes stimmen. Den Message-Handler lesen und das, was er aufruft: Die Readme
hilft, aber der Code entscheidet. Keine Befehle beschreiben, die es nicht gibt, und keine Parameter erfinden. Ein
Agent vertraut dem Text: Ein falscher Parametername kostet einen fehlgeschlagenen Aufruf, ein fehlendes „erst fragen“
schickt womöglich eine Nachricht an die falsche Person.

## Beispiel

Der Text und die Liste in einem eigenen Modul, `src/lib/help.ts` (oder `lib/help.js`), für einen Messenger:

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

Im Message-Handler kommt `help` zuerst, vor allem, was scheitern kann oder eine Verbindung braucht: `help` muss auch
funktionieren, wenn das Gerät oder der Dienst offline ist.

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

Ein Adapter ohne Message-Handler bekommt den kleinsten, der nur `help` beantwortet. Jede Nachricht mit Callback bekommt
eine Antwort, auch ein unbekannter Befehl: Ohne Antwort wartet der Aufrufer seine ganze Frist ab (siehe
[Nachrichten zwischen Instanzen](/docs/dev/messagebox.md)).

## Test

Hat der Adapter Unit-Tests, hält ein kleiner Test Liste und Code zusammen: `COMMANDS` enthält jeden Befehl, den der
Handler beantwortet, und `HELP` nennt jeden davon.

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

## Readme und Changelog

- Readme: Wo der Adapter seine Nachrichten beschreibt, `help` ergänzen. Beschreibt er keine, einen kurzen Abschnitt
  „Messages for scripts and AI agents“ (in der Sprache der Readme) mit einem Satz zu `help` und dem Hinweis, dass die
  Antwort alle Befehle mit `write` auflistet.
- Changelog, z. B.: `Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and
  common.supportedMessages.help`.

## So nutzt ein Client die Nachricht

Ein Client liest die Instanzobjekte, nimmt die mit `common.supportedMessages.help` und fragt jede laufende davon. Eine
Frist sorgt dafür, dass eine Instanz, die nicht antwortet, die übrigen nicht aufhält.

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

ioBroker.assistant macht genau das: Er sammelt die mit `standard` markierten Befehle und ruft sie direkt auf, zum
Beispiel „zeige die Türkamera auf dem Küchendisplay“ = `camera.snapshot` des einen Adapters und `screen.show` eines
anderen. Welche Namen, Parameter und Antworten diese Befehle haben, steht unter
[Gemeinsame Befehle](/docs/dev/sharedcommands.md).
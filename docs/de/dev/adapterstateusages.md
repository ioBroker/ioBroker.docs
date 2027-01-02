---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/adapterstateusages.md
title: Die Nachricht getStateUsages - wo Zustände verwendet werden
lastChanged: 17.12.2026
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
hash: HKZ45kEUJI+vTGUoYrrMCo8vGHz59+4h4WtS7/XvES4=
---
# Die Nachricht `getStateUsages`: wo Zustände verwendet werden

Bevor ein Benutzer einen Zustand löscht oder umbenennt, will er wissen, was ihn noch verwendet. Einen Teil davon kennt
Admin aus den Objekten: Aliase, Aufzählungen und die benutzerdefinierten Einstellungen von history, sql und ähnlichen.
Skripte, Views, Szenen und Flows halten ihre IDs aber auf ihre eigene Art fest: im Quelltext eines Skripts, in den
Dateien eines Projekts, in den Objekten einer Szene. Wie man sie liest, weiß nur der Adapter.

Dafür meldet der Adapter `common.supportedMessages.stateUsages` an und beantwortet die Nachricht `getStateUsages` mit
den Stellen, an denen er Zustände und Objekte verwendet. Admin zeigt sie im Objekte-Tab: Markierungen und ein Filter für
verwendete Objekte, der Reiter „Verwendung“ eines Objekts und eine Warnung, bevor etwas Verwendetes gelöscht wird. Die
gründliche Prüfung des Systemzustands findet mit denselben Antworten Zustände, die nichts mehr verwendet.

## io-package.json

```json
"common": {
    "supportedMessages": {
        "stateUsages": true
    },
    "stateUsagesCollector": "lib/stateUsages.js"
}
```

- `supportedMessages.stateUsages`: Eine laufende Instanz beantwortet die Nachricht `getStateUsages`. Gibt es
  `supportedMessages` noch nicht, kommen die Einträge von `messagebox`, `getHistory` und `supportStopInstance` dazu, wie
  bei [der Nachricht help](/docs/dev/adapterhelp.md) beschrieben.
- `stateUsagesCollector` (optional): eine Datei des Pakets, die dasselbe ohne laufende Instanz sagt, siehe das Kapitel
  „Ohne laufende Instanz“ unten. Ein Adapter ohne Prozess (`onlyWWW`, `mode: none`) setzt nur diesen Eintrag.

Beide kennen das Schema und die Typings seit js-controller 8.0.1 (`ioBroker.StateUsagesRequest`,
`ioBroker.StateUsagesAnswer`, `ioBroker.StateUsage`); js-controller 8.0.1 startet auch den Collector. Admin fragt die
Instanzen seit 8.3.28, die Collectoren seit 8.3.30.

## Wann Admin fragt

- Wenn der Objekte-Tab geöffnet wird: **alle** Verwendungen, ohne `ids`, um die verwendeten Objekte zu markieren. Das
  passiert oft, also aus einem Zwischenspeicher antworten und nicht bei jeder Anfrage alle Skripte oder Projekte neu
  lesen.
- Für den Reiter „Verwendung“ eines Objekts und vor dem Löschen: die Verwendungen der IDs in `ids` (alle
  Verwendungen, wenn es um einen ganzen Zweig mit seinen Kindern geht).
- Jede laufende Instanz mit `supportedMessages.stateUsages` bekommt die Nachricht. Eine, die nicht läuft, wird über den
  js-controller ihres Hosts gefragt, wenn der Adapter einen `stateUsagesCollector` hat; sonst zeigt Admin sie als „läuft
  nicht“.
- Die Antwort muss innerhalb von **10 Sekunden** kommen.
- Nur Administratoren sehen die Verwendungen in Admin. Die Nachricht wird im Namen des Benutzers gesendet, der den
  Objekte-Tab geöffnet hat (`obj.user`).

## Die Anfrage

```ts
interface StateUsagesRequest {
    ids?: string[];             // only the usages of these IDs, including the patterns that match one of them
    lang?: ioBroker.Languages;  // the language of the texts in `where`
}
```

## Die Antwort

```ts
interface StateUsagesAnswer {
    version: 1;
    usages: StateUsage[];
    error?: string;             // set if the adapter could not determine (all of) its usages
}

interface StateUsage {
    id: string;
    pattern?: boolean;
    access?: ('read' | 'write' | 'trigger')[];
    expectedTypes?: ioBroker.ObjectType[];
    where: string[];
    objectId?: string;
    link?: string;
    active?: boolean;
    runtime?: boolean;
}
```

| Feld       | Bedeutung                                                                                                                                                                                                                  |
|------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `id`       | Die ID des Zustands oder Objekts. Mit `pattern` ein Muster.                                                                                                                                                                |
| `pattern`  | `id` ist ein Muster: mit `*` als Platzhalter (wie bei `subscribeForeignStates`) oder ein regulärer Ausdruck in der Form `/.../flags`.                                                                                       |
| `access`   | Wie die ID verwendet wird: `read` - ihr Wert wird gelesen oder angezeigt, `write` - sie wird geschrieben oder gesteuert, `trigger` - ihre Änderung löst etwas aus. Mehrere zugleich sind möglich.                          |
| `expectedTypes` | Optionale Liste der zulässigen ioBroker-Objekttypen (Alternativen), z. B. `["state"]` für einen Aufruf einer Zustandsfunktion mit fester ID. Bei unbekanntem oder uneingeschränktem Typ weglassen. Health kann bei exakten, aktiven, nicht nur zur Laufzeit erkannten Verweisen vorhandene Objekte damit abgleichen; Typen werden nicht aus `access` abgeleitet. |
| `where`    | Die Stelle, von grob nach fein, in der Sprache der Anfrage, z. B. `['Skript "Heizung"', 'Zeile 12']` oder `['Projekt main', 'View Küche', 'Widget w00012']`.                                                              |
| `objectId` | Das Objekt, das die Verwendung enthält, z. B. `script.js.Heating` oder `scene.0.Evening`. Keins, wenn sie in einer Datei steht, wie die Projekte von vis.                                                                  |
| `link`     | Öffnet die Stelle: mit `#` am Anfang eine Route in Admin (z. B. `#tab-javascript/script.js.Heating`), sonst eine Adresse. Sie darf die Platzhalter von `common.localLinks` enthalten (`%ip%`, `%web_port%`, ...).          |
| `active`   | `false`, wenn die Verwendung gerade nicht wirkt, z. B. weil das Skript oder die Szene deaktiviert ist.                                                                                                                     |
| `runtime`  | Die ID wurde nur zur Laufzeit gesehen (z. B. in einem Skript aus Teilen zusammengesetzt), sie steht nicht in der Konfiguration.                                                                                             |

- Ein Eintrag je Stelle: Eine ID, die an drei Stellen verwendet wird, ergibt drei Einträge.
- Konnte nicht alles gelesen werden (ein beschädigtes Projekt, ein Skript, das sich nicht parsen lässt), mit dem
  Gefundenen antworten und `error` setzen.
- Nicht melden, was Admin selbst in den Objekten findet: Aliase, Aufzählungen und benutzerdefinierte Einstellungen
  (`common.custom`).
- Melden, was der Benutzer eingestellt hat: die IDs in Skripten, Views, Szenen, Regeln und Einstellungen. Die Zustände,
  die der Adapter für sich anlegt und nur selbst verwendet, interessieren hier nicht.
- Admin prüft jeden Eintrag: einer ohne `id` fällt weg, unbekannte Werte von `access` ebenso.

## Beispiel

Ein Adapter hält Regeln als Kanal-Objekte `example.0.rules.*`, jede mit einem auslösenden Zustand und einem Zielzustand
in `native`. Die Verwendungen berechnet eine eigene Funktion, damit die laufende Instanz und der Collector sie teilen
(`src/lib/usages.ts`):

```ts
/** The word for a rule in `where`, by language */
const RULE: Partial<Record<ioBroker.Languages, string>> = { en: 'Rule', de: 'Regel', ru: 'Правило' };

/** Where the rules use states: the rows of the view `system/channel` below `<instance>.rules.` */
export function usagesOfRules(
    instance: string,
    rows: { id: string; value: ioBroker.ChannelObject }[],
    request: ioBroker.StateUsagesRequest,
): ioBroker.StateUsagesAnswer {
    const lang = request.lang || 'en';
    const wanted = request.ids ? new Set(request.ids) : null;
    const usages: ioBroker.StateUsage[] = [];
    for (const { id, value } of rows) {
        const { trigger, target, enabled } = value.native as { trigger?: string; target?: string; enabled?: boolean };
        const name = typeof value.common.name === 'string' ? value.common.name : value.common.name[lang] || value.common.name.en;
        const place = {
            where: [`${RULE[lang] || RULE.en} "${name}"`],
            objectId: id,
            link: `#tab-instances/config/system.adapter.${instance}`,
            active: enabled !== false,
        };
        if (trigger && (!wanted || wanted.has(trigger))) {
            usages.push({ id: trigger, access: ['trigger'], ...place });
        }
        if (target && (!wanted || wanted.has(target))) {
            usages.push({ id: target, access: ['write'], ...place });
        }
    }
    return { version: 1, usages };
}
```

Die laufende Instanz hält die Regeln in einem Zwischenspeicher und vergisst ihn, wenn sich eine Regel ändert:

```ts
import { usagesOfRules } from './lib/usages';

/** The rules, `null` if they have to be read again */
private rules: { id: string; value: ioBroker.ChannelObject }[] | null = null;

// in onReady
await this.subscribeObjectsAsync('rules.*');

// in onObjectChange
this.rules = null;

private async getStateUsages(request: ioBroker.StateUsagesRequest): Promise<ioBroker.StateUsagesAnswer> {
    this.rules ||= (
        await this.getObjectViewAsync('system', 'channel', {
            startkey: `${this.namespace}.rules.`,
            endkey: `${this.namespace}.rules.\u9999`,
        })
    ).rows;
    return usagesOfRules(this.namespace, this.rules, request);
}
```

Im Nachrichten-Handler (den ganzen Handler zeigt [die Nachricht help](/docs/dev/adapterhelp.md)):

```ts
case 'getStateUsages':
    this.getStateUsages((obj.message || {}) as ioBroker.StateUsagesRequest).then(respond, (e: Error) =>
        respond({ version: 1, usages: [], error: e.message }),
    );
    break;
```

## Ohne laufende Instanz: `stateUsagesCollector`

Eine Instanz, die nicht läuft, kann nicht antworten: ein Adapter ohne Prozess (`onlyWWW`, `mode: none`), einer, der nur
ab und zu läuft (`once`, `schedule`), oder ein gestoppter. Für sie nennt `common.stateUsagesCollector` eine Datei des
Pakets, relativ zu seinem Verzeichnis. Admin schickt dann die Host-Nachricht `getStateUsages` mit
`{ instance, ids?, lang? }` an den js-controller des Hosts der Instanz, und der js-controller startet die Datei:

- als eigenen Node.js-Prozess, im Verzeichnis des Adapters, mit höchstens 256 MB Speicher;
- ohne Verbindung zu den Datenbanken und ohne Zugangsdaten: Er liest nur über den IPC-Kanal, und er liest nur;
- er wird nach seinem Ergebnis oder nach **10 Sekunden** beendet; höchstens zwei Collectoren laufen gleichzeitig,
  gleiche Anfragen, die inzwischen kommen, bekommen dasselbe Ergebnis.

Die Datei muss im npm-Paket liegen (`files` in der `package.json`), darf nicht versteckt sein und nicht unter
`node_modules` liegen.

Mit dem js-controller spricht sie über `process.send` und `process.on('message')`:

| Nachricht                                | Richtung                       | Bedeutung                                         |
|------------------------------------------|--------------------------------|---------------------------------------------------|
| `{ type: 'call', id, method, args }`     | Collector an js-controller     | ruft eine Methode auf, `id` ist eine eigene Zahl  |
| `{ type: 'reply', id, result?, error? }` | js-controller an Collector     | das Ergebnis des Aufrufs mit dieser `id`          |
| `{ type: 'result', result }`             | Collector an js-controller     | das Ende: `result` ist die `StateUsagesAnswer`    |

Die Methoden (`ioBroker.StateUsagesCollectorMethods`):

- `getRequest()` - was gewünscht ist: `{ instance, ids?, lang? }`
- `getObject(id)` - ein Objekt, `null`, wenn es nicht existiert
- `getObjectView(design, search, params?)` - die Zeilen einer View, z. B. `('system', 'channel', { startkey, endkey })`
- `readDir(id, name)`, `readFile(id, name)`, `fileExists(id, name)` - die Datei-Datenbank; eine Datei, die als Buffer
  gelesen wird, kommt als `Uint8Array` an

Der Collector des Beispiels, `lib/stateUsages.js`, verwendet dieselbe Funktion wie die laufende Instanz:

```js
// Started by js-controller on the host message getStateUsages; talks to it only through the IPC channel
const { usagesOfRules } = require('../build/lib/usages');

let lastId = 0;
const waiting = new Map();

process.on('message', msg => {
    if (msg?.type === 'reply' && waiting.has(msg.id)) {
        const { resolve, reject } = waiting.get(msg.id);
        waiting.delete(msg.id);
        msg.error ? reject(new Error(msg.error)) : resolve(msg.result);
    }
});

function call(method, ...args) {
    return new Promise((resolve, reject) => {
        const id = ++lastId;
        waiting.set(id, { resolve, reject });
        process.send({ type: 'call', id, method, args });
    });
}

async function collect() {
    const request = await call('getRequest');
    const { rows } = await call('getObjectView', 'system', 'channel', {
        startkey: `${request.instance}.rules.`,
        endkey: `${request.instance}.rules.\u9999`,
    });
    return usagesOfRules(request.instance, rows, request);
}

collect().then(
    result => process.send({ type: 'result', result }),
    error => process.send({ type: 'result', result: { version: 1, usages: [], error: error.message } }),
);
```

Eine laufende Instanz weiß mehr als der Collector, z. B. die IDs, die ein Skript zur Laufzeit zusammensetzt: Admin
fragt die Instanz, wenn sie läuft, und den Collector nur, wenn sie nicht läuft.

## Ausprobieren

- Aus einem Skript: `sendTo('example.0', 'getStateUsages', { ids: ['hm-rpc.0.ABC.1.STATE'], lang: 'de' }, answer => log(JSON.stringify(answer)));`
- Den Collector, auch bei gestoppter Instanz:
  `sendToHost('<host>', 'getStateUsages', { instance: 'example.0' }, answer => log(JSON.stringify(answer)));`
  Fehler des Collectors stehen im Log des Hosts auf der Stufe `debug`.
- In Admin: der Objekte-Tab, der Reiter „Verwendung“ eines verwendeten Zustands.

## README und Changelog

- Beantwortet der Adapter [`help`](/docs/dev/adapterhelp.md), kommt `getStateUsages` in seine Liste der Befehle, mit
  `write: false`.
- Changelog, z. B.: `admin shows where the rules use states (message "getStateUsages", common.supportedMessages.stateUsages and common.stateUsagesCollector)`.

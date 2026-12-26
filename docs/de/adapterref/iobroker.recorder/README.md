---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.recorder/README.md
title: ioBroker.recorder
hash: YMYH9SDH77BYE9KF3w8HIH6Suj7lStVWsrh2eOSyPbk=
---
![Logo](../../../en/adapterref/iobroker.recorder/admin/recorder.svg)

![NPM-Version](https://img.shields.io/npm/v/iobroker.recorder.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.recorder.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/ioBroker.recorder/workflows/Test%20and%20Release/badge.svg)

# ioBroker.recorder

Zeichnet alle relevanten Datenpunkte einer ioBroker-Installation für einen konfigurierbaren Zeitraum auf (einen Tag, eine Woche, einen Monat) - ohne dass jeder einzelne Datenpunkt konfiguriert werden muss - und baut darauf drei Funktionen auf:

- **Zeitreise in die Vergangenheit**: der Zustand des ganzen Hauses zu jedem beliebigen Zeitpunkt, wiederholbar abspielbar
- **Anwesenheitssimulation**: spielt das manuelle Schalten von Licht und Rollläden an einem vergangenen Tag erneut ab
- **Anomalieerkennung**: Werte und Aktivitäten, die nicht zum üblichen Wochenmuster passen

> **Status:** frühe Entwicklungsphase. Alle sechs Meilensteine des Plans sind umgesetzt; die Langzeittests auf echten Installationen laufen noch.

Deutsche Dokumentation: [docs/de/README.md](https://github.com/ioBroker/ioBroker.recorder/blob/main/docs/de/README.md)

## Auswahl der Datenpunkte

Die Datenpunkte werden automatisch in vier Schritten ausgewählt; ein späterer Schritt überschreibt einen früheren:

1. Der Typ-Detektor erkennt Geräte (Licht, Rollladen, Thermostat, Fenster ...) und die Bedeutung ihrer Datenpunkte. Es werden nur aussagekräftige Datenpunkte übernommen: keine Batterie-, Signalstärke- oder Erreichbarkeitswerte.
2. Optional nur Datenpunkte in einem Raum oder einer Funktion.
3. Bei Datenpunkten ohne erkanntes Gerät entscheidet die Rolle (z. B. `value.temperature`).
4. Ein- und Ausschlussmuster sowie pro Datenpunkt "immer aufzeichnen" / "nie aufzeichnen" im Objektbrowser (benutzerdefinierte Einstellungen).

Dubletten werden automatisch ausgelassen: das Ziel eines Alias, der seinen Wert unverändert weitergibt (der Alias wird aufgezeichnet), sowie eine Temperatur in °F neben derselben Temperatur in °C (z. B. `temperatureF` / `temperatureC` bei Shelly-Geräten). Um ein solches Duplikat trotzdem aufzuzeichnen, nennen Sie es mit seiner vollständigen ID in einem Einschlussmuster oder setzen Sie es auf "immer aufzeichnen"; ein Muster mit `*` reicht nicht aus.

Die Kategorien Licht, Beschattung, Heizung und Klima, Fenster und Türen, Sicherheit, Schalter und Steckdosen, Medien, Wetter und Energie können jeweils ausgeschaltet, aufgezeichnet oder auf 5-Minuten-Werte aggregiert werden. Bewegung und Anwesenheit sind aus Datenschutzgründen standardmäßig **ausgeschaltet**; Energie wird standardmäßig aggregiert.

Der Reiter "Vorschau" in den Instanzeinstellungen zeigt vor dem Speichern der Einstellungen, welche Datenpunkte aufgezeichnet würden, mit Begründung und Größenschätzung.

## Häufigkeitsfilter

Nicht jede Änderung ist es wert, gespeichert zu werden. Jeder aufgezeichnete Datenpunkt erhält eine Klasse:

- **diskret** (Schalter, Kontakte, Datenpunkte mit einer Liste von Werten): jede Änderung
- **kontinuierlich** (Zahlen): wird gespeichert, wenn sich der Wert um mindestens die Totzone ändert, höchstens einmal pro Mindestintervall (dann der letzte Wert), und kleine Änderungen nach dem Heartbeat
- **aggregiert** (Energie sowie Zahlen, die im Mittel mehr als 6-mal pro Minute über eine Stunde wechseln): 5-Minuten-Aggregate (min, max, Mittelwert, letzter Wert)
- **verworfen**: andere Datenpunkte, die im Mittel mehr als 60-mal pro Minute wechseln

| Rolle                                    | Totzone | Mindestintervall | Heartbeat  |
| ---------------------------------------- | ------- | ---------------- | ---------- |
| `value.temperature`, `level.temperature` | 0.2     | 60er Jahre       | 1 h        |
| `value.humidity`                         | 2       | 60er Jahre       | 1 h        |
| `value.brightness`                       | 10 %    | 60er Jahre       | 1 h        |
| `level.dimmer`, `level.blind`            | 1       | 0 s              | keiner     |
| `value.power`                            | 5 %     | 60er Jahre       | 15 Minuten |
| andere Zahlen                            | 1 %     | 60er Jahre       | 1 h        |

Der Reiter "Regeln" überschreibt diese Werte pro Rolle. Ein Datenpunkt, der sich plötzlich mehr als 60-mal pro Minute ändert (ein defekter Sensor), wird gedrosselt und im Protokoll gemeldet. Der Reiter "Hohe Frequenz" listet die gemessenen Raten auf. Pro Datenpunkt kann "Filter" im Objektbrowser "jede Änderung" oder "aggregieren" erzwingen.

## Daten auslesen

`getHistory` funktioniert wie `history`, `sql` und `influxdb` (gleiche Optionen, gleiche Aggregation nach `@iobroker/aggregate`), sodass Diagramme und Skripte den Recorder als Quelle nutzen können:

```js
sendTo('recorder.0', 'getHistory', {
    id: 'hm-rpc.0.ABC.1.LEVEL',
    options: { start: Date.now() - 86400000, aggregate: 'none', from: true },
}, result => console.log(result.result));
```

Datenpunkte, die auf 5 Minuten aggregiert werden (Energie), liefern pro Intervall einen Wert. `from: true` liefert außerdem `from` und `user`, `comment: true` (wie bei `history`) liefert `c`: das Skript, das den Wert geändert hat (JavaScript schreibt ihn in `state.c`, z. B. `script.js.common.Light`). `enableHistory` / `disableHistory` setzen "immer aufzeichnen" / "nie aufzeichnen" für einen Datenpunkt.

## Zeitreise in die Vergangenheit

Der Admin-Reiter **Recorder** (Zeitmaschine) zeigt den Zustand jedes Raums zu jedem beliebigen Zeitpunkt des aufgezeichneten Zeitraums:

- eine Zeitleiste mit der Dichte der Änderungen; ziehen, anklicken oder die Pfeiltasten verwenden
- Wiedergabe / Pause mit 1x, 10x, 60x, 600x oder 3600x Geschwindigkeit
- Kacheln pro Raum mit Licht, Fenstern, Klima, Rollläden ... sowie das Journal der Änderungen vor dem Cursor ("07:12 Bad · Licht **an** (admin)")
- Filter nach Raum, Kategorie und "nur manuelle Aktionen"

**Wiedergabe in Datenpunkte:** `recorder.0.replay.time` (beschreibbar: springen), `recorder.0.replay.speed` und `recorder.0.replay.active` spielen die Vergangenheit in der Instanz selbst ab. Ist "Zustände für die Wiedergabe spiegeln" aktiviert, erhält jeder aufgezeichnete Datenpunkt eine schreibgeschützte Kopie `recorder.0.mirror.<id with _>`, die den wiedergegebenen Wert anzeigt, sodass ein vis-Projekt die Vergangenheit zeigen kann, ohne die echten Geräte zu berühren.

### Nachrichten für Skripte, vis und den MCP-Server

Der Reiter verwendet drei Nachrichten, die allen zur Verfügung stehen:

| Nachricht     | Beantwortet die Frage                                            | Ergebnis                            |
| ------------- | ---------------------------------------------------------------- | ----------------------------------- |
| `getSnapshot` | Wie war der Zustand des Hauses zum Zeitpunkt T?                  | ein Wert pro Datenpunkt             |
| `getEvents`   | Was hat sich zwischen A und B geändert, und wer hat es geändert? | Liste der Änderungen (Journal)      |
| `getTimeline` | Wann gab es wie viel Aktivität?                                  | Anzahl der Änderungen pro Intervall |

#### Allgemeine Regeln

**Aufruf** aus dem javascript-Adapter mit einem Callback oder mit `sendToAsync`, aus einem Browser mit `socket.sendTo('recorder.0', ...)`, aus dem MCP-Server mit `send_to`:

```js
sendTo('recorder.0', 'getSnapshot', { ts: '2026-11-16T20:00' }, answer => { /* ... */ });
const answer = await sendToAsync('recorder.0', 'getEvents', { src: 'user' });
```

**Zeiten** (`ts`, `start`, `end`): Millisekunden seit 1970, eine Zahl als Zeichenkette oder alles, was `new Date()` versteht, z. B. `'2026-11-16T20:00'`. Ohne Zeitzone gilt die **Ortszeit des ioBroker-Hosts**.

**Filter** (alle drei Nachrichten; jeweils ein einzelner Wert oder ein Array):

| Filter     | Bedeutung                                                                                                    | Vergleich                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `room`     | Name der Raum-Enum in der Systemsprache, z. B. `'Living room'`                                               | Groß-/Kleinschreibung wird nicht beachtet; ein Datenpunkt, der in mehreren Räumen liegt, passt zu jedem davon |
| `category` | `light`, `shading`, `climate`, `windowsDoors`, `motion`, `security`, `sockets`, `media`, `weather`, `energy` | Groß-/Kleinschreibung wird nicht beachtet                                                                     |
| `ids`      | Objekt-IDs                                                                                                   | exakt                                                                                                         |
| `src`      | `user`, `script`, `adapter`, `system` (nur `getEvents` und `getTimeline`)                                    |                                                                                                               |

Die Werte eines Filters werden mit ODER verknüpft (`room: ['Bath', 'Kitchen']`), verschiedene Filter mit
UND (`room: 'Bath', category: 'light'` liefert nur die Lichter im Bad zurück).

**Quellen** (`src`) werden aus `state.from` abgeleitet:

| `src`     | `from` ist ...                                                                                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `user`    | eine Benutzeroberfläche oder ein Sprach- oder Chat-Kanal: admin, web, vis, vis-2, material, iqontrol, jarvis, lovelace, cloud, iot, alexa2, matter, telegram, mcp, rest-api ... |
| `script`  | javascript, scenes, node-red, scheduler, alarm, flow, ai-server                                                                                                                 |
| `adapter` | jeder andere Adapter, d. h. die Geräte-Adapter (hm-rpc, zigbee, shelly ...)                                                                                                     |
| `system`  | `system.host.*` oder unbekannt                                                                                                                                                  |

Ein Schalter, der **an der Wand** gedrückt wird, kommt als Bestätigung (`ack: true`) des Geräte-Adapters an und
hat deshalb `src: 'adapter'`, nicht `user`.

**Antworten** enthalten immer `ms` (Zeit zur Berechnung der Antwort). Bei einem Fehler ist die Antwort
`{ error: '...' }`, z. B. `'The instance is not ready yet'` direkt nach dem Start.

**Stammdaten**: `name`, `room`, `category` und `unit` sind die _aktuellen_ Werte. Ein Gerät, das seitdem umbenannt oder
in einen anderen Raum verschoben wurde, erscheint mit dem neuen Namen und Raum.

#### `getSnapshot`: der Zustand zu einem Zeitpunkt

Anfrage: `{ ts?, room?, category?, ids? }`. `ts` ist standardmäßig jetzt; ein Zeitpunkt in der Zukunft wird auf jetzt gesetzt.

So wird er berechnet:

1. Jede volle Stunde (und beim Start) schreibt die Instanz einen **Keyframe** mit den Werten aller
   aufgezeichneten Datenpunkte. Der neueste Keyframe bei oder vor `ts` ist die Basis.
2. Alle gespeicherten Änderungen im Intervall (Keyframe, `ts`] werden darauf angewendet, einschließlich des Puffers, der noch nicht
   geschrieben wurde.
3. Datenpunkte der Klasse "aggregated" (hochfrequent, z. B. Leistung) übernehmen den `last`-Wert des neuesten
   **abgeschlossenen** 5-Minuten-Intervalls vor `ts`.

Es werden also höchstens etwa eine Stunde an Änderungen gelesen; gemessen: etwa 15 ms für 1.000 Datenpunkte.

Antwort:

```ts
{
    ts: number,               // the requested time (at most now)
    keyframe: number | null,  // time of the keyframe used; null: nothing was recorded before ts
    states: [{
        id, name, room, func, category, role, unit,
        val,                  // value with its type (boolean, number, string)
        text?,                // text from common.states, e.g. 'open' for 2
        lc: number | null,    // time of the change if it lies between keyframe and ts, else null
        ack?, from?, user?, c?, src?, // only if lc is set (the value comes from a change)
        aggregated?: true,    // last value of a 5 minute interval
    }],                       // sorted by id
    ms: number,
}
```

Gut zu wissen:

- ** `lc: null` bedeutet nicht "nie geändert"**, sondern nur "seit dem vorherigen Keyframe nicht geändert" (höchstens
  etwa eine Stunde vor `ts`). Wann sich der Wert tatsächlich zuletzt geändert hat, beantworten `getHistory` oder
  `getEvents` mit einem längeren Zeitraum.
- Der Wert eines aggregierten Datenpunkts kann bis zu 5 Minuten alt sein; sein `lc` ist das Ende des Intervalls.
- `getSnapshot` hat keinen `src`-Filter: ein Snapshot ist ein Zustand, keine Liste von Aktionen.
- `keyframe: null` mit leerem `states`: `ts` liegt vor dem Beginn der Aufzeichnung oder vor der
  Aufbewahrungsgrenze.

```js
// which lights were on yesterday at 23:00?
sendTo('recorder.0', 'getSnapshot', { ts: '2026-11-18T23:00', category: 'light' }, a => {
    const on = a.states.filter(s => s.val === true || (typeof s.val === 'number' && s.val > 0));
    log(on.map(s => `${s.room}: ${s.name}`).join('\n'));
});

// were windows open at 2 am? (true or 1/2 = tilted/open)
sendTo('recorder.0', 'getSnapshot', { ts: '2026-11-19T02:00', category: 'windowsDoors' }, a =>
    log(a.states
        .filter(s => s.val === true || (typeof s.val === 'number' && s.val > 0))
        .map(s => `${s.room} ${s.name}: ${s.text ?? s.val}`)));

// what was different at 18:00 compared to 08:00?
const morning = await sendToAsync('recorder.0', 'getSnapshot', { ts: '2026-11-19T08:00' });
const evening = await sendToAsync('recorder.0', 'getSnapshot', { ts: '2026-11-19T18:00' });
const before = new Map(morning.states.map(s => [s.id, s.val]));
for (const s of evening.states) {
    if (before.get(s.id) !== s.val) {
        log(`${s.name}: ${before.get(s.id)} -> ${s.val}`);
    }
}
```

#### `getEvents`: die Änderungen in einem Zeitraum

Anfrage:

```ts
{
    start?,     // default: end - 1 hour
    end?,       // default: now
    room?, category?, ids?,
    src?,       // e.g. 'user' for manual actions only
    limit?,     // default 1000, at most 10000
    newest?,    // with more than limit changes: the newest ones instead of the oldest
}
```

Der Zeitraum schließt beide Grenzen ein, \[Beginn, Ende]; vertauschte Grenzen werden wieder getauscht.

Antwort:

```ts
{
    events: [{
        ts, id, name, room, category, role, unit,
        val, text?,
        ack: boolean,   // false: command, true: confirmation or measurement of the device
        from?, user?,   // e.g. 'system.adapter.vis-2.0', 'system.user.admin'
        c?,             // src script only: the script, e.g. 'script.js.common.Light' (javascript)
        src,            // user | script | adapter | system
    }],
    more: boolean,      // there were more than limit changes
    ms: number,
}
```

`events` ist **immer nach Alter sortiert, die älteste zuerst**, auch mit `newest: true`; `newest` bestimmt nur, welche
`limit`-Änderungen zurückgegeben werden.

Gut zu wissen:

- **Befehl und Bestätigung sind zwei Einträge.** Ein aus vis geschaltetes Licht ergibt einen Eintrag mit
  `ack: false, src: 'user'` (vis) und kurz danach einen mit `ack: true, src: 'adapter'` (Geräte-Adapter). Mit `src: 'user'` bleibt nur der Befehl übrig.
- **Wandschalter** sind Bestätigungen ohne vorherigen Befehl (`ack: true`, `src: 'adapter'`). Um sie
  einzuschließen, fragen Sie `src: ['user', 'adapter']` ab und werten die Einträge selbst aus.
- **Aggregierte Datenpunkte** (Leistung, Energie, sehr häufige Sensoren) haben keine einzelnen Änderungen und werden nicht
  aufgelistet; verwenden Sie dafür `getHistory`.
- Gespeichert wird nur, was der **Frequenzfilter** durchgelassen hat: kleine Änderungen einer Temperatur innerhalb
  des Totbands fehlen.
- **Paging**: Mit `more: true` fordern Sie die nächste Seite mit `start` = dem letzten `ts` an; Einträge mit genau diesem
  `ts` kommen doppelt vor und müssen übersprungen werden. Alternativ machen Sie den Zeitraum kürzer.

```js
// what was switched by hand in the last 24 hours?
sendTo('recorder.0', 'getEvents', { start: Date.now() - 86400000, src: 'user' }, a => {
    for (const e of a.events) {
        log(`${new Date(e.ts).toLocaleTimeString()} ${e.room ?? ''} · ${e.name}: ${e.text ?? e.val} (${e.from})`);
    }
});

// the last 20 changes in the bath
sendTo('recorder.0', 'getEvents',
    { start: Date.now() - 7 * 86400000, room: 'Bath', limit: 20, newest: true }, a => log(a.events));

// who opened or locked the front door yesterday evening?
sendTo('recorder.0', 'getEvents', {
    start: '2026-11-18T18:00',
    end: '2026-11-18T23:59',
    ids: ['hm-rpc.0.ABC123.1.STATE', 'nuki.0.door.lockState'],
}, a => log(a.events.map(e => `${e.ts} ${e.name}=${e.val} ack=${e.ack} ${e.from} ${e.user ?? ''}`)));
```

#### `getTimeline`: die Dichte der Änderungen

Anfrage: `{ start?, end?, buckets?, room?, category?, ids?, src? }`. `end` ist standardmäßig jetzt, `start` standardmäßig
`end` - 24 Stunden, `buckets` standardmäßig 100 (höchstens 2000).

Antwort:

```ts
{
    start: number,
    end: number,          // = start + step * buckets (can be a little after the requested end)
    step: number,         // length of one interval in ms = ceil((end - start) / buckets), at least 1000
    counts: number[],     // buckets entries; counts[i] is for [start + i * step, start + (i + 1) * step)
    first: number | null, // the oldest recorded time (keyframe or change)
    ms: number,
}
```

Gut zu wissen:

- Gezählt werden nur Änderungen, die **bereits geschrieben** wurden: Der Puffer der letzten bis zu 30 s (`flushInterval`) fehlt
  am rechten Rand, und aggregierte Datenpunkte werden nicht mitgezählt.
- `first` hängt nicht von den Filtern ab; er ist der linke Rand einer Zeitleiste oder eines Schiebereglers ("aufgezeichnet
  seit ...").
- Typische Verwendung: Finden Sie die Spitzen mit `getTimeline` und holen Sie dann die Details des Intervalls `i` mit `getEvents`: `start: t.start + i * t.step, end: t.start + (i + 1) * t.step - 1`.

```js
// activity per hour in the last 7 days, motion only
sendTo('recorder.0', 'getTimeline',
    { start: Date.now() - 7 * 86400000, buckets: 168, category: 'motion' }, t => {
    t.counts.forEach((n, i) => n && log(`${new Date(t.start + i * t.step).toLocaleString()}: ${n}`));
});

// the busiest quarter of an hour of last night, and what happened then
const t = await sendToAsync('recorder.0', 'getTimeline',
    { start: '2026-11-18T22:00', end: '2026-11-19T06:00', buckets: 32 });
const i = t.counts.indexOf(Math.max(...t.counts));
const a = await sendToAsync('recorder.0', 'getEvents',
    { start: t.start + i * t.step, end: t.start + (i + 1) * t.step - 1 });
log(a.events);
```

#### Welche Nachricht wofür?

| Frage                                                                                 | Nachricht                                                                 |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| „Wie sah es um 20:00 Uhr aus?“, ein Zustand des Hauses für eine Visualisierung        | `getSnapshot`                                                             |
| „Was ist passiert, und wer hat es getan?“, ein Protokoll, Fragen an eine KI           | `getEvents`                                                               |
| „Wann lief die Waschmaschine, und was hat es gekostet?“                               | `getRuns` ([Läufe](#runs-when-did-what-run-and-what-did-it-cost))         |
| eine Zeitleiste, eine Übersicht über die Aktivitäten                                  | `getTimeline`                                                             |
| der Verlauf eines Werts für ein Diagramm, aggregierte Werte                           | `getHistory`                                                              |
| die Vergangenheit **in Zustände umwandeln** (eine Visualisierung ohne eigenes Skript) | `replay.time` / `replay.speed` / `replay.active` mit den Spiegelzuständen |

## Läufe: Wann lief was, und was hat es gekostet?

Ein Lauf ist die Zeit vom Einschalten bis zum Ausschalten: ein Waschgang der Waschmaschine, ein Licht, das an war, ein Fenster, das offen stand. Die Seite **Läufe** des Admin-Tabs **Recorder** listet Gerät, Start, Ende, Dauer, Energie und Kosten auf, mit Summen:

- Zeitraum: heute, gestern, 7 oder 30 Tage, dieser oder letzter Monat, dieses Jahr oder beliebige Tage
- Filter nach einer oder mehreren **Funktionen**, **Räumen** und Geräten
- gruppiert nach Funktion, Raum, Gerät oder Tag, oder als einfache Liste
- die Anteile der Funktionen, Räume oder Geräte an Energie, Kosten oder Dauer als Donut; ein Klick öffnet die Gruppe

**Welche Geräte?** Alle erfassten Geräte mit einem Raum oder einer Funktion. Ein Gerät mit Leistungsmessung läuft, solange es mehr als _Läuft ab_ (10 W) benötigt. Eine Pause, die kürzer ist als _Vorbei nach_ (15 Minuten), gehört zum Lauf, sodass eine Waschmaschine, die einweicht, ein einziger Lauf bleibt; das Ende ist der Beginn der letzten Pause. Lichter, Fenster, Türen und Geräte ohne Messung laufen, solange sie an oder offen sind. Solaranlagen, Batterien und das Stromnetz bleiben außen vor. Ein Gerät, das tagelang läuft, wird um Mitternacht aufgeteilt.

**Geräte ohne eigenen Zähler** stammen von [powerprint](https://github.com/ioBroker/ioBroker.powerprint), sofern installiert: Dort werden sie aus der Leistung des gesamten Hauses erkannt. Jedes dort bestätigte Gerät wird mit seinen vergangenen Läufen übernommen, auch ohne Raum oder Funktion; weisen Sie diese dem Geräteobjekt `powerprint.0.devices.<name>` zu, um es zu gruppieren. Ihre Energie ist eine Schätzung und mit „≈“ markiert. Benennen Sie jedes Gerät mit eigenem Zähler in powerprint als gemessenen Verbraucher, sonst kann es doppelt erscheinen. Dies lässt sich in den Einstellungen abschalten.

**Energie** stammt vom Energiezähler des Geräts, sofern dieser zur Leistung passt, andernfalls aus der Leistung. **Kosten** benötigen einen Preis pro kWh in den Einstellungen: entweder einen festen Preis oder einen Datenpunkt für wechselnde Preise (`ct/kWh` wird erkannt).

Die Einstellungen befinden sich im Tab **Läufe** der Instanz, mit Ausnahmen für einzelne Geräte (andere Leistung, andere Pause, ignorieren). Beim ersten Start werden die Läufe des aufgezeichneten Zeitraums aus der Aufzeichnung berechnet. Sie sind mit „≈“ markiert: Wird die Leistung als 5-Minuten-Werte aufgezeichnet, sind die Zeiten nur auf etwa 5 Minuten genau. Danach zählt jeder Wert genau. Die Läufe werden dauerhaft gespeichert, auch wenn die Aufzeichnung dieses Zeitraums gelöscht wird.

**Meldungen** für Skripte, vis und KI-Agenten:

```js
const { runs, total, groups } = await sendToAsync('recorder.0', 'getRuns', {
    start: '2026-12-01T00:00',            // default: the last 24 hours
    end: '2026-12-31T23:59',
    room: ['Bathroom', 'Kitchen'],        // also func, category and device
    groupBy: 'device',                    // room, func, device, category or day
});
// runs:   [{ device, name, room, func, category, start, end, duration, energy, cost, maxPower }], newest first
// total:  { count, running, duration, energy, cost }
// groups: [{ key, name, count, running, duration, energy, cost }]
```

Dauern sind in ms, Energien in kWh angegeben. `end: null` ist ein Gerät, das noch läuft, `energy: null` eines ohne Messung, `cost: null` ein Lauf ohne bekannten Preis. Ein Lauf gehört zu dem Zeitraum, in dem er begonnen hat. `limit` (1000) beschränkt nur `runs`; die Summen zählen alle. Ein Gerät in zwei Räumen zählt in beiden Gruppen, aber einmal in `total`. `estimated: true` kennzeichnet einen Lauf aus powerprint. `getRunDevices` listet die Geräte auf, `rebuildRuns` berechnet den aufgezeichneten Zeitraum neu.

## Anwesenheitssimulation

Solange niemand zu Hause ist, spielt die Instanz das Schalten von Licht und Rollläden eines aufgezeichneten Tages nach, an dem jemand zu Hause war. Aktivieren Sie sie im Reiter „Anwesenheitssimulation“ der Instanzeinstellungen.

- **Start und Stopp**: ein Zustand, der Abwesenheit meldet (z. B. `0_userdata.0.away` oder eine scharfgeschaltete Alarmanlage; „Der Zustand meldet Anwesenheit“ für einen Zustand, der `true` bedeutet, wenn jemand zu Hause ist), oder `recorder.0.simulation.enabled` von Hand, aus einem Skript oder einer Visualisierung. Das Ende der Abwesenheit beendet die Simulation sofort: Es wird nichts nachgeholt, und Licht und Medien, die sie eingeschaltet hat, werden wieder ausgeschaltet.
- **Was wird abgespielt**: zufällig einer der gleichen Wochentage von 1 bis 4 Wochen zuvor, an dem Licht oder Rollläden mindestens 3-mal geschaltet wurden; gibt es keinen, ein anderer Tag mit Anwesenheit. Ein simulierter Tag läuft von Mittag zu Mittag, sodass der Abend und das nächtliche Ausschalten vom selben aufgezeichneten Tag stammen.
- **Wer hat geschaltet**: nur Personen - Befehle aus Benutzeroberflächen (Admin, Visualisierung, Apps, Sprachassistenten, Telegram ...) und Schalter, die an der Wand betätigt wurden (eine Änderung, die ein Gerät ohne vorherigen Befehl meldet). Skripte laufen trotzdem weiter; ihr Schalten wird nur auf Anforderung nachgespielt. Die Befehle der Simulation selbst zählen nie.
- **Zeitverschiebung**: jede Gruppe von Schaltvorgängen wird zufällig um bis zu ±15 Minuten verschoben; Nachmittags- und Abendschaltungen zusätzlich um die Differenz der Sonnenuntergänge (Koordinaten der Systemeinstellungen).
- **Was wird geschaltet**: Licht (ein/aus, Helligkeit) und Rollläden (Position), optional Medien ein/aus. Heizung, Schlösser, Türen, Tore, Steckdosen, Ventile, Alarme und nur lesbare Datenpunkte werden nie geschaltet, unabhängig von den Einstellungen.
- **Test**: „Nur protokollieren, nichts schalten“ schreibt jeden geplanten Schaltvorgang in das Protokoll. Der Reiter zeigt den Plan für heute (auch schon vor dem Speichern der Einstellungen), `sendTo('recorder.0', 'getSimulationPlan', {})` liefert ihn als Daten zurück.

`recorder.0.simulation.sourceDay`, `nextAction` und `lastAction` zeigen, was die Simulation tut. Eine laufende Simulation wird nach einem Neustart der Instanz fortgesetzt.

## Anomalieerkennung

Für jeden aufgezeichneten Datenpunkt lernt die Instanz, was in jeder Stunde der Woche üblich ist, und meldet, was nicht passt. Die Statistiken werden ständig gesammelt (auch wenn die Erkennung ausgeschaltet ist, und ein Jahr lang aufbewahrt); ein Profil wird nach einer Lernphase von 14 Tagen verwendet. Aktivieren und justieren Sie die Regeln im Reiter „Anomalien“ der Instanzeinstellungen.

Beim ersten Start werden die Statistiken der vorhandenen Aufzeichnung (bis zu 8 Wochen) im Hintergrund berechnet, sodass die Regeln bei 14 Tagen Aufzeichnung sofort funktionieren. Nur „Stiller Sensor“ und „Rasender Datenpunkt“ benötigen die gezählten Aktualisierungen, die die Aufzeichnung nicht enthält: Sie starten erst nach 7 Tagen.

| Regel                            | Berichte                                                                                                                                                          | Standard           |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Ungewöhnlicher Wert              | eine Temperatur, eine Leistung ... weit vom üblichen Wert dieser Stunde der Woche entfernt (z-Score) und außerhalb von allem, was zu dieser Zeit beobachtet wurde | z > 3 für 30 Min.  |
| Seltene Aktivität                | eine Tür, ein Fenster, Bewegung oder ein Licht zu einer Stunde, in der dies kaum jemals vorkommt (die Haustür um 3 Uhr morgens)                                   | < 2 % der Wochen   |
| Stiller Sensor                   | keine Aktualisierung seit dem 4-fachen des üblichen Intervalls                                                                                                    | mindestens 6 Std.  |
| Ungewöhnlich lange offen oder an | Fenster, Türen und Lichter, verglichen mit der üblichen Dauer (95. Perzentil)                                                                                     | das 1,5-Fache      |
| Fenster offen bei Kälte          | ein Fenster oder eine Tür ist offen, während es draußen kalt ist                                                                                                  | < 5 °C für 30 Min. |
| Rasender Datenpunkt              | weit mehr Änderungen pro Stunde als üblich oder durch die Burst-Begrenzung gedrosselt (ein defekter Sensor)                                                       | 10-fach            |

- **Abwesenheit**: Solange der Abwesenheitszustand des Reiters „Anwesenheitssimulation“ Abwesenheit meldet, wird jede Bewegung und jedes Öffnen einer Tür oder eines Fensters gemeldet.
- **Außentemperatur**: der konfigurierte Zustand, andernfalls eine aufgezeichnete aktuelle Wettertemperatur.
- **Ruhezeit**: höchstens eine Meldung pro Zustand und Regel innerhalb von 12 Stunden. Eine Bedingung (kaltes Fenster, stiller Sensor ...) endet von selbst, sobald sie nicht mehr zutrifft.
- **Ausgabe**: `recorder.0.anomaly.active`, `count`, `list` (JSON) und `last`; eine ioBroker-Benachrichtigung (in Admin angezeigt, vom Adapter notification-manager weitergeleitet) und optional eine Nachricht an eine Instanz wie `telegram.0` oder `pushover.0`. `recorder.0.anomaly.ack` bestätigt alle offenen Anomalien.
- **Nachrichten**: `getAnomalies` (`{ start, end, open }`), `getProfile` (`{ id }`: die 168 Stunden der Woche mit Mittelwert, Abweichung, Minimum, Maximum und Anteil der Aktivität), `ackAnomaly` (`{ id }`, ohne `id`: alle).

## Für KI-Agenten

`sendTo('recorder.0', 'help', {})` antwortet `{ help: '...', commands }`: ein Text für einen KI-Agenten (z. B. ioBroker.pi-agent oder den MCP-Server mit `send_to`), der alle Nachrichten mit ihren Filtern und Antworten, die Datenpunkte und die Art beschreibt, wie dem Benutzer zu antworten ist (Namen und Räume statt IDs, Filter statt des gesamten Hauses, Änderungen nur auf Anfrage). `commands` listet jede Nachricht mit `write: true` für diejenigen auf, die etwas ändern. Eine unbekannte Nachricht wird mit `{ error, commands }` und der Liste aller Nachrichten beantwortet.

`getEvents`, `getHistory`, `aggregate` und `lastChange` sind Standardbefehle des gemeinsamen Katalogs der sendTo-Befehle (Familie `history`, markiert mit `standard` in `commands`), die in history, sql, influxdb und recorder gleich sind:

- `aggregate {id, start, end?, fn, value?}` liefert eine Zahl für einen Zeitraum, `{value, ts?, unit?, count}`. `fn`: `min`, `max`, `avg`, `sum`, `count` (mit `value`: wie oft der Datenpunkt diesen Wert annahm), `delta` (wie stark ein Zähler gestiegen ist, Resets eingerechnet), `first`, `last`, `integral` (Wert × Stunden, W ergibt Wh), `duration` (mit `value`: Sekunden, in denen der Datenpunkt den Wert hatte).
- `lastChange {id, value?, before?}` liefert, wann der Datenpunkt zuletzt geändert wurde (auf `value`): `{ts, val}`.

## Unterschiede zu `history`, `sql` und `influxdb`

|                                  | recorder                                                                                                                                                                                                            | `history`, `sql`, `influxdb`                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Welche Datenpunkte               | automatisch nach ihrer Bedeutung ausgewählt (Typerkennung, Enums, Rollen), zusätzlich Regeln und Ausnahmen pro Datenpunkt                                                                                           | nur Datenpunkte mit Einstellungen in `common.custom`, einzeln konfiguriert                       |
| Was wird gespeichert             | nach Rolle gefiltert (Totband, Mindestintervall, Heartbeat); hochfrequente Zahlen als 5-Minuten-Werte (min, max, Mittelwert, letzter Wert)                                                                          | pro Datenpunkt konfiguriert (Debounce, nur Änderungen ...)                                       |
| Wie lange                        | 1, 7, 30 oder 90 Tage Rohdaten für alle Datenpunkte; stündliche Statistiken für ein Jahr                                                                                                                            | pro Datenpunkt konfiguriert, auch dauerhaft                                                      |
| Wer hat geschaltet               | jede Änderung mit `from` und `user`, klassifiziert als user, script, adapter oder system; genutzt von Journal, Replay und Simulation                                                                                | die Quelle wird nicht ausgewertet                                                                |
| Alle Datenpunkte zum Zeitpunkt T | eine Abfrage, beantwortet aus stündlichen Keyframes in Millisekunden (`getSnapshot`)                                                                                                                                | eine `getHistory` pro Datenpunkt                                                                 |
| Diagramme und Skripte            | `getHistory` mit denselben Optionen und Aggregation (`@iobroker/aggregate`); echarts ab 6.3.0 listet alle aufgezeichneten Datenpunkte, der Admin-Objektbrowser nur Datenpunkte mit einem Eintrag in `common.custom` | Admin-Objektbrowser, echarts, Skripte                                                            |
| Schreiben                        | nur lesend: kein `storeState`, kein Ändern oder Löschen von Werten; `q` wird nicht gespeichert                                                                                                                      | `storeState`, Ändern und Löschen von Werten (je nach Adapter)                                    |
| Datenbank                        | SQLite-Dateien im Datenverzeichnis der Instanz, eine pro Woche; kein Server                                                                                                                                         | `history`: JSON-Dateien; `sql`: ein Datenbankserver oder SQLite; `influxdb`: ein InfluxDB-Server |
| Zusätzlich                       | Zeitmaschine, Läufe mit Kosten, Anwesenheitssimulation, Anomalieerkennung                                                                                                                                           | -                                                                                                |

Der Recorder läuft neben ihnen. Langzeitarchive in Rohauflösung bleiben Aufgabe von `influxdb` und `sql`.

## Speicher

SQLite im Datenverzeichnis der Instanz (`iobroker-data/recorder.0/`):

- `meta.sqlite`: Stammdaten der aufgezeichneten Datenpunkte, Quellen, Statistiken
- `runs.sqlite`: die Läufe der Geräte, dauerhaft gespeichert
- `ev-YYYY-Www.sqlite`: Ereignisse und Keyframes einer ISO-Woche (UTC)

Änderungen werden im Speicher gesammelt und alle 30 Sekunden in einer Transaktion geschrieben (WAL-Modus), was SD-Karten schont. Die Aufbewahrung löscht ganze Wochendateien täglich um 03:30.

Benötigt Node.js 22.19 oder neuer (`node:sqlite`, kein natives Modul).

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (@GermanBluefox) Presence sensors are detected as devices (device type `presence`) and belong to the category "Motion and presence"

### 0.4.0 (2026-12-25)
* (GermanBluefox) Added the runs: when which device was on, for how long, and what energy and money it needed, as a list in the admin tab, filtered by several rooms, functions and devices and grouped by function, room, device or day, with a donut of the shares; also for the devices that powerprint recognizes; messages `getRuns`, `getRunDevices` and `rebuildRuns`
* (GermanBluefox) Updated packages

### 0.3.6 (2026-12-21)
* (GermanBluefox) An include pattern with the full ID also records duplicates (a temperature in °F next to the one in °C, the target of an alias); before, they were left out if the automatic selection found them too. With a wildcard (`shelly.0.*`) duplicates are always left out

### 0.3.5 (2026-12-21)
* (GermanBluefox) A temperature in °F is not recorded automatically if the same temperature is recorded in °C (e.g. `temperatureF` / `temperatureC`, `Ext.temperature100F` / `Ext.temperature100C` of Shelly devices)

### 0.3.4 (2026-12-12)
* (GermanBluefox) The integration tests use @iobroker/testing 6.3.4, which sets up the test installation of js-controller 8 (0.3.3 was not published because of this)

### 0.3.3 (2026-12-12)
* (GermanBluefox) The admin tab "Time machine" is called "Recorder", so that it is clear which adapter it belongs to
* (GermanBluefox) Mirror states with settings of other adapters (`common.custom`, e.g. history) are not deleted anymore; a warning lists them

## License
The MIT License (MIT)

Copyright (c) 2026 bluefox <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
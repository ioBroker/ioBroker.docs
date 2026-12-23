---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.eventlist/README.md
title: ioBroker.eventlist
hash: H1jNg0TVIWHAIRE9gSEKSDw2x3cexFcNXiGFcHg+kto=
---
![Logo](../../../en/adapterref/iobroker.eventlist/admin/eventlist.png)

![Anzahl der Installationen](https://iobroker.live/badges/eventlist-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.eventlist.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/iobroker.eventlist/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/eventlist/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.eventlist.svg)

# ioBroker.eventlist

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Event-List-Adapter für ioBroker

Ermöglicht die Definition der Zustände, die in der Ereignisliste protokolliert werden müssen.

Die Liste kann in Admin, Web, Vis angezeigt, als PDF gespeichert, Material (noch nicht implementiert).

Zusätzlich können Sie Veranstaltungen über Telegram oder WhatsApp versenden.

![Liste](../../../en/adapterref/iobroker.eventlist/img/list.png)

![PDF](../../../en/adapterref/iobroker.eventlist/img/pdf.png)

## Einstellungen eines Zustands

Ein Status wird normalerweise in den Instanzeinstellungen zur Liste hinzugefügt, wo der gesamte Satz an Einstellungen verfügbar ist: Texte, Farben, Symbole, Messenger und die Standardmeldungen.

Die wichtigsten Einstellungen befinden sich ebenfalls in den benutzerdefinierten Einstellungen des Objekts selbst, genauer gesagt im Reiter hinter dem Zahnradsymbol in der Objektliste: der Ereignistext, die Option „Nur Änderungen“ sowie bei einem booleschen Zustand der Text und die Farbe für WAHR und FALSCH. Dies entspricht den Einstellungen, die der alte Dialog des Adapters bot, und die Daten werden an derselben Stelle gespeichert. `common.custom.<eventlist.X>` Daher können beide Wege kombiniert werden.

## Alarmmodus

Die Ereignisse konnten nur im Alarmmodus ausgelöst werden. Der Alarmmodus konnte über eine Variable gesteuert werden. `eventlist.X.alarm` Die

Darüber hinaus können Nachrichten an Messenger nur dann gesendet werden, wenn der Alarmmodus aktiviert ist.

Anwendungsfall:

- Beispielsweise kann der Türsensor nur dann Benachrichtigungen senden, wenn niemand zu Hause ist. Andernfalls werden Ereignisse über das Öffnen der Tür lediglich in der Ereignisliste erfasst.

## Boten

Die Ereignisse eines Datenpunkts können an Telegram, WhatsApp-CMB und Pushover gesendet werden, entweder an die Standard-Messenger der Instanz-Einstellungen oder an eigene Instanzen des Datenpunkts.

Mit `Send telegram silently` werden Telegram-Nachrichten ohne Benachrichtigungston zugestellt (`disable_notification` des Telegram-Adapters). Die Option steht für die Standard-Messenger in den Instanz-Einstellungen sowie für jeden Datenpunkt zur Verfügung, der eigene Telegram-Instanzen besitzt.

## Nachrichten

Neben der Ereignisliste, die protokolliert, was passiert ist, verwaltet der Adapter eine _Statusliste_ : Eine Nachricht wird gesendet, wenn eine Bedingung erfüllt ist, sie wird gelöscht, wenn die Bedingung nicht mehr erfüllt ist, und sie wird erst aus der Liste entfernt, nachdem sie bestätigt wurde. Dies ist das übliche Verhalten eines Kontrollraums und etwas, was die Ereignisliste allein nicht leisten kann.

Verwechseln Sie dies nicht mit dem oben beschriebenen Alarmmodus. Der Alarmmodus ist ein Aktivierungsschalter, eine Meldung bedeutet eine Störung.

### Stufen und Alarmklassen

Die vier Ebenen `fatal`, `alarm`, `warning` Und `info` Sie existieren immer, und jede von ihnen trägt die drei Unterebenen in sich. `high`, `normal` Und `low` Dieses Raster besteht aus den zwölf integrierten **Alarmklassen** , die wie folgt bezeichnet werden: `fatal.high` bis zu `info.low` Die

Die zugrunde liegenden Zahlen stammen aus OPC UA (Teil 9, „Alarme und Zustände“): eine Schweregradskala von 1 bis 1000 und die Spezifikationsregel, dass ein Alarm ab einem Schweregrad von 400 aktiv ist. Die Bereiche sind also:

| Ebene     | Schwere    | standardmäßig bestätigt          | Stand                                                                  |
| --------- | ---------- | -------------------------------- | ---------------------------------------------------------------------- |
| `fatal`   | 801 – 1000 | Es lässt sich nicht ausschalten. | Ja                                                                     |
| `alarm`   | 601 – 800  | Ja                               | Ja                                                                     |
| `warning` | 401 – 600  | NEIN                             | Ja                                                                     |
| `info`    | 1 – 400    | NEIN                             | Nein, es handelt sich lediglich um einen Eintrag in der Ereignisliste. |

Jede Ebene ist in ihre drei Unterebenen jeweils zu Dritteln unterteilt. `alarm high` zum Beispiel 731 – 800.

Im Adminbereich zeigt der Tab **„Alarmklassen“** das gesamte Raster als Baumstruktur an und ermöglicht es dem Benutzer, eigene Klassen hinzuzufügen: Name, Farbe, Symbol, Schweregrad innerhalb des Bereichs der Unterebene, ob die Alarmierung bestätigt werden muss und ob die Alarmierung überhaupt aktiv ist. Die Klassen der Instanz werden gespeichert in `native.alarmClasses` Es wird nur das geschrieben, was sich von einer eingebauten Klasse unterscheidet, sodass eine unveränderte Installation eine leere Liste enthält.

```json
{
    "id": "boiler_pressure",
    "name": "Boiler pressure",
    "level": "alarm",
    "subLevel": "high",
    "severity": 770,
    "standing": true,
    "requiresAck": true,
    "color": "#B3122B",
    "icon": ""
}
```

Eine Klasse, die nicht aktiv ist, schreibt lediglich ihr Eintreffen in die Ereignisliste: nichts zu bestätigen, nichts, was in der Nachrichtenliste verbleibt. Das ist es, was die `info` Klassen tun dies standardmäßig, und es ist die gleiche Grenze, die die OPC UA-Spezifikation bei Schweregrad 400 zieht.

### Die vier Zustände einer Nachricht

| Code | aktiv | anerkannt | in der Liste |
| ---- | ----- | --------- | ------------ |
| K    | Ja    | NEIN      | Ja           |
| KQ   | Ja    | Ja        | Ja           |
| KG   | NEIN  | NEIN      | Ja           |
| KGQ  | NEIN  | Ja        | NEIN         |

Eine Nachricht, die wiederholt eingeht, bevor sie bestätigt wurde, erzeugt keinen zweiten Eintrag, sondern zählt stattdessen ihre Wiederholungen. So kann ein inaktiver Kontakt die Liste nicht überfluten.

### Nachrichten aus einem Staat

Die Nachrichteneinstellungen befinden sich neben den anderen Einstellungen eines Status, in `common.custom.<eventlist.X>.message`:

```json
{
    "alarmClass": "alarm.normal",
    "text": "%n too hot: %s%u",
    "condition": { "operator": ">", "limit": 90 },
    "requiresAck": true,
    "priority": 50,
    "hysteresis": 5,
    "delay": 3000,
    "delayGone": 60000,
    "group": "boiler"
}
```

`alarmClass` ist die ID einer der oben genannten Klassen, `condition` ist entweder ein Vergleich mit `operator` Und `limit` für Zahlen oder ein `value` Das wirft Fragen zu Booleschen Operationen und Texten auf. Im Text werden die Muster erläutert. `%s`, `%u`, `%n`, `%l` Und `%c` kann verwendet werden, wobei die letzte für den Namen der Klasse steht.

### Mehrere Grenzen eines Staates

Eine Zahl hat selten nur eine Grenze. Stattdessen `alarmClass` Und `condition` Ein Bundesstaat kann eine ganze Hierarchie davon enthalten, und die Bundesstaatseinstellungen im Adminbereich zeigen dies als kleine Tabelle an:

```json
{
    "text": "%n: %s%u",
    "limits": [
        { "alarmClass": "warning.normal", "operator": ">", "limit": 200 },
        {
            "alarmClass": "fatal.normal",
            "operator": ">",
            "limit": 300,
            "hysteresis": 20,
            "text": "%n dangerously high: %s%u",
            "requiresAck": true,
            "priority": 90
        },
        { "alarmClass": "warning.normal", "operator": "<", "limit": 50 }
    ]
}
```

Der Zustand gibt **eine einzige** Meldung aus, nicht eine pro Grenzwert, und die zugehörige Klasse richtet sich nach dem Wert: Der Grenzwert mit der höchsten erreichten Schwere gewinnt. Ein Druck von 250 dient also als Warnung und wird bei 320 fatal, ohne dass ein zweiter Eintrag in der Liste erfolgt.

Jede Grenze kann ihre eigenen Folgen haben `text`, `requiresAck` Und `priority` Ohne sie zählen die des Staates, und ohne diese, was die Klasse sagt – so geht die Warnung vor einer Leiter vorbei und ihr fataler Fehler muss bestätigt werden, ohne dass etwas festgelegt wird.

Ein geänderter Level stellt ein neues Ereignis dar: Er wird in die Ereignisliste eingetragen, zählt als Wiederholung und muss erneut bestätigt werden – die Bestätigung der Warnung darf den darauf folgenden schwerwiegenden Fehler nicht abdecken. Umgekehrt folgt die Pflicht ebenfalls dem neuen Level, sodass eine Meldung, die auf eine Warnung zurückfällt, keine weitere Warnung mehr anfordert. Die Hysterese eines Grenzwerts hält ihre Grenzen ein: mit `> 300` und bei einer Hysterese von 20 bleibt die Meldung fatal, bis der Wert unter 280 liegt.

Bei Zuständen mit einer Aufzählung kann jeder einzelne Wert eine `alarmClass` Stattdessen ist dann jeder Wert eine eigene Nachricht, und nur die des aktuellen Werts bleibt bestehen. Text, Gruppe und Verzögerungen werden von allen gemeinsam genutzt.

### Ruhe in der Liste

Vier Einstellungen sorgen für Lesbarkeit der Liste, alle optional:

| Einstellung        |                                                                                                                                                                              |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `delay`            | Die Bedingung muss so viele Millisekunden erfüllt sein, bevor die Nachricht eintrifft.                                                                                       |
| `delayGone`        | Dasselbe gilt fürs Fahren. Ein Fehler, der nur einen Moment anhält, wird nicht behoben.                                                                                      |
| `hysteresis`       | Nur für Zahlen gilt: Eine Aussage bleibt nur dann gültig, wenn der Wert den Grenzwert um diesen Betrag überschritten hat. Gegen einen Wert, der an seinem Grenzwert zittert. |
| flatternder Schutz | Für die gesamte Instanz festgelegt, standardmäßig mehr als zehn Übergänge in fünf Minuten                                                                                    |

Eine Nachricht, die in der Liste verbleibt, ist mit einem Symbol gekennzeichnet. `flapping` und trägt keine weiteren Einträge in die Ereignisliste ein, bis sich die Lage beruhigt hat. Nur der Beginn und das Ende der Unruhe werden festgehalten, sodass ein flüchtiger Kontakt zwei Zeilen und nicht zweihundert kostet.

Ein Zustand, der nur auf seine Nachricht überwacht wird, benötigt seinen Verlauf überhaupt nicht in der Ereignisliste. Die Einstellung `Only the message in the event list` (`messagesOnly`) schreibt nur das Kommen und Gehen der Nachricht, sodass bei einer Temperaturmessung alle zehn Sekunden eine Zeile entsteht, wenn der Grenzwert überschritten wird, und eine weitere, wenn er wieder unterschritten wird, anstatt einer Zeile pro Messung.

### Gruppen

`group` ist ein freier Name. Nachrichten derselben Gruppe werden gemeinsam bestätigt, und die zuerst eingegangene Nachricht wird mit einem Sternchen gekennzeichnet. `first` in der Liste – in der Regel der Fehler, der Rest ist seine Folge.

```js
// acknowledge the whole group
setState('eventlist.0.messages.ack', 'boiler');
```

### Meldungen aus einem Skript

Nicht jeder Fehler hängt von einem einzelnen Signal ab. Ein Skript kann selbstständig eine Meldung auslösen und löschen, wobei die frei wählbare `id` hält es während seines gesamten Lebenszyklus zusammen:

```js
sendTo('eventlist.0', 'message', {
    id:         'heating.flow',
    alarmClass: 'alarm.normal',
    text:       'Flow too cold although the pump runs',
});

// the same message goes again
sendTo('eventlist.0', 'message', { id: 'heating.flow', state: 'gone' });
```

Anstatt `alarmClass` Ein Skript kann einen Namen nennen `level` oder bringen Sie einen `severity` von 1 bis 1000, wie es ein ausländisches System tut. Der Schweregrad liegt im Bereich seiner Stufe: von 801 `fatal`, von 601 `alarm`, von 401 `warning` alles darunter `info` Die

### Anerkennung

```js
// one message, a group, or "*" for everything that can be acknowledged
setState('eventlist.0.messages.ack', 'heating.flow');

// with the name of the user, and with the number of acknowledged messages as an answer
sendTo('eventlist.0', 'ack', { id: '*', user: 'ben' }, result => console.log(result.acknowledged));

// read the standing messages
sendTo('eventlist.0', 'messages', null, result => console.log(JSON.stringify(result)));
```

### Während einer Wartung

Während jemand an der Heizung arbeitet, werden alle Meldungen angezeigt. Eine Nachricht oder eine ganze Gruppe kann vorübergehend aus der Liste entfernt werden:

```js
// half an hour of quiet for the group "boiler"
setState('eventlist.0.messages.suppress', 'boiler:30');

// the same with the message API, and "*" suppresses everything
sendTo('eventlist.0', 'suppress', { target: 'boiler', minutes: 30 });

// let it back in
setState('eventlist.0.messages.suppress', 'boiler:0');
```

Ohne Angabe einer Dauer wird die in den Instanzeinstellungen festgelegte Dauer verwendet, standardmäßig eine Stunde. Die Unterdrückung dauert maximal einen Monat. Dieses Ende ist wichtig: Eine dauerhaft unterdrückte Nachricht ist ein Fehler, der niemandem mehr auffällt. Eine unterdrückte Nachricht funktioniert intern weiterhin; sie wird lediglich nicht mehr in der Liste, den Zählern und der Ereignisliste angezeigt. Beginn und Ende der Unterdrückung werden in die Ereignisliste eingetragen, sodass die Lücke im Verlauf einen Grund hat.

### Alarmprotokoll

Die Meldungsliste zeigt den aktuellen Stand an, die Ereignisliste dokumentiert, was zu einem bestimmten Zeitpunkt geschehen ist. Das Protokoll bietet die dritte Ansicht: ein Eintrag pro **Alarmzyklus** , vom Eintreten des Alarms bis zu dessen Beendigung.

Ein Zyklus beginnt mit dem Eingang eines Alarms, ohne dass zuvor ein Ereignis stattgefunden hat. Er erfasst alle damit verbundenen Vorgänge – Wiederholungen, Eskalation zu einer höheren Alarmstufe, Bestätigung, Weiterbetrieb – und endet, sobald der Alarm verstummt ist **und** jemand ihn bestätigt hat. Ein erneuter Alarm startet einen **neuen** Zyklus: Zwei Alarme stellen zwei separate Ereignisse im System dar, nicht nur eines.

```json
{
    "id": "my.0.boiler#1780736137474",
    "messageId": "my.0.boiler",
    "stateId": "my.0.boiler",
    "alarmName": "Boiler pressure",
    "level": "fatal",
    "severity": 900,
    "text": "Boiler pressure too high",
    "state": "CLOSED",
    "activatedAt": 1780736137474,
    "acknowledgedAt": 1780736142000,
    "ackUser": "admin",
    "clearedAt": 1780736401000,
    "closedAt": 1780736401000,
    "count": 3
}
```

Der Staat `messages.journal` Speichert die Zyklen, der älteste zuerst; wie viele gespeichert werden, wird in den Instanzeinstellungen festgelegt (`Alarm cycles in the journal`, 0 schaltet das Journal aus). Ein noch nicht abgeschlossener Zyklus wird niemals verworfen, egal wie voll das Journal ist.

Ein Skript kann einen Teil davon anfordern:

```js
sendTo('eventlist.0', 'journal', { level: 'fatal', openOnly: false, limit: 50 }, result =>
    console.log(result),
);
```

`from`, `to`, `level`, `stateId`, `openOnly` Und `limit` Alle Filter werden angewendet, und die Antwort wird nach dem neuesten Stand angezeigt.

#### Das monatliche Archiv

Der Staat speichert nur die letzten Zyklen. Damit die Historie nicht dort endet, wird ein abgeschlossener Zyklus zusätzlich in einer Datei mit dem entsprechenden Monat gespeichert. `journal/2026-09.jsonl` Im Dateispeicher des Adapters wird pro Zeile ein Zyklus durchgeführt. Der Schalter `Archive the journal monthly` In den Instanzeinstellungen wird es aktiviert, und es ist standardmäßig aktiviert.

Die Dateien werden wenige Sekunden nach Abschluss eines Zyklus und erneut beim Stoppen des Adapters geschrieben, sodass bei einem Neustart keine Daten verloren gehen. Ein Monat, der beispielsweise nach einem Neustart erneut geschrieben wird, speichert jeden Zyklus nur einmal: Die Datei wird gelesen, zusammengeführt und zurückgeschrieben.

Eine Anfrage dringt mit ihnen ein `archive`:

```js
sendTo('eventlist.0', 'journal', { archive: true, from: Date.now() - 90 * 86400000 }, result =>
    console.log(`${result.length} alarm cycles in the last three months`),
);
```

Ohne `from` jeden Monat, der dort steht, wird gelesen, mit `from` Und `to` Nur die Monate der Weidefläche. Was noch geöffnet ist, steht allein im Bundesstaat, sodass beide immer zusammengehören und kein Zyklus sich zweimal wiederholt.

#### Als CSV exportieren

Dieselbe Abfrageantwort wie eine Tabelle, die ein Tabellenkalkulationsprogramm öffnet:

```js
sendTo('eventlist.0', 'journalCsv', { archive: true, level: 'fatal' }, result =>
    console.log(result.csv),
);
```

Die Antwort lautet: `{ csv, fileName, count }` Die Spalten enthalten die Zeitpunkte des Zyklus – angekommen, bestätigt, gegangen, geschlossen – mit Ebene, Klasse, Status, Nachricht, Wert, Einheit, Benutzer, Anzahl, Quelle und Gruppe, getrennt durch Semikolons und in der Sprache der Installation. `ids` exportiert genau die Zyklen dieser Liste, was auch die Schaltflächen in der GUI senden: Sie exportieren, was die Tabelle anzeigt, einschließlich ihres Filters und ihrer Suche.

Im Reiter „Journal“ befindet sich der Schalter **„Mit den archivierten Monaten“** und die Schaltfläche zum Speichern der CSV-Datei.

### Die Tabelle im Adminbereich

Die Instanzeinstellungen enthalten einen Tab **„Nachrichten“** mit folgenden Informationen: Ebene, kombinierter Status `K` /`KQ` /`KG` Die Tabelle zeigt die Dauer des Vorgangs, den Text, den Wert, die Häufigkeit, die Gruppe und die Status-ID an. Die erste Nachricht einer Gruppe und eine unregelmäßige Nachricht werden markiert, die aktuell unterdrückten Nachrichten werden über der Tabelle angezeigt, und einzelne Nachrichten oder alle gleichzeitig können von dort aus bestätigt werden. Die Reihenfolge entspricht der einer Leitstelle: Ebene, dann Priorität, dann Zeit.

### Das Horn

`messages.horn` ist wahr, solange eine nicht bestätigte Nachricht einer konfigurierbaren oder schwerwiegenderen Stufe vorliegt, standardmäßig von `error` Es ist für eine Sirene, eine Lampe oder eine Fliesenfarbe gedacht und verstummt mit der Bestätigung, nicht mit der Reparatur. Meldungen, die niemand bestätigen muss, ertönen nie.

### Staaten

| Zustand                             |                                                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `messages.list`                     | Die stehenden Nachrichten, sortiert und bereit zur Anzeige                                                   |
| `messages.raw`                      | Die gleichen Nachrichten mit ihrem internen Zustand bleiben auch nach einem Neustart erhalten.               |
| `messages.count`                    | Wie viele Nachrichten stehen                                                                                 |
| `messages.countFatal` … `countInfo` | gleich pro Stufe                                                                                             |
| `messages.unacknowledged`           | Wie viele von ihnen hat niemand anerkannt?                                                                   |
| `messages.highest`                  | Die höchste Stehplatzstufe, leer, wenn nichts steht                                                          |
| `messages.horn`                     | Eine nicht bestätigte Nachricht von der konfigurierten Ebene auf den Ständen                                 |
| `messages.ack`                      | Hier schreiben, um den Erhalt einer Nachricht, einer Gruppe oder eines anderen Ereignisses zu bestätigen `*` |
| `messages.suppress`                 | Hier schreiben, um zu unterdrücken, wie `target:minutes`                                                     |
| `messages.suppressed`               | was im Moment unterdrückt wird und bis wann                                                                  |

Jeder Übergang erzeugt zudem einen normalen Eintrag in der Ereignisliste mit Ebene, Nachrichten-ID und Beschreibung des Ereignisses. So bleibt der Verlauf vollständig und alle bestehenden Ansichten, das PDF und die Messenger funktionieren weiterhin.

Nach einem Neustart werden die Bedingungen erneut geprüft. Eine Nachricht, deren Bedingung nicht mehr erfüllt ist, wird in diesem Moment gesendet und bleibt unbestätigt in der Liste, da sonst niemand den Fehler bemerken würde. Nachrichten aus einem Skript können nicht erneut geprüft werden; nur das Skript kennt ihren Zustand, daher bleiben sie unverändert. Laufzeitverzögerungen überstehen einen Neustart nicht, sie beginnen von Neuem; Unterdrückungen hingegen laufen bis zu ihrem Ende weiter.

## Mögliche Präsentationen

### Im Admin-Tab

Sie können die Ereignisliste als Registerkarte im Adminbereich aktivieren.

### Web

Die Ereignisliste könnte angezeigt werden unter `http://<IP>:8082/eventlist/index.html` (für Instanzen > 0: `http://<IP>:8082/eventlist/index.html?X` (wobei X die Instanznummer ist)

### Vis-Widget

Zwei Widgets für vis-2:

- **Events** zeigt die Ereignisliste mit den Spalten, Texten und Breiten des vis-1-Widgets an.
- Unter **„Alarme und Ereignisse“** werden die bestehenden Alarme und die Ereignisliste übereinander angezeigt. `Show` entscheidet, ob beides, nur die Alarme oder nur die Ereignisse angezeigt werden, und `Height of the alarms in %` wie der Raum aufgeteilt ist. Die Alarme können nach Stufe, die Ereignisse nach Status-ID gefiltert werden, und mit `Acknowledge with a click` Ein Klick auf den Alarm bestätigt dies. Die Gruppe `Journal` setzt die Alarmzyklen darunter; `With the archived months` ermöglicht es ihnen, auf die monatlichen Dateien zurückzugreifen und `Allow the CSV export` zeigt eine Schaltfläche, mit der der angezeigte Inhalt gespeichert werden kann.

### Gerätemanager

Zwei Widgets für den Gerätemanager:

- **Letztes Ereignis** : Eine Kachel mit dem neuesten Ereignis. Ein Klick darauf öffnet die gesamte Liste in einem Dialogfeld. Die Kachel kann auf die Ereignisse eines bestimmten Zustands beschränkt werden, sodass jedes Gerät seine eigene Kachel haben kann.
- **Alarme** : Eine Kachel mit dem schwerwiegendsten Alarm – seiner Klasse, seinem Text und seinem Wert, in der Farbe des jeweiligen Alarmlevels, sowie der Anzahl weiterer bestehender Alarme. Ein Klick öffnet die Übersicht mit den Alarmen und Ereignissen; die Einstellungen legen fest, was dort angezeigt wird und ob ein Klick eine Bestätigung auslöst. `Show` =`Journal` Der Dialog zeigt die Alarmzyklen an, greift, sofern zulässig, auf die archivierten Monate zu und exportiert die angezeigten Daten als CSV-Datei.

### Webkomponenten

Die gleichen Ansichten als Web-Komponenten (`common.webComponents`, gebaut aus `src-webcomponents/` in
`admin/webcomponents/`), damit Aura, vis-2, der Geräte-Manager, Admin und jeder andere Host sie anzeigen können. Jede
davon hat ihr Manifest neben ihrem Modul; ihr Name ist der Name ihres nativen Widgets, sodass vis-2 und der Geräte-Manager dort, wo sie eines haben, ihr eigenes Widget anbieten.

- `<iob-eventlist-events>` (**Ereignisse**): die Ereignisliste als Tabelle. Einstellungen: die Instanz, die Anzahl der Zeilen, die Datenpunkt-IDs zum Filtern, welche Spalten angezeigt werden und ihre Titel.
- `<iob-eventlist-last-event>` (**Letztes Ereignis**): das neueste Ereignis der Liste oder des Filters, ein Klick zeigt die Liste in einem Dialog. Einstellungen: die Instanz, ein Name, der Filter, die Zeilen des Dialogs, Wert und Dauer.
- `<iob-eventlist-alarms>` (**Alarme**): in einem kleinen Kasten die Kachel mit dem schwerwiegendsten anstehenden Alarm, ab 360 × 240 px mit den Zählern, den anstehenden Alarmen, den Ereignissen und dem Alarmjournal (die Einstellung `Layout` kann eines der beiden festlegen). Ein Klick auf die Kachel zeigt die Listen in einem Dialog. Die Einstellungen entsprechen denen des vis-2-Widgets `Alarms and events`: was angezeigt wird, der Stufenfilter, der ID-Filter, die Spalten, das Journal mit seinen archivierten Monaten und dem CSV-Export sowie ob ein Klick auf einen Alarm diesen quittiert.
- `<iob-eventlist-pdf>` (**PDF**): eine Schaltfläche, die das PDF der Liste (`triggerPDF`) erstellt und öffnet, von `/eventlist/report.pdf` (Web) oder `/files/eventlist/report.pdf` (Admin) aus. Einstellungen: die Instanz und der Text.

### PDF-Generierung

Es besteht die Möglichkeit, ein PDF-Dokument mit allen Ereignissen zu generieren.

Der Dokumenttitel kann das Erstellungsdatum enthalten, wenn Sie das entsprechende Muster darin einfügen: `Event list on {{YYYY MM DD}}` Die genaue Beschreibung des Zeitformats finden Sie hier: <https://momentjs.com/docs/#/displaying/format/>

Die Generierung von PDF kann durch Schreiben eines `true` hinein `eventlist.0.triggerPDF` Die

Die PDF-Datei kann über folgende Wege aufgerufen werden:

- Web: `http://<IP>:8082/eventlist/eventlist/report.pdf` (für Instanzen > 0: `http://<IP>:8082/eventlist/eventlist/report-X.pdf` (wobei X die Instanznummer ist)
- Admin: `http://<IP>:8081/files/eventlist/report.pdf` (für Instanzen > 0: `http://<IP>:8081/files/eventlist/report-X.pdf` (wobei X die Instanznummer ist)

**Die Symbole konnten in der PDF-Datei nicht angezeigt werden.**

## Nachrichtenfeld

Benutzer können der Liste über JavaScript benutzerdefinierte Ereignisse hinzufügen:

```js
// add custom event to event list
sendTo('eventlist.0', 'insert', {
    event: 'My custom text', 
    id: 'ID.that.linked.with.this.event',  // optional 
    ts: new Date('2020-09-25T16:11:00'),    // optional. Default is Date.now()
    val: 5,                                // optional 
    duration: 5,                           // in ms
});

// Or simple
sendTo('eventlist.0', 'insert', 'My custom text');
// or
setState('eventlist.0.insert', 'My custom text');
// or
setState('eventlist.0.insert', JSON.stringify({event: 'My custom text %s', val: 5}));
```

Der Benutzer kann eine formatierte JSON-Liste für eine bestimmte ID anfordern. Die ID muss natürlich aktiviert sein. `eventlist` vor.

```js
// add custom event to event list
sendTo('eventlist.0', 'list', {
    ids: ['my.0.state.id1', 'my.0.state.id2'],
    count: 10, // optional limit of maximal lines in table,
    allowRelative: false, // optional if relative times, e.g. "one minute ago", may be used (Default: true)
}, result => {
    console.log(JSON.stringify(result)); // array with events
    // result = [{id: 'my.0.state.id1', 
    //
});

// or 
sendTo('eventlist.0', 'list', 'my.0.state.id1', result => {
    console.log(JSON.stringify(result)); // array with events
});
```

Benutzer können einzelne oder alle Ereignisse aus der Ereignisliste löschen.

```js
// delete all events
sendTo('eventlist.0', 'delete', '*', result => {
    console.log(`Deleted ${result.deleted} events`);
});

// delete all events for specific state ID
sendTo('eventlist.0', 'delete', 'hm-rpc.0.AEOI99389408.1.STATE', result => {
    console.log(`Deleted ${result.deleted} events`);
});

// delete one event by timestamp
sendTo('eventlist.0', 'delete', '2020-10-20T21:00:12.000Z', result => {
    console.log(`Deleted ${result.deleted} events`);
});
```

## Muster

In den Ereignistexten und in den Zustandstexten könnten folgende Muster verwendet werden:

- %s - Wert (`State changed to %s` =>`State changed to 5`),
- %u - Einheit (`State changed to %s%u` =>`State changed to 5%`),
- %n - Name (`%n changed state to %s` =>`Device A changed state to 5`),
- %t - Zeit (`State changed state on %t` =>`State changed state on Sep Fr, 16:32:00`),
- %r - relative Zeit (`State changed state %r` =>`State changed state 5 seconds ago`),
- %d - Dauer (`State was in previous state for %d` =>`State was in previous state for 5s`),
- %g – Wertdifferenz, also der neue Wert minus der vorherige. Nur für Zustände vom Typ `number` (`State was changed on %g%` =>`State was changed on 1%`),
- %o - vorheriger Wert (`State changed value from %o to %s` =>`State changed value from 4 to 5`)

## Nutzung mehrerer Instanzen im Web

Beispielsweise können Sie die spezifische Liste für Instanz 2 anzeigen, wie zum Beispiel `http://IP:8082/eventlist/index.html?2` Die

Der generierte Bericht wird beispielsweise unter 0 gespeichert. `eventlist/report.pdf`, aber zum Beispiel 1 in `eventlist/report-1.pdf` Die

## Todo

- Ändern Sie die Anfangstexte in der PDF-Datei in die entsprechende Sprache.
- Viele vordefinierte Symbole (mindestens 100)
- Senden Sie Meldungen an syslog (möglicherweise Splunk) <https://www.npmjs.com/package/splunk-logging>

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 3.2.1 (2026-12-21)
* (@GermanBluefox) Requires admin 8.0.1 or newer: older versions cannot load the settings of a state in the object browser

### 3.2.0 (2026-12-20)
* (@GermanBluefox) The selected tab in the settings is visible again with the modern light theme of admin
* (@GermanBluefox) Fixed: sendTo() did not reach the adapter because of an empty `supportedMessages` (#692)
* (@GermanBluefox) Fixed: the adapter crashed when single values of an enum state were disabled (#644)
* (@GermanBluefox) Added the option `Send telegram silently` to send Telegram messages without notification sound (#230)
* (@GermanBluefox) Requires js-controller 6.0.11, admin 7.6.20 and Node.js 22.19.0 or newer
* (@GermanBluefox) Updated packages

### 3.1.0 (2026-12-04)
* (@GermanBluefox) Added devices widget
* (@GermanBluefox) Added messages with levels, coming and going, and acknowledgement
* (@GermanBluefox) Added delays, hysteresis, groups, flapping protection, suppression and horn for the messages
* (@GermanBluefox) Added the tab with the standing messages and the acknowledgement in the admin
* (@GermanBluefox) Brought the settings of a state back into the custom tab of the objects, as a JSON config component
* (@GermanBluefox) Added several limits per state: `> 200` a warning, `> 300` a fatal. One message whose level follows the value, every limit with its own text, acknowledgement duty and priority
* (@GermanBluefox) The messages can be set in the custom tab of the objects as well, not only in the instance settings
* (@GermanBluefox) Added `Only the message in the event list`: a state that is watched for its message writes only the coming and the going of it, not every value it takes
* (@GermanBluefox) Durations are written with a space and with proper unit words in all languages (`15 Sek.` instead of `15Sekunde`)
* (@GermanBluefox) Fixed: a message that does not have to be acknowledged is no longer shown as `not acknowledged`, it says `came` or `gone`
* (@GermanBluefox) The values in the GUI follow the setting `Comma as decimal separator` of ioBroker
* (@GermanBluefox) Added the alarm classes: four levels with three sub-levels each, the severity of OPC UA (1 to 1000), and own classes with name, colour, icon, acknowledgement duty and severity. The selection of a class is a tree
* (@GermanBluefox) The level `error` is called `alarm` now, as OPC UA and PCS 7 call it
* (@GermanBluefox) A class below the alarm line of OPC UA (severity 400) does not stand: it writes only its coming into the event list. That is what the `info` classes do
* (@GermanBluefox) The ID of an own alarm class can be changed, and every state that uses it is changed with it. Two classes cannot carry the same name any more
* (@GermanBluefox) The event list shows the coming, the going and the acknowledgement as `K`, `G` and `Q` in a column of their own, and the name of the state with its ID below it
* (@GermanBluefox) The alarm view follows the SCADA concept: unacknowledged alarms sort before acknowledged ones of the same severity, the table shows the acknowledgement time, the going time and the priority, and a counter strip says how many are unacknowledged, active and how many events there are
* (@GermanBluefox) Added the states `messages.active` (alarms whose condition is true right now) and `eventCount`
* (@GermanBluefox) Fixed: the times in the admin were written in English (`Sep 7th`) although the admin speaks another language - the locale of moment was registered on a copy of it that nobody used
* (@GermanBluefox) The alarm journal and the table of the standing messages show the name of the state with its ID under it, the way the event list does
* (@GermanBluefox) A relative time like `a few seconds ago` says the exact time in its tooltip - in the event list, in both vis-2 widgets and in the widgets of the device manager
* (@GermanBluefox) The tab view divides its height between the three sections and carries a line to drag between every two of them, so the alarm journal gets its own space
* (@GermanBluefox) The journal is archived in one file per month (`journal/2026-09.jsonl`), so the history does not end at the length of the state. `sendTo('eventlist.0', 'journal', { archive: true, from, to })` reads them, `journalCsv` answers with a CSV table, and the journal tab, the vis-2 widget and the device manager widget can show the archived months and save what they show
* (@GermanBluefox) Added the alarm journal: one entry per alarm cycle with the times of its coming, its acknowledgement, its going and its closing, in the state `messages.journal`, as a tab and as a section of the tab view, in the vis-2 widget and in the device manager widget. A new occurrence starts a new cycle, and `sendTo('eventlist.0', 'journal', { level, stateId, from, to, openOnly, limit })` asks for it
* (@GermanBluefox) Fixed: a line of the event list lost its state and its `K`/`G` until the adapter wrote the list again, depending on which of the two states arrived first
* (@GermanBluefox) The tab shows the event list and the standing messages one above the other, both can be folded away and the line between them can be dragged
* (@GermanBluefox) The table of the messages shows the value the state has now next to the value that raised the message, if they are not the same
* (@GermanBluefox) Added the vis-2 widget `Alarms and events`: the standing alarms and the event list in one widget, and the attributes decide what is shown and how much of each
* (@GermanBluefox) Added the device manager widget `Alarms`: the tile shows the worst standing alarm, the click opens the alarms and the events
* (@GermanBluefox) Fixed: a message kept standing after its limits were changed. The messages of a state are looked at again as soon as its settings change, and not only at its next value
* (@GermanBluefox) The value column of the event list and of the message table shows the unit of the state
* (@GermanBluefox) Added a closeable info box that explains how a standing message works, and tooltips for `Only changes` and `Only in alarm state`
* (@GermanBluefox) Translated the whole GUI into all eleven languages, the words of the messages included
* (@GermanBluefox) Fixed: a click into the first rows of the event list opened the dialog of a toolbar button instead of selecting the row. The text of the button had a line box of 336 pixels and hung invisibly over the table
* (@GermanBluefox) Fixed the alarm mode, that was switched off by every restart
* (@GermanBluefox) Added web components for Aura and other hosts (`common.webComponents`): `<iob-eventlist-events>`, `<iob-eventlist-last-event>`, `<iob-eventlist-alarms>` and `<iob-eventlist-pdf>`
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`
* (@GermanBluefox) An alarm that waits for its acknowledgement flashes its level, as in a control room: the chip changes every half second between filled and framed, all of them in step, in `<iob-eventlist-alarms>`, in the vis-2 widget and in the widget of the device manager. Who asked the system for less motion gets a frame inside the chip instead
* (@GermanBluefox) The counter strip above the alarms says how many warnings stand as well, between `active` and `events`, in `<iob-eventlist-alarms>`, in the vis-2 widget and in the widget of the device manager - as the tab of the admin did already
* (@GermanBluefox) Updated packages

### 3.0.0 (2026-09-04)
* (@GermanBluefox) Updated packages
* (@GermanBluefox) A Minimum node.js version is 22
* (@GermanBluefox) Migrated to TypeScript
* (@GermanBluefox) Added blockly und vis-2 widgets (only for vis-2 >= 2.20.0)

### 2.1.0 (2025-05-20)
* (maeb3) Correction for handover of a message to pushover
* (bluefox) The packages were updated
* (bluefox) GUI migrated to vite

## License
MIT License

Copyright (c) 2020-2026 ioBroker <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
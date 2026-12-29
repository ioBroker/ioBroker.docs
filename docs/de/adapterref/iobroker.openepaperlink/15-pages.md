---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Seiten

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md) | Weiter:
[Hinweis, Blockly und Etikettbild](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md)

Ein Etikett kann mehrere Layouts nacheinander zeigen: morgens das Wetter, mittags den Abfallkalender, abends den Solarertrag.
Jedes davon ist eine Seite. Das Etikett wechselt die Seite per Taste, nach Zeitplan oder wenn eine Bedingung erfüllt ist. Seiten
gibt es ab Version 0.10.0.

**Jeder Seitenwechsel ist eine Sendung.** Das Etikett bekommt ein neues Bild per Funk, und das kostet Batterie. Ein Etikett, das
den ganzen Tag alle 10 Minuten die Seite wechselt, braucht ein Vielfaches der Batterie eines Etiketts, das einmal in der Stunde
gezeichnet wird. Der Dialog zeigt, wie viele Sendungen am Tag Ihr Plan braucht.

## Seiten einrichten

![Etikett-Dialog, Abschnitt Seiten](../../docs/images/de/tag-pages.png)

Öffnen Sie den [Etikett-Dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog). Unter dem Layout steht der Abschnitt **Seiten**; klicken Sie auf
**Seiten einrichten**.

- **Seite 1** ist das oben zugewiesene Layout mit seinen Parametern und seinem Auslöser. Hier geben Sie ihr nur einen Namen.
- **Seite hinzufügen** legt die Seiten 2 bis 8 an. Jede hat ein Layout, seine Parameter, einen Auslöser und einen Namen
  (leer = Name des Layouts).
- **Nur zeigen, wenn eine Bedingung erfüllt ist:** Die Seite fällt weg, solange die Bedingung nicht erfüllt ist, zum Beispiel die
  Abfallseite nur am Tag vor der Abholung. Die Bedingung funktioniert wie die [Bedingungen im Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md).
- Die Pfeile verschieben eine Seite, der Papierkorb löscht sie. Planeinträge einer gelöschten Seite fallen mit weg.
- **Seiten speichern** legt alles in `tags.<MAC>.content.pages` ab.
- Wird die gezeigte Seite gelöscht oder werden alle Seiten entfernt, bekommt das Etikett die Seite des Plans (ohne Seiten Seite 1)
  wie bei einem Wechsel nach Plan: nach Ruhezeit und Mindestabstand. Bis dahin steht `content.page` auf 0.

Der Auslöser einer Seite gilt nur, solange die Seite gezeigt wird. Ruhezeit und Tagesgrenze stellen Sie einmal bei Seite 1 ein,
sie gelten für alle Seiten.

## Zeitplan

Der Zeitplan bestimmt, welche Seite gezeigt wird, solange niemand eine Taste drückt.

| Zeitplan | Wirkung |
|---|---|
| **Kein Plan (Seite 1)** | Seite 1 wird gezeigt; andere Seiten nur per Taste oder Befehl. |
| **Uhrzeiten** | Ab einer Uhrzeit wird eine Seite gezeigt, bis zum nächsten Eintrag. Jeder Eintrag lässt sich auf Wochentage beschränken. Bis zu 48 Einträge. |
| **Takt** | Minuten je Seite, ab Mitternacht reihum. Eine Seite mit 0 Minuten fällt weg. |

- Eine Seite, deren Bedingung nicht erfüllt ist, wird übersprungen; der Plan nimmt den Eintrag davor. Passt keine Seite, wird
  Seite 1 gezeigt.
- Ein Wechsel nach Plan ist eine automatische Sendung: Er wartet das Ende der Ruhezeit und den Mindestabstand ab und fällt an der
  Tagesgrenze weg.
- Ändert sich ein Datenpunkt einer Bedingung, wartet der Adapter 10 Sekunden und prüft dann den Plan neu.

### Wie viele Sendungen am Tag

Unter dem Zeitplan zeigt der Dialog eine Zeile wie diese: "Der Plan braucht etwa 14 Sendungen am Tag (3 Seitenwechsel,
11 Sendungen der Auslöser); Tagesgrenze 48." Der Adapter rechnet den Wochentag mit den meisten Sendungen. Den Auslöser "Bei
Änderung" und Bedingungen kann er nicht vorab zählen, die Zeile nennt sie. Über 80 Prozent der Tagesgrenze wird die Zeile gelb,
über der Tagesgrenze rot.

Beispiel: Drei Seiten im Takt von 10 Minuten mit Ruhezeit von 22:00 bis 5:00 Uhr brauchen 102 Seitenwechsel am Tag, mehr als das
Doppelte der vorgegebenen Tagesgrenze von 48. Mit 30 Minuten je Seite sind es 33.

## Tasten

Bei einem Etikett mit Tasten kann jede Taste die Seiten blättern, statt ihre [Aktionen](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#tasten)
auszuführen: **Nächste Seite**, **Vorige Seite**, **Seite des Plans** oder eine feste Seite. Weiter und zurück gehen reihum und
überspringen Seiten, deren Bedingung nicht erfüllt ist. Die Aktionen einer solchen Taste laufen nicht, ihre LED-Regel schon. Beim
Einrichten der Seiten blättert Taste 1 weiter und Taste 2 zurück.

Nach einem Druck zeigt das Etikett die neue Seite nach etwa 10 Sekunden (gemessen mit einem 2,9-Zoll-Etikett der Reihe M3).
Danach gilt:

- **Zurück zur Planseite nach** (Vorgabe 10 Minuten) kehrt zur Seite des Plans zurück. 0 = die Seite bleibt, bis sich die Seite
  des Plans ändert.
- Ein Wechsel nach Plan in dieser Zeit ändert nur die Seite, zu der das Etikett zurückkehrt.
- Die Rückkehr kommt auch über der Tagesgrenze, höchstens so oft am Tag wie die
  [Bilder nach einem Druck](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#das-bild-nach-dem-druck) (Vorgabe 20). Danach wartet sie auf den nächsten
  Wechsel nach Plan.
- Ist die Grenze der Bilder nach einem Druck erreicht, blättern die Tasten an diesem Tag nicht mehr.

## Aus Skripten

| Datenpunkt | Wirkung |
|---|---|
| `tags.<MAC>.content.pages` | Die Seiten als JSON (siehe unten). Ein ungültiger Wert wird abgelehnt, der alte bleibt. |
| `tags.<MAC>.content.page` | Gezeigte Seite (0 = nicht bekannt, die Planseite folgt); eine geschriebene Zahl wechselt zu dieser Seite, auch wenn ihre Bedingung nicht erfüllt ist. |
| `tags.<MAC>.content.pageCount` | Anzahl der Seiten. |
| `tags.<MAC>.content.pageName` | Name der gezeigten Seite. |
| `tags.<MAC>.cmd.pageNext`, `cmd.pagePrev`, `cmd.pageHome` | Nächste Seite, vorige Seite, Seite des Plans. |

Ein Seitenbefehl zählt wie `cmd.send`: Er geht auch über der Tagesgrenze hinaus. Danach kehrt das Etikett wie nach einem Druck
zur Planseite zurück.

```js
sendTo('openepaperlink.0', 'page', { mac: '<MAC>', page: 2 }, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'getPagePlan', { mac: '<MAC>' }, answer => log(JSON.stringify(answer.budget)));
```

`page` nimmt eine Zahl, `"next"`, `"prev"` oder `"home"`. `setPages` speichert `pages` wie der Dialog. `getPagePlan` prüft einen
Entwurf (`pages`) oder die gespeicherten Seiten und antwortet mit der Zahl der Sendungen (`budget`), der Planseite jetzt und dem
nächsten Wechsel.

### Aufbau von `content.pages`

```json
{
    "pages": [
        { "name": "Solar", "layout": "solar", "trigger": { "mode": "interval", "intervalMin": 30 } },
        {
            "layout": "abfall",
            "trigger": { "mode": "change" },
            "when": { "source": { "state": "0_userdata.0.abfall.morgen" }, "op": "==", "value": true }
        }
    ],
    "startName": "Wetter",
    "plan": {
        "mode": "times",
        "times": [
            { "page": 1, "at": "05:00" },
            { "page": 2, "at": "11:00", "days": [1, 2, 3, 4, 5] },
            { "page": 3, "at": "17:00" }
        ]
    },
    "buttons": { "1": "next", "2": "prev" },
    "homeAfterMin": 10
}
```

- `pages` enthält die Seiten 2 bis 8; Seite 1 bleibt in `content.layout`, `content.params` und `content.trigger`.
- `trigger` einer Seite hat die Schlüssel von `content.trigger` ohne `quiet` und `maxPerDay`.
- `plan` ist `{ "mode": "times", "times": [...] }` (Wochentage 1 = Montag bis 7 = Sonntag, ohne `days` jeden Tag) oder
  `{ "mode": "cycle", "minutes": [...] }` mit einer Zahl je Seite ab Seite 1.
- `buttons`: Tastennummer zu `"next"`, `"prev"`, `"home"` oder einer Seitennummer.

## Zurück auf eine ältere Version

Setzen Sie vor dem Wechsel auf 0.9.0 oder 0.8.0 `content.page` auf 1, damit das Etikett Seite 1 zeigt. Die ältere Version lässt
`content.layout`, `content.params` und `content.trigger` unverändert und kennt nur Seite 1. Die Seiten-Datenpunkte bleiben ohne
Funktion liegen.
---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/15-pages.md
title: Seiten
hash: Raaeo8Kp/tOOJvRVEY415770vbvKGXgpfEMOAuLk+Ec=
---
# Seiten

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md) | Weiter:
[Notice, Blockly und Tag-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)

Ein Tag kann mehrere Layouts nacheinander anzeigen: das Wetter am Morgen, den Müllkalender am Mittag, den Solarertrag am Abend. Jedes davon ist eine Seite. Der Tag wechselt die Seite per Taste, per Plan oder wenn eine Bedingung zutrifft. Seiten sind ab Version 0.10.0 verfügbar.

**Jeder Seitenwechsel ist ein Versand.** Der Tag erhält ein neues Bild über die Luftschnittstelle, und das kostet Batterie. Ein Tag, der den ganzen Tag über alle 10 Minuten seine Seite wechselt, benötigt ein Mehrfaches der Batterieleistung eines Tags, der nur einmal pro Stunde gezeichnet wird. Der Dialog zeigt an, wie viele Versände Ihr Plan pro Tag benötigt.

## Seiten einrichten

![Tag-Dialog, Abschnitt Seiten](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tag-pages.png)

Öffnen Sie den [Tag-Dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog). Unterhalb des Layouts finden Sie den Abschnitt **Seiten**; klicken Sie auf **Seiten einrichten**.

- **Seite 1** ist das oben zugewiesene Layout mit seinen Parametern und seinem Auslöser. Hier geben Sie ihr nur einen Namen.
- **Seite hinzufügen** fügt die Seiten 2 bis 8 hinzu. Jede hat ein Layout, eigene Parameter, einen Auslöser und einen Namen (leer = Name des Layouts).
- **Nur anzeigen, wenn eine Bedingung zutrifft:** Die Seite wird ausgelassen, solange die Bedingung falsch ist, zum Beispiel die Müllseite nur am Tag vor der Abholung. Die Bedingung funktioniert wie die [Bedingungen des Layout-Editors](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md).
- Die Pfeile verschieben eine Seite, der Papierkorb löscht sie. Plan-Einträge einer gelöschten Seite werden mit entfernt.
- **Seiten speichern** speichert alles in `tags.<MAC>.content.pages`.
- Wird die angezeigte Seite gelöscht oder werden alle Seiten entfernt, erhält der Tag die Seite des Plans (ohne Seiten: Seite 1), wie bei einem Planwechsel: nach der Ruhezeit und dem Mindestabstand. Bis dahin ist `content.page` 0.

Der Auslöser einer Seite zählt nur, solange die Seite angezeigt wird. Ruhezeit und Tageslimit werden einmalig auf Seite 1 eingestellt und gelten für jede Seite.

## Tarif

Der Plan legt fest, welche Seite angezeigt wird, wenn niemand eine Taste gedrückt hat.

| Tarif                   | Wirkung                                                                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Kein Plan (Seite 1)** | Seite 1 wird angezeigt; andere Seiten nur per Taste oder Befehl.                                                                               |
| **Uhrzeiten**           | Ab einer Uhrzeit wird eine Seite angezeigt, bis zum nächsten Eintrag. Jeder Eintrag kann auf Wochentage beschränkt werden. Bis zu 48 Einträge. |
| **Zyklus**              | Minuten pro Seite, rund und rund ab Mitternacht. Eine Seite mit 0 Minuten wird ausgelassen.                                                    |

- Eine Seite, deren Bedingung nicht zutrifft, wird übersprungen; der Plan nimmt den davor liegenden Eintrag. Passt keine Seite, wird Seite 1 angezeigt.
- Ein Planwechsel ist ein automatischer Versand: Er wartet auf das Ende der Ruhezeit und des Mindestabstands und entfällt beim Tageslimit.
- Nach einer Änderung eines Datenpunkts in einer Bedingung wartet der Adapter 10 Sekunden und prüft dann den Plan erneut.

### Wie viele Versände pro Tag

Unterhalb des Plans zeigt der Dialog eine Zeile wie diese: "Der Plan benötigt etwa 14 Versände pro Tag (3 Seitenwechsel, 11 Auslöser-Versände); Tageslimit 48." Der Adapter zählt den Wochentag mit den meisten Versänden. Der Auslöser "Bei Änderung" und Bedingungen lassen sich im Voraus nicht zählen, die Zeile nennt sie daher. Die Zeile wird gelb über 80 Prozent des Tageslimits und rot über dem Tageslimit.

Beispiel: Drei Seiten in einem Zyklus von 10 Minuten mit einer Ruhezeit von 22:00 bis 5:00 Uhr benötigen 102 Seitenwechsel am Tag, mehr als das Doppelte des voreingestellten Tageslimits von 48. Bei 30 Minuten pro Seite sind es 33.

## Tasten

Bei einem Tag mit Tasten kann jede Taste statt ihrer [Aktionen](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#buttons) die Seiten umschalten: **Nächste Seite**, **Vorherige Seite**, **Seite des Plans** oder eine feste Seite. Nächste und vorherige Seite laufen im Kreis und überspringen Seiten, deren Bedingung nicht zutrifft. Die Aktionen einer solchen Taste werden nicht ausgeführt, es greift ihre LED-Regel. Beim Einrichten der Seiten schaltet Taste 1 auf die nächste Seite und Taste 2 auf die vorherige.

Nach einem Tastendruck zeigt der Tag die neue Seite innerhalb von etwa 10 Sekunden an (gemessen mit einem 2,9-Zoll-Tag der M3-Serie). Danach gilt:

- **Zurück zur Planseite nach** (voreingestellt 10 Minuten) kehrt zur Seite des Plans zurück. 0 = die Seite bleibt, bis sich die Seite des Plans ändert.
- Ein Planwechsel während dieser Zeit ändert nur die Seite, zu der der Tag zurückkehrt.
- Die Rückkehr erfolgt auch über dem Tageslimit, höchstens so oft am Tag wie die [Bilder nach einem Tastendruck](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#the-image-after-a-press) (standardmäßig 20). Danach wartet sie auf den nächsten Planwechsel.
- Ist das Limit der Bilder nach einem Tastendruck erreicht, schalten die Tasten an diesem Tag nicht mehr die Seite um.

## Aus Skripten

| Zustand                                                   | Wirkung                                                                                                                                             |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tags.<MAC>.content.pages`                                | Die Seiten als JSON (siehe unten). Ein ungültiger Wert wird abgelehnt, der alte bleibt erhalten.                                                    |
| `tags.<MAC>.content.page`                                 | Angezeigte Seite (0 = unbekannt, die Planseite folgt); das Schreiben einer Zahl wechselt zu dieser Seite, auch wenn deren Bedingung nicht zutrifft. |
| `tags.<MAC>.content.pageCount`                            | Anzahl der Seiten.                                                                                                                                  |
| `tags.<MAC>.content.pageName`                             | Name der angezeigten Seite.                                                                                                                         |
| `tags.<MAC>.cmd.pageNext`, `cmd.pagePrev`, `cmd.pageHome` | Nächste Seite, vorherige Seite, Seite des Plans.                                                                                                    |

Ein Seitenbefehl zählt wie `cmd.send`: Er wird auch über dem Tageslimit gesendet. Danach kehrt der Tag wie nach einem Tastendruck zur Planseite zurück.

```js
sendTo('openepaperlink.0', 'page', { mac: '<MAC>', page: 2 }, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'getPagePlan', { mac: '<MAC>' }, answer => log(JSON.stringify(answer.budget)));
```

`page` nimmt eine Zahl, `"next"`, `"prev"` oder `"home"` entgegen. `setPages` speichert `pages` wie der Dialog. `getPagePlan` prüft einen Entwurf (`pages`) oder die gespeicherten Seiten und antwortet mit der Anzahl der Versände (`budget`), der aktuellen Planseite und dem nächsten Wechsel.

### Format von `content.pages`

```json
{
    "pages": [
        { "name": "Solar", "layout": "solar", "trigger": { "mode": "interval", "intervalMin": 30 } },
        {
            "layout": "waste",
            "trigger": { "mode": "change" },
            "when": { "source": { "state": "0_userdata.0.waste.tomorrow" }, "op": "==", "value": true }
        }
    ],
    "startName": "Weather",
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
- `plan` ist `{ "mode": "times", "times": [...] }` (Wochentage 1 = Montag bis 7 = Sonntag; ohne `days` jeden Tag) oder `{ "mode": "cycle", "minutes": [...] }` mit einer Zahl pro Seite ab Seite 1.
- `buttons`: Schaltflächennummer auf `"next"`, `"prev"`, `"home"` oder eine Seitenzahl setzen.

## Zurück zu einer älteren Version

Bevor Sie auf 0.9.0 oder 0.8.0 zurückwechseln, setzen Sie `content.page` auf 1, damit das Tag Seite 1 anzeigt. Die ältere Version lässt `content.layout`,
`content.params` und `content.trigger` unverändert und kennt nur Seite 1. Die Seitenzustände bleiben ohne Funktion.
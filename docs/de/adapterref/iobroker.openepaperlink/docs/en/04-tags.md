---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/04-tags.md
title: Schlagwörter
hash: 5zVHVyJzVzY5MuSTS58k9SLNYssA3E9gjKCY5mBbiqU=
---
# Tags

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Zurück: [Instanz und Zugangspunkte](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md) | Weiter:
[Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)

## Reiter "Tags"

![Reiter "Tags" mit Tag-Karten](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tags.png)

Jede Karte ist ein Tag. Oben steht die Vorschau, darunter Alias, Raum, MAC und:

- **Batterie** in Prozent und Volt, **Zuletzt gesehen**, **Verknüpfter AP** (das Tag kommuniziert mit diesem AP) und **Zeichnender AP** (dieser AP
  zeichnet den Inhalt), **Sendungen heute** mit dem Tageslimit.
- Markierungen: **Angezeigt** (der zuletzt gesendete Inhalt befindet sich auf dem Tag), **Wartend** (der Adapter hält neuen Inhalt zurück und sendet ihn später, oder der AP hält noch Aufträge für das Tag, dann mit einer
  Anzahl), **Fehler** (siehe `content.lastError`), **AP-Inhalt** (das Tag zeigt einen Inhaltstyp des AP an, nicht ein Layout des Adapters),
  **Offline**, **Tageslimit erreicht**, **Funkweg geändert** (siehe [Zeichnender AP](#drawing-ap)), **Layout fehlt** (das zugewiesene Layout existiert nicht mehr),
  **Geist** (siehe [Geister](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#tab-ghosts)).

Die Vorschau ist das Bild des AP. Fehlt sie, zeigt die Karte die Vorschau des Adapters mit der Markierung **Adapter-Vorschau**, aber nur, solange das Layout des Adapters der Inhalt des Tags ist. Den Grund für eine fehlende AP-Vorschau nennt die Karte ("AP-Vorschau nicht lesbar") sowie der Zustand `preview.apError`.

Oberhalb der Karten filtern Sie nach Text (**Alias, MAC oder Raum**), **Raum**, **Zugangspunkt** und **Zustand**, und Sie wählen die Reihenfolge unter **Sortierreihenfolge**. **Neu laden** liest die Liste erneut ein.

Der Raum stammt aus den ioBroker-Kategorien: Weisen Sie das Gerät `openepaperlink.0.tags.<MAC>` (oder einen Datenpunkt darunter) einem Raum zu, erscheint der Raum auf der Karte.

## Tag-Dialog

Ein Klick auf die Karte öffnet den Dialog des Tags.

![Tag-Dialog mit Layout und Auslöser](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tag-dialog.png)

Oben stehen MAC, Typ und Größe, darunter:

- **Alias:** Name des Tags. Er wird auf den AP geschrieben und ist dort ebenfalls sichtbar.
- **Zeichnender AP:** Welcher AP den Inhalt zeichnet. Eine Änderung erfordert eine Bestätigung.
- **Inhaltstyp:** Der erste Eintrag **Layout aus ioBroker** zeigt ein Layout des Adapters. Darunter stehen die Inhaltstypen des AP (**Inhalt des AP**, zum Beispiel Uhr, Wetter oder Bild von einer URL). Wählen Sie einen dieser Typen, zeichnet der AP selbstständig, und der Adapter sendet nichts.

### Layout zuweisen

1. **Inhaltstyp:** "Layout aus ioBroker".
2. **Layout:** ein gespeichertes Layout (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).
3. **Parameter:** Hat das Layout Parameter (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#parameters-and-templates)), stehen hier ihre Felder. Ein Datenpunkt-Parameter erhält eine Datenpunkt-ID (mit Auswahlschaltfläche), ein Text- oder Zahlenparameter erhält einen Wert. Leere Felder übernehmen den Standard des Layouts. Der Schalter **JSON** zeigt alle Parameter als JSON-Objekt.
4. Wählen Sie den **Auslöser** (nächster Abschnitt).
5. **Zuweisung speichern.**
6. **Test senden** sendet die gespeicherte Zuweisung sofort, wenn sich der Inhalt geändert hat, und zeigt die Übertragung (JSON oder Bild), die Größe und die geschätzte Renderzeit an. Danach verfolgt der Dialog das Tag, bis es den Inhalt anzeigt (höchstens 10 Minuten). Hat sich nichts geändert, sendet die Prüfung nichts. Der Zustand `cmd.send` sendet auch ohne Änderung.

Jedes neue Tag beginnt mit dem Inhalt des AP und dem Auslöser "Nur auf Befehl". Es wird also nichts gesendet, bis Sie ein Layout zuweisen und danach ein Auslöser greift (Änderung, Intervall) oder Sie **Test senden** drücken.

### Auslöser

| Auslösen               | Wann gesendet wird                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Bei Änderung**       | Wenn sich ein Datenpunkt des Layouts ändert. Mit **Auslösende Datenpunkte** (eine ID pro Zeile) lösen nur diese aus. Die **Sammelpause (s)** (Standard 10 s) wartet auf weitere Änderungen, bevor gezeichnet wird. |
| **In einem Intervall** | **Zeitplan** "Alle n Minuten" mit **Intervall (Min.)** oder "Cron-Ausdruck" (`minute hour day month weekday`, zum Beispiel `*/15 6-22 * * *`). Es wird nur gesendet, wenn sich das Ergebnis geändert hat.          |
| **Nur auf Befehl**     | Nur über **Test senden**, den Editor, den Datenpunkt `cmd.send` oder ein Skript.                                                                                                                                   |

Wenn das Layout ein Diagramm enthält, wird es bei jedem Senden mit den aktuellen Daten gezeichnet.

- **Bei Änderung:** Der Adapter zeichnet das Diagramm außerdem im Takt seiner Zeitabschnitte neu, damit es ohne neue Werte weiterläuft. Ein Zeitabschnitt ist die Dauer des Diagramms geteilt durch seine Breite in Pixeln, bei 24 Stunden auf 250 Pixeln also etwa 6 Minuten, und nie öfter als das Mindestintervall. Gesendet wird nur, wenn sich das Bild verändert hat.
- **Im Intervall:** Das Diagramm löst selbst keine Sendungen aus. Es läuft mit dem Intervall weiter.

Für "Bei Änderung" und "In einem Intervall" gibt es außerdem:

- **Mindestintervall (min):** leer = Wert der Instanz (Reiter **Schutzgrenzen**). Nur längere Werte werden wirksam. Es gilt auch für das Intervall: Intervall 15 mit Mindestintervall 20 sendet höchstens alle 20 Minuten.
- **Höchstens pro Tag:** eigenes Tageslimit dieses Tags. Nur Werte unterhalb des Instanzwerts wirken.
- **Ruhezeit (keine automatischen Sendungen, danach nachgeholt):** von HH:MM bis HH:MM.
- **Zeit allein löst aus:** Ohne dieses Kontrollkästchen sendet der Adapter nicht, wenn sich nur eine Uhrzeit oder ein Datum im Layout geändert hat (spart Batterie). Mit dem Kontrollkästchen zählt das ebenfalls als Änderung: Zeigt das Layout eine Uhrzeit, geht bei jedem Senden des Intervalls ein Bild hinaus, auch wenn sich sonst nichts geändert hat.

Unterhalb der Felder zeigt der Dialog, wie oft der Tag höchstens automatisch sendet: das Intervall bzw. die Änderungen, erhöht um das tatsächlich geltende Mindestintervall (Instanz, Schlafzeit des AP oder des Tags). Bei "Bei Änderung" mit einem Diagramm zeigt er außerdem, wie oft das Diagramm neu gezeichnet wird. Bei **Höchstens pro Tag** zeigt er, wie viele Sendungen heute automatisch und wie viele von Hand (Sonde, Editor, Befehl) erfolgten. Beide zählen zum Tageslimit. Hat `content.sendsTodayAuto` heute noch keinen Wert (zum Beispiel direkt nach dem Update auf 0.8.0), zeigt er nur die Gesamtzahl mit dem Hinweis "noch nicht gezählt".

### Tag-Einstellungen und Befehle

Unterhalb der Zuweisung stehen die Einstellungen des Tags am AP: **Drehung**, **Aktualisierungsmodus** (Standard, Immer vollständige Aktualisierung, Schnell ohne Rot, Schnell) und **Invertieren**. **Tag-Einstellungen speichern** schreibt sie auf den AP.

### Tasten und LED

Hat der Tag Tasten oder eine LED, zeigt der Dialog dafür eigene Abschnitte, siehe [Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md). Jeder hat seine eigene Schaltfläche zum Speichern.

### Seiten

Unterhalb des Layouts richtet der Abschnitt **Seiten** für denselben Tag weitere Layouts ein, die per Taste, Plan oder Bedingung wechseln (ab 0.10.0), siehe [Seiten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md). Jeder Seitenwechsel ist eine Sendung.

### Tag gedreht montieren

- **Kopfüber (180°):** Stellen Sie **Drehung** auf 180°. Das zugewiesene Layout bleibt dasselbe.
- **Um 90° gedreht (hochkant statt quer oder umgekehrt):** Weisen Sie ein Layout mit vertauschter Breite und Höhe zu, zum Beispiel 128x296 für einen Tag mit 296x128. Die [Bibliothek](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#library) enthält dafür Vorlagen mit **Montage: Um 90° gedreht**. Der Tag-Dialog zeigt dann **Montagerichtung** statt **Drehung**: "Gegen den Uhrzeigersinn (rechte Kante oben)" oder "Im Uhrzeigersinn (linke Kante oben)". Gemeint ist die Kante, die beim Aufhängen des Tags nach oben zeigt. Ist das Bild auf dem Kopf, wählen Sie die andere Richtung.

Ein gedrehtes Layout geht immer als Bild an den Tag. Nach einer Änderung der Drehung oder Montagerichtung sendet der Adapter einmal erneut ein Bild, höchstens dreimal am Tag. Diese Sendung zählt wie ein Befehl: Sie fließt in die Tageszahl ein, geht aber auch in der Ruhezeit des Tags und über das Tageslimit hinaus hinaus. Dasselbe geschieht, wenn ein anderes Programm ein Bild mit anderer Drehung an einen Tag mit zugewiesenem Layout sendet: Der Adapter ersetzt es durch sein eigenes Bild. Der Adapter akzeptiert 90° und 270° als Drehung nur bei quadratischen Tags; bei allen anderen bricht der AP das Bild damit ab.

**Befehle** erreichen das Tag beim nächsten Check-in: **Neu zeichnen**, **Warteschlange leeren**, **Tiefschlaf** und **Einstellungen zurücksetzen** (mit einer Bestätigungsfrage). **Neustart** und **Kanal scannen** erscheinen nur, wenn das Tag mit einem der eingetragenen APs verknüpft ist. **LED blinken**, **LED lange blinken** und **LED aus** erscheinen nur bei Tags mit LED. **Löschen** entfernt das Tag von allen APs und aus ioBroker. Es erscheint wieder, sobald es sich meldet. Datenpunkte mit Einstellungen anderer Adapter (`common.custom`) bleiben erhalten, es sei denn, Sie setzen das Kontrollkästchen **Auch diese löschen; ihre Einstellungen gehen verloren**.

## Batterieschutz

Jede Übertragung kostet Batterie. Deshalb gilt für automatische Sendungen (Auslöser "Bei Änderung" und "In einem Intervall") Folgendes:

- Kein Bild wird zweimal gesendet: gleicher Inhalt, keine Sendung.
- **Sammelpause:** Mehrere Änderungen in kurzer Zeit ergeben eine einzige Sendung.
- **Mindestintervall:** höchstens eine Sendung pro Intervall. Standard 0 = die längste Schlafzeit, die am AP eingestellt ist; ist sie dort 0, gilt 1 Minute. Ein kürzeres Intervall bringt nichts: Der Tag holt sich höchstens einmal pro Check-in Daten ab.
- **Ruhezeit** pro Tag und die Zeit "Keine Updates zwischen" des AP: keine Versendungen, danach werden die Änderungen nachgeholt.
- **Tageslimit:** höchstens 48 Sendungen pro Tag und Tag-Gerät (Instanzeinstellung). Jede Sendung zählt, auch Sonde, Editor und Befehl (`content.sendsToday`, davon automatisch: `content.sendsTodayAuto`). Am Limit stoppen automatische Sendungen bis Mitternacht, und `cmd.send` sendet dann nur neue Inhalte. Nach einem Tastendruck gehen darüber hinaus noch bis zu 20 weitere Bilder hinaus (`content.sendsTodayPress`).

Ein [Tastendruck](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#the-image-after-a-press) ist keine automatische Sendung: Mindestintervall und Ruhezeit halten sein Bild nicht zurück.

Für alle Versendungen gilt: Solange eine Übertragung offen ist, sendet der Adapter nicht. Er behält das neueste Ergebnis und sendet es anschließend.

## Reiter "Schutzgrenzen"

![Reiter "Schutzgrenzen"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/limits.png)

| Feld                                                                                                   | Standard | Bedeutung                                                                                                                  |
| ------------------------------------------------------------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| Mindestintervall zwischen automatischen Versendungen (Min., 0 = längste am AP eingestellte Schlafzeit) | 0        | siehe oben                                                                                                                 |
| Versendungen pro Tag und Tag                                                                           | 48       | Tageslimit                                                                                                                 |
| Bilder pro Tag und Tag-Gerät nach einem Tastendruck, über dem Tageslimit (0 = keine)                   | 20       | siehe [Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#the-image-after-a-press)   |
| Benachrichtigungen pro Tag und Tag-Gerät (0 = keine)                                                   | 10       | siehe [Benachrichtigung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#limits) (ab 0.10.0) |
| Layout als JSON höchstens (Bytes)                                                                      | 32768    | Darüber wird das Layout als Bild gesendet.                                                                                 |
| Layout als JSON höchstens (Elemente)                                                                   | 1200     | Darüber wird das Layout als Bild gesendet.                                                                                 |
| Geschätzte Renderzeit am AP höchstens (s)                                                              | 4.8      | Darüber wird das Layout als Bild gesendet.                                                                                 |
| TrueType-Text unterhalb dieser Größe im Adapter zeichnen und als Bild senden (px, 0 = aus)             | 14       | Kleiner TrueType-Text ist als Bild schärfer. Ab Firmware 2.95 gelten gemessene Größen für die mitgelieferten Schriftarten. |
| Hängengebliebene Übertragungen am zeichnenden AP erneut auslösen                                       | An       | siehe [Zeichnender AP](#drawing-ap)                                                                                        |
| Sendeschutz                                                                                            | aus      | siehe [Sendeschutz](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard)        |

Die Tabelle kürzt die Feldnamen ab. Das Bild stammt aus einer Testumgebung mit anderen JSON-Grenzwerten.

## Zeichnender AP

Ist ein Tag mit einem anderen AP verknüpft als dem, der ihn zeichnet, muss der zeichnende AP den verknüpften AP benachrichtigen. Geht diese Nachricht verloren, bleibt die Übertragung hängen.

- **Empfehlung:** Wenn Sie ein Layout zuweisen, bietet der Dialog den Schalter "Mit dem nächsten Versand zeichnet ... den Tag". Aktivieren Sie ihn und klicken Sie auf **Zuweisung speichern**: Ab dem nächsten Versand zeichnet der verknüpfte AP, und zwischen den APs ist keine Nachricht mehr nötig.
- **Funkweg geändert:** Wechselt ein Tag zu einem anderen AP, zeigt die Karte diese Markierung, und der Dialog bietet **Zeichnenden AP auf ... umstellen** an.
- **Hängengebliebene Übertragungen:** Der Adapter erkennt eine hängengebliebene Übertragung nach dem nächsten Bericht des Tags und löst sie erneut aus, höchstens einmal pro Bericht und dreimal pro Tag und Tag (Reiter **Schutzgrenzen**, abschaltbar). Bei Bildern, die der AP selbst erzeugt, geschieht dies nicht.

## Den Inhalt eines Tags verfolgen

Die Zustände unter `tags.<MAC>.content.*` zeigen, was mit dem Inhalt geschieht (siehe [Zustände](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)):
`content.state` (`waiting`, `sent`, `shown`, `error`), `content.path` (JSON oder Bild), `content.lastSent`,
`content.expectedAt`, `content.lastShown`, `content.lastError` und `content.warning` (Zustand ohne Objekt oder ohne
Wert, Layout fehlt). Was die Meldungen bedeuten, steht unter [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md).
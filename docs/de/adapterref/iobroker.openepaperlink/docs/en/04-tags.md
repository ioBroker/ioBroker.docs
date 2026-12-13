---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/04-tags.md
title: Schlagwörter
hash: 0wnYzPPNZloeru3hGNcqwRjSFj7dTRYkK6REtqceAMU=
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

Enthält das Layout ein Diagramm, zeichnet der Adapter es bei "Bei Änderung" und "In einem Intervall" ebenfalls neu, und zwar im Takt seiner Zeitabschnitte (nicht häufiger als das Mindestintervall). Gesendet wird nur, wenn sich das Bild geändert hat.

Für "Bei Änderung" und "In einem Intervall" gibt es außerdem:

- **Mindestintervall (Min.):** leer = Wert der Instanz (Reiter **Schutzgrenzen**). Nur längere Werte wirken.
- **Höchstens pro Tag:** eigenes Tageslimit dieses Tags. Nur Werte unterhalb des Instanzwerts wirken.
- **Ruhezeit (keine automatischen Sendungen, danach nachgeholt):** von HH:MM bis HH:MM.
- **Zeit allein löst aus:** Ohne dieses Kontrollkästchen sendet der Adapter nicht, wenn sich nur eine Uhrzeit oder ein Datum im Layout geändert hat (spart Batterie). Mit dem Kontrollkästchen zählt das ebenfalls als Änderung.

### Tag-Einstellungen und Befehle

Unterhalb der Zuweisung stehen die Einstellungen des Tags am AP: **Drehung**, **Aktualisierungsmodus** (Standard, Immer vollständige Aktualisierung, Schnell ohne Rot, Schnell) und **Invertieren**. **Tag-Einstellungen speichern** schreibt sie auf den AP.

**Befehle** erreichen das Tag beim nächsten Check-in: **Neu zeichnen**, **Warteschlange leeren**, **Tiefschlaf** und **Einstellungen zurücksetzen** (mit einer Bestätigungsfrage). **Neustart** und **Kanal scannen** erscheinen nur, wenn das Tag mit einem der eingetragenen APs verknüpft ist. **LED blinken**, **LED lange blinken** und **LED aus** erscheinen nur bei Tags mit LED. **Löschen** entfernt das Tag von allen APs und aus ioBroker. Es erscheint wieder, sobald es sich meldet. Datenpunkte mit Einstellungen anderer Adapter (`common.custom`) bleiben erhalten, es sei denn, Sie setzen das Kontrollkästchen **Auch diese löschen; ihre Einstellungen gehen verloren**.

## Batterieschutz

Jede Übertragung kostet Batterie. Deshalb gilt für automatische Sendungen (Auslöser "Bei Änderung" und "In einem Intervall") Folgendes:

- Kein Bild wird zweimal gesendet: gleicher Inhalt, keine Sendung.
- **Sammelpause:** Mehrere Änderungen in kurzer Zeit ergeben eine einzige Sendung.
- **Mindestintervall:** höchstens ein Versand pro Intervall. Standard 0 = die längste Schlafzeit, die am AP eingestellt ist. Ein kürzeres Intervall bringt nichts: Der Tag ruft pro Check-in höchstens einmal ab.
- **Ruhezeit** pro Tag und die Zeit "Keine Updates zwischen" des AP: keine Versendungen, danach werden die Änderungen nachgeholt.
- **Tageslimit:** maximal 48 Sendungen pro Tag und Tag je Tag-Eintrag (Instanz-Einstellung). Jeder Versand zählt mit, auch Probe, Editor und Befehl. Bei Erreichen des Limits werden automatische Sendungen bis Mitternacht gestoppt, und `cmd.send` sendet danach nur noch neue Inhalte.

Für alle Versendungen gilt: Solange eine Übertragung offen ist, sendet der Adapter nicht. Er behält das neueste Ergebnis und sendet es anschließend.

## Reiter "Schutzgrenzen"

![Reiter "Schutzgrenzen"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/limits.png)

| Feld                                                                                                   | Standard | Bedeutung                                                                                                                  |
| ------------------------------------------------------------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| Mindestintervall zwischen automatischen Versendungen (Min., 0 = längste am AP eingestellte Schlafzeit) | 0        | siehe oben                                                                                                                 |
| Versendungen pro Tag und Tag                                                                           | 48       | Tageslimit                                                                                                                 |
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
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
---
# Etiketten

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md) | Weiter:
[Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)

## Reiter "Etiketten"

![Reiter "Etiketten" mit Etikettenkarten](../../docs/images/de/tags.png)

Jede Karte ist ein Etikett. Oben steht die Vorschau, darunter Alias, Raum, MAC und:

- **Batterie** in Prozent und Volt, **Zuletzt gesehen**, **Verbindender AP** (mit diesem AP funkt das Etikett) und
  **Zeichnender AP** (dieser AP zeichnet den Inhalt), **Sendungen heute** mit der Tagesgrenze.
- Marken: **Angezeigt** (der zuletzt gesendete Inhalt ist auf dem Etikett), **Wartet** (der Adapter hält neuen Inhalt
  zurück und sendet ihn später, oder der AP hält noch Aufträge für das Etikett bereit, dann mit Anzahl), **Fehler** (siehe `content.lastError`), **Inhalt vom AP** (das Etikett zeigt eine Inhaltsart des AP,
  kein Layout des Adapters), **Offline**, **Tagesgrenze erreicht**, **Funkweg geändert** (siehe
  [Zeichnender AP](#zeichnender-ap)), **Layout fehlt** (das zugewiesene Layout gibt es nicht mehr), **Geist** (siehe
  [Geister](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#reiter-geister)).

Die Vorschau ist das Bild des AP. Fehlt es, zeigt die Karte die Vorschau des Adapters mit der Marke **Vorschau Adapter**,
aber nur, solange das Layout des Adapters der Inhalt des Etiketts ist. Den Grund für eine fehlende AP-Vorschau nennen
die Karte ("AP-Vorschau nicht lesbar") und der Datenpunkt `preview.apError`.

Über den Karten filterst du nach Text (**Alias, MAC oder Raum**), **Raum**, **Access Point** und **Zustand** und wählst
unter **Sortierung** die Reihenfolge. **Neu laden** liest die Liste neu.

Der Raum kommt aus den Kategorien von ioBroker: Ordnest du das Gerät `openepaperlink.0.tags.<MAC>` (oder einen Datenpunkt darunter) einem Raum zu,
erscheint er auf der Karte.

## Etikett-Dialog

Ein Klick auf die Karte öffnet den Dialog des Etiketts.

![Etikett-Dialog mit Layout und Auslöser](../../docs/images/de/tag-dialog.png)

Oben stehen MAC, Typ und Größe, darunter:

- **Alias:** Name des Etiketts. Er wird an den AP geschrieben und ist auch dort sichtbar.
- **Zeichnender AP:** welcher AP den Inhalt zeichnet. Ein Wechsel braucht eine Rückfrage.
- **Inhaltsart:** Der erste Eintrag **Layout aus ioBroker** zeigt ein Layout des Adapters. Darunter stehen die
  Inhaltsarten des AP (**Inhalt des AP**, zum Beispiel Uhr, Wetter oder Bild aus einer URL); dann zeichnet der AP selbst,
  und der Adapter sendet nichts.

### Layout zuweisen

1. **Inhaltsart:** "Layout aus ioBroker".
2. **Layout:** ein gespeichertes Layout (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).
3. **Parameter:** Hat das Layout Parameter (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#parameter-und-vorlagen)), stehen
   hier ihre Felder. Ein Datenpunkt-Parameter bekommt eine Datenpunkt-ID (mit Auswahlknopf), ein Text- oder
   Zahlparameter einen Wert. Leere Felder nehmen die Vorgabe des Layouts. Der Schalter **JSON** zeigt alle Parameter
   als JSON-Objekt.
4. **Auslöser** wählen (nächster Abschnitt).
5. **Zuweisung speichern.**
6. **Probe senden** sendet die gespeicherte Zuweisung sofort, wenn sich der Inhalt geändert hat, und zeigt den Weg
   (JSON oder Bild), die Größe und die geschätzte Renderzeit. Danach verfolgt der Dialog das Etikett, bis es den Inhalt
   zeigt (höchstens 10 Minuten). Hat sich nichts geändert, sendet die Probe nichts; der Datenpunkt `cmd.send` sendet
   auch ohne Änderung.

Jedes neue Etikett beginnt mit dem Inhalt des AP und dem Auslöser "Nur per Befehl". Gesendet wird also erst, wenn du
ein Layout zuweist und danach ein Auslöser kommt (Änderung, Takt) oder du **Probe senden** drückst.

### Auslöser

| Auslöser | Wann gesendet wird |
|---|---|
| **Bei Änderung** | Wenn sich ein Datenpunkt des Layouts ändert. Mit **Auslösende Datenpunkte** (eine ID je Zeile) lösen nur diese aus. Die **Sammelpause (s)** (Vorgabe 10 s) wartet auf weitere Änderungen, bevor gezeichnet wird. |
| **Im Takt** | **Zeitplan** "Alle n Minuten" mit **Takt (min)** oder "Cron-Ausdruck" (`Minute Stunde Tag Monat Wochentag`, zum Beispiel `*/15 6-22 * * *`). Gesendet wird nur, wenn sich das Ergebnis geändert hat. |
| **Nur per Befehl** | Nur über **Probe senden**, den Editor, den Datenpunkt `cmd.send` oder ein Skript. |

Enthält das Layout eine Kurve, zeichnet der Adapter sie bei "Bei Änderung" und "Im Takt" zusätzlich im Takt ihrer
Zeitabschnitte neu (nicht öfter als der Mindestabstand); gesendet wird nur, wenn sich das Bild geändert hat.

Für "Bei Änderung" und "Im Takt" gibt es zusätzlich:

- **Mindestabstand (min):** leer = Wert der Instanz (Reiter **Schutzgrenzen**); nur längere Werte wirken.
- **Höchstens pro Tag:** eigene Tagesgrenze dieses Etiketts; nur Werte unter dem Instanzwert wirken.
- **Ruhezeit (keine automatischen Sendungen, danach nachgeholt):** von HH:MM bis HH:MM.
- **Uhrzeit allein löst aus:** Ohne diesen Haken sendet der Adapter nicht, wenn sich im Layout nur eine Uhrzeit oder ein
  Datum geändert hat (spart Batterie). Mit dem Haken zählt auch das als Änderung.

### Etikett-Einstellungen und Befehle

Unter der Zuweisung stehen die Einstellungen des Etiketts am AP: **Drehung**, **Aktualisierungsart** (Standard, Immer
voll, Schnell ohne Rot, Schnell) und **Invertieren**. **Etikett-Einstellungen speichern** schreibt sie an den AP.

**Befehle** erreichen das Etikett beim nächsten Check-in: **Neu zeichnen**, **Warteschlange leeren**, **Tiefschlaf** und
**Einstellungen zurücksetzen** (mit Rückfrage). **Neustart** und **Kanal suchen** gibt es nur, wenn das Etikett mit einem
der eingetragenen APs verbunden ist, **LED blinken**, **LED lang blinken** und **LED aus** nur bei Etiketten mit LED. **Löschen** entfernt das Etikett an allen APs und in ioBroker; es erscheint wieder, sobald es
sich meldet. Datenpunkte mit Einstellungen anderer Adapter (`common.custom`) bleiben dabei stehen, außer du setzt den
Haken **Auch diese löschen, ihre Einstellungen gehen verloren**.

## Batterieschutz

Jede Übertragung kostet Batterie. Für automatische Sendungen (Auslöser "Bei Änderung" und "Im Takt") gilt deshalb:

- Kein Bild wird zweimal gesendet: Gleicher Inhalt, keine Sendung.
- **Sammelpause:** mehrere Änderungen kurz hintereinander werden zu einer Sendung.
- **Mindestabstand:** höchstens eine Sendung je Abstand. Vorgabe 0 = die längste Schlafzeit, die am AP eingestellt
  ist. Kürzer bringt nichts: Das Etikett holt höchstens einmal je Check-in.
- **Ruhezeit** je Etikett und die Zeit "Keine Updates zwischen" des AP: keine Sendungen, danach nachgeholt.
- **Tagesgrenze:** höchstens 48 Sendungen je Etikett und Tag (Instanzeinstellung). Jede Sendung zählt, auch Probe,
  Editor und Befehl. An der Grenze stoppen bis Mitternacht die automatischen Sendungen; `cmd.send` sendet dann nur noch
  neuen Inhalt.

Für alle Sendungen gilt: Solange eine Übertragung offen ist, sendet der Adapter nicht; er hebt das neueste Ergebnis auf
und sendet es danach.

## Reiter "Schutzgrenzen"

![Reiter "Schutzgrenzen"](../../docs/images/de/limits.png)

| Feld | Vorgabe | Bedeutung |
|---|---|---|
| Mindestabstand automatischer Sendungen (min, 0 = längste Schlafzeit laut AP) | 0 | siehe oben |
| Sendungen je Etikett und Tag | 48 | Tagesgrenze |
| Layout als JSON höchstens (Bytes) | 32768 | Darüber geht das Layout als Bild. |
| Layout als JSON höchstens (Elemente) | 1200 | Darüber geht das Layout als Bild. |
| Geschätzte Renderzeit am AP höchstens (s) | 4,8 | Darüber geht das Layout als Bild. |
| TrueType-Text unter dieser Größe im Adapter zeichnen und als Bild senden (px, 0 = aus) | 14 | Kleiner TrueType-Text ist als Bild schärfer. Ab Firmware 2.95 gelten für die mitgelieferten Schriften gemessene Größen. |
| Hängende Übertragungen am zeichnenden AP neu auslösen | an | siehe [Zeichnender AP](#zeichnender-ap) |
| Sendesperre | aus | siehe [Sendesperre](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#sendesperre) |

Die Tabelle kürzt die Feldnamen. Das Bild stammt aus einer Testumgebung mit anderen JSON-Grenzen.

## Zeichnender AP

Ist ein Etikett mit einem anderen AP verbunden als dem, der es zeichnet, muss der zeichnende AP den verbindenden
benachrichtigen. Geht diese Nachricht verloren, hängt die Übertragung.

- **Vorschlag:** Beim Zuweisen eines Layouts bietet der Dialog den Schalter "Mit der nächsten Sendung zeichnet ... das
  Etikett" an. Einschalten und **Zuweisung speichern**: Ab der nächsten Sendung zeichnet der verbindende AP, und es ist
  keine Nachricht zwischen den APs nötig.
- **Funkweg geändert:** Wechselt ein Etikett zu einem anderen AP, zeigt die Karte diese Marke, und der Dialog bietet
  **Zeichnenden AP auf ... wechseln** an.
- **Hängende Übertragungen:** Der Adapter erkennt eine hängende Übertragung nach der nächsten Meldung des Etiketts und
  stößt sie erneut an, höchstens einmal je Meldung und dreimal je Etikett und Tag (Reiter **Schutzgrenzen**,
  abschaltbar). Bei Bildern, die der AP selbst erzeugt, tut er das nicht.

## Inhalt eines Etiketts verfolgen

Die Datenpunkte unter `tags.<MAC>.content.*` zeigen, was mit dem Inhalt passiert (siehe [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)):
`content.state` (`waiting`, `sent`, `shown`, `error`), `content.path` (JSON oder Bild), `content.lastSent`,
`content.expectedAt`, `content.lastShown`, `content.lastError` und `content.warning` (Datenpunkt ohne Objekt oder ohne
Wert, Layout fehlt). Was die Meldungen bedeuten, steht in der [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md).
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# KI-Bild

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Bilder](/#/docs/adapterref/iobroker.openepaperlink/06-images.md) | Weiter: [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)

Das Layout-Element **KI-Bild** bekommt sein Bild von einem Bild-KI-Dienst: Google Gemini oder OpenAI
(**experimentell, nicht getestet**). Ein Datenpunkt, zum Beispiel der Wettertext des Tages, wählt per Regeln den Prompt.
Das Bild wird auf die Größe des Elements zugeschnitten und wie jedes Bild in den Farben des Etiketts gezeichnet (Rot und
Gelb, wo das Etikett sie hat, wahlweise gerastert). Ein Layout mit KI-Bild geht immer als Bild.

Ohne Schlüssel wird nichts gesendet, und die Fläche bleibt weiß. Jedes neue Bild kostet Geld im Konto beim Anbieter.

## Einrichtung

![Reiter "KI-Bild" in den Instanzeinstellungen](../../docs/images/de/ai-settings.png)

1. In den Instanzeinstellungen den Reiter **KI-Bild** öffnen.
2. **Anbieter** wählen und den API-Schlüssel eintragen (**Gemini-API-Schlüssel** oder **OpenAI-API-Schlüssel**). Die
   Bildmodelle von Gemini haben keinen kostenlosen Zugang: Der Schlüssel muss zu einem Projekt in Google AI Studio mit
   Abrechnung gehören.
3. **Gemini-Modell** (Vorgabe `gemini-3.1-flash-lite-image`), bei OpenAI **OpenAI-Modell** (Vorgabe
   `gpt-image-2.6-flare`) und **OpenAI-Qualität** (Vorgabe niedrig), dazu **Anfragen an den KI-Dienst je Tag höchstens
   (alle Etiketten)** (Vorgabe 6, höchstens 100) prüfen.
4. Speichern. Der Schlüssel wird verschlüsselt gespeichert und erscheint nirgends im Klartext.

Die Tagesgrenze der Anfragen gilt für alle Etiketten zusammen und ist getrennt vom Batterieschutz.

> Nach den [Bedingungen von Google](https://ai.google.dev/gemini-api/docs/terms) darf die Gemini API nur nutzen, wer mindestens
> 18 Jahre alt ist, und nicht für Angebote, die sich an Minderjährige richten oder die sie wahrscheinlich nutzen.

## Element anlegen

![KI-Bild-Element im Editor mit Regeln und Prompt](../../docs/images/de/ai-element.png)

Am einfachsten kopierst du aus der Bibliothek die Vorlage **KI-Wetterbild mit Temperatur**. Von Hand: Im Editor legt
**KI-Bild** in der Elementleiste das Element über das ganze Etikett.

- **Vorlage:** "Wetterbild" (acht fertige Regeln) oder "Eigener Prompt".
- **Datenpunkt als Quelle:** Sein Wert ist `{{value}}` und wählt die Regel.
- **Regeln:** Es gilt die erste Regel mit einem Wort, das im Wert vorkommt (**Wörter** mit `|` getrennt, Vergleich in
  Kleinbuchstaben). Eine Regel ohne Wörter passt immer. Die Vorlage "KI-Wetterbild mit Temperatur" bringt acht Regeln
  für Wettertexte auf Englisch und Deutsch.
- **Prompt** mit Platzhaltern: `{{value}}`, `{{state:<id>}}`, `{{param.<key>}}`, `{{colors}}` und `{{colorsRgb}}` (die
  Farben des Etiketts). Nennt die Regel keine Farben, hängt der Adapter "Use only <Farben des
  Etiketts>." an; danach immer einen festen Hinweis für flache Flächen ohne Grautöne und Verläufe.
- **Fertiger Prompt** zeigt den Text, der an den Dienst ginge.
- **Bild jetzt erzeugen** fragt sofort ein Bild an, mit Kostenschätzung vor der Anfrage. Es zählt gegen die
  Tagesgrenze.

## Wann ein neues Bild entsteht

Wann gesendet wird, bestimmen die [Auslöser](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog) des Etiketts. Beim Senden baut der Adapter den
fertigen Prompt:

- Ist er gleich dem Prompt des Bildes, das dieses Etikett zeigt, bleibt das Bild, und es gibt keine Anfrage. Jedes
  Etikett behält sein eigenes Bild, auch wenn mehrere Etiketten dasselbe Layout nutzen.
- Ist für denselben Prompt ein Bild entstanden, nachdem das Etikett sein Bild bekam (Knopf "Bild jetzt erzeugen" oder
  Sendung an ein anderes Etikett), übernimmt das Etikett es ohne Anfrage. Etiketten mit denselben Farben und demselben
  Prompt zeigen so meist dasselbe Motiv.
- Ein per **Sichtbar wenn** ausgeblendetes Bild fragt nie an.
- Ein neues Bild wird nur bei einer Sendung angefragt, die hinausgehen darf (nicht über der Tagesgrenze des Etiketts),
  mit Schlüssel, unter der Tagesgrenze der Anfragen und ohne Sperre nach Fehlern. Die Vorschau im Editor fragt nie an.
- Ohne Wert des Quell-Datenpunkts (oder ohne Quelle bei einem Prompt mit `{{value}}`) gibt es keinen Prompt und keine
  Anfrage. Sonst bleibt das letzte Bild.

**Gespeicherte Bilder wiederverwenden** (je Element, Vorgabe aus):

- **Aus:** Jeder geänderte Prompt kostet ein neues Bild, auch bei schon einmal dagewesenem Wetter.
- **An:** Ein bekannter Prompt nimmt sein gespeichertes Bild ohne Anfrage. Wiederkehrendes Wetter kostet dann nichts,
  aber die Motive wiederholen sich.

## Kosten

Der Adapter zeigt eine Schätzung (`ai.costToday`, Editor); die echten Kosten stehen im Konto beim Anbieter. Gemini
`gemini-3.1-flash-lite-image`: etwa 0,03 USD je Bild (gemessen 0,034 USD). Mit der Grenze von 6 am Tag sind das höchstens
etwa 0,20 USD am Tag.

## Beispiel: sparsam wie ein Wetter-Skript

1. "KI-Wetterbild mit Temperatur" aus der Bibliothek kopieren.
2. Den Wettertext des Tages (zum Beispiel `daswetter.0.location_1.ForecastDaily.Day_1.symbol_description`) und die
   Temperatur zuordnen.
3. "Gespeicherte Bilder wiederverwenden" aus lassen.
4. Als Auslöser des Etiketts "Im Takt" mit dem Cron-Ausdruck `0 5 * * *` setzen.

Das Etikett bekommt dann höchstens einmal am Tag um 05:00 ein neues Bild, und nur, wenn der Wettertext eine andere Regel trifft
(bei Gewitter und unbekanntem Wetter auch bei anderem Text).
Zahlen wie die Temperatur gehören in ein Wertfeld, nicht in den Prompt: Jede neue Zahl ergäbe ein neues Bild.

## Fehler

- Ein vom Anbieter abgelehnter Schlüssel sperrt den Anbieter bis zum Neustart der Instanz (Speichern der Einstellungen
  startet sie neu), ein erschöpftes Kontingent bis Mitternacht, ein unbekanntes Modell dieses Modell bis zum Neustart.
  Jede dieser Arten löst höchstens einmal am Tag eine ioBroker-Benachrichtigung aus (Kategorie "KI-Bild braucht
  Aufmerksamkeit").
- Ratenlimits sperren so lange, wie der Anbieter verlangt, sonst 15 Minuten; Netz- und Serverfehler und unerwartete
  Antworten 15 Minuten.
- Ein abgelehnter Prompt wird an diesem Tag nicht erneut angefragt. Lehnt der Anbieter eine Anfrage aus anderem Grund
  ab, wird dieser Prompt bis zum Neustart nicht mehr angefragt.
- Ohne Schlüssel fragt der Adapter gar nicht an; das zeigt der Editor.
- Das letzte Bild bleibt in jedem Fall; `ai.lastError` nennt den Grund, `ai.blockedUntil` das früheste Ende einer
  laufenden Sperre (-1: alle Sperren bis zum Neustart). Die Sperre des Anbieters nennt `aiStatus` als
  `providerBlockedUntil`.

Die einzelnen Meldungen stehen in der [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md#ki-bild).

## Dateien

Die Bilder liegen unter `openepaperlink.0/ai/cache/` (über 20 MB löscht der Adapter die ältesten, nie ein gerade
gezeigtes), das gezeigte Bild je Element
als `ai/<layout>-<element>.png`. Ältere Adapter-Versionen zeigen dieses letzte Bild als normales Bild.

## Datenschutz

Was an den Anbieter geht und wie lange er es aufbewahrt, steht im Kapitel
[Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md#ki-bild). Kurz: der fertige Prompt mit den eingesetzten Werten, Modell,
Größe, dein Schlüssel und die Adresse deines ioBroker-Hosts. Setze keine persönlichen Werte in Prompts ein.
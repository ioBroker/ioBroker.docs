---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md
title: KI-Bild
hash: rAEgdnXo2e3UVAHqq/jUDEva+MUg9dCrJh5eaFyD8qw=
---
# KI-Bild

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorheriges: [Bilder](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md) | Nächstes: [Zustände](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)

Das Layout-Element **KI-Bild** bezieht sein Bild von einem KI-Bilddienst: Google Gemini oder OpenAI (**experimentell, nicht getestet**). Ein Zustand, zum Beispiel der Wettertext des Tages, wählt den Prompt anhand von Regeln aus. Das Bild wird auf die Größe des Elements zugeschnitten und wie jedes andere Bild in den Farben der Anzeige gezeichnet (Rot und Gelb, sofern die Anzeige diese besitzt, optional gerastert). Ein Layout mit einem KI-Bild wird immer als Bild ausgegeben.

Ohne Schlüssel wird nichts gesendet, und der Bereich bleibt weiß. Jedes neue Bild kostet Geld in Ihrem Konto beim Anbieter.

## Aufstellen

![Reiter "KI-Bild" in den Instanzeinstellungen](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ai-settings.png)

1. Öffnen Sie in den Instanzeinstellungen den Reiter **KI-Bild**.
2. Wählen Sie den **Anbieter** und geben Sie den API-Schlüssel ein (**Gemini-API-Schlüssel** oder **OpenAI-API-Schlüssel**). Die Bildmodelle von Gemini sind nicht kostenlos nutzbar: Der Schlüssel muss zu einem Projekt in Google AI Studio mit Abrechnung gehören.
3. Prüfen Sie das **Gemini-Modell** (Standard `gemini-3.1-flash-lite-image`), bei OpenAI das **OpenAI-Modell** (Standard `gpt-image-2.6-flare`) und die **OpenAI-Qualität** (Standard niedrig) sowie **Anfragen an den KI-Dienst pro Tag höchstens (alle Anzeigen)** (Standard 6, höchstens 100).
4. Speichern Sie. Der Schlüssel wird verschlüsselt gespeichert und erscheint nirgendwo im Klartext.

Das Tageslimit für Anfragen gilt für alle Anzeigen zusammen und ist vom Batterieschutz getrennt.

> Laut den [Nutzungsbedingungen von Google](https://ai.google.dev/gemini-api/docs/terms) dürfen nur Personen ab 18 Jahren die Gemini API verwenden, und zwar nicht für Dienste, die sich an Minderjährige richten oder von diesen voraussichtlich genutzt werden.

## Das Element anlegen

![KI-Bild-Element im Editor mit Regeln und Prompt](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ai-element.png)

Am einfachsten kopieren Sie die Vorlage **KI-Wetterbild mit Temperatur** aus der Bibliothek. Von Hand: Im Editor legt **KI-Bild** in der Elementleiste das Element über die gesamte Anzeige.

- **Vorlage:** "Wetterbild" (acht fertige Regeln) oder "Eigener Prompt".
- **Quell-Datenpunkt:** Sein Wert ist `{{value}}` und wählt die Regel aus.
- **Regeln:** Es gilt die erste Regel, deren Wort im Wert vorkommt (**Wörter**, getrennt durch `|`, verglichen in Kleinbuchstaben). Eine Regel ohne Wörter trifft immer zu. Die Vorlage "KI-Wetterbild mit Temperatur" hat acht Regeln für Wettertexte auf Englisch und Deutsch.
- **Prompt** mit Platzhaltern: `{{value}}`, `{{state:<id>}}`, `{{param.<key>}}`, `{{colors}}` und `{{colorsRgb}}` (die Farben der Anzeige). Nennt die Regel keine Farben, hängt der Adapter "Verwende nur <colours of the tag>." an; danach hängt er immer einen festen Hinweis für flächige Bereiche ohne Grautöne und Verläufe an.
- **Fertiger Prompt** zeigt den Text, der an den Dienst gesendet würde.
- **Bild jetzt erzeugen** fordert sofort ein Bild an, mit einer Kostenschätzung vor der Anfrage. Sie zählt auf das Tageslimit.

## Wann ein neues Bild entsteht

Die [Auslöser](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog) der Anzeige bestimmen, wann etwas gesendet wird. Beim Senden erstellt der Adapter den fertigen Prompt:

- Entspricht er dem Prompt des Bildes, das diese Anzeige gerade zeigt, bleibt das Bild stehen und es erfolgt keine Anfrage. Jede Anzeige behält ihr eigenes Bild, auch wenn mehrere Anzeigen dasselbe Layout verwenden.
- Wurde nach dem Erhalt des Bildes durch die Anzeige ein Bild für denselben Prompt erzeugt (Schaltfläche "Bild jetzt erzeugen" oder ein Versand an eine andere Anzeige), übernimmt die Anzeige es ohne Anfrage. Anzeigen mit denselben Farben und demselben Prompt zeigen daher meist dasselbe Motiv.
- Ein durch **Sichtbar wenn** ausgeblendetes Bild löst nie eine Anfrage aus.
- Ein neues Bild wird nur für einen Versand angefordert, der erlaubt ist (nicht über dem Tageslimit der Anzeige), mit Schlüssel, unter dem Tageslimit für Anfragen und ohne Sperre nach Fehlern. Die Vorschau im Editor löst nie eine Anfrage aus.
- Ohne Wert des Quell-Zustands (oder ohne Quelle für einen Prompt mit `{{value}}`) gibt es keinen Prompt und keine Anfrage. Andernfalls bleibt das letzte Bild bestehen.

**Gespeicherte Bilder wiederverwenden** (pro Element, Standard aus):

- **Aus:** Jeder geänderte Prompt kostet ein neues Bild, auch bei Wetter, das schon einmal aufgetreten ist.
- **Ein:** Ein bekannter Prompt übernimmt sein gespeichertes Bild ohne Anfrage. Wiederkehrendes Wetter kostet dann nichts, dafür wiederholen sich die Motive.

## Kosten

Der Adapter zeigt eine Schätzung (`ai.costToday`, Editor). Die tatsächlichen Kosten stehen in Ihrem Konto beim Anbieter. Gemini `gemini-3.1-flash-lite-image`: etwa 0,03 USD pro Bild (gemessen 0,034 USD). Bei dem Limit von 6 pro Tag sind das höchstens etwa 0,20 USD pro Tag.

## Beispiel: sparsam wie ein Wetterskript

1. Kopieren Sie "KI-Wetterbild mit Temperatur" aus der Bibliothek.
2. Weisen Sie den Wettertext des Tages (zum Beispiel `daswetter.0.location_1.ForecastDaily.Day_1.symbol_description`) und die Temperatur zu.
3. Lassen Sie "Gespeicherte Bilder wiederverwenden" ausgeschaltet.
4. Stellen Sie den Auslöser der Anzeige auf "In einem Intervall" mit dem Cron-Ausdruck `0 5 * * *`.

Die Anzeige erhält dann höchstens einmal am Tag um 05:00 ein neues Bild, und nur wenn der Wettertext auf eine andere Regel trifft (bei Gewitter und unbekanntem Wetter auch bei einem anderen Text). Zahlen wie die Temperatur gehören in ein Wertfeld, nicht in den Prompt: Jede neue Zahl würde ein neues Bild erzeugen.

## Fehler

- Ein vom Anbieter abgelehnter Schlüssel sperrt den Anbieter bis zum Neustart der Instanz (das Speichern der Einstellungen startet sie neu), ein erschöpftes Kontingent bis Mitternacht, ein unbekanntes Modell sperrt dieses Modell bis zum Neustart. Jede dieser Arten löst höchstens einmal am Tag eine ioBroker-Benachrichtigung aus (Kategorie "KI-Bild benötigt Aufmerksamkeit").
- Ratenbegrenzungen sperren so lange, wie der Anbieter es verlangt, sonst 15 Minuten. Netzwerk- und Serverfehler sowie unerwartete Antworten sperren 15 Minuten.
- Ein abgelehnter Prompt wird am selben Tag nicht erneut angefragt. Verweigert der Anbieter eine Anfrage aus einem anderen Grund, wird dieser Prompt bis zum Neustart nicht erneut angefragt.
- Ohne Schlüssel stellt der Adapter keine Anfragen. Der Editor zeigt dies an.
- Das letzte Bild bleibt in jedem Fall erhalten. `ai.lastError` nennt den Grund, `ai.blockedUntil` das früheste Ende eines laufenden Blocks (-1: alle Blöcke bis zum Neustart). `aiStatus` gibt den Block des Providers als `providerBlockedUntil` an.

Die einzelnen Nachrichten finden Sie unter [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md#ai-picture).

## Dateien

Die Bilder liegen in `openepaperlink.0/ai/cache/` (ab 20 MB löscht der Adapter das älteste, niemals ein Bild, das gerade angezeigt wird). Das jeweils angezeigte Bild pro Element steht als `ai/<layout>-<element>.png`. Ältere Adapter-Versionen zeigen dieses letzte Bild als normales Bild an.

## Datenschutz

Was an den Provider gesendet wird und wie lange dieser es aufbewahrt, beschreibt das Kapitel [Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md#ai-picture). Kurz gesagt: der fertige Prompt mit den eingesetzten Werten, Modell, Größe, Ihr Schlüssel und die Adresse Ihres ioBroker-Hosts. Geben Sie keine persönlichen Werte in Prompts ein.
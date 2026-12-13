---
BADGE-Test and Release: https://github.com/bimmi-iobroker/ioBroker.openepaperlink/actions/workflows/test-and-release.yml/badge.svg
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
---
![Logo](../../admin/openepaperlink.png)

# ioBroker.openepaperlink

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Programmfehler automatisch an die Entwickler zu
melden.** Einzelheiten und das Abschalten der Fehlerberichte beschreibt die
[Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry#plugin-sentry). Sentry-Berichte gibt es ab
js-controller 3.0. Dieser Adapter braucht js-controller ab 6.0.11. Was dieser Adapter sendet und wie du es abschaltest:
[Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md).

## OpenEPaperLink-Adapter für ioBroker

Der Adapter verbindet [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink)-Access-Points (AP) und ihre
elektronischen Preisschilder (E-Paper-Etiketten) mit ioBroker. Was ein Etikett zeigt, gestaltest du in den
Instanzeinstellungen; Texte und Werte bindest du an ioBroker-Datenpunkte, und der Adapter sendet den Inhalt, wenn sich
die Datenpunkte ändern, mit Rücksicht auf die Batterien der Etiketten.

[English description](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md)

![Vorlagen der Bibliothek, gezeichnet vom Adapter](../../docs/images/library.png)

**Stand:** Beta. Der Adapter läuft im Alltag mit zwei Access Points und rund 15 Etiketten.

## Funktionen

- Ein oder mehrere Access Points, gefunden per UDP-Suche oder von Hand eingetragen; Verbindung per WebSocket oder
  Abfrage im Takt.
- Jedes Etikett und jeder Access Point als Objekte, Einstellungen in beide Richtungen.
- Layout-Editor in den Instanzeinstellungen: Texte, Werte, Datum, Formen, Bilder, Symbole, Kurven aus dem Verlauf,
  Sichtbarkeitsregeln, Vorschau mit Live-Werten.
- Zwei Wege zum Etikett: Firmware-JSON, das der Access Point zeichnet, oder ein Bild, das der Adapter selbst rendert.
- Auslöser je Etikett: bei Änderung, im Takt oder per Cron, oder nur per Befehl.
- Batterieschutz: Sammelpause, Mindestabstand, kein doppeltes Bild, Ruhezeit, Tagesgrenze.
- Bibliothek mit 15 fertigen Layouts, Vorlagen mit Parametern, Export und Import, Import von VIS-1-Ansichten.
- Pixelschriften für kleine Texte, Textsatz passend zur Firmware des Access Points.
- KI-Bild von Google Gemini oder OpenAI (experimentell, nicht getestet), mit Tagesgrenze und Kostenschätzung.
- Überwachung der Access Points mit Benachrichtigungen, wahlweise Hinweis auf neue Firmware.
- Skript-Schnittstelle per `sendTo`.

## Handbuch

1. [Voraussetzungen](/#/docs/adapterref/iobroker.openepaperlink/01-requirements.md)
2. [Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)
3. [Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)
4. [Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)
5. [Layout-Editor und Bibliothek](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)
6. [Bilder](/#/docs/adapterref/iobroker.openepaperlink/06-images.md)
7. [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md)
8. [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)
9. [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)
10. [Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)
11. [Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)
12. [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md)

## Schnellstart

1. Im Admin das Repository "Beta (latest)" einschalten und den Adapter installieren
   ([Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)).
2. In den Instanzeinstellungen im Reiter **Access Points** auf **Access Points suchen** drücken oder die Adresse jedes
   AP mit einem kurzen Schlüssel wie `ap1` eintragen, dann speichern
   ([Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)).
3. Im Reiter **Layouts** mit **Aus Bibliothek** eine Vorlage kopieren und die eigenen Datenpunkte wählen
   ([Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).
4. Im Reiter **Etiketten** das Etikett öffnen, als **Inhaltsart** "Layout aus ioBroker" wählen, Layout und Auslöser
   einstellen und **Zuweisung speichern** ([Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)).
5. **Probe senden** und zusehen, wie das Etikett den Inhalt holt.

## Hilfe

- Fragen und Rückmeldungen im Forum:
  [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- Fehler und Wünsche: [Issues auf GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)
- Erst die [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md) lesen; dort steht auch, was in eine Meldung gehört.

## Schriften und Symbole von Dritten

Der Adapter bringt Schriften mit, die auf Wunsch auf die Access Points geladen werden:

- Barlow und Signika: SIL Open Font License 1.1 (`fonts/barlow/OFL.txt`, `fonts/signika/OFL.txt`)
- Barlow Pixel (Bitmap-Schriften aus Barlow und die VLW-Dateien, die der Adapter daraus erzeugt): SIL Open Font License 1.1 (`fonts/barlow-pixel/`)
- Material Design Icons (Auszug): Apache License 2.0 (`fonts/mdi/LICENSE`, `fonts/mdi/NOTICE`)
- Weather Icons: SIL Open Font License 1.1, Namen MIT (`fonts/weathericons/`)

## Code von Dritten

Der Textsatz für Access Points mit Firmware ab 2.95 (`packages/render/src/tinyttf.ts`) ist aus TinyTTF übertragen,
MIT-Lizenz; der Vermerk steht in `THIRD-PARTY-NOTICES.md` und in den gebauten Dateien. Die Oberfläche bündelt React, MUI,
Emotion, clsx, opentype.js und die Module-Federation-Laufzeit (alle MIT-Lizenz), mit ihren Copyright-Vermerken in
`THIRD-PARTY-NOTICES.md`. Aus der OpenEPaperLink-Firmware ist kein Code übernommen.

Änderungen und Lizenz stehen in der [englischen README](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.0 (2026-12-12)
- (bimmi) new: states `aps.<key>.info.unreachable` and `tags.<MAC>.status.unreachable` with role `indicator.maintenance.unreach`, always the opposite of `info.online` and `status.available` (both unchanged); existing tags and access points get them at the start of the instance
- (bimmi) change: the link "Guide: AI picture" in the instance settings opens the chapter of the user guide; the short section in the README is gone
- (bimmi) fix: the sort field of the tag list shows its own label "Sort order" (in German "Sortierung"); before, the admin replaced it with its own text for "Sort by"

### 0.5.1 (2026-12-11)
- (bimmi) fix: image elements without a file path are skipped without a warning

### 0.5.0 (2026-12-11)
- (bimmi) change: removing the objects of a tag ("Delete" in the tag dialog, "Remove" under "Ghosts") keeps data points with settings of other adapters (`common.custom`, for example recording with InfluxDB or History); the dialogs name them and delete them only when ticked
- (bimmi) fix: PNG pictures with a second header or more image data than announced are refused; JPEG pictures are limited to 2048 pixels per side as well
- (bimmi) new: button "Upload picture" for image elements in the editor; PNG or JPEG up to 2 MB are stored below `openepaperlink.0.images/uploads/` and entered as adapter and path (`sendTo` command `uploadImage`)
- (bimmi) new: image elements: "Fit" (stretch, whole picture with proportions kept, fill the box and crop) and "Nearest colour of the tag, no dot pattern"

### 0.4.2 (2026-12-09)
- (bimmi) fix: tag MACs from the access point are checked (16 hex digits) before they are used as object IDs; tags with any other MAC are ignored with one warning per value

### 0.4.1 (2026-12-07)
- (bimmi) fix: plainer texts in the settings, the tag dialog, the tag card, the editor and the access point dialog; numbers in the format of the admin language
- (bimmi) fix: the tag card and "Send probe" say why nothing was sent and use the daily limit of the tag; the AP card names the entries of the AP database
- (bimmi) fix: "Generate picture now" is locked while the AI service is blocked and says why
- (bimmi) fix: no warning at start for tags without drawing AP; `status.noCheckin` is no longer orange after the start; wake-up reasons with names
- (bimmi) fix: one word per term in all eleven languages; release notes of 0.3.1 to 0.4.0 in plain words

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 bimmi <bimmi0815@googlemail.com>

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
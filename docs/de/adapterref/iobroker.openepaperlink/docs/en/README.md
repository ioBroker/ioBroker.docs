---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/README.md
title: OpenEPaperLink-Adapter: Benutzerhandbuch
hash: GjfKHlR2vgiOZdi+I35lQxThjlnBB9PuAs/P3xMenmY=
---
# OpenEPaperLink-Adapter: Benutzerhandbuch

Der Adapter verbindet [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink)-Zugangspunkte (AP) und deren elektronische Preisschilder (E-Paper-Tags) mit ioBroker. Den Inhalt, den ein Tag anzeigt, gestalten Sie in den Instanzeinstellungen. Texte und Werte binden Sie an ioBroker-Datenpunkte, und der Adapter sendet den Inhalt, wenn sich diese Datenpunkte ändern, wobei er die Batterien der Tags schont. Status: Beta. Der Adapter läuft im Alltagsbetrieb mit zwei Zugangspunkten und etwa 15 Tags.

[Deutsche Beschreibung](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/de/README.md)

![Vorlagen der Bibliothek, gezeichnet vom Adapter](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/library.png)

## Merkmale

- Ein oder mehrere Zugangspunkte, gefunden per UDP-Suche oder von Hand eingegeben; Verbindung per WebSocket oder Abfrage in einem Intervall.
- Jeder Tag und jeder Zugangspunkt als Objekte, mit Einstellungen in beide Richtungen.
- Layout-Editor in den Instanzeinstellungen: Texte, Werte, Datumsangaben, Formen, Bilder, Symbole, Diagramme aus dem Verlauf, Sichtbarkeitsregeln, Vorschau mit Live-Werten.
- Zwei Übertragungswege zum Tag: ein Firmware-JSON, das der Zugangspunkt zeichnet, oder ein Bild, das der Adapter selbst rendert.
- Auslöser pro Tag: bei Änderung, in einem Intervall oder per Cron, oder nur auf Befehl.
- Batterieschutz: Sammelpause, Mindestintervall, kein doppeltes Bild, Ruhezeit, Tageslimit.
- Schaltflächen der Tags: Bestätigen, Zustand umschalten, Nachricht senden; LED auf Befehl oder per Regel.
- Bibliothek mit 31 fertigen Layouts in allen 44 Größen der OpenEPaperLink-Tags, Beispiele mit Skripten, Vorlagen mit Parametern, Export und Import, Import von VIS-1-Ansichten.
- Pixelschriften für kleine Texte, Textlayout passend zur Firmware des Zugangspunkts.
- QR-Codes für ein Gäste-WLAN, Links und Texte; das WLAN-Passwort erscheint nicht in Vorschaubildern, Protokoll und Export.
- KI-Bild von Google Gemini oder OpenAI (experimentell, nicht getestet), mit Tageslimit und Kostenschätzung.
- Überwachung der Zugangspunkte mit Benachrichtigungen, optional ein Hinweis auf neue Firmware.
- Skript-Schnittstelle mit `sendTo`, Blockly-Blöcke, Benachrichtigungen auf einem Tag und dem Bild, das ein Tag anzeigt.

## Inhalt

1. [Anforderungen](/#/docs/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md)
2. [Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)
3. [Instanz und Zugangspunkte](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)
4. [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)
5. [Layout-Editor und Bibliothek](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)
6. [Bilder](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)
7. [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)
8. [Staaten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)
9. [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)
10. [Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)
11. [Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md)
12. [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md)
13. [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md)
14. [Schaltflächen und LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md)
15. [Seiten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md)
16. [Benachrichtigung, Blockly und Tag-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)
17. [QR-Code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)

## Schnellstart

1. Aktivieren Sie im Admin das Repository "Beta (latest)" und installieren Sie den Adapter ([Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)).
2. Öffnen Sie in den Instanzeinstellungen den Reiter **Zugangspunkte** und drücken Sie **Zugangspunkte suchen**, oder geben Sie die Adresse jedes Zugangspunkts mit einem kurzen Schlüssel wie `ap1` ein und speichern Sie danach ([Instanz und Zugangspunkte](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)).
3. Kopieren Sie im Reiter **Layouts** eine Vorlage mit **Aus Bibliothek** und wählen Sie Ihre eigenen Datenpunkte ([Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).
4. Öffnen Sie im Reiter **Tags** den Tag, wählen Sie "Layout aus ioBroker" als **Inhaltstyp**, legen Sie das Layout und den Auslöser fest und drücken Sie **Zuordnung speichern** ([Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)).
5. Drücken Sie **Test senden** und beobachten Sie, wie der Tag den Inhalt abruft.

## Helfen

- Fragen und Rückmeldungen im Forum: [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- Fehler und Wünsche: [Issues auf GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)
- Lesen Sie zuerst [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md). Dort steht auch, was in eine Fehlermeldung gehört.

Änderungen: [Changelog](/#/adapters/openepaperlink#changelog).
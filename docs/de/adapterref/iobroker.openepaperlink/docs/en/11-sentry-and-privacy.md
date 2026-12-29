---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md
title: Sentry und Datenschutz
hash: dghhebjzejB9cZj72hdKmO4XFZx21WdHcHJIxl5yZ5U=
---
# Sentry und Datenschutz

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md) | Weiter:
[Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md)

Normalerweise kommuniziert der Adapter nur mit Ihren Access Points im lokalen Netzwerk. Daten gelangen nur an drei Stellen nach außen: Fehlerberichte (Sentry), die Firmware-Prüfung (GitHub, standardmäßig deaktiviert) und das KI-Bild (standardmäßig ohne Schlüssel, daher deaktiviert).

## Fehlerberichte (Sentry)

Ab Version 0.1.9 meldet der Adapter Abstürze und unerwartete Programmfehler über das Sentry-Plugin von ioBroker an die Entwickler. Erwartete Zustände werden niemals gemeldet: ein Access Point, der fehlt oder neu startet, Funkstille, Netzwerkfehler und Zeitüberschreitungen, Schreibsperren sowie Fehler in Ihren Layouts oder Eingaben. Diese bleiben im Log, in `health.*` und in den Benachrichtigungen.

- **Gesendet:** Fehlertyp, die Fehlermeldung mit Platzhaltern anstelle von Werten, die Fehlerzeilen im Code des Adapters, Versionen von Adapter, js-controller und Node.js, Betriebssystem, Art der Installation (npm, GitHub, URL oder Datei, ohne Pfad), die anonyme Installations-ID von ioBroker und, zusammen mit einem Fehlerbericht, ob der aktuelle Lauf abgestürzt ist (Sentry-Sitzung).
- **Nicht gesendet:** IP- und MAC-Adressen, Hostnamen, Datenpunkt-IDs, Dateipfade, Namen und Inhalte der Tags, Bilder, das Log. Der Adapter entfernt sie vor dem Senden, und das Sentry-Projekt verwirft zusätzlich IP-Adressen.
- **Begrenzung:** Jede Instanz sendet denselben Fehler höchstens einmal am Tag, insgesamt höchstens 3 Berichte pro Stunde und 10 pro Tag.

### Ausschalten

- **Für diese Instanz:** `iobroker plugin disable sentry --instance openepaperlink.0` oder das Sentry-Symbol der Instanz im Admin.
- **Für das gesamte System:** Stellen Sie in den Systemeinstellungen die Diagnosedaten (Statistik) auf "keine" ein. Dann meldet kein Adapter etwas.
- Starten Sie die Instanz nach einer Änderung neu. War das Plugin beim Start ausgeschaltet, schalten Sie es mit `iobroker plugin enable sentry --instance openepaperlink.0` wieder ein.

Mehr zum Plugin: [Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry#plugin-sentry).

## Firmware-Prüfung (GitHub)

Nur mit dem Schalter **Hinweis auf neue Firmware (GitHub)** im Reiter **Monitoring** (standardmäßig aus): drei Anfragen am Tag an GitHub ohne Zugangsdaten. GitHub sieht die Adresse Ihres Hosts. Nichts über Ihre Geräte wird gesendet. Siehe [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#hint-on-new-firmware).

## KI-Bild

Nur mit einem API-Schlüssel im Reiter **KI-Bild**. Der Anbieter erhält den fertigen Prompt (den Regeltext mit den eingesetzten Werten der Datenpunkte), Modell, Größe, Ihren API-Schlüssel und, wie bei jeder Webanfrage, die Adresse Ihres ioBroker-Hosts. Keine Bilder, keine Adressen von Tags oder Access Points. Geben Sie keine persönlichen Werte in Prompts ein.

- **OpenAI:** API-Daten werden nicht zum Training verwendet. Sie werden bis zu 30 Tage zur Missbrauchsüberwachung gespeichert. Die Modelle der Reihe 2.6 laufen nur in den USA.
- **Google Gemini:** Daten aus der kostenpflichtigen Nutzung werden nicht zur Verbesserung von Produkten verwendet. Prompts und Bilder werden 55 Tage zur Missbrauchsüberwachung gespeichert, und markierte Inhalte können von autorisiertem Personal eingesehen werden. Google protokolliert Nutzungsdaten einschließlich IP-Adressen. Im EWR, in der Schweiz und im Vereinigten Königreich gelten für jede Nutzung die Regeln für kostenpflichtige Dienste. Laut den Nutzungsbedingungen von Google ist die Gemini-API für berufliche oder geschäftliche Zwecke gedacht, nicht für Verbraucher (ein Hinweis, keine Rechtsberatung). Gemini-Bilder tragen ein unsichtbares SynthID-Wasserzeichen.

Der Schlüssel wird verschlüsselt in der Instanz gespeichert und erscheint weder im Log noch in `ai.lastError` noch in der Antwort von `aiStatus`.

## Lokal gespeichert

- Layouts als JSON-Dateien in `openepaperlink.0.layouts`, hochgeladene Bilder in `openepaperlink.0.images`, Vorschaubilder in `openepaperlink.0.previews`, KI-Bilder in `openepaperlink.0/ai/`.
- Wi-Fi-Codes sind in den Vorschaubildern abgedeckt. Der [QR-Code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#where-the-password-is) zeigt an, wo das Passwort sonst noch hinterlegt ist.
- Ein exportiertes Layout enthält keine Datenpunkt-IDs, keine Bildpfade und kein Wi-Fi-Passwort (siehe [Export und Import](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)).
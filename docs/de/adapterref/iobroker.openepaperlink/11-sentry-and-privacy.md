---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Sentry und Datenschutz

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md) | Weiter:
[Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md)

Der Adapter spricht im Normalfall nur mit deinen Access Points im lokalen Netz. Nach außen gehen Daten nur an drei
Stellen: Fehlerberichte (Sentry), die Firmware-Prüfung (GitHub, Vorgabe aus) und das KI-Bild (Vorgabe ohne Schlüssel,
also aus).

## Fehlerberichte (Sentry)

Ab Version 0.1.9 meldet der Adapter Abstürze und unerwartete Programmfehler über das Sentry-Plugin von ioBroker an die
Entwickler. Erwartete Zustände meldet er nie: einen Access Point, der fehlt oder neu startet, Funkstille, Netzfehler und
Zeitüberschreitungen, Schreibsperren und Fehler in deinen Layouts oder Eingaben. Sie bleiben im Log, in `health.*` und
in den Meldungen.

- **Gesendet:** Fehlertyp, die Fehlermeldung mit Platzhaltern statt Werten, die Fehlerzeilen im Code des Adapters,
  Version von Adapter, js-controller und Node.js, Betriebssystem, Art der Installation (npm, GitHub, URL oder Datei,
  ohne Pfad), die anonyme Installations-ID von ioBroker und, zusammen mit einem Fehlerbericht, ob der aktuelle Lauf
  abgestürzt ist (Sentry-Sitzung).
- **Nicht gesendet:** IP- und MAC-Adressen, Hostnamen, Datenpunkt-IDs, Dateipfade, Namen und Inhalte der Etiketten,
  Bilder, das Log. Der Adapter entfernt sie vor dem Senden; das Sentry-Projekt verwirft IP-Adressen zusätzlich.
- **Grenze:** Jede Instanz sendet denselben Fehler höchstens einmal am Tag, insgesamt höchstens 3 Berichte je Stunde und
  10 je Tag.

### Abschalten

- **Für diese Instanz:** `iobroker plugin disable sentry --instance openepaperlink.0` oder das Sentry-Symbol der Instanz
  im Admin.
- **Für das ganze System:** in den Systemeinstellungen die Diagnosedaten (Statistik) auf "keine" stellen; dann meldet
  kein Adapter mehr etwas.
- Nach einer Änderung die Instanz neu starten. War das Plugin bei einem Start aus, schaltest du es mit
  `iobroker plugin enable sentry --instance openepaperlink.0` wieder ein.

Mehr zum Plugin: [Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry#plugin-sentry).

## Firmware-Prüfung (GitHub)

Nur mit dem Schalter **Hinweis auf neue Firmware (GitHub)** im Reiter **Überwachung** (Vorgabe aus): einmal am Tag drei
Anfragen an GitHub ohne Zugangsdaten. GitHub sieht dabei die Adresse deines Hosts. Gesendet wird nichts über deine
Geräte. Siehe [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#hinweis-auf-neue-firmware).

## KI-Bild

Nur mit einem API-Schlüssel im Reiter **KI-Bild**. An den Anbieter gehen der fertige Prompt (der Regeltext mit den
eingesetzten Werten der Datenpunkte), Modell, Größe, dein API-Schlüssel und, wie bei jeder Web-Anfrage, die Adresse
deines ioBroker-Hosts. Keine Bilder, keine Adressen von Etiketten oder Access Points. Setze keine persönlichen Werte in
Prompts ein.

- **OpenAI:** API-Daten werden nicht zum Training verwendet; sie werden bis zu 30 Tage zur Missbrauchskontrolle
  aufbewahrt; die Modelle 2.6 laufen nur in den USA.
- **Google Gemini:** Daten bezahlter Nutzung werden nicht zur Produktverbesserung verwendet; Prompts und Bilder werden
  55 Tage zur Missbrauchskontrolle aufbewahrt, markierte Inhalte können von berechtigtem Personal gelesen werden; Google
  protokolliert Nutzungsdaten samt IP-Adressen. Im EWR, in der Schweiz und im Vereinigten Königreich gelten für jede
  Nutzung die Regeln bezahlter Dienste. Laut Bedingungen von Google ist die Gemini-API für berufliche oder geschäftliche
  Zwecke gedacht, nicht für Verbraucher (Hinweis, keine Rechtsberatung). Gemini-Bilder tragen ein unsichtbares
  SynthID-Wasserzeichen.

Der Schlüssel steht verschlüsselt in der Instanz und erscheint nicht im Log, nicht in `ai.lastError` und nicht in der
Antwort von `aiStatus`.

## Lokal gespeichert

- Layouts als JSON-Dateien in `openepaperlink.0.layouts`, hochgeladene Bilder in `openepaperlink.0.images`,
  Vorschaubilder in `openepaperlink.0.previews`, KI-Bilder in `openepaperlink.0/ai/`.
- WLAN-Codes sind in den Vorschaubildern verdeckt. Wo das Passwort sonst steht, beschreibt
  [QR-Code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wo-das-passwort-steht).
- Ein exportiertes Layout enthält keine Datenpunkt-IDs, keine Bildpfade und kein WLAN-Passwort (siehe
  [Export und Import](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)).
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Voraussetzungen

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Weiter: [Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)

## ioBroker

| Teil | Mindestens |
|---|---|
| js-controller | 6.0.11 |
| Admin | 7.6.20 |
| Node.js | 22 |

Die Einstellungen des Adapters laufen in den Instanzeinstellungen des Admins. Einen eigenen Reiter im Menü gibt es nicht.

## Access Point

- Ein oder mehrere [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink)-Access-Points (AP) mit Firmware
  ab 2.85. Getestet ist der Adapter mit 2.85 und 3.01.
- Der AP muss vom ioBroker-Host über das Netz erreichbar sein (HTTP und WebSocket, im Normalfall Port 80). Für die
  Suche nach Access Points schickt der Adapter eine UDP-Anfrage (Port 16033, Broadcast und Multicast) ins lokale Netz. Steht der AP in einem
  anderen Netz oder läuft ioBroker in einem Container ohne Host-Netz, trägst du seine Adresse von Hand ein.
- Pixelschriften im JSON-Weg brauchen Firmware ab 3.01, der Textsatz mit TinyTTF Firmware ab 2.95. Mit älterer
  Firmware gehen solche Layouts als Bild (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).

## Etiketten

Alle Etiketten, die ein AP kennt, erscheinen im Adapter. Angelernt werden sie wie gewohnt am AP; der Adapter koppelt
keine Etiketten.

## Was der Adapter nicht tut

- Er spielt keine Firmware ein, weder auf APs noch auf Etiketten. Auf Wunsch meldet er nur, dass es eine neuere gibt
  (siehe [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)).
- Er ersetzt nicht die Weboberfläche des AP. Einstellungen, die der Adapter nicht kennt, änderst du dort.

## Optional

- **KI-Bild:** ein API-Schlüssel von Google Gemini (Projekt mit Abrechnung) oder OpenAI (experimentell, nicht
  getestet). Siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md).
- **Kurven aus dem Verlauf:** eine Instanz von `history`, `sql` oder `influxdb`, die den Datenpunkt aufzeichnet.
---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md
title: Anforderungen
hash: 7kqTo1tQGlSRFTlJ4WEa6hUIVLxp2f6DJBbiTrSZPE4=
---
# Anforderungen

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Weiter: [Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)

## ioBroker

| Teil          | Minimum |
| ------------- | ------- |
| js-Controller | 6.0.11  |
| Administrator | 7.6.20  |
| Node.js       | 22      |

Sie richten den Adapter in den Instanzeinstellungen des Admins ein. Im Menü gibt es keinen eigenen Tab.

## Access Point

- Ein oder mehrere [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) Access Points (AP) mit Firmware 2.85 oder neuer. Der Adapter wurde mit 2.85 und 3.01 getestet.
- Der ioBroker-Host muss den AP über das Netzwerk erreichen können (HTTP und WebSocket, normalerweise Port 80). Um nach Access Points zu suchen, sendet der Adapter eine UDP-Anfrage (Port 16033, Broadcast und Multicast) in das lokale Netzwerk. Befindet sich der AP in einem anderen Netzwerk oder läuft ioBroker in einem Container ohne Host-Netzwerk, geben Sie dessen Adresse manuell ein.
- Pixelschriften in der JSON-Übertragung benötigen Firmware 3.01 oder neuer, das TinyTTF-Textlayout benötigt Firmware 2.95 oder neuer. Bei älterer Firmware werden solche Layouts als Bild übertragen (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).

## Tags

Alle Tags, die ein AP kennt, erscheinen im Adapter. Sie koppeln sie wie gewohnt am AP. Der Adapter koppelt keine Tags.

## Was der Adapter nicht tut

- Er installiert keine Firmware, weder auf APs noch auf Tags. Auf Wunsch teilt er nur mit, dass eine neuere Version verfügbar ist (siehe [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)).
- Er ersetzt nicht die Weboberfläche des AP. Einstellungen, die der Adapter nicht kennt, ändern Sie dort.

## Optional

- **KI-Bild:** ein API-Schlüssel von Google Gemini (Projekt mit Abrechnung) oder OpenAI (experimentell, nicht getestet). Siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md).
- **Diagramme aus der Historie:** eine Instanz von `history`, `sql` oder `influxdb`, die den Datenpunkt aufzeichnet.
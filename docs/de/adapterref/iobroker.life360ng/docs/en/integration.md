---
chapters: {"pages":{"en/adapterref/iobroker.life360ng/README.md":{"title":{"en":"ioBroker adapter for Life360 (next generation)"},"content":"en/adapterref/iobroker.life360ng/README.md"},"en/adapterref/iobroker.life360ng/docs/en/README.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.life360ng/docs/en/README.md"},"en/adapterref/iobroker.life360ng/docs/en/general.md":{"title":{"en":"Tab: General"},"content":"en/adapterref/iobroker.life360ng/docs/en/general.md"},"en/adapterref/iobroker.life360ng/docs/en/myplaces.md":{"title":{"en":"Tab: My Places"},"content":"en/adapterref/iobroker.life360ng/docs/en/myplaces.md"},"en/adapterref/iobroker.life360ng/docs/en/integration.md":{"title":{"en":"Tab: Integration"},"content":"en/adapterref/iobroker.life360ng/docs/en/integration.md"},"en/adapterref/iobroker.life360ng/docs/en/tracker.md":{"title":{"en":"Tab: Logbook"},"content":"en/adapterref/iobroker.life360ng/docs/en/tracker.md"},"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md":{"title":{"en":"Tab: Map Display"},"content":"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md"},"en/adapterref/iobroker.life360ng/docs/en/notifications.md":{"title":{"en":"Tab: Notifications"},"content":"en/adapterref/iobroker.life360ng/docs/en/notifications.md"},"en/adapterref/iobroker.life360ng/docs/en/advanced.md":{"title":{"en":"Tab: Advanced"},"content":"en/adapterref/iobroker.life360ng/docs/en/advanced.md"},"en/adapterref/iobroker.life360ng/docs/en/help.md":{"title":{"en":"Tab: Help"},"content":"en/adapterref/iobroker.life360ng/docs/en/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.life360ng/docs/en/integration.md
title: Registerkarte: Integration
hash: Y5xrfvdE3Ic6yKGFICX11O4vGb+eeRY1nfOcFjjj5Ug=
---
![Logo](../../../../../en/adapterref/iobroker.life360ng/admin/Life360ng.svg)

### Die nächste Generation

[zurück zur Startseite](/#/docs/adapterref/iobroker.life360ng/docs/en/README.md)

# Registerkarte: Integration

Auf der Registerkarte **„Integration“** steuern Sie, welche Life360-Daten vom Adapter verarbeitet und als ioBroker-Objekte erstellt werden.

**Merkmale:**

- **Kreise, Orte, Personen:** Sie können individuell auswählen, ob Life360-Kreise, -Orte und -Personen importiert und synchronisiert werden sollen.
- **Standortverfolgung:** Aktivieren Sie diese Option, um festzulegen, ob die aktuellen Standorte von Personen kontinuierlich aktualisiert werden sollen.
- **Unbekannter Ort:** Definieren Sie einen Namen für Orte, die von Life360 nicht erkannt werden (z. B. „Unbekannt“).

**Kreise & App-Orte aktualisieren:**
Unter **Kreise & App-Orte aktualisieren** legen Sie fest, wann Kreis- und Ortsdefinitionen aus der Life360-Cloud neu geladen werden:

- **Nur beim Neustart der Instanz** (Standard)
- **Alle X Stunden** (Stunden konfigurierbar)
- **Einmal täglich**

Die Standorte der Personen werden weiterhin in jedem Abfrageintervall aktualisiert, unabhängig von dieser Einstellung. Nach Änderungen in der Life360-App starten Sie die Instanz (Startmodus) neu oder warten auf die nächste automatische Aktualisierung.

**Hinweis:** Diese Einstellungen helfen Ihnen, die Anzahl Ihrer Adapterobjekte und den Datenverkehr auf ein Minimum zu reduzieren und eine klare Übersicht zu bewahren.
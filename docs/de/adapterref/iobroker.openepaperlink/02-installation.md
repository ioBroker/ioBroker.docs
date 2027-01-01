---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Installation

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Voraussetzungen](/#/docs/adapterref/iobroker.openepaperlink/01-requirements.md) | Weiter:
[Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)

Der Adapter steht im Beta-Repository von ioBroker ("Beta (latest)"). Im Stable-Repository erscheint er, sobald eine
Version dorthin übernommen ist.

## Beta-Repository einschalten

1. Im Admin links im Menü auf **System** klicken.
2. Im Reiter **Allgemeine Einstellungen** bei **Aktives Repository** den Eintrag **Beta (latest)** wählen.
3. Speichern und das Fenster schließen.

Das Beta-Repository zeigt für alle Adapter die neueste veröffentlichte Version. Wer sonst nur stabile Versionen
installieren will, stellt nach der Installation wieder auf **Stable (default)** zurück. Ein Update dieses Adapters
erscheint dann erst wieder, wenn du das Beta-Repository einschaltest oder der Adapter in Stable steht.

## Adapter installieren

1. Links im Menü **Adapter** öffnen.
2. Im Suchfeld `openepaperlink` eingeben.
   Findet die Suche nichts, ist das Beta-Repository nicht aktiv oder die Liste des Repositorys noch nicht neu erstellt
   (ioBroker erneuert sie regelmäßig; danach im Admin die Adapterliste neu laden).
3. Auf der Karte **OpenEPaperLink** das Pluszeichen (**Instanz hinzufügen**) drücken.
4. Nach der Installation legt der Admin eine Instanz `openepaperlink.0` an und öffnet ihre Einstellungen. Wenn nicht:
   siehe [Instanz anlegen](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#instanz-anlegen).

## Access Points automatisch finden

Der Adapter **Discovery** erkennt OpenEPaperLink-APs ab Version 5.8.0. Er fragt dazu jedes Gerät im Netzwerk nur lesend
nach `/sysinfo` auf Port 80.

1. Im Admin in der oberen Leiste das Auge (**Geräte und Dienste finden**) drücken. Es erscheint nur, wenn eine Instanz von
   Discovery läuft.
2. **Entdecken** drücken und die Suche abwarten.
3. Jeder gefundene AP steht in der Liste als `OpenEPaperLink AP <Version> <Name> (<Adresse>)`. Auswählen und den
   Schritten des Dialogs folgen. Die Instanz bekommt die Adressen der ausgewählten APs eingetragen.

Ein AP, der schon in einer Instanz eingetragen ist, wird nicht noch einmal vorgeschlagen. Einen neuen AP bietet Discovery
auch einer vorhandenen Instanz an.

Discovery schlägt nur Adapter aus dem aktiven Repository vor. Im Beta-Repository stehen Discovery 5.8.0 und dieser
Adapter: nach dem Update von Discovery findet die Suche die APs. Im Stable-Repository fehlt dieser Adapter, und Discovery
steht dort in einer älteren Version (Stand Dezember 2026): dort findet die Suche keine APs, sie bleiben von Hand
einzutragen (siehe [Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)).

## Update

Eine neue Version erscheint unter **Adapter** mit einem Update-Hinweis auf der Karte. Das Update übernimmt Layouts,
Zuweisungen und Einstellungen. Die Änderungen jeder Version stehen im
[Changelog](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

## Deinstallieren

Unter **Adapter** auf der Karte **OpenEPaperLink** den Papierkorb wählen. Dabei gehen alle Objekte des Adapters
verloren, auch die Layouts in der Dateiablage `openepaperlink.0.layouts`. Wichtige Layouts vorher im Editor
exportieren (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). Die Etiketten behalten ihren letzten
Inhalt; der AP sendet ihnen nichts Neues, bis du am AP eine andere Inhaltsart wählst.

## Sicherung

Die Sicherung von ioBroker (`iobroker backup`, ebenso die ioBroker-Sicherung von `backitup`) enthält alles, was der
Adapter braucht:

- Einstellungen der Instanz, Etiketten, Zuweisungen und Auslöser (Objekte und Datenpunkte)
- Layouts und eigene Vorlagen (Dateiablage `openepaperlink.0.layouts`), Bilder (`openepaperlink.0.images`) und
  KI-Bilder (`openepaperlink.0`)

Nicht in der Sicherung:

- **Vorschauen** (`openepaperlink.0.previews`). Nach dem Wiederherstellen fehlen sie bis zur nächsten Sendung. Die erste
  automatische Sendung je Etikett geht einmal raus, auch wenn sich der Inhalt nicht geändert hat.
- **Was auf den APs liegt**, zum Beispiel hochgeladene Schriften. Nach einem Tausch des AP die Schriften im Reiter
  **AP-Einstellungen** unter **Schriften und Platz** erneut hochladen.
- **Aufzeichnung der Überwachung** im Datenordner der Instanz (`iobroker-data/openepaperlink.0/monitor/`). Nach dem
  Wiederherstellen beginnt die [Batterie-Prognose](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#batterie-prognose) von vorn.

Nach dem Wiederherstellen nichts von Hand senden: Zuweisungen und Auslöser stehen wieder in den Datenpunkten.

Eine Sicherung enthält auch Zugangsdaten anderer Instanzen und den Schlüssel für das KI-Bild. Bewahre sie so sicher auf
wie ein Passwort.
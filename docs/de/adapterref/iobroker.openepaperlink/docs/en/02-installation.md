---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/02-installation.md
title: Installation
hash: BoSG5TKltL+eULk3Y5qFii0/vpGn+q8cndfXs+ahB9I=
---
# Installation

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [Voraussetzungen](/#/docs/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md) | Weiter:
[Instanz und Zugriffspunkte](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)

Der Adapter befindet sich im Beta-Repository von ioBroker ("Beta (latest)"). Er erscheint im stabilen Repository, sobald
eine Version dort übernommen wurde.

## Beta-Repository aktivieren

1. Klicken Sie im Admin im linken Menü auf **System**.
2. Wählen Sie im Reiter **Allgemeine Einstellungen** bei **Aktives Repository** die Option **Beta (latest)**.
3. Speichern Sie und schließen Sie das Fenster.

Das Beta-Repository zeigt die neueste veröffentlichte Version jedes Adapters an. Wenn Sie nur stabile Versionen
installieren möchten, wechseln Sie nach der Installation wieder auf **Stable (default)**. Ein Update für diesen Adapter wird dann
erst wieder angezeigt, wenn Sie das Beta-Repository aktivieren oder der Adapter im stabilen Repository erscheint.

## Installieren Sie den Adapter

1. Öffnen Sie im linken Menü **Adapter**.
2. Geben Sie `openepaperlink` in das Suchfeld ein.
3. Klicken Sie auf der Karte **OpenEPaperLink** auf das Pluszeichen (**Instanz hinzufügen**).
4. Nach der Installation erstellt der Admin eine Instanz `openepaperlink.0` und öffnet deren Einstellungen. Geschieht das nicht, lesen Sie
   [Eine Instanz erstellen](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#create-an-instance).

## Access Points automatisch finden

Der Adapter **Discovery** erkennt OpenEPaperLink-APs ab Version 5.8.0. Er fragt dafür jedes Gerät im Netzwerk
`/sysinfo` auf Port 80 ab, nur lesend.

1. Klicken Sie im Admin auf das Auge in der oberen Leiste (**Geräte und Dienste finden**). Es ist nur vorhanden, solange eine Instanz von
   Discovery läuft.
2. Klicken Sie auf **Suchen** und warten Sie, bis die Suche abgeschlossen ist.
3. Jeder gefundene AP wird als `OpenEPaperLink AP <version> <name> (<address>)` aufgelistet. Wählen Sie ihn aus und folgen Sie den Schritten des
   Dialogs. Die Instanz übernimmt dann die Adressen der ausgewählten APs.

Ein AP, der bereits in einer Instanz vorhanden ist, wird nicht erneut vorgeschlagen. Discovery bietet einen neuen AP auch einer bestehenden Instanz an.

Discovery schlägt nur Adapter aus dem aktiven Repository vor. Das Beta-Repository enthält Discovery 5.8.0 und diesen Adapter:
Nach dem Update von Discovery findet die Suche die APs. Das stabile Repository enthält diesen Adapter nicht, dort ist Discovery in einer älteren Version (Stand Dezember 2026): Die Suche findet dort keine APs, fügen Sie sie manuell hinzu (siehe
[Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)).

## Aktualisieren

Eine neue Version erscheint unter **Adapter** mit einem Update-Hinweis auf der Karte. Das Update behält Layouts, Zuordnungen und
Einstellungen bei. Die Änderungen jeder Version finden Sie im [Changelog](/#/adapters/openepaperlink#changelog).

## Deinstallation

Klicken Sie unter **Adapter** auf der Karte **OpenEPaperLink** auf den Papierkorb. Alle Objekte des Adapters gehen verloren, einschließlich
der Layouts im Dateispeicher `openepaperlink.0.layouts`. Exportieren Sie wichtige Layouts zuerst im Editor (siehe
[Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)). Die Tags behalten ihren letzten Inhalt. Der AP sendet ihnen nichts Neues,
bis Sie am AP einen anderen Inhaltstyp auswählen.

## Backup

Das ioBroker-Backup (`iobroker backup`, ebenso das ioBroker-Backup von `backitup`) enthält alles, was der Adapter benötigt:

- Einstellungen der Instanz, Tags, Zuweisungen und Auslöser (Objekte und Datenpunkte)
- Layouts und eigene Vorlagen (Dateispeicher `openepaperlink.0.layouts`), Bilder (`openepaperlink.0.images`) und KI-Bilder (`openepaperlink.0`)

Nicht im Backup enthalten:

- **Vorschauen** (`openepaperlink.0.previews`). Nach einer Wiederherstellung fehlen sie, bis zum nächsten Senden. Das erste automatische Senden jedes Tags wird einmal durchgeführt, auch wenn sich der Inhalt nicht geändert hat.
- **Was auf den APs gespeichert ist**, zum Beispiel hochgeladene Schriftarten. Nach dem Austausch eines APs laden Sie die Schriftarten im Reiter
  **AP-Einstellungen** unter **Schriftarten und Speicherplatz** erneut hoch.
- **Aufzeichnung der Überwachung** im Datenordner der Instanz (`iobroker-data/openepaperlink.0/monitor/`). Nach
  einer Wiederherstellung startet die [Akkuprognose](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#battery-forecast) von vorn.

Senden Sie nach einer Wiederherstellung nichts von Hand: Zuweisungen und Auslöser sind über die Datenpunkte wieder vorhanden.

Ein Backup enthält außerdem Zugangsdaten anderer Instanzen und den Schlüssel für das KI-Bild. Bewahren Sie es so sicher auf wie ein Passwort.
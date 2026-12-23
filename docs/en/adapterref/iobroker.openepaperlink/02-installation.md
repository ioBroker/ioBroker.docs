---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/02-installation.md
title: installation
hash: a46qlyjlY+8IayZtjQdSFgouVUHkON+ngaOPD0+Pqsk=
---
# installation

[Back to overview](/#/adapters/openepaperlink) | Back: [Prerequisites](/#/docs/adapterref/iobroker.openepaperlink/01-requirements.md) | Next:
[Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)

The adapter is available in the ioBroker beta repository ("Beta (latest)"). It will appear in the stable repository once a version has been transferred there.

## Enabling the beta repository

1. In the admin, click **System** in the menu on the left.
2. In the **General settings** tab, select **Beta (latest)** for **Active repository**.
3. Save and close the window.

The beta repository shows the latest published version for all adapters. If you normally only want to install stable versions, switch back to **Stable (default)** after installation. Updates for this adapter will then only appear again once you enable the beta repository or the adapter is in stable.

## Installing the adapter

1. Open **Adapters** in the menu on the left.
2. Enter `openepaperlink` in the search field.
   If the search finds nothing, the beta repository is not active or the repository list has not been rebuilt yet (ioBroker refreshes it regularly; afterwards, reload the adapter list in the admin).
3. Press the plus sign (**Add instance**) on the **OpenEPaperLink** card.
4. After installation, the admin creates an instance `openepaperlink.0` and opens its settings. If it doesn't: see [Creating an instance](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#instanz-anlegen).

## Find Access Points automatically

The **Discovery** adapter detects OpenEPaperLink APs from version 5.8.0. To do so, it only reads from each device on the network
`/sysinfo` on port 80.

1. In the admin, in the top bar, press the eye (**Find devices and services**). It only appears if an instance of
   Discovery is running.
2. Press **Discover** and wait for the search to finish.
3. Each AP found is listed as `OpenEPaperLink AP <Version> <Name> (<Adresse>)`. Select it and follow the
   steps of the dialog. The instance gets the addresses of the selected APs entered.

An AP that is already entered in an instance is not suggested again. Discovery also offers a new AP
to an existing instance.

Discovery only suggests adapters from the active repository. The beta repository contains Discovery 5.8.0 and this
adapter: after updating Discovery, the search finds the APs. The stable repository lacks this adapter, and Discovery
is there in an older version (as of December 2026): there the search finds no APs, and they must be entered by hand
(see [Instance and Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)).

## Update

A new version appears under **Adapters** with an update notice on the card. The update keeps layouts, assignments and settings. The changes in each version are listed in the [changelog](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

## Uninstalling

Under **Adapters**, select the trash icon on the **OpenEPaperLink** card. This will delete all objects of the adapter, including the layouts in the file store `openepaperlink.0.layouts`. Export important layouts beforehand in the editor (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). The tags keep their last content; the AP will not send them anything new until you select a different content type on the AP.

## Backup

The ioBroker backup (`iobroker backup`, as well as the ioBroker backup of `backitup`) contains everything
the adapter needs:

- Instance settings, labels, assignments and triggers (objects and states)
- Layouts and your own templates (file storage `openepaperlink.0.layouts`), images (`openepaperlink.0.images`) and
  AI images (`openepaperlink.0`)

Not in the backup:

- **Previews** (`openepaperlink.0.previews`). After restoring, they are missing until the next send. The first
  automatic send per label goes out once, even if the content has not changed.
- **What is stored on the APs**, for example uploaded fonts. After replacing the AP, upload the fonts again in the
  **AP settings** tab under **Fonts and space**.
- **Monitoring history** in the instance's data folder (`iobroker-data/openepaperlink.0/monitor/`). After
  restoring, the [battery forecast](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#batterie-prognose) starts from the beginning.

After restoring, do not send anything by hand: assignments and triggers are back in the states.

A backup also contains access data of other instances and the key for the AI image. Keep it as safe
as a password.
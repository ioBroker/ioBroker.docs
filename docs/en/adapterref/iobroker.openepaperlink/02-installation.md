---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/02-installation.md
title: installation
hash: tjvJZSj20Qx1jjEj9kmwUParqf1KtNOPK5SlMt0hMWo=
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

## Update

A new version appears under **Adapters** with an update notice on the card. The update keeps layouts, assignments and settings. The changes in each version are listed in the [changelog](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

## Uninstalling

Under **Adapters**, select the trash icon on the **OpenEPaperLink** card. This will delete all objects of the adapter, including the layouts in the file store `openepaperlink.0.layouts`. Export important layouts beforehand in the editor (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). The tags keep their last content; the AP will not send them anything new until you select a different content type on the AP.
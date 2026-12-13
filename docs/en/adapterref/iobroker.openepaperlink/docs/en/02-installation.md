---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
---
# Installation

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Requirements](/#/docs/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md) | Next:
[Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)

The adapter is in the beta repository of ioBroker ("Beta (latest)"). It appears in the stable repository as soon as a
version is taken over there.

## Switch on the beta repository

1. In the admin, click **System** in the menu on the left.
2. In the tab **General settings**, choose **Beta (latest)** for **Active repository**.
3. Save and close the window.

The beta repository shows the newest published version of every adapter. If you want to install only stable versions
otherwise, switch back to **Stable (default)** after the installation. An update of this adapter then appears again only
when you switch on the beta repository or when the adapter is in stable.

## Install the adapter

1. Open **Adapters** in the menu on the left.
2. Enter `openepaperlink` in the search field.
3. On the card **OpenEPaperLink**, press the plus sign (**Add instance**).
4. After the installation, the admin creates an instance `openepaperlink.0` and opens its settings. If it does not, see
   [Create an instance](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#create-an-instance).

## Update

A new version appears under **Adapters** with an update hint on the card. The update keeps layouts, assignments and
settings. The changes of every version are in the [Changelog](/#/adapters/openepaperlink#changelog).

## Uninstall

Under **Adapters**, choose the trash can on the card **OpenEPaperLink**. All objects of the adapter are lost, including
the layouts in the file storage `openepaperlink.0.layouts`. Export important layouts in the editor first (see
[Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)). The tags keep their last content. The AP sends them nothing new
until you choose another content type at the AP.
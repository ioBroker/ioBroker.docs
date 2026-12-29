---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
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

## Find access points automatically

The adapter **Discovery** detects OpenEPaperLink APs from version 5.8.0 on. It asks every device in the network for
`/sysinfo` on port 80, read-only.

1. In the admin, press the eye in the top bar (**Find devices and services**). It is only there while an instance of
   Discovery is running.
2. Press **Discover** and wait for the search to finish.
3. Every AP found is listed as `OpenEPaperLink AP <version> <name> (<address>)`. Select it and follow the steps of the
   dialog. The instance gets the addresses of the selected APs.

An AP that is already in an instance is not proposed again. Discovery also offers a new AP to an existing instance.

Discovery only proposes adapters from the active repository. The beta repository has Discovery 5.8.0 and this adapter:
after the update of Discovery, the search finds the APs. The stable repository does not have this adapter, and Discovery
is an older version there (as of December 2026): the search finds no APs there, add them by hand (see
[Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)).

## Update

A new version appears under **Adapters** with an update hint on the card. The update keeps layouts, assignments and
settings. The changes of every version are in the [Changelog](/#/adapters/openepaperlink#changelog).

## Uninstall

Under **Adapters**, choose the trash can on the card **OpenEPaperLink**. All objects of the adapter are lost, including
the layouts in the file storage `openepaperlink.0.layouts`. Export important layouts in the editor first (see
[Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)). The tags keep their last content. The AP sends them nothing new
until you choose another content type at the AP.

## Backup

The ioBroker backup (`iobroker backup`, also the ioBroker backup of `backitup`) contains everything the adapter needs:

- settings of the instance, tags, assignments and triggers (objects and states)
- layouts and own templates (file storage `openepaperlink.0.layouts`), images (`openepaperlink.0.images`) and AI
  pictures (`openepaperlink.0`)

Not in the backup:

- **Previews** (`openepaperlink.0.previews`). After a restore they are missing until the next sending. The first
  automatic sending of each tag goes out once, even if the content has not changed.
- **What is stored on the APs**, for example uploaded fonts. After replacing an AP, upload the fonts again in the tab
  **AP settings** under **Fonts and space**.
- **Recording of the monitoring** in the data folder of the instance (`iobroker-data/openepaperlink.0/monitor/`). After
  a restore the [battery forecast](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#battery-forecast) starts again.

Do not send anything by hand after a restore: assignments and triggers are back in the states.

A backup also contains credentials of other instances and the key for the AI picture. Keep it as safe as a password.
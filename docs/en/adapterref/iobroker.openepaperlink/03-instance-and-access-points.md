---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md
title: Instance and Access Points
hash: FUSf2Viu4sr4DM31tBI+BqPgFfNyzQsLLuKKRaqXE5Y=
---
# Instance and Access Points

[Back to overview](/#/adapters/openepaperlink) | Back: [Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md) | Next: [Labels](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)

## Creating an instance

If the admin does not create an instance after installation, open **Instances** in the menu on the left and press the plus sign (**Add instance**) next to the adapter **openepaperlink**. Then open the instance settings (wrench icon or click on the name `openepaperlink.0`).

The instance settings have nine tabs: **Access Points**, **Connection**, **Monitoring**, **Protection limits**, **AI image**, **Labels**, **AP settings**, **Ghosts** and **Layouts**. The tabs Labels, AP settings, Ghosts and Layouts communicate with the running instance; they only work once the instance is running and the access points have been saved.

## Tab "Access Points"

![Tab "Access Points" with two access points](../../../de/docs/images/de/access-points.png)

Each row is one access point:

- **Address (host or host:port):** IP address or host name of the AP, with port if it is not 80.
- **Key (a-z, 0-9, \_):** a short name such as `ap1` or `kueche`. It becomes part of the object IDs (`openepaperlink.0.aps.<schlüssel>.*`) and appears throughout the interface as the name of the AP. Do not change it later, otherwise the adapter will recreate the AP under the new key.

**Search for access points** sends a UDP search into the local network and enters the access points found into the table. The button is only active while the instance is running. Then click **Save**. With the plus sign you add a row manually; the arrows change the order.

After saving, the instance restarts, connects to each AP and creates the objects `aps.<schlüssel>.*` and `tags.<MAC>.*` (see [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). The labels appear in the tab [Labels](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md).

## Tab "Connection"

| Field                                                       | Default                 | Meaning                                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Connection type                                             | WebSocket (recommended) | WebSocket reports every change immediately. "Polling" queries the AP at regular intervals, for networks where WebSocket does not get through.                                                                                                                                                                                |
| Polling interval (s)                                        | 60                      | Only for "Polling".                                                                                                                                                                                                                                                                                                          |
| Label offline after overdue check-in (min)                  | 10                      | For this long after the expected check-in, a label is still considered reachable (`status.available`).                                                                                                                                                                                                                       |
| Mark labels that no AP knows anymore as ghosts after (days) | 30                      | See [Ghosts](#reiter-geister).                                                                                                                                                                                                                                                                                               |
| Battery low below (V)                                       | 2,4                     | Limit for `status.lowBat`.                                                                                                                                                                                                                                                                                                   |
| Keep template texts in English                              | off                     | From: Library templates and unchanged copies have texts in the system language. To: They are in English, and texts that have already been switched are reset when the instance is restarted. See [Language of the template texts](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#sprache-der-vorlagentexte). |

## Tab "AP settings"

![Tab "AP settings" with two access points](../../../de/docs/images/de/ap-settings.png)

Each card shows an AP with its status (online, offline, "Radio module not online"), key and address, firmware, channel and the number of entries in its database. Clicking the card opens the settings of the AP. They are the same as in the web interface of the AP:

- Name, LED brightness, TFT brightness, language of the content, time zone (POSIX time zone), show timestamp.
- **Longest sleep time between check-ins** and **Shorter waiting time during setup**: determine how often the labels wake up. Short times make changes visible faster but drain the batteries. If a setting keeps the labels awake, the adapter warns in the log and sets `aps.<schlüssel>.info.sleepWarning`. Recommended: shorter waiting time off, longest sleep time 10 min.
- **No updates between** (two hours, same time = off): quiet time of the AP. During this time the AP draws nothing; the adapter catches up on automatic transmissions afterwards.
- **Preview images**, **Nightly restart**, **Lock label list**.
- **Radio:** channel, sub-GHz channel, Bluetooth, WLAN transmit power and AP discovery (multicast or broadcast). Any change here requires a confirmation before saving; a channel change makes all labels search for the AP again. US channels are not permitted in Europe.
- **Restart** restarts the AP (with confirmation). The labels keep their content.
- **Reload** reads the settings from the AP again. In doing so, the AP also searches for other APs in the network.
- **Fonts and space:** shows the fonts of all APs side by side, see [Fonts and space](#schriften-und-platz).

The settings are also available as data points under `aps.<schlüssel>.settings.*`. Whatever is writable there, the adapter writes to the AP and reads back.

### Fonts and space

![Table "Fonts and space" with two access points](../../../de/docs/images/de/ap-fonts.png)

The JSON route requires fonts on the AP (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#schriften)). All APs should have the same fonts, because each AP can draw a label. The table is located in the settings of each AP and always shows all APs:

- At the top, for each AP, the free memory is shown. Each row contains a font with its origin (bundled, generated by the adapter, foreign) and size.
- For each AP, the table shows **present**, **missing** or **other size**. Name and size are compared.
- **Used by** lists the saved layouts that use this font.
- **Upload** places a font on every AP that lacks it (after confirmation, with a space check). If a different file with the same name is on the AP, the button is called **Check and replace**: it replaces an earlier version of the adapter's font after confirmation, while any other file remains unchanged.

**Synchronize fonts** shows all fonts from the adapter that are missing on at least one AP, with size, target APs and the free space afterwards. Checked are the fonts that already exist on an AP or that a layout needs; the checkboxes can be changed. Only the **Upload** button starts the transfer; afterwards, the result is shown for each font. The synchronization only replaces earlier versions of the adapter's fonts; other files remain unchanged. The adapter does not upload foreign fonts: they can be transferred in the web interface of the AP. All APs must be online for synchronizing.

## Tab "Ghosts"

"Ghosts" are labels that now exist in only one place:

- **ioBroker objects without an entry at an AP:** No AP knows the label anymore (battery empty, removed, paired with another AP), but the objects `tags.<MAC>.*` still exist. If the label has not reported for the set number of days (tab **Connection**), it is listed here.
- **Outdated entries at the access points:** An AP still keeps the label in its database, but it has not reported to any AP for this number of days.

**Remove** deletes the selected entries: in ioBroker the objects, and on the APs via a delete command (the AP passes the deletion on to all APs). Data points with settings from other adapters (`common.custom`, for example a recording with History or InfluxDB) remain; the dialog names them, and only the checkbox **Delete these too, their settings will be lost** removes them as well. If a removed label reports again, the adapter recreates it.

## Transmission lock

For a move or a test run, the **Protection limits** tab contains the switch **Send block: only write labels from the allowlist**. While it is on, content, label settings and commands are sent only to the labels in the state `openepaperlink.0.settings.sendAllowlist` (JSON list of the MACs, empty = none). AP settings, AP restarts and uploading fonts are blocked. On startup, the adapter writes a warning with the allowed labels to the log.

## Multiple Access Points

A label always communicates with one AP (**connecting AP**). It is drawn by an AP that you choose (**drawing AP**). If the two are different, the drawing AP passes the image on to the connecting AP. This usually works, but it can hang (see [Labels](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#zeichnender-ap)).
---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Instance and access points

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md) | Next: [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)

## Create an instance

If the admin does not create an instance after the installation, open **Instances** in the menu on the left and press
the plus sign (**Add instance**) at the adapter **openepaperlink**. Then open the settings of the instance (wrench or a
click on the name `openepaperlink.0`).

The instance settings have nine tabs: **Access points**, **Connection**, **Monitoring**, **Protection limits**,
**AI picture**, **Tags**, **Access point settings**, **Ghosts** and **Layouts**. The tabs Tags, Access point settings,
Ghosts and Layouts talk to the running instance. They work only when the instance runs and the access points are saved.

## Tab "Access points"

![Tab "Access points" with two access points](../../docs/images/en/access-points.png)

Every row is one access point:

- **Address (host or host:port):** IP address or host name of the AP, with the port if it is not 80.
- **Key (a-z, 0-9, _):** a short name such as `ap1` or `kitchen`. It becomes part of the object IDs
  (`openepaperlink.0.aps.<key>.*`) and appears everywhere in the interface as the name of the AP. Do not change it
  later, or the adapter creates the AP again under the new key.

**Search access points** sends a UDP search into the local network and enters the access points it finds in the table.
The button works only while the instance runs. Then **Save**. With the plus sign you add a row by hand, and the arrows
change the order.

After saving, the instance restarts, connects to every AP and creates the objects `aps.<key>.*` and `tags.<MAC>.*` (see
[States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). The tags appear in the tab [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md).

## Tab "Connection"

| Field | Default | Meaning |
|---|---|---|
| Connection type | WebSocket (recommended) | WebSocket reports every change at once. "Polling" asks the AP at an interval, for networks where WebSocket does not get through. |
| Polling interval (s) | 60 | Only for "Polling". |
| Tag offline after overdue check-in (min) | 10 | For this long after the expected check-in, a tag still counts as reachable (`status.available`). |
| Mark tags no AP knows any more as ghosts after (days) | 30 | See [Ghosts](#tab-ghosts). |
| Low battery below (V) | 2.4 | Limit for `status.lowBat`. |
| Keep the texts of the library templates in English | off | Off: templates of the library and unedited copies have texts in the system language. On: they are English, texts already changed go back when the instance restarts. See [Language of the template texts](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#language-of-the-template-texts). |

## Tab "Access point settings"

![Tab "Access point settings" with two access points](../../docs/images/en/ap-settings.png)

Every card shows one AP with its state (online, offline, "Radio module not online"), key and address, firmware, channel
and the number of entries in its database. A click on the card opens the settings of the AP. They are the same as in the
web interface of the AP:

- Name, LED brightness, TFT brightness, content language, time zone (POSIX time zone), show time stamp.
- **Longest sleep between check-ins** and **Shorter wait during setup**: they decide how often the tags wake up. Short
  times make changes visible faster and drain the batteries. If a setting keeps the tags awake, the adapter warns in the
  log and sets `aps.<key>.info.sleepWarning`. Recommended: shorter wait during setup off, longest sleep 10 min.
- **No updates between** (two hours, same hour = off): quiet time of the AP. During this time the AP draws nothing. The
  adapter catches up automatic sends afterwards.
- **Preview images**, **Nightly reboot**, **Lock tag list**.
- **Radio:** Channel, Sub-GHz channel, Bluetooth, Wi-Fi transmit power and AP discovery (multicast or broadcast). Every
  change here needs a confirmation question before saving. A channel change makes all tags search for the AP again. US
  channels are not allowed in Europe.
- **Reboot** restarts the AP (with a confirmation question). The tags keep their content.
- **Read again** reads the settings from the AP again. This also makes the AP look for other APs in the network.
- **Fonts and space:** shows the fonts of all APs side by side, see [Fonts and space](#fonts-and-space).

The settings are also available as states under `aps.<key>.settings.*`. The adapter writes what is writable there to the
AP and reads it back.

### Fonts and space

![Table "Fonts and space" with two access points](../../docs/images/en/ap-fonts.png)

The JSON transfer needs fonts on the AP (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#fonts)). All APs should have the same
fonts, because every AP can draw a tag. The table is in the settings of every AP and always shows all APs:

- The header shows the free memory of every AP. Every row is a font with its origin (shipped with the adapter, built by
  the adapter, other origin) and size.
- For every AP it says **On the AP**, **Not on the AP** or **Other size**. Name and size are compared.
- **Used by layouts** lists the stored layouts that use this font.
- **Upload now** puts a font on every AP that lacks it (after a confirmation question, with a space check). If the AP has
  another file with the same name, the button is called **Check and replace**: it replaces an earlier version of the
  adapter after a confirmation question, any other file stays unchanged.

**Align fonts** shows all fonts of the adapter that are missing on at least one AP, with size, target APs and the free
space afterwards. Fonts that are already on one AP or that a layout needs are checked; you can change the check marks.
Only the button **Upload now** starts the transfer. Afterwards every font shows its result. Aligning only
replaces earlier versions of the adapter, other files stay unchanged. The adapter does not upload fonts of other origin: transfer them in the web interface of the AP. All
APs must be online for aligning.

## Tab "Ghosts"

"Ghosts" are tags that exist in only one place:

- **ioBroker objects without entry at an AP:** No AP knows the tag any more (battery empty, taken down, paired at another
  AP), but the objects `tags.<MAC>.*` are still there. If the tag has not reported for the set number of days (tab **Connection**), it is listed
  here.
- **Stale entries at the access points:** An AP still has the tag in its database, but it has not reported to any AP for
  this number of days.

**Remove** deletes the chosen entries: the objects in ioBroker, and at the APs with a delete command (the AP passes the
deletion on to all APs). States with settings of other adapters (`common.custom`, for example a recording with History
or InfluxDB) stay. The dialog names them, and only the checkbox **Delete them as well; their settings are lost** takes
them along. If a removed tag reports again, the adapter creates it again.

## Send guard

For a move or a trial run, the tab **Protection limits** has the switch **Send guard: write only to tags in the
allowlist**. While it is on, contents, tag settings and commands go only to the tags in the state
`openepaperlink.0.settings.sendAllowlist` (JSON list of MACs, empty = none). AP settings, AP restarts and font uploads
are blocked. At the start, the adapter writes a warning with the allowed tags into the log.

## Several access points

A tag always talks to one AP (**linked AP**). An AP that you choose draws it (**drawing AP**). If they differ, the
drawing AP passes the image on to the linked AP. This works most of the time, but it can get stuck (see
[Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#drawing-ap)).
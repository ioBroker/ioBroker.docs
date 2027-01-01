---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/17-qr-code.md
title: QR code
hash: 8z8S3Ce4u9N4KY/ORhRa1XGe5cuM/airvabAWrgqEeI=
---
# QR code

[Back to overview](/#/adapters/openepaperlink) | Back: [Note, Blockly and label image](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md)

From version 0.10.0, a label shows QR codes: access to a guest WLAN, a link or a text. If someone scans the code with their phone, they connect to the WLAN or open the page.

![Templates "Guest WLAN" and "Link as QR code" in 250x122, 296x128, 400x300 and 128x296](../../../de/docs/images/de/qr-templates.png)

A layout with a QR code is always sent to the label as an image, never as JSON.

## Setting up guest WLAN

You need the name of the WLAN and the password. Use a **guest network**, never your main network: anyone who sees the label gets into the network.

1. **Creating a state for the password:** In the admin under **Objects**, in `0_userdata.0`, create a state of type **String**, for example `0_userdata.0.gast_passwort`, and enter the password as the value. With type "Number", leading zeros would be lost.
2. **Copying the template:** In the **Layouts** tab, click **From library**, select the size of the label and copy "Guest WLAN".
3. **Assigning:** In the **Labels** tab, open the label, choose "Layout from ioBroker" and select the template. Under **Parameters**:
   - `ssid`: the name of the WLAN, exactly as on the router (upper and lower case matter).
   - `security`: leave empty for WPA (also applies to WPA2). Other values are listed under [Encryption](#werte-von-security).
   - `password`: set **password from** to "State" and select the state from step 1.
   - `title`: heading, empty = default.
4. Below the parameters it shows whether the code is readable on this label.
5. Choose "On change" as the **trigger**. Then the label gets a new code as soon as you change the password in the state.
6. **Save assignment**, then **Send test**.

![Label dialog with the parameters of the template "Guest WLAN"](../../../de/docs/images/de/qr-dialog.png)

### Name and encryption from the unifi adapter

With the adapter `unifi`, name and encryption come directly from the controller. For this, set **ssid from** and **security from** to "State":

| parameter  | State                                                    |
| ---------- | -------------------------------------------------------- |
| `ssid`     | `unifi.0.default.wlans.<wlan>.name`                      |
| `security` | `unifi.0.default.wlans.<wlan>.security`                  |
| `password` | your own state, for example `0_userdata.0.gast_passwort` |

`<wlan>` is the abbreviation of your guest network in the object list, `default` the name of the site. The password is not provided by `unifi`. Without `unifi`, you enter name and encryption as text; nothing more is needed.

### Scanning

- **iPhone (iOS 11 and later):** Hold the camera app over the code and tap the notification about the WLAN.
- **Android (10 and later):** Open the QR scanner in the WLAN settings. On many devices the camera app also works.

## link

The template "Link as QR code" has the parameters `link` (the address with `https://`), `title` (heading) and `caption` (one line below it, empty = none). The shorter the link, the larger the squares and the easier the scan.

`link` can also come from a state: set **link from** to "State".

A link with an access key in the address is **not** protected: it is stored in the layout or in the parameters, and the adapter's preview shows codes with a link or text readable. [Protected](#wo-das-passwort-steht) are only WLAN codes.

## QR code in your own layout

![QR code in the layout editor with the fields for a WLAN access](../../../de/docs/images/de/qr-element.png)

In the [layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md), **QR code** under "Elements" inserts a code.

- **Content of the code:** "Link or text" or "WLAN access".
- **Link or text:** fixed text, or, using the buttons next to it, a state or a parameter.
- **WLAN access:** The editor creates the parameters `ssid`, `security` and `password` itself. Under **Password from** you choose "Parameter of the label", "State" or "No password (open network)". The layout does not accept a password in plain text, otherwise it would appear in every export. With "No password", the editor sets the encryption to `open`.
- **Hidden network:** only for WLANs that do not broadcast their name. iPhones do not connect to these via a code.

The code is always black on white, with the required quiet zone of 4 squares. Color rules have no effect on it. Below the fields it shows how readable the code is.

**Sending to the label** only uses the default values of the parameters. A WLAN code with name and password from parameters therefore needs an assignment in the [label dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#layout-zuweisen).

## When a code is readable

What matters is how many pixels wide one square of the code is:

| Pixels per square | Result                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| 3 or more         | readable                                                                                                      |
| 2                 | is drawn, but only readable up close and not with every phone; warning in the dialog and in `content.warning` |
| 1                 | is not drawn, the rest of the layout is                                                                       |

In the editor, a code cannot be resized smaller than its content requires at 3 pixels. If it extends beyond the edge of the label, only the visible part counts. If the content comes from a parameter or state, the editor calculates with a sample (WLAN: 111 x 111 pixels); if the actual content is longer, you will see it in the label dialog.

This much fits into a code across the whole short side of the label at 3 pixels:

| Short side | Link or text            | WLAN: name and password together |
| ---------- | ----------------------- | -------------------------------- |
| 80         | not readable            | not readable                     |
| 104        | 32 characters           | 14 characters                    |
| 122        | 53 characters           | 35 characters                    |
| 128        | 78 characters           | 60 characters                    |
| 136 to 144 | 106 characters          | 88 characters                    |
| from 152   | 134 characters and more | 116 characters and more          |

Umlauts and the characters `\ ; , : "` count double. In 160x80 neither of the two templates is available, in 212x104 only "Link as QR code".

## Values of `security`

| Value of `security`                        | Code                                                               |
| ------------------------------------------ | ------------------------------------------------------------------ |
| empty, `WPA`, `WPA2`, `wpapsk`             | WPA with password                                                  |
| `WPA2/WPA3` and other mixed forms          | WPA with password                                                  |
| `WPA3`, `SAE`                              | WPA with the addition "WPA3 only". Older phones cannot handle this |
| `WEP`                                      | WEP with password                                                  |
| `open`, `none`, `nopass`                   | open network without password                                      |
| `wpaeap`, `enterprise`, `802.1X`, `radius` | not possible: the code is omitted                                  |

Upper and lower case do not matter.

## Where the password is stored

The password is stored only in the code, not as text on the label. For everything else:

- **Hidden:** Preview images in the label dialog and on the tiles, the image from `getTagImage` and the files under `openepaperlink.0.previews` show a field with "QR" instead of the WLAN code. The editor always draws an example password.
- **Other codes also hidden:** In the image that the adapter reads from the access point (also with `getTagImage`), every QR code is hidden, including a link or a code in an image from another program. The adapter cannot reliably tell what a code contains there. The label itself shows every code normally. Only the content type "QR code" of the access point remains readable in the image.
- **Never included:** Log, `content.lastError`, `content.warning`, error reports (Sentry) and exported layouts. After an import you must re-enter the password on the label.
- **Effective only in the code:** If you also insert the parameter or state of the password as text in the same layout, it stays empty there.
- **Readable in ioBroker:** When entered as text, the password is stored in `tags.<MAC>.content.params` (for pages in `content.pages`), and when entered as a state, only in your state. The state is better: one place, its own permissions. Backups of ioBroker contain both.
- **Readable on the home network:** The image with the code is on the access point and can be retrieved there without logging in. Anyone on your home network can therefore read the guest password.
- **Limit:** If the ioBroker log is set to level `silly`, ioBroker itself writes every change of a state with its value to the log. A history adapter stores `content.params` if you enable it.

## If the code is missing

The reason is shown in `content.warning` of the label and once as a warning in the log, never with the content of the code:

| `content.warning`                    | Meaning and remedy                                                                           |
| ------------------------------------ | -------------------------------------------------------------------------------------------- |
| `qr: name missing`                   | The WLAN name is empty. Check parameter `ssid` or the state.                                 |
| `qr: password missing`               | The password is empty. Check the state; for an open network, set `security` to `open`.       |
| `qr: text missing`                   | Link or text is empty.                                                                       |
| `qr: security not supported`         | The [encryption](#werte-von-security) does not work with a QR code.                          |
| `qr: hard to read`                   | 2 pixels per square: The code is there, but hard to scan. Shorter content or a larger label. |
| `qr: too small`                      | The content is too long for the element. The code is omitted.                                |
| `qr: password used outside the code` | The password also appears elsewhere in the layout. It stays empty there.                     |

If the phone does not connect even though it reads the code, the name, password or encryption do not match. Networks using only WPA3 and hidden networks do not work with every phone.

## Reverting to an older version

Versions up to 0.9.0 continue to read layouts with a QR code, but show an empty area in its place. **Before** switching back, give each label with a WLAN code a different layout and wait until it is displayed. Otherwise the older version, on startup, saves the image with the readable code into its preview images.
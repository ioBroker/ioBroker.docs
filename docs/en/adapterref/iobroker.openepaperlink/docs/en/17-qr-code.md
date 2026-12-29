---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# QR code

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Notice, Blockly and tag image](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)

From version 0.10.0 a tag can show QR codes: the access to a guest Wi-Fi, a link or a text. Whoever scans the code with a phone
connects to the Wi-Fi or opens the page.

![Templates "Guest Wi-Fi" and "Link as QR code" in 250x122, 296x128, 400x300 and 128x296](../../docs/images/en/qr-templates.png)

A layout with a QR code always goes to the tag as an image, never as JSON.

## Set up a guest Wi-Fi

You need the name of the Wi-Fi and its password. Use a **guest network**, never your main network: whoever sees the tag gets into the
network.

1. **Create a state for the password:** in the admin under **Objects**, create a state of the type **string** in `0_userdata.0`, for
   example `0_userdata.0.guest_password`, and enter the password as its value. With the type "number", leading zeros would be lost.
2. **Copy the template:** in the tab **Layouts** press **From library**, choose the size of the tag and copy "Guest Wi-Fi".
3. **Assign it:** open the tag in the tab **Tags**, choose "Layout from ioBroker" and the template. Under **Parameters**:
   - `ssid`: the name of the Wi-Fi, exactly as in the router (upper and lower case count).
   - `security`: leave it empty for WPA (also right for WPA2). Other values are listed under [Encryption](#encryption).
   - `password`: set **password from** to "Data point" and choose the state of step 1.
   - `title`: heading, empty = default.
4. Below the parameters the dialog says whether the code is readable on this tag.
5. Choose "On change" as the **Trigger**. The tag then gets a new code as soon as you change the password in the state.
6. **Save assignment**, then **Send probe**.

![Tag dialog with the parameters of the template "Guest Wi-Fi"](../../docs/images/en/qr-dialog.png)

### Name and encryption from the adapter unifi

With the adapter `unifi`, name and encryption come straight from the controller. Set **ssid from** and **security from** to
"Data point":

| Parameter | State |
|---|---|
| `ssid` | `unifi.0.default.wlans.<wlan>.name` |
| `security` | `unifi.0.default.wlans.<wlan>.security` |
| `password` | your own state, for example `0_userdata.0.guest_password` |

`<wlan>` is the short name of your guest network in the object list, `default` the name of the site. `unifi` does not provide the
password. Without `unifi` you enter name and encryption as text; nothing else is needed.

### Scan

- **iPhone (iOS 11 or later):** point the camera app at the code and tap the hint about the Wi-Fi.
- **Android (10 or later):** open the QR scanner in the Wi-Fi settings. On many devices the camera app works too.

## Link

The template "Link as QR code" has the parameters `link` (the address with `https://`), `title` (heading) and `caption` (one line below
it, empty = none). The shorter the link, the larger the squares and the easier the scan.

`link` can also come from a state: set **link from** to "Data point".

A link with an access key in its address is **not** protected: it is in the layout or in the parameters, and the preview of the adapter
shows codes with a link or text in readable form. Only Wi-Fi codes are [protected](#where-the-password-is).

## QR code in your own layout

![QR code in the layout editor with the fields for a Wi-Fi access](../../docs/images/en/qr-element.png)

In the [layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md), **QR code** under "Elements" adds a code.

- **Content of the code:** "Link or text" or "Wi-Fi access".
- **Link or text:** a fixed text, or a state or parameter with the buttons next to it.
- **Wi-Fi access:** the editor creates the parameters `ssid`, `security` and `password` by itself. Under **Password from** you choose
  "Parameter of the tag", "Data point" or "No password (open network)". The layout does not accept a password in plain text, because it
  would be in every export. With "No password" the editor sets the encryption to `open`.
- **Hidden network:** only for a Wi-Fi that does not send its name. iPhones do not connect to it by code.

The code is always black on white, with the required margin of 4 squares. Colour rules have no effect on it. Below the fields the
editor says how readable it is.

**Send to the tag** uses only the defaults of the parameters. A Wi-Fi code with name and password from parameters therefore needs an
assignment in the [tag dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#assign-a-layout).

## When a code is readable

What counts is how many pixels wide one square of the code is:

| Pixels per square | Result |
|---|---|
| 3 or more | well readable |
| 2 | drawn, but readable only from close up and not with every phone; warning in the dialog and in `content.warning` |
| 1 | not drawn, the rest of the layout is |

In the editor you cannot make a code smaller than its content needs at 3 pixels. If it goes beyond the edge of the tag, only the visible part
counts. If the content comes from a parameter or state, the
editor calculates with an example (Wi-Fi: 111 x 111 pixels); if the real content is longer, the tag dialog tells you.

This much fits at 3 pixels into a code across the whole short side of the tag:

| Short side | Link or text | Wi-Fi: name and password together |
|---|---|---|
| 80 | not readable | not readable |
| 104 | 32 characters | 14 characters |
| 122 | 53 characters | 35 characters |
| 128 | 78 characters | 60 characters |
| 136 to 144 | 106 characters | 88 characters |
| 152 or more | 134 characters and more | 116 characters and more |

Letters with accents and the characters `\ ; , : "` count twice. In 160x80 there is neither of the two templates, in 212x104 only "Link as
QR code".

## Encryption

| Value of `security` | Code |
|---|---|
| empty, `WPA`, `WPA2`, `wpapsk` | WPA with password |
| `WPA2/WPA3` and other mixed forms | WPA with password |
| `WPA3`, `SAE` | WPA with the addition "WPA3 only". Older phones cannot use it |
| `WEP` | WEP with password |
| `open`, `none`, `nopass` | open network without password |
| `wpaeap`, `enterprise`, `802.1X`, `radius` | not possible: the code is left out |

Upper and lower case do not matter.

## Where the password is

The password is only in the code, not as text on the tag. For everything else:

- **Covered:** preview pictures in the tag dialog and on the tiles, the picture from `getTagImage` and the files in
  `openepaperlink.0.previews` show a field with "QR" instead of the Wi-Fi code. The editor always draws an example password.
- **Other codes are covered too:** in the picture the adapter reads from the access point (also with `getTagImage`) every QR code is covered, even
  a link or a code in the picture of another program. The adapter cannot tell for sure there what a code contains. The tag itself shows every
  code normally. In the picture only the content type "QR code" of the access point stays readable.
- **Never included:** log, `content.lastError`, `content.warning`, error reports (Sentry) and exported layouts. After an import you enter the
  password at the tag again.
- **Works only in the code:** if you also put the parameter or state of the password into a text of the same layout, it stays empty there.
- **Readable in ioBroker:** entered as text, the password is in `tags.<MAC>.content.params` (with pages in `content.pages`); as a state it
  is only in your state. The state is better: one place, rights of its own. Backups of ioBroker contain both.
- **Readable in the home network:** the picture with the code is on the access point and can be fetched there without a login. Whoever is in your
  home network can read the guest password.
- **Limit:** if the log of ioBroker is on level `silly`, ioBroker itself writes every change of a state with its value to the log. A
  history adapter stores `content.params` if you switch that on.

## If the code is missing

The reason is in `content.warning` of the tag and once as a warning in the log, never with the content of the code:

| `content.warning` | Meaning and what to do |
|---|---|
| `qr: name missing` | The Wi-Fi name is empty. Check the parameter `ssid` or the state. |
| `qr: password missing` | The password is empty. Check the state; for an open network set `security` to `open`. |
| `qr: text missing` | The link or text is empty. |
| `qr: security not supported` | The [encryption](#encryption) does not work with a QR code. |
| `qr: hard to read` | 2 pixels per square: the code is there, but hard to scan. Use a shorter content or a larger tag. |
| `qr: too small` | The content is too long for the element. The code is left out. |
| `qr: password used outside the code` | The password is also used elsewhere in the layout. It stays empty there. |

If the phone reads the code but does not connect, the name, the password or the encryption is wrong. Networks with WPA3 only and
hidden networks do not work with every phone.

## Back to an older version

Versions up to 0.9.0 still read layouts with a QR code, but show an empty area in its place. **Before** you go back, give every tag with
a Wi-Fi code another layout and wait until it is shown. Otherwise the older version stores the picture with the readable code among its
preview pictures when it starts.
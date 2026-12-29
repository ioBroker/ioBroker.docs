---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Buttons and LED

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Examples](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md) | Next: [Pages](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md)

Some tags have buttons, some have an LED. A button press can store the time, switch a state and send a message; afterwards the
adapter draws the tag again. The LED flashes on command or as long as a condition holds. Both are available from version 0.9.0.

## Requirements

- The tag type names a button or an LED (`info.hasButton`, `info.hasLed`). Only then does the
  [tag dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog) show the sections **Buttons** and **LED**.
- The access points are connected by WebSocket (the default). With polling, most presses are lost: the AP remembers a press for
  a few seconds only.
- The tag is linked to an AP that is entered in the adapter.

This is tested with a 2.9 inch tag of the M3 series. If buttons or LED behave differently on your tag, please
[report it on GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues) with type and firmware.

## Buttons

![Tag dialog, section Buttons](../../docs/images/en/tag-buttons.png)

The tag does not report how many buttons it has. So the dialog always shows button 1 and 2; further ones (up to 10, for example
added by yourself) appear after their first press. Each button has three actions, alone or together:

| Action | Effect |
|---|---|
| **Acknowledge** | Writes the time of the press to `events.acknowledged`. The template [Acknowledge](#template-acknowledge) works with it. |
| **Set a data point** | **Toggle** inverts a switch (for numbers between 0 and the maximum of the state, without a maximum 1). **Write a value** writes a fixed value. |
| **Send a message** | Sends a text through a messaging adapter. |

**Save buttons** stores the settings. The adapter writes only the states entered here, always as a command (`ack: false`).

**Toggle or fixed value?** If the answer of the AP is lost, the tag reports the same press again after about 10 seconds, and the
adapter counts it as a second one. "Toggle" then switches back. Where this matters, use a fixed value.

### Message

Supported are `telegram`, `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` and `gotify`. You can choose from the
instances installed on your system.

- Only `telegram` is tried in daily use. The other six are tested against a replica, not with the real service. Feedback is
  welcome.
- **Recipient:** empty = default of the messaging adapter. With `telegram`, all users of the bot then get the message. Otherwise, depending
  on the adapter, a user, device, phone number or e-mail address; `gotify` has no recipient.
- **Placeholders in the text:** `{{tag}}` (name of the tag), `{{button}}` (number of the button), `{{time}}`, `{{date}}` and
  `{{state:<id>}}` (value of a state). At most 1000 characters.
- **Send test message** sends the message at once, also before saving.

### The image after a press

After every press the adapter draws the assigned layout again and sends it if something has changed. This applies to every trigger,
also to "Only by command". Whoever presses stands in front of the tag, so:

- Minimum interval and quiet time do not hold this image back.
- It counts toward the daily limit. Once the limit is reached, up to 20 more images a day still go out after a press (instance
  setting in the tab **Protection limits**). **Images after a press above the daily limit** lowers the value for one tag.
- After that the image waits until the next day (`events.imageDue`). Acknowledging, state and message always run.
- During the time "No updates between" of the AP, the AP draws nothing. The image comes afterwards.
- If sending fails, the adapter tries again every 30 minutes, up to eight times, but not during the quiet time.

The tag fetches the new image at its next check-in. After a press an M3 tag (firmware 45) checks in again after about 10 seconds,
then in its normal cycle. If the image is not at the AP by then, it takes one normal cycle longer. Adapter and AP can not make the tag
check in earlier.

Example, measured twice with a 2.9" M3 tag (firmware 45) and two APs: the state was set a few milliseconds after the press, the image
was at the AP after about 3 seconds and on the display after 10 seconds. How long it takes for you depends on the check-in cycle of
your tag, on how long the adapter needs to draw the layout and on how busy the AP is. This is a measurement, not a promise.

### Events for scripts

Every press is stored below `tags.<MAC>.events` (see [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md#tagsmacevents)). A script reacts like this:

```js
on({ id: 'openepaperlink.0.tags.<MAC>.events.button1', change: 'ne' }, () => {
    setState('0_userdata.0.light', true);
});
```

### Limits

- Two presses within one second count as one.
- For added buttons (3 to 10), a second press of the same button counts only after a new image or after about 5 minutes.
- Presses while the adapter has no connection to the AP are mostly lost.
- If the adapter finds a press older than 5 minutes after an interruption, it only writes the times and acknowledges. State and
  message are left out, so that no light switches on an hour later.

## Template "Acknowledge"

![Template Acknowledge: done and due](../../docs/images/examples/acknowledge.png)

When were the plants watered, the filter changed, the cat fed? The template shows "3 days ago" since the last press and, if you
like, a bar **due**.

1. In the tab **Layouts**, copy "Acknowledge" with **From library** in the size of the tag.
2. Assign the layout in the tag dialog. The dialog fills in the parameter **done** itself (`events.acknowledged` of this tag).
   **title** is the heading, **dueDays** the number of days until "due" (0 = never).
3. Choose **On change** as the trigger and press **Save assignment**.
4. Under **Buttons**, switch on **Acknowledge** for button 1 and press **Save buttons**.

The adapter draws the text again at midnight, during the quiet time after its end. To enter "done yesterday" later, write the time
(milliseconds since 1970) to `events.acknowledged`.

**Own layouts:** every value element has the format **Time since**, and "Visible if" and the colours have the condition
**Days since**, see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#time-since).

## LED

![Tag dialog, section LED](../../docs/images/en/tag-led.png)

**Colour**, **Flashes** and **Speed** apply to **Flash now** and to the rule. **Flash now** sends ten rounds, **Stop flashing** ends
them. The tag fetches an LED command like an image at its next check-in. The adapter sends LED commands and images one after the
other: while an image is on its way, the LED waits, and the other way round, at most two minutes.

### Flash while a condition holds

You set the condition as in the layout editor, also several with "and" or "or" and with **Days since**. While it holds, the LED
flashes until it no longer holds.

- **A button press means seen:** the LED then stays off until the condition was false once and becomes true again.
- **At most per day (min):** default 240 minutes, then it is over until midnight.
- **No flashing in the quiet time of the tag:** on by default. Switch it off for a water alarm.
- If a state of the condition has no value, nothing flashes, and the adapter writes a warning to the log.
- If the adapter fails, the LED stops after about 10 minutes at the latest.

The rule sends no images and does not count toward the daily limit. Flashing costs battery: red flashes the most, blue and green
about half as much.

### Differences between tags

- **M3 tags with firmware 44 or later:** the pattern continues over the check-ins and stops by itself after a button press.
- **M3 tags with older firmware:** a pattern runs only until the next check-in. The dialog names the required version.
- **Other tags:** the rule sends short patterns of about two minutes with small gaps. Some do not accept a stop during a pattern
  and flash once more per group.

### LED from scripts

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#0000ff', count: 3, speed: 300, pause: 2000, repeats: 5 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

All fields except `mac` are optional. The state `cmd.led` takes the same JSON (without `mac`); `{}` flashes with the defaults.

| Field | Values | Default |
|---|---|---|
| `color` | `#rrggbb` or a list of up to three colours | `#ff0000` |
| `count` | 1 to 15 flashes per colour | 2 |
| `speed` | 100 to 1500 ms between the flashes | 300 |
| `pause` | 0 to 25500 ms after each round | 3000 |
| `repeats` | 1 to 255 rounds | 10 |
| `flash` | 1 to 10 ms per flash; above 3 ms it hardly gets brighter but costs battery | 2 |

The tag knows only 256 colours and rounds. The adapter does not offer a permanent light or endless flashing: if it failed, nobody
could end it.

## NFC

When someone holds a phone to a tag with NFC, the adapter writes the time to `events.nfc`. The adapter does not offer to write a link or
the access data of a guest WiFi to the NFC chip: in a test with an M3 tag (firmware 45) the link reached the tag, but the tag did not write
it to the chip and reported success anyway. A QR code as a [picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md) in the layout serves the same purpose.

## Back to an older version

On 0.8.0, layouts, assignments and triggers stay. Buttons, messages and LED rule have no function there and work again after a new
update. "Time since" shows the date on 0.8.0. Conditions with "Days since" are evaluated wrongly by 0.8.0: "at least n days" is
always true there. The template "Acknowledge" is protected against this, its bar stays off.
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/14-buttons-and-led.md
title: Keys and LED
hash: 1n3qlpVhefi4EVS2SeGYqA+HJVzXeaxisXopSIHon3Q=
---
# Buttons and LED

[Back to overview](/#/adapters/openepaperlink) | Back: [Examples](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md) | Next: [Pages](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md)

Some labels have buttons, some have an LED. A button press can record the time, toggle a data point and send a message, after which the adapter redraws the label. The LED blinks on command or as long as a condition applies. Both are available from version 0.9.0.

## Requirements

- The label type specifies a button or an LED (`info.hasButton`, `info.hasLed`). Only then does the [label dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog) show the sections **Buttons** and **LED**.
- The access points are connected via WebSocket (default). With polling at intervals, most presses are lost: the AP only remembers a press for a few seconds.
- The label is connected to an AP that is entered in the adapter.

This has been tested with a 2.9-inch label of the M3 series. If buttons or LED on your label behave differently, a [message on GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues) with the type and firmware helps.

## Buttons

![Label dialog, Buttons section](../../../de/docs/images/de/tag-buttons.png)

The label does not report how many buttons it has. The dialog therefore always shows button 1 and 2; additional ones (up to 10, e.g. retrofitted) appear after their first press. Each button has three actions, individually or combined:

| Action             | Effect                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Acknowledge**    | Writes the time of the press to `events.acknowledged`. This is what the [Acknowledge](#vorlage-quittieren) template works with.                               |
| **Set data point** | **Toggle** inverts a switch (for numbers between 0 and the maximum value of the data point, without a maximum value 1). **Write value** writes a fixed value. |
| **Send message**   | Sends a text via a notifier adapter.                                                                                                                          |

**Save buttons** applies the settings. The adapter only writes the data points entered here, and always as a command (`ack: false`).

**Toggle or fixed value?** If the AP's response is lost, the label reports the same press again after about 10 seconds, and the adapter counts it as a second one. "Toggle" then switches back. Where this is a problem, use a fixed value.

### Message

Supported are `telegram`, `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` and `gotify`. You can choose from the instances installed on your system.

- Only `telegram` has been proven in everyday use. The other six have been tested against a replica, not with the real service. Feedback on this is welcome.
- **Recipient:** empty = default of the notifier adapter. For `telegram`, all users of the bot then receive the message. Otherwise, depending on the adapter, users, devices, phone numbers or e-mail addresses; `gotify` does not know any recipient.
- **Placeholders in the text:** `{{tag}}` (name of the label), `{{button}}` (number of the button), `{{time}}`, `{{date}}` and `{{state:<id>}}` (value of a data point). At most 1000 characters.
- **Send test message** sends the message immediately, even before saving.

### The image after the press

After each press, the adapter redraws the assigned layout and sends it if something has changed. This applies to every trigger, including "Command only". Whoever presses the button is standing in front of the label, so note the following:

- The minimum interval and quiet time do not slow this image down.
- It counts toward the daily limit. Once that limit is reached, up to 20 images per day are still sent after a press (instance setting in the **Protection limits** tab). **Images after a press above the daily limit** lowers the value for a single label.
- After that, the image waits until the next day (`events.imageDue`). Acknowledgement, data point and message always run.
- During the "No updates between" time of the AP, the AP draws nothing. The image follows afterwards.
- If sending fails, the adapter retries every 30 minutes, at most eight times and not during the quiet time.

The label fetches the new image at its next check-in. After a press, an M3 (firmware 45) reports back after about 10 seconds, then again at the normal interval. If the image has not reached the AP by then, it takes one normal interval longer. The adapter and the AP cannot bring the check-in forward.

Example, measured twice on an M3 with 2.9" (firmware 45) and two APs: the data point was set a few milliseconds after the press, the image reached the AP after about 3 seconds and appeared on the display after 10 seconds. How long it takes for you depends on the check-in interval of your label, on how long the adapter takes to draw the layout, and on how busy the AP is. This is a measured value, not a guarantee.

### Events in scripts

Every press is recorded under `tags.<MAC>.events` (see [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md#tagsmacevents)). A script reacts as follows:

```js
on({ id: 'openepaperlink.0.tags.<MAC>.events.button1', change: 'ne' }, () => {
    setState('0_userdata.0.licht', true);
});
```

### borders

- Two presses within one second count as one.
- For retrofitted buttons (3 to 10), a second press of the same button only counts after a new image or after about 5 minutes.
- What is pressed while the adapter has no connection to the AP is usually lost.
- If, after an interruption, the adapter finds a press that is older than 5 minutes, it only writes the times and acknowledges. Data point and message are skipped, so that a light does not switch on an hour later.

## Template "Acknowledge"

![Acknowledge template: done and due](../../../de/docs/images/de/examples/acknowledge.png)

When was the plant last watered, the filter changed, the cat fed? The template shows "3 days ago" since the last press and, if desired, a bar **due**.

1. In the **Layouts** tab, use **From library** to copy "Acknowledge" in the size of the label.
2. In the label dialog, assign the layout. The dialog itself sets the parameter **done** (`events.acknowledged` of this label).
   **title** is the heading, **dueDays** is the number of days until "due" (0 = never).
3. Select **On change** as the trigger, then **Save assignment**.
4. Under **Buttons**, enable **Acknowledge** for button 1, then **Save buttons**.

The adapter redraws the text at midnight, or after the quiet hours end if they are active. To add "done yesterday" retroactively, write the time (milliseconds since 1970) into `events.acknowledged`.

**Custom layouts:** The format **Time since** is available for every value element, the condition **Days since** for "Visible if", and for the colors. See [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#zeit-seit).

## LED

![Label dialog, LED section](../../../de/docs/images/de/tag-led.png)

**Color**, **Number of flashes** and **Speed** apply to **Blink now** and to the rule. **Blink now** sends ten cycles, **Stop blinking** ends them. The label picks up an LED command like an image at the next check-in. The adapter sends LED commands and images one after another: while an image is in transit, the LED waits, and vice versa, for at most two minutes.

### Blink while a condition holds

Set the condition as in the layout editor, including several conditions combined with "and" or "or" and with **Days since**. While the condition holds, the LED blinks until it no longer holds.

- **Button press means seen:** The LED then stays off until the condition has stopped holding once and holds again.
- **At most per day (min):** Default 240 minutes, after which blinking stops until midnight.
- **No blinking during the label's quiet hours:** Default on. For a water alarm, turn it off.
- If a state in the condition has no value, nothing blinks and the adapter writes a warning to the log.
- If the adapter fails, the LED stops within roughly 10 minutes at the latest.

The rule sends no images and does not count toward the daily limit. Every blink costs battery: red flashes cost the most, blue and green about half as much.

### Differences between labels

- **M3 labels with firmware 44 or later:** The pattern continues across check-ins and stops by itself after a button press.
- **M3 labels with older firmware:** A pattern only runs until the next check-in. The dialog states the required version.
- **Other labels:** The rule sends short patterns of about two minutes with small gaps. Some do not accept a stop during a pattern and flash one extra time per group.

### LED from scripts

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#0000ff', count: 3, speed: 300, pause: 2000, repeats: 5 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

All fields except `mac` are optional. The same JSON (without `mac`) is accepted by the state `cmd.led`; `{}` blinks with the defaults.

| Field     | Values                                                                     | Default   |
| --------- | -------------------------------------------------------------------------- | --------- |
| `color`   | `#rrggbb` or a list of up to three colors                                  | `#ff0000` |
| `count`   | 1 to 15 flashes per color                                                  | 2         |
| `speed`   | 100 to 1500 ms between flashes                                             | 300       |
| `pause`   | 0 to 25500 ms after each cycle                                             | 3000      |
| `repeats` | 1 to 255 cycles                                                            | 10        |
| `flash`   | 1 to 10 ms per flash; above 3 ms it hardly gets brighter but costs battery | 2         |

The label only supports 256 colors and rounds. The adapter does not offer steady light or endless blinking: if the adapter failed, nobody could stop it.

## NFC

When someone holds a phone to a label with NFC, the adapter writes the time to `events.nfc`. The adapter does not offer writing a link or the credentials of a guest Wi-Fi to the NFC chip: in a test with an M3 label (firmware 45), the link arrived at the label, but it was not written to the chip and success was still reported. A QR code as an [image](/#/docs/adapterref/iobroker.openepaperlink/06-images.md) in the layout serves the same purpose.

## Reverting to an older version

On 0.8.0, layouts, assignments and triggers are kept. Buttons, messages and the LED rule have no function there and apply again after updating once more. On 0.8.0, "Time since" shows the date. On 0.8.0, conditions with "Days since" are evaluated incorrectly: "at least n days" is permanently true there. The "Acknowledge" template, however, is protected, and its bar stays off.
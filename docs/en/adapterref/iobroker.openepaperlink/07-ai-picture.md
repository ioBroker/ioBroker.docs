---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/07-ai-picture.md
title: AI image
hash: qxwgZsO74t+hDbhPL32wVv3CDe6D1qa6stxhB9y5U+w=
---
# AI image

[Back to overview](/#/adapters/openepaperlink) | Back: [Images](/#/docs/adapterref/iobroker.openepaperlink/06-images.md) | Next: [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)

The layout element **AI image** gets its picture from an image AI service: Google Gemini or OpenAI
(**experimental, not tested**). A data point, for example the weather text of the day, selects the prompt via rules.
The image is cropped to the size of the element and, like every image, drawn in the colors of the label (red and
yellow, where the label has them, optionally dithered). A layout with an AI image always goes out as an image.

Without a key nothing is sent, and the area stays white. Every new image costs money in your account with the provider.

## Setup

!["AI image" tab in the instance settings](../../../de/docs/images/de/ai-settings.png)

1. Open the **AI image** tab in the instance settings.
2. Select a **provider** and enter the API key (**Gemini API key** or **OpenAI API key**). The
   image models of Gemini have no free access: the key must belong to a project in Google AI Studio with
   billing enabled.
3. Check the **Gemini model** (default `gemini-3.1-flash-lite-image`), for OpenAI the **OpenAI model** (default
   `gpt-image-2.6-flare`) and **OpenAI quality** (default low), and also **maximum requests to the AI service per day
   (all labels)** (default 6, at most 100).
4. Save. The key is stored encrypted and appears nowhere in plain text.

The daily request limit applies to all labels together and is separate from the battery protection.

> Under [Google's terms](https://ai.google.dev/gemini-api/docs/terms), only people who are at least 18 years old may use the Gemini API, and it may not be used for offerings that are directed at minors or that minors are likely to use.

## Creating an element

![AI image element in the editor with rules and prompt](../../../de/docs/images/de/ai-element.png)

The easiest way is to copy the template **AI weather image with temperature** from the library. Manually: in the editor,
**AI image** in the element bar places the element over the whole label.

- **Template:** "Weather image" (eight ready-made rules) or "Custom prompt".
- **Data point as source:** its value is `{{value}}` and selects the rule.
- **Rules:** The first rule with a word that occurs in the value applies (**words** separated by `|`, comparison in
  lowercase). A rule without words always matches. The template "AI weather image with temperature" contains eight rules
  for weather texts in English and German.
- **Prompt** with placeholders: `{{value}}`, `{{state:<id>}}`, `{{param.<key>}}`, `{{colors}}` and `{{colorsRgb}}` (the
  colors of the label). If the rule names no colors, the adapter appends "Use only <Farben des
  Etiketts>." afterwards always add a fixed note for flat areas without grayscale and gradients.
- **Final prompt** shows the text that would be sent to the service.
- **Generate image now** requests an image immediately, with a cost estimate before the request. It counts against the
  daily limit.

## When a new image is created

The [triggers](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog) of the label determine when something is sent. When sending, the adapter builds the
final prompt:

- If it equals the prompt of the image that this label shows, the image stays and there is no request. Each
  label keeps its own image, even if several labels use the same layout.
- If an image was created for the same prompt after the label received its image (button "Generate image now" or
  sending to another label), the label takes it over without a request. Labels with the same colors and the
  same prompt therefore usually show the same motif.
- An image hidden via **Visible when** never requests anything.
- A new image is only requested for a send that may go out (not above the daily limit of the label),
  with a key, below the daily request limit, and without a block after errors. The preview in the editor never requests anything.
- Without a value from the source data point (or without a source for a prompt with `{{value}}`) there is no prompt and no
  request. Otherwise the last image remains.

**Reuse saved images** (per element, default off):

- **Off:** Every changed prompt costs a new image, even if the weather has occurred before.
- **On:** A known prompt uses its saved image without a request. Recurring weather then costs nothing,
  but the motifs repeat.

## Costs

The adapter shows an estimate (`ai.costToday`, editor); the actual costs are in your account with the provider. Gemini
`gemini-3.1-flash-lite-image`: about 0.03 USD per image (measured 0.034 USD). With the limit of 6 per day, that is at most
about 0.20 USD per day.

## Example: economical like a weather script

1. Copy "AI weather image with temperature" from the library.
2. Assign the weather text of the day (for example `daswetter.0.location_1.ForecastDaily.Day_1.symbol_description`) and the
   temperature.
3. Leave "Reuse saved images" off.
4. Set the trigger of the label to "On schedule" with the cron expression `0 5 * * *`.

The label then gets a new image at most once a day at 05:00, and only if the weather text matches a different rule
(for thunderstorm and unknown weather also for a different text).
Numbers such as the temperature belong in a value field, not in the prompt: every new number would produce a new image.

## Mistake

- A key rejected by the provider blocks the provider until the instance restarts (saving the settings
  restarts it), an exhausted quota until midnight, an unknown model blocks that model until the restart.
  Each of these types triggers at most one ioBroker notification per day (category "AI image needs attention").
- Rate limits block for as long as the provider demands, otherwise 15 minutes; network and server errors and unexpected
  responses 15 minutes.
- A rejected prompt is not requested again on that day. If the provider rejects a request for another reason,
  this prompt is no longer requested until the restart.
- Without a key, the adapter does not query at all; the editor shows this.
- The last image always remains; `ai.lastError` gives the reason, `ai.blockedUntil` the earliest end of a running block (-1: all blocks until the restart). The provider's block names `aiStatus` as `providerBlockedUntil`.

The individual messages are listed in [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md#ki-bild).

## files

The images are stored under `openepaperlink.0/ai/cache/` (above 20 MB the adapter deletes the oldest ones, never one currently being shown), the image shown for each element as `ai/<layout>-<element>.png`. Older adapter versions show this last image as a normal image.

## Data protection

What is sent to the provider and how long it keeps it is described in the chapter [Sentry and Data Protection](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md#ki-bild). In short: the finished prompt with the inserted values, the model, the size, your key and the address of your ioBroker host. Do not insert personal values into prompts.
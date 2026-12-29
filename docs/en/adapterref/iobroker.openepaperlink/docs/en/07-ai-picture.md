---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# AI picture

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Images](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md) | Next: [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)

The layout element **AI picture** gets its image from an image AI service: Google Gemini or OpenAI (**experimental, not
tested**). A state, for example the weather text of the day, chooses the prompt by rules. The image is cropped to the size
of the element and drawn like any image in the colours of the tag (red and yellow where the tag has them, optionally
dithered). A layout with an AI picture always goes as an image.

Without a key nothing is sent, and the area stays white. Every new picture costs money in your account with the provider.

## Setup

![Tab "AI picture" in the instance settings](../../docs/images/en/ai-settings.png)

1. In the instance settings, open the tab **AI picture**.
2. Choose the **Provider** and enter the API key (**Gemini API key** or **OpenAI API key**). The image models of Gemini
   have no free access: the key must belong to a project in Google AI Studio with billing.
3. Check the **Gemini model** (default `gemini-3.1-flash-lite-image`), for OpenAI the **OpenAI model** (default
   `gpt-image-2.6-flare`) and **OpenAI quality** (default low), and **Requests to the AI service per day at most (all
   tags)** (default 6, at most 100).
4. Save. The key is stored encrypted and appears nowhere in plain text.

The daily limit of requests applies to all tags together and is separate from the battery protection.

> By the [terms of Google](https://ai.google.dev/gemini-api/docs/terms) only persons of 18 years or older may use the Gemini API, and
> not for services that are directed towards minors or are likely to be used by them.

## Create the element

![AI picture element in the editor with rules and prompt](../../docs/images/en/ai-element.png)

The easiest way is to copy the template **AI weather picture with temperature** from the library. By hand: in the editor,
**AI picture** in the element bar puts the element over the whole tag.

- **Template:** "Weather picture" (eight ready-made rules) or "Own prompt".
- **Source data point:** its value is `{{value}}` and chooses the rule.
- **Rules:** the first rule with a word that occurs in the value applies (**Words** separated by `|`, compared in
  lowercase). A rule without words always matches. The template "AI weather picture with temperature" has eight rules for
  weather texts in English and German.
- **Prompt** with placeholders: `{{value}}`, `{{state:<id>}}`, `{{param.<key>}}`, `{{colors}}` and `{{colorsRgb}}` (the
  colours of the tag). If the rule names no colours, the adapter appends "Use only <colours of the tag>."; after that
  it always appends a fixed hint for flat areas without grey tones and gradients.
- **Finished prompt** shows the text that would go to the service.
- **Generate picture now** requests a picture at once, with a cost estimate before the request. It counts against the
  daily limit.

## When a new picture is made

The [triggers](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog) of the tag decide when something is sent. When sending, the adapter builds the
finished prompt:

- If it equals the prompt of the picture that this tag shows, the picture stays and there is no request. Every tag keeps
  its own picture, even if several tags use the same layout.
- If a picture was made for the same prompt after the tag got its picture (button "Generate picture now" or a send to
  another tag), the tag takes it without a request. Tags with the same colours and the same prompt therefore mostly show
  the same motif.
- A picture hidden by **Visible if** never makes a request.
- A new picture is requested only for a send that may go out (not above the daily limit of the tag), with a key, under
  the daily limit of requests and without a block after errors. The preview in the editor never makes a request.
- Without a value of the source state (or without a source for a prompt with `{{value}}`), there is no prompt and no
  request. Otherwise the last picture stays.

**Reuse stored pictures** (per element, default off):

- **Off:** every changed prompt costs a new picture, even for weather that has occurred before.
- **On:** a known prompt takes its stored picture without a request. Recurring weather then costs nothing, but the motifs
  repeat.

## Costs

The adapter shows an estimate (`ai.costToday`, editor). The real costs are in your account with the provider. Gemini
`gemini-3.1-flash-lite-image`: about 0.03 USD per picture (measured 0.034 USD). With the limit of 6 per day, that is at
most about 0.20 USD per day.

## Example: economical like a weather script

1. Copy "AI weather picture with temperature" from the library.
2. Assign the weather text of the day (for example `daswetter.0.location_1.ForecastDaily.Day_1.symbol_description`) and
   the temperature.
3. Leave "Reuse stored pictures" off.
4. Set the trigger of the tag to "In an interval" with the cron expression `0 5 * * *`.

The tag then gets a new picture at most once a day at 05:00, and only if the weather text hits a different rule
(for thunderstorm and unknown weather also with a different text). Numbers such as the
temperature belong in a value field, not in the prompt: every new number would give a new picture.

## Errors

- A key rejected by the provider blocks the provider until the instance restarts (saving the settings restarts it), an
  exhausted quota until midnight, an unknown model blocks this model until the restart. Each of these kinds triggers an
  ioBroker notification at most once a day (category "AI picture needs attention").
- Rate limits block for as long as the provider demands, otherwise 15 minutes. Network and server errors and unexpected
  answers block for 15 minutes.
- A rejected prompt is not requested again on that day. If the provider refuses a request for another reason, this
  prompt is not requested again until the restart.
- Without a key, the adapter does not request at all. The editor shows this.
- The last picture stays in every case. `ai.lastError` names the reason, `ai.blockedUntil` the earliest end of a running
  block (-1: all blocks until the restart). `aiStatus` gives the block of the provider as `providerBlockedUntil`.

The individual messages are in [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md#ai-picture).

## Files

The pictures are in `openepaperlink.0/ai/cache/` (above 20 MB the adapter deletes the oldest, never one that is currently
shown), the shown picture per element as
`ai/<layout>-<element>.png`. Older adapter versions show this last picture as a normal image.

## Privacy

What goes to the provider and how long it keeps it is in the chapter [Sentry and privacy](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md#ai-picture).
In short: the finished prompt with the inserted values, model, size, your key and the address of your ioBroker host. Do not
put personal values into prompts.
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md
title: Sentry and Data Protection
hash: wXqwIveeDH/wehV9P5aRx6K60ELdgYKPybvUZwuhEGY=
---
# Sentry and privacy

[Back to overview](/#/adapters/openepaperlink) | Back: [Script interface](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md) | Next:
[Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md)

Normally the adapter only communicates with your access points on the local network. Data leaves the network in only three
places: error reports (Sentry), the firmware check (GitHub, default off) and the AI image (default without a key, so off).

## Error reports (Sentry)

From version 0.1.9 onward, the adapter reports crashes and unexpected program errors to the developers via the Sentry plugin of ioBroker. It never reports expected states: an access point that is missing or restarts, radio silence, network errors and timeouts, write locks, and errors in your layouts or inputs. These remain in the log, in `health.*` and in the messages.

- **Sent:** error type, the error message with placeholders instead of values, the error lines in the adapter's code, the versions of the adapter, js-controller and Node.js, the operating system, the type of installation (npm, GitHub, URL or file, without path), the anonymous installation ID of ioBroker and, together with an error report, whether the current run crashed (Sentry session).
- **Not sent:** IP and MAC addresses, host names, data point IDs, file paths, names and contents of the labels, images, the log. The adapter removes them before sending; the Sentry project additionally discards IP addresses.
- **Limit:** each instance sends the same error at most once a day, and at most 3 reports per hour and 10 per day in total.

### Switch off

- **For this instance:** `iobroker plugin disable sentry --instance openepaperlink.0` or the Sentry symbol of the instance in the admin.
- **For the entire system:** in the system settings, set the diagnostic data (statistics) to "none"; then no adapter reports anything anymore.
- After a change, restart the instance. If the plugin was off at a start, you can turn it back on with `iobroker plugin enable sentry --instance openepaperlink.0`.

More about the plugin: [Documentation of the Sentry plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry).

## Firmware check (GitHub)

Only with the switch **Notice of new firmware (GitHub)** in the **Monitoring** tab (default off): once a day, three requests to GitHub without credentials. GitHub sees the address of your host in the process. Nothing is sent about your devices. See [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#hinweis-auf-neue-firmware).

## AI image

Only with an API key in the **AI image** tab. The finished prompt (the rule text with the values of the states inserted), model, size, your API key and, as with every web request, the address of your ioBroker host are sent to the provider. No images, no addresses of labels or access points. Do not insert personal values into prompts.

- **OpenAI:** API data is not used for training; it is kept for up to 30 days for abuse monitoring; the 2.6 models run only in the USA.
- **Google Gemini:** data from paid use is not used to improve products; prompts and images are kept for 55 days for abuse monitoring, flagged content can be read by authorized staff; Google logs usage data including IP addresses. In the EEA, Switzerland and the United Kingdom, the rules for paid services apply to every use. According to Google's terms, the Gemini API is intended for professional or business purposes, not for consumers (note, not legal advice). Gemini images carry an invisible SynthID watermark.

The key is stored encrypted in the instance and does not appear in the log, in `ai.lastError` or in the response of `aiStatus`.

## Stored locally

- Layouts as JSON files in `openepaperlink.0.layouts`, uploaded images in `openepaperlink.0.images`, preview images in `openepaperlink.0.previews`, AI images in `openepaperlink.0/ai/`.
- WLAN codes are hidden in the preview images. Where the password would otherwise appear, the [QR code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wo-das-passwort-steht) is described.
- An exported layout contains no state IDs, no image paths and no WLAN password (see [Export and import](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)).
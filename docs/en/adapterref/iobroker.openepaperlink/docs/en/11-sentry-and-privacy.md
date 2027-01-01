---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Sentry and privacy

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Script interface](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md) | Next:
[Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md)

Normally the adapter talks only to your access points in the local network. Data goes outside in only three places: error
reports (Sentry), the firmware check (GitHub, default off) and the AI picture (default without a key, so off).

## Error reports (Sentry)

From version 0.1.9, the adapter reports crashes and unexpected program errors to the developers through the Sentry plugin
of ioBroker. It never reports expected states: an access point that is missing or restarting, radio silence, network
errors and timeouts, write blocks and errors in your layouts or inputs. They stay in the log, in `health.*` and in the
notifications.

- **Sent:** error type, the error message with placeholders instead of values, the error lines in the code of the adapter,
  versions of adapter, js-controller and Node.js, operating system, kind of installation (npm, GitHub, URL or file,
  without path), the anonymous installation ID of ioBroker and, together with an error report, whether the current run
  has crashed (Sentry session).
- **Not sent:** IP and MAC addresses, host names, state IDs, file paths, names and contents of the tags, images, the log.
  The adapter removes them before sending, and the Sentry project also discards IP addresses.
- **Limit:** every instance sends the same error at most once a day, and in total at most 3 reports per hour and 10 per
  day.

### Switch off

- **For this instance:** `iobroker plugin disable sentry --instance openepaperlink.0` or the Sentry icon of the instance
  in the admin.
- **For the whole system:** in the system settings, set the diagnostic data (statistics) to "none". Then no adapter
  reports anything.
- After a change, restart the instance. If the plugin was off at a start, you switch it on again with
  `iobroker plugin enable sentry --instance openepaperlink.0`.

More about the plugin: [documentation of the Sentry plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry).

## Firmware check (GitHub)

Only with the switch **Hint on new firmware (GitHub)** in the tab **Monitoring** (default off): three requests a day to
GitHub without credentials. GitHub sees the address of your host. Nothing about your devices is sent. See
[Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#hint-on-new-firmware).

## AI picture

Only with an API key in the tab **AI picture**. The provider gets the finished prompt (the rule text with the inserted
values of the states), model, size, your API key and, as with every web request, the address of your ioBroker host. No
images, no addresses of tags or access points. Do not put personal values into prompts.

- **OpenAI:** API data is not used for training. It is kept for up to 30 days for abuse monitoring. The 2.6 models run only
  in the USA.
- **Google Gemini:** data from paid use is not used to improve products. Prompts and images are kept for 55 days for abuse
  monitoring, and flagged content can be read by authorised staff. Google logs usage data including IP addresses. In the
  EEA, Switzerland and the United Kingdom, the rules of paid services apply to every use. According to the terms of Google,
  the Gemini API is meant for professional or business purposes, not for consumers (a hint, not legal advice). Gemini
  images carry an invisible SynthID watermark.

The key is stored encrypted in the instance and appears neither in the log, nor in `ai.lastError`, nor in the answer of
`aiStatus`.

## Stored locally

- Layouts as JSON files in `openepaperlink.0.layouts`, uploaded images in `openepaperlink.0.images`, preview images in
  `openepaperlink.0.previews`, AI pictures in `openepaperlink.0/ai/`.
- Wi-Fi codes are covered in the preview images. [QR code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#where-the-password-is) says where else the password is.
- An exported layout contains no state IDs, no image paths and no Wi-Fi password (see [Export and import](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)).
---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Requirements

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Next: [Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)

## ioBroker

| Part | Minimum |
|---|---|
| js-controller | 6.0.11 |
| Admin | 7.6.20 |
| Node.js | 22 |

You set up the adapter in the instance settings of the admin. There is no separate tab in the menu.

## Access point

- One or more [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) access points (AP) with firmware 2.85
  or later. The adapter is tested with 2.85 and 3.01.
- The ioBroker host must be able to reach the AP over the network (HTTP and WebSocket, normally port 80). To search for
  access points, the adapter sends a UDP request (port 16033, broadcast and multicast) into the local network. If the AP
  is in another network, or if ioBroker runs in a container without host network, you enter its address by hand.
- Pixel fonts in the JSON transfer need firmware 3.01 or later, and the TinyTTF text layout needs firmware 2.95 or
  later. With older firmware, such layouts go as an image (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).

## Tags

All tags that an AP knows appear in the adapter. You pair them at the AP as usual. The adapter does not pair tags.

## What the adapter does not do

- It does not install firmware, neither on APs nor on tags. If you want, it only tells you that a newer one exists (see
  [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)).
- It does not replace the web interface of the AP. You change settings that the adapter does not know there.

## Optional

- **AI picture:** an API key from Google Gemini (project with billing) or OpenAI (experimental, not tested). See
  [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md).
- **Charts from the history:** an instance of `history`, `sql` or `influxdb` that records the state.
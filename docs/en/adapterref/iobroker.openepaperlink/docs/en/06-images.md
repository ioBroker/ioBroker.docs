---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Images

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md) | Next: [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)

The layout element **Image** draws a PNG or JPEG file from the ioBroker file storage, for example a logo, a symbol or a
background.

![Image element with "Upload picture", "Fit" and "Nearest colour of the tag, no dot pattern"](../../docs/images/en/image-upload.png)

## Insert an image

1. In the editor, click **Image** under **Elements**.
2. In the properties, press **Upload picture** and choose a file from your computer (PNG or JPEG, at most 2 MB and 2048
   pixels per side). The adapter stores it under `openepaperlink.0.images/uploads/` and fills in **Adapter (file
   storage)** and **Path**. An existing file is never replaced. If the name is the same, the new file gets a number.
3. Set position and size with X, Y, Width and Height or with the mouse.
4. Save.

Instead of uploading, you can also enter adapter and path by hand. Allowed are files of the adapter (`openepaperlink.0`,
`openepaperlink.0.images`), from `0_userdata.0` and from the VIS adapters (`vis`, `vis-2`). The adapter rejects other
storages with a warning in the log. The path may contain only letters without umlauts, digits, `_`, `-`, `.`, `/` and
spaces, and must end in `.png`, `.jpg` or `.jpeg`. Files entered by hand also may be at most 2 MB and 2048 pixels per
side. The adapter does not draw larger ones (only a hint at level `debug`).

## Background

For a background image, set the element to X 0, Y 0 in the size of the tag and move it all the way down in the layer
list. Texts and values above it stay readable if the image is light at those places.

## Fit

**Fit** decides how the image fills its area:

| Fit | Effect |
|---|---|
| Stretch (distorts) | The image fills the area exactly, the aspect ratio is lost. |
| Whole picture, keep proportions | The whole image is visible and centred, with space left at the edges. |
| Fill the box, crop | The image fills the area, the overhang is cut off in the middle. |

## Colours

An e-paper tag knows only a few colours: black and white, and depending on the model also red or yellow. The adapter
converts the image into these colours:

- With no further setting: red and yellow where the tag has them, otherwise black or white by the **Threshold (0 to
  255)** of the brightness.
- **Dithering (grey tones as a dot pattern):** mixes the colours of the tag as a dot pattern. Good for photos.
- **Nearest colour of the tag, no dot pattern:** takes the most similar colour of the tag for each pixel. Good for logos
  and graphics with flat colours. If both checkboxes are set, dithering applies.
- Transparent areas of a PNG stay free. Elements below show through. Good for logos over a background.

The preview in the editor shows the result for the chosen target tag.

## Transfer

A layout with an Image element always goes as an image (red traffic light), because the AP cannot draw image files into a
JSON layout. The adapter then renders the whole tag and sends it as a JPEG.
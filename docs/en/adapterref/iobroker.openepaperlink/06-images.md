---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/06-images.md
title: Images
hash: v7N8pkixirz5fRAXuTa681/6O8fnh4sy0+0vX1QQoRo=
---
# Images

[Back to overview](/#/adapters/openepaperlink) | Back: [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md) | Next: [AI image](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md)

The layout element **Image** draws a PNG or JPEG file from the ioBroker file storage, such as a logo, an
icon or a background.

![Image element with "Upload image", "Adjustment" and "Nearest color"](../../../de/docs/images/de/image-upload.png)

## Inserting an image

1. In the editor, click **Elements** and then **Image**.
2. In the properties, press **Upload image** and choose a file from your computer (PNG or JPEG, at most
   2 MB and 2048 pixels per side). The adapter stores it under `openepaperlink.0.images/uploads/` and fills in
   **Adapter (file storage)** and **Path**. An existing file is never replaced; if the name is the same, the
   new one gets a number.
3. Set position and size with X, Y, Width and Height, or use the mouse.
4. Save.

Instead of uploading, you can also enter the adapter and path manually. Allowed are files of the adapter
(`openepaperlink.0`, `openepaperlink.0.images`), from `0_userdata.0` and from the VIS adapters (`vis`, `vis-2`). Other
storage locations are rejected by the adapter with a warning in the log. The path may only contain letters without umlauts, digits, `_`, `-`,
`.`, `/` and spaces, and must end in `.png`, `.jpg` or `.jpeg`. Files entered manually
may also be at most 2 MB and 2048 pixels per side; larger ones are not drawn by the adapter (only a note at level
`debug`).

## Background

For a background image, set the element to X 0, Y 0 with the size of the label and move it all the way down in the layer
list. Texts and values above it remain readable if the image is light at those points.

## Adjustment

**Adjustment** determines how the image fills its area:

| Adjustment                     | Effect                                                               |
| ------------------------------ | -------------------------------------------------------------------- |
| Stretch (distorted)            | The image fills the area exactly, the aspect ratio is lost.          |
| Whole image, keep aspect ratio | The whole image is visible and centered, leaving space at the edges. |
| Fill area, crop                | The image fills the area, and the excess is cropped from the center. |

## Colors

An e-paper label knows only a few colors: black and white, depending on the model also red or yellow. The adapter converts the image into these colors:

- Without further settings: red and yellow where the label has them, otherwise black or white according to the **threshold
  (0 to 255)** of the brightness.
- **Dithering (grayscales as a dot pattern):** mixes the colors of the label as a dot pattern. Good for photos.
- **Nearest color of the label, without dot pattern:** takes for each pixel the most similar color of the label. Good for logos
  and graphics with flat colors. If both checkboxes are set, dithering applies.
- Transparent areas of a PNG remain free; elements below shine through. Good for logos over a background.

The preview in the editor shows the result for the selected target label.

## Away

A layout with an image element always goes as an image (traffic light red), because the AP cannot draw image files into a JSON layout. The adapter then renders the whole label and sends it as a JPEG.
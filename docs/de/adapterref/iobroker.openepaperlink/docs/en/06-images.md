---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/06-images.md
title: Bilder
hash: mL3i1r5iTIx2NPfsXPyARsVncLhaKkclosm7Vb7F0fs=
---
# Bilder

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Zurück: [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md) | Weiter: [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)

Das Layout-Element **Bild** zeichnet eine PNG- oder JPEG-Datei aus dem Dateispeicher von ioBroker, zum Beispiel ein Logo, ein Symbol oder einen Hintergrund.

![Bild-Element mit "Bild hochladen", "Anpassen" und "Nächstgelegene Farbe des Tags, kein Punktmuster"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/image-upload.png)

## Bild einfügen

1. Klicken Sie im Editor unter **Elemente** auf **Bild**.
2. Drücken Sie in den Eigenschaften auf **Bild hochladen** und wählen Sie eine Datei von Ihrem Computer aus (PNG oder JPEG, höchstens 2 MB und 2048 Pixel pro Seite). Der Adapter speichert sie unter `openepaperlink.0.images/uploads/` und trägt **Adapter (Dateispeicher)** und **Pfad** automatisch ein. Eine vorhandene Datei wird nie ersetzt. Ist der Name identisch, erhält die neue Datei eine Nummer.
3. Legen Sie Position und Größe mit X, Y, Breite und Höhe fest oder verwenden Sie die Maus.
4. Speichern.

Statt eines Uploads können Sie Adapter und Pfad auch von Hand eingeben. Erlaubt sind Dateien des Adapters (`openepaperlink.0`, `openepaperlink.0.images`), von `0_userdata.0` sowie aus den VIS-Adaptern (`vis`, `vis-2`). Der Adapter weist andere Speicher mit einer Warnung im Log ab. Der Pfad darf nur Buchstaben ohne Umlaute, Ziffern, `_`, `-`, `.`, `/` und Leerzeichen enthalten und muss mit `.png`, `.jpg` oder `.jpeg` enden. Von Hand eingegebene Dateien dürfen ebenfalls höchstens 2 MB groß sein und 2048 Pixel pro Seite haben. Größere zeichnet der Adapter nicht (nur ein Hinweis auf der Stufe `debug`).

## Hintergrund

Für ein Hintergrundbild setzen Sie das Element auf X 0, Y 0 in der Größe des Tags und verschieben es in der Ebenenliste ganz nach unten. Texte und Werte darüber bleiben lesbar, wenn das Bild an diesen Stellen hell ist.

## Anpassen

**Anpassen** legt fest, wie das Bild seinen Bereich ausfüllt:

| Anpassen                              | Wirkung                                                                                |
| ------------------------------------- | -------------------------------------------------------------------------------------- |
| Strecken (verzerrt)                   | Das Bild füllt den Bereich genau aus, das Seitenverhältnis geht verloren.              |
| Ganzes Bild, Proportionen beibehalten | Das ganze Bild ist sichtbar und zentriert, an den Rändern bleibt Platz.                |
| Box füllen, zuschneiden               | Das Bild füllt den Bereich aus, der überstehende Teil wird in der Mitte abgeschnitten. |

## Farben

Ein E-Paper-Tag kennt nur wenige Farben: Schwarz und Weiß sowie je nach Modell auch Rot oder Gelb. Der Adapter wandelt das Bild in diese Farben um:

- Ohne weitere Einstellung: Rot und Gelb dort, wo das Tag sie hat, sonst Schwarz oder Weiß anhand des **Schwellenwerts (0 bis 255)** der Helligkeit.
- **Dithering (Graustufen als Punktmuster):** mischt die Farben des Tags als Punktmuster. Gut für Fotos.
- **Nächstgelegene Farbe des Tags, kein Punktmuster:** wählt für jeden Pixel die ähnlichste Farbe des Tags. Gut für Logos und Grafiken mit flachen Farben. Sind beide Kästchen aktiviert, wird Dithering angewendet.
- Transparente Bereiche eines PNG bleiben frei. Darunterliegende Elemente scheinen durch. Gut für Logos über einem Hintergrund.

Die Vorschau im Editor zeigt das Ergebnis für das gewählte Ziel-Tag.

## Übertragung

Ein Layout mit einem Bild-Element wird immer als Bild übertragen (rote Ampel), da der AP Bilddateien nicht in ein JSON-Layout zeichnen kann. Der Adapter rendert dann das ganze Tag und sendet es als JPEG.
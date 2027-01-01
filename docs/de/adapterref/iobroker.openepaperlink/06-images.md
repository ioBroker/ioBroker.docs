---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Bilder

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md) | Weiter: [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md)

Das Layout-Element **Bild** zeichnet eine PNG- oder JPEG-Datei aus der Dateiablage von ioBroker, etwa ein Logo, ein
Symbol oder einen Hintergrund.

![Bild-Element mit "Bild hochladen", "Anpassung" und "Nächste Farbe"](../../docs/images/de/image-upload.png)

## Bild einfügen

1. Im Editor unter **Elemente** auf **Bild** klicken.
2. In den Eigenschaften **Bild hochladen** drücken und eine Datei von deinem Rechner wählen (PNG oder JPEG, höchstens
   2 MB und 2048 Pixel je Seite). Der Adapter legt sie unter `openepaperlink.0.images/uploads/` ab und trägt
   **Adapter (Dateispeicher)** und **Pfad** ein. Eine vorhandene Datei wird nie ersetzt; bei gleichem Namen bekommt die
   neue eine Nummer.
3. Position und Größe mit X, Y, Breite und Höhe oder mit der Maus einstellen.
4. Speichern.

Statt hochzuladen kannst du Adapter und Pfad auch von Hand eintragen. Erlaubt sind Dateien des Adapters
(`openepaperlink.0`, `openepaperlink.0.images`), aus `0_userdata.0` und aus den VIS-Adaptern (`vis`, `vis-2`). Andere
Ablagen lehnt der Adapter mit einer Warnung im Log ab. Der Pfad darf nur Buchstaben ohne Umlaute, Ziffern, `_`, `-`,
`.`, `/` und Leerzeichen enthalten und muss auf `.png`, `.jpg` oder `.jpeg` enden. Auch von Hand eingetragene Dateien
dürfen höchstens 2 MB und 2048 Pixel je Seite haben; größere zeichnet der Adapter nicht (nur ein Hinweis auf Stufe
`debug`).

## Hintergrund

Für ein Hintergrundbild setzt du das Element auf X 0, Y 0 in der Größe des Etiketts und schiebst es in der Ebenenliste
ganz nach unten. Texte und Werte darüber bleiben lesbar, wenn das Bild an diesen Stellen hell ist.

## Anpassung

**Anpassung** bestimmt, wie das Bild seine Fläche füllt:

| Anpassung | Wirkung |
|---|---|
| Strecken (verzerrt) | Das Bild füllt die Fläche genau, das Seitenverhältnis geht verloren. |
| Ganzes Bild, Seitenverhältnis behalten | Das ganze Bild ist sichtbar und mittig, an den Rändern bleibt Platz. |
| Fläche füllen, zuschneiden | Das Bild füllt die Fläche, der Überstand wird mittig abgeschnitten. |

## Farben

Ein E-Paper-Etikett kennt nur wenige Farben: Schwarz und Weiß, je nach Modell dazu Rot oder Gelb. Der Adapter rechnet
das Bild in diese Farben um:

- Ohne weitere Einstellung: Rot und Gelb, wo das Etikett sie hat, sonst Schwarz oder Weiß über den **Schwellwert
  (0 bis 255)** der Helligkeit.
- **Rasterung (Grautöne als Punktmuster):** mischt die Farben des Etiketts als Punktmuster. Gut für Fotos.
- **Nächste Farbe des Etiketts, ohne Punktmuster:** nimmt je Bildpunkt die ähnlichste Farbe des Etiketts. Gut für Logos
  und Grafiken mit flachen Farben. Sind beide Haken gesetzt, gilt die Rasterung.
- Durchsichtige Stellen eines PNG bleiben frei; Elemente darunter scheinen durch. Gut für Logos über einem Hintergrund.

Die Vorschau im Editor zeigt das Ergebnis für das gewählte Ziel-Etikett.

## Weg

Ein Layout mit Bild-Element geht immer als Bild (Ampel rot), denn der AP kann keine Bilddateien in ein JSON-Layout
zeichnen. Der Adapter rendert dann das ganze Etikett und sendet es als JPEG.
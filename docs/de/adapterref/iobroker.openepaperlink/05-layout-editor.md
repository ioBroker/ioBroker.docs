---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Layout-Editor und Bibliothek

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md) | Weiter: [Bilder](/#/docs/adapterref/iobroker.openepaperlink/06-images.md)

Ein Layout beschreibt, was ein Etikett zeigt: Texte, Werte aus Datenpunkten, Formen, Symbole, Bilder und Kurven. Du
gestaltest es im Reiter **Layouts** der Instanzeinstellungen. Gespeichert wird jedes Layout als JSON-Datei in der
Dateiablage `openepaperlink.0.layouts`. Die Layout-Dateien siehst du im Admin im Reiter **Dateien**. Im Reiter
**Objekte** erscheint `openepaperlink.0.layouts` nur als Ordner ohne Wert; das ist kein Fehler.

![Layout-Editor mit gewähltem Text-Element](../../docs/images/de/editor.png)

Das Bild stammt aus einer Testumgebung mit anderen Grenzen für den JSON-Weg.

## Aufbau

- **Links, Layouts:** alle gespeicherten Layouts mit ID und Größe. **Neu** legt ein leeres Layout an (Name, ID, Größe
  des Etiketts). Je Layout gibt es **Kopieren** und **Löschen**. Ein Layout, das Etiketten benutzen, lässt sich nur nach
  Rückfrage löschen; diese Etiketten behalten ihr Bild, lassen sich aber nicht mehr neu rendern.
- Darunter **Aus Bibliothek**, **Aus VIS importieren**, **Exportieren** und **Importieren**, dann die **Kacheln** und
  **Elemente** zum Hinzufügen.
- **Mitte:** die Vorschau in Originalgröße, gerendert vom Adapter, darunter **Größe und Weg**.
- **Rechts, Ebenen:** alle Elemente von oben nach unten, mit Knöpfen zum Verschieben (eine Ebene oder ganz nach
  oben/unten), waagrecht Zentrieren, Duplizieren, Gruppieren und Auflösen, Sperren und Löschen.
  Der Punkt vor jedem Element zeigt, ob es als JSON geht (grün) oder das Layout zum Bild macht (rot). Darunter die
  Eigenschaften des gewählten Elements.
- **Oben:** **Speichern**, Rückgängig und Wiederholen, **Zoom** (1x bis 4x), **Einrasten** mit **Raster**,
  **Testwerte**/**Live-Werte**, **Ziel-Etikett**, **Ans Etikett senden** und **Vollbild**.

Elemente verschiebst du mit der Maus oder über X und Y in den Eigenschaften; die Griffe am Rand ändern die Größe. Mit
gedrückter Umschalttaste wählst du mehrere Elemente.

Ungespeicherte Änderungen bleiben als Entwurf erhalten, bis die Seite neu geladen wird. Hat jemand das Layout
inzwischen anders gespeichert, speichert der Editor nicht und meldet die Versionen.

## Kacheln und Elemente

**Kacheln** sind fertige Gruppen: Kopfzeile, 1 Feld, 2 Felder, 4 Felder, Wert mit Trend, Füllstand und Kurve.

**Elemente:**

| Element | Wofür |
|---|---|
| Text | Fester Text oder Text aus einem Datenpunkt, mit Schrift, Größe, Farbe, Ausrichtung, Kürzen mit Auslassungspunkten |
| Wert | Wert eines Datenpunkts mit Nachkommastellen, Faktor, Präfix, Einheit, Ersatztext; Datum und Uhrzeit mit Datumsformat |
| Kasten | Rechteck mit Füllung, Rand und Eckenradius |
| Linie, Kreis, Polygon | Formen |
| Symbol | Symbol aus Material Design Icons oder Weather Icons, siehe [Symbolauswahl](#symbolauswahl) |
| Trend | Pfeil nach Vergleich mit dem Vorwert oder dem Verlauf |
| Füllstand | Balken zwischen Minimum und Maximum |
| Bild | PNG oder JPEG aus der Dateiablage (siehe [Bilder](/#/docs/adapterref/iobroker.openepaperlink/06-images.md)) |
| KI-Bild | Bild von einem KI-Dienst (siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md)) |
| QR-Code | WLAN-Zugang, Link oder Text als Code zum Scannen (siehe [QR-Code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md)) |
| Kurve | Verlauf eines oder mehrerer Datenpunkte aus `history`, `influxdb` oder `sql` |

### Symbolauswahl

![Dialog "Symbol wählen" mit der Gruppe "Tiere"](../../docs/images/de/symbol-picker.png)

Ein Klick auf das Symbol in den Eigenschaften öffnet die Auswahl: 746 Material Design Icons (seit 0.10.0, vorher 173) und
die Weather Icons, geordnet nach Gruppen wie Haus und Räume, Haushalt und Müll oder Tiere. Die Suche findet deutsche und
englische Wörter ("Katze" und "cat" zeigen dasselbe Symbol, "Müll" geht auch als "muell").

Welche Symbolschrift nötig ist, bestimmt der Adapter selbst und zeigt sie unter dem Symbol. Ein Symbol und seine Varianten
teilen sich eine Schrift: Mit Varianten sind deshalb nur Symbole derselben Art (Material Design Icons oder Weather Icons)
wählbar. Kommt der Name eines Symbols aus einem Parameter, legst du die Symbolschrift selbst fest: Sie bestimmt, welche
Namen der Parameter haben darf.

### Datenpunkte binden

Bei Wert und Füllstand wählst du als **Quelle** "Datenpunkt" und dann die ID über den Auswahlknopf. Trend hat das
Datenpunktfeld direkt, eine Kurve eines je Reihe. In einen Text setzt **Datenpunkt einfügen** den Platzhalter
`{{state:<id>}}`.
**Wert** bestimmt, was gezeigt wird: der Wert, "Aktualisiert (ts)" oder "Geändert (lc)" (Zeitstempel, mit
**Datumsformat**). Fehlt ein
Datenpunkt oder hat er keinen Wert, zeigt das Element den Ersatztext und der Adapter schreibt einen Hinweis in
`content.warning` des Etiketts.

### Zeit seit

Zeigt ein Wert einen Zeitpunkt (Zeitstempel in Millisekunden, Datumstext, "Aktualisiert" oder "Geändert"), macht das Format **Zeit
seit** daraus einen Text in der Systemsprache. Ab Version 0.9.0:

| Auswahl | Anzeige |
|---|---|
| **In Tagen** | heute, gestern, vor 3 Tagen; wechselt um Mitternacht |
| **In Stunden** | vor 5 Stunden, unter einer Stunde die Uhrzeit |
| **Am ersten Tag in Stunden, dann in Tagen** | beides nacheinander |

Die Sprachen sind die der [Vorlagentexte](#sprache-der-vorlagentexte), sonst Englisch. Beim Auslöser "Bei Änderung" zeichnet der
Adapter das Etikett neu, sobald sich der Text ändert, mit Rücksicht auf Mindestabstand, Ruhezeit und Tagesgrenze. Versionen bis
0.8.0 zeigen stattdessen das Datum.

### Farbe nach Bedingung und Sichtbarkeit

- **Farbe nach Bedingung** und **Farbe nach eigenem Wert** färben ein Element je nach Wert, zum Beispiel rot über einem
  Schwellwert.
- **Sichtbar wenn** blendet ein Element nur bei erfüllten Bedingungen ein ("Alle (und)" oder "Eine davon (oder)").
- **Tage seit** vergleicht die Kalendertage seit einem Zeitpunkt, zum Beispiel "Tage seit >= 7" für "seit einer Woche nicht
  erledigt". Versionen bis 0.8.0 vergleichen dort den Zeitstempel selbst; die Bedingung ist dann meist wahr.

## Testwerte, Live-Werte und Ziel-Etikett

Der Editor startet mit **Live-Werten**. Deine Wahl bleibt beim Wechsel zwischen Layouts erhalten; öffnest du den Editor
neu, startet er wieder mit Live-Werten. Für Vorlagen ohne erreichbare Datenpunkte, etwa frisch aus der Bibliothek,
schaltest du auf **Testwerte**; sonst zeigt die Vorschau Hinweise zu fehlenden Datenpunkten.

- **Testwerte:** Die Vorschau nimmt Werte, die du unter den Eigenschaften im Bereich "Testwerte" einträgst, oder die
  Testwerte einer Vorlage aus der Bibliothek. Datenpunkte zeigen dann als Zeitstempel den 01.01.1970.
- **Live-Werte:** Die Vorschau liest die echten Datenpunkte. Parameter (`param.*`) nehmen weiter ihre Testwerte.
- **Ziel-Etikett:** Größe, Farben und Firmware des Etiketts und seines zeichnenden AP bestimmen die Vorschau und die
  Ampel. Ohne Ziel-Etikett lassen sich manche Grenzen nicht prüfen.
- **Ans Etikett senden** sendet die gespeicherte Fassung des Layouts sofort an das Ziel-Etikett, auch wenn sich nichts
  geändert hat. Parameter nehmen dabei ihre Vorgaben; die Parameter aus der Zuweisung des Etiketts gelten hier nicht.
  Die Sendung zählt gegen die Tagesgrenze. Die Zuweisung des Etiketts bleibt: Die nächste Sendung des zugewiesenen
  Layouts überschreibt das Probebild. Hat ein Parameter keine Vorgabe, scheitert die Sendung.

## Größe und Weg

Ein Layout erreicht das Etikett auf einem von zwei Wegen:

- **JSON:** Der Adapter sendet eine Beschreibung, die der AP selbst zeichnet. Klein, schnell, schont den AP-Speicher.
- **Bild:** Der Adapter zeichnet das Etikett selbst und sendet ein JPEG in der Größe des Etiketts. Geht immer, ist
  aber größer.

Der Bereich **Größe und Weg** zeigt den Weg, die Größe als JSON, die Zahl der Elemente, die geschätzte Renderzeit am AP
und die Größe des JPEG. Die Ampel davor:

- **Grün:** geht als JSON.
- **Gelb:** geht als JSON, aber eine Farbe ist keine Farbe des Etiketts; der AP rastert sie.
- **Rot:** geht als Bild. Der Grund steht in der Zeile **Weg**, zum Beispiel ein Bild-Element, ein Symbol ohne
  Symbolschrift auf dem AP oder eine überschrittene Grenze aus dem Reiter **Schutzgrenzen**.

**JSON bevorzugen (kleiner Text bleibt JSON):** Kleine TrueType-Texte zeichnet der Adapter sonst als Bild, weil sie dort
schärfer sind. Mit dem Schalter bleibt das Layout trotzdem JSON.

Nach einer Bildübertragung vergleicht der Adapter die Vorschau des AP mit seinem eigenen Bild (`preview.pixelMatch`).

## Schriften

- **TrueType-Schriften auf dem AP:** Mitgeliefert sind Barlow und Signika. Für den JSON-Weg muss die Schrift auf allen
  APs liegen; hochladen im Reiter **AP-Einstellungen** unter **Schriften und Platz**. Fehlt sie auf einem AP, geht das
  Layout als Bild, bis sie hochgeladen ist.
- **Pixelschriften** (Barlow SemiBold Pixel, Barlow Regular Pixel, ab 16 px Barlow SemiBold Pixel kräftig): Bitmap-Schriften
  aus Barlow für kleine Texte, in ganzen Pixeln gezeichnet, ohne dass Striche wegfallen. Gewählt wird je Text und Wert
  unter **Pixelschriften**. Ab Firmware 3.01 gehen sie als JSON: Der Adapter erzeugt je Größe (10 bis 40 px) eine
  VLW-Datei und lädt sie nach Rückfrage hoch. Fehlen diese Dateien auf einem AP des Etiketts, geht das Layout als Bild.
  Größere Pixelschriften (bis 80 px) gehen immer als Bild; unter 10 px zeichnet die TrueType-Schrift.
- **Symbolschriften:** Symbole brauchen für den JSON-Weg ihre Symbolschrift auf dem AP: `oepl-mdi.ttf`,
  `oepl-mdi-2.ttf` und `oepl-mdi-3.ttf` (Material Design Icons) oder `weathericons.ttf` (Weather Icons). Die dritte (seit
  0.10.0, 103 kB) enthält alle Symbole der ersten beiden und 573 weitere; nötig ist sie nur für Layouts mit den neuen
  Symbolen. Hochladen im Editor oder unter **Schriften und Platz**. Ohne die Schrift zeichnet der Adapter einfache Symbole
  als Formen oder das Layout geht als Bild.
- Der Textsatz folgt der Firmware des zeichnenden AP (TinyTTF ab Firmware 2.95), in der Vorschau und auf beiden Wegen.

## Parameter und Vorlagen

Ein Layout kann **Parameter** haben, zum Beispiel einen Titel oder einen Datenpunkt. So nutzen mehrere Etiketten
dasselbe Layout mit eigenen Werten.

- In den Eigenschaften eines Elements bindet **Als Parameter** einen Datenpunkt oder Text an einen Parameter. Das Feld
  zeigt danach "Gebunden an Parameter ..." und den Platzhalter `{{param.<schlüssel>}}`.
- Unter **Parameter** legst du Schlüssel, Name, Typ und Vorgabe fest. Ohne Vorgabe ist der Parameter Pflicht.
- Welche Werte ein Etikett nimmt, stellst du im [Etikett-Dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#layout-zuweisen) ein.

## Bibliothek

![Dialog "Vorlage aus der Bibliothek"](../../docs/images/de/library.png)

**Aus Bibliothek** öffnet 31 fertige Layouts: allgemeine Bausteine (Datum, Wert mit Trend, 2 und 4 Felder, Füllstand,
Kurve, Hinweis), vollständige Beispiele (Pegel, Pflanzenpflege, Gruß mit Erinnerung, Spruch des Tages, Türen und Fenster,
Gerätestatus, Gerade läuft), [Quittieren](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#vorlage-quittieren) für Etiketten mit Taste, [Gäste-WLAN und Link als QR-Code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md), das KI-Wetterbild mit Temperatur und Vorlagen für die [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md) mit
Skripten (Essensplan, Einkaufsliste Bring und Alexa, Pinnwand, Müll und Termine, Wetter des Tages, Countdown,
Solarstrom, Heizung nach Räumen, Lüftungshinweis, Batterie-Wächter, Grillthermometer, Serverstatus). Es gibt sie in
allen 44 Größen der OpenEPaperLink-Etiketten.

- **Größe zuerst:** Ist im Editor ein Ziel-Etikett gewählt, steht oben dessen Größe mit dem Hinweis "Größe des gewählten
  Etiketts", und die Liste zeigt die Vorlagen in dieser Größe. Ohne Etikett wählst du die Größe selbst ("Größe des
  Etiketts wählen"): zuerst die Größen der eigenen Etiketten, dann alle OpenEPaperLink-Größen mit der Zahl der Typen.
- **Montage:** Hängt das Etikett um 90° gedreht, "um 90° gedreht" wählen. Die Liste zeigt dann Vorlagen mit getauschter
  Breite und Höhe, und die Kopie passt zu diesem Etikett. Links- oder rechtsherum stellst du im
  [Etikett-Dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-gedreht-montieren) ein. Bei quadratischen Etiketten fehlt das Feld.
- Kleine Etiketten zeigen weniger (kürzere Beschriftungen, weniger Teile), große nutzen den Platz mit größerer Schrift.
- Passt eine Vorlage nicht in eine Größe, steht sie grau mit "In dieser Größe nicht verfügbar".
- **Größen außerhalb der Liste** (eigene oder neue Etikett-Typen) bietet der Dialog ab 128x64 an: lange Seite mindestens
  128, kurze Seite mindestens 64 Pixel, mit dem Hinweis "Größe nicht in der getesteten Liste". Kleinere Etiketten bekommen
  keine Vorlage.
- **In meine Layouts kopieren** legt eine Kopie an; danach wählst du die eigenen Datenpunkte, im Editor oder als
  Parameter im Etikett-Dialog. Eine Kopie ist ein eigenes Layout: Ein Update des Adapters ändert daran höchstens die
  Sprache der Vorlagentexte, siehe unten.

![Vorlagen für ein um 90° gedreht montiertes Etikett 296x128](../../docs/images/de/library-turned.png)

### Sprache der Vorlagentexte

Überschriften, Beschriftungen und Beispieltexte der Vorlagen kommen in der Systemsprache von ioBroker: Deutsch, Englisch,
Spanisch, Französisch, Italienisch, Niederländisch, Polnisch und Portugiesisch. Bei Russisch, Ukrainisch, Chinesisch und
jeder anderen Sprache bleiben sie englisch: Den Schriften der Vorlagen fehlen diese Zeichen.

- **Vorhandene Kopien** stellt der Adapter beim ersten Start nach dem Update auf 0.9 einmal um und danach, wenn sich die
  Systemsprache ändert. Er ändert nur Texte, die noch genau so lauten, wie er sie eingesetzt hat. Selbst geänderte Texte,
  Größe, Lage, Schrift und Datenpunkte bleiben. Das Log nennt jeden geänderten Text.
- Passt ein übersetzter Text nicht in seine Breite, nimmt der Adapter eine kürzere Fassung oder lässt den alten Text stehen.
- Eigene und importierte Layouts ändert der Adapter nicht. Ausnahme: Eine vor dem Update importierte Kopie einer Vorlage
  erkennt er beim ersten Start wie eine eigene.
- **Englisch behalten:** Haken **Vorlagentexte auf Englisch lassen** in den
  [Instanzeinstellungen](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#reiter-verbindung). Er stellt auch umgestellte Texte zurück.

**Farbe Akzent:** "Türen und Fenster" zeigt offene Kontakte in der Farbe **Akzent**: rot auf Etiketten mit Rot, gelb auf
Etiketten mit Gelb, sonst schwarz. Akzent steht in jedem Farbfeld des Editors zur Wahl. Adapter bis 0.6.1 kennen Akzent nicht: Sie
senden ein solches Layout als Bild und zeichnen Akzent schwarz.

![Vorlagen in mehreren Größen, Türen und Fenster mit Rot und mit Gelb](../../docs/images/de/library-sizes.png)

![Vorlagen der Bibliothek in 296x128 mit Beispielwerten](../../docs/images/de/library-templates.png)

Die Bilder zeigt der Renderer des Adapters mit den Testwerten der Vorlagen. Vorlagen mit Symbolen brauchen für den
JSON-Weg die Symbolschrift auf dem AP.

## Export und Import

- **Exportieren** lädt die gespeicherte Fassung als JSON-Datei herunter. Datenpunkt-IDs und Bildpfade stehen nicht in
  der Datei; sie werden zu Parametern ohne Vorgabe. So kannst du ein Layout weitergeben, ohne Pfade aus deinem System
  zu verraten. Das Passwort eines WLAN-Codes steht nie in der Datei.
- **Importieren** liest eine exportierte Datei. Ist die ID schon vergeben, bekommt das Layout eine neue.

## Aus VIS importieren

**Aus VIS importieren** übernimmt Ansichten eines VIS-1-Projekts als Startlayouts, mit Texten, Werten, Formen und Bildern
aus der Dateiablage von VIS. Mit **Gleich aufgebaute Ansichten zu Vorlagen zusammenfassen** wird aus mehreren gleich
aufgebauten Ansichten ein Layout mit Parametern. Was nicht übernommen wurde (Widget-Art nicht unterstützt, externes
Bild, außerhalb der Ansicht), listet der Import unter "Hinweise des Imports".
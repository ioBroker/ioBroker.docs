---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md
title: Layout-Editor und Bibliothek
hash: EYG0R92M1VwT2q3UtOqWBOV/QziimDNJsMmhRVEdA84=
---
# Layout-Editor und Bibliothek

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorherige: [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md) | Nächste: [Bilder](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)

Ein Layout legt fest, was eine Kachel anzeigt: Texte, Werte aus Datenpunkten, Formen, Symbole, Bilder und Diagramme. Sie gestalten es im Reiter **Layouts** der Instanzeinstellungen. Jedes Layout wird als JSON-Datei im Dateispeicher `openepaperlink.0.layouts` gespeichert. Sie finden die Layout-Dateien im Admin im Reiter **Dateien**. Im Reiter **Objekte** erscheint `openepaperlink.0.layouts` nur als Ordner ohne Wert; das ist kein Fehler.

![Layout-Editor mit ausgewähltem Textelement](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/editor.png)

Das Bild stammt aus einer Testumgebung mit anderen Grenzen für die JSON-Übertragung.

## Struktur

- **Links, Layouts:** alle gespeicherten Layouts mit ID und Größe. **Neu** erstellt ein leeres Layout (Name, ID, Größe des Tags). Jedes Layout hat **Kopieren** und **Löschen**. Ein Layout, das Tags verwenden, kann nur nach einer Bestätigungsfrage gelöscht werden. Diese Tags behalten ihr Bild, können aber nicht erneut gerendert werden.
- Darunter folgen **Aus Bibliothek**, **Aus VIS importieren**, **Exportieren** und **Importieren**, dann die **Kacheln** und **Elemente**, die Sie hinzufügen können.
- **Mitte:** die Vorschau in Originalgröße, vom Adapter gerendert, darunter **Größe und Übertragung**.
- **Rechts, Ebenen:** alle Elemente von oben nach unten, mit Schaltflächen zum Verschieben (eine Ebene oder ganz nach oben/unten), horizontal zentrieren, duplizieren, gruppieren und Gruppierung aufheben, sperren und löschen. Der Punkt vor jedem Element zeigt, ob es als JSON übertragen werden kann (grün) oder das Layout in ein Bild umwandelt (rot). Darunter stehen die Eigenschaften des ausgewählten Elements.
- **Oben:** **Speichern**, Rückgängig und Wiederholen, **Zoom** (1x bis 4x), **Einrasten** mit **Raster**, **Testwerte**/**Live-Werte**, **Zieltag**, **An das Tag senden** und **Vollbild**.

Sie verschieben Elemente mit der Maus oder mit X und Y in den Eigenschaften. Die Anfasser am Rand ändern die Größe. Halten Sie die Umschalttaste (Shift) gedrückt, um mehrere Elemente auszuwählen.

Nicht gespeicherte Änderungen bleiben als Entwurf erhalten, bis die Seite neu geladen wird. Hat jemand das Layout in der Zwischenzeit anders gespeichert, speichert der Editor nicht und meldet die Versionen.

## Kacheln und Elemente

**Kacheln** sind fertige Gruppen: Kopfzeile, 1 Feld, 2 Felder, 4 Felder, Wert mit Trend, Füllstand und Diagramm.

**Elemente:**

| Element               | Verwenden                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Text                  | Fester Text oder Text aus einem Datenpunkt, mit Schriftart, Größe, Farbe, Ausrichtung, Kürzung mit Auslassungspunkten                |
| Wert                  | Wert eines Datenpunkts mit Dezimalstellen, Faktor, Präfix, Einheit, Ersatztext; Datum und Uhrzeit mit Datumsformat                   |
| Kasten                | Rechteck mit Füllung, Rahmen und Eckenradius                                                                                         |
| Linie, Kreis, Polygon | Formen                                                                                                                               |
| Symbol                | Symbol aus Material Design Icons oder Weather Icons, siehe [Symbole auswählen](#choose-symbols)                                      |
| Trend                 | Pfeil nach Vergleich mit dem vorherigen Wert oder dem Verlauf                                                                        |
| Füllstand             | Balken zwischen Minimum und Maximum                                                                                                  |
| Bild                  | PNG oder JPEG aus dem Dateispeicher (siehe [Bilder](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md))                |
| KI-Bild               | Bild von einem KI-Dienst (siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md))                      |
| QR-Code               | WLAN-Zugang, Link oder Text als Code zum Scannen (siehe [QR-Code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)) |
| Diagramm              | Verlauf eines oder mehrerer Datenpunkte aus `history`, `influxdb` oder `sql`                                                         |

### Symbole auswählen

![Dialog „Symbol auswählen“ mit der Gruppe „Tiere und Insekten“](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/symbol-picker.png)

Ein Klick auf das Symbol in den Eigenschaften öffnet die Auswahl: 746 Material Design Icons (seit 0.10.0, davor 173) und die Weather Icons, sortiert in Gruppen wie „Haus und Räume“, „Haushalt und Abfall“ oder „Tiere und Insekten“. Die Suche findet deutsche und englische Wörter („Katze“ und „cat“ zeigen dasselbe Symbol).

Der Adapter wählt die benötigte Symbolschriftart aus und zeigt sie unterhalb des Symbols an. Ein Symbol und seine Varianten teilen sich eine Schriftart: Bei Varianten können Sie nur Symbole derselben Art auswählen (Material Design Icons oder Weather Icons). Wenn der Name eines Symbols aus einem Parameter stammt, wählen Sie die Symbolschriftart selbst aus: Sie legt fest, welche Namen der Parameter annehmen darf.

### Datenpunkte verknüpfen

Für Wert und Füllstand wählen Sie unter **Quelle** "Datenpunkt" und anschließend die ID mit der Auswahlschaltfläche. Der Trend hat das Datenpunkt-Feld direkt, und ein Diagramm hat eines pro Serie. In einem Text fügt **Datenpunkt einfügen** den Platzhalter `{{state:<id>}}` ein. **Verwenden** legt fest, was angezeigt wird: "Wert", "Aktualisiert" (ts) oder "Geändert" (lc) (Zeitstempel, mit **Datumsformat**). Fehlt ein Datenpunkt oder hat er keinen Wert, zeigt das Element den Ersatztext, und der Adapter schreibt einen Hinweis in `content.warning` des Tags.

### Zeitspanne seit

Wenn ein Wert einen Zeitpunkt angibt (Zeitstempel in Millisekunden, Datumstext, „Aktualisiert“ oder „Geändert“), wandelt das Format **Zeitspanne seit** ihn
in einen Text in der Systemsprache um. Ab Version 0.9.0:

| Auswahl                                       | Anzeige                                              |
| --------------------------------------------- | ---------------------------------------------------- |
| **In Tagen**                                  | heute, gestern, vor 3 Tagen; wechselt um Mitternacht |
| **In Stunden**                                | vor 5 Stunden, unter einer Stunde die Uhrzeit        |
| **In Stunden am ersten Tag, danach in Tagen** | beides, nacheinander                                 |

Die Sprachen sind die der [Vorlagentexte](#language-of-the-template-texts), sonst Englisch. Beim Auslöser „Bei Änderung“ zeichnet der
Adapter die Kachel neu, sobald sich der Text ändert, unter Beachtung von Mindestabstand, Ruhezeit und Tageslimit. Versionen bis
0.8.0 zeigen stattdessen das Datum.

### Farbe nach Bedingung und Sichtbarkeit

- **Farbe nach Bedingung** und **Farbe nach eigenem Wert** färben ein Element abhängig vom Wert, zum Beispiel rot oberhalb eines Schwellenwerts.
- **Sichtbar wenn** zeigt ein Element nur an, wenn die Bedingungen erfüllt sind ("Alle von (und)" oder "Eine von (oder)").
- **Tage seit** vergleicht die Kalendertage seit einem Zeitpunkt, zum Beispiel „Tage seit >= 7“ für „seit einer Woche nicht erledigt“.
  Versionen bis 0.8.0 vergleichen dort den Zeitstempel selbst; die Bedingung ist dann meist wahr.

## Testwerte, Live-Werte und Zieltag

Der Editor startet mit **Live-Werten**. Ihre Auswahl bleibt erhalten, wenn Sie zwischen Layouts wechseln; wenn Sie den Editor erneut öffnen, startet er wieder mit Live-Werten. Bei Vorlagen ohne erreichbare Datenpunkte, zum Beispiel frisch aus der Bibliothek, wechseln Sie zu **Testwerten**; andernfalls zeigt die Vorschau Hinweise auf fehlende Datenpunkte an.

- **Testwerte:** Die Vorschau verwendet die Werte, die Sie unter den Eigenschaften im Bereich "Testwerte" eingeben, oder die Testwerte einer Vorlage aus der Bibliothek. Datenpunkte zeigen dann 01.01.1970 als Zeitstempel.
- **Live-Werte:** Die Vorschau liest die echten Datenpunkte. Parameter (`param.*`) verwenden weiterhin ihre Testwerte.
- **Zieltag:** Größe, Farben und Firmware des Tags sowie des zugehörigen Zeichnungs-APs bestimmen die Vorschau und die Ampel. Ohne Zieltag lassen sich manche Grenzen nicht prüfen.
- **An das Tag senden** schickt die gespeicherte Version des Layouts sofort an das Zieltag, auch wenn sich nichts geändert hat. Parameter nehmen hier ihre Standardwerte. Die Parameter aus der Zuordnung des Tags gelten nicht. Der Versand zählt auf das Tageslimit. Die Zuordnung des Tags bleibt bestehen: Der nächste Versand des zugeordneten Layouts überschreibt das Testbild. Hat ein Parameter keinen Standardwert, schlägt der Versand fehl.

## Größe und Übertragung

Ein Layout erreicht das Tag auf einem von zwei Wegen:

- **JSON:** Der Adapter sendet eine Beschreibung, die der AP selbst zeichnet. Klein, schnell und schonend für den Speicher des AP.
- **Bild:** Der Adapter zeichnet das Tag selbst und sendet ein JPEG in der Größe des Tags. Funktioniert immer, ist aber größer.

Der Bereich **Größe und Übertragung** zeigt die Übertragung, die Größe als JSON, die Anzahl der Elemente, die geschätzte Renderzeit auf dem AP und die Größe des JPEG. Die Ampel davor:

- **Grün:** geht als JSON.
- **Gelb:** geht als JSON, aber eine Farbe ist keine Farbe des Tags. Der AP rastert sie.
- **Rot:** geht als Bild. Der Grund steht in der Zeile **Übertragung**, zum Beispiel ein Bildelement, ein Symbol ohne Symbolschrift auf dem AP oder eine überschrittene Grenze aus dem Reiter **Schutzgrenzen**.

**JSON bevorzugen (kleiner Text bleibt JSON):** Andernfalls zeichnet der Adapter kleine TrueType-Texte als Bild, weil diese dort schärfer wirken. Mit dem Schalter bleibt das Layout trotzdem JSON.

Nach einer Bildübertragung vergleicht der Adapter die Vorschau des AP mit seinem eigenen Bild (`preview.pixelMatch`).

## Schriftarten

- **TrueType-Schriftarten auf dem AP:** Barlow und Signika sind mitgeliefert. Für die JSON-Übertragung muss die Schriftart auf allen APs vorhanden sein. Laden Sie sie im Reiter **Access-Point-Einstellungen** unter **Schriftarten und Speicher** hoch. Fehlt sie auf einem AP, geht das Layout als Bild, bis sie hochgeladen ist.
- **Pixelschriften** (Barlow SemiBold pixel, Barlow Regular pixel, aus 16 px Barlow SemiBold pixel strong): Bitmap-Schriften, die aus Barlow für kleine Texte erstellt wurden und in ganzen Pixeln gezeichnet werden, ohne dass Striche verloren gehen. Sie wählen sie pro Text und Wert unter **Pixelschriften** aus. Mit Firmware 3.01 oder neuer werden sie als JSON übertragen: Der Adapter erstellt für jede Größe (10 bis 40 px) eine VLW-Datei und lädt sie nach einer Bestätigungsfrage hoch. Fehlen diese Dateien auf einem AP des Tags, wird das Layout als Bild übertragen. Größere Pixelschriften (bis 80 px) werden immer als Bild übertragen. Unter 10 px zeichnet die TrueType-Schrift den Text.
- **Symbolschriftarten:** Symbole benötigen für die JSON-Übertragung ihre Symbolschriftart auf dem AP: `oepl-mdi.ttf`, `oepl-mdi-2.ttf` und `oepl-mdi-3.ttf` (Material Design Icons) oder `weathericons.ttf` (Weather Icons). Die dritte (seit 0.10.0, 103 kB) enthält alle Symbole der ersten beiden und 573 weitere; nur Layouts mit den neuen Symbolen benötigen sie. Hochladen im Editor oder unter **Schriftarten und Platz**. Ohne die Schriftart zeichnet der Adapter einfache Symbole als Formen, andernfalls wird das Layout als Bild ausgegeben.
- Die Textdarstellung richtet sich nach der Firmware des zeichnenden AP (TinyTTF ab Firmware 2.95), in der Vorschau und bei beiden Übertragungen.

## Parameter und Vorlagen

Ein Layout kann **Parameter** haben, zum Beispiel einen Titel oder einen Zustand. So verwenden mehrere Tags dasselbe Layout mit jeweils eigenen Werten.

- In den Eigenschaften eines Elements bindet **An Parameter binden** einen Zustand oder Text an einen Parameter. Das Feld zeigt dann "An Parameter gebunden ..." und den Platzhalter `{{param.<key>}}`.
- Unter **Parameter** legen Sie Schlüssel, Name, Typ und Standardwert fest. Ohne Standardwert ist der Parameter erforderlich.
- Welche Werte ein Tag übernimmt, legen Sie im [Tag-Dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#assign-a-layout) fest.

## Bibliothek

![Dialog "Vorlage aus der Bibliothek"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/library.png)

**Aus Bibliothek** öffnet 31 fertige Layouts: allgemeine Bausteine (Datum, Wert mit Trend, 2 und 4 Felder, Füllstand, Diagramm, Hinweis), vollständige Beispiele (Wasserstand, Pflanzenpflege, Begrüßung mit Erinnerung, Zitat des Tages, Türen und Fenster, Gerätestatus, Aktuelle Wiedergabe), [Bestätigen](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#template-acknowledge) für Tags mit einer Schaltfläche, [Gast-WLAN und Link als QR-Code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md), das KI-Wetterbild mit Temperatur sowie Vorlagen für die [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md) mit Skripten (Speiseplan, Einkaufsliste Bring und Alexa, Pinnwand, Abfall und Termine, Wetter des Tages, Countdown, Solarstrom, Heizung nach Raum, Lüftungshinweis, Batterieüberwachung, Grillthermometer, Serverstatus). Sie gibt es in allen 44 Größen der OpenEPaperLink-Tags.

- **Zuerst die Größe:** Ist im Editor eine Zielkachel ausgewählt, wird ihre Größe oben mit dem Hinweis „Größe der
  ausgewählten Kachel“ angezeigt, und die Liste zeigt die Vorlagen in dieser Größe. Ohne Kachel wählen Sie die Größe selbst („Wählen Sie die
  Größe Ihrer Kachel“): zuerst die Größen Ihrer eigenen Kacheln, dann alle OpenEPaperLink-Größen mit der Anzahl der Kacheltypen.
- **Montage:** Hängt die Kachel um 90° gedreht, wählen Sie „Um 90° gedreht“. Die Liste zeigt dann Vorlagen mit vertauschter
  Breite und Höhe, und der Inhalt passt auf diese Kachel. Ob sie im oder gegen den Uhrzeigersinn gedreht ist, legen Sie im
  [Kachel-Dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#mount-a-tag-turned) fest. Quadratische Kacheln haben dieses Feld nicht.
- Kleine Kacheln zeigen weniger (kürzere Beschriftungen, weniger Teile), große Kacheln nutzen den Platz mit größerem Text.
- Eine Vorlage, die nicht in eine Größe passt, ist ausgegraut mit „In dieser Größe nicht verfügbar“.
- **Größen außerhalb der Liste** (eigene oder neue Kacheltypen) werden ab 128x64 angeboten: lange Seite mindestens 128, kurze Seite mindestens
  64 Pixel, mit dem Hinweis „Größe nicht in der getesteten Liste“. Kleinere Kacheln erhalten keine Vorlage.
- **In meine Layouts kopieren** erstellt eine Kopie. Danach wählen Sie Ihre eigenen Zustände, im Editor oder als Parameter im Kachel-Dialog. Eine Kopie ist ein eigenständiges Layout: ein Update des Adapters ändert höchstens die Sprache der Vorlagentexte, siehe unten.

![Vorlagen für eine um 90° gedrehte 296x128-Kachel](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/library-turned.png)

### Sprache der Vorlagentexte

Titel, Beschriftungen und Beispieltexte der Vorlagen gibt es in der Systemsprache von ioBroker: Englisch, Deutsch, Spanisch, Französisch,
Italienisch, Niederländisch, Polnisch und Portugiesisch. Bei Russisch, Ukrainisch, Chinesisch und allen anderen Sprachen bleiben sie Englisch, weil den
Schriften der Vorlagen diese Zeichen fehlen.

- **Vorhandene Kopien** werden beim ersten Start nach dem Update auf 0.9 einmalig geändert, später bei einem Wechsel der
  Systemsprache. Der Adapter ändert nur Texte, die noch genau so sind, wie er sie gesetzt hat. Von Ihnen bearbeitete Texte, Größe, Position, Schrift und
  Zustände bleiben erhalten. Das Protokoll nennt jeden geänderten Text.
- Passt ein übersetzter Text nicht in seine Breite, nimmt der Adapter eine kürzere Formulierung oder behält den alten Text.
- Der Adapter ändert Ihre eigenen und importierten Layouts nicht. Ausnahme: Eine Kopie einer Vorlage, die vor dem
  Update importiert wurde, wird beim ersten Start wie Ihre eigene Kopie erkannt.
- **Englisch beibehalten:** Kontrollkästchen **Die Texte der Bibliotheksvorlagen auf Englisch belassen** in den
  [Instanzeinstellungen](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#tab-connection). Es setzt auch übersetzte Texte wieder auf Englisch zurück.

**Farbe Akzent:** „Türen und Fenster“ zeigt offene Kontakte in der Farbe **Akzent**: rot auf Kacheln mit Rot, gelb auf Kacheln
mit Gelb, sonst schwarz. Akzent lässt sich in jedem Farbfeld des Editors wählen. Adapterversionen bis 0.6.1 kennen Akzent nicht:
sie senden ein solches Layout als Bild und zeichnen Akzent schwarz.

![Vorlagen in mehreren Größen, Türen und Fenster mit Rot und mit Gelb](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/library-sizes.png)

![Vorlagen der Bibliothek in 296x128 mit Beispielwerten](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/library.png)

Die Bilder zeigen den Renderer des Adapters mit den Testwerten der Vorlagen. Vorlagen mit Symbolen benötigen für die JSON-Übertragung die Symbolschrift auf dem AP.

## Export und Import

- **Export** lädt die gespeicherte Version als JSON-Datei herunter. Datenpunkt-IDs und Bildpfade sind nicht in der Datei enthalten. Sie werden zu Parametern ohne Standardwert. So können Sie ein Layout weitergeben, ohne Pfade aus Ihrem System preiszugeben. Das Passwort eines WLAN-Codes ist niemals in der Datei enthalten.
- **Importieren** liest eine exportierte Datei ein. Ist die ID bereits vergeben, erhält das Layout eine neue.

## Import aus VIS

**Aus VIS importieren** übernimmt Ansichten eines VIS-1-Projekts als Start-Layouts, mit Texten, Werten, Formen und Bildern aus dem Dateispeicher von VIS. Mit **Ansichten mit gleicher Struktur zu Vorlagen zusammenfassen** wird aus mehreren Ansichten mit derselben Struktur ein Layout mit Parametern. Was nicht übernommen wurde (Widget-Art nicht unterstützt, externes Bild, außerhalb der Ansicht), listet der Import unter "Hinweise des Imports" auf.
---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Beispiele

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md) | Weiter:
[Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md)

Die Beispiele verbinden eine Vorlage der Bibliothek mit Daten aus anderen Adaptern: Einkaufslisten, Kalender, Telegram,
Wetter, Solarstrom, Heizung und Geräte.
Wo die Daten nicht passend vorliegen, bereitet ein kleines Skript sie auf und schreibt sie in einen eigenen Ordner unter
`0_userdata.0`. Die Vorlage liest diesen Ordner. Jedes Skript gibt es als JavaScript und als Blockly mit gleicher Wirkung.

| Beispiel | Vorlage | Daten aus | Skript |
|---|---|---|---|
| Essensplan | Essensplan | Kalender (`ical`), Telegram | `oepl-meal-plan` |
| Einkaufsliste Bring | Einkaufsliste Bring | `bring` | `oepl-shopping-bring` |
| Einkaufsliste Alexa | Einkaufsliste Alexa | `alexa2` | `oepl-shopping-alexa` |
| Pinnwand | Pinnwand | Telegram | `oepl-pinboard` |
| Müll und Termine | Müll und Termine | Kalender (`ical`), `feiertage`, `schoolfree` | `oepl-waste-agenda` |
| Wetter des Tages | Wetter des Tages | Wetter-Adapter, wahlweise `iceroad` | kein Skript |
| Countdown | Countdown | eigene Termine, wahlweise `schoolfree` | `oepl-countdown` |
| Solarstrom | Solarstrom | Wechselrichter, Verlauf | kein Skript |
| Heizung nach Räumen | Heizung nach Räumen | Thermostate, Fensterkontakte | kein Skript |
| Lüftungshinweis | Lüftungshinweis | Feuchtesensor | kein Skript |
| Batterie-Wächter | Batterie-Wächter | `device-watcher` | `oepl-battery-watch` |
| Gerätestatus | Gerätestatus | `device-reminder` | `oepl-device-progress` |
| Grillthermometer | Grillthermometer | Fühler, z. B. über `mqtt` | kein Skript |
| Serverstatus | Serverstatus | z. B. `proxmox` | kein Skript |
| [Hinweis an der Tür](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele) | Hinweis (ohne Vorlage) | Türklingel | `oepl-notice-doorbell` |
| [Waschmaschine fertig](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele) | Hinweis (ohne Vorlage) | Steckdose mit Leistungsmessung | `oepl-notice-washer` |
| [Etikettbild per Telegram](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele) | keine | Telegram | `oepl-telegram-image` |

Die Skripte liegen im Repository unter
[`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts):
`<name>.js` für JavaScript, `<name>.blockly.xml` für Blockly.

## Vor dem ersten Beispiel

1. **Symbolschrift hochladen.** Die neuen Vorlagen nutzen Symbole aus der zweiten Symbolschrift `oepl-mdi-2.ttf`
   (Besteck, Einkaufswagen, Stecknadel und andere). Für den JSON-Weg muss sie auf allen APs liegen: im Reiter
   **AP-Einstellungen** unter **Schriften und Platz** hochladen, oder im Editor über den Hinweis "Symbolschriften nicht
   auf allen APs". Fehlt sie, geht das Layout als Bild.
2. **Skript anlegen.** Im Adapter `javascript` (ab Version 7) ein neues Skript anlegen:
   - **JavaScript:** Typ "JavaScript", den Inhalt von `<name>.js` einfügen.
   - **Blockly:** Typ "Blockly", in der Werkzeugleiste **Import blocks** wählen und den Inhalt von `<name>.blockly.xml`
     einfügen. Die Blockly-Fassung liest Datenpunkte mit den Standardblöcken; dafür muss in den Einstellungen des
     Adapters `javascript` die Option "Nicht alle Zustände beim Start abonnieren" aus sein (Vorgabe).
3. **Einstellungen anpassen.** Oben im Skript steht `CONFIG` (in Blockly die ersten Blöcke "setze ... auf"). Jede
   Einstellung ist im Kopf des Skripts erklärt. `folder` ist der Zielordner und muss unter `0_userdata.0` liegen.
4. **Skript starten.** Das Skript legt seine Datenpunkte im Zielordner an und füllt sie. Fehler und Hinweise stehen im
   Log des Adapters `javascript`; Texte aus Listen und Nachrichten schreibt das Skript nie ins Log.
5. **Vorlage kopieren.** Im Reiter **Layouts** mit **Aus Bibliothek** die Vorlage in der Größe des Etiketts kopieren
   ([Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#bibliothek)). Der Parameter **folder** nennt den Ordner, den die Vorlage liest
   (Vorgabe wie im Skript). Wer `folder` im Skript ändert, trägt denselben Ordner im Etikett-Dialog als Parameter ein.
6. **Etikett zuweisen** mit dem empfohlenen Auslöser ([Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog), Abschnitt Auslöser), dann **Probe senden**.

**Lange Listen gehen als Bild.** Jede TrueType-Zeile kostet den AP Zeit beim Zeichnen. Ab etwa acht Zeilen schätzt der
Adapter die Renderzeit über der Grenze und sendet das Layout als Bild. Das ist gewollt und sieht gleich aus.

**Höchstens Zeilen:** Texte mit Umbruch haben im Editor das Feld **Höchstens Zeilen**. Passt ein Text nicht in diese
Zahl Zeilen, endet die letzte mit `...`. Die Vorlagen nutzen das für Gerichte und Pinnwand-Texte. Adapter bis 0.6.1
kennen das Feld nicht und zeichnen alle Zeilen.

**Export:** Die Vorlagen lesen Datenpunkte wie `{{param.folder}}.item1`. Beim **Exportieren** wird daraus wie bei jedem
Datenpunkt ein Parameter ohne Vorgabe ([Export und Import](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). Wer ein
exportiertes Beispiel importiert, wählt die Datenpunkte im Etikett-Dialog neu oder kopiert die Vorlage wieder aus der
Bibliothek.

## Telegram: wer schreiben darf

Pinnwand und Essensplan nehmen Nachrichten über den Adapter `telegram` an. So schützt du das Etikett vor Fremden:

- **Im Skript:** `allowedUserIds` mit den Telegram-Nutzer-IDs füllen, zum Beispiel `['123456789']`. Die ID der letzten
  Nachricht zeigt der Datenpunkt `telegram.0.communicate.requestUserId`. Nur diese Nutzer dürfen schreiben.
- **Oder im Adapter `telegram`:** "Neue Benutzer nicht akzeptieren" einschalten. Dann darf bei leerer Liste jeder
  schreiben, den der Adapter schon kennt.

Ist die Liste leer und "Neue Benutzer nicht akzeptieren" aus, nimmt das Skript keine Nachricht an und warnt beim Start.
Ein Passwort im Adapter `telegram` allein reicht dem Skript nicht: Skripte können nicht sehen, ob eines gesetzt ist.

Es gelten nur private Nachrichten an den Bot. Beiträge in Gruppen und Kanälen übernimmt das Skript nie, auch nicht von
erlaubten Nutzern: Bei Kanalbeiträgen meldet der Adapter `telegram` keinen Absender, jeder mit eigenem Kanal könnte
sonst schreiben. `allowedUserIds` muss eine Liste in eckigen Klammern sein, sonst stoppt das Skript mit einer Warnung.

Jede Telegram-Nachricht geht zusätzlich an `text2command`, wenn der Adapter `telegram` so eingestellt ist. Ein Wort aus
einer Regel kann dann etwas schalten, und bei unbekanntem Text antwortet `text2command` womöglich im Chat. Stichwörter wie
`Tafel:` und `Essen` deshalb so wählen, dass keine eigene Regel darauf reagiert, und die Nachrichten ohne Wörter aus
den Regeln schreiben.

Antwortet der Bot auf `Tafel: ...` mit "Ich verstehe ... nicht", kommt das von `text2command`, nicht vom Skript. Die
Antwort kannst du ignorieren: Das Skript hat die Nachricht trotzdem übernommen. Wer sie nicht sehen will, schaltet in
`text2command` "Nicht mit „Ich verstehe nicht“ antworten, wenn keine Regeln gefunden wurden" ein. Das gilt dann für
alle Nachrichten.

## Essensplan

![Essensplan in 296x128, 400x300 und 640x384](../../docs/images/de/examples/meal-plan.png)

**Wofür:** Das Gericht von heute und morgen, mit passendem Symbol.

**Adapter:** `ical` mit einem eigenen Kalender für den Essensplan, wahlweise `telegram`.

**Schritte:**

1. Einen eigenen Kalender anlegen (zum Beispiel in Google Kalender "Essensplan"), je Tag ein ganztägiger Termin, Titel =
   Gericht.
2. Die iCal-Adresse des Kalenders im Adapter `ical` als weiteren Kalender eintragen, Name "Essensplan". Die geheime
   Adresse steht nur dort.
3. Skript `oepl-meal-plan` anlegen. Für Deutsch in `CONFIG`:
   - `calendarName: 'Essensplan'`
   - `keyword: 'Essen'`, `today: 'heute'`, `tomorrow: 'morgen'`
   - `weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']`
   - in `icons` deutsche Wörter ergänzen, zum Beispiel `noodles: ['spaghetti', 'nudeln', 'lasagne']`
4. Vorlage "Essensplan" kopieren; Titel und Beschriftungen "Today"/"Tomorrow" im Editor auf Deutsch ändern.

**Telegram ergänzt und geht vor:** `Essen heute: Pizza`, `Essen morgen: Suppe`, `Essen Fr: Fisch` (ein Wochentag meint
den nächsten solchen Tag ab heute). `Essen Fr: -` nimmt die Ergänzung zurück. Das Skript schreibt nie in den Kalender;
Ergänzungen stehen im Datenpunkt `overrides` und fallen nach ihrem Tag weg.

**Auslöser:** Bei Änderung, **Auslösende Datenpunkte** `0_userdata.0.oepl.meal_plan.today` und
`0_userdata.0.oepl.meal_plan.tomorrow`, **Höchstens pro Tag** 10.

**Skript:** [`oepl-meal-plan.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.js),
[`oepl-meal-plan.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.blockly.xml)

## Einkaufslisten Bring und Alexa

![Einkaufsliste in 296x128, 400x300 und 640x384](../../docs/images/de/examples/shopping-bring.png)

**Wofür:** Die offenen Einträge einer Einkaufsliste mit Anzahl im Kopf. Kleine Etiketten zeigen weniger Zeilen, große
zeigen sie größer oder in zwei Spalten.

**Adapter:** `bring` (Anmeldung mit E-Mail und Passwort des Bring!-Kontos in den Instanzeinstellungen; wer sich bei
Bring! nur mit Google oder Apple anmeldet, legt zuerst ein Passwort für das Konto fest) oder `alexa2` mit der Option
"Listen synchronisieren (z. B. Todo)".

**Schritte:**

1. **Bring:** Im Reiter Objekte unter `bring.0` die Liste suchen (der Ordner heißt wie die interne ID der Liste, ihr
   Name steht in der Spalte Name) und die ID ihres Datenpunkts `content` in `CONFIG.source` von `oepl-shopping-bring`
   eintragen.
   **Alexa:** Im Adapter `alexa2` "Listen synchronisieren (z. B. Todo)" einschalten. Unter `alexa2.0.Lists` die Liste suchen und die
   ID ihres Datenpunkts `json` in `CONFIG.source` von `oepl-shopping-alexa` eintragen. Erledigte Einträge zeigt das
   Skript nicht.
2. Skript starten. Es schreibt `item1` bis `item12` und `count`.
3. Vorlage "Einkaufsliste Bring" oder "Einkaufsliste Alexa" kopieren; den Titel im Etikett-Dialog als Parameter
   **title** ändern, zum Beispiel "EINKAUF".

**Auslöser:** Bei Änderung, **Sammelpause** 120 s, **Mindestabstand** 15 min, **Ruhezeit** 22:00 bis 06:00,
**Höchstens pro Tag** 20. So wird nicht jeder einzelne Eintrag beim Einkaufen gesendet.

**Skript:** [`oepl-shopping-bring.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.js),
[`oepl-shopping-bring.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.blockly.xml),
[`oepl-shopping-alexa.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.js),
[`oepl-shopping-alexa.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.blockly.xml)

## Pinnwand

![Pinnwand in 296x128, 400x300 und 640x384](../../docs/images/de/examples/pinboard.png)

**Wofür:** Eine kurze Nachricht für alle im Haus, geschrieben per Telegram, mit Absender und Uhrzeit.

**Adapter:** `telegram` (siehe [Telegram: wer schreiben darf](#telegram-wer-schreiben-darf)).

**Schritte:**

1. Skript `oepl-pinboard` anlegen. Für Deutsch `keyword: 'Tafel:'`. In `allowedUserIds` die erlaubten Nutzer eintragen.
2. Vorlage "Pinnwand" kopieren, Titel als Parameter **title** ändern.
3. Nachricht schreiben: `Tafel: Bin um 18 Uhr zurück, Essen steht im Kühlschrank.` `Tafel: -` leert die Pinnwand.
   Andere Nachrichten beachtet das Skript nicht.

Das Skript entfernt Steuer- und Richtungszeichen und kürzt lange Texte (`textLength`, Vorgabe 200 Zeichen). Passt der
Text nicht aufs Etikett, endet er mit `...`.

**Auslöser:** Bei Änderung, **Sammelpause** 10 s, **Höchstens pro Tag** 20.

**Skript:** [`oepl-pinboard.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.js),
[`oepl-pinboard.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.blockly.xml)

## Müll und Termine

![Müll und Termine in 296x128, 400x300 und 640x384](../../docs/images/de/examples/waste-agenda.png)

**Wofür:** Welche Tonne morgen abgeholt wird (in der Farbe Akzent), Feiertag oder Ferien und die Termine von heute und
morgen.

**Adapter:** `ical` mit Müll- und Terminkalendern, wahlweise `feiertage` und `schoolfree`.

**Schritte:**

1. Skript `oepl-waste-agenda` anlegen. In `CONFIG`:
   - `calendars`: Namen der Kalender aus den `ical`-Einstellungen, leer = alle
   - `excludeCalendars`: Kalender, die nie erscheinen, zum Beispiel `['Essensplan']`
   - `wasteCalendars`: Kalender, deren Termine alle als Müllabholung gelten, zum Beispiel `['Abfall']` für den Müllkalender
     der Gemeinde. Das ist der sichere Weg.
   - `wasteWords`: Wörter der Mülltermine, für Deutsch zum Beispiel `['restmüll', 'biotonne', 'papiertonne', 'gelber sack']`.
     Auch ein Teil eines Worts trifft: `'tonne'` findet "Biotonne", aber auch "Tonnenweise Laub", `'papier'` auch
     "Papiere zum Steuerberater". Nehmen Sie Wörter, die in keinem anderen Termin vorkommen.
   - `labels`: `{ tomorrow: 'Morgen', schoolHolidays: 'Ferien' }`
   - `holidays`, `schoolHolidays`: Instanzen von `feiertage` und `schoolfree`, `''` ohne
2. Skript starten. Es rechnet beim Start, bei jeder Änderung der Kalender und alle 15 Minuten.
3. Vorlage "Müll und Termine" kopieren, Titel als Parameter **title** ändern, zum Beispiel "TERMINE".

**Auslöser:** Bei Änderung, **Ruhezeit** 22:00 bis 05:00, **Höchstens pro Tag** 10.

**Skript:** [`oepl-waste-agenda.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.js),
[`oepl-waste-agenda.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.blockly.xml)

## Wetter des Tages

![Wetter des Tages in 296x128, 400x300 und 640x384](../../docs/images/de/examples/weather-day.png)

**Wofür:** Höchst- und Tiefstwert, Beschreibung und Regenwahrscheinlichkeit des Tages. Ab der Regenschwelle zeigt das
Symbol Regen. Droht Glätte, erscheint unten "Ice" mit Warnsymbol in der Farbe Akzent.

**Adapter:** ein Wetter-Adapter mit Tagesvorhersage, zum Beispiel `daswetter` (Datenpunkte unter
`daswetter.0.location_1.ForecastDaily.Day_1`), wahlweise `iceroad` für die Glätte. Ein Skript braucht es nicht: die
Vorlage liest die Datenpunkte direkt.

**Schritte:**

1. Vorlage "Wetter des Tages" kopieren.
2. Im Etikett-Dialog die Parameter setzen:
   - **max**, **min**: Höchst- und Tiefstwert (bei `daswetter` `Temperature_Max`, `Temperature_Min`)
   - **description**: Beschreibung (`symbol_description`)
   - **rain**: Regenwahrscheinlichkeit in Prozent (`Rain_Probability`), **rainLimit**: ab diesem Wert das
     Regensymbol (Vorgabe 50)
   - **ice**: Datenpunkt mit `true` bei Glätte, zum Beispiel `iceroad.0.<n>.forecastIsIce`
   - **unit**: Einheit, Vorgabe ` °C`
3. Ohne `iceroad`: im Editor das Symbol `ice-icon`, den Text `ice-text` und den Parameter **ice** löschen. Jeder
   Parameter ist Pflicht, solange das Layout ihn nutzt.

Die Regenschwelle vergleicht Zahlen. Liefert der Wetter-Adapter die Wahrscheinlichkeit als Text, greift sie nicht
zuverlässig.

**Auslöser:** Im Takt, **Zeitplan** "Cron-Ausdruck" `0 5,11,16 * * *`, **Höchstens pro Tag** 3.

## Countdown

![Countdown in 296x128, 400x300 und 640x384](../../docs/images/de/examples/countdown.png)

**Wofür:** Tage bis zum nächsten Anlass, groß in der Mitte, darunter Anlass und Datum. Geburtstage wiederholen sich
jedes Jahr; die nächsten Ferien kommen wahlweise aus `schoolfree`.

**Adapter:** keiner nötig, wahlweise `schoolfree`.

**Schritte:**

1. Skript `oepl-countdown` anlegen. In `CONFIG`:
   - `events`: Liste der Anlässe, zum Beispiel `[{ title: 'Sommerfest', date: '2027-07-18' }, { title: 'Geburtstag Alex', date: '03-21' }]`.
     `JJJJ-MM-TT` gilt einmal, `MM-TT` jedes Jahr (der 29. Februar in anderen Jahren am 1. März). In Blockly ist jeder
     Anlass eine Liste aus Titel und Datum: `[['Sommerfest', '2027-07-18'], ['Geburtstag Alex', '03-21']]`.
   - `schoolHolidays`: Instanz von `schoolfree`, `''` ohne
   - `labels`: `{ days: 'Tage bis', day: 'Tag bis', today: 'heute', schoolHolidays: 'Ferien' }`
2. Skript starten. Es rechnet beim Start, jeden Tag um 00:01 und wenn `schoolfree` die nächsten Ferien ändert. Ein
   Anlass ohne gültiges Datum steht mit seiner Nummer als Warnung im Log.
3. Vorlage "Countdown" kopieren. Ohne kommenden Anlass schreibt das Skript `days` -1; die Vorlage zeigt dann nur den
   Titel.

**Auslöser:** Bei Änderung, **Höchstens pro Tag** 2.

**Skript:** [`oepl-countdown.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.js),
[`oepl-countdown.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.blockly.xml)

## Solarstrom

![Solarstrom in 296x128, 400x300 und 640x384](../../docs/images/de/examples/pv-board.png)

**Wofür:** aktuelle Leistung groß, darunter Ertrag heute und Prognose für morgen, unten die Leistung der letzten 24
Stunden als Kurve.

**Adapter:** ein Adapter des Wechselrichters, zum Beispiel `opendtu`, wahlweise `pvforecast` für die Prognose, dazu ein
Verlaufs-Adapter (`history`, `influxdb` oder `sql`) für die Kurve. Ein Skript braucht es nicht.

**Schritte:**

1. Den Datenpunkt der Leistung im Verlaufs-Adapter protokollieren (Reiter **Objekte**, Zahnrad am Datenpunkt). Ohne
   Verlauf bleibt die Kurve leer.
2. Vorlage "Solarstrom" kopieren.
3. Im Etikett-Dialog die Parameter setzen:
   - **power**: Leistung in W, zum Beispiel `opendtu.0.<Seriennummer>.power` oder `opendtu.0.total.power`
   - **yieldToday**: Ertrag heute in Wh, zum Beispiel `opendtu.0.total.yieldday`
   - **forecastTomorrow**: Prognose für morgen in Wh, zum Beispiel `pvforecast.0.summary.energy.tomorrow`
   - **powerUnit**, **energyUnit**: Einheiten, Vorgabe ` W` und ` kWh`

Die Vorlage rechnet Ertrag und Prognose von Wh in kWh um (Faktor 0,001). Liefert ein Adapter schon kWh, im Editor bei
den Werten `yieldToday` und `forecastTomorrow` den **Faktor** auf 1 setzen. Ohne Prognose den Wert `forecastTomorrow`
und den Parameter **forecastTomorrow** löschen.

**Auslöser:** Im Takt, **Zeitplan** "Alle n Minuten" mit **Takt (min)** 30, **Ruhezeit** 21:00 bis 06:00,
**Höchstens pro Tag** 30.

## Heizung nach Räumen

![Heizung nach Räumen in 296x128, 400x300 und 640x384](../../docs/images/de/examples/heating-rooms.png)

**Wofür:** bis zu vier Räume mit Ist- und Solltemperatur. Ist ein Fenster offen, zeigt das Symbol ein offenes Fenster
und Symbol und Isttemperatur erscheinen in der Farbe Akzent.

**Adapter:** die Thermostate und Fensterkontakte, gleich aus welchem Adapter. Ein Skript braucht es nicht.

**Schritte:**

1. Vorlage "Heizung nach Räumen" in der Größe des Etiketts kopieren. Kleine Etiketten zeigen weniger Räume, sehr kleine
   lassen den Sollwert weg; die Vorlage hat dann nur die Parameter der gezeigten Räume.
2. Im Etikett-Dialog je Raum die Parameter setzen:
   - **label1** bis **label4**: Name des Raums
   - **actual1** bis **actual4**: Isttemperatur
   - **target1** bis **target4**: Solltemperatur
   - **window1** bis **window4**: Fensterkontakt mit `true` bei offenem Fenster
3. Für weniger Räume im Editor die Zeilen der übrigen Räume löschen (Symbol, Name, Ist und Soll), dann ihre Parameter.
   Ein Raum ohne Fensterkontakt bekommt einen eigenen Datenpunkt mit `false`, oder du löschst sein Symbol und den
   Parameter **window**.

**Auslöser:** Bei Änderung, **Auslösende Datenpunkte** die Fensterkontakte und Sollwerte, **Mindestabstand** 15 min,
**Höchstens pro Tag** 24. Die Isttemperatur ändert sich oft und löst deshalb nicht aus; sie kommt bei der nächsten
Sendung mit.

## Lüftungshinweis

![Lüftungshinweis in 296x128, 400x300 und 640x384](../../docs/images/de/examples/ventilate.png)

**Wofür:** Luftfeuchte eines Raums. Ab der Schwelle erscheinen "VENTILATE" und ein Tropfen mit Ausrufezeichen in der
Farbe Akzent.

**Adapter:** ein Feuchtesensor, gleich aus welchem Adapter. Ein Skript braucht es nicht.

**Schritte:**

1. Vorlage "Lüftungshinweis" kopieren.
2. Im Etikett-Dialog die Parameter setzen:
   - **label**: Name des Raums
   - **humidity**: Luftfeuchte in Prozent
   - **limit**: ab diesem Wert der Hinweis (Vorgabe 65)
3. Den Text "VENTILATE" im Editor nach Wunsch ändern, zum Beispiel in "LÜFTEN".

Die Schwelle vergleicht Zahlen. Liefert der Sensor die Feuchte als Text, greift sie nicht zuverlässig.

**Auslöser:** Bei Änderung, **Auslösende Datenpunkte** der Feuchtesensor, **Mindestabstand** 30 min, **Ruhezeit**
22:00 bis 06:00, **Höchstens pro Tag** 24.

## Batterie-Wächter

![Batterie-Wächter in 296x128, 400x300 und 640x384](../../docs/images/de/examples/battery-watch.png)

**Wofür:** Geräte mit schwacher Batterie und Geräte ohne Verbindung, oben die beiden Zähler (ab 1 in der Farbe Akzent),
darunter die Geräte.

**Adapter:** `device-watcher`. Er sammelt die Geräte vieler Adapter in den Listen `devices.lowBatteryList` und
`devices.offlineList`.

**Schritte:**

1. Im Adapter `device-watcher` die Adapter der Geräte auswählen.
2. Skript `oepl-battery-watch` anlegen. In `CONFIG`:
   - `instance`: Instanz von `device-watcher`
   - `labels`: `{ offline: 'offline' }`, Text hinter einem Gerät ohne Verbindung
   - `rows`: Zeilen 1 bis 12
3. Skript starten. Es liest beide Listen beim Start und bei jeder Änderung. Die Spalten der Listen heißen je nach Sprache
   von `device-watcher` anders; das Skript nimmt den ersten Text als Gerätenamen und den letzten Wert als
   Batteriestand.
4. Vorlage "Batterie-Wächter" kopieren.

**Auslöser:** Bei Änderung, **Auslösende Datenpunkte** `0_userdata.0.oepl.battery_watch.lowCount` und
`0_userdata.0.oepl.battery_watch.offlineCount`, **Mindestabstand** 60 min, **Höchstens pro Tag** 12. Ändert sich nur ein
Batteriestand, kommt er bei der nächsten Sendung mit.

**Skript:** [`oepl-battery-watch.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.js),
[`oepl-battery-watch.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.blockly.xml)

## Grillthermometer

![Grillthermometer in 296x128, 400x300 und 640x384](../../docs/images/de/examples/grill.png)

**Wofür:** bis zu zwei Fühler mit Temperatur und Zielwert. Ab dem Zielwert erscheint die Temperatur in der Farbe Akzent.

**Adapter:** das Grillthermometer, zum Beispiel über `mqtt` oder einen eigenen Adapter. Ein Skript braucht es nicht.

**Schritte:**

1. Vorlage "Grillthermometer" kopieren. Kleine Etiketten zeigen nur den ersten Fühler; die Vorlage hat dann nur seine
   Parameter.
2. Im Etikett-Dialog die Parameter setzen:
   - **name1**, **name2**: Name des Fühlers, zum Beispiel "Steak" und "Grill"
   - **temp1**, **temp2**: Temperatur
   - **target1**, **target2**: Zielwert als Zahl (Vorgabe 56 und 250)
   - **unit**: Einheit, Vorgabe ` °C`
3. Mit einem Fühler im Editor die Zeile des zweiten löschen (Name, Temperatur, Zielwert), dann seine Parameter.

**Auslöser:** Im Takt, **Zeitplan** "Alle n Minuten" mit **Takt (min)** 15, **Höchstens pro Tag** 40. Nach dem Grillen
wieder "Nur per Befehl".

## Serverstatus

![Serverstatus in 296x128, 400x300 und 640x384](../../docs/images/de/examples/server-status.png)

**Wofür:** Auslastung von CPU, Arbeitsspeicher und Speicher in Prozent mit Balken, darunter die letzte Sicherung. Ab
90 % erscheint der Wert in der Farbe Akzent.

**Adapter:** ein Adapter mit Werten in Prozent, zum Beispiel `proxmox` (`proxmox.0.node_<Name>.cpu`,
`proxmox.0.node_<Name>.memory.used_lev`, `proxmox.0.storage.<Speicher>.used_lev`). Ein Skript braucht es nicht.

**Schritte:**

1. Vorlage "Serverstatus" kopieren.
2. Im Etikett-Dialog die Parameter setzen:
   - **cpu**, **ram**, **disk**: Auslastung in Prozent
   - **lastBackup**: Zeitpunkt der letzten Sicherung als Zeitstempel. Ohne passenden Datenpunkt einen eigenen ohne
     Wert anlegen; die Vorlage zeigt dann "Backup -".
   - **dateFormat**: Format der Zeit, Vorgabe `DD.MM. hh:mm`

**Auslöser:** Im Takt, **Zeitplan** "Cron-Ausdruck" `0 */2 * * *`, **Höchstens pro Tag** 12.

## Gerätestatus mit device-reminder

![Gerätestatus in 384x168](../../docs/images/de/examples/device-status-384x168.png)

**Wofür:** Waschmaschine, Trockner oder Spülmaschine: Status, Fortschritt als Balken und Restzeit. Nach dem Ende steht
"Done" bis zum nächsten Start, höchstens 12 Stunden.

**Adapter:** `device-reminder`. Er erkennt Start und Ende am Stromverbrauch, kennt aber weder Fortschritt noch Restzeit.
Das Skript schätzt beide aus der Dauer des letzten Laufs: Fortschritt in Stufen von 25 %, Restzeit auf 10 Minuten
aufgerundet. So sendet das Etikett nicht bei jeder Messung.

**Schritte:**

1. Das Gerät in `device-reminder` anlegen und einmal laufen lassen. Erst danach gibt es eine letzte Laufzeit; beim
   ersten Lauf bleibt die Restzeit `--`.
2. Skript `oepl-device-progress` anlegen. In `CONFIG`:
   - `device`: das Gerät, zum Beispiel `device-reminder.0.Washing machine`
   - `labels`: `{ running: 'Läuft', done: 'Fertig', off: 'Aus' }`
   - `doneHours`: wie lange "Fertig" stehen bleibt
3. Skript starten. Es liest den Text für "läuft" aus den Einstellungen von `device-reminder`, rechnet bei jeder Änderung
   und alle 5 Minuten.
4. Vorlage "Gerätestatus" kopieren und im Etikett-Dialog **status**, **progress** und **remaining** auf
   `0_userdata.0.oepl.device_progress.status`, `.progress` und `.remaining` setzen. Den Text " min left" ändert der
   Editor beim Wert `remaining` (Feld **Einheit**).

**Auslöser:** Bei Änderung, **Mindestabstand** 10 min, **Höchstens pro Tag** 48. Ein Lauf von 2,5 Stunden ergibt rund
16 Sendungen. Ist die Grenze erreicht, sendet der Adapter Änderungen erst am nächsten Tag wieder, und das Etikett zeigt bis zur
nächsten Änderung die alte Restzeit statt "Fertig". Die Grenze muss also für alle Läufe eines Tages reichen.

**Skript:** [`oepl-device-progress.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.js),
[`oepl-device-progress.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.blockly.xml)

Die Bilder zeichnet der Renderer des Adapters mit erfundenen Testwerten der Vorlagen.
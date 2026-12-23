---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/13-examples.md
title: Beispiele
hash: gDLpg4DttUmgrn+028EUzbceq2Ggu/ETSIwskvcO0Yo=
---
# Beispiele

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Zurück: [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md) | Weiter:
[Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md)

Die Beispiele verbinden eine Bibliotheksvorlage mit Daten von anderen Adaptern: Einkaufslisten, Kalendern, Telegram, Wetter, Solarstrom, Heizung und Geräten. Wenn die Daten nicht in einer passenden Form vorliegen, bereitet ein kleines Skript sie auf und schreibt sie in einen eigenen Ordner unterhalb von `0_userdata.0`. Die Vorlage liest diesen Ordner. Jedes Skript gibt es als JavaScript und als Blockly mit derselben Wirkung.

| Beispiel                                                                                                           | Vorlage                 | Daten von                                    | Skript                 |
| ------------------------------------------------------------------------------------------------------------------ | ----------------------- | -------------------------------------------- | ---------------------- |
| [Speiseplan](#meal-plan)                                                                                           | Speiseplan              | Kalender (`ical`), Telegram                  | `oepl-meal-plan`       |
| [Einkaufsliste Bring](#shopping-lists-bring-and-alexa)                                                             | Einkaufsliste Bring     | `bring`                                      | `oepl-shopping-bring`  |
| [Einkaufsliste Alexa](#shopping-lists-bring-and-alexa)                                                             | Einkaufsliste Alexa     | `alexa2`                                     | `oepl-shopping-alexa`  |
| [Pinnwand](#pinboard)                                                                                              | Pinnwand                | Telegramm                                    | `oepl-pinboard`        |
| [Abfall und Termine](#waste-and-appointments)                                                                      | Abfall und Termine      | Kalender (`ical`), `feiertage`, `schoolfree` | `oepl-waste-agenda`    |
| [Wetter des Tages](#weather-of-the-day)                                                                            | Wetter des Tages        | Wetter-Adapter, optional `iceroad`           | kein Skript            |
| [Countdown](#countdown)                                                                                            | Countdown               | eigene Ereignisse, optional `schoolfree`     | `oepl-countdown`       |
| [Solarstrom](#solar-power)                                                                                         | Solarenergie            | Wechselrichter, Verlauf                      | kein Skript            |
| [Heizung nach Raum](#heating-by-room)                                                                              | Heizung nach Raum       | Thermostate, Fensterkontakte                 | kein Skript            |
| [Lüftungshinweis](#ventilation-hint)                                                                               | Lüftungshinweis         | Feuchtigkeitssensor                          | kein Skript            |
| [Batteriewächter](#battery-watch)                                                                                  | Batteriewächter         | `device-watcher`                             | `oepl-battery-watch`   |
| [Gerätestatus](#device-status-with-device-reminder)                                                                | Gerätestatus            | `device-reminder`                            | `oepl-device-progress` |
| [Grillthermometer](#grill-thermometer)                                                                             | Grillthermometer        | Fühler, zum Beispiel über `mqtt`             | kein Skript            |
| [Serverstatus](#server-status)                                                                                     | Serverstatus            | zum Beispiel `proxmox`                       | kein Skript            |
| [Hinweis an der Tür](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples)       | Hinweis (keine Vorlage) | Türklingel                                   | `oepl-notice-doorbell` |
| [Waschmaschine fertig](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples)     | Hinweis (keine Vorlage) | Steckdose mit Strommessung                   | `oepl-notice-washer`   |
| [Bild per Telegram taggen](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples) | keiner                  | Telegramm                                    | `oepl-telegram-image`  |

Die Skripte liegen im Repository unter
[`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts):
`<name>.js` für JavaScript, `<name>.blockly.xml` für Blockly.

## Vor dem ersten Beispiel

1. **Die Symbolschrift hochladen.** Die neuen Vorlagen verwenden Symbole aus der zweiten Symbolschrift `oepl-mdi-2.ttf` (Besteck,
   Einkaufswagen, Pinnadel und andere). Für die JSON-Übertragung muss sie auf allen APs liegen: Laden Sie sie im Reiter **AP-Einstellungen**
   unter **Schriftarten und Platz** hoch oder im Editor über den Hinweis "Symbolschriften nicht auf allen APs". Ohne sie wird das Layout
   als Bild gesendet.
2. **Das Skript anlegen.** Legen Sie ein neues Skript im Adapter `javascript` (Version 7 oder neuer) an:
   - **JavaScript:** Typ "JavaScript" wählen und den Inhalt von `<name>.js` einfügen.
   - **Blockly:** Typ "Blockly" wählen, in der Werkzeugleiste **Blöcke importieren** wählen und den Inhalt von `<name>.blockly.xml` einfügen.
     Die Blockly-Version liest Zustände mit den Standardblöcken; dafür muss die Option "Nicht alle Zustände beim Start abonnieren" in den Einstellungen des Adapters `javascript` ausgeschaltet sein (Standard).
3. **Die Einstellungen anpassen.** Am Anfang des Skripts steht `CONFIG` (in Blockly die ersten "setze ... auf"-Blöcke). Der Kopf des
   Skripts erklärt jede Einstellung. `folder` ist der Zielordner und muss unterhalb von `0_userdata.0` liegen.
4. **Das Skript starten.** Das Skript legt seine Zustände im Zielordner an und füllt sie. Fehler und Hinweise stehen im
   Protokoll des Adapters `javascript`; das Skript schreibt niemals Texte aus Listen und Nachrichten in das Protokoll.
5. **Die Vorlage kopieren.** Kopieren Sie im Reiter **Layouts** die Vorlage in der Größe des Tags mit **Aus Bibliothek**
   ([Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#library)). Der Parameter **folder** nennt den Ordner, den die Vorlage liest
   (Standard wie im Skript). Ändern Sie `folder` im Skript, tragen Sie im Dialog des Tags denselben Ordner als Parameter ein.
6. **Das Tag zuweisen** mit dem empfohlenen Auslöser ([Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#triggers)), danach **Probe senden**.

**Lange Listen werden als Bild gesendet.** Jede TrueType-Zeile kostet den AP Zeit zum Zeichnen. Ab etwa acht Zeilen schätzt der Adapter die Zeichenzeit, die über dem Limit liegt, und sendet das Layout als Bild. Das ist so gewollt und sieht gleich aus.

**Maximale Zeilen:** Umbrochene Texte haben im Editor das Feld **Maximale Zeilen**. Passt ein Text nicht in diese Anzahl von
Zeilen, endet die letzte mit `...`. Die Vorlagen nutzen das für Gerichte und Pinnwandtexte. Adapter bis 0.6.1 kennen das Feld nicht und zeichnen alle Zeilen.

**Export:** Die Vorlagen lesen Zustände wie `{{param.folder}}.item1`. **Exportieren** macht sie zu einem Parameter ohne
Standardwert, wie bei jedem Zustand ([Export und Import](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)). Wenn Sie ein exportiertes Beispiel importieren, wählen Sie
die Zustände im Dialog des Tags erneut aus oder kopieren Sie die Vorlage erneut aus der Bibliothek.

## Telegram: wer schreiben darf

Pinnwand und Speiseplan nehmen Nachrichten vom Adapter `telegram` entgegen. So schreiben keine Fremden auf das Tag:

- **Im Skript:** Tragen Sie in `allowedUserIds` die Telegram-Benutzer-IDs ein, zum Beispiel `['123456789']`. Der Zustand
  `telegram.0.communicate.requestUserId` zeigt die ID der letzten Nachricht. Nur diese Benutzer dürfen schreiben.
- **Oder im Adapter `telegram`:** Schalten Sie "Keine neuen Benutzer akzeptieren" ein. Dann dürfen bei leerer Liste alle Benutzer schreiben, die der Adapter bereits kennt.

Bei leerer Liste und ausgeschalteter Option "Keine neuen Benutzer akzeptieren" nimmt das Skript keine Nachricht an und warnt beim Start. Ein Passwort
im Adapter `telegram` allein genügt für das Skript nicht: Skripte können nicht sehen, ob eines gesetzt ist.

Nur private Nachrichten an den Bot zählen. Das Skript übernimmt niemals Beiträge aus Gruppen und Kanälen, auch nicht von erlaubten Benutzern: Bei Kanalbeiträgen meldet der Adapter `telegram` keinen Absender, sodass jeder mit einem eigenen Kanal schreiben könnte.
`allowedUserIds` muss eine Liste in eckigen Klammern sein, andernfalls bricht das Skript mit einer Warnung ab.

Jede Telegram-Nachricht geht auch an `text2command`, wenn der Adapter `telegram` entsprechend eingerichtet ist. Ein Wort einer Regel kann dann etwas umschalten, und bei unbekanntem Text kann `text2command` im Chat antworten. Wählen Sie daher Schlüsselwörter wie `Board:` und `Meal`, auf die keine Ihrer Regeln reagiert, und schreiben Sie Nachrichten ohne Wörter aus den Regeln.

Wenn der Bot `Board: ...` mit "I don't understand ..." antwortet, stammt die Antwort von `text2command` und nicht vom Skript. Sie können sie ignorieren: Das Skript hat die Nachricht trotzdem übernommen. Um sie auszublenden, aktivieren Sie in `text2command` die Option "Do not answer "I don't understand" if no rules found". Dies gilt dann für alle Nachrichten.

## Speiseplan

![Speiseplan in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/meal-plan.png)

**Wofür:** Das heutige und das morgige Essen, mit passendem Symbol.

**Adapter:** `ical` mit einem eigenen Kalender für den Speiseplan, optional `telegram`.

**Schritte:**

1. Erstellen Sie einen eigenen Kalender (zum Beispiel "Speiseplan" in Google Calendar) mit einem ganztägigen Termin pro Tag, Titel = Essen.
2. Tragen Sie die iCal-Adresse des Kalenders als weiteren Kalender im Adapter `ical` mit dem Namen "Speiseplan" ein. Die geheime Adresse wird nur dort gespeichert.
3. Erstellen Sie das Skript `oepl-meal-plan`. Die Standardwerte in `CONFIG` sind Englisch (`keyword: 'Meal'`, `today`, `tomorrow`, `Sun` bis `Sat`); `calendarName` muss mit dem Namen in den Einstellungen von `ical` übereinstimmen. Fügen Sie eigene Wörter zu `icons` hinzu.
4. Kopieren Sie die Vorlage "Speiseplan".

**Telegram fügt hinzu und gewinnt:** `Meal today: Pizza`, `Meal tomorrow: Soup`, `Meal Fri: Fish` (ein Wochentag bedeutet den nächsten solchen Tag ab heute). `Meal Fri: -` nimmt die Ergänzung zurück. Das Skript schreibt niemals in den Kalender; Ergänzungen werden im Zustand `overrides` gespeichert und nach ihrem Tag verworfen.

**Auslöser:** Bei Änderung, **Auslösende Zustände** `0_userdata.0.oepl.meal_plan.today` und `0_userdata.0.oepl.meal_plan.tomorrow`, **Höchstens pro Tag** 10.

**Skript:** [`oepl-meal-plan.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.js), [`oepl-meal-plan.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.blockly.xml)

## Einkaufslisten Bring und Alexa

![Einkaufsliste in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/shopping-bring.png)

**Wofür:** Die offenen Einträge einer Einkaufsliste mit ihrer Anzahl in der Kopfzeile. Kleine Kacheln zeigen weniger Zeilen, große zeigen sie größer oder in zwei Spalten.

**Adapter:** `bring` (melden Sie sich mit E-Mail-Adresse und Passwort des Bring!-Kontos in den Instanzeinstellungen an; wenn Sie sich bei Bring! nur mit Google oder Apple anmelden, legen Sie zuerst ein Passwort für das Konto fest) oder `alexa2` mit der Option "Synchronize Lists (e.g. Todo)".

**Schritte:**

1. **Bring:** Suchen Sie im Tab Objekte die Liste unter `bring.0` (der Ordner ist nach der internen ID der Liste benannt, ihr Name steht in der Spalte Name) und tragen Sie die ID ihres Datenpunkts `content` in `CONFIG.source` von `oepl-shopping-bring` ein. **Alexa:** Aktivieren Sie "Synchronize Lists (e.g. Todo)" im Adapter `alexa2`. Suchen Sie die Liste unter `alexa2.0.Lists` und tragen Sie die ID ihres Datenpunkts `json` in `CONFIG.source` von `oepl-shopping-alexa` ein. Das Skript zeigt erledigte Einträge nicht an.
2. Starten Sie das Skript. Es schreibt `item1` nach `item12` und `count`.
3. Kopieren Sie die Vorlage "Shopping list Bring" oder "Shopping list Alexa" und ändern Sie den Titel im Kachel-Dialog als Parameter **title**.

**Auslöser:** Bei Änderung, **Sammelpause** 120 s, **Mindestintervall** 15 min, **Ruhezeit** 22:00 bis 06:00, **Höchstens pro Tag** 20. So wird beim Einkaufen nicht jeder einzelne Eintrag gesendet.

**Skript:** [`oepl-shopping-bring.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.js), [`oepl-shopping-bring.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.blockly.xml), [`oepl-shopping-alexa.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.js), [`oepl-shopping-alexa.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.blockly.xml)

## Pinnwand

![Pinnwand in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/pinboard.png)

**Wofür:** Eine kurze Nachricht für alle im Haushalt, geschrieben über Telegram, mit Absender und Uhrzeit.

**Adapter:** `telegram` (siehe [Telegram: wer darf schreiben](#telegram-who-may-write)).

**Schritte:**

1. Erstellen Sie das Skript `oepl-pinboard`. Tragen Sie die erlaubten Benutzer in `allowedUserIds` ein. `keyword` ist standardmäßig `Board:`.
2. Kopieren Sie die Vorlage "Pinnwand" und ändern Sie den Titel als Parameter **title**.
3. Schreiben Sie eine Nachricht: `Board: Back at 6 pm, dinner is in the fridge.` `Board: -` leert die Pinnwand. Das Skript ignoriert andere Nachrichten.

Das Skript entfernt Steuer- und Richtungszeichen und kürzt lange Texte (`textLength`, Standard 200 Zeichen). Passt der Text nicht in die Kachel, endet er mit `...`.

**Auslöser:** Bei Änderung, **Sperrzeit** 10 s, **Höchstens pro Tag** 20.

**Skript:** [`oepl-pinboard.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.js),
[`oepl-pinboard.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.blockly.xml)

## Abfall und Termine

![Abfall und Termine in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/waste-agenda.png)

**Wofür:** Welche Tonne morgen abgeholt wird (in der Akzentfarbe), gesetzliche oder Schulferien sowie die Termine von heute und morgen.

**Adapter:** `ical` mit Abfall- und Terminkalendern, optional `feiertage` und `schoolfree`.

**Schritte:**

1. Erstellen Sie das Skript `oepl-waste-agenda`. Setzen Sie in `CONFIG`:
   - `calendars`: Namen der Kalender aus den Einstellungen von `ical`, leer = alle
   - `excludeCalendars`: Kalender, die nie angezeigt werden, zum Beispiel `['Meal plan']`
   - `wasteCalendars`: Kalender, deren Termine alle als Abfuhr zählen, zum Beispiel `['Waste']` für den Abfallkalender Ihrer Stadt. Das ist der sichere Weg.
   - `wasteWords`: Wörter der Abfalltermine, zum Beispiel `['waste', 'recycling', 'trash']`. Auch ein Teil eines Wortes zählt: `'bin'` würde auch "Robin" und "Kabinett" finden. Wählen Sie Wörter, die in keinem anderen Termin vorkommen.
   - `labels`: Texte auf der Kachel
   - `holidays`, `schoolHolidays`: Instanzen von `feiertage` und `schoolfree`, `''` ohne
2. Starten Sie das Skript. Es berechnet beim Start, bei jeder Änderung der Kalender und alle 15 Minuten.
3. Kopieren Sie die Vorlage "Abfall und Termine" und ändern Sie den Titel im Parameter **title**.

**Auslöser:** Bei Änderung, **Ruhezeit** 22:00 bis 05:00, **Höchstens pro Tag** 10.

**Skript:** [`oepl-waste-agenda.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.js),
[`oepl-waste-agenda.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.blockly.xml)

## Wetter des Tages

![Wetter des Tages in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/weather-day.png)

**Wofür:** Höchst- und Tiefstwert, Beschreibung und Regenwahrscheinlichkeit des Tages. Ab der Regengrenze zeigt das Symbol Regen an. Besteht die Gefahr von Glätte, erscheint unten in der Akzentfarbe "Glätte" mit einem Warnsymbol.

**Adapter:** ein Wetter-Adapter mit Tagesvorhersage, zum Beispiel `daswetter` (Zustände unterhalb von `daswetter.0.location_1.ForecastDaily.Day_1`), optional `iceroad` für Glätte. Ein Skript ist nicht nötig: Die Vorlage liest die Zustände direkt.

**Schritte:**

1. Kopieren Sie die Vorlage "Wetter des Tages".
2. Setzen Sie die Parameter im Dialog der Kachel:
   - **max**, **min**: Höchst- und Tiefstwert (mit `daswetter` `Temperature_Max`, `Temperature_Min`)
   - **description**: Beschreibung (`symbol_description`)
   - **rain**: Regenwahrscheinlichkeit in Prozent (`Rain_Probability`), **rainLimit**: ab diesem Wert das Regensymbol (Standard 50)
   - **ice**: Zustand, der bei Glätte `true` ist, zum Beispiel `iceroad.0.<n>.forecastIsIce`
   - **unit**: Einheit, Standard ` °C`
3. Ohne `iceroad`: Löschen Sie im Editor das Symbol `ice-icon`, den Text `ice-text` und den Parameter **ice**. Jeder Parameter ist erforderlich, solange das Layout ihn verwendet.

Die Regengrenze vergleicht Zahlen. Gibt der Wetter-Adapter die Wahrscheinlichkeit als Text aus, funktioniert sie nicht zuverlässig.

**Auslöser:** In einem Intervall, **Zeitplan** "Cron-Ausdruck" `0 5,11,16 * * *`, **Höchstens pro Tag** 3.

## Countdown

![Countdown in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/countdown.png)

**Wofür:** Tage bis zum nächsten Ereignis, groß in der Mitte, darunter das Ereignis und das Datum. Geburtstage wiederholen sich jährlich; die nächsten Schulferien stammen bei Bedarf von `schoolfree`.

**Adapter:** keiner nötig, optional `schoolfree`.

**Schritte:**

1. Erstellen Sie das Skript `oepl-countdown`. Setzen Sie in `CONFIG`:
   - `events`: Liste der Ereignisse, zum Beispiel `[{ title: 'Summer party', date: '2027-07-18' }, { title: 'Birthday Alex', date: '03-21' }]`. `YYYY-MM-DD` zählt einmal, `MM-DD` jedes Jahr (29. Februar fällt in anderen Jahren auf den 1. März). In Blockly ist jedes Ereignis eine Liste aus Titel und Datum: `[['Summer party', '2027-07-18'], ['Birthday Alex', '03-21']]`.
   - `schoolHolidays`: Instanz von `schoolfree`, `''` ohne
   - `labels`: Texte auf der Kachel
2. Starten Sie das Skript. Es berechnet beim Start, jeden Tag um 00:01 und wenn `schoolfree` die nächsten Ferien ändert. Ein Ereignis ohne gültiges Datum wird im Log mit seiner Nummer in einer Warnung gemeldet.
3. Kopieren Sie die Vorlage "Countdown". Gibt es kein bevorstehendes Ereignis, schreibt das Skript `days` -1; die Vorlage zeigt dann nur den Titel an.

**Auslöser:** Bei Änderung, **Höchstens pro Tag** 2.

**Skript:** [`oepl-countdown.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.js),
[`oepl-countdown.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.blockly.xml)

## Solarenergie

![Solarstrom in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/pv-board.png)

**Wofür:** die aktuelle Leistung groß, darunter der Ertrag von heute und die Prognose für morgen, unten die Leistung der letzten 24 Stunden als Diagramm.

**Adapter:** ein Adapter des Wechselrichters, zum Beispiel `opendtu`, optional `pvforecast` für die Prognose, und ein Historien-Adapter (`history`, `influxdb` oder `sql`) für das Diagramm. Ein Skript ist nicht nötig.

**Schritte:**

1. Protokollieren Sie den Zustand des Power-Datenpunkts im History-Adapter (Reiter **Objekte**, Zahnrad beim Datenpunkt). Ohne History bleibt das Diagramm leer.
2. Kopieren Sie die Vorlage "Solar power".
3. Legen Sie die Parameter im Dialog des Tags fest:
   - **power**: Leistung in W, zum Beispiel `opendtu.0.<serial number>.power` oder `opendtu.0.total.power`
   - **yieldToday**: Ertrag von heute in Wh, zum Beispiel `opendtu.0.total.yieldday`
   - **forecastTomorrow**: Prognose für morgen in Wh, zum Beispiel `pvforecast.0.summary.energy.tomorrow`
   - **powerUnit**, **energyUnit**: Einheiten, Standard ` W` und ` kWh`

Die Vorlage rechnet Ertrag und Prognose von Wh in kWh um (Faktor 0,001). Liefert ein Adapter bereits kWh, setzen Sie im Editor den **Faktor** der Werte `yieldToday` und `forecastTomorrow` auf 1. Ohne Prognose löschen Sie den Wert `forecastTomorrow` und den Parameter **forecastTomorrow**.

**Auslöser:** In einem Intervall, **Zeitplan** "Alle n Minuten" mit **Intervall (min)** 30, **Ruhezeit** 21:00 bis 06:00, **Maximal pro Tag** 30.

## Heizung nach Raum

![Heizung nach Raum in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/heating-rooms.png)

**Wofür:** bis zu vier Räume mit Ist- und Solltemperatur. Ist ein Fenster geöffnet, zeigt das Symbol ein offenes Fenster, und das Symbol sowie die Isttemperatur erscheinen in der Akzentfarbe.

**Adapter:** die Thermostate und Fensterkontakte, aus beliebigen Adaptern. Es wird kein Skript benötigt.

**Schritte:**

1. Kopieren Sie die Vorlage "Heating by room" in der Größe des Tags. Kleine Tags zeigen weniger Räume, sehr kleine lassen den Sollwert weg; die Vorlage hat dann nur die Parameter der angezeigten Räume.
2. Legen Sie die Parameter jedes Raums im Dialog des Tags fest:
   - **label1** bis **label4**: Name des Raums
   - **actual1** bis **actual4**: Isttemperatur
   - **target1** bis **target4**: Solltemperatur
   - **window1** bis **window4**: Fensterkontakt, der `true` ist, wenn das Fenster geöffnet ist
3. Bei weniger Räumen löschen Sie im Editor die Zeilen der übrigen Räume (Symbol, Name, Ist- und Solltemperatur) und danach deren Parameter. Für einen Raum ohne Fensterkontakt legen Sie einen eigenen Datenpunkt mit `false` an oder löschen dessen Symbol und den Parameter **window**.

**Auslöser:** Bei Änderung, **Auslösende Datenpunkte** die Fensterkontakte und Sollwerte, **Mindestintervall** 15 min, **Maximal pro Tag** 24. Die Isttemperatur ändert sich oft und löst daher nicht aus; sie wird beim nächsten Senden mitgeliefert.

## Lüftungshinweis

![Lüftungshinweis in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/ventilate.png)

**Wofür:** die Luftfeuchtigkeit eines Raums. Ab dem Grenzwert erscheinen "VENTILATE" und ein Tropfen mit Ausrufezeichen in der Akzentfarbe.

**Adapter:** ein Feuchtigkeitssensor, aus beliebigen Adaptern. Es wird kein Skript benötigt.

**Schritte:**

1. Kopieren Sie die Vorlage "Ventilation hint".
2. Legen Sie die Parameter im Dialog des Tags fest:
   - **label**: Name des Raums
   - **humidity**: Luftfeuchtigkeit in Prozent
   - **limit**: ab diesem Wert erscheint der Hinweis (Standard 65)
3. Den Text "VENTILATE" können Sie im Editor bei Bedarf ändern.

Der Grenzwert vergleicht Zahlen. Liefert der Sensor die Luftfeuchtigkeit als Text, funktioniert er nicht zuverlässig.

**Auslöser:** Bei Änderung, **Auslösende Datenpunkte** der Feuchtigkeitssensor, **Mindestintervall** 30 min, **Ruhezeit** 22:00 bis 06:00, **Maximal pro Tag** 24.

## Batterie-Überwachung

![Batterie-Überwachung in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/battery-watch.png)

**Wofür:** Geräte mit schwacher Batterie und Geräte ohne Verbindung. Oben stehen die zwei Zähler (ab 1 in der Akzentfarbe), darunter die Geräte.

**Adapter:** `device-watcher`. Er sammelt die Geräte vieler Adapter in den Listen `devices.lowBatteryList` und `devices.offlineList`.

**Schritte:**

1. Wählen Sie die Adapter der Geräte im Adapter `device-watcher` aus.
2. Legen Sie das Skript `oepl-battery-watch` an. In `CONFIG`:
   - `instance`: Instanz von `device-watcher`
   - `labels`: `{ offline: 'offline' }`, Text nach einem Gerät ohne Verbindung
   - `rows`: Zeilen 1 bis 12
3. Starten Sie das Skript. Es liest beide Listen beim Start und bei jeder Änderung. Die Spalten der Listen haben je nach Sprache von `device-watcher` unterschiedliche Namen; das Skript nimmt den ersten Text als Gerätenamen und den letzten Wert als Batteriestand.
4. Kopieren Sie die Vorlage "Battery watch".

**Auslöser:** Bei Änderung, **Auslösende Datenpunkte** `0_userdata.0.oepl.battery_watch.lowCount` und `0_userdata.0.oepl.battery_watch.offlineCount`, **Mindestintervall** 60 min, **Maximal pro Tag** 12. Ändert sich nur ein Batteriestand, wird er beim nächsten Senden mitgeliefert.

**Skript:** [`oepl-battery-watch.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.js), [`oepl-battery-watch.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.blockly.xml)

## Grillthermometer

![Grillthermometer in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/grill.png)

**Wofür:** bis zu zwei Fühler mit Temperatur und Zieltemperatur. Ab der Zieltemperatur erscheint die Temperatur in der Akzentfarbe.

**Adapter:** das Grillthermometer, zum Beispiel über `mqtt` oder einen eigenen Adapter. Es wird kein Skript benötigt.

**Schritte:**

1. Kopieren Sie die Vorlage "Grill thermometer". Kleine Tags zeigen nur den ersten Fühler; die Vorlage hat dann nur dessen Parameter.
2. Legen Sie die Parameter im Dialog des Tags fest:
   - **name1**, **name2**: Name des Fühlers, zum Beispiel "Steak" und "Grill"
   - **temp1**, **temp2**: Temperatur
   - **target1**, **target2**: Zieltemperatur als Zahl (Standard 56 und 250)
   - **unit**: Einheit, Standard ` °C`
3. Bei einem Fühler löschen Sie im Editor die Zeile des zweiten (Name, Temperatur, Zieltemperatur) und danach dessen Parameter.

**Auslöser:** In einem Intervall, **Zeitplan** "Alle n Minuten" mit **Intervall (min)** 15, **Maximal pro Tag** 40. Nach dem Grillen zurück auf "Nur auf Befehl".

## Server-Status

![Server-Status in 296x128, 400x300 und 640x384](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/server-status.png)

**Wofür:** Auslastung von CPU, Arbeitsspeicher und Speicher in Prozent mit Balken, darunter das letzte Backup. Ab 90 % erscheint der Wert in der Akzentfarbe.

**Adapter:** ein Adapter mit Werten in Prozent, zum Beispiel `proxmox` (`proxmox.0.node_<name>.cpu`, `proxmox.0.node_<name>.memory.used_lev`, `proxmox.0.storage.<storage>.used_lev`). Es wird kein Skript benötigt.

**Schritte:**

1. Kopieren Sie die Vorlage "Server status".
2. Legen Sie die Parameter im Dialog des Tags fest:
   - **cpu**, **ram**, **disk**: Auslastung in Prozent
   - **lastBackup**: Zeitpunkt des letzten Backups als Zeitstempel. Ohne passenden Datenpunkt erstellen Sie einen eigenen ohne Wert; die Vorlage zeigt dann "Backup -" an.
   - **dateFormat**: Format der Zeit, Standard `DD.MM. hh:mm`

**Auslöser:** In einem Intervall, **Zeitplan** "Cron-Ausdruck" `0 */2 * * *`, **Höchstens pro Tag** 12.

## Gerätestatus mit Geräte-Erinnerung

![Gerätestatus in 384x168](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/device-status-384x168.png)

**Wofür:** Waschmaschine, Trockner oder Geschirrspüler: Status, Fortschritt als Balken und verbleibende Zeit. Nach dem Ende bleibt "Done" bis zum nächsten Start stehen, höchstens 12 Stunden.

**Adapter:** `device-reminder`. Er erkennt Start und Ende anhand des Stromverbrauchs, kennt aber weder Fortschritt noch verbleibende Zeit. Das Skript schätzt beides anhand der Dauer des letzten Laufs: Fortschritt in Schritten von 25 %, verbleibende Zeit aufgerundet auf 10 Minuten. So sendet der Tag nicht bei jedem Messwert.

**Schritte:**

1. Legen Sie das Gerät in `device-reminder` an und lassen Sie es einmal laufen. Erst dann gibt es einen Zeitpunkt des letzten Laufs; während des ersten Laufs bleibt die verbleibende Zeit `--`.
2. Erstellen Sie das Skript `oepl-device-progress`. In `CONFIG`:
   - `device`: das Gerät, zum Beispiel `device-reminder.0.Washing machine`
   - `labels`: `{ running: 'Running', done: 'Done', off: 'Off' }`
   - `doneHours`: wie lange "Done" stehen bleibt
3. Starten Sie das Skript. Es liest den Text für "running" aus den Einstellungen von `device-reminder` und berechnet bei jeder Änderung sowie alle 5 Minuten neu.
4. Kopieren Sie die Vorlage "Device status" und setzen Sie **status**, **progress** und **remaining** im Dialog des Tags auf `0_userdata.0.oepl.device_progress.status`, `.progress` und `.remaining`. Der Text " min left" wird im Editor beim Wert `remaining` (Feld **Unit**) geändert.

**Auslöser:** Bei Änderung, **Mindestintervall** 10 min, **Höchstens pro Tag** 48. Ein Lauf von 2,5 Stunden ergibt etwa 16 Sendungen. Ist das Limit erreicht, sendet der Adapter Änderungen erst am nächsten Tag wieder, und bis zur nächsten Änderung zeigt der Tag die alte verbleibende Zeit statt "Done" an. Das Limit muss also für alle Läufe eines Tages ausreichen.

**Skript:** [`oepl-device-progress.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.js), [`oepl-device-progress.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.blockly.xml)

Die Bilder werden vom Renderer des Adapters mit erfundenen Testwerten der Vorlagen gezeichnet.
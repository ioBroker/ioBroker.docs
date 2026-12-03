---
chapters: {"pages":{"en/adapterref/iobroker.smart-text2command/README.md":{"title":{"en":"ioBroker.smart-text2command"},"content":"en/adapterref/iobroker.smart-text2command/README.md"},"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md":{"title":{"en":"Testanleitung ohne echte Geräte"},"content":"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md"},"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md":{"title":{"en":"Example sentences for smart-text2command (English)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md"},"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md":{"title":{"en":"Beispielsätze für smart-text2command (Deutsch)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md":{"title":{"en":"`sendTo`-API für andere ioBroker-Adapter"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md":{"title":{"en":"Konfigurierte `sendTo`-Aktion für eigene Intents"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md"},"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md":{"title":{"en":"Entwicklung und technische Architektur"},"content":"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md"},"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md":{"title":{"en":"ioBroker.smart-text2command – Technische Spezifikation"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smart-text2command/README.md
title: ioBroker.smart-text2command
hash: +OAayjbZkn+t1Ucz2Q1UOZl2tcpQvyLVTJbEsIEkoD4=
---
# ioBroker.smart-text2command

![npm-Version](https://img.shields.io/npm/v/iobroker.smart-text2command.svg)
![npm-Downloads](https://img.shields.io/npm/dm/iobroker.smart-text2command.svg)
![Installationen](https://iobroker.live/badges/smart-text2command-installed.svg)
![Stabile Version](https://iobroker.live/badges/smart-text2command-stable.svg)

![Logo](https://raw.githubusercontent.com/oweitman/ioBroker.smart-text2command/main/admin/smart-text2command.png)

**smart-text2command** versteht deutsche und englische Textbefehle für freigegebene ioBroker-Geräte. Die Textanalyse und die Befehlsverarbeitung laufen lokal. Sie können Befehle im Testlabor eingeben, einen anderen Adapter über `sendTo` anbinden oder Text nur zur Analyse in den Datenpunkt `input.text` schreiben. Der Adapter enthält keine Spracherkennung (Speech-to-Text, STT). Den erkannten Text kann ein externer Dienst liefern.

## Schnellstart

Sie benötigen **Node.js 22 oder neuer** und **ioBroker Admin 8 oder neuer**. Für einen ersten Test reicht ein virtueller Datenpunkt unter `0_userdata.0` aus. Die [Testanleitung für Installationen ohne physische Geräte](/#/docs/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md) erklärt Schritt für Schritt, wie Sie einen solchen Datenpunkt anlegen.

1. Installieren und aktivieren Sie `smart-text2command`. Warten Sie, bis `info.modelStatus` den Wert `ready` hat. Das Training kann beim ersten Start oder nach Änderungen an den mitgelieferten Trainingsdaten eine Weile dauern.
2. Weisen Sie in ioBroker unter **Aufzählungen** das Gerät oder seinen Kanal mindestens einem **Raum oder einer Funktion** zu. Legen Sie zum Beispiel im Raum „Wohnzimmer“ einen Kanal „Lampe“ mit einem booleschen Datenpunkt `POWER` an, mit der Rolle `switch`, `read: true` und `write: true`.
3. Öffnen Sie in den Adaptereinstellungen **Geräte** und wählen Sie bei Bedarf **Geräte neu einlesen**. Aktivieren Sie das Gerät und geben Sie die gewünschten Aktionen für seinen Datenpunkt frei. Ein aktiviertes Gerät kann eine Aktion erst ausführen, wenn diese Aktion freigegeben ist.
4. Öffnen Sie das **Testlabor**, wählen Sie **Analysieren** und geben Sie `Turn on the lamp in the living room` ein. Drücken Sie **Enter**, um es abzusenden. Prüfen Sie die erkannte Aktion und den Zieldatenpunkt. Nur **Ausführen** sendet einen freigegebenen Schreibvorgang an ioBroker.

Der Reiter Geräte zeigt vorhandene Geräte mit einer unterstützten Fähigkeit und mindestens einer Zuordnung zu einem Raum oder einer Funktion an. Die Erkennung läuft beim Start des Adapters und wenn Sie **Geräte neu einlesen** auswählen. Änderungen an ioBroker-Objekten nach dem Start erscheinen nach einem erneuten Einlesen oder einem Neustart des Adapters. Beim erneuten Einlesen werden Objekte ausgeblendet, die nicht mehr existieren. Sie müssen Datenpunkte nicht löschen.

## Unterstützte Befehle

| Zweck                   | Beispiel                                                                                                             | Erfordernis                                                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Ein Gerät schalten      | „Schalten Sie die Lampe im Wohnzimmer ein“ / „Schalten Sie sie aus“                                                  | Beschreibbarer boolescher Datenpunkt mit der Rolle `switch`; freigeben: `turnOn`/`turnOff`                                          |
| Schaltzustand abfragen  | „Ist die Lampe im Wohnzimmer an?“                                                                                    | Derselbe Datenpunkt muss lesbar sein; freigeben: `getState`                                                                         |
| Einen Zahlenwert setzen | „Setzen Sie die Helligkeit auf 40 Prozent“ oder „Setzen Sie die Lamellen im Wohnzimmer auf 50 Prozent“               | Beschreibbarer Datenpunkt mit der Rolle `value`/`value.*` oder `level`/`level.*`; freigeben: `setValue`                             |
| Einen Wert abfragen     | „Wie warm ist es im Schlafzimmer?“ oder „Welchen Wert haben die Lamellen im Wohnzimmer?“                             | Lesbarer Datenpunkt `value`/`value.*`, `level`/`level.*`, `sensor`/`sensor.*` oder `indicator`/`indicator.*`; freigeben: `getValue` |
| Eine Taste drücken      | „Drücken Sie die Taste UP am Rollladen im Wohnzimmer“                                                                | Beschreibbarer boolescher Datenpunkt mit der Rolle `button`/`button.*`; freigeben: `press`                                          |
| Den Bestand abfragen    | „Welche Räume kennen Sie?“, „Welche Geräte gibt es im Wohnzimmer?“, „Welche Funktionen hat die Lampe im Wohnzimmer?“ | Verfügbare, aktivierte und freigegebene Geräte                                                                                      |

Eine ioBroker-**Funktion** aus `enum.functions.*` gruppiert ein Gerät, zum Beispiel unter „Beleuchtung“ oder „Beschattung“. Der Name eines **Datenpunkts** kennzeichnet eine bestimmte Eigenschaft, etwa „Position“ oder „Lamellen“. Der Adapter verwendet zuerst `common.name`, danach das letzte Segment der Datenpunkt-ID. Sie können außerdem für jede Sprache Gerätealiase festlegen. Fügen Sie einen neuen Namen für ein Gerät als Alias hinzu. Dafür ist kein erneutes Training des Modells nötig.

Boolesche Datenpunkte mit `sensor` und `indicator`, einschließlich ihrer Subrollen, sind als allgemeine schreibgeschützte Werte verfügbar. Antworten lauten auf Englisch `On`/`Off`, auf Deutsch `An`/`Aus`. Der Adapter leitet dabei aus der Subrolle keine Bedeutungen wie offen/geschlossen oder Alarm/normal ab.

Zahlen können als Wörter eingehen, zum Beispiel „fünfzig Prozent“, „twenty-one point five“ oder „einundzwanzig Komma fünf“. Wenn ein Schreibbefehl keinen Wert enthält, fragt der Adapter danach. Ist das Gerät, der Raum oder der Datenpunkt mehrdeutig, stellt der Adapter eine Rückfrage. Eine kurze Antwort wie „Wohnzimmer“, „Position“ oder „50 Prozent“ genügt. Sie müssen den vollständigen Befehl nicht wiederholen. Liefert die Spracherkennung einen ähnlichen, aber nicht genauen Raum-, Geräte- oder Funktionsnamen, bittet der Adapter Sie, den vorgeschlagenen Namen vor der Verwendung zu bestätigen.

**Analysieren** zeigt nur den geplanten Zugriff. **Ausführen** kann nur aktivierte Geräte und ausdrücklich freigegebene Aktionen verwenden. Das Absenden eines Schreibbefehls bestätigt nicht den resultierenden Gerätezustand. Eine Leseaktion kann den gelesenen Wert zurückgeben. Änderungen am Ziel, am Typ, an den Lese- und Schreibrechten oder am Wertebereich eines Datenpunkts können dessen Freigabe ungültig machen. Prüfen und erneuern Sie die betroffene Freigabe im Reiter Geräte.

Die beiden Dokumente geben einen Überblick über die Möglichkeiten von Befehlssätzen.

- [Englisch](/#/docs/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md)
- [Deutsch](/#/docs/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md)

## Geräte und Freigaben verwalten

Im Bereich **Devices** können Sie nach Name, Raum, ioBroker-Funktion und Fähigkeit filtern.
Karten lassen sich einzeln oder alle auf einmal aufklappen. Die technische ID erscheint neben jedem Gerätenamen. Jede Karte zeigt die Zuordnungen zu Raum und Funktion, die Aliase sowie die verfügbaren Lese- und Schreibaktionen für jeden Datenpunkt. Über gerätebezogene Steuerelemente können Sie mehrere Lese- oder Schreibaktionen gleichzeitig freigeben oder widerrufen; einzelne Steuerelemente bleiben weiterhin verfügbar.

Unterhalb der Aktionsfreigaben können Sie den Alias-Editor öffnen und bei lesbaren Boolean-Datenpunkten zusätzlich den Editor für Ausgabewörter. Ausgabewörter sind für jeden Datenpunkt und jede Sprache optional. Leere Felder behalten die Standardwerte `An`/`Aus` bzw. `On`/`Off` bei.

Neue Geräte sind standardmäßig deaktiviert. Bevor Sie eine Aktion freigeben, prüfen Sie ihren Zielzustand, Datentyp, Wertebereich sowie die Lese- und Schreibrechte. Unbekannte oder sicherheitsrelevante Rollen und nicht aufgelöste Aliasziele werden nicht als ausführbare Aktionen angeboten. Der Adapter stützt sich auf die bestehenden ioBroker-Berechtigungen und führt keine Betriebssystembefehle aus.

## Test lab und Unterhaltungen

Das Test lab zeigt Benutzereingaben und sprechbare Antworten als Chat. Unterhalb des Chats zeigen technische Diagnosedaten den Intent, die Konfidenz, erkannte Räume, Geräte- und Datenpunktkandidaten sowie den geplanten Zugriff. **Execute** legt fest, ob eine freigegebene Aktion tatsächlich ausgeführt werden darf; **Enter** sendet die Nachricht.

Auf eine Rückfrage können Sie innerhalb von fünf Minuten mit einer kurzen Antwort reagieren. Solange eine Frage offen ist, beendet eine Nachricht wie "Stop" oder "Cancel" die Unterhaltung. **New session** startet eine separate Unterhaltung. **Session history** speichert die Anfragen des Test lab samt ihren technischen Ergebnissen, sodass Sie frühere Unterhaltungen erneut öffnen oder löschen können. Es werden bis zu 30 Sitzungen mit jeweils 50 Anfragen gespeichert.

In den **Settings** können Sie die Standardsprache wählen und die Aufzeichnung externer `processText`-Anfragen im selben Verlauf aktivieren. Diese zusätzliche Aufzeichnung ist **standardmäßig deaktiviert**. Ist sie aktiviert, zeigt der Verlauf die Quelle und den aufrufenden Adapter an. Der [API-Leitfaden](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md) erläutert getrennte Sitzungen für mehrere Benutzer, `clarificationId`, Ablaufzeiten und Antwortformate.

## Benutzerdefinierte Intents

Unter **Intents** können Sie eigene Intents mit Trainingsbeispielen und einem der folgenden Aktionstypen erstellen:

- **Device action**: `turnOn`, `turnOff`, `setValue`, `press`, `getState` oder `getValue` auf einem passenden, freigegebenen Datenpunkt.
- **Response template**: Eine feste Antwort für jede Sprache, ohne auf ein Gerät zuzugreifen.
- **sendTo call**: Ein konfigurierter Empfänger, Befehl und eine JSON-Nachrichtenvorlage. Optionale Zeichenketten- und Zahlenparameter können aus dem Text extrahiert oder über Rückfragen erfragt werden.

Ein benutzerdefinierter Intent benötigt derzeit **mindestens zwei Trainingsbeispiele in jeder konfigurierten Sprache**. Der Editor zeigt zunächst nur die ausgewählte Sprache; weitere unterstützte Sprachen können Sie einzeln hinzufügen. Die Beispiele sollten dieselbe Absicht mit unterschiedlichen Verben und Satzstrukturen ausdrücken. Halten Sie Lesen und Schreiben getrennt sowie das Einschalten vom Ausschalten. Verwenden Sie realistische Geräte, Räume und Werte, vermeiden Sie aber mehrdeutige Befehle mit mehreren Aktionen oder Zeitbedingungen. Trainieren Sie nach dem Speichern das Modell unter **Training** neu, denn neue Beispiele wirken erst nach dem Training. Ein neues Modell ersetzt das aktive erst, nachdem die Regressionsprüfungen bestanden wurden, und dort können Sie das vorherige Modell wiederherstellen.

Für einen beschreibbaren Zeichenketten-Datenpunkt könnten Sie einen `Play favorite`-Intent mit **Device action → Set value** anlegen. Trainingsbeispiele könnten `Play favorite` und `Start favorite` sein, sowie deren deutsche Entsprechungen. Nachdem Sie das Gerät aktiviert, die Schreibaktion freigegeben und trainiert haben, schreibt `Play favorite SWR` `SWR` in den passenden Datenpunkt. Ohne Wert fragt der Adapter danach.

**Prompt zum Erzeugen weiterer Trainingsvarianten:**

```text
Generate 10 German and 10 English training sentences for my ioBroker intent "<INTENT-ID>".
The intended action is: <ACTION AND MEANING>.
Examples that belong to it: <2–3 EXAMPLES>.
Similar but different intents are: <COUNTEREXAMPLES>.

Every sentence must express exactly this one intent. Vary sentence structure,
politeness, verbs, devices, rooms, and numbers/values where appropriate. Avoid
multiple actions, time conditions, exceptions, negation, and ambiguous wording.
Do not include near-duplicates or comments. Return two blocks, "de" and "en",
with one sentence per line so I can paste them directly into the input fields.
```

Prüfen Sie KI-generierte Sätze, bevor Sie sie speichern: Ein Beispiel mit falscher Bedeutung kann die Erkennungsgenauigkeit anderer Intents verringern. Sie können einen bestehenden benutzerdefinierten Intent mit dem Kopiersymbol duplizieren und anschließend bearbeiten.

### Verbinden Sie einen benutzerdefinierten Intent über `sendTo`

Wählen Sie **sendTo call**, geben Sie eine Empfänger-Instanz wie `javascript.0`, einen Befehl wie `toScript` und ein gültiges JSON-Objekt ein. Enthält die Nachricht nur feste Werte, genügen Trainingsbeispiele; lassen Sie Parameter und Extraktionsmuster leer. Ein dynamischer Parameter belegt einen gesamten JSON-Wert, zum Beispiel `{"$param":"value"}`. Definieren Sie für jede Sprache dessen Typ, die Rückfrage und die Extraktionsmuster. Der Empfänger muss über seinen Callback ein Objekt wie `{"version":1,"status":"success","text":"Done."}` zurückgeben. Der Adapter verwendet `text` als seine Antwort. Der [Konfigurationsleitfaden](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md) enthält ein vollständiges Beispiel mit einem JavaScript-Zielskript.

### Intents exportieren und importieren

Unter **Settings** können Sie auswählen, welche benutzerdefinierten Intents exportiert werden. Beim Import einer JSON-Datei können Sie ebenso einzelne Einträge auswählen; sie werden zu den bestehenden benutzerdefinierten Intents hinzugefügt. Eine vorhandene ID wird niemals überschrieben. Geräte, Aliase und Aktionsfreigaben sind nicht Teil der Datei. Trainieren Sie das Modell nach dem Import neu.

Das Importformat ist UTF-8-JSON mit `schemaVersion: 1` und einem `intents`-Array.
Jede ID beginnt mit einem Buchstaben, danach folgen ausschließlich Buchstaben, Ziffern, `_`, `-` oder `.` (maximal 100 Zeichen). IDs, die mit `device.` beginnen, und die ID `None` sind reserviert. Jeder Eintrag benötigt `source: "user"`, `enabled`, mindestens zwei Trainingsbeispiele in jeder konfigurierten Sprache und ein gültiges `action`.

Beispiel für eine Antwortvorlage:

```json
{
    "schemaVersion": 1,
    "intents": [
        {
            "id": "user.greeting",
            "source": "user",
            "enabled": true,
            "utterances": {
                "de": ["Sag Hallo", "Begrüße mich"],
                "en": ["Say hello", "Greet me"]
            },
            "action": {
                "kind": "response",
                "response": { "de": "Hallo!", "en": "Hello!" }
            }
        }
    ]
}
```

Bei einer Geräteaktion kann `action` `{"kind":"capability","operation":"turnOn"}` sein.
Der [sendTo-Aktionsleitfaden](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md) beschreibt das Format für einen ausgehenden `sendTo`-Aufruf.

## Aufruf von einem anderen Adapter

Ein anderer Adapter sendet `processText` an `smart-text2command.0`. Jede Anfrage benötigt `requestId`, `text` und `mode` (`analyze` oder `execute`). Der Aufruf erfordert einen Callback; sein Ergebnis steht in `reply.message`.

```json
{
    "requestId": "command-1",
    "sessionId": "living-room-voice-device",
    "language": "en",
    "text": "What is the temperature?",
    "mode": "execute"
}
```

Wenn das Ergebnis `status: "clarification"` enthält, geben Sie dessen Antwort aus und senden Sie die nächste Benutzereingabe mit einem **neuen** `requestId`, demselben `sessionId` und dem zurückgegebenen `clarification.id` als `clarificationId`. Ohne `clarificationId` startet die Eingabe eine neue Anfrage. Die [sendTo-API-Dokumentation](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md) zeigt einen vollständigen Aufruf, JSON-Antworten und Fehlerfälle.

Alternativ schreiben Sie Text in `smart-text2command.0.input.text`. Dieser Pfad **analysiert nur** den Text; er führt niemals eine Geräteaktion aus. Die Antwort erscheint in `output.response`, das strukturierte Ergebnis in `output.result`.

## Fehlerbehebung

| Symptom                                                   | Überprüfen                                                                                                                           |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Ein Gerät fehlt im Reiter „Geräte“                        | Raum- oder Funktionszuordnung, unterstützte Datenpunkt-Rolle und `read`/`write`; danach **Geräte erneut scannen** ausführen          |
| "Action planned" statt einer Geräteänderung               | **Analyze** ist im Testlabor noch ausgewählt                                                                                         |
| Ein Gerät wird gefunden, die Aktion wird jedoch abgelehnt | Gerät **aktiviert**, passende individuelle oder gerätweite Freigabe und der Datenpunkt ist noch vorhanden                            |
| "Capability has changed"                                  | Prüfen Sie den Zielzustand und die Metadaten; genehmigen Sie die betroffene Aktion erneut                                            |
| "I could not understand the request confidently"          | Prüfen Sie das aktive Modell unter **Training**, die Trainingsbeispiele und die Aliase; sehen Sie sich die Diagnosen im Testlabor an |
| Eine Rückfrage läuft ab                                   | Antworten Sie innerhalb von fünf Minuten mit demselben `sessionId` und `clarificationId`                                             |

Weitere Informationen: [Testleitfaden](/#/docs/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md), [sendTo-API](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md), [sendTo-Intent-Konfiguration](/#/docs/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md), [Entwicklung und Architektur](/#/docs/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md) sowie [technische Spezifikation](/#/docs/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md).

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**

-->
### 0.0.17 (2026-11-25)

- add roles sensor and indicator
- By default, the system responds to Boolean values ​​with "An/Aus" or "On/Off."
  It is also possible to define custom terms—for example, for a door, you could
  use "geöffnet/geschlossen" or "opened/closed."

### 0.0.16 (2026-11-25)

- add clarification functionality for sendto scripts

### 0.0.15 (2026-11-24)

- Performance improved; external objects are no longer continuously
  monitored for changes.

### 0.0.14 (2026-11-23)

- Implemented the option for relative values and color names

### 0.0.13 (2026-11-17)

- update advices of repochecker
- rework readme
- Own intents can now also be maintained in just a single language.
- fix test

## License

MIT. See [LICENSE](https://github.com/oweitman/ioBroker.smart-text2command/blob/main/LICENSE)
Copyright (c) 2026 oweitman <oweitman@gmx.de>".
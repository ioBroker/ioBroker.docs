---
chapters: {"pages":{"en/adapterref/iobroker.faikout/README.md":{"title":{"en":"ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/README.md"},"en/adapterref/iobroker.faikout/docs/en/datapoints.md":{"title":{"en":"Data points"},"content":"en/adapterref/iobroker.faikout/docs/en/datapoints.md"},"en/adapterref/iobroker.faikout/docs/en/README.md":{"title":{"en":"Faikout – climate control"},"content":"en/adapterref/iobroker.faikout/docs/en/README.md"},"en/adapterref/iobroker.faikout/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.faikout/docs/en/README.md
title: Faikout - Klimasteuerung
hash: e1w7pTBDv6OD9ax6v5ncgDJY3m9EhdYLfMFOd/SiTp8=
---
# Faikout - Klimasteuerung

Diese Anleitung beschreibt die eingebaute Klimasteuerung des Adapters: die Einstellungen im Reiter **Klimasteuerung**, die Gerätekarten, den Wochenplan sowie das Ändern von Einstellungen im Modul. [Deutsche Fassung](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/README.md) · [Zurück zur Übersicht](/#/adapters/faikout)

## 1. Falls gewünscht: zuerst beobachten (Trockenlauf)

Eine neue Instanz sendet von selbst nichts: Leistungsbegrenzung, Wochenplan und Feuchtesteuerung werden pro Gerät eingeschaltet. Wenn Sie zuerst prüfen möchten, ob Kurve, Temperaturstufen und Plan passen, schalten Sie den **Trockenlauf** ein: Der Adapter berechnet dann alles und zeigt, was er senden würde - er sendet aber keinen einzigen Befehl an die Geräte.

Das Kontrollkästchen befindet sich unten im Reiter _Klimasteuerung_ unter **Für Fortgeschrittene** (für alle Geräte). Solange es aktiviert ist, erscheint oben im Reiter ein farbiger Hinweis, und die Gerätekarten tragen die Beschriftung "Dry run". Dies ist der **einzige** Schalter: Ist er aus, senden alle Geräte.

Um bewusst nur ein einzelnes Gerät im Trockenlauf zu halten, setzen Sie in dessen Karte (Reiter _Klimasteuerung_, Abschnitt _Geräte_) unter **Für Fortgeschrittene** den Haken bei "Only this unit in dry run". Befehle werden somit nur dann an ein Gerät gesendet, wenn der Trockenlauf für alle Geräte aus ist und das eigene Kontrollkästchen nicht gesetzt ist.

Der Datenpunkt `<unit>.regulation.demand.dryRun` zeigt pro Gerät an, ob der Trockenlauf wirksam ist. Er ist **kein Schalter** (nur lesbar); ein Schreibversuch wird abgelehnt, und im Log erscheint ein Hinweis. In Vorabversionen war er pro Gerät ein zweiter Schalter: Beim Update werden vorhandene Werte einmalig an die Einstellung der Instanz angeglichen. Instanzen aus älteren Versionen behalten ihren Trockenlauf - er bleibt eingeschaltet, bis Sie ihn ausschalten; ist er bereits ausgeschaltet, senden Geräte, deren alter Schalter pro Gerät noch eingeschaltet war, ab dann (das Log nennt diese beim ersten Start mit einer Warnung).

Die Geräteliste kann unter den Karten als JSON-Datei **exportiert** und wieder **importiert** werden (ersetzen oder hinzufügen, mit Bestätigung; erst mit Klick auf "Save" wird etwas gespeichert).

![Reiter Klimasteuerung](../../../../../en/adapterref/iobroker.faikout/docs/img/einstellungen_regelung.png)

### Die Reiter der Einstellungsseite

| Tab                                                                                | Inhalt                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Aufstellen**                                                                     | Schrittliste mit Häkchen: Broker, Verbindungsmodul, Zeitplan, Klimasteuerung                                                                                                                                                                |
| **Zeitpläne**                                                                      | WANN welche Temperatur gilt: Temperaturstufen der Vorlage (Schieberegler zum Ziehen), Wochenplan der Vorlage und Vorschau pro Gerät, Schalter und „Edit weekly schedule“. Eingeklappt: manuelle Übersteuerung und Feiertage                 |
| **Klimaanlage**                                                                    | WIE das Gerät betrieben wird: Diagramm der Steuerung, die globale Vorlage (Strategie, Heiz- und Kühlkurve mit Grenzen im Diagramm, Feuchtegrenzen im Diagramm), darunter die Geräte als Karten. Eingeklappt: Trockenlauf und Feinabstimmung |
| **Multi-Split**                                                                    | Welche Innengeräte sich ein Außengerät teilen: Systeme als Kacheln, Vorschlag aus den Daten, Zuordnung per Ziehen                                                                                                                           |
| **Verbrauch**                                                                      | Diagramm und Aufzeichnung; kann auf Wärme umgeschaltet werden sowie eine COP-Linie anzeigen                                                                                                                                                 |
| **Effizienz**                                                                      | Heizleistung, COP/EER und Wärmeenergie pro Gerät: Modellauswahl, Luftstrom pro Lüfterstufe, Kalibrierung mit einem Auslassfühler oder manueller Messung                                                                                     |
| **Module finden**, **MQTT-Broker (erweitert)**, **Moduleinstellungen (erweitert)** | Verbindung und technische Einstellungen                                                                                                                                                                                                     |

Pro Gerät zeigt der Reiter _Klimasteuerung_: wer steuert, die Kurven (Heizen/Kühlen), die Fühler (mit Live-Wert) und die Luftfeuchte; unter **Für Fortgeschrittene** Strategie, Frostschutz und Trockenlauf. Die Temperaturstufen eines Geräts stehen im Reiter _Zeitpläne_ neben dessen Wochenplan. Die Kennzeichen im Kopf der Gerätekarte zeigen, was gilt: „all from the template“ bzw. z. B. „own: heating curve, levels“.

Unter jeder Kurve eines Geräts finden Sie **„How the value comes about right now“** - die Berechnung mit den Zahlen der Steuerung, z. B. „curve 52 % → room 1.0 K too warm: −7 → 45 %“ (bei der Strategie Vortag „previous day 48 % + 10 → …“), einschließlich unterer Grenze, oberer Grenze, Volllast, Überhitzungsschutz und der maximalen Leistung der Temperaturstufe, sobald sie greifen. Wurde der Wert noch nicht an das Gerät gesendet, folgt der Grund (z. B. die Haltezeit: Der Adapter wartet 60 Sekunden vor dem Anheben und 10 Minuten vor dem Absenken der Grenze, um zu prüfen, ob die Anforderung stabil bleibt). Wie stark die Raumtemperatur korrigiert, legen Sie unter **Für Fortgeschrittene** im Diagramm **Raumkorrektur** fest (Korrekturstärke und Totband per Ziehen einstellen).

## 2. Vorlage und Einstellungen pro Gerät

Die Steuerung kennt genau zwei Ebenen:

- die **globale Vorlage** – Strategie, untere und obere Grenze, Heiz- und Kühlkurve, Vortag, Temperaturstufen, Feuchteaktion und der Wochenplan der Vorlage. Sie gilt für alle Geräte.
- **pro Gerät** ein Eintrag unter **Geräte**. Ein Kontrollkästchen „individual“ gibt es nicht mehr: Ein Gerät folgt der Vorlage, bis Sie etwas für es ändern – **eigene Werte entstehen durch Ändern**, **„Reset to the template“** setzt sie zurück. Das gilt für jeden Teil einzeln:

| Teil                          | eigen, sobald …                                                           | wo                                                  |
| ----------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------- |
| Heizkurve, Kühlkurve          | Sie ziehen einen Punkt – Überschrift „(own curve)“ statt „(global curve)“ | Klimasteuerung → Gerätekarte                        |
| Grenzen (untere/obere)        | Sie verschieben eine Grenzlinie                                           | Klimasteuerung → Gerätekarte, im Kurvendiagramm     |
| Temperaturstufen              | Sie ändern eine Stufe des Geräts – „(own levels)“ statt „(global levels)“ | Zeitpläne → „Adjust levels“ beim Gerät              |
| Strategie (mit Vortagswerten) | Sie wählen etwas anderes als „As in the template“                         | Klimasteuerung → Gerätekarte → Für Fortgeschrittene |
| Feuchtemaßnahme               | Sie wählen etwas anderes als „As in the template“                         | Klimasteuerung → Gerätekarte → Luftfeuchte          |

Jeder Teil ohne eigenen Wert übernimmt die Vorlage (und die Vorlage die Werkseinstellung). Immer pro Gerät gelten: wer steuert, die Sensorquellen und der Frostschutz. Ein Gerät ohne jeglichen Eintrag verwendet die Vorlage, der ioBroker-Adapter steuert, und die Sensoren stehen auf automatisch.

Die Werkseinstellungen der Vorlage: untere Grenze **40 %**, obere Grenze **100 %**, Heizkurve −10 °C → 100 %, 0 °C → 75 %, 7 °C → 55 %, 15 °C → 40 %, Kühlkurve 25 °C → 40 %, 30 °C → 65 %, 35 °C → 95 %.

### Wer steuert?

| Modus                               | Was geschieht                                                                                                                                                              | Geeignet für                                   |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Der ioBroker-Adapter steuert**    | Der Adapter schaltet nach Wochenplan und Temperaturstufen um, begrenzt die Leistung nach Bedarf und greift bei der Luftfeuchtigkeit ein. Im Modul wird nichts gespeichert. | der Normalfall                                 |
| **Das Faikout-Modul regelt selbst** | Das Modul selbst regelt auf die Zieltemperatur (Automatikmodus der Firmware). Der Adapter liefert Ziel, Messwert und Zeitplan.                                             | Wann das Modul ohne ioBroker weiterregeln soll |

Grenzen von "Faikout module controls itself":

- **Voraussetzung im Modul:** Der Automatikmodus des Moduls muss aktiviert sein. Schalten Sie in der Weboberfläche des Moduls "Enable" ein und wählen Sie für "Auto temp" einen Bereich (nicht "Off"; Einstellungen `autoe` und `autor`). Bis dahin zeigt die Gerätekarte "not set up" mit dem Hinweis, dass der Automatikmodus des Moduls nicht aktiviert ist.
- Die Leistungsgrenze wird nur mit der Strategie **Auto** gesetzt. Bei der Strategie "curve" ruht die Bedarfsregelung; die Karte zeigt dann "rests (module controls itself)" an.
- **Zurück zu "ioBroker adapter controls":** Schalten Sie den Automatikmodus im Modul wieder aus ("Auto temp" auf "Off"). Nach der Änderung steuert das Modul das Gerät noch bis zu zehn Minuten weiter. Der Adapter wertet in dieser Zeit Änderungen nicht als manuellen Eingriff, sondern setzt einfach seine eigenen Sollwerte. Bleibt der Automatikmodus des Moduls aktiviert, zeigt die Karte "not set up" mit dem Hinweis "The module's automatic mode is still enabled - switch it off in the module".
- **Jede Änderung des Ziels wird im Modul (Flash-Speicher) gespeichert.** Ändert der Zeitplan das Ziel an einem Tag sechsmal oder öfter, warnen der Tab und der Zeitplan-Dialog. Bei Zeitplänen mit vielen Schaltzeiten ist "ioBroker adapter controls" die bessere Wahl.

### Was dieses Gerät unterstützt

Live angezeigt wird, ob das Gerät die Leistungsgrenze annimmt, ob ein BLE-Sensor am Modul angeschlossen ist und ob ein Feuchtewert verfügbar ist.

#### Leistungsbegrenzung bei Daikin-Geräten

Damit die Leistungsbegrenzung vom Adapter wirksam wird, sind zwei Dinge nötig:

1. **Das Daikin-WLAN-Modul muss eingeschaltet sein** (Fernbedienung, SP-Menü: "Powerful" gedrückt halten, bis "SP 1" = WLAN ein erscheint; "SP oFF" = aus; Handbuch 3P649406).
2. **Die Bedarfssteuerung in der Daikin-App (Onecta) darf nicht auf "Auto" stehen** - bei "Auto" überschreibt die Cloud den Wert des Adapters immer wieder.

Ein Wert, der abgelehnt wird, während das Gerät ausgeschaltet ist, sagt nichts aus - der Adapter zeigt weiterhin "not tested yet" an.

#### Multi-Split: eine Leistungsgrenze pro Außengerät

Sind mehrere Innengeräte einem Außengerät zugeordnet, und zwar im Tab **Multi split** (nur bestätigte Zuordnungen, nie Vorschläge), regelt der Adapter die Leistungsgrenze **pro Außengerät**:

- Jedes laufende Innengerät berechnet seine Anforderung wie bisher (Kurve oder Vortag, Raumkorrektur, Luftfeuchtigkeit, Frostschutz, Temperaturstufe, auch nach einer manuellen Änderung).
- **Alle** Innengeräte der Gruppe, auch die ausgeschalteten, erhalten **den gleichen Wert: das Maximum** dieser Anforderungen. Verlangt ein Raum volle Leistung, gilt 100 % für alle. Ob Daikin den höchsten, den niedrigsten oder "the highest below 100" nimmt, ist nicht belegt. Bei gleichen Werten spielt es keine Rolle, und kein Raum wird unterversorgt.
- Läuft kein Innengerät mehr, wird einmalig 100 % an alle gesendet, danach ruht die Grenze.
- Haltezeiten und Änderungsrate (senken nach 10 Min., anheben nach 1 Min., mindestens 3 Min. Abstand, höchstens 12 Befehle pro Stunde) gelten pro Außengerät. Ein Befehl geht an alle Innengeräte gemeinsam.
- Die Gruppe regelt nur, wenn die Bedarfsregelung an **allen** Innengeräten eingeschaltet ist und keines den Wert grundsätzlich ablehnt. Ein Probelauf an einem Innengerät gilt für die ganze Gruppe. Ein Wert, den ein ausgeschaltetes Innengerät ablehnt (failed-set), bedeutet nicht "not capable". Er wird nicht immer wieder neu geschrieben, sondern erhält den Wert, sobald das Gerät läuft.
- Strategie "Auto" (Vortag): basiert auf dem Zähler des Außengeräts. Die Referenzleistung ist die Summe der Referenzleistungen der Innengeräte (Standard 1000 W pro Gerät; Geräte ohne Modul mit dem Standardwert der Instanz). Ein eigener Wert wird in `aussengeraete[].vortagReferenzW` eingetragen.
- **Innengeräte ohne Faikout-Modul** ("further indoor units"): Der Adapter kann dort nichts einstellen, und ihr Wert in der Daikin-App fließt mit ein. **Setzen Sie für diese Geräte in der Daikin-App keine eigene Leistungsgrenze** (Bedarfsregelung aus oder 100 %), sonst stört deren Wert.

`<unit>.regulation.demand.reason` beginnt mit der Gruppe, z. B. 'Group "Garden": 65 % = maximum of Living room 65, Office 45; Guest room off - follows the group | own request 45 % …'. Unterhalb des Außengeräts befinden sich `outdoorUnits.<id>.demand`, `.demandReason` und `.leader` (das Innengerät, das den Wert gerade bestimmt).

### Bedarfsregelung (Leistungsgrenze)

Die Bedarfsregelung begrenzt die Leistung des Geräts in 5-%-Schritten, damit es gleichmäßig läuft statt zu takten. Liegt der Raum 2 K oder mehr unter dem Ziel, gibt der Adapter immer 100 % frei, auch über einer niedrigeren Obergrenze und über der Maximalleistung der Temperaturstufe. Erreicht die Kurve selbst 100 % (Werkseinstellung bei −10 °C), ist das ein normaler Wert: Die Maximalleistung der Temperaturstufe begrenzt ihn trotzdem. Liegt der Raum 1,5 K oder mehr über dem Ziel (beim Kühlen darunter), sinkt die Leistung auf die Mindeststufe von 30 %. Sie fällt aber nie unter die untere Grenze des Geräts (Überhitzungsschutz).

- **Kurve nach Außentemperatur:** Punkte "outside °C → power %", im Bild mit der Maus verschiebbar (die Tabelle ist eingeklappt). Das Bild zeigt untere und obere Grenze und, sobald das Gerät Werte meldet, den aktuellen Arbeitspunkt. Die Heizkurve muss fallen (je kälter, desto mehr), die Kühlkurve muss steigen.
- **Auto (Vortag + Reserve):** die Leistung von gestern plus eine Reserve. So funktioniert "Auto" auch in der Daikin-App. Ohne Daten von gestern gibt der Adapter 100 % frei.

Leere Felder nehmen den Standardwert. Die Bedarfsregelung wird pro Gerät auf der Gerätekarte eingeschaltet.

### Temperaturstufen

Temperaturstufen (früher "scenes") befinden sich im Tab **Zeitpläne**, dort, wo sie gebraucht werden: Der Wochenplan schaltet zwischen ihnen um. Eine Temperaturstufe ist ein vollständiger Zustand des Geräts: Ein/Aus, Betriebsart, Zieltemperatur, Lüfter und eine **Maximalleistung**, die die von der Regelung kommende Leistung zusätzlich begrenzt. Je Stufe legen Sie fest, ob Bedarfs- und Feuchteregelung in dieser Zeit arbeiten. Ohne eigene Stufen gelten vier Werkstufen:

| Ebene                  | Ziel      | Lüfter | Maximalleistung |
| ---------------------- | --------- | ------ | --------------- |
| Komfort (`komfort`)    | 21 °C     | Auto   | 100 %           |
| Absenkung (`absenken`) | 19 °C     | Nacht  | 60 %            |
| Abwesend (`abwesend`)  | 17 °C     | Auto   | 50 %            |
| Aus (`aus`)            | Gerät aus | –      | –               |

Die Stufen der Vorlage gelten für alle Geräte ohne eigene Stufen. Die eigenen Stufen eines Geräts werden im Tab _Schedules_ neben seinem Wochenplan eingestellt ("Adjust levels"): Sie entstehen, sobald Sie dort eine Stufe ändern, und gelten wie die Vorlage erst nach "Save" der Instanz. "Reset to the template" verwirft sie wieder. Verwendet der Wochenplan des Geräts Stufen, die in der Vorlage nicht existieren, fragt die Seite zuerst pro Stufe nach einem Ersatz (vorgeschlagen wird die Vorlagenstufe mit der nächstliegenden Temperatur). Der Plan wird beim "Save" damit neu geschrieben.

**Leistungsstark beim Start der Stufe:** Meldet eine Einheit `control.powerful`, zeigt die Stufenkarte dieses Kontrollkästchen (standardmäßig deaktiviert; bestehende Zeitpläne ändern sich nicht). Ist es gesetzt, schaltet der Adapter den Modus Leistungsstark **einmalig** ein, sobald der Wochenzeitplan in die Stufe eintritt und die Einheit im Modus der Stufe läuft. Er hält ihn nicht aufrecht: Die Einheit beendet den Modus Leistungsstark nach etwa 20 Minuten selbstständig. Während dieser Zeit sendet der Adapter 100 % als Leistungsbegrenzung - eine Begrenzung und Leistungsstark würden einander widersprechen -, danach übernimmt wieder die Bedarfsregelung. Leistungsstark, Econo und der leise Modus der Außeneinheit schließen sich an der Einheit gegenseitig aus (es gilt der zuletzt gewählte); der Adapter verändert Econo nicht. Manuelle Übersteuerung, Frostschutz, ein laufender Feuchteeingriff und "Faikout-Modul steuert selbst" haben Vorrang.

**Mehrere Einheiten:** Ab zwei Einheiten beginnt der Reiter mit einer Übersicht (Name, Wochenzeitplan aktiv oder aus, aktuelle Stufe); ein Klick springt zur Einheit. Jede Einheit ist ein eigener Block mit ihrem Namen in der Kopfzeile. "Raumsensor und Schutz" lässt sich pro Einheit aufklappen und ist bei mehreren Einheiten zunächst zugeklappt.

### Sensorquellen und Frostschutz

Wählbar für Außentemperatur, Raumtemperatur und Luftfeuchtigkeit:

- **Automatisch** - der beste verfügbare Sensor. Ein BLE-Sensor am Modul hat immer Vorrang (das legt die Firmware fest).
- **Sensor des Geräts**, **BLE-Sensor am Modul** oder ein beliebiger ioBroker-**Datenpunkt**.

Ist ein Wert zu alt, weicht der Adapter auf den nächsten Sensor aus und zeigt dies auf der Karte gelb an. Ein Raumdatenpunkt kann auf zwei Arten wirken: Das Gerät regelt selbst und der Adapter passt seinen Sollwert an (empfohlen, auch für langsame Sensoren in einem anderen Raum - der Sollwert am Gerät weicht dann um höchstens ±3 K vom Ziel ab), oder der Sensorwert wird an das Modul gesendet.

**Sensor meldet selten?** Standardmäßig ist ein Raumwert 15 Minuten gültig, ein Feuchtewert 30 Minuten. Meldet der Sensor nur einmal pro Stunde, setzen Sie „… ist höchstens … Minuten gültig“ auf etwa 75 (5 bis 240). Den Raumwert stellen Sie im Reiter _Räume & Zeitpläne_ ein, den Feuchtewert auf der Gerätekarte im Reiter _Klimasteuerung_.

**So passt der Adapter den Sollwert an** (Weg „Sollwert des Geräts anpassen“):

```
 Room off the target?
   │  at least 0.5 °C and for 30 minutes
   ▼
 Does it get closer by itself? ── yes ──► wait, the time starts again
   │ no
   ▼
 Change the setpoint of the unit by one step (usually 0.5 °C, ±3 °C in total at most)
   │
   ▼
 check again after 30 minutes at the earliest
```

- Solange das Gerät auf seinem eigenen Sollwert läuft, mittelt der Adapter die Abweichung wie bisher. Misst es dauerhaft abweichend von seinem Sollwert (mehr als 0,7 °C), gilt das oben gezeigte Vorgehen. **Abweichung**, **Dauer** und **Intervall** können Sie pro Raum einstellen.
- **Es wird nichts angepasst**, wenn das nichts bringen würde: Ein Ofen oder die Sonne heizt den Raum über das Ziel hinaus auf, die Temperatur ändert sich schnell (offenes Fenster) oder das Gerät kann nicht mehr leisten. Hat das Gerät seinen eigenen Sollwert noch nicht erreicht, wartet der Adapter doppelt so lange und macht höchstens zwei Schritte ohne Wirkung.
- **Statuszeile:** Die Gerätekarte und der Reiter _Räume & Zeitpläne_ zeigen, was gerade geschieht und was als Nächstes kommt, z. B. „Raum 0,9 °C zu kalt seit 20:30. Nähert er sich dem Ziel nicht von selbst an, geht der Sollwert des Geräts um 21:00 auf 22,5 °C.“ (Datenpunkt `regulation.sensors.correctionStatus`).
- **Intervall ohne Neustart ändern:** Datenpunkt `regulation.sensors.correctionInterval`, 1 bis 180 Minuten, wirkt sofort. Gilt immer der zuletzt geänderte Wert: Der Datenpunkt übernimmt die Einstellung nur, wenn dort ein neuer Wert gespeichert wird; andernfalls behält er seinen Wert, auch nach einem Neustart.
- **Vorsicht unter 10 Minuten:** Ein Raum reagiert langsam. Zu schnelles Nachregeln überschwingt das Ziel, und die Temperatur schwankt. Empfohlen werden 30 Minuten. Deshalb wartet die Regel im Bild nach jedem Schritt immer mindestens 10 Minuten auf eine Wirkung.

**Frostschutz:** Unterschreitet die Raumtemperatur den konfigurierten Wert, heizt der Adapter auf 10 °C - auch wenn der Plan "aus" vorsieht. 0 schaltet den Frostschutz ab.

### Kopieren, einfügen, zurücksetzen

Unter jedem Diagramm (Kurve, Temperaturstufen, Luftfeuchtigkeit, Wochenplan) gibt es drei Schaltflächen: **Copy** merkt sich den Inhalt, **Paste** fügt ihn bei einem anderen Gerät oder in der Vorlage ein (grau, solange nichts Passendes kopiert wurde), **Use template** oder **Reset to the factory default** setzt zurück. Nach dem Einfügen oder Zurücksetzen wird **Undo** kurzzeitig angeboten. Kurven, Stufen und Feuchtigkeitsgrenzen gelten erst mit "Save"; ein Wochenplan eines Geräts wirkt sofort.

## 3. Für alle Geräte

- **Manuelle Übersteuerung:** Wird das Gerät am Gerät selbst oder in einer App bedient, warten Plan und Temperaturstufen - bis zum nächsten Schaltzeitpunkt, für eine feste Zeit oder gar nicht. Bedarfs- und Feuchteregelung laufen weiter. "End manual override" auf der Karte beendet das Warten sofort. Die erste Meldung nach einem Adapterstart, einem Broker-Wechsel, einer Wiederverbindung oder wenn ein Modul wieder online ist, zählt nicht als manuelle Übersteuerung: Der Adapter übernimmt den Zustand und stellt seinen Sollwert wieder her.
- **Feuchte und Taupunkt:** ΔDP (Taupunktabstand) ist der Abstand zwischen Raumtemperatur und Taupunkt. Wird dieser zu klein oder die Feuchte zu hoch, schaltet der Adapter in den Trockenmodus, senkt beim Kühlen den Sollwert um 1 K oder meldet nur - je nach Einstellung, mit einer Mindestlaufzeit und einer Pause.
  **Nachlauf des Lüfters** (Feineinstellung im Reiter _Klimaregelung_, 0 = standardmäßig aus): Nach dem Entfeuchten läuft die Einheit für die eingestellte Zeit (höchstens 60 Min.) im Lüftermodus weiter, um den Wärmetauscher zu trocknen, und kehrt danach zu dem zurück, was vorher galt (Stufe des Zeitplans oder der vorherige Modus). Der Nachlauf übersteht einen Neustart, läuft innerhalb der Pause und entfällt, wenn der Zeitplan die Einheit ausschaltet oder heizen möchte, bei einer manuellen Übersteuerung, Frostschutz, einem laufenden Solarüberschuss, "Faikout-Modul steuert selbst" und - bei einem Multi-Split - während eine andere Inneneinheit an derselben Außeneinheit heizt.
- **Feiertage:** An Feiertagen kann der Sonntagsplan gelten (bundesweite deutsche Feiertage und eigene Termine).

### Kälte- und Wärmewächter

Der Reiter **Wächter** überwacht pro Klimagerät eine Raumtemperatur - unabhängig von der Klimaregelung, also auch während des Trockenlaufs oder ganz ohne Regelung. Alles ist standardmäßig deaktiviert; nur der Schalter des Reiters und das Kontrollkästchen in einer Zeile aktivieren einen Wächter.

- **Zeile:** Klimagerät, Datenpunkt der Raumtemperatur (leer = die Raumtemperatur, die die Einheit meldet), Kältewächter "zu kalt unter ... °C länger als ... Minuten", Wärmewächter "zu warm über ... °C länger als ... Minuten". Pro Einheit sind mehrere Zeilen möglich, zum Beispiel "unter 18 °C sofort" und "unter 19,5 °C länger als 20 Minuten, nur während der Stufe Komfort".
- **Meldung:** eine pro Kälte- oder Wärmephase - als Warnung im Protokoll, als ioBroker-Benachrichtigung (Admin; mit dem Adapter Notification-Manager auch als Push oder E-Mail) sowie in `<unit>.guard.cold`/`heat` (`true`, solange die Phase andauert), `state`, `message`, `lastTrigger`, `temperature`. Der Wächter wird wieder scharfgeschaltet, wenn der Raum 0,5 °C über die Grenze hinaus wieder im Bereich liegt.
- **Aktion (nur bei "Melden und Klimagerät einschalten"):** Der Adapter schaltet genau dieses Gerät ein und stellt bei Bedarf auf Heizen (Kälte) bzw. Kühlen (Wärme) um. Sollwert und Leistungsbegrenzung bleiben unverändert; **der Wächter greift niemals in den Trockenlauf oder in eine andere Einstellung ein.** Für die Klimaregelung ist dies eine manuelle Übersteuerung (Zeitplan und Stufen warten wie nach einem manuellen Betrieb). Ist das Gerät eine Stunde später wieder aus und der Raum weiterhin außerhalb der Grenze, wird es erneut eingeschaltet.
- **Lüften:** Ein Fensterkontakt (optional) pausiert beide Wächter der Zeile, solange das Fenster geöffnet ist. Ohne Kontakt erkennt der Kältewächter Lüften an einem schnellen Temperaturabfall (1 °C innerhalb von 10 Minuten). Danach wartet er die eingestellte Zeit (Standard 30 Minuten), bevor er wieder zählt.
- **Sensor:** Viele Sensoren melden nur Änderungen; ein Wert gilt daher bis zu 24 Stunden. Fehlt er länger, zeigt `state` `noSensor` an und es wird nichts ausgelöst.

Der Frostschutz der Klimaregelung (Abschnitt "Sensorquellen und Frostschutz") ist davon nicht betroffen.

### Abtau-Protokoll

Der Adapter erfasst jeden Abtauzyklus: Beginn, Dauer, Außentemperatur zu Beginn, Heizzeit seit dem vorherigen Zyklus, Strom des Zyklus (aus der gemeldeten Leistung) sowie Anzahl und Dauer pro Tag. Unten finden Sie `<unit>.defrost.*`, die letzten 50 Zyklen in `listJson`. Bei Innengeräten, die im Reiter _Multi-Split_ einem Außengerät zugeordnet sind, wird der Zyklus einmal pro Außengerät gezählt (`outdoorUnits.<unit>.defrost.*`). Die Quelle ist zuerst die Meldung des Moduls (`action` = `defrosting` oder `antifreeze`), andernfalls die Schätzung aus der Kältemitteltemperatur `liquid`, die das Gerät **am Innengerät** misst. Beim Abtauen fällt sie dort stark ab, oft unter −20 °C:

```
 liquid
 +35 °C ──╮                        ╭── heating again
          │                        │
   0 °C ┄┄┼┄ start           end ┄┄┼┄┄
 −10 °C ┄┄┼┄ reported from here    │
          ╰────────────────────────╯
 −20 °C      defrosting, 5 to 7 min
```

Gemeldet wird ab −10 °C; Beginn und Dauer werden dann bis 0 °C zurückgerechnet, und der Zyklus endet erst wieder über 0 °C. Ein Wärmetauscher, der nach einer Pause nur Raumtemperatur hat, gilt nicht als abtauend. Beim Kühlen und im Automatikbetrieb wird nichts geschätzt, dort zählt nur die Meldung des Moduls. `source` zeigt, woher der letzte Zyklus stammt. Bewusst gibt es keine Warnung vor häufigem Abtauen: Zwischen 0 und 5 °C und bei feuchter Luft ist das normal.

## 4. Gerätekarten

![Gerätekarten](../../../../../en/adapterref/iobroker.faikout/docs/img/karten.png)

Die Karte zeigt den laufenden Betrieb und bietet die alltägliche Steuerung:

- **Steuerung:** Zustand (aktiv, manuelle Übersteuerung, nicht eingerichtet, Störung, keine Verbindung, ausgeschaltet) mit dem Grund im Klartext. "Nicht eingerichtet" bedeutet: Der Wochenplan ist eingeschaltet, aber noch keiner gespeichert (oben erscheint die Schaltfläche "Create schedule"), oder der Automatikmodus des Moduls ist noch aus, obwohl "Faikout module controls itself" gewählt ist. Rot ("fault") wird nur bei echten Störungen angezeigt.
- **Zieltemperatur:** Schieberegler für große Schritte, daneben die Schaltflächen − und + für einen Schritt des Geräts (meist 0,5 K).
- **Sensoren:** Fehlt ein gewählter Datenpunkt, nennt die Karte ihn und sagt, welcher Sensor stattdessen verwendet wird.
- **Leistungsbegrenzung** als Zahl und Stufenleiste, mit einem Hinweis, wenn der Adapter nur rechnet (Probelauf), die Regelung ruht oder das Gerät den Wert nicht annimmt.
- **Temperaturstufe** und **nächste Schaltung**, darunter der Hinweis auf die Schaltfläche "Weekly schedule".
- **Automatisierung:** drei Symbol-Schaltflächen schalten Bedarfsregelung, Feuchteregelung und Wochenplan ein und aus (gefüllt = ein).
- **Manuelle Übersteuerung:** Hinweis mit der Zeit und der Schaltfläche "End manual override".
- **Sensoren:** grün = der gewählte Sensor liefert, gelb = Ausweichsensor oder kein Wert; die Quelle steht im Tooltip.

Unten auf der Karte öffnet die beschriftete Schaltfläche **Weekly schedule** (mit dem Kalendersymbol) den Wochenplan dieses Geräts, die Schaltfläche daneben die **Details**.

### Wochenplan

Der Wochenplan ist an zwei Stellen verfügbar - es ist derselbe Editor und derselbe Plan:

- im Tab **Schedules** der Einstellungen: eine Zeile pro Gerät mit einer Vorschau der Woche, dem Schalter "active" und "Edit weekly schedule"; Pläne lassen sich zwischen Geräten kopieren und einfügen,
- auf der **Gerätekarte**: Schaltfläche "Weekly schedule".

Der Wochenplan wird pro Gerät im Datenpunkt `regulation.schedule.weekJson` gespeichert und **wirkt sofort** - er braucht kein "Save" auf der Einstellungsseite. Der **Plan der Vorlage** dagegen ist ein Wert der Einstellungen: "Load default schedule" im Editor fügt ihn ein (ohne Vorlagenplan den Werkseinstellungsplan).

![Wochenplan](../../../../../en/adapterref/iobroker.faikout/docs/img/wochenplan.png)

- Klicken Sie in einen Block: Dort entsteht eine neue Schaltzeit, danach wählen Sie die Temperaturstufe.
- Ziehen Sie eine Linie: Verschieben Sie die Schaltzeit (in 15-Minuten-Schritten).
- Klicken Sie auf eine Linie: Wählen Sie eine andere Stufe oder löschen Sie die Schaltzeit.
- Rechts pro Tag: "+ switching time", Tag kopieren, Tag einfügen.
- **Load default schedule** fügt den Plan der Vorlage ein; ohne einen solchen den Werkseinstellungsplan (Komfort morgens und abends an Werktagen, tagsüber am Wochenende).
- **Abwesenheit:** von/bis und die Temperaturstufe, die in dieser Zeit gilt.

Nichts wird vor "Apply schedule" gespeichert. Ist der Wochenplan des Geräts ausgeschaltet, fragt der Adapter anschließend, ob er eingeschaltet werden soll.

### Details

![Details](../../../../../en/adapterref/iobroker.faikout/docs/img/details.png)

Die Details erläutern die aktuelle Entscheidung: Kennlinie mit Arbeitspunkt, die Berechnung Schritt für Schritt, die Leistungsbegrenzung der letzten 24 Stunden und die verwendeten Sensoren mit ihrer Quelle.

## 5. Ändern der Einstellungen im Modul

![Moduleinstellungen](../../../../../en/adapterref/iobroker.faikout/docs/img/modul_schreiben.png)

Im Reiter **Moduleinstellungen**:

1. Wählen Sie das Modul (oder geben Sie dessen Adresse ein) und klicken Sie auf **Aus Modul lesen**. Das Lesen verwendet ausschließlich HTTP GET.
2. Ändern Sie die Werte im Formular und klicken Sie auf **Unterschied prüfen** - die Vorschau zeigt jede Änderung als "alt → neu" an.
3. Klicken Sie auf **In Modul schreiben** und bestätigen Sie. Der Adapter sendet eine einzige MQTT-Nachricht mit nur den geänderten Werten, wartet, bis das Modul wieder antwortet, liest die Werte zurück und zeigt das Ergebnis pro Einstellung an. Dies kann bis zu einer Minute dauern: Ein Modul zeigt einen neuen Wert auf seiner Einstellungsseite häufig erst nach etwa 30 Sekunden an. Währenddessen dreht sich das Symbol in der Schaltfläche weiter.

Vor jedem Schreibvorgang speichert der Adapter den zuvor gelesenen Zustand (die letzten fünf pro Modul). Unter **Gespeicherter Zustand** kann er wieder ins Formular geladen und mit demselben Verfahren zurückgeschrieben werden.

Wichtig:

- Es werden nur feste Einstellungen geschrieben: Statusintervall, Live-Statusmeldungen, Zieltemperatur in ganzen Grad, Thermostatmodus, Leistungsbegrenzung ausblenden und der Name des zusätzlichen Befehls. Firmware/OTA, Broker, WLAN, Passwörter und der Name des Moduls können von hier aus niemals geändert werden.
- Welche Einstellungen ein Modul anbietet, hängt von Firmware und Gerät ab. Was fehlt, wird benannt und niemals geschrieben.
- Jeder Schreibvorgang belastet den Flash-Speicher des Moduls, und bei einigen Einstellungen wird das Modul neu gestartet (etwa 10 Sekunden ohne Verbindung). Ändern Sie Einstellungen bewusst und nicht zum Ausprobieren im Minutentakt.

## 6. Interner oder externer Broker

Standardmäßig betreibt der Adapter einen **eigenen MQTT-Broker** - es muss nichts weiter installiert werden, die Module verweisen einfach auf ihn. Im Reiter **MQTT-Broker** kann stattdessen ein **externer Broker** gewählt werden (zum Beispiel Mosquitto oder der MQTT-Adapter von ioBroker). Der Adapter verbindet sich dann als Client; Sie geben Adresse, Port (1883, mit TLS üblicherweise 8883), bei Bedarf TLS, Benutzername, Passwort, Client-ID und ein Topic-Präfix ein.

- Mit **Verbindung testen** werden vor dem Speichern die Werte des Formulars geprüft; es wird angezeigt, ob der Broker erreichbar ist, die Anmeldung abgelehnt wird oder keine Antwort kommt.
- Bei einem externen Broker läuft der eigene Broker des Adapters nicht, und dessen Port wird frei.
- Die Module müssen selbst auf den externen Broker zeigen (Moduleinstellung `mqtthost`). Der Adapter ändert das nicht automatisch; der Reiter "Find modules" zeigt, welche Module noch auf einen anderen Broker verweisen, und kann ein Modul umschalten.
- Beim Umschalten gehen keine Daten verloren: Datenpunkte, Wochenpläne und gespeicherte Zustände bleiben erhalten. Nach dem Speichern wird der Adapter neu gestartet.

![Externer Broker](../../../../../en/adapterref/iobroker.faikout/docs/img/broker_extern.png)

## 7. vis-Widget "Climate control"

![vis-Widget](../../../../../en/adapterref/iobroker.faikout/docs/img/vis_regelung.png)

Das Widget "Climate control (display)" zeigt Zustand, Temperaturstufe und nächsten Schaltzeitpunkt, die Kennlinie mit Arbeitspunkt, die Leistungsbegrenzung und welche Steuerungen für ein Gerät laufen. Es dient nur der Anzeige; die Bedienung erfolgt über die anderen Widgets oder die Gerätekarte. Das einzige benötigte Attribut ist das Geräteobjekt, z. B. `faikout.0.Livingroom`.

## 8. Datenpunkte

Die vollständige Liste aller Datenpunkte mit Bedeutung, Einheit und Zugriff steht in [datapoints.md](/#/docs/adapterref/iobroker.faikout/docs/en/datapoints.md).

Alles, was die Oberfläche anzeigt, ist auch als Datenpunkte unterhalb von `<unit>.regulation.*` verfügbar, darunter die Kanäle `demand` (Leistungsbegrenzung), `schedule` (Wochenplan), `humidity`, `manual` (manuelle Übersteuerung), `target` (Tasten wärmer/kühler) und `sensors`. Ob das Gerät eine Leistungsbegrenzung akzeptiert, wird in `<unit>.info.demandCapable` (`unknown`, `yes`, `no`) angezeigt.

| Datenpunkt unterhalb von `regulation.`                                | Werte                                                     | Bedeutung                                                                                     |
| --------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `state`                                                               | ok · manual · setup · fault · offline · off               | Gesamtzustand der Steuerung                                                                   |
| `reason`                                                              |                                                           | Grund in Klartext                                                                             |
| `mode`                                                                | adapter · faikout                                         | wer steuert                                                                                   |
| `lastCommand`                                                         |                                                           | letzter Befehl (JSON; im Trockenlauf: würde senden)                                           |
| `historyJson`                                                         |                                                           | Leistungsbegrenzung der letzten 24 Stunden                                                    |
| `demand.active`                                                       |                                                           | Schalter: Leistungsbegrenzung                                                                 |
| `demand.dryRun`                                                       |                                                           | Anzeige: Trockenlauf ist für dieses Gerät aktiv (kein Schalter)                               |
| `demand.setpoint` · `rawValue` · `outsideMean`                        |                                                           | berechnete Begrenzung, Rohwert, Außenmittelwert (30 Min.)                                     |
| `demand.state` · `demand.reason`                                      | ok · fault · notCapable · neutral · off                   | Zustand und Grund der Leistungsbegrenzung                                                     |
| `demand.strategy`                                                     | curve · previousDay                                       | Strategie                                                                                     |
| `demand.wouldSend` · `commandsPerHour`                                |                                                           | letzter Bedarfsbefehl, Befehle in der letzten Stunde                                          |
| `demand.curveJson` · `capableReason` · `stateJson`                    |                                                           | Kennlinie des Geräts, Grund der Fähigkeit, interner Zustand (neustartsicher)                  |
| `schedule.active` · `weekJson` · `absenceJson`                        |                                                           | Schalter, Wochenplan und Abwesenheit                                                          |
| `schedule.level` · `next` · `nextLevel` · `missing`                   |                                                           | aktuelle Temperaturstufe, nächster Schaltzeitpunkt mit seiner Stufe, "no schedule stored yet" |
| `humidity.active` · `dewPoint` · `margin` · `intervention` · `reason` |                                                           | Feuchtigkeitsregelung: Schalter, Taupunkt, Spreizung, Eingriff, Grund                         |
| `manual.locked` · `until` · `resume`                                  |                                                           | manuelle Übersteuerung: Automatisierung wartet, bis wann, Schaltfläche "resume"               |
| `target.up` · `target.down`                                           |                                                           | Tasten: Zieltemperatur eine Stufe wärmer/kühler                                               |
| `sensors.outside` · `room` · `humidity`                               |                                                           | verwendete Sensorwerte                                                                        |
| `sensors.…Source` · `…Status` · `…Kind`                               | Status: ok · fallback · missing; Art: ble · dp · internal | Quelle in Klartext, Status und Art pro Sensor                                                 |
| `sensors.correction` · `target` · `note`                              |                                                           | Sensorkorrektur, Ziel am Raumsensor, Hinweis auf einen fehlenden Datenpunkt                   |
| `sensors.correctionInterval`                                          | 1 bis 180 Min.                                            | schreibbar: frühestens alle … Minuten nachregeln, wirkt sofort                                |
| `sensors.correctionStatus`                                            |                                                           | was die Sensorkorrektur gerade tut und was als Nächstes kommt                                 |

Vorabversionen von 1.0.0 führten diese Datenpunkte unterhalb von `<unit>.regel.*`. Der Adapter verschiebt sie beim Start einmalig (Schalter, Wochenplan, Abwesenheit, Verlauf und Ihre eigenen Verlaufseinstellungen bleiben erhalten) und entfernt die alten Objekte.

Mit der Umbenennung von "scenes" in "temperature levels" haben zwei Datenpunkte neue Namen. Der Adapter verschiebt sie beim Start ebenfalls (Wert und Verlaufseinstellungen bleiben erhalten):

| alt                                                                        | neu                             |
| -------------------------------------------------------------------------- | ------------------------------- |
| `regulation.schedule.scene` (Vorabversion: `regel.plan.szene`)             | `regulation.schedule.level`     |
| `regulation.schedule.nextScene` (Vorabversion: `regel.plan.naechsteSzene`) | `regulation.schedule.nextLevel` |

### Einstellungen: alt → neu

Beim ersten Start mit 1.0.0 migriert der Adapter die Instanzeinstellungen einmalig und startet danach neu. Ihre eigenen Werte werden niemals überschrieben.

| alt                                       | neu                | Migration                                                                                                                                                                             |
| ----------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `regelSzenen`                             | `regelStufen`      | Liste wird übernommen                                                                                                                                                                 |
| pro Gerät `szenen`                        | pro Gerät `stufen` | Liste wird übernommen                                                                                                                                                                 |
| pro Gerät `individuell` (Zwischenzustand) | entfernt           | Einträge mit Häkchen behalten ihre eigenen Werte; bei Einträgen ohne Häkchen werden die bisher ungenutzten eigenen Werte gelöscht - in beiden Fällen verhält sich das Gerät wie zuvor |
| –                                         | `regelPlanVorlage` | neu, leer = Werks-Zeitplan                                                                                                                                                            |
| `regelObergrenze` 95                      | 100                | nur, wenn noch der alte Werkseinstellungswert 95 eingestellt ist                                                                                                                      |
| Heizkurve −10 °C → 95 %                   | −10 °C → 100 %     | nur, wenn die Kurve genau der alten Werkseinstellung entspricht                                                                                                                       |
| `User` (Vorabversion 0.5.0)               | `user`             | Benutzername des integrierten Brokers wird übernommen - die Module bleiben angemeldet                                                                                                 |

### JSON-Datenpunkte

Die Schlüssel innerhalb der JSON-Datenpunkte sind englisch. Vorabversionen von 1.0.0 schrieben deutsche Schlüssel: Der Adapter liest sie weiterhin (auch dann, wenn ein Skript weiterhin das alte Format schreibt), schreibt ausschließlich englische Schlüssel und überschreibt gespeicherte alte Werte einmalig beim Start.

| Datenpunkt             | alt                                                    | neu                                                      | Beispiel (neu)                                                                                                          |
| ---------------------- | ------------------------------------------------------ | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `demand.curveJson`     | `heizen` · `kuehlen` · `untergrenze` · `obergrenze`    | `heating` · `cooling` · `lowerLimit` · `upperLimit`      | `{"heating":[[-10,100],[0,75],[7,55],[15,40]],"cooling":[[25,40],[30,65],[35,95]],"lowerLimit":40,"upperLimit":100}`    |
| `lastCommand`          | `felder` · `zeit` · `aktion` (`senden`/`wuerde`)       | `fields` · `time` · `action` (`send`/`would`)            | `{"fields":{"target":22,"fan":"auto"},"time":"2026-11-21T11:38:19.361Z","action":"send"}`                               |
| `demand.wouldSend`     | `wert` · `zeit` · `aktion` (`senden`/`wuerde`) · `ist` | `value` · `time` · `action` (`send`/`would`) · `current` | `{"value":85,"time":"2026-11-21T12:14:38.489Z","action":"would","current":100}`                                         |
| `schedule.absenceJson` | `von` · `bis` · `szene` (eine Zeitlang `scene`)        | `from` · `to` · `level`                                  | `{"from":1798326000000,"to":1798930800000,"level":"abwesend"}` (Zeit in ms oder als ISO-Text; leer = keine Abwesenheit) |

Unverändert, da sie nie deutsche Schlüssel hatten: `schedule.weekJson` (sieben Tage beginnend mit Montag, jeweils mit einer Schaltzeit `{"t": minutes since midnight, "s": ID of the temperature level}`), `historyJson` (Paare `[time in ms, percent]`) und `consumption.*Json` (`hour`/`day`/`month`, `kwh`). `demand.stateJson` ist der Speicher des Adapters über einen Neustart hinweg - keine Schnittstelle, ihre Struktur kann sich jederzeit ändern.

Die IDs der Temperaturstufen (`komfort`, `absenken`, `abwesend`, `aus` oder aus Ihrem eigenen Namen abgeleitet) sind sprachunabhängig und bleiben unverändert: Der Wochenplan verweist auf sie - bestehende Pläne bleiben gültig. Nur der angezeigte Name der vier Werkseinstellungsstufen folgt der Systemsprache; Ihre eigenen Stufen behalten ihre Namen.

## 9. Verbrauch

Der Reiter "Consumption" zeigt ein Diagramm für alle Geräte: gestapelte Balken pro Tag, Woche, Monat oder Jahr, wobei jedes Gerät seine eigene, dauerhaft zugewiesene Farbe hat; die Balkenhöhe ist die Summe. Die Chips darüber sind die Legende - ein Klick blendet ein Gerät aus. Der Tooltip listet den Wert pro Gerät und die Summe auf; Sie können zwischen "All", "Heating only" und "Cooling only" sowie zwischen Diagramm und Tabelle wechseln. Die Daten stammen aus den eigenen Zählern des Adapters (48 Stunden, 62 Tage, 24 Monate); ein History-Adapter ist nicht erforderlich.

### Aufzeichnung in History, InfluxDB oder SQL

Für längere Zeiträume kann ein History-Adapter die Werte aufzeichnen. **Settings → Consumption** bietet jede Instanz an, die der Admin als Datenquelle kennt (`history`, `influxdb`, `sql` mit MySQL/MariaDB, PostgreSQL, SQLite oder MS-SQL - beliebige Instanznummer). Existiert die gewählte Instanz nicht, übernimmt der Adapter die Standard-History des Systems (Admin → Systemeinstellungen), andernfalls keine. Mit dem Kontrollkästchen "Record consumption with a history adapter" registriert der Adapter die Zähler dort **einmalig**: alle `consumption.<branch>.*` (Zweig `heating`, `cooling`, `total`) sowie `efficiency.heat.*` / `efficiency.cold.*`, jeweils mit "only changes"; Aufbewahrung, Debounce usw. stammen aus den Standardeinstellungen der Instanz (bei InfluxDB gilt die Aufbewahrung des Buckets bzw. der Datenbank). Was Sie danach im Admin an einem Datenpunkt ändern oder abschalten, bleibt erhalten - auch nach einem Neustart.

Wie oft der Adapter schreibt (in die Objekte; bei "only changes" erhält die Datenbank nur, was sich ändert):

| Datenpunkt                                                    | geschrieben                                                                | Einträge in der Datenbank bei "only changes"                                                            |
| ------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `consumption.*.today`, `thisMonth`, `currentHour`             | bei jedem Zählerschritt des Moduls (100 Wh), zusätzlich bei Stundenwechsel | etwa einer pro 100 Wh Verbrauch, zusätzlich der Rückfall auf 0 um Mitternacht oder am Ersten des Monats |
| `consumption.*.lastHour`                                      | bei Stundenwechsel                                                         | höchstens 24 pro Tag                                                                                    |
| `consumption.*.yesterday`                                     | bei Tageswechsel (erste Meldung nach Mitternacht)                          | **einer pro Tag**                                                                                       |
| `consumption.*.lastMonth`                                     | bei Monatswechsel                                                          | einer pro Monat                                                                                         |
| `consumption.*.hoursJson`                                     | bei Stundenwechsel                                                         | (nicht registriert)                                                                                     |
| `consumption.*.daysJson`, `monthsJson`                        | wenn sich der aktuelle Tag/Monat ändert                                    | (nicht registriert)                                                                                     |
| `efficiency.*` (Leistung, COP, Zustand, `heat.*`, `cold.*` …) | höchstens alle 30 s, sofort bei Zustandsänderung (Heizen/Abtauen/Leerlauf) | `heat.today` usw. pro Änderung                                                                          |
| `efficiency.daysJson`, `monthsJson`                           | alle 5 min und bei Stundenwechsel                                          | (nicht registriert)                                                                                     |
| `efficiency.hoursJson`                                        | bei Stundenwechsel                                                         | (nicht registriert)                                                                                     |
| `outdoorUnits.<id>.*`                                         | bei Änderung (30-s-Zyklus)                                                 | (nicht registriert)                                                                                     |

Ein unveränderter Wert wird spätestens alle 5 Minuten erneut geschrieben, damit sein Zeitstempel aktuell bleibt (Überwachungen wie device-watcher). Ohne "only changes" zeichnet der History-Adapter diese Wiederholungen ebenfalls auf.

**Nur Tageswerte (z. B. 2-3 Jahre Aufbewahrung):** `consumption.heating.yesterday` und `consumption.cooling.yesterday` pro Innengerät genügen (bei Multi-Split zählt das Außengerät einmal: `consumption.total.yesterday` von **einem** Modul), für die Wärme `efficiency.heat.yesterday`. Bei "only changes" ergibt das einen Eintrag pro Tag, etwa 365 im Jahr je Datenpunkt. Schalten Sie die übrigen Datenpunkte im Admin ab; der Adapter registriert sie dann nicht erneut. Zwei gleiche Tage hintereinander (z. B. 0 kWh) ergeben nur einen Eintrag - wenn Sie jeden Tag benötigen, setzen Sie "record the same values anyway" des History-Adapters auf 86400 s. Monatswerte: `lastMonth`.

Der Adapter liest aus dem History-Adapter nur für die manuelle Messung im Reiter Efficiency (siehe dort): pro Wert den neuesten Eintrag bis zu 30 Tage vor dem Zeitpunkt (ein Wert, der tagelang gleich bleibt, wird bei "only changes" nur einmal gespeichert), und nur von Datenpunkten, die diese Instanz aufzeichnet. Die Diagramme im Reiter Consumption verwenden nur ihre eigenen Reihen.

### Multi-Split: Zuordnung von Innengeräten zu einem Außengerät

Sind mehrere Innengeräte an **ein** Außengerät angeschlossen, melden deren Module denselben Zähler des Außengeräts. Damit Verbrauch, COP und Leistungsgrenze stimmen, teilen Sie dem Adapter im Reiter **Multi split** mit, welche Innengeräte zusammengehören. Der Adapter **ordnet nie selbstständig zu**.

1. **Aussehen:** Jedes System ist eine Kachel - oben das Außengerät (der Lüfter dreht sich, solange es läuft), darunter in einer Zeile die Innengeräte. Einzelsysteme werden unten grau dargestellt.
2. **Vorschlag:** Sieht der Adapter gleiche Zähler, erscheint ein Vorschlag (andernfalls verwenden Sie **"Suggest assignment"**). Pfeile und Bezeichnungen (A1, A2, B1 …) zeigen, welches Innengerät wohin verschoben würde; jedes vorgeschlagene System hat eine eigene Farbe. Die Stufe gibt an, wie verlässlich der Vorschlag ist: _sicher_ (Zähler über 10 kWh, höchstens 200 Wh auseinander, zehn Minuten beobachtet - oder gleiche Zähler **und** Verdichter laufen gleich), _wird noch geprüft_ oder _unsicher_ (nur Verdichter und Außentemperatur laufen gleich). Die Beobachtung bleibt bei einem Neustart des Adapters erhalten.
3. **Übernehmen:** Das grüne **✓** auf einer vorgeschlagenen Kachel übernimmt genau dieses Außengerät. **"Close suggestion"** verwirft die übrigen Vorschläge; abgelehnte Vorschläge kehren nur über "Suggest assignment" zurück oder wenn sich die Gruppe ändert.
4. **Manuell:** Ziehen Sie ein Innengerät auf ein Außengerät, auf ein Einzelsystem oder auf "New outdoor unit". Ziehen Sie es heraus und legen Sie es irgendwo ab, um es freizugeben (mit "Undo"). Das ⌄-Menü auf jeder kleinen Kachel tut dasselbe.
5. **Speichern** - erst dann wird die Zuordnung übernommen.

Die Kachel zeigt dann Leistung (Summe der Innengeräte), Energie heute, den Anteil jedes Innengeräts, den **Rest** (Verbrauch des Außengeräts, der nicht durch die Innengeräte erklärt ist, z. B. Abtauen oder Innengeräte ohne Modul) und den **System-COP**. Innengeräte ohne Faikout-Modul werden als Zahl unter "Further indoor units without a Faikout module" eingetragen. Jedes Außengerät erhält eine eigene **Gerätekarte** (nur Anzeige) und die Datenpunkte `outdoorUnits.<id>.*`. Ist die Bedarfsregelung eingeschaltet, gilt die Leistungsgrenze pro Außengerät (siehe "Multi split: one power limit per outdoor unit").

**Farben und Symbole in der Kachel:** Der Farbbalken an jedem Innengerät ist seine Farbe im Verbrauchsdiagramm - kein Status. Unter der Kachel prüft der Adapter die gespeicherte Zuordnung anhand der Daten:

- grünes ✓ **"Meters match"** - die Außengerätezähler der Module liegen höchstens 200 Wh auseinander (die Module melden zu unterschiedlichen Zeiten und in 100-Wh-Schritten);
- graues ⓘ **"Compressors run in step – the assignment fits"** - die Zähler weichen stärker ab, aber die Verdichterdrehzahl `comp` ist bei allen gleich (sie kommt vom Außengerät);
- graues ⓘ **Hinweis** - nur wenn die Zähler abweichen **und** die Verdichter über mindestens 30 Minuten Betrieb überwiegend unterschiedlich liefen (zusätzlich ein Info-Eintrag im Log).

Im Stillstand des Systems gibt es keine Verdichterdaten, und der Adapter zeigt nichts an. Die Zuordnung bleibt immer so, wie Sie sie gespeichert haben; eine Fehlerfarbe gibt es hier nicht.

## 10. Effizienz: Heizleistung und COP

Der Reiter "Efficiency" beantwortet: **Wie viel Wärme (oder Kälte) gibt das Gerät für seinen Strom ab?** Der Adapter schätzt sie aus Werten, die das Gerät ohnehin meldet - ohne zusätzliche Hardware:

```
heat = air density × c_p × airflow × (outlet temperature − intake temperature)
outlet temperature = intake + ε × (liquid − intake)
COP (cooling: EER) = heat ÷ electricity
```

- **Ansaugluft** ist `status.achome`, **Flüssigkeit** ist der Kältemittelfühler des Innengeräts (`status.liquid`), **Strom** stammt aus der gemeldeten Leistung `status.consumption` (der Energiezähler `status.energy` zählt nur in 100-Wh-Schritten und dient als Ersatz).
- Der **Luftstrom** folgt der gemeldeten Lüfterdrehzahl (`status.fanfreq`) und nicht nur der gewählten Lüfterstufe: Auch bei einer festen Stufe regelt das Gerät den Lüfter selbst nach (je nach Verdichterlast z. B. 650, 750 oder 950 U/min bei derselben Stufe). Die Kennlinie des Modells (Datenblatt, Heizen und Kühlen getrennt) liefert den Luftstrom je Stufe. Für jede feste Stufe lernt der Adapter deren typische Drehzahl (Median über viele Betriebsstunden, höchstens eine Probe pro Minute) und wendet das Ventilatorgesetz `airflow = airflow of the level × speed ÷ typical speed of the level` an. Bei „Auto“ gilt die Kennlinie über die gelernten Drehzahlen aller Stufen. Nur solange noch keine Drehzahl gelernt wurde (die ersten Minuten auf einer Stufe) oder das Gerät keine meldet, zählt allein die Stufe. Bei der Serie **FTXM-A** und **ATXM-A** nennt das Datenbuch die Drehzahl je Stufe: Dort rechnet der Adapter von Anfang an mit diesen Werten und lernt nichts – auch dann nicht, wenn das Gerät auf „hoch“ von selbst langsamer läuft.
- **ε** gibt an, wie genau die Luft dem Wärmetauscher folgt. Ohne Messung stammt ε aus dem Datenblatt (Bypass-Faktor der Leistungstabelle; ohne Modell ein allgemeiner Wert). `liquid` sitzt an der Flüssigkeitsleitung und nicht in der Mitte der Spule. ε ist daher ein empirischer Faktor und kann über 1 liegen. Genau wird er erst durch **Kalibrierung**.

**Ehrlich gesagt:** Ohne Kalibrierung ist die Ausgabe eine Schätzung mit etwa ±25-35 %, kalibriert etwa ±10-20 %. Der Adapter gibt die Unsicherheit jedes Werts an (`efficiency.uncertainty`) und leitet sie aus den tatsächlichen Anteilen ab (ε, Luftstrom, Temperaturdifferenz, Restfehler der Kalibrierung). Bei sehr kleiner Last, direkt nach dem Start und bei "auto" ohne gelernte Drehzahl wird ein Hinweis angezeigt.

Was **nicht** berechnet wird:

- **Abtauen** (Heizen, `liquid` am Innengerät bei −10 °C oder darunter): keine Wärme, Kennzeichen `efficiency.defrosting`. Der Strom dieser Zeit zählt weiterhin zur täglichen COP – genau wie auf der Stromrechnung.
- **Anwärmen** (`state` = `preheating`): Der Verdichter läuft, aber der Wärmetauscher ist noch kälter als der Raum, z. B. beim Start nach einer Pause. Es kommt noch keine Wärme an: Leistung 0, keine COP; der Strom zählt.
- **Verdichter pausiert:** Leistung 0.
- **Kühlen:** nur fühlbare Kühlung. Entfeuchtung (latent) wird nur dann hinzugerechnet, wenn ein Sensor am Auslass dauerhaft Temperatur und Feuchte misst und das Gerät seine Raumfeuchte meldet. Andernfalls wird die Kühlleistung zu niedrig angesetzt und entsprechend gekennzeichnet.
- **Geräte ohne die erforderlichen Werte** (z. B. IR-Bridges): "nicht verfügbar - dieses Gerät meldet nicht …". Der Stromverbrauch wird weiterhin erfasst.

### Der Reiter

Oben steht ein Diagramm der Berechnung, darunter eine Karte pro Gerät. Die Kopfzeile zeigt das Wesentliche ("COP 3.4 · 1.62 kW · estimated ±28 %"). Aufgeklappt:

1. **Live-Werte:** Heizleistung, COP jetzt (geglättet), COP heute, Wärme heute, Luftstrom und geschätzte Auslasstemperatur - jeweils mit ihrer Qualität _geschätzt_, _kalibriert_ oder _gemessen_.
2. **Modell:** „Modell wählen“ öffnet die Suche (Text, Serie, Bauform, Größe). 100 Daikin-Innengeräte sind enthalten, mit Luftstrom je Stufe, Nennleistung, SEER/SCOP und Quelle. Jeder Eintrag sagt, wie er geprüft wurde, und listet auf, was die Herstellertabelle nicht angibt – nichts wird geraten oder ergänzt. Fehlt Ihr Gerät: **Eigenes Modell anlegen** (Luftstrom aus dem Datenblatt, m³/min = m³/h ÷ 60). Ohne Modell verwendet der Adapter allgemeine Werte und eine größere Unsicherheit.
3. **Luftstrom je Lüfterstufe:** Balken zum Ziehen (auch über Pfeiltasten oder Doppelklick auf die Zahl). Eigene Werte haben einen Rahmen; „Reset to the data sheet“ setzt sie auf das Datenblatt zurück. Zwischenstufen ohne Datenblattwert werden berechnet und entsprechend gekennzeichnet.
4. **ε je Stufe** mit dem Unsicherheitsband und der aktuell verwendeten Angabe.
5. **Calibrate** (siehe unten).

Unten: **Strompreis pro kWh** (optional). Die Kacheln zeigen dann, was eine kWh Wärme heute kostet (`efficiency.heatPrice`).

Modell, eigene Luftstromwerte und Preis werden nach „Save“ übernommen. Messung und Kalibrierungen wirken sofort.

### Kalibrierung mit einem Auslasssensor

Platzieren Sie einen drahtlosen Temperatursensor etwa 10 cm vor dem Luftauslass und wählen Sie im Abschnitt „Calibrate“:

1. **Choose sensor**: den Datenpunkt des Sensors (optional mit Luftfeuchte), danach „Start measurement“.
2. **Measure**: Die Messung läuft im Adapter über Tage und übersteht einen Neustart. Alle zwei Minuten wird ein Messpunkt hinzugefügt, solange das Gerät gleichmäßig läuft. Abtauung, Anlauf, Pausen und sehr geringe Last werden ausgelassen (die Anzahl wird angezeigt). Die Balken zeigen die **Abdeckung je Lüfterstufe** („Level Medium: 42 points, ok“) und je Außentemperaturbereich. Ein Hinweis nennt die Stufe, die als Nächstes für etwa 40 Minuten laufen sollte. Ab 20 Punkten gilt eine Stufe als gut abgedeckt.
3. **Result**: ε je Stufe, der Restfehler und die Begründung. Liegen die gemessenen Stufen höchstens 5 % auseinander, wird **ein Wert für alle Stufen** verwendet. Andernfalls behält jede Stufe ihren eigenen Wert. Stufen ohne Messung werden zwischen gemessenen Stufen interpoliert oder vom Nachbarn übernommen und entsprechend gekennzeichnet. **Adopt** macht das Ergebnis zur aktiven Kalibrierung, **Discard** löscht die Messung.

**Manuelle Messung statt Sensor:** Geben Sie Zeit und Auslasstemperatur ein. Der Adapter ermittelt die übrigen Werte (Stufe, Ansauglufttemperatur, Flüssigkeit) für diesen Zeitpunkt, und zwar aus seinen eigenen Aufzeichnungen der letzten 24 Stunden, andernfalls aus dem History-Adapter (sofern `status.*` dort aufgezeichnet wird). Findet er nichts, fragt er die Werte ab. Eine Messung während der Abtauung wird unter Angabe des Grundes abgelehnt.

Jede Einheit hat eine Liste aller Kalibrierungen (Datum, Herkunft, Punkte, Unsicherheit), von denen eine aktiv ist. Mit „Reset to the data sheet estimate“ wechseln Sie zurück, ohne etwas zu löschen. Bleibt der Sensor dauerhaft am Auslass, kann der Adapter **messen statt schätzen** (Kontrollkästchen unter der Liste).

### Datenpunkte

| Datenpunkt (`<unit>.efficiency.…`)                   | Inhalt                                                                                            |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `heatOutput`, `coolingOutput`                        | Heiz- und Kühlleistung in kW                                                                      |
| `cop`                                                | COP bzw. EER aktuell, geglättet über etwa fünf Minuten                                            |
| `airflow`, `outletTemperature`                       | Luftstrom in m³/h, Auslasstemperatur (geschätzt oder gemessen)                                    |
| `state`, `defrosting`                                | was das Gerät gerade tut (Heizen, Kühlen, Vorwärmen, Abtauen, Leerlauf, aus, nicht verfügbar)     |
| `quality`, `uncertainty`, `missing`                  | Qualität (geschätzt, kalibriert, gemessen, nicht verfügbar), Unsicherheit in % und fehlende Werte |
| `heat.today/yesterday/thisMonth/lastMonth`, `cold.…` | Heiz- und Kühlenergie in kWh                                                                      |
| `copToday/Yesterday/ThisMonth/LastMonth`, `eer…`     | Wärme ÷ Strom im selben Zeitraum                                                                  |
| `hoursJson`, `daysJson`, `monthsJson`                | Reihe `{hour/day/month, heat, cold, elHeat, elCool}` (48 Stunden, 62 Tage, 24 Monate)             |
| `heatPrice`                                          | Kosten pro kWh Wärme heute (nur mit Strompreis)                                                   |

Zähler und Nenner des Tages-COP umfassen dieselben Zeitspannen. War der Adapter oder das Modul länger als fünf Minuten nicht verfügbar, zählt diese Spanne auf keiner der beiden Seiten. Die Zählerwerte des Geräts bleiben unter `consumption.*` unverändert. Über einen Tag können die beiden Summen geringfügig voneinander abweichen.

Im Tab **Verbrauch** schaltet „Heat & COP“ das Diagramm um: Balken zeigen die Wärme je Gerät, die Linie den COP (Achse rechts). „Electricity“ bleibt der Standard. Die Gerätekachel zeigt „COP today 3.8 (estimated)“; das vis-Widget „Readings“ bietet den Wert „COP today“ an.

### Ausblick

- **Regelung auf den besten COP** (Gerät im effizienten Teillastbereich halten, Takten vermeiden) ist bewusst noch nicht umgesetzt. Die Werte sollen zuerst einen Winter lang ihre Bewährung zeigen.
- **Multi-Split** (mehrere Inneneinheiten an einer Außeneinheit): Jedes Modul meldet die Leistung **seiner eigenen** Inneneinheit (`status.consumption`, S21 "FX60"; der Verdichter `status.comp` ist bei allen gleich). Seit Version 1.2.1 nutzt der COP je Inneneinheit, einschließlich des aktuellen COP, diese Leistung. Der Adapter prüft sie anhand des eigenen Wärme- bzw. Kältezählers der Inneneinheit. Ergibt sich, dass es sich um die Leistung der gesamten Außeneinheit handelt (gemessen über 1 kWh Zählerzuwachs: mehr als das 1,5-Fache), greift er auf den Zähler zurück (Schritte zu 100 Wh, kein aktueller COP) und zählt die Leistung einmal je Außeneinheit. Für das gesamte System gibt es den **System-COP** der Außeneinheit (Tab Multi split, `outdoorUnits.<id>.copToday`).

## 11. Sprachen

Die Oberfläche gibt es in elf Sprachen (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn). Sie folgt der Systemsprache von ioBroker, Zahlen verwenden das Dezimaltrennzeichen der jeweiligen Sprache. Deutsch und Englisch werden vom Autor gepflegt. Die übrigen neun Übersetzungen sind maschinell erstellt und maschinell gegengeprüft (einheitliche Begriffe, Layout in jeder Sprache bei breitem und schmalem Fenster geprüft), wurden aber nicht von Muttersprachlern überprüft. Korrekturen sind willkommen. Die vis-Widgets zeigen ihre Texte in denselben elf Sprachen. Sie folgen der Sprache von vis und greifen auf Englisch zurück (auch Attributnamen sind übersetzt). Diese Anleitung gibt es auf Englisch und Deutsch.
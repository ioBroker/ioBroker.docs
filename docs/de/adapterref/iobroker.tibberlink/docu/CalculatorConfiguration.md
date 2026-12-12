---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md
title: Rechnerkonfiguration
hash: 2jrCTk6MIoPzOH8lWGNyHEkCFNu0fWhNrqA+x8KKXX0=
---
# Taschenrechner-Konfiguration
_Teil der [ioBroker.tibberlink Dokumentation](/#/adapters/tibberlink)._

Der Calculator fügt der Tibber-Verbindung preisbasierte Automatisierung hinzu. Jeder Kanal ist mit einem Haushalt verknüpft und kann anhand der aktuellen und kommenden Preise (heute und, sobald veröffentlicht, morgen) einen oder zwei Ausgangszustände schalten.

- Kanäle werden mit dem Zustand `Active` ein- oder ausgeschaltet. Andere Eingaben wie `TriggerPrice` oder `AmountHours` können ebenfalls von außen geschrieben werden.
- Kanal-Datenpunkte stehen neben den Haupt-Datenpunkten und werden nach ihrer Kanalnummer benannt. Der Name, der im Admin-Bildschirm eingetragen wird, wird dort angezeigt, um den Kanal leichter zu identifizieren.

<img src="calculatorStates.png" width="938" alt="Calculator States">

- Wählen Sie in den Einstellungen einen Typ aus. Verfügbare Typen: **Beste Kosten**, **Beste einzelne Stunden**, **Bester Stundenblock**, **Bester Prozentsatz**, **Intelligenter Batteriepuffer** sowie eine Variante mit begrenztem Zeitrahmen (LTF) für jeden dieser Typen.
- Wählen Sie die Ausgangszustände im Reiter Einstellungen aus, zum Beispiel `0_userdata.0.example_state`. Wenn keiner ausgewählt ist, legt der Adapter einen internen Datenpunkt im Kanalordner an.
- Die in den Ausgang geschriebenen Werte werden in "value YES" und "value NO" festgelegt (Boolean, Zahl oder Text). Der Rechner wird bei jedem 15-Minuten-Preisintervall neu ausgewertet. Ein Ausgang wird nur geschrieben, wenn sich sein Wert ändert oder der letzte Befehl vom Gerät nicht bestätigt wurde. Benötigt ein Gerät den Befehl bei jedem Durchlauf erneut (Keep-Alive), aktivieren Sie in den Rechner-Einstellungen <b>Ausgänge bei jedem Durchlauf erneut senden</b>.

## Ausgaben
- **Bester Preis:** Verwendet `TriggerPrice`. Schreibt JA in jeden 15-Minuten-Zeitabschnitt, dessen aktuelle Tibber-Energiekosten unter diesem Preis liegen.
- **Beste einzelne Stunden:** Schreibt JA während der günstigsten Zeitfenster. Die Länge wird in `AmountHours` festgelegt (Stunden, Auflösung 0,25 = 15 Minuten).

Optional können Sie in den Kanaleinstellungen die Option **Preisgleichstände an der Grenze einschließen** aktivieren: Nachdem Sie `AmountHours` Zeitfenster ausgewählt haben, werden alle folgenden Zeitfenster, die denselben Preis wie das zuletzt ausgewählte (Grenz-)Zeitfenster haben, ebenfalls aktiviert. Dadurch wird ein ganzes Preisplateau abgedeckt, zum Beispiel alle Viertelstunden mit 0 Cent, anstatt es bei der konfigurierten Anzahl abzuschneiden. Die Option ist standardmäßig deaktiviert, sodass bestehende Kanäle weiterhin genau wie bisher funktionieren.

- **Bester Zeitblock:** Schreibt JA während des günstigsten zusammenhängenden Zeitblocks, dessen Länge in `AmountHours` festgelegt ist. Die durchschnittlichen Gesamtkosten dieses Blocks werden in `AverageTotalCost` geschrieben. Start und Ende werden in `BlockStartFullHour` / `BlockEndFullHour` (Stundenbezeichnungen wie `"14"` oder `"-"`) sowie in `BlockStart` / `BlockEnd` (Datum und Uhrzeit) geschrieben.
- **Beste Prozentzahl:** Schreibt JA in den günstigsten Zeitraum und in jeden anderen Zeitraum, dessen Preis innerhalb des in `Percentage` festgelegten Bereichs liegt.
- **Intelligenter Batteriepuffer:**
- `EfficiencyLoss` ist der Round-Trip-Verlust des Akkus als Wert von 0 bis 1 (nicht als Prozentangabe). `0.25` bedeutet 25 % Verlust. Werte außerhalb von 0…1 werden auf den Bereich begrenzt, und es wird eine Warnung protokolliert.
- „AmountHours“ ist eine <b>Obergrenze</b> für die Ladezeit, auf Viertelstunden gerundet - keine garantierte Anzahl an Stunden. Ausgewählt werden nur Zeitfenster, die im Verhältnis zu den teuren Zeitfenstern nach Berücksichtigung von „EfficiencyLoss“ günstig genug sind.
- Günstige Zeitfenster: Laden AN (Wert JA), Einspeisung ins Haus AUS (Wert 2 NEIN).
- Teure Slots oberhalb des dynamischen Schwellenwerts: Laden AUS (Wert NEIN), Einspeisung EIN (Wert 2 JA).
- Alle übrigen Slots: beide Ausgänge AUS.
- **LTF-Typen** (`… LTF`, einschließlich **Smart-Battery-Buffer-LTF**): Gleiche Logik wie beim jeweiligen Standardtyp, jedoch nur innerhalb des durch `StartTime` und `StopTime` vorgegebenen Zeitfensters. Nach `StopTime` deaktiviert sich der Kanal selbstständig. Das Zeitfenster kann sich über zwei Kalendertage erstrecken; die Tibber-Preise decken höchstens etwa 48 Stunden ab. Beide Zeitangaben benötigen ein ISO-8601-Datum mit Uhrzeit und Zeitzonenversatz, z. B. `2024-12-24T18:00:00.000+01:00`. `RepeatDays` (Standardwert 0) wiederholt das Zeitfenster: Ist der Wert eine positive ganze Zahl, werden `StartTime` und `StopTime` nach Erreichen von `StopTime` um diese Anzahl an Tagen verschoben. Verwenden Sie `1` für eine tägliche Wiederholung.

## Hinweise
### Umgekehrte Verwendung
Um Spitzenstunden anstelle günstiger Stunden zu erhalten, invertieren Sie die Werte YES/NO (und bei den besten Einzelstunden die Anzahl der Stunden):

<img src="calculatorStatesInverse.png" width="938" alt="Calculator States Inverse">

Das Vertauschen von true ↔ false ergibt bei dem ersten Kanal ein true bei niedrigen Kosten und bei dem zweiten Kanal ein true bei hohen Kosten (die Namen sind Beispiele). Für Spitzenstunden am Tag ändern Sie zusätzlich die Anzahl der Stunden: Aus 5 günstigen Stunden wird `24 - 5 = 19`, sodass Sie true während der 5 Spitzenstunden erhalten.

### LTF-Zeitbereich
Die Berechnung verwendet "heute" und "morgen", sobald die Preise für morgen veröffentlicht sind (in der Regel gegen 13:00 Uhr, das erste Abrufen erfolgt kurz nach 13:01 Uhr). Der Zeitraum beträgt dann bis zu 48 Stunden, häufig etwa 35 Stunden direkt nach der Aktualisierung. Die Ergebnisse können sich in diesem Moment ändern, wenn die Preise für morgen eintreffen. Um dies auf einem "Standard"-Kanal zu beobachten, können Sie einen LTF verwenden, der mehrere Jahre umfasst (besonders nützlich für "best single hours LTF").
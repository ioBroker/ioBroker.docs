---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/devices.md":{"title":{"en":"Devices and settings"},"content":"en/adapterref/iobroker.philips-air/docs/devices.md"},"en/adapterref/iobroker.philips-air/docs/devices_de.md":{"title":{"en":"Geräte und Einstellungen"},"content":"en/adapterref/iobroker.philips-air/docs/devices_de.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"},"en/adapterref/iobroker.philips-air/AGENTS.md":{"title":{"en":"AGENTS.md - rules for contributors and their AI assistants"},"content":"en/adapterref/iobroker.philips-air/AGENTS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air/docs/devices_de.md
title: Geräte und Einstellungen
hash: zR6aYxZlO+jVzwT3LdsCOJmzqRfn4/Rqjt3Na2okEvg=
---
# Geräte und Einstellungen

Diese Seite erklärt, wie eine Instanz von [ioBroker.philips-air](/#/adapters/philips-air) eingerichtet wird, welches Gerätemodell zum eigenen Gerät gehört und was zu den einzelnen Modellen zu wissen ist.

_English version: [Devices and settings](/#/docs/adapterref/iobroker.philips-air/docs/devices.md)._

## Instanz einrichten

Tragen Sie die IP-Adresse oder den Hostnamen des Geräts ein. Sie finden sie im Router, wo das Gerät oft als `MiCO` auftaucht.

Die meisten Geräte werden über CoAP erreicht, das ist die Voreinstellung. Einige ältere - zum Beispiel der AC2729 und der AC3829 - antworten nur über HTTP. Kommt die Verbindung nicht zustande, stellen Sie das Protokoll in den Instanzeinstellungen um.

Wählen Sie anschließend Ihr Gerätemodell, damit der Adapter die Bedienelemente anlegt, die zu Ihrem Gerät passen. Eine neue Instanz startet mit `Generic`: Sie erhalten alle Lesewerte, aber keine Bedienelemente, solange kein Modell ausgewählt ist. `Generic` ist auch dann die richtige Wahl, wenn Ihr Modell nicht in der Liste steht.

Es kann vorkommen, dass ein Gerät nicht alle Variablen meldet; diese bleiben im Objektbaum leer. Rohwerte, die der Adapter nicht kennt, werden unter `unknownStates` gesammelt.

![Objekte](../../../../en/adapterref/iobroker.philips-air/img/objects.png)

## Die beiden Zeiteinstellungen

Beide sind in Millisekunden angegeben und müssen selten geändert werden.

| Einstellung         | Voreinstellung | Wirkung                                                                                                                                                                                                                                                                                   |
| ------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alive-Timeout       | 30000          | Wie lange eine einzelne Anfrage an das Gerät dauern darf, bevor sie aufgegeben wird. Über HTTP ist das zugleich das Abfrageintervall.                                                                                                                                                     |
| Reconnect-Intervall | 30000          | Wie lange nach einer fehlgeschlagenen Verbindung bis zum ersten neuen Versuch gewartet wird. Weitere Fehlversuche verdoppeln die Wartezeit bis auf fünf Minuten, damit ein nicht erreichbares Gerät nicht dauernd angefragt wird. Der Wert darf nicht kleiner sein als das Alive-Timeout. |

Über CoAP schickt das Gerät seinen Status von selbst, er wird also nicht abgefragt. Manche Geräte - zum Beispiel der CX7550/01 - können stundenlang still sein; der Adapter prüft die Verbindung dann, indem er das Gerät direkt anfragt, statt sie neu aufzubauen.

## Welches Gerätemodell soll ich auswählen?

| Ihr Gerät                                                                                                        | Auszuwählendes Modell |
| ---------------------------------------------------------------------------------------------------------------- | --------------------- |
| AC2889 und die übrigen klassischen Luftreiniger, zum Beispiel AC1214, AC2729, AC2939, AC3059, AC3829 oder AC4236 | `AC2889`              |
| AC0950/10 Luftreiniger                                                                                           | `AC0950`              |
| AC3221                                                                                                           | `AC3221`              |
| AC3421/13 2-in-1 Reiniger/Luftbefeuchter                                                                         | `AC3421`              |
| AC3737/10 2-in-1 Reiniger/Luftbefeuchter                                                                         | `AC3737`              |
| CX3550/01 Standventilator                                                                                        | `CX3550`              |
| CX7550/01 Turmventilator                                                                                         | `CX7550`              |
| Alles andere oder im Zweifel                                                                                     | `Generic`             |

Die klassischen Luftreiniger melden alle dieselben einfachen Schlüssel (`pwr`, `om`, `mode` und so weiter) - deshalb deckt ein Eintrag die ganze Familie ab. An echter Hardware bestätigt sind bisher: AC0950/10, AC2729, AC2889, AC3221, AC3421/13, AC3829, AC4236/14, CX3550/01 und CX7550/01.

Die Modellnummer allein sagt nichts über den Registersatz: Der AC4236/14 trägt eine höhere Nummer als der AC3221, ist aber ein klassisches Gerät und braucht `AC2889`. Wählen Sie den Eintrag, der zu den Schlüsseln passt, die Ihr Gerät meldet - nicht den, der dem Namen am nächsten kommt.

Wenn Sie unsicher sind, verbinden Sie zuerst mit `Generic` und sehen sich die Rohschlüssel unter `unknownStates` an: einfache Namen wie `pwr` oder `pm25` bedeuten ein klassisches Gerät, Schlüssel wie `D03102` ein Gerät der neuen Generation. Stellt sich Ihr Gerät als ein nicht aufgeführtes Modell der neuen Generation heraus, öffnen Sie bitte ein Issue mit einem Debug-Log - so sind der CX7550/01 und der AC3221 dazugekommen.

## Hinweise zu den einzelnen Modellen

### Der `AC0950` und seine Knöpfe für den Filter-Reset

Der AC0950/10 ist ein Luftreiniger der neuen Generation und wird über CoAP erreicht. Am Gerät getestet sind Modus, Timer, die Filterwerte (sie stimmen mit der App überein) und das Zurücksetzen des Reinigungszählers.

Er hat einen einzigen Filter mit zwei Zählern. Für jeden legt der Adapter unter `control` einen Knopf an:

| Knopf                 | Wann drücken                               | Zurückgesetzter Zähler            | Name in der App   | Stand                        |
| --------------------- | ------------------------------------------ | --------------------------------- | ----------------- | ---------------------------- |
| `resetFilterCleaning` | nach dem Reinigen des Filters              | `filter.preFilterCleanInHours`    | Filterreinigung   | am Gerät bestätigt           |
| `resetFilterLife`     | nach dem Einsetzen eines **neuen** Filters | `filter.hepaFilterReplaceInHours` | Filterlebensdauer | noch nicht am Gerät getestet |

Zum Drücken `true` schreiben. Der Adapter setzt den Zähler dann auf die Gesamtlaufzeit zurück, die das Gerät selbst meldet (`preFilterTotalHours` bzw. `hepaFilterTotalHours`). Die Knöpfe erscheinen, sobald das Gerät diesen Wert gemeldet hat. Ein Reset lässt sich nicht rückgängig machen, `resetFilterLife` sollten Sie ihn also nur benutzen, wenn der Filter wirklich gewechselt wurde.

### Die 2-in-1-Modelle `AC3421` und `AC3737`

Der Eintrag `AC3737` entstand aus einem vollständigen Statusframe eines AC3737/10 (GitHub #407) und wurde anschließend am Gerät bestätigt: Die Messwerte stimmen mit der App überein, und sowohl das Schreiben des Modus als auch das der Zielfeuchte hat das Gerät übernommen. Zwei Besonderheiten dieses 2-in-1-Geräts: Alle drei Filterpaare sind zugeordnet, aber nicht so benannt wie bei den anderen Modellen der neuen Generation - das 4800-h-Paar ist hier der Befeuchtungsfilter (Wick), das 2400-h-Paar der Luftfilter (`hepaFilter*`); beides ist gegen die Prozentwerte der App geprüft. Und `status.waterTankPresent` bedeutet wirklich „Tank sitzt": Mit eingesetztem, aber leerem Tank bleibt der Wert `true`, während `device.error` auf `no water` umschlägt.

Der Eintrag `AC3421` kam auf demselben Weg von einem AC3421/13 (GitHub #423) und wurde an diesem Gerät bestätigt: Er meldet dieselben Register wie der AC3221 und zusätzlich eine schreibbare Zielfeuchte (40 - 70 %) sowie das dritte Filterpaar.

Achten Sie auf die Filterlaufzeiten, wenn Sie die beiden 2-in-1-Modelle vergleichen - sie melden _dieselben_ Registerpaare mit vertauschter Bedeutung. `D05212/D05213` ist beim AC3421/13 das Befeuchtungselement (2400 h), beim AC3737/10 dagegen der HEPA-Filter (2400 h), und `D05408/D0540E` ist beim AC3421/13 der HEPA-Filter (9600 h), beim AC3737/10 das Befeuchtungselement (4800 h). Beide Zuordnungen sind gegen die Prozentwerte geprüft, die die App für das jeweilige Gerät anzeigt - deshalb gehören die Filternamen in das Mapping des einzelnen Modells und nicht in das gemeinsame.

Bei diesen Geräten kommt regelmäßig eine Benennungsfrage auf: `preFilterCleanInHours` zählt die 720 h (30 Tage) bis zur nächsten Vorfilterreinigung herunter, die App zeigt aber überhaupt keinen eigenen Vorfilter – beim AC3421/13 führt sie die Reinigung unter dem Luftfilter auf, neben der Restlaufzeit dieses Filters. Der Grund: Der Vorfilter ist eine _Schicht_ des FY3400-Filters und kein eigenes Teil. Philips hält beides genauso auseinander wie den Adapter: Die Vorfilterschicht ist der Teil, den man reinigt (unter dem Wasserhahn oder mit dem Staubsauger), während der Filter selbst nicht waschbar ist und ersetzt wird. `preFilter*` ist also die Reinigungserinnerung und `hepaFilter*` die Lebensdauer – auch dort, wo die App beides unter einer Überschrift anzeigt.

### Philips/Versuni CX3550/01 Ventilator

Der CX3550/01 wird über die lokale verschlüsselte CoAP-Verbindung unterstützt. Es wird keine Cloud-API von Philips, Versuni oder HomeID benutzt.

Getestete Funktionen des CX3550/01:

- Ein-/Ausschalten
- Lüfterstufe 1, 2 und 3
- Schlafmodus
- Natürliche Brise
- Schwenken ein/aus
- Signalton ein/aus
- Statuslesen über lokales CoAP
- Timer-Status lesen

Die Timer-Bedienung ist für den CX3550/01 absichtlich nicht unterstützt. Lokal geschriebene Timer-Werte können die Firmware dazu bringen, `D03102` auf `0` zu setzen – damit schaltet der Ventilator ab. Der Adapter stellt die Timer-Informationen des CX3550/01 deshalb nur lesend bereit.

Die Rohwerte dieses Modells sind in [CX3550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX3550.md) dokumentiert.

### Philips/Versuni CX7550/01 Turmventilator

Der CX7550/01 („Smart Tower Fan 7000 series") nutzt dieselbe lokale verschlüsselte CoAP-Verbindung, meldet aber andere Rohwerte als der CX3550/01 – wählen Sie hier `CX7550` als Gerätemodell.

Getestete Funktionen des CX7550/01:

- Ein-/Ausschalten
- Lüfterstufen 1 bis 12 und AutoAdapt
- Schlafmodus
- Natürliche Brise
- Schwenken ein/aus
- Timer (aus, 1 bis 12 Stunden) – bei diesem Modell schreibbar
- Signalton ein/aus
- Displayhelligkeit, Temperatur-Farbanzeige und Daueranzeige des Displays
- Raumtemperatur

Die Rohwerte dieses Modells sind in [CX7550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX7550.md) dokumentiert.
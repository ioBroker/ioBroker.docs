---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/devices.md":{"title":{"en":"Devices and settings"},"content":"en/adapterref/iobroker.philips-air/docs/devices.md"},"en/adapterref/iobroker.philips-air/docs/devices_de.md":{"title":{"en":"Geräte und Einstellungen"},"content":"en/adapterref/iobroker.philips-air/docs/devices_de.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"},"en/adapterref/iobroker.philips-air/AGENTS.md":{"title":{"en":"AGENTS.md - rules for contributors and their AI assistants"},"content":"en/adapterref/iobroker.philips-air/AGENTS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air/docs/devices.md
title: Geräte und Einstellungen
hash: OOkTn9dHqprGsASVDQ3vFSmo2IKQ9gkSwqZua3Ki1lg=
---
# Geräte und Einstellungen

Diese Seite erklärt, wie Sie eine Instanz von [ioBroker.philips-air](/#/adapters/philips-air) einrichten, welches Gerätemodell Sie für Ihr Gerät auswählen und was bei den einzelnen Modellen zu beachten ist.

_Deutsche Fassung: [Geräte und Einstellungen](/#/docs/adapterref/iobroker.philips-air/docs/devices_de.md)._

## Einrichten einer Instanz

Geben Sie die IP-Adresse oder den Hostnamen Ihres Geräts ein. Sie finden ihn in Ihrem Router, wo das Gerät häufig als `MiCO` erscheint.

Die meisten Geräte werden über CoAP angesprochen, das ist die Standardeinstellung. Einige ältere Geräte, etwa der AC2729 und der AC3829, antworten nur über HTTP. Wenn die Verbindung nicht zustande kommt, wechseln Sie das Protokoll in den Instanzeinstellungen.

Wählen Sie anschließend Ihr Gerätemodell aus, damit der Adapter die zu Ihrem Gerät passenden Steuerelemente anlegt. Eine neue Instanz startet mit `Generic`: Sie erhalten alle schreibgeschützten Werte, aber keine Steuerelemente, bis Sie ein Modell auswählen. `Generic` ist ebenfalls die richtige Wahl, wenn Ihr Modell nicht in der Liste steht.

Es kann vorkommen, dass ein Gerät nicht alle Variablen meldet. Diese bleiben im Objektbaum unbesetzt. Unbekannte Rohwerte, die der Adapter nicht erkennt, werden unter `unknownStates` gesammelt.

![Objekte](../../../../en/adapterref/iobroker.philips-air/img/objects.png)

## Die beiden Zeiteinstellungen

Beide Werte werden in Millisekunden angegeben und müssen nur selten geändert werden.

| Einstellung                | Standard | Was es tut                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Auszeit                    | 30000    | Wie lange eine einzelne Anfrage an das Gerät dauern kann, bevor sie abgebrochen wird. Über HTTP entspricht dies dem Abfrageintervall.                                                                                                                                                                                             |
| Wiederverbindungsintervall | 30000    | Wie lange soll nach einem Verbindungsabbruch vor dem ersten Wiederholungsversuch gewartet werden? Bei weiteren Fehlversuchen verdoppelt sich die Wartezeit auf maximal fünf Minuten, um ein nicht erreichbares Gerät nicht zu überlasten. Die Wartezeit darf nicht kürzer sein als das Timeout für den aktiven Verbindungsaufbau. |

Über CoAP sendet das Gerät seinen Status selbstständig, ein Abfragen ist daher nicht erforderlich. Manche Geräte – beispielsweise der CX7550/01 – können stundenlang keine Statusmeldungen senden; der Adapter prüft die Verbindung dann direkt beim Gerät, anstatt sie neu aufzubauen.

## Welches Gerätemodell soll ich auswählen?

| Ihr Gerät                                                                                                        | Zu wählendes Modell |
| ---------------------------------------------------------------------------------------------------------------- | ------------------- |
| AC2889 und die anderen klassischen Luftreiniger, zum Beispiel AC1214, AC2729, AC2939, AC3059, AC3829 oder AC4236 | `AC2889`            |
| AC0950/10-Luftreiniger                                                                                           | `AC0950`            |
| AC3221                                                                                                           | `AC3221`            |
| AC3421/13 2-in-1 Luftreiniger/Luftbefeuchter                                                                     | `AC3421`            |
| AC3737/10 2-in-1 Luftreiniger/Luftbefeuchter                                                                     | `AC3737`            |
| Standventilator CX3550/01                                                                                        | `CX3550`            |
| CX7550/01 Turmventilator                                                                                         | `CX7550`            |
| Alles andere, oder wenn Sie sich unsicher sind                                                                   | `Generic`           |

Die klassischen Luftreiniger melden alle dieselben einfachen Schlüssel (`pwr`, `om`, `mode` usw.), weshalb ein einziger Eintrag die gesamte Familie abdeckt. Bisher auf echter Hardware bestätigt: AC0950/10, AC2729, AC2889, AC3221, AC3421/13, AC3829, AC4236/14, CX3550/01 und CX7550/01.

Die Modellnummer allein sagt nichts über den Registersatz aus: Der AC4236/14 hat eine höhere Nummer als der AC3221, ist aber dennoch ein klassisches Gerät und benötigt `AC2889` Wählen Sie den Eintrag, der mit den von Ihrem Gerät gemeldeten Schlüsseln übereinstimmt, und nicht den, der dem Namen am ähnlichsten sieht.

Wenn Sie sich unsicher sind, wenden Sie sich an `Generic` Schauen Sie sich zunächst die Rohschlüssel unter `unknownStates`: einfache Namen wie `pwr` oder `pm25` gemeint ist ein klassisches Gerät, Tasten wie z. B. `D03102` Dies bedeutet, dass es sich um ein Gerät der nächsten Generation handelt. Sollte Ihr Gerät ein solches Modell sein, das nicht in der Liste aufgeführt ist, erstellen Sie bitte ein Ticket mit einem Debug-Log – so wurden beispielsweise der CX7550/01 und der AC3221 hinzugefügt.

## Hinweise zu einzelnen Modellen

### Der `AC0950` und seine Filter-Reset-Tasten

Der AC0950/10 ist ein Luftreiniger der nächsten Generation und wird über CoAP angesprochen. Am Gerät getestet wurden: Modus, Timer, die Filterwerte (sie stimmen mit der App überein) und das Zurücksetzen des Reinigungszählers.

Er besitzt einen einzelnen Filter mit zwei Zählern, und der Adapter erstellt unter `control` für jeden davon eine Reset-Taste:

| Taste                 | Wann sie gedrückt werden sollte            | Zurückgesetzter Zähler            | In der App angezeigt als | Status                       |
| --------------------- | ------------------------------------------ | --------------------------------- | ------------------------ | ---------------------------- |
| `resetFilterCleaning` | nach der Reinigung des Filters             | `filter.preFilterCleanInHours`    | Filterreinigung          | am Gerät bestätigt           |
| `resetFilterLife`     | nach dem Einsetzen eines **neuen** Filters | `filter.hepaFilterReplaceInHours` | Filterlebensdauer        | am Gerät noch nicht getestet |

Schreiben Sie `true`, um eine Taste zu drücken. Der Adapter setzt den Zähler dann auf die vom Gerät selbst gemeldete Gesamtlaufzeit zurück (`preFilterTotalHours` oder `hepaFilterTotalHours`). Die Tasten erscheinen, sobald das Gerät diese Gesamtlaufzeit gemeldet hat. Ein Reset lässt sich nicht rückgängig machen, daher sollten Sie `resetFilterLife` nur verwenden, wenn der Filter tatsächlich ausgetauscht wurde.

### Die 2-in-1-Modelle `AC3421` und `AC3737`

Der Eintrag `AC3737` wurde anhand eines vollständigen Statusrahmens eines AC3737/10 erstellt (GitHub #407) und auf diesem Gerät bestätigt: Die Messwerte stimmen mit der App überein, und sowohl das Schreiben des Modus als auch des Luftfeuchtigkeitsziels aus ioBroker wurde vom Gerät übernommen. Zwei Hinweise sind für dieses 2-in-1-Modell spezifisch: Alle drei Filterpaare sind zugeordnet, aber nicht so, wie es bei den anderen Modellen der neuen Generation benannt ist. Das 4800-h-Paar ist hier der Befeuchter-Filter (Docht), das 2400-h-Paar ist der Luftfilter (`hepaFilter*`). Beides wurde anhand der Prozentwerte bestätigt, die die App anzeigt. Außerdem bedeutet `status.waterTankPresent` tatsächlich "Tank eingesetzt": Ist der Tank eingesetzt, aber leer, bleibt der Wert `true`, während `device.error` auf `no water` wechselt.

Der Eintrag `AC3421` entstand auf dieselbe Weise aus einem AC3421/13 (GitHub #423) und wurde auf diesem Gerät bestätigt: Er meldet dieselben Register wie der AC3221 und zusätzlich einen beschreibbaren Luftfeuchtigkeitssollwert (40 - 70 %) sowie das dritte Filterpaar.

Achten Sie auf die Filterlaufzeiten, wenn Sie die beiden 2-in-1-Modelle vergleichen. Sie melden _dieselben_ Registerpaare mit vertauschten Bedeutungen. `D05212/D05213` ist beim AC3421/13 (2400 h) das Befeuchtungselement, beim AC3737/10 (2400 h) dagegen der HEPA-Filter. `D05408/D0540E` ist beim AC3421/13 (9600 h) der HEPA-Filter, beim AC3737/10 (4800 h) hingegen das Befeuchtungselement. Beide Zuordnungen wurden anhand der Prozentwerte abgeglichen, die die App für jedes Gerät anzeigt. Deshalb gehören die Filterbezeichnungen zur gerätespezifischen Zuordnung und nicht zur gemeinsamen.

Bei diesen Geräten ergibt sich eine Frage zur Benennung: `preFilterCleanInHours` zählt die 720 h (30 Tage) bis zur nächsten Reinigung des Vorfilters herunter, die App zeigt jedoch gar keinen eigenen Vorfilter an. Beim AC3421/13 führt sie die Reinigung unter dem Luftfilter auf, neben der verbleibenden Lebensdauer dieses Filters. Das liegt daran, dass der Vorfilter eine _Schicht_ des FY3400-Filters ist und kein eigenständiges Bauteil. Philips trennt beide ebenso, wie es der Adapter tut: Die Vorfilterschicht ist der Teil, den Sie reinigen (unter fließendem Wasser oder mit dem Staubsauger), während der Filter selbst nicht waschbar ist und ausgetauscht werden muss. Daher ist `preFilter*` die Reinigungserinnerung und `hepaFilter*` die Lebensdauer des Filters, auch dort, wo die App beides unter einer Überschrift zeigt.

### Philips/Versuni CX3550/01 Lüfter

Der CX3550/01 wird über die lokale, verschlüsselte CoAP-Verbindung unterstützt. Es wird keine Cloud-API von Philips, Versuni oder HomeID verwendet.

Getestete Funktionen des CX3550/01:

- Ein-/Ausschalten
- Lüfterstufe 1, 2 und 3
- Schlafmodus
- Natürliche Brise
- Oszillation ein/aus
- Piepton ein/aus
- Statusablesung über lokales CoAP
- Timer-Statusanzeige

Die Timersteuerung wird für den CX3550/01 absichtlich nicht unterstützt. Lokale Timer-Schreibvorgänge können dazu führen, dass die Firmware die Timersteuerung aktiviert. `D03102` Zu `0` Dadurch wird der Lüfter abgeschaltet. Der Adapter stellt die Timer-Informationen des CX3550/01 daher nur als schreibgeschützten Status zur Verfügung.

Die Rohwerte dieses Modells sind in [CX3550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX3550.md) dokumentiert.

### Philips/Versuni CX7550/01 Turmventilator

Der CX7550/01 („Smart Tower Fan 7000 Serie“) nutzt dieselbe lokale verschlüsselte CoAP-Verbindung, jedoch andere Rohwerte als der CX3550/01 – auswählen `CX7550` als Gerätemodell.

Getestete Funktionen des CX7550/01:

- Ein-/Ausschalten
- Lüfterstufen 1 bis 12 und AutoAdapt
- Schlafmodus
- Natürliche Brise
- Oszillation ein/aus
- Timer (aus, 1 bis 12 Stunden) – auf diesem Modell beschreibbar
- Piepton ein/aus
- Bildschirmhelligkeit, Farbtemperaturanzeige und was das Display permanent anzeigt
- Raumtemperatur

Die Rohwerte dieses Modells sind in [CX7550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX7550.md) dokumentiert.
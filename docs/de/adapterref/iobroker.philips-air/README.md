---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air/README.md
title: ioBroker.philips-air
hash: LP7Ms3BVQw0MPp+YjHI6c96idkCBo+wOdhEvsF68W+4=
---
![Logo](../../../en/adapterref/iobroker.philips-air/admin/philips-air.png)

![Anzahl der Installationen](https://iobroker.live/badges/philips-air-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.philips-air.svg)
![Testen und Release](https://github.com/iobroker-community-adapters/ioBroker.philips-air/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/philips-air/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.philips-air.svg)

# ioBroker.philips-air

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Philips Luftreiniger-Adapter für ioBroker

Verbindet Philips Luftreiniger und ausgewählte Philips/Versuni Ventilatoren mit ioBroker. **Getestet mit dem AC2729 und den Philips/Versuni Ventilatoren CX3550/01 und CX7550/01** , sollte aber auch mit neueren Luftreinigern funktionieren, die über lokales CoAP mit Verschlüsselung kommunizieren.![AC2729](../../../en/adapterref/iobroker.philips-air/img/device.png)

[Link zur Philips-Website](https://www.philips.de/c-m-ho/luftreiniger-und-luftbefeuchter/kombi)

## Verwendung

Geben Sie die IP-Adresse oder den Hostnamen Ihres Geräts ein. Sie finden diese Informationen in Ihrem Router, wo das Gerät häufig unter folgendem Namen angezeigt wird: `MiCO` Die meisten Geräte sind über CoAP erreichbar, was die Standardeinstellung ist. Einige ältere Geräte, wie z. B. der AC2729 und der AC3829, antworten nur über HTTP. Falls keine Verbindung hergestellt werden kann, ändern Sie das Protokoll in den Instanzeinstellungen. Wählen Sie anschließend Ihr Gerätemodell aus, damit der Adapter die passenden Steuerelemente für Ihr Gerät erstellt. Eine neue Instanz beginnt mit `Generic` Sie erhalten alle schreibgeschützten Werte, aber keine Steuerelemente, bis Sie ein Modell auswählen. `Generic` ist auch dann die richtige Wahl, wenn Ihr Modell nicht in der Liste enthalten ist. Es kann vorkommen, dass ein Gerät nicht alle Variablen meldet; diese bleiben im Objektbaum leer. Rohwerte, die der Adapter nicht erkennt, werden unter folgendem Pfad gesammelt: `unknownStates` Die

### Die beiden Zeiteinstellungen

Beide Werte werden in Millisekunden angegeben und müssen nur selten geändert werden.

| Einstellung                | Standard | Was es tut                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Auszeit                    | 30000    | Wie lange eine einzelne Anfrage an das Gerät dauern kann, bevor sie abgebrochen wird. Über HTTP entspricht dies dem Abfrageintervall.                                                                                                                                                                                             |
| Wiederverbindungsintervall | 30000    | Wie lange soll nach einem Verbindungsabbruch vor dem ersten Wiederholungsversuch gewartet werden? Bei weiteren Fehlversuchen verdoppelt sich die Wartezeit auf maximal fünf Minuten, um ein nicht erreichbares Gerät nicht zu überlasten. Die Wartezeit darf nicht kürzer sein als das Timeout für den aktiven Verbindungsaufbau. |

Über CoAP sendet das Gerät seinen Status selbstständig, ein Abfragen ist daher nicht erforderlich. Manche Geräte – beispielsweise der CX7550/01 – können stundenlang keine Statusmeldungen senden; der Adapter prüft die Verbindung dann direkt beim Gerät, anstatt sie neu aufzubauen.

### Welches Gerätemodell soll ich auswählen?

| Ihr Gerät                                                                                                        | Zu wählendes Modell |
| ---------------------------------------------------------------------------------------------------------------- | ------------------- |
| AC2889 und die anderen klassischen Luftreiniger, zum Beispiel AC1214, AC2729, AC2939, AC3059, AC3829 oder AC4236 | `AC2889`            |
| AC3221                                                                                                           | `AC3221`            |
| AC3421/13 2-in-1 Luftreiniger/Luftbefeuchter                                                                     | `AC3421`            |
| AC3737/10 2-in-1 Luftreiniger/Luftbefeuchter                                                                     | `AC3737`            |
| Standventilator CX3550/01                                                                                        | `CX3550`            |
| CX7550/01 Turmventilator                                                                                         | `CX7550`            |
| Alles andere, oder wenn Sie sich unsicher sind                                                                   | `Generic`           |

Die klassischen Luftreiniger melden alle dieselben einfachen Schlüssel (`pwr`, `om`, `mode` usw.), weshalb ein Eintrag die ganze Familie abdeckt. Bisher auf echter Hardware bestätigt: AC2729, AC2889, AC3221, AC3421/13, AC3829, AC4236/14, CX3550/01 und CX7550/01. Der Eintrag `AC3737` wurde aus einem vollständigen Statusframe eines AC3737/10 (GitHub #407) erstellt und anschließend an diesem Gerät bestätigt: Die Messwerte stimmen mit der App überein, und sowohl das Schreiben des Modus als auch des Feuchtigkeitsziels aus ioBroker wurde vom Gerät umgesetzt. Zwei Hinweise speziell zu diesem 2-in-1-Gerät: Alle drei Filterpaare sind belegt, jedoch nicht so, wie es bei den anderen Geräten der neuen Generation benannt ist. Das Filterpaar mit 4800 h ist hier der Befeuchter-Filter (Docht), das Filterpaar mit 2400 h ist der Luftfilter (`hepaFilter*`). Beides wurde anhand der Prozentwerte überprüft, die die App anzeigt. Und `status.waterTankPresent` bedeutet tatsächlich "Tank eingesetzt": Ist der Tank eingesetzt, aber leer, bleibt der Wert bei `true`, und erst wenn Wasser eingefüllt ist, wechselt `device.error` zu `no water`.

Der Eintrag `AC3421` kam auf dieselbe Weise von einem AC3421/13 (GitHub #423) und wurde auf diesem Gerät bestätigt: Er meldet dieselben Register wie der AC3221 und zusätzlich einen beschreibbaren Feuchtigkeitssollwert (40 - 70 %) sowie das dritte Filterpaar. Achten Sie beim Vergleich der beiden 2-in-1-Modelle auf die Filterlaufzeiten, denn sie melden _dieselben_ Registerpaare mit vertauschter Bedeutung. `D05212/D05213` ist beim AC3421/13 das Befeuchtungselement (2400 h), beim AC3737/10 dagegen der HEPA-Filter (2400 h). `D05408/D0540E` ist beim AC3421/13 der HEPA-Filter (9600 h), beim AC3737/10 dagegen das Befeuchtungselement (4800 h). Beide Zuordnungen wurden anhand der Prozentwerte abgeglichen, die die App für jedes Gerät anzeigt. Deshalb gehören die Filterbezeichnungen zur gerätespezifischen Tabelle und nicht zur gemeinsamen.

Bei diesen Geräten ergibt sich eine Frage zur Benennung: `preFilterCleanInHours` zählt die 720 h (30 Tage) bis zur nächsten Reinigung des Vorfilters herunter, die App zeigt jedoch gar keinen eigenen Vorfilter an. Beim AC3421/13 führt sie die Reinigung unter dem Luftfilter auf, neben der verbleibenden Lebensdauer dieses Filters. Das liegt daran, dass der Vorfilter eine _Schicht_ des FY3400-Filters ist und kein eigenständiges Bauteil. Philips trennt beide ebenso, wie es der Adapter tut: Die Vorfilterschicht ist der Teil, den Sie reinigen (unter fließendem Wasser oder mit dem Staubsauger), während der Filter selbst nicht waschbar ist und ausgetauscht werden muss. Daher ist `preFilter*` die Reinigungserinnerung und `hepaFilter*` die Lebensdauer des Filters, auch dort, wo die App beides unter einer Überschrift zeigt.

Die Modellnummer allein sagt nichts über den Registersatz aus: Der AC4236/14 hat eine höhere Nummer als der AC3221, ist aber dennoch ein klassisches Gerät und benötigt `AC2889` Wählen Sie den Eintrag, der mit den von Ihrem Gerät gemeldeten Schlüsseln übereinstimmt, und nicht den, der dem Namen am ähnlichsten sieht.

Wenn Sie sich unsicher sind, wenden Sie sich an `Generic` Schauen Sie sich zunächst die Rohschlüssel unter `unknownStates`: einfache Namen wie `pwr` oder `pm25` gemeint ist ein klassisches Gerät, Tasten wie z. B. `D03102` Dies bedeutet, dass es sich um ein Gerät der nächsten Generation handelt. Sollte Ihr Gerät ein solches Modell sein, das nicht in der Liste aufgeführt ist, erstellen Sie bitte ein Ticket mit einem Debug-Log – so wurden beispielsweise der CX7550/01 und der AC3221 hinzugefügt.

![Objekte](../../../en/adapterref/iobroker.philips-air/img/objects.png)

## Philips/Versuni CX3550/01 Lüfter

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

Weitere Details sind in [docs/CX3550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX3550.md) dokumentiert.

## Philips/Versuni CX7550/01 Turmventilator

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

Weitere Details sind in [docs/CX7550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX7550.md) dokumentiert.

## Changelog
### 2.5.0 (2026-12-10)
- (tt-tom17) AC3221/AC3737: the device error register is now decoded bit by bit, so combined warnings such as "no water + pre-filter must be cleaned" are shown in plain text instead of as an unknown code. On the AC3221 the error state appears at all for the first time - it used to sit under unknownStates (GitHub #423)
- (tt-tom17) New device model "AC3421" for the AC3421/13 (purifier with humidifier): same controls as the AC3221 - including all five fan speeds and the medium step - plus the humidity target as a writable data point and all three filter pairs (pre-filter, HEPA, humidification element) (GitHub #423)

### 2.4.2 (2026-12-01)
- (GermanBluefox) Warn when the device accepts a control command but does not apply it (#414)

### 2.4.1 (2026-11-17)
- (tt-tom17) AC2889 family: the child lock is now written as a boolean, the format the classic devices expect - an AC4236/14 ignored the command before (GitHub #411)

### 2.4.0 (2026-11-06)
- (tt-tom17) New device model "AC3737" for the AC3737/10 2-in-1 purifier/humidifier: readings, all three filter pairs, the humidity target, the water tank state, the "no water" error and the preferred index are now named instead of appearing as raw values; writing the mode and the humidity target is confirmed on the device
- (copilot) Adapter requires node.js >= 22.19.0 now
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 2.3.0 (2026-10-26)

- (tt-tom17) A new instance now starts with the device model "Generic" (read-only values, no controls) instead of silently using the AC2889 controls; instances that already have a model keep it
- (tt-tom17) With the device model "Generic" the log now names the model your device looks like, so you know which one to select
- (tt-tom17) Dependencies updated

### 2.2.0 (2026-09-08)

- (tt-tom17) Added the combined allergen/sleep preset ("Allergie-/Ruhemodus") reported by the AC4236/14 (VMI1)
- (tt-tom17) Classic devices now show the total filter life next to the remaining hours, plus the device language and version (VMI1)
- (tt-tom17) The "wrong device model" warning is no longer silenced by a single register that both models use (VMI1)
- (tt-tom17) Fixed a device attribute spelled like one of the adapter's own state names being treated as a mapped value (VMI1)

### 2.1.0 (2026-08-29)

- (tt-tom17) Fixed error messages ("DB closed", "setTimeout called, but adapter is shutting down") that appeared in the log every time the adapter was stopped or restarted (MatthiasBosch)
- (tt-tom17) New setting "Log unknown device attributes as debug": moves the "Unknown raw device attribute" messages from the info log to the debug log (off by default)
- (tt-tom17) Fixed devices connected via CoAP reconnecting every few minutes, and the log filling with "connection lost / connected" pairs, although the connection was fine - this affected quiet devices such as the CX7550/01 (DrBakterius)
- (tt-tom17) A device that stays unreachable is now retried at growing intervals instead of every 30 seconds, and stops repeating the same error line in the log
- (tt-tom17) No longer suggests switching to CoAP when an HTTP device that was working loses its connection - the hint now only appears while HTTP has never worked (tukey42)

## License
MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 ioBroker <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
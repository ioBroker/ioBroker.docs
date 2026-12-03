---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/README.md
title: ioBroker.philips-air-cloud
hash: wycQ1I5GSlL/KNY/SFnvuzfo2B8GR1njhIfzXEpufbk=
---
![Logo](../../../en/adapterref/iobroker.philips-air-cloud/admin/philips-air.png)

![Testen und Release](https://github.com/reloxx13/ioBroker.philips-air-cloud/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.philips-air-cloud

Dieser Fork von [ioBroker.philips-air](https://github.com/iobroker-community-adapters/ioBroker.philips-air) ergänzt experimentelle **Unterstützung für die Philips-Air+-Cloud**. Melden Sie sich mit einem E-Mail-Bestätigungscode an, dann ermittelt eine ioBroker-Instanz die Geräte auf Ihrem Konto. Jedes unterstützte Gerät erhält einen eigenen Status, eine Verbindungsanzeige und die verfügbaren Steuerelemente. Der Adapter erneuert Zugriffstoken automatisch.

Lokale HTTP- und verschlüsselte CoAP-Verbindungen sind für kompatible Geräte ebenfalls verfügbar.

[Link zur Philips-Website](https://www.philips.de/c-m-ho/luftreiniger-und-luftbefeuchter/kombi)

## Unterstützte Geräte

### Lokal HTTP / CoAP

Auf echter Hardware bestätigt: AC2729, AC2889, AC3221, AC3829, AC4236/14,
CX3550/01 und CX7550/01. Die passende Konfiguration finden Sie unter
[Modellauswahl](#which-device-model-should-i-select). Andere klassische Luftreiniger können die gemeinsame
`AC2889`-Zuordnung verwenden; nicht aufgelistete lokale Geräte starten mit schreibgeschützter `Generic`.

<img src="img/device.png" alt="Philips AC2729 air purifier" width="180">

### Philips Cloud (Air+-Konto)

Die Cloud-Unterstützung ist experimentell und nutzt eine inoffizielle Philips/Versuni-API. Änderungen des Anbieters an der API oder den App-Zugangsdaten können die Verbindung unterbrechen oder ein Update des Adapters erforderlich machen.

Eine Cloud-Instanz verbindet automatisch alle Geräte, die das Konto zurückgibt. Jedes Gerät hat einen eigenen Objektbaum unter `devices.<deviceId>`, der seinen Status, seine Steuerelemente und seine Verbindungsanzeige enthält. Profile werden automatisch anhand der Modellnummer ausgewählt; eine Geräte- oder Modellauswahl ist nicht erforderlich.

Die Cloud-Verbindung enthält Profile für folgende Modelle:

| Gerät / Familie               | Modi                                 |
| ----------------------------- | ------------------------------------ |
| AC0650                        | Gentle, Sleep, Turbo                 |
| AC0651                        | Auto, Gentle, Sleep, Turbo           |
| AC17xx, einschließlich AC1715 | Auto, Speed 1, Speed 2, Sleep, Turbo |
| AC0710, AC0720, AC0721        | Gentle, Sleep, Turbo                 |

Der Cloud-Betrieb wurde für AC0651 bestätigt. Die anderen aufgelisteten Modelle wurden mit diesem Adapter noch nicht getestet. Einzelne Steuerelemente und Filterrücksetzungen müssen noch auf echten Geräten bestätigt werden.

Andere vom Konto zurückgegebene Modelle werden automatisch hinzugefügt, eine Kompatibilität ist jedoch nicht garantiert. Verfügbare Messwerte und Steuerelemente hängen vom Gerät ab. Siehe [Cloud-Einrichtung und Einschränkungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md).

## Verwendung

Für eine Verbindung über ein Air+-Konto wählen Sie **Philips Cloud** und folgen Sie der Anleitung [Cloud-Einrichtung und Einschränkungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Melden Sie sich an, indem Sie Ihre Konto-E-Mail-Adresse und den Bestätigungscode in den Adaptereinstellungen eingeben. Ein Kontopasswort ist nicht erforderlich.

Die Cloud unterstützt mehrere Geräte eines Kontos in einer Instanz. Bei **HTTP oder CoAP** verbindet jede Instanz **ein lokales Gerät**; für ein weiteres Gerät legen Sie eine weitere Instanz an.

Für eine lokale HTTP- oder CoAP-Verbindung geben Sie die IP-Adresse oder den Hostnamen Ihres Geräts ein. Sie finden ihn in Ihrem Router, wo das Gerät häufig als `MiCO` erscheint. Neue Instanzen sind standardmäßig auf Philips Cloud eingestellt. Wählen Sie für eine lokale Verbindung bei den meisten Geräten CoAP oder bei älteren Geräten wie AC2729 und AC3829 HTTP. Wählen Sie dann Ihr Gerätemodell aus, damit der Adapter die zu Ihrem Gerät passenden Steuerelemente anlegt. Eine neue Instanz startet mit `Generic`: Sie erhalten alle Messwerte nur lesend, aber keine Steuerelemente, bis Sie ein Modell auswählen. `Generic` ist ebenfalls die richtige Wahl, wenn Ihr Modell nicht in der Liste steht. Es kann vorkommen, dass ein Gerät nicht alle Variablen meldet; diese bleiben im Objektbaum leer. Rohwerte, die der Adapter nicht erkennt, werden unter `unknownStates` gesammelt.

### Die beiden Zeiteinstellungen

Beide Werte werden in Millisekunden angegeben und müssen nur selten geändert werden.

| Einstellung                | Standard | Was es tut                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Auszeit                    | 30000    | Wie lange eine einzelne Anfrage an das Gerät dauern kann, bevor sie abgebrochen wird. Über HTTP entspricht dies dem Abfrageintervall.                                                                                                                                                                                             |
| Wiederverbindungsintervall | 30000    | Wie lange soll nach einem Verbindungsabbruch vor dem ersten Wiederholungsversuch gewartet werden? Bei weiteren Fehlversuchen verdoppelt sich die Wartezeit auf maximal fünf Minuten, um ein nicht erreichbares Gerät nicht zu überlasten. Die Wartezeit darf nicht kürzer sein als das Timeout für den aktiven Verbindungsaufbau. |

Über CoAP sendet das Gerät seinen Status selbstständig, ein Abfragen ist daher nicht erforderlich. Manche Geräte – beispielsweise der CX7550/01 – können stundenlang keine Statusmeldungen senden; der Adapter prüft die Verbindung dann direkt beim Gerät, anstatt sie neu aufzubauen.

### Welches Gerätemodell soll ich auswählen?

Diese Auswahl gilt für lokale HTTP- / CoAP-Verbindungen. Cloud-Profile werden automatisch ausgewählt.

| Ihr Gerät                                                                                                        | Zu wählendes Modell |
| ---------------------------------------------------------------------------------------------------------------- | ------------------- |
| AC2889 und die anderen klassischen Luftreiniger, zum Beispiel AC1214, AC2729, AC2939, AC3059, AC3829 oder AC4236 | `AC2889`            |
| AC3221                                                                                                           | `AC3221`            |
| AC3737/10 2-in-1 Luftreiniger/Luftbefeuchter                                                                     | `AC3737`            |
| Standventilator CX3550/01                                                                                        | `CX3550`            |
| CX7550/01 Turmventilator                                                                                         | `CX7550`            |
| Alles andere, oder wenn Sie sich unsicher sind                                                                   | `Generic`           |

Die klassischen Wasserreiniger melden alle die gleichen einfachen Schlüssel (`pwr`, `om`, `mode` und so weiter), weshalb ein Eintrag die gesamte Familie abdeckt. Bisher auf realer Hardware bestätigt: AC2729, AC2889, AC3221, AC3829, AC4236/14, CX3550/01 und CX7550/01. `AC3737` Der Eintrag wurde aus einem vollständigen Status-Frame eines AC3737/10 (GitHub #407) erstellt und anschließend auf diesem Gerät bestätigt: Die Messwerte stimmen mit der App überein, und das Schreiben des Modus und des Feuchtigkeitsziels von ioBroker wurde vom Gerät korrekt umgesetzt. Zwei Anmerkungen speziell zu diesem 2-in-1-Gerät: Alle drei Filterpaare sind zugeordnet, jedoch nicht so, wie sie bei den anderen Modellen der neuen Generation bezeichnet werden – das 4800-h-Paar ist hier der Befeuchterfilter (Dochtfilter) und das 2400-h-Paar der Luftfilter (`hepaFilter*`), beides wurde anhand der von der App angezeigten Prozentsätze bestätigt. Und `status.waterTankPresent` bedeutet eigentlich „Tank eingesetzt“: mit eingesetztem, aber leerem Tank bleibt er stehen `true`, während `device.error` wechselt zu `no water` Die

Die Modellnummer allein sagt nichts über den Registersatz aus: Der AC4236/14 hat eine höhere Nummer als der AC3221, ist aber dennoch ein klassisches Gerät und benötigt `AC2889` Wählen Sie den Eintrag, der mit den von Ihrem Gerät gemeldeten Schlüsseln übereinstimmt, und nicht den, der dem Namen am ähnlichsten sieht.

Wenn Sie sich unsicher sind, wenden Sie sich an `Generic` Schauen Sie sich zunächst die Rohschlüssel unter `unknownStates`: einfache Namen wie `pwr` oder `pm25` gemeint ist ein klassisches Gerät, Tasten wie z. B. `D03102` Dies bedeutet, dass es sich um ein Gerät der nächsten Generation handelt. Sollte Ihr Gerät ein solches Modell sein, das nicht in der Liste aufgeführt ist, erstellen Sie bitte ein Ticket mit einem Debug-Log – so wurden beispielsweise der CX7550/01 und der AC3221 hinzugefügt.

Entwicklerhinweise zu den Verbindungsfamilien der App, den Handshakes und dem Fernsteuerungspfad des AC0651 finden Sie in der [Protokollreferenz](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md).

![Objekte](../../../en/adapterref/iobroker.philips-air-cloud/img/objects.png)

## Philips/Versuni-Ventilatoren (lokal CoAP)

Verwenden Sie pro Ventilator eine lokale Instanz und wählen Sie dessen genaues Modell aus. Beide Modelle unterstützen Ein/Aus, Schlafmodus, natürliche Brise, Oszillation und Piepton, die Rohwerte der Befehle unterscheiden sich jedoch.

| Gerät                     | Modelleinstellung | Hauptunterschiede                                                    | Ausführliche Anleitung                                                                                       |
| ------------------------- | ----------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Standventilator CX3550/01 | `CX3550`          | Stufen 1-3; Timer nur lesbar                                         | [Einrichtung, Steuerung und Protokoll](/#/docs/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md) |
| CX7550/01 Turmventilator  | `CX7550`          | Stufen 1-12, AutoAdapt, beschreibbarer Timer, Display und Temperatur | [Einrichtung, Steuerung und Protokoll](/#/docs/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md) |

**Warnung zum Timer des CX3550:** Lokale Timer-Schreibvorgänge können den Ventilator ausschalten. Der Adapter stellt die Timerwerte daher nur lesbar bereit. Die Timersteuerung des CX7550 wird unterstützt.

Weitere Einrichtungsanleitungen und technische Referenzen: [Dokumentation](/#/docs/adapterref/iobroker.philips-air-cloud/docs/README.md).

## Credits

Dank gilt [GermanBluefox](https://github.com/GermanBluefox) für den ursprünglichen Adapter sowie [tt-tom17](https://github.com/tt-tom17), [ioBroker Community Adapters](https://github.com/iobroker-community-adapters) und den [Upstream-Mitwirkenden](https://github.com/iobroker-community-adapters/ioBroker.philips-air/graphs/contributors) für die Pflege und Verbesserung des Codes, auf dem dieser Fork aufbaut.

## Changelog
### 2.5.6 (2026-11-25)
- (reloxx13) Clarified Philips Air+ setup and capabilities in the README and credited upstream contributors.
- (dependabot) Updated the transitive development dependency fast-uri to 3.1.9.

### 2.5.5 (2026-11-25)
- (reloxx13) Corrected ioBroker roles for device reachability, classic fan speed and AC3221 display brightness.

### 2.5.4 (2026-11-24)
- (reloxx13) Corrected the roles for string-valued control options.

### 2.5.3 (2026-11-24)
- (reloxx13) Corrected the Cloud device folder and roles for the device start time and reported fan speed.
- (reloxx13) Encoded unexpected local device attributes as single state ID segments.

### 2.5.2 (2026-11-24)
- (reloxx13) New instances default to Philips Cloud.
- (reloxx13) Fixed a verification button that could keep loading after successful sign-in.

### 2.5.0 (2026-11-24)
- (reloxx13) Added experimental Philips Cloud support with login version diagnostics and automatic network recovery

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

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
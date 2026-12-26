---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.zendure-solarflow/README.md
title: ioBroker.zendure-solarflow
hash: sZDUkC/AL8nHDLzKIHdZHnzZ+rqAiKwEcUg+BaEn8u0=
---
![Logo](../../../en/adapterref/iobroker.zendure-solarflow/admin/zendure-solarflow.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.zendure-solarflow.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.zendure-solarflow.svg)
![Anzahl der Installationen](https://iobroker.live/badges/zendure-solarflow-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/zendure-solarflow-stable.svg)
![NPM](https://nodei.co/npm/iobroker.zendure-solarflow.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/nograx/ioBroker.zendure-solarflow/workflows/Test%20and%20Release/badge.svg)
![Spenden](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)

# ioBroker.zendure-solarflow

## Sentry

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Zendure Solarflow-Adapter für ioBroker

Ein ioBroker-Adapter zum Auslesen und Steuern von Zendure Solarflow-Geräten über die Zendure Cloud API sowie lokal über zenSDK (HTTP) oder MQTT für ältere Geräte.

## Spenden

Wenn Ihnen der Adapter gefällt und Sie meine Arbeit unterstützen möchten, freue ich mich über eine Spende via PayPal. Vielen Dank! (Persönlicher Spendenlink für Nograx, unabhängig vom ioBroker-Projekt)

## Merkmale

- Vollständige Telemetriedaten Ihrer Solarflow-Geräte, einschließlich Werte, die in der offiziellen App nicht angezeigt werden (z. B. Batteriespannung).
- Geräte wie mit der offiziellen App steuern – die meisten Einstellungen sind verfügbar.
- Legen Sie Ausgangs-/Eingangsgrenzen für Szenarien ohne Einspeisung ohne Shelly Pro EM fest oder erstellen Sie komplexere Automatisierungen per Skript/Blockly.
- Batterieschutz: Unterbricht die Eingangsleistung, wenn die Batteriespannung zu niedrig ist (erfordert eine über den Adapter einstellbare Ausgangsbegrenzung).
- Mehrere Solarflow-Geräte gleichzeitig steuern, mit präziseren Berechnungen.
- Integrierte Nulleinspeisungsautomatik (PI-gesteuerte, SOC-gewichtete Leistungsverteilung auf mehrere Geräte), gesteuert durch Ihren Netzzähler
- Funktioniert mit allen Zendure Solarflow-Geräten
- **zenSDK** : Lokale HTTP-Steuerung für kompatible Geräte, wobei die Daten weiterhin an die Zendure-Cloud weitergeleitet werden, sodass Sie die volle Kontrolle behalten, falls das Internet oder die Zendure-Server ausfallen.

## Modi

- **Authentifizierung per Cloud-Schlüssel** (empfohlen): die offizielle Zendure-Methode. Sie erhalten einen Cloud-Schlüssel über die App. Standardmäßig wird für kompatible Geräte im selben Netzwerk wie ioBroker das zenSDK verwendet. Dies ermöglicht die volle lokale Kontrolle bei gleichzeitiger Datenübertragung in die Cloud. Auch eine reine Cloud-Nutzung ist möglich. Ältere Geräte, die bereits an einen lokalen MQTT-Server angeschlossen sind, können Daten ebenfalls ohne Nachteile in die Cloud übertragen.
- **Lokal** : Nur lokaler Modus. Verbinden Sie den Adapter mit einem lokalen MQTT-Server für ältere Geräte (siehe unten); zenSDK-Geräte werden über mDNS gefunden.
- **zenSDK-only (mDNS/IP)** : Keine Zendure-Cloud und kein MQTT-Server. Geräte werden per [mDNS-Erkennung](#mdns-discovery) gefunden oder [über ihre IP-Adresse konfiguriert](#zensdk-devices-by-ip-address) und ausschließlich lokal über das zenSDK abgefragt und gesteuert. Daher werden nur zenSDK-kompatible Geräte unterstützt.

### mDNS Discovery

Wenn zenSDK aktiviert ist, durchsucht der Adapter das Netzwerk über mDNS/Bonjour nach Geräten, die sich als `Zendure-<model>-<serialNumber>` Solange das Netzwerk aktiv ist, wird es nach 5, 15, 30 und 60 Sekunden sowie anschließend alle 5 Minuten erneut abgefragt. So werden auch später verbundene Geräte (oder solche, die bei einer früheren Abfrage nicht erfasst wurden) gefunden, ohne dass der Adapter neu gestartet werden muss. Dadurch werden IP-Adressen bekannter Cloud-Geräte ergänzt oder korrigiert und Zubehör (Mix-Serie, Smart Meter), das keinen Cloud-Produktschlüssel besitzt und daher nicht anderweitig erstellt werden kann, automatisch angelegt. Geräte werden anhand ihrer vollständigen Seriennummer identifiziert, nicht anhand ihrer IP-Adresse oder eines gekürzten Suffixes. Die Funktion kann über die Einstellung „Über mDNS-Erkennung gefundene Geräte hinzufügen“ deaktiviert werden.

### zenSDK-Geräte nach IP-Adresse

mDNS verwendet Multicast, das normalerweise nicht zwischen Netzwerksegmenten geroutet wird. Wenn sich Ihre Zendure-Geräte in einem anderen VLAN/Subnetz als ioBroker befinden, geben Sie deren IP-Adressen (oder Hostnamen) im Abschnitt „zenSDK-Geräte nach IP-Adresse“ der Adaptereinstellungen ein. Der Adapter fragt jede Adresse über zenSDK ab (`http://<ip>/properties/report` Das System ruft beim Start und anschließend alle 5 Minuten eine neue Seriennummer ab und identifiziert das Gerät anhand dieser. Ein bereits bekanntes Gerät (z. B. aus der Zendure-Cloud-Geräteliste) behält seinen Status und wird lokal vom zenSDK gesteuert. Ein unbekanntes Gerät wird, wie ein über mDNS gefundenes Gerät, mit seiner Seriennummer als Schlüssel angelegt. Die Funktion ist in allen Verbindungsmodi verfügbar, solange das zenSDK aktiviert ist. Weisen Sie den Geräten eine feste IP-Adresse zu (DHCP-Reservierung) und stellen Sie sicher, dass ioBroker sie über TCP-Port 80 erreichen kann.

## Unterstützte Geräte

### zenSDK-kompatible Geräte ✅ (vollständige lokale Steuerung über HTTP)

> **Zendure empfiehlt** : Verwenden Sie den oben beschriebenen Authentifizierungsmodus mit Cloud-Schlüssel. Dieser ermöglicht die volle lokale Kontrolle bei gleichzeitiger Beibehaltung der Cloud-Verbindung. Die Geräte müssen nicht von der Cloud getrennt werden.

- Solarflow 1600 AC Plus, 2400 AC, 2400 AC Plus, 2400 Pro, 800, 800 Plus, 800 Pro, 3000 Mix AC+
- Solarflow 4000 Mix AC+, 4000 Mix Pro _(noch kein Cloud-Produktschlüssel vorhanden – hinzugefügt nur über [mDNS-Erkennung](#mdns-discovery) )_

### Smart-Meter-Zubehör 📊 (nur lesbar, nur zenSDK/mDNS)

- **Smart Meter 1CT** – Spannung einer einzelnen Phase über einen Stromwandler
- **Intelligenter Zähler 3CT** – Scheinleistung pro Phase (A/B/C) und gesamt, über Stromwandler
- **Smart Meter D0** – Live-Zählerstände über optische IEC 62056-21-Schnittstelle

### Legacy-Geräte 🔄 (lokaler MQTT-Modus über Zendure Cloud Disconnector)

- HUB 1200, HUB 2000, Hyper 2000, AIO 2400, ACE 1500 – alle unterstützen den lokalen Modus und können weiterhin Daten an die Cloud weiterleiten.

**Vorteile des lokalen Modus:** Es werden keine Daten an Zendure-Server gesendet (die Übertragung per Relay wird empfohlen), direkte/schnellere MQTT-Kommunikation, vollständige Offline-Automatisierung und Cloud-Relay kann jederzeit wieder aktiviert werden. Firmware-Updates über die offizielle App/Bluetooth funktionieren weiterhin.

## Offline-Modus (Verbindung zur Zendure Cloud trennen) für ältere Geräte

⚠️ **Garantiehinweis:** Das direkte Ändern des MQTT-Servers auf dem Gerät (über Bluetooth-Tools oder DNS-Umleitung) wird nicht offiziell unterstützt und **führt zum Verlust der Gerätegarantie** . Die Durchführung erfolgt auf eigene Gefahr.

Um ein älteres Gerät von der Cloud zu trennen, verwenden Sie den [Solarflow Bluetooth Manager](https://github.com/reinhard-brandstaedter/solarflow-bt-manager) von Reinhard Brandstätter oder meinen [Zendure Cloud Disconnector](https://github.com/nograx/zendure-cloud-disconnector) – beide legen die MQTT-URL des Geräts per Bluetooth fest. Alternativ können Sie DNS-Anfragen für „mq.zen-iot.com“ über Ihren Router an Ihren eigenen MQTT-Server umleiten.

**Hinweis:** Diese Bluetooth-Tools funktionieren nur für **ältere Geräte** . Verwenden Sie für **zenSDK** -Geräte stattdessen die offizielle Offline-Methode von Zendure.

Beide Tools erzwingen den Standard-MQTT-Port (1883 oder 8883 mit SSL) und erfordern, dass die Authentifizierung auf Ihrem Server deaktiviert ist, da das Gerät ein fest codiertes Passwort verwendet. Sie können dies mit Ihrem Cloud-Authentifizierungsschlüssel kombinieren oder den vollständigen lokalen Modus verwenden.

## Wichtig

Um das Laden bzw. die Einspeisung per Skript oder Blockly zu steuern, verwenden Sie den Steuerparameter ** `setDeviceAutomationInOutLimit` ** - er steuert das Gerät, ohne in den Flash-Speicher zu schreiben. Negative Werte lösen das Laden aus dem Netz aus.

Optional für zenSDK-Geräte: Die Adaptereinstellung **smartMode im Standby ausschalten** (Standard: aus) schaltet `smartMode` aus, sobald das Limit 10 Minuten lang 0 war. Das kann den Standby-Verbrauch senken. Solange `smartMode` ausgeschaltet ist, speichert das Gerät geschriebene Einstellungen (z. B. Eingangs- oder Ausgangslimit, auch aus Ihren eigenen Skripten) im Flash-Speicher statt im RAM. `smartMode` wird vor dem nächsten Setzen eines Limits wieder eingeschaltet.

## Adapterautomatisierung (Null-Einspeisungssteuerung)

Der Adapter verfügt über einen integrierten Nulleinspeiseregler. Er liest Ihren Netzzähler aus und passt die Einspeisung kontinuierlich an. `setDeviceAutomationInOutLimit` Alle beteiligten Geräte werden so gesteuert, dass die Netzleistung nahe an einem konfigurierbaren Sollwert bleibt – ein externes Skript ist nicht erforderlich. Es funktioniert sowohl mit einzelnen Geräten als auch mit mehreren Geräten gleichzeitig.

### Aufstellen

1. Öffnen Sie die Adapter-Einstellungen, wechseln Sie zum Reiter **Automatisierung & Berechnungen** und aktivieren Sie **Adapter-Automatisierung aktivieren**.
2. Wählen Sie die **Auslöser-Datenpunkte** Ihres Netz- bzw. Smart Meters aus, in W oder kW (abhängig von der Einheit des Datenpunkts). Jede Wertänderung löst einen Steuerzyklus aus, daher sollten die Werte häufig aktualisiert werden (idealerweise alle 1-5 Sekunden):
   - **Ein Datenpunkt** (Standard): die aktuelle Netzleistung (**positiv = Bezug aus dem Netz, negativ = Einspeisung ins Netz**).
   - **Zwei Datenpunkte**: einer mit der aktuell aus dem Netz bezogenen Leistung und einer mit der aktuell ins Netz eingespeisten Leistung (beide 0 oder positiv). Die Automatisierung verwendet Bezug minus Einspeisung; Änderungen beider Werte innerhalb von 200 ms werden zu einem Steuerzyklus zusammengefasst.
3. Speichern – der Adapter startet neu und erstellt die `adapterAutomation` Staaten.
4. Aktivieren Sie die Automatisierung für jedes Gerät, das gesteuert werden soll: `<productKey>.<deviceKey>.adapterAutomation.automationEnabled = true` Die
5. Schalten Sie den globalen Schalter ein. `adapterAutomation.automationEnabled = true` Die

⚠️ Solange die Automatisierung für ein Gerät aktiv ist, schreiben Sie nicht `setDeviceAutomationInOutLimit` Ihre eigenen Skripte für dieses Gerät werden von der Automatisierung überschrieben. Geräte mit `automationEnabled = false` bleiben völlig unberührt.

### Staaten

Global (`zendure-solarflow.X.adapterAutomation.*`):

| Zustand                           | Standard | Beschreibung                                                                                                                                                                                                                                                      |
| --------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `automationEnabled`               | `false`  | Globaler Ein-/Ausschalter für die Automatisierung.                                                                                                                                                                                                                |
| `setPoint`                        | `10`     | Ziel-Netzleistung in W. Ein kleiner positiver Wert (geringe Importmenge) vermeidet die Einspeisung ins Netz.                                                                                                                                                      |
| `setPointNearlyFull`              | `-100`   | Zielnetzleistung in W, verwendet anstelle von `setPoint` Wenn alle Batterien mindestens 90 % geladen sind und Solarstrom eingespeist wird. Negative Werte ermöglichen die Einspeisung ins Stromnetz.                                                              |
| `acOnlyPenalty`                   | `50`     | Punktevorsprung in Prozent, dass nur AC-Geräte (und Geräte mit `acChargingAllowed`) muss gegenüber den anderen Geräten zum führenden Gerät werden, sobald der durchschnittliche Ladezustand (SOC) der anderen Geräte über 35 % liegt. `0` deaktiviert die Strafe. |
| `surplusChargeTrigger`            | `100`    | Netzexport in Watt über den Sollwert hinaus, ab dem im Leerlauf befindliche, nur netzbetriebene Geräte mit Überschussenergie zu laden beginnen. Minimum `30` Die                                                                                                  |
| `minIdleBeforeCharge`             | `60`     | Zeit in Sekunden, die ein Gerät im Leerlauf sein muss (weder lädt es noch Strom empfängt), bevor der Ladevorgang beginnen kann. Minimum `5` Die                                                                                                                   |
| `gridMeterTimeout`                | `5`      | Zeitspanne in Minuten ohne irgendeinen Wert des Netzzählers, nach der alle Geräte auf 0 W gesetzt werden (siehe "Netzzähler-Ausfall" unten). `0` deaktiviert diese Funktion.                                                                                      |
| `ignoreSuggestedInverseMaxPower`  | `false`  | Wenn `true`, das Gerät `inverseMaxPower` wird als Maximalwert anstelle des empfohlenen Werts verwendet (siehe unten).                                                                                                                                             |
| `suggestedInverseMaxPowerPerPack` | `false`  | Wenn `true` Die festgelegten Leistungsstufen der empfohlenen maximalen Ausgangsleistung (60-500 W) gelten pro Akku und werden mit der Leistung des Geräts multipliziert. `packNum` Die                                                                            |
| `evccControlEnabled`              | `true`   | Nur bei **Steuerung durch evcc**: `false` pausiert die Steuerung durch evcc, z. B. um Ihren eigenen Ladeplan zu verwenden.                                                                                                                                        |
| `evccStatus`                      |          | Nur lesbar. Angewendeter Modus von evcc (siehe [Steuerung durch evcc](#control-by-evcc)), oder `chargeBlocked` (Netzladung blockiert) oder `paused`.                                                                                                              |
| `deviceOrder`                     |          | Schreibgeschützt. Aktuelle Gerätereihenfolge, das erste Gerät ist das führende Gerät.                                                                                                                                                                             |

Pro Gerät (`<productKey>.<deviceKey>.adapterAutomation.*`):

| Zustand                        | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `automationEnabled`            | Dieses Gerät in die Automatisierung einbeziehen (Standardeinstellung) `false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `forceAcCharging`              | Laden Sie dieses Gerät vollständig über das Stromnetz auf. `chargeMaxLimit` bis es voll ist, unabhängig von der aktuellen Nachfrage (Standardeinstellung) `false`).                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `acChargingAllowed`            | Nur für Geräte, die über Netzstrom geladen werden können, aber nicht ausschließlich für Netzstrom ausgelegt sind (z. B. SF 800/2400 Pro, Hyper 2000): Laden Sie dieses Gerät mit überschüssigem Netzstrom wie ein reines Netzstromgerät (Standardeinstellung). `false`).                                                                                                                                                                                                                                                                                                                                          |
| `disableAcCharging`            | Nur für Geräte, die ausschließlich mit Netzstrom betrieben werden (z. B. SF 2400 AC, SF 1600 AC+, SF 3000/4000 Mix AC+): Die Hausautomation lädt dieses Gerät niemals aus dem Netz – weder aus Überschuss noch durch …`forceAcCharging` Ein Gerät, das gerade geladen wird, stoppt sofort bei 0 W (Standardeinstellung). `false`).                                                                                                                                                                                                                                                                                |
| `feedInSolarOnly`              | Nicht für Geräte mit reinem Netzbetrieb: Die Solarstromzufuhr sollte maximal der aktuellen Eingangsleistung entsprechen, damit der Akku nicht entladen wird. **Hinweis:** Dies gilt nur bei einer Solarstromzufuhr von über 50 W. Bei einer Eingangsleistung von 50 W oder darunter (z. B. nachts) kann das Gerät wie gewohnt Strom aus dem Akku beziehen (Standardeinstellung). `false` Der Adapter schaltet ihn nie von selbst um – Sie können dies über ein eigenes Skript einstellen, z. B. während eines Niedrigpreisfensters eines dynamischen Stromtarifs, um die Batterie für teurere Stunden zu schonen. |
| `disableDischarge`             | Die Batterie wird niemals zur Einspeisung entladen: Wie bei `feedInSolarOnly` wird bei einer Solareingangsleistung über 50 W eingespeist, bei 50 W oder weniger (z. B. nachts) speist das Gerät jedoch überhaupt nicht ein. Reine AC-Geräte (ohne Solareingang) speisen überhaupt nicht ein. Laden (Überschuss oder `forceAcCharging`) ist weiterhin möglich. Dies hat Vorrang vor `feedInSolarOnly` (Standard `false`). Der Adapter schaltet dies nicht selbstständig um.                                                                                                                                        |
| `suggestedInverseMaxPower`     | Nur lesbar. Die maximale Ausgangsleistung, die die Automatisierung für dieses Gerät verwendet, wird aus dem Ladezustand (SOC) und der niedrigsten Zellspannung berechnet, um die Batterie zu schützen.                                                                                                                                                                                                                                                                                                                                                                                                            |
| `suggestedInverseMaxPowerInfo` | Schreibgeschützt. Grund für den aktuell vorgeschlagenen Wert.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `status`                       | Schreibgeschützt. Statuscode der aktuellen Anweisung der Automatisierung an dieses Gerät (siehe Tabelle unten).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `lastCalibration`              | Schreibgeschützt. Zeitstempel des letzten Zeitpunkts, an dem das Gerät 100 % SOC erreicht hat (der SOC wird dann kalibriert).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `timeSinceLastCalibration`     | Schreibgeschützt. Tage und Stunden seit `lastCalibration` z.B. `3d 5h` (wird jede Minute aktualisiert).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

Statuscodes von `<device>.adapterAutomation.status` Die Etiketten (`common.states`) sind in der ioBroker-Systemsprache (Deutsch oder Englisch) angegeben. Die Variante des führenden Geräts einer Aufgabe ist ihr Code + 1 (`code % 10 === 1`).

| Code        | Status                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------ |
| `0`         | Automatisierung global deaktiviert                                                                     |
| `1`         | Automatisierung für dieses Gerät deaktiviert                                                           |
| `2`         | Warten auf eine Änderung des Automatisierungsauslöserstatus                                            |
| `3`         | Gestoppt, der Netzzähler sendet keine Werte (siehe `gridMeterTimeout`)                                 |
| `10`/`11`   | Fütterung                                                                                              |
| `20`/`21`   | Stehen zu                                                                                              |
| `30`/`31`   | Aufladen aus Überschuss                                                                                |
| `40`/`41`   | Aufrechterhaltung der Ladung                                                                           |
| `50`/`51`   | Zwangsladung                                                                                           |
| `60`/`61`   | Warten Sie, bevor der Ladevorgang beginnen kann (siehe `minIdleBeforeCharge`)                          |
| `70`/`71`   | Warten auf Überschussladung                                                                            |
| `80`/`81`   | Vollständig geladen, im Leerlauf                                                                       |
| `90`/`91`   | Leerlauf                                                                                               |
| `100`/`101` | Leerlauf, Batterie mit minimalem Ladezustand (`minSoc`)                                                |
| `110`/`111` | Leerlauf, keine Ausgangsleistung verfügbar (`suggestedInverseMaxPower` oder `inverseMaxPower` ist 0)   |
| `120`/`121` | Leerlauf, SOC-Kalibrierung läuft (`socStatus` ist 1)                                                   |
| `130`/`131` | Leerlauf, Batterieentladung deaktiviert (`disableDischarge`)                                           |
| `140`/`141` | Laden aus dem Netz, von evcc angefordert (Modus `charge`)                                              |
| `150`/`151` | Wartet, bevor das von evcc angeforderte Laden aus dem Netz beginnen darf (siehe `minIdleBeforeCharge`) |
| `160`/`161` | Nur Einspeisung von Solarstrom, Entladung durch evcc gesperrt (Modi `holddischarge` und `charge`)      |
| `170`/`171` | Leerlauf, Entladung durch evcc gesperrt (Modi `holddischarge` und `charge`)                            |
| `180`/`181` | Leerlauf, Laden aus Überschuss durch evcc gesperrt (Modus `holdcharge`)                                |

### Summe aller Geräte

`zendure-solarflow.X.adapterAutomation.info.*` enthält die aufsummierten Werte aller Geräte. Er wird höchstens alle 2 Sekunden aktualisiert, wenn sich ein Gerätewert ändert, und jede Minute. Er wird auch berechnet, wenn die Automatisierung ausgeschaltet ist. Smart Meter und Geräte, die offline sind (`wifiState` = 0), bleiben unberücksichtigt.

| Zustand           | Beschreibung                                                                                                                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `electricLevel`   | SOC in %, gewichtet nach der Kapazität jedes Geräts. Ein Gerät, dessen Batterietyp unbekannt ist, zählt mit `calculations.energyWhMax`, ansonsten wie ein durchschnittliches Gerät.    |
| `minSoc`          | Min. SOC (`minSoc`) in %, gewichtet nach Kapazität wie `electricLevel`.                                                                                                                |
| `maxSoc`          | Max. SOC (`socSet`) in %, gewichtet nach Kapazität wie `electricLevel`.                                                                                                                |
| `capacityWh`      | Kapazität aller Batterien in Wh (nur Geräte mit bekannter Kapazität).                                                                                                                  |
| `energyWh`        | Energie in allen Batterien in Wh (SOC × Kapazität).                                                                                                                                    |
| `packPower`       | Lade-/Entladeleistung aller Batterien in W, positiv = Laden (wie der Gerätezustand).                                                                                                   |
| `outputPackPower` | Ladeleistung aller Batterien in W.                                                                                                                                                     |
| `packInputPower`  | Entladeleistung aller Batterien in W.                                                                                                                                                  |
| `outputHomePower` | Ausgangsleistung an das Haus in W.                                                                                                                                                     |
| `gridInputPower`  | Eingangsleistung aus dem Netz (Laden aus dem Netz) in W.                                                                                                                               |
| `solarInputPower` | Solareingangsleistung in W.                                                                                                                                                            |
| `chargeMaxLimit`  | Höchste zulässige Ladeleistung (`chargeMaxLimit`) aller Geräte in W. Ein Gerät, das diesen Wert nicht meldet, zählt mit seiner maximalen Eingangsleistung, wie in der Automatisierung. |
| `inverseMaxPower` | Maximale Ausgangsleistung (`inverseMaxPower`) aller Geräte in W.                                                                                                                       |
| `remainOutTime`   | Zeit, bis alle Batterien bei der aktuellen Entladeleistung ihren `minSoc` erreichen; leer, wenn nicht entladen wird oder mehr als 48 h.                                                |
| `remainInputTime` | Zeit, bis alle Batterien bei der aktuellen Ladeleistung ihren `socSet` erreichen; leer, wenn nicht geladen wird oder mehr als 48 h.                                                    |
| `devicesOnline`   | Anzahl der Geräte in der Summe.                                                                                                                                                        |
| `devicesTotal`    | Anzahl der Geräte (ohne Smart Meter).                                                                                                                                                  |

### So funktioniert es

- **PI-Regler:** Die benötigte Leistung wird aus dem aktuellen Stromverbrauch (Netzstrom + aktuelle Leistung) zuzüglich einer PI-Korrektur zum Sollwert berechnet. Innerhalb eines kleinen Totbereichs (Sollwert zu Sollwert + 10 W) wird nichts verändert, um ständige Nachjustierungen zu vermeiden.
- **Leistungsverteilung:** Die benötigte Leistung wird gewichtet nach ihrem SoC-Wert auf die aktiven Geräte verteilt – Geräte mit höherem SoC-Wert erhalten einen größeren Anteil. Geräte mit einem niedrigeren SoC-Wert erhalten einen größeren Anteil. `minSoc` Sie erhalten keinen Anteil. Leistung, die ein Gerät nicht liefern kann (über seinem Maximum), wird an Geräte mit ausreichender Leistungsreserve weitergeleitet.
- **Leitgerät:** Die Geräte werden nach Ladezustand (SOC) und Solarstromaufnahme sortiert (Neusortierung stündlich). Das Leitgerät ist immer aktiv; weitere Geräte werden hinzugefügt, wenn der Bedarf steigt (über 70 % Auslastung der aktiven Geräte) oder wenn diese fast voll sind. Nach dem Hinzufügen bleiben die Geräte mindestens 5 Minuten aktiv, um ein Flattern zu vermeiden. Inaktive Geräte werden für einige Minuten im 10-W-Standby-Modus gehalten, um eine schnellere Reaktion zu ermöglichen.
- **Batterieschutz:** `suggestedInverseMaxPower` begrenzt die Leistung bei niedrigem Ladezustand / niedriger Zellspannung (z. B. nur 60–500 W bei schwachen Zellen, optional pro Akkupack) `suggestedInverseMaxPowerPerPack`) und nachts (0-5 h) wird der Grenzwert aus dem Ladezustand (SOC) abgeleitet. Er überschreitet niemals den Grenzwert des Geräts. `inverseMaxPower` Die
- **Netzbetriebene Geräte** (z. B. SF 2400 AC, SF 1600 AC+, SF 3000/4000 Mix AC+) werden weniger bevorzugt als Hauptgerät eingesetzt, sobald die anderen Batterien über 35 % geladen sind. Wenn der Netzzähler einen Überschuss anzeigt (mindestens 35 % eingespeiste Energie), …`surplusChargeTrigger` W über dem Sollwert (Standardwert 100 W, kontinuierlich für 30 Sekunden), im Leerlauf befindliche AC-Geräte (und Geräte mit `acChargingAllowed`) mit diesem Überschuss belasten, bis zu ihrem `chargeMaxLimit` (Leistung in W).
- **Ladeaufteilung:** Der Überschuss wird so aufgeteilt, dass die Gesamtladeleistung jedes Geräts (Netzstrom plus eigener Solareingang) anhand seines fehlenden Ladezustands (SOC) und seiner Akkukapazität gewichtet wird. Ein Gerät, das bereits durch seinen eigenen Solareingang geladen wird, erhält weniger Netzstrom, der Rest geht an die anderen Geräte. Die Kapazität wird von den angeschlossenen Akkus abgeleitet (nur verwendet, wenn sie für alle Ladegeräte bekannt ist). Beim Hyper 2000 ist die Netzladeleistung zusätzlich durch die Gesamtladeleistung (Netzstrom + Solar) seiner Akkukonfiguration begrenzt: 950 W mit einem AB1000, 1200 W mit einem AB2000, 1600 W mit zwei oder mehr Akkus.
- **Ladesicherheit:** Ein Gerät schaltet erst dann in den Lademodus, wenn es mindestens eine Minute lang im Leerlauf mit 0 W betrieben wurde. `minIdleBeforeCharge` Sekunden (standardmäßig 60), sodass es nicht direkt zwischen Entladen und Laden umschaltet. Sobald ein Überschuss bestätigt ist, wird ein im Feed-In-Standby wartendes Gerät freigegeben. `minIdleBeforeCharge` statt 3 Minuten, damit der Ladevorgang beginnen kann.
- **Laderegelung:** Die Ladeleistung wird direkt aus dem Netzwert ohne Berücksichtigung der Eigenladeleistung der Geräte berechnet, sodass der Überschuss in ein bis zwei Schritten erreicht wird. Nach jeder Änderung wird der Wert gehalten, bis die Geräte ihre neue Ladeleistung erreicht und gemeldet haben (10–30 s); eine deutliche Netzentnahme (über 300 W) reduziert sie sofort.
- **Netzzähler-Ausfall:** Wenn kein Auslöser-Datenpunkt für `gridMeterTimeout` Minuten einen Wert sendet (Standard 5; ein unveränderter Wert zählt ebenfalls), werden alle automatisierten Geräte auf 0 W gesetzt und eine Warnung protokolliert. Die Ladung aus dem Netz durch `forceAcCharging` oder evcc läuft weiter, da sie den Netzzähler nicht benötigt. Die Steuerung wird mit dem nächsten Wert wieder aufgenommen. Ein Zähler, der immer wieder denselben falschen Wert sendet, wird nicht erkannt. Wenn Ihr Zähler-Adapter nur geänderte Werte schreibt und sich diese selten ändern, erhöhen Sie die Zeitspanne.

### Steuerung durch evcc

Wenn [evcc](https://evcc.io) Ihre Hausbatterie verwaltet (z. B. mit seinem Optimierer, "Batterie-Netzladung" oder "Entladung bei Schnellladung verhindern"), kann die Automatisierung den Batteriemodus von evcc umsetzen - ohne Skript, ohne evcc-Adapter und ohne MQTT. evcc entscheidet, _wann_ geladen oder die Batterie geschont wird, der Adapter steuert die Geräte.

evcc kann die Batterie nur aus dem Netz laden oder die Entladung sperren, wenn es die Batterie steuern kann. Mit dem [REST-API-Adapter](https://github.com/ioBroker/ioBroker.rest-api) (`rest-api`, Standardport 8093; als Erweiterung einer Web-Instanz ihr Port und der Pfad `/rest-api`, z. B. `http://iobroker:8082/rest-api`) erscheinen alle Geräte in evcc als eine steuerbare Batterie:

- evcc liest den SOC (`electricLevel`), die Lade-/Entladeleistung (`packPower`), die Kapazität (`capacityWh`, einmal beim Start von evcc gelesen), die SOC-Grenzen (`minSoc`, `maxSoc`) und die Leistungsgrenzen (`chargeMaxLimit`, `inverseMaxPower`) aller Geräte aus `adapterAutomation.info`. Der Optimierer plant innerhalb dieser Werte.
- evcc schreibt seinen Batteriemodus (1 = normal, 2 = holddischarge, 3 = charge, 4 = holdcharge) nach `adapterAutomation.evccBatteryMode`.

Einrichtung:

1. Installieren und starten Sie den REST-API-Adapter (`rest-api`). Der ältere `simple-api`-Adapter funktioniert nicht, da seine URLs und Antworten von dem fertigen YAML abweichen.
2. Schalten Sie in den Adaptereinstellungen, Reiter **Automatisierung & Berechnungen**, **Steuerung durch evcc** ein.
3. Öffnen Sie **evcc einrichten**: Dort wird angezeigt, ob der REST-API-Adapter installiert und gestartet ist, sowie ein fertiges `evcc.yaml` mit der Adresse Ihres ioBroker, der Kapazität Ihrer Batterien und `scale: -1` für die Leistung (evcc: positiv = Entladen, Adapter: positiv = Laden). Wählen Sie, wo Sie evcc konfigurieren: Auf der **evcc-Einstellungsseite** (Batterie hinzufügen, "Benutzerdefiniertes Gerät") wird nur der Attributblock des Zählers eingefügt - das Einfügen von `meters:` und `site:` dort schlägt mit "invalid keys: meters, site" fehl. Für die **evcc.yaml** werden der Zähler und der Block `site` angezeigt. Prüfen Sie es mit `evcc meter verifybatterymodes`.
4. Optional: Wählen Sie einen Datenpunkt aus, der die Netzladung durch evcc blockiert, solange er aktiv ist, z. B. einen Kontakt für die Leistungsbegrenzung durch den Netzbetreiber (§ 14a EnWG in Deutschland).

evcc kann den Modus auch per MQTT statt über die REST API schreiben (`batterymode` mit `source: mqtt`), wenn Ihr MQTT-Adapter ihn nach `adapterAutomation.evccBatteryMode` schreibt.

| evcc-Modus (Zahl)                      | Wirkung auf alle Geräte mit `automationEnabled`                                                                                   |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `normal` (1)                           | Reguläre Nulleinspeisung                                                                                                          |
| `holddischarge` (2), früher `hold`     | Wie `disableDischarge`: Die Batterie wird nicht entladen, das Laden aus Überschuss ist weiterhin möglich                          |
| `charge` (3)                           | Wie `forceAcCharging` plus `disableDischarge`: Geräte, die per AC-Ladung laden können, laden mit ihrer `chargeMaxLimit`           |
| `holdcharge` (4)                       | Keine AC-Ladung aus Überschuss. Solarenergie, die direkt an einem Gerät anliegt, kann nicht blockiert werden und lädt es trotzdem |
| `discharge` (5), `unknown` (0), andere | Nicht unterstützt, wird wie `normal` behandelt (mit einer Warnung im Protokoll)                                                   |

Die Nachfrage von evcc wird auf die Schalter der einzelnen Geräte angewendet, die Schalter selbst werden nicht verändert. `adapterAutomation.status` jedes Geräts zeigt an, wenn es auf Nachfrage von evcc reagiert (Codes `140`-`181`); hat der eigene Schalter dieselbe Wirkung, wird der reguläre Code angezeigt. Diese haben Vorrang: `disableAcCharging` schließt ein reines Wechselstrom-Gerät vom Laden aus dem Netz durch evcc aus.

⚠️ evcc schreibt den Modus nur, wenn er sich ändert, daher kann der Adapter nicht erkennen, ob evcc nicht mehr läuft. Der zuletzt gesetzte Modus bleibt aktiv, bis evcc einen neuen schreibt. Um ihn von Hand zu stoppen, setzen Sie `evccControlEnabled` auf `false`.

## Anmerkungen

Dieser Adapter authentifiziert sich auf den offiziellen MQTT-Servern mithilfe des Cloud-Autorisierungscodes, den Sie in der Zendure-App generieren können.

### Sentry (Fehlerberichterstattung und Gerätestatistik)

Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an den Entwickler zu melden. Zusätzlich sendet der Adapter höchstens einmal pro Woche anonyme Nutzungsstatistiken (der Zeitpunkt der letzten Meldung wird in `info.lastStatisticsReport` gespeichert, damit Neustarts sie nicht erneut senden): ein Ereignis pro verwendeter Geräteklasse, das nur Geräteklasse, Produktschlüssel, Produktname und Verbindungsmodus enthält, sowie ein Ereignis zur Nutzung der Automatisierung, das deren Status, die Anzahl der Geräte, die Anzahl der Geräte mit aktivierter Automatisierung, den Verbindungsmodus und die Angabe enthält, ob die Steuerung durch evcc verwendet wird (`evccControl`: deaktiviert, pausiert oder aktiv). Es werden keine Geräteschlüssel, Seriennummern, IP-Adressen oder Zugangsdaten übertragen. Diese Statistiken helfen zu erkennen, welche Geräte im Einsatz sind und wo Unterstützung fehlt.

Weitere Details und Informationen zur Deaktivierung der Fehlerberichterstattung finden Sie in der [Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Fehlerberichterstattung wird ab js-controller 3.0 verwendet.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 7.0.0 (2026-12-24)

- Adapter automation: New optional control by evcc - all devices appear in evcc as one controllable battery via the REST API adapter (ready-made evcc.yaml in the adapter settings), and the automation charges from the grid or saves the battery on demand of evcc. The evcc optimizer is integrated this way: its decisions when to charge the battery from the grid or to save it are carried out by the adapter
- New folder `adapterAutomation.info` with the values of all devices summed up (SOC, min. and max. SOC weighted by capacity, capacity, energy, charge/discharge, home output, grid input and solar power, max. charge and output power, remaining times)
- Adapter automation: If the grid meter sends no values for 5 minutes (new state `gridMeterTimeout`), all devices are set to 0 W until it's back, instead of keeping their last limit. Grid charging continues
- Adapter automation: `disableDischarge`, `forceAcCharging`, `disableAcCharging`, `feedInSolarOnly` and evcc's battery mode are now also applied while the grid power is within the target range (before, the devices kept their limit until it left that range)
- zenSDK: Commands and queries of the current values are no longer sent at the same time - a command aborts a running query, and the next query is sent 1.5 s after the last command (delayed by at most 5 s). Retries of a failed command wait 500 ms
- zenSDK devices: New setting to turn `smartMode` off after 10 minutes in standby (limit 0 W), off by default. This may reduce the standby consumption; while it's off, written settings are saved in the device's flash memory instead of RAM
- Adapter settings are now divided into two tabs: connection, and automation & calculations
- zenSDK devices: `acMode` is no longer reset to 0 in standby (limit 0 W). 0 is not officially supported by zenSDK
- Adapter automation: The unit of the trigger state is now taken into account - values in kW are converted to W (W is assumed if the state has no unit)
- Adapter automation: New setting to use two trigger states, one for grid import and one for grid export, instead of one grid power state (default stays one state)

### 6.5.0 (2026-12-03)

- Adapter automation: New per-device state `disableDischarge` to block feeding in from the battery entirely - like `feedInSolarOnly`, but also at or below 50 W solar input (e.g. at night); charging is still possible

### 6.4.2 (2026-11-22)

- zenSDK: Disable HTTP keep-alive for local requests to avoid reusing connections closed by the device. Requests can still time out if a device is unavailable or responds too slowly.

### 6.4.1 (2026-11-11)

- Adapter automation: Improved AC surplus charge control - grid import while charging (> 100 W) now cuts the charge budget right away, a lasting grid export during charging is corrected, and the lead device no longer feeds battery power into the grid at its standby while other devices charge from surplus

### 6.4.0 (2026-11-11)

- suggestedInverseMaxPower: The reason now states when the value is held at the minSoc hysteresis and at which SOC it is released
- Adapter automation: Fixed AC surplus charging with several devices staying "held" and never ramping up (#325) - while the charge budget is held, the devices keep their limits instead of re-splitting it every cycle, the hold is released after 30 s at the latest, and charge limit changes below 10 W / 5% are no longer sent
- Adapter automation: New global setting `suggestedInverseMaxPowerPerPack` (default `false`) - if enabled, the fixed power tiers of suggestedInverseMaxPower (60-500 W) are multiplied by the device's `packNum`

For older changes see CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Peter Frommert <peter.frommert@outlook.com>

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
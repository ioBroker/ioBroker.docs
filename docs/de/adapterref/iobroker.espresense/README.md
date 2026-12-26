---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.espresense/README.md
title: ioBroker.espresense
hash: 1Qp9Uj74UMffoN31PmNp6B8KPDZfhqX1fVTk4byQrBE=
---
![Logo](../../../en/adapterref/iobroker.espresense/admin/espresense.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.espresense.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.espresense.svg)
![Anzahl der Installationen](https://iobroker.live/badges/espresense-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/espresense-stable.svg)
![NPM](https://nodei.co/npm/iobroker.espresense.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/ticaki/ioBroker.espresense/workflows/Test%20and%20Release/badge.svg)

# ioBroker.espresense

## ESPresense-Adapter für ioBroker

Dieser Adapter verbindet ioBroker mit [ESPresense](https://espresense.com). ESPresense ist eine Firmware für ESP32-Boards
("Nodes"): Jeder Node scannt nach Bluetooth-Low-Energy-(BLE-)Geräten wie Smartphones, Smartwatches und Beacons, schätzt
deren Entfernung anhand der Signalstärke (RSSI) und veröffentlicht die Ergebnisse per MQTT.

Der Adapter:

- empfängt die ESPresense-MQTT-Daten (`espresense/rooms/#`, `espresense/devices/#`, `espresense/settings/#`),
  entweder über seinen eingebauten MQTT-Broker oder als Client eines externen Brokers,
- legt Datenpunkte für Nodes (Räume), Geräte und die ESPresense-Einstellungen pro Gerät an,
- entscheidet, in welchem Raum sich ein Gerät befindet (nächstgelegener Node, mit Hysterese),
- verfolgt optional das "Nachhause kommen" bzw. "Verlassen" über einen Eingangs-Node und einen Türkontakt,
- berechnet aus den Entfernungen zu mehreren Nodes eine x/y(/z)-Position,
- stellt die ESPresense-Node-Einstellungen als beschreibbare Datenpunkte bereit (auch für alle Nodes gleichzeitig) und unterstützt bei der Kalibrierung.

Deutschsprachiger Support-Thread: <https://forum.iobroker.net/topic/71189/test-adapter-espresense>
Fehler und Funktionswünsche: [GitHub-Issues](https://github.com/ticaki/ioBroker.espresense/issues)

## Inhalt

- [Anforderungen](#requirements)
- [Aufstellen](#setup)
- [Konfiguration](#configuration)
- [Raumzuordnung](#room-assignment)
- [Nachhause kommen](#coming-home)
- [Position](#position)
- [Kalibrierung](#calibration)
- [iPhones und andere Apple-Geräte](#iphones-and-other-apple-devices)
- [Staaten](#states)
- [Fehlerbehebung / Häufig gestellte Fragen](#troubleshooting--faq)

## Anforderungen

- Node.js >= 22.19, js-controller >= 6.0.11, admin >= 7.6.20
- Mindestens ein ESP32-Node mit der [ESPresense-Firmware](https://espresense.com/firmware/) **v5 oder neuer** (getestet mit
  v5.0.1). Ältere Nodes liefern weiterhin Daten, aber Einstellungen, Kalibrierung sowie Ein- und Ausgänge folgen der v5-API;
  für Nodes mit älterer Firmware gibt der Adapter eine Warnung ins Protokoll aus.
  Für die Raumerkennung wird üblicherweise ein Node pro Raum eingesetzt. Für eine Position benötigen Sie mindestens 3 Nodes.
- Ein MQTT-Broker: der in diesen Adapter eingebaute oder ein bestehender (Mosquitto, der ioBroker-MQTT-Adapter, ...).

## Aufstellen

1. Installieren Sie den Adapter und öffnen Sie die Instanzkonfiguration.
2. Wählen Sie den MQTT-Modus:
   - **Eingebauter Broker:** Aktivieren Sie _Eigenen MQTT-Server starten_, wählen Sie einen freien Port (1024–49151, Standard 1883) und legen Sie einen Benutzernamen und ein Passwort fest. Tragen Sie in der Weboberfläche jedes ESPresense-Nodes (Abschnitt MQTT) die **IP-Adresse des ioBroker-Hosts**, diesen Port, Benutzernamen und Passwort ein. Der Adapter selbst verbindet sich über `127.0.0.1` mit seinem Broker.
     Der Broker ist ein vollständiger MQTT-3.1/3.1.1-Broker, der Adapter verarbeitet jedoch nur `espresense/...`-Topics.
   - **Externer Broker:** Lassen Sie _Eigenen MQTT-Server starten_ deaktiviert und tragen Sie IP, Port, Benutzernamen und Passwort Ihres Brokers ein. Richten Sie die ESPresense-Nodes auf denselben Broker aus.
3. Speichern. Nach wenigen Sekunden erscheinen die Nodes unterhalb von `espresense.0.rooms.*`, und alle BLE-Geräte, die die Nodes empfangen, erscheinen unterhalb von `espresense.0.devices.*`.
4. Wählen Sie die Geräte aus, die Sie tatsächlich verfolgen möchten (siehe [Geräteauswahl](#device-selection)), sonst werden alle Handys, Fernseher und Kopfhörer in Ihrer Nachbarschaft als Geräte angelegt.
5. Optional: Konfigurieren Sie das [Nachhause kommen](#coming-home), tragen Sie die Node-Koordinaten für [Positionen](#position) ein und [kalibrieren](#calibration) Sie Ihre Geräte.

Tipp: Es empfiehlt sich, die Geräte, die Ihnen wichtig sind, in ESPresense anzulernen und zu benennen, und den Umfang dessen zu begrenzen, was die Nodes melden (ESPresense-Einstellungen `include`/`exclude`/`query`). Das reduziert den Netzwerkverkehr und die Last.

## Konfiguration

### MQTT und allgemein

| Option                                                              | Standard | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eigenen MQTT-Server starten (`MQTTUseServer`)                       | aus      | Startet den eingebauten MQTT-Broker. Die Nodes müssen die IP des ioBroker-Hosts als MQTT-Server verwenden.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Server-IP des externen MQTT-Servers (`MQTTServerIp`)                | –        | Nur für einen externen Broker (deaktiviert, wenn der eingebaute Broker verwendet wird).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Port (`MQTTServerPort`)                                             | 1883     | Port des eingebauten Brokers (muss auf dem ioBroker-Host frei sein) oder des externen Brokers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Benutzername / Passwort                                             | –        | Zugangsdaten des eingebauten Brokers (in ESPresense dieselben eintragen) oder des externen Brokers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Zeit, nach der ein Gerät als abwesend angezeigt wird (`unseenTime`) | 20 s     | Gerätedatenpunkte, die so lange nicht aktualisiert wurden, werden zurückgesetzt (z. B. `presense` → `false`, Entfernungen → `-1`). Außerdem begrenzt dieser Wert, wie alt eine Entfernung sein darf, um für die Position verwendet zu werden, und die Raumzuordnung verwendet max(unseenTime, 30 s) als Grenze für veraltete Werte.                                                                                                                                                                                                                                                                                                                |
| MQTT-Verarbeitungsintervall (`MQTTHandleInterval`)                  | 10 s     | Eingehende Nachrichten werden so lange gesammelt; pro Topic wird nur die neueste Nachricht verarbeitet. Das entlastet das System bei vielen Geräten und Nodes deutlich, verzögert aber Aktualisierungen um bis zu diesen Wert. `0` = jede Nachricht sofort verarbeiten.                                                                                                                                                                                                                                                                                                                                                                            |
| retained (`retainGlobal`)                                           | aus      | Einstellungsbefehle an die Nodes (`.../set`) werden retained veröffentlicht, sodass Nodes (auch neue) sie nach einem Neustart erneut erhalten. Nur Einstellungen, die Sie tatsächlich schreiben, werden retained gespeichert. Befehle (`restart`, `update`, `enroll`, `cancelEnroll`) und Schaltdatenpunkte (`output_<n>`, `led_<n>`) werden nie retained gesendet. Bereits auf dem Broker vorhandene retained-`/set`-Nachrichten löscht der Adapter **nicht**: Eine leere retained-Nachricht wird an die Nodes zugestellt und würde diese Einstellung zurücksetzen (oder den Node neu starten). Löschen Sie diese bei Bedarf mit einem MQTT-Tool. |

### Raumzuordnung

| Option                                             | Standard | Beschreibung                                                                                                         |
| -------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| Hysterese (`roomHysteresis`)                       | 20 %     | Ein anderer Raum muss so viel näher **und** mindestens 0,3 m näher sein, bevor das Gerät den Raum wechselt (0–90 %). |
| Mindestzeit vor einem Raumwechsel (`roomMinDwell`) | 5 s      | Der nähere Raum muss so lange deutlich näher bleiben, bevor der Wechsel erfolgt (0–300 s).                           |

Siehe [Raumzuordnung](#room-assignment).

### Nachhause kommen

| Option                                                                        | Standard   | Beschreibung                                                                                                                                                                 |
| ----------------------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eingangsraum (`entryRoom`)                                                    | leer       | Knotenname am Eingang (z. B. der Knoten neben der Haustür). Standard für alle Geräte; kann pro Gerät in der Gerätetabelle überschrieben werden. Leer = Funktion deaktiviert. |
| Türkontakt (`doorSensorId`)                                                   | leer       | Optionaler Zustand des Kontakts der Haustür.                                                                                                                                 |
| Abwesend nach dem Nichtgesehenwerden im Innenbereich (`presenceLeaveTimeout`) | 15 Minuten | Ein Gerät, das zu Hause war und im Innenbereich verschwunden ist (nicht über den Eingang), wird nach dieser Zeit als abwesend markiert.                                      |
| Zeitfenster für die Türprüfung (`presenceDoorWindow`)                         | 120 s      | Nachdem die Tür geschlossen wurde: Zeitspanne, in der sich das Gerät in einem anderen Raum zeigen muss, um als zu Hause zu gelten.                                           |
| Zu Hause ohne Eingangserkennung nach (`presenceFallback`)                     | 10 Minuten | Sicherheitsnetz: Ein Gerät, das ununterbrochen so lange im Innenbereich gesehen wird, gilt als zu Hause, selbst wenn der Eingangsknoten es verpasst hat.                     |

Siehe [Nach Hause kommen](#coming-home).

### Knoten-Feinabstimmung

| Option                                               | Standard          | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profil für alle ESPresense-Knoten (`nodeTuning`)     | nicht verwaltet   | Sendet die Berichtsrate und die RSSI-Glättung beim Start des Adapters an **alle** Knoten, beibehalten (retained) auf `espresense/rooms/*/<key>/set`, sodass auch Neustarts und neue Knoten sie erhalten. Profile: _Firmware-Standard_ (`skip_ms` 5000 / `rssi_window_ms` 15000 / `skip_distance` 0.5 - löscht die vom Adapter gesetzten Werte), _Ausgewogen_ (3000 / 8000 / 0.5), _Schnell_ (2000 / 5000 / 0.3, etwa 2,5-mal mehr MQTT-Nachrichten), _Benutzerdefiniert_. |
| `nodeSkipMs`, `nodeRssiWindowMs`, `nodeSkipDistance` | 3000 / 8000 / 0.5 | Werte für das Profil _Benutzerdefiniert_                                                                                                                                                                                                                                                                                                                                                                                                                                  |

Wie schnell Positionen und Räume reagieren, hängt vor allem von den Knoten ab: Sie glätten den RSSI über `rssi_window_ms` und melden ein
Gerät höchstens alle `skip_ms` (früher, wenn es sich um mehr als `skip_distance` bewegt hat). Mit den Firmware-Standardwerten dauert es
etwa 30 s, bis eine Bewegung sichtbar wird; _Ausgewogen_ oder _Schnell_ ist deutlich schneller. iPhones entscheiden selbst, wie oft sie senden
(seltener, wenn gesperrt und in Ruhe). Solange ein Profil aktiv ist, werden beim nächsten Start des Adapters die Werte in `global.skip_ms`,
`global.rssi_window_ms` und `global.skip_distance` überschrieben.

### Geräteauswahl

Der Abschnitt _Geräte_ enthält eine Auswahlliste mit allen Geräten, die in den letzten 5 Minuten gesehen wurden, dazu die Schaltflächen
_Gerät hinzufügen_ / _Gerät entfernen_ sowie eine Tabelle der ausgewählten Geräte:

| Spalte    | Beschreibung                                                                                         |
| --------- | ---------------------------------------------------------------------------------------------------- |
| Ausweis   | ESPresense-Geräte-ID (nur lesbar), z. B. `phone:tim`, `irk:...`, `iBeacon:...` oder eine MAC-Adresse |
| Name      | Anzeigename, der für das Geräteobjekt verwendet wird                                                 |
| entryRoom | Optionaler Eingangsraum pro Gerät (Knotenname); überschreibt den globalen Eingangsraum               |

Speichern Sie die Konfiguration nach dem Hinzufügen oder Entfernen von Geräten. **Sobald mindestens ein Gerät ausgewählt ist, werden nur die ausgewählten
Geräte verarbeitet**, und beim Start entfernt der Adapter die Objekte aller anderen Geräte unterhalb von `devices.*`. Bei einer
leeren Tabelle werden alle Geräte verarbeitet.

## Raumzuordnung

Jedes Gerät wird dem Raum (= Knotenname) mit der kleinsten Entfernung zugeordnet. Das Ergebnis wird in
`devices.<id>.room` (oder `not_home`) und `devices.<id>.roomDistance` geschrieben. Pro Raum listet `rooms.<node>.devices`
die Geräte-IDs in diesem Raum auf und `rooms.<node>.occupancy` deren Anzahl.

BLE-Entfernungen sind verrauscht: Der RSSI springt je nach Körperausrichtung, Wänden und Reflexionen um mehrere dB, und ein Gerät meldet
sich bei einem Knoten oft nur alle 5-15 s. Wählt man blind den nächsten Knoten, springen Geräte zwischen benachbarten
Räumen hin und her. Deshalb gilt:

- Ein anderer Raum wird nur übernommen, wenn er mindestens um _Hysterese_ Prozent **und** um mindestens 0,3 m näher liegt, und
  dies muss für _Mindestzeit vor dem Raumwechsel_ durchgehend zutreffen.
- Ein Messwert ist nur gültig, wenn er nicht älter als max(unseenTime, 30 s) ist und nicht weiter entfernt als
  `rooms.<node>.max_distance_ioBroker` (ist dies gesetzt, bedeutet `-1` keine Begrenzung). Wird der Messwert des aktuellen
  Raums ungültig, wechselt das Gerät sofort in den besten gültigen Raum.
- Ohne einen gültigen Messwert lautet der Raum `not_home`. Räume werden alle 5 s neu bewertet, sodass Geräte, die nicht mehr
  melden, zu `not_home` werden.
- Andere ESPresense-Knoten, die als Geräte gemeldet werden (`node:...`), werden bei Räumen und Positionen ignoriert.

`rooms.<node>.max_distance_ioBroker` begrenzt die Reichweite eines Knotens innerhalb des Adapters. Anders als die eigene
`max_distance` von ESPresense wird das Gerät weiterhin gemeldet, sodass der Adapter bemerkt, wenn es den Bereich verlässt. Außerdem steuert er die
veralteten `presense`-Zustände (siehe [Zustände](#states)).

## Nach Hause kommen

Die reine Raumanwesenheit hat eine Schwäche: Ein Telefon, das durch ein Fenster, im Garten oder auf dem Parkplatz erkannt wird, zählt als "zu Hause". Mit einem **Eingangsraum** verfolgt der Adapter die Anwesenheit folgendermaßen (Issue #74):

**Ankunft** (Gerät ist abwesend):

- Das Gerät wird im Eingangsraum erkannt → `home = true`, `presenceEvent = arrived`.
- Das Gerät wird ununterbrochen für _Zu Hause ohne Eingangserkennung nach_ in einem beliebigen Raum erkannt → zu Hause
  (Sicherheitsnetz, falls der Eingangsknoten es verpasst hat).
- Andernfalls werden Messwerte aus anderen Räumen ignoriert, `devices.<id>.room` bleibt `not_home`.

**Verlassen** (Gerät ist zu Hause):

- Das Gerät verschwindet (kein gültiger Messwert, d. h. der Raum wird zu `not_home`), und der letzte Raum, in dem es gesehen wurde, war
  der Eingangsraum → sofort abwesend.
- Das Gerät wurde _Abwesend nach dem Nichtgesehenwerden im Innenbereich_ lang nirgends mehr gesehen → abwesend.
- Bei einem Türkontakt: Wenn der Kontakt _geschlossen_ meldet, startet das _Türprüffenster_. Wird das Gerät innerhalb des Fensters in einem anderen Raum als dem Eingangsraum gesehen, bleibt es zu Hause. Andernfalls gilt es, sobald das Fenster abgelaufen ist, als abwesend, wenn das Gerät verschwunden ist oder nur noch am Eingangsknoten erscheint. Ein Gerät, das vor der Tür steht, wird daher als abwesend markiert; es kehrt ohnehin über den Eingangsraum zurück.

Das Verlassen setzt `home = false` und `presenceEvent = left`. Der Türkontakt gilt für `true`, `1` und die Zeichenketten `open`, `on`, `true`, `1` (Groß- und Kleinschreibung wird nicht beachtet) als **offen**; jeder andere Wert gilt als **geschlossen**. Nur eine tatsächliche Änderung des Kontakts zählt: Wird derselbe Wert erneut gemeldet, startet das Fenster nicht neu.

Nur Geräte, die **in der Gerätetabelle ausgewählt** sind oder einen **ESPresense-Alias** haben (ein Eintrag unterhalb von `settings.*`, z. B. ein angemeldetes Telefon), nehmen daran teil. Zufällige BLE-Geräte der Nachbarschaft erhalten keine eigene Anwesenheit.
Geräte ohne Eingangsraum (weder global noch pro Gerät) behalten die einfache Raumanwesenheit und erhalten keinen `home`-Zustand.
`home` bleibt nach einem Neustart des Adapters erhalten.

Typischer Aufbau:

1. Platzieren Sie einen Knoten nahe der Haustür (z. B. im Flur) und benennen Sie ihn z. B. `hallway`.
2. Geben Sie `hallway` als Eingangsraum ein (global oder pro Gerät).
3. Optional: Wählen Sie den Türkontakt-Zustand (z. B. `zigbee.0.xxxx.opened`) als Türkontakt aus.
4. Verwenden Sie `devices.<id>.home` (oder `presenceEvent`) in Ihren Skripten und Szenen.

## Position

Der Adapter berechnet die Position eines Geräts aus dessen Entfernungen zu den Knoten.

1. Messen Sie die Position jedes Knotens in Metern in Ihrem eigenen Koordinatensystem (z. B. Ursprung in einer Ecke des Hauses, x/y entlang der Außenwände, z = Höhe über dem Boden). Verwenden Sie ein Maßband - schon Fehler von 50 cm wirken sich aus.
2. Schreiben Sie dies als JSON in `rooms.<node>.positionsArray`, z. B. `[3.5,1.2,0.8]` (`[x,y]` wird ebenfalls akzeptiert, z = 0).

Berechnung:

- Mindestens **3 Knoten** mit Koordinaten müssen eine aktuelle Entfernung zum Gerät haben (nicht älter als unseenTime).
- Werden weniger als 4 Knoten verwendet oder liegen alle Knoten (nahezu) auf gleicher Höhe (< 0,5 m Unterschied), werden nur x/y bestimmt und z ist die mittlere Knotenhöhe. Eine echte 3D-Position erfordert >= 4 Knoten, die nicht auf einer Ebene liegen.
- Gewichtete kleinste Quadrate: Nahe Knoten zählen deutlich mehr als entfernte, da kurze BLE-Entfernungen weitaus zuverlässiger sind. Das Ergebnis wird mit einem Kalman-Filter geglättet.
- `devices.<id>.position` enthält die Position als JSON `[x,y,z]` in Metern. `devices.<id>.positionQuality` ist der RMS-Residuenwert der Anpassung in Metern: `0` bedeutet, dass alle Entfernungen perfekt übereinstimmen; größere Werte bedeuten eine geringere Verlässlichkeit.

Realistische Erwartungen: Die BLE-RSSI-Positionsbestimmung erreicht in einem guten Aufbau etwa 1–2 m Genauigkeit. Mehr Knoten helfen erheblich - wenn 5 oder mehr Knoten ein Gerät empfangen, wird die Position deutlich stabiler. Eine gute Kalibrierung (nächster Abschnitt) ist wichtiger als alles andere.

## Kalibrierung

ESPresense v5 berechnet die Entfernung als

```
distance = 10 ^ ((rssi@1m − (rawRssi + rx_offset_rssi)) / (10 · absorption))
```

- `rssi@1m`: der RSSI des Geräts in 1 m Abstand. Viele Geräte senden einen eigenen Wert; andernfalls verwendet der Knoten `ref_rssi`. Dieser kann pro Gerät überschrieben werden.
- `rx_offset_rssi`: additive Korrektur des Empfängers eines Knotens (ein Knoten, der schwächer oder stärker misst als die anderen).
- `absorption`: wie schnell das Signal mit der Entfernung abnimmt. Typisch in Innenräumen 2,5–3,5, im freien Raum etwa 2.

### Knoteneinstellungen

Dies sind beschreibbare Zustände pro Knoten in `rooms.<node>.*`; das Schreiben sendet `espresense/rooms/<node>/<setting>/set`. Die gleichen Zustände unterhalb von `global.*` werden an **alle** Knoten gesendet (`espresense/rooms/*/<setting>/set`).

| Zustand          | Bedeutung                                                                                                   |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| `absorption`     | Pfadverlust-Exponent (siehe oben)                                                                           |
| `rx_offset_rssi` | Empfängerversatz in dB (ESPresense v5). `rx_adj_rssi` ist die veraltete v4-Einstellung und hier nur lesbar. |
| `ref_rssi`       | RSSI\@1m, das für Geräte verwendet wird, die keinen eigenen Wert senden                                     |
| `tx_ref_rssi`    | RSSI\@1m, den der Knoten selbst ankündigt (wird verwendet, wenn Knoten einander messen)                     |
| `forget_ms`      | Zeit, nach der ein Knoten ein nicht mehr empfangenes Gerät vergisst                                         |
| `max_distance`   | Maximale Entfernung, die der Knoten meldet (ESPresense-Seite)                                               |

### RSSI\@1m pro Gerät

`settings.<id>.config.rssi_at_1m` ist das eigene rssi\@1m-Override des Geräts in ESPresense. Das Schreiben veröffentlicht `espresense/settings/<id>/config` (retained) mit `rssi@1m`; `0` oder ein leerer Wert entfernt das Override, sodass wieder der Standardwert des Knotens verwendet wird. Dies funktioniert nur für Geräte, für die ESPresense einen Einstellungseintrag veröffentlicht hat (`settings.<id>` existiert, z. B. nach dem Anmelden oder Vergeben eines Alias für das Gerät in ESPresense).

### Kalibrierungsschaltfläche `calibrate2m`

Für jedes Gerät und jeden Knoten gibt es eine Schaltfläche `devices.<id>.<node>.calibrate2m`:

1. Platzieren Sie das Gerät **genau 2 m** entfernt von diesem Knoten (freie Sichtverbindung, so wie das Gerät üblicherweise getragen bzw. ausgerichtet wird).
2. Drücken Sie die Taste. Der Adapter sammelt alle RSSI-Werte, die der Node für das Gerät **45 s** lang meldet (mindestens 5 Messwerte sind erforderlich, andernfalls wird die Kalibrierung abgebrochen - siehe Log).
3. Er berechnet `rssi@1m = median(rssi) + 10 · absorption · log10(2)` mit dem `absorption` des Knotens (2,7, falls unbekannt) und schreibt ihn in die ESPresense-Einstellungen des Geräts (`espresense/settings/<id>/config`, retained).

Empfehlungen (auch aus dem [ESPresense-Kalibrierungsleitfaden](https://espresense.com/guides/calibration/)):

- Kalibrieren Sie in 2 m oder mehr Abstand. Darunter verfälschen Nahfeldeffekte den RSSI.
- Verlassen Sie sich nicht auf einen einzigen Ort: Prüfen Sie das Ergebnis an einer anderen Stelle und in einer anderen Ausrichtung und wiederholen Sie dies bei Bedarf. In unseren Tests unterschied sich dasselbe Handy/Node-Paar an zwei Stellen um etwa 9 dB, und zwar wegen Ausrichtung und Reflexionen.
- Verwenden Sie `rx_offset_rssi` für Nodes, die konsistent schwächer oder stärker messen als die anderen, und `absorption` für Entfernungen, die bei 2 m stimmen, aber in größerer Entfernung falsch sind.

Praxisbeispiel: Ein iPhone wurde mit 1,1 m angezeigt, obwohl es 2 m entfernt war (Standard-rssi\@1m −65). Nach `calibrate2m` betrug der rssi\@1m −58, und der Node meldete 2,04–2,13 m.

### Manuelle Entfernungskorrektur (`convert`)

Als einfache Alternative pro Gerät und Node tragen Sie die reale Entfernung in Metern in `devices.<id>.<node>.convert` ein. Der Adapter berechnet daraus aus dem aktuellen `distance` den Wert `convertFactor` (in %), und ab diesem Zeitpunkt `distanceConverted = distance · convertFactor / 100`. `distanceConverted` ist der Wert, der für Räume und Positionen verwendet wird. Dies skaliert das Ergebnis nur innerhalb von ioBroker; die oben beschriebene Kalibrierung ist vorzuziehen, da sie die Ursache in ESPresense behebt.

## iPhones und andere Apple-Geräte

iPhones und Apple Watches verwenden zufällige, wechselnde MAC-Adressen. Ohne weitere Einrichtung erscheinen sie daher als ständiger Strom neuer unbekannter Geräte. Melden Sie sie in ESPresense an (der Node lernt dabei den IRK des Geräts) und vergeben Sie einen Namen. Danach werden sie mit einer stabilen ID wie `phone:<name>` gemeldet und erscheinen unter `devices.<id>`. Siehe die ESPresense-Anleitungen [Apple](https://espresense.com/apple/) und [Geräte registrieren](https://espresense.com/guides/enrolling-devices/). Wählen Sie das Gerät anschließend in der Geräteliste des Adapters aus.

## Staaten

`<id>` ist die ESPresense-Geräte-ID und `<node>` der Node- (Raum-) Name; Zeichen, die in ioBroker-IDs nicht erlaubt sind, werden ersetzt.

### `devices.<id>.*`

| Zustand           | Typ             | Einheit | Beschreibbar | Beschreibung                                                                                                                                                                                                                                                                             |
| ----------------- | --------------- | ------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `presense`        | boolescher Wert |         | –            | `true`, solange mindestens ein Node das Gerät meldet (innerhalb von `max_distance_ioBroker`, falls gesetzt); wird nach unseenTime auf `false` zurückgesetzt. Rolle `indicator.reachable`, aus Kompatibilitätsgründen beibehalten - verwenden Sie für neue Einrichtungen `room` / `home`. |
| `room`            | Zeichenkette    |         | –            | Aktueller Raum (Node-Name) oder `not_home`                                                                                                                                                                                                                                               |
| `roomDistance`    | Nummer          | M       | –            | Entfernung zum Node des aktuellen Raums (wird bei Raumwechsel oder Änderung >= 0,2 m aktualisiert)                                                                                                                                                                                       |
| `home`            | boolescher Wert |         | –            | Anwesenheit bei Heimkehr (nur mit einem Eingangsraum)                                                                                                                                                                                                                                    |
| `presenceEvent`   | Zeichenkette    |         | –            | Letztes Anwesenheitsereignis: `arrived` oder `left` (nur mit einem Eingangsraum)                                                                                                                                                                                                         |
| `position`        | Array (JSON)    | M       | –            | Position `[x,y,z]` (behält den letzten Wert, wenn das Gerät nicht mehr erkannt wird; prüfen Sie `positionQuality`)                                                                                                                                                                       |
| `positionQuality` | Nummer          | M       | –            | RMS-Residuum der Positionsberechnung: 0 = perfekt, größer = weniger zuverlässig, `-100` = keine Position                                                                                                                                                                                 |

### `devices.<id>.<node>.*` (ein Kanal pro Node, der das Gerät empfängt)

| Zustand                                                             | Typ                            | Einheit | Beschreibbar | Beschreibung                                                                                   |
| ------------------------------------------------------------------- | ------------------------------ | ------- | ------------ | ---------------------------------------------------------------------------------------------- |
| `distance`                                                          | Nummer                         | M       | –            | Von ESPresense gemeldete Entfernung                                                            |
| `distanceConverted`                                                 | Nummer                         | M       | –            | `distance · convertFactor / 100`, wird für Raum und Position verwendet                         |
| `convert`                                                           | Nummer                         | M       | Ja           | Geben Sie die reale Entfernung ein, um `convertFactor` zu berechnen (wird auf 0 zurückgesetzt) |
| `convertFactor`                                                     | Nummer                         | %       | –            | Korrekturfaktor für die Entfernung, Standard 100                                               |
| `calibrate2m`                                                       | boolescher Wert (Schaltfläche) |         | Ja           | Startet eine 45-s-Kalibrierung von rssi\@1m in 2 m Entfernung                                  |
| `presense`                                                          | boolescher Wert                |         | –            | Vom diesem Node gesehenes Gerät (innerhalb von `max_distance_ioBroker`, falls gesetzt)         |
| `rssi`                                                              | Nummer                         | dB      | –            | Von ESPresense gemeldeter RSSI                                                                 |
| `rawRssi`                                                           | Nummer                         | dBm     | –            | Roher RSSI-Wert wie empfangen (vor `rx_offset_rssi`)                                           |
| `rssiVar`                                                           | Nummer                         |         | –            | RSSI-Varianz                                                                                   |
| `rssi@1m`                                                           | Nummer                         | dB      | –            | rssi\@1m, das der Node für dieses Gerät verwendet                                              |
| `friendlyRoomName`                                                  | Zeichenkette                   |         | –            | Name des Nodes                                                                                 |
| `mac`, `id`, `name`, `disc`, `idType`, `raw`, `var`, `int`, `close` |                                |         | –            | Weitere Werte, wie von ESPresense veröffentlicht                                               |

### `rooms.<node>.*`

| Zustand                                                                                                                                 | Typ                            | Einheit        | Beschreibbar | Beschreibung                                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | -------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `status`                                                                                                                                | Zeichenkette                   |                | –            | Node-Status (`online` / `offline`)                                                                                                                                 |
| `restart`                                                                                                                               | boolescher Wert (Schaltfläche) |                | Ja           | Node neu starten                                                                                                                                                   |
| `positionsArray`                                                                                                                        | Array (JSON)                   | M              | Ja           | Node-Koordinaten `[x,y,z]` für die Positionsberechnung (nur Adapter)                                                                                               |
| `max_distance_ioBroker`                                                                                                                 | Nummer                         | M              | Ja           | Reichweitenbegrenzung innerhalb des Adapters für die Raumzuordnung und `presense`; `-1` = aus (nur Adapter)                                                        |
| `devices`                                                                                                                               | Array (JSON)                   |                | –            | IDs der Geräte, die sich aktuell in diesem Raum befinden                                                                                                           |
| `occupancy`                                                                                                                             | Nummer                         |                | –            | Anzahl der Geräte in diesem Raum                                                                                                                                   |
| `absorption`                                                                                                                            | Nummer                         |                | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                         |
| `rx_offset_rssi`                                                                                                                        | Nummer                         | dB             | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                         |
| `ref_rssi`                                                                                                                              | Nummer                         | dBm            | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                         |
| `tx_ref_rssi`                                                                                                                           | Nummer                         | dB             | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                         |
| `forget_ms`                                                                                                                             | Nummer                         | MS             | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                         |
| `max_distance`                                                                                                                          | Nummer                         | M              | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                         |
| `skip_distance`                                                                                                                         | Nummer                         | M              | Ja           | Früher melden, wenn sich ein Gerät um mehr als diesen Wert bewegt (0-10)                                                                                           |
| `skip_ms`                                                                                                                               | Nummer                         | MS             | Ja           | Meldung überspringen, wenn die letzte Meldung jünger als dieser Wert ist (0-3000000)                                                                               |
| `max_divisor`                                                                                                                           | Nummer                         |                | Ja           | Maximaler Divisor für das Meldeintervall (2-10)                                                                                                                    |
| `rssi_window_ms`                                                                                                                        | Nummer                         | MS             | Ja           | Glättungsfenster für RSSI (100-60000); kleinere Werte reagieren schneller, sind aber verrauschter                                                                  |
| `include`, `exclude`                                                                                                                    | Zeichenkette                   |                | Ja           | Nur bzw. niemals diese Geräte-ID-Präfixe veröffentlichen (durch Leerzeichen getrennt)                                                                              |
| `known_macs`, `known_irks`                                                                                                              | Zeichenkette                   |                | Ja           | Stabile IDs für feste MACs / Apple-IRKs (durch Leerzeichen getrennt)                                                                                               |
| `query`, `requery_ms`                                                                                                                   | Zeichenkette / Zahl            | – / ms         | Ja           | Diese Geräte-ID-Präfixe aktiv abfragen (z. B. `flora:`), Abfrageintervall in ms (30000-3600000)                                                                    |
| `count_ids`, `count_enter`, `count_exit`, `count_ms`                                                                                    | Zeichenkette / Zahl            | – / m / m / ms | Ja           | Gerätezählung (`telemetry.count`): ID-Präfixe, Start-/Stopp-Entfernung, maximales Alter                                                                            |
| `name`                                                                                                                                  | Zeichenkette                   |                | Ja           | Raumname des Nodes. Beim Schreiben wird der Node umbenannt (wirksam nach einem Neustart; leer = MAC). Der Node erscheint danach unter einer neuen `rooms.<name>`   |
| `enroll`                                                                                                                                | Zeichenkette                   |                | Ja           | Starten Sie die BLE-Registrierung (2 Min.): `id\|name`, `name` oder `PRESS`. Siehe die ESPresense-Anleitung zu Apple                                               |
| `cancelEnroll`                                                                                                                          | boolescher Wert (Schaltfläche) |                | Ja           | Registrierung beenden                                                                                                                                              |
| `update`                                                                                                                                | Zeichenkette                   |                | Ja           | Firmware-Update: eine `http(s)://`-URL oder z. B. `PRESS` für die integrierte Release-URL. Der Node wird neu gestartet. Leere Werte werden ignoriert               |
| `arduino_ota`, `auto_update`, `prerelease`                                                                                              | boolescher Wert                |                | Ja           | Optionen für das ESPresense-Firmware-Update (gesendet als `ON`/`OFF`)                                                                                              |
| `update_error`                                                                                                                          | Zeichenkette                   |                | –            | Letzter Fehler beim Firmware-Update                                                                                                                                |
| `input_<n>`                                                                                                                             | boolescher Wert                |                | –            | Am Node konfigurierte Eingänge (Bewegungsmelder, Taster, Schalter)                                                                                                 |
| `output_<n>`                                                                                                                            | boolescher Wert                |                | Ja           | Am Node konfigurierte Ausgänge (Relais) (gesendet als `ON`/`OFF`)                                                                                                  |
| `led_<n>.*`                                                                                                                             |                                |                | Ja           | Über MQTT gesteuerte LEDs: `state`, `brightness` (0-255), `color.r/g/b`; Schreiben sendet einen JSON-Befehl an `led_<n>/set`                                       |
| `power`, `energy`, `voltage`, `current`                                                                                                 | Nummer                         | W, kWh, V, A   | –            | Energiezähler, falls konfiguriert                                                                                                                                  |
| `temperature`, `humidity`, `co2`, `tvoc`, `*_temperature`, `*_humidity`, `*_pressure`, `*_lux`, `ds18b20_temperature_<n>`, `raw_weight` | Nummer                         |                | –            | Sensoren des Knotens (AHTX0, BME280, BMP180/280, SCD30, BH1750, TSL2561, DS18B20, HX711 …)                                                                         |
| `rx_adj_rssi`                                                                                                                           | Nummer                         | dB             | –            | Veraltete Einstellung aus v4 (verwenden Sie `rx_offset_rssi`)                                                                                                      |
| `motion`, `switch`, `button`, `button_1`, `*_timeout`                                                                                   |                                |                | –            | Nur ESPresense v4 (v5 verwendet `input_<n>`)                                                                                                                       |
| `telemetry.*`                                                                                                                           |                                |                | –            | Telemetrie des Knotens: `ip`, `uptime`, `firm`, `rssi`, `ver`, `count`, `adverts`, `seen`, `reported`, `freeHeap`, `maxHeap`, `scanStack`, `loopStack`, `bleStack` |

### `settings.<id>.config.*`

Geräteeinstellungen in ESPresense (`espresense/settings/<id>/config`), z. B. für registrierte Geräte oder Aliase.

| Zustand      | Typ          | Einheit | Beschreibbar | Beschreibung                                                             |
| ------------ | ------------ | ------- | ------------ | ------------------------------------------------------------------------ |
| `id`         | Zeichenkette |         | –            | Geräte-ID / Alias in ESPresense                                          |
| `name`       | Zeichenkette |         | –            | Gerätename                                                               |
| `rssi_at_1m` | Nummer       | dBm     | Ja           | Gerätespezifisches rssi\@1m-Override (-100 … 0); 0 oder leer entfernt es |

Wenn Alias oder Einstellungen eines Geräts in ESPresense entfernt werden (leere retained-Nachricht), löscht der Adapter `settings.<id>` (Issue #166).

### `global.*`

Alle beschreibbaren Knoteneinstellungen (`absorption`, `rx_offset_rssi`, `ref_rssi`, `max_distance`, `restart`, `update`, ...). Das Schreiben eines Werts sendet ihn an **alle** Knoten. Knotenlokale Werte (`positionsArray`, `max_distance_ioBroker`, `status`, `name`, `enroll`, `output`) haben keinen globalen Zustand. Siehe auch die Option _retained_.

## Fehlerbehebung / Häufig gestellte Fragen

**Alle Distanzen sind zu kurz (oder zu lang).** Der rssi\@1m des Geräts stimmt nicht. Verwenden Sie `calibrate2m` (oder setzen Sie `settings.<id>.config.rssi_at_1m`). Wenn die Distanzen bei 2 m stimmen, aber weiter entfernt falsch sind, passen Sie `absorption` an. Wenn nur ein Knoten abweicht, verwenden Sie dessen `rx_offset_rssi`.

**Geräte wechseln ständig zwischen zwei Räumen.** Erhöhen Sie _Hysterese_ und/oder _Mindestzeit vor dem Raumwechsel_, kalibrieren Sie das Gerät und setzen Sie `max_distance_ioBroker` für Knoten, die durch Wände "sehen". Mehr Knoten (einer pro Raum) helfen am meisten.

**Ein Gerät zeigt `not_home`, obwohl es anwesend ist.** Das Gerät sendet zu selten Werbesignale oder ein Knoten verpasst es. Erhöhen Sie _unseenTime_ (die Raumzuordnung wartet immer mindestens 30 s). Wenn Heimkehr-Erkennung aktiviert ist, prüfen Sie außerdem den Namen des Eingangsraums und _Abwesend nach nicht gesehen innerhalb_.

**Viele unbekannte Geräte tauchen auf.** Dabei handelt es sich um zufällige/wechselnde MAC-Adressen von Smartphones, Fernsehern, Headsets usw. Wählen Sie die gewünschten Geräte in der Gerätetabelle aus (dann werden nur diese verarbeitet) und/oder verwenden Sie die ESPresense-Einstellungen `include`/`exclude`/`query`.

**Hohe CPU- oder Systemlast.** Erhöhen Sie das _MQTT-Verarbeitungsintervall_ (Nachrichten pro Topic werden über diesen Zeitraum zusammengeführt) und begrenzen Sie, was die Knoten melden (siehe oben).

** `settings.<id>` ist verschwunden.** Der Alias bzw. die Geräteeinstellungen wurden in ESPresense entfernt; der Adapter löscht den zugehörigen `settings.<id>`-Baum.

**Das Schreiben von `rssi_at_1m` bewirkt nichts bzw. protokolliert "No ESPresense settings known".** ESPresense hat noch keine Einstellungen für dieses Gerät veröffentlicht. Registrieren Sie das Gerät oder vergeben Sie ihm in ESPresense einen Alias, oder verwenden Sie `calibrate2m`, wodurch ein Einstellungseintrag erstellt wird.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (ticaki) Repository checker issues fixed (fixed #241): release-script updated, dependabot also covers `src-admin`, `this.delay()` instead of own sleep, i18n files in short format
- (ticaki) A node restart via the adapter (`rooms.<room>.restart`, `global.restart`) no longer switches the room of devices or resets their values: readings from before the restart stay valid 15 s longer
- (ticaki) Floorplan: upload a sketch (PNG, JPG, WebP, GIF, SVG) as background, with size, position, rotation and transparency; once fixed it can only be changed after a confirmation

### 1.0.0 (2026-12-18)
- (ticaki) **BREAKING**: Node.js >= 22.19 and admin >= 7.6.20 are required
- (ticaki) **BREAKING**: ESPresense firmware v5 is required (calibration model, settings, inputs/outputs/LEDs); the adapter warns about older nodes
- (ticaki) **BREAKING**: `positionQuality` is now the residual of the position fit in metres (0 = perfect) instead of an internal value (default -100); the position is calculated differently (see below)
- (ticaki) **BREAKING**: removed `global.positionsArray`, `global.status`, `settings.<id>.max_distance_ioBroker`; `rooms.<node>.status` is read-only
- (ticaki) **BREAKING**: retained `espresense/rooms/*/<key>/set` messages are no longer cleared on adapter start (clearing restarted and reset all nodes); remove old retained commands with an MQTT tool if needed
- (ticaki) New position calculation: weighted least squares over all nodes (from 3 nodes, also nodes along a hallway), Kalman smoothing that follows real moves immediately
- (ticaki) Room assignment with hysteresis: `devices.<id>.room` / `roomDistance`, `rooms.<node>.devices` / `occupancy`
- (ticaki) Coming home: entry room per device, optional door contact, `devices.<id>.home` / `presenceEvent` (fixed #74)
- (ticaki) Calibration: per-device rssi@1m (`settings.<id>.config.rssi_at_1m`) and calibration button `devices.<id>.<node>.calibrate2m`
- (ticaki) Complete ESPresense v5 MQTT API: all node settings (rx_offset_rssi, ref_rssi, skip_*, rssi_window_ms, requery_ms, count_*, forget_ms, ...), name, update, enroll/cancelEnroll, input_<n>, output_<n>, led_<n> control, energy meter and sensors; commands are never retained
- (ticaki) Node tuning profiles (report rate / RSSI smoothing) in the instance settings
- (ticaki) Floorplan / calibration tab in the instance settings: drag nodes, compare plan and measured node distances, device positions and distance circles
- (ticaki) Port field suggests the next free port for the built-in MQTT server; the port is reported to the used-resources registry of js-controller 8
- (ticaki) Built-in MQTT server: aedes 2.1 with current security fixes, max. 100 subscriptions per client
- (ticaki) Fixed: every adapter start restarted all ESPresense nodes and reset their settings
- (ticaki) Fixed crash when a device alias is removed in ESPresense (fixed #166)
- (ticaki) Fixed crashes on malformed MQTT messages (payloads that are not JSON objects, topics with missing levels, device ids like `__proto__`)
- (ticaki) Fixed: a new instance did not start until the settings were saved once (missing default for the MQTT port)
- (ticaki) Fixed: writing `max_distance_ioBroker` also sent a useless MQTT command to the node
- (ticaki) Dependencies updated, @iobroker/testing 6 (fixed #228), Node.js 26 added to the tests (fixed #222)
- (ticaki) Removed obsolete pull_request_target workflow (fixed #225), npm release via trusted publishing (fixed #133)
- (ticaki) English documentation in the README

### 0.6.3 (2025-02-06)
* (ticaki) Position quality added. 0 is best value

### 0.6.1 (2025-02-06)
* (ticaki) downgrade level to 8.0.1

### 0.6.0 (2025-02-05)
* (ticaki) Position determination with permitted massive deviation added.

### 0.5.0 (2025-01-28)
* (ticaki) Simple room detection integrated
* (ticaki) Friendly room name added to devices
* (ticaki) global commands now work.
* (ticaki) Data point var added.

## License
MIT License

Copyright (c) 2024-2026 ticaki <github@renopoint.de>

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
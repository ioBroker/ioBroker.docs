---
chapters: {"pages":{"en/adapterref/iobroker.espresense/README.md":{"title":{"en":"ioBroker.espresense"},"content":"en/adapterref/iobroker.espresense/README.md"},"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md":{"title":{"en":"Protocol nlui-ble, version 1"},"content":"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.espresense/README.md
title: ioBroker.espresense
hash: V+tBB40iFemWPfjnFY78qqFzqe3z5KCiD2Cb4n21q1k=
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

**Hardware:** Für den Betrieb genügen gewöhnliche ESP32-Boards, z. B. ein einfaches ESP32-Entwicklungsboard für wenige Euro mit der Firmware ESPresense. Jedes von ESPresense unterstützte Board funktioniert. NSPanels sind eine optionale zusätzliche Art von Empfängern und keine Voraussetzung.

Der Adapter:

- empfängt die ESPresense-MQTT-Daten (`espresense/rooms/#`, `espresense/devices/#`, `espresense/settings/#`),
  entweder über seinen eingebauten MQTT-Broker oder als Client eines externen Brokers,
- legt Datenpunkte für Nodes (Räume), Geräte und die ESPresense-Einstellungen pro Gerät an,
- entscheidet, in welchem Raum sich jedes Gerät befindet: anhand des nächstgelegenen Knotens oder, nach einem Durchgang durch jeden Raum, anhand des Gelernten (auch Räume ohne Knoten),
- erkennt, wer zu Hause ist, anhand der Räume mit einer Tür nach draußen und anhand von Türsensoren,
- berechnet aus den Entfernungen zu mehreren Nodes eine x/y(/z)-Position,
- stellt die ESPresense-Node-Einstellungen als beschreibbare Datenpunkte bereit (auch für alle Nodes gleichzeitig) und unterstützt bei der Kalibrierung.

Deutschsprachiger Support-Thread: <https://forum.iobroker.net/topic/71189/test-adapter-espresense>
Fehler und Funktionswünsche: [GitHub-Issues](https://github.com/ticaki/ioBroker.espresense/issues)

## Inhalt

- [Anforderungen](#requirements)
- [Aufstellen](#setup)
- [Konfiguration](#configuration)
- [Raumzuordnung](#room-assignment)
- [Räume in ioBroker](#rooms-of-iobroker)
- [Nachhause kommen](#coming-home)
- [Position](#position)
- [Räume und Positionen lernen](#learning-rooms-and-positions)
- [Kalibrierung](#calibration)
- [iPhones und andere Apple-Geräte](#iphones-and-other-apple-devices)
- [NSPanels als Empfänger](#nspanels-as-receivers)
- [Widget für vis und vis-2](#widget-for-vis-and-vis-2)
- [Staaten](#states)
- [Fehlerbehebung / Häufig gestellte Fragen](#troubleshooting--faq)
- [Hintergrund: Lernen](#background-learning)
- [Protokoll für Empfänger mit eigener Firmware](#protocol-for-receivers-with-their-own-firmware)

## Anforderungen

- Node.js >= 22.19, js-controller >= 6.0.11, admin >= 7.6.20
- Mindestens ein gewöhnliches ESP32-Board (ein "Node") mit der Firmware [ESPresense](https://espresense.com/firmware/) **v5 oder neuer** (getestet mit v5.0.1). Ältere Nodes melden weiterhin Daten, Einstellungen, Kalibrierung und Ein-/Ausgänge folgen jedoch der v5-API; der Adapter protokolliert eine Warnung für Nodes mit einer älteren Firmware.
  Ein Node reicht für den Einstieg. Um Räume zu erlernen oder eine Position zu bestimmen, benötigen Sie mindestens 3 Nodes, aber nicht in jedem Raum einen.
  Alles in diesem Adapter funktioniert allein mit ESP32-Nodes: Räume, Anwesenheit, Position, Lernen und das Widget.
- Ein MQTT-Broker: der in diesen Adapter eingebaute oder ein bestehender (Mosquitto, der ioBroker-MQTT-Adapter, ...).

## Aufstellen

Installieren Sie den Adapter und öffnen Sie die Instanz. Der erste Reiter _Setup_ führt in fünf Schritten durch die Einrichtung, am Smartphone oder am Computer. Sie können nach jedem Schritt abbrechen und später weitermachen. Auf dem Smartphone befinden sich die Reiter hinter dem zweiten Menüsymbol in der grauen Leiste.

1. **Verbindung:** Wohin senden die ESPresense-Knoten ihre Messwerte?

   - _An diesen Adapter:_ Er bringt einen eigenen MQTT-Broker mit. Wählen Sie einen Benutzernamen und ein Passwort (Port 1883 oder den nächsten freien). Tragen Sie die **IP-Adresse des ioBroker-Hosts**, diesen Port, Benutzernamen und Passwort in der Weboberfläche jedes Knotens (Abschnitt MQTT) ein. Es handelt sich um einen vollständigen MQTT-3.1/3.1.1-Broker, der Adapter verarbeitet jedoch nur `espresense/...`-Topics.
   - _An meinen MQTT-Broker:_ Geben Sie Adresse, Port, Benutzernamen und Passwort Ihres Brokers ein und richten Sie die Knoten auf denselben Broker aus.

   Nach dem Speichern werden die gefundenen Empfänger namentlich aufgelistet.
2. **Geräte:** Markieren Sie die Geräte, die Sie verfolgen möchten, und geben Sie ihnen einen Namen, ein Symbol und eine Farbe. Ohne Auswahl wird jedes Telefon, jeder Fernseher und jedes Headset in Ihrer Umgebung als Gerät angelegt (siehe [Geräteauswahl](#device-selection)).
3. **Karte** (optional): Die Räume benötigen keine Karte, aber mit einer Karte erhalten Sie zusätzlich eine [Position](#position).
   - _Bild:_ Laden Sie es hoch, tippen Sie auf zwei Punkte und geben Sie deren Abstand ein. Tippen Sie anschließend auf die Stelle jedes Empfängers und geben Sie dessen Höhe über dem Boden ein. Ein Bild zeigt eine Etage. Für einen Empfänger in einem anderen Stockwerk wählen Sie _Nicht auf dieser Karte_: Sein Raum wird erkannt, eine Position wird dafür jedoch nicht ermittelt.
   - _Plan des Adapters [3D Home](#floor-plan-from-3d-home):_ übernimmt Räume, Wände und alle Etagen.
4. **Räume einlernen:** Gehen Sie einmal mit dem Gerät durch jeden Raum, auch durch Räume ohne Empfänger (siehe [Räume und Positionen lernen](#learning-rooms-and-positions)). Es werden mindestens 3 Empfänger benötigt. Bei weniger endet die Einrichtung nach Schritt 2: Der nächstgelegene Empfänger bestimmt den Raum, und _Anwesenheit_ funktioniert ebenfalls.
5. **Abschlusstest:** Gehen Sie noch einmal in jeden Raum. Das Gelernte wird automatisch aktiviert, wenn es besser ist als der nächstgelegene Empfänger. Bleibt es deaktiviert, erklärt die Seite den Grund; Sie können es selbst mit _Gelerntes verwenden für ..._ einschalten.

Falls der Adapter auch erkennen soll, wer zu Hause ist, fahren Sie im Reiter _Anwesenheit_ fort (siehe [Nach Hause kommen](#coming-home)). Verwenden Sie `devices.<id>.roomName` oder `roomId` sowie `devices.<id>.home` in Ihren Skripten.

Tipp: Es empfiehlt sich, die Geräte, die Ihnen wichtig sind, in ESPresense anzulernen und zu benennen, und den Umfang dessen zu begrenzen, was die Nodes melden (ESPresense-Einstellungen `include`/`exclude`/`query`). Das reduziert den Netzwerkverkehr und die Last.

## Konfiguration

### MQTT und allgemein

Die Verbindung finden Sie im Reiter _Setup_, Schritt _Verbindung_, alles Weitere im Reiter _Erweitert_.

| Option                                                                                 | Standard           | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _An diesen Adapter_ / _An meinen MQTT-Broker_ (`MQTTUseServer`)                        | aus (= Ihr Broker) | Eingebauter Broker oder ein vorhandener.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Adresse des Brokers (`MQTTServerIp`)                                                   | –                  | Nur für Ihren eigenen Broker.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Port (`MQTTServerPort`)                                                                | 1883               | Port des eingebauten Brokers (muss auf dem ioBroker-Host frei sein) oder Ihres Brokers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Benutzername / Passwort                                                                | –                  | Tragen Sie für den eingebauten Broker dasselbe in ESPresense ein.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Zeit, nach der ein Gerät als abwesend angezeigt wird (`unseenTime`)                    | 20 s               | Gerätedatenpunkte, die so lange nicht aktualisiert wurden, werden zurückgesetzt (z. B. `presense` → `false`, Entfernungen → `-1`). Außerdem begrenzt dieser Wert, wie alt eine Entfernung sein darf, um für die Position verwendet zu werden, und die Raumzuordnung verwendet max(unseenTime, 30 s) als Grenze für veraltete Werte.                                                                                                                                                                                                                                                                                                                |
| Zeitraum, über den eingehende MQTT-Nachrichten gesammelt werden (`MQTTHandleInterval`) | 10 s               | Eingehende Nachrichten werden so viele Sekunden lang gesammelt; pro Topic wird nur die neueste Nachricht verarbeitet. Dies verringert die Systemlast bei vielen Geräten und Knoten deutlich, verzögert Aktualisierungen jedoch um bis zu diesen Zeitraum. `0` = jede Nachricht sofort verarbeiten. Wird nur ohne Abstimmungsprofil oder mit dem Profil _Benutzerdefiniert_ verwendet.                                                                                                                                                                                                                                                              |
| Einstellungen auch für neue Empfänger übernehmen (`retainGlobal`)                      | aus                | Einstellungsbefehle an die Nodes (`.../set`) werden retained veröffentlicht, sodass Nodes (auch neue) sie nach einem Neustart erneut erhalten. Nur Einstellungen, die Sie tatsächlich schreiben, werden retained gespeichert. Befehle (`restart`, `update`, `enroll`, `cancelEnroll`) und Schaltdatenpunkte (`output_<n>`, `led_<n>`) werden nie retained gesendet. Bereits auf dem Broker vorhandene retained-`/set`-Nachrichten löscht der Adapter **nicht**: Eine leere retained-Nachricht wird an die Nodes zugestellt und würde diese Einstellung zurücksetzen (oder den Node neu starten). Löschen Sie diese bei Bedarf mit einem MQTT-Tool. |
| Einzelwerte je Empfänger schreiben (`stateDetails`)                                    | Von Zeit zu Zeit   | Wie oft Signalstärke, Abstand und Statistiken je Empfänger geschrieben werden, siehe Datenpunkte.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Position und Genauigkeit fortlaufend schreiben (`statePositionLive`)                   | An                 | Die Position wird geschrieben, sobald sich das Gerät um ein Viertel seiner Genauigkeit bewegt hat. Aus: erst nach 0,25 m.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

### Raumzuordnung

| Option                                             | Standard | Beschreibung                                                                                                         |
| -------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| Hysterese (`roomHysteresis`)                       | 20 %     | Ein anderer Raum muss so viel näher **und** mindestens 0,3 m näher sein, bevor das Gerät den Raum wechselt (0–90 %). |
| Mindestzeit vor einem Raumwechsel (`roomMinDwell`) | 5 s      | Der nähere Raum muss so lange deutlich näher bleiben, bevor der Wechsel erfolgt (0–300 s).                           |

Beides gilt auch für gelernte Räume. Siehe [Raumzuordnung](#room-assignment).

### Nachhause kommen

Die Einstellungen finden Sie im Reiter _Anwesenheit_, siehe [Nach Hause kommen](#coming-home). Die folgenden stammen ab Version 1.0. Sie befinden sich im Reiter _Erweitert_, werden nur angezeigt, wenn sie verwendet werden, und gelten nur, solange kein Eingang eingerichtet ist:

| Option                                                                        | Standard   | Beschreibung                                                                                                                                                                                                    |
| ----------------------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eingangsraum (`entryRoom`)                                                    | leer       | Knotenname am Eingang (z. B. der Knoten neben der Haustür) oder ioBroker-Raum (`enum.rooms.…`). Standard für alle Geräte; ein anderer Raum je Gerät ist möglich (_Eingangsraum je Gerät_). Leer = Funktion aus. |
| Türkontakt (`doorSensorId`)                                                   | leer       | Optionaler Zustand des Kontakts der Haustür.                                                                                                                                                                    |
| Abwesend nach dem Nichtgesehenwerden im Innenbereich (`presenceLeaveTimeout`) | 15 Minuten | Ein Gerät, das zu Hause war und im Innenbereich verschwunden ist (nicht über den Eingang), wird nach dieser Zeit als abwesend markiert.                                                                         |
| Zeitfenster für die Türprüfung (`presenceDoorWindow`)                         | 120 s      | Nachdem die Tür geschlossen wurde: Zeitspanne, in der sich das Gerät in einem anderen Raum zeigen muss, um als zu Hause zu gelten.                                                                              |
| Zu Hause ohne Eingangserkennung nach (`presenceFallback`)                     | 10 Minuten | Sicherheitsnetz: Ein Gerät, das ununterbrochen so lange im Innenbereich gesehen wird, gilt als zu Hause, selbst wenn der Eingangsknoten es verpasst hat.                                                        |

Siehe [Eingangsraum](#entry-room-settings-from-10).

### Knoten-Feinabstimmung

| Option                                                 | Standard                    | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------ | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profil für Knoten, NSPanels und Adapter (`nodeTuning`) | Ausgewogen (neue Instanzen) | Wie schnell Positionen nachgeführt werden: Melderate, RSSI-Glättung, Mindeständerung und das Sammelintervall des Adapters. Wird beim Start des Adapters an alle Knoten gesendet (retained auf `espresense/rooms/*/<key>/set`, damit auch nach einem Neustart und neue Knoten sie erhalten) sowie an die NSPanels. _Ruhig_ (5 s / 15 s / 0,5 m / 10 s; Werte der Knoten-Firmware, entfernt die vom Adapter gesetzten Werte), _Ausgewogen_ (3 s / 9 s / 0,5 m / 6 s), _Schnell_ (2 s / 6 s / 0,3 m / 4 s), _Benutzerdefiniert_, _nicht verwaltet_: Es wird nichts gesendet, NSPanels und Sammelintervall haben eigene Einstellungen. |
| `nodeSkipMs`, `nodeRssiWindowMs`, `nodeSkipDistance`   | 3000 / 8000 / 0.5           | Werte für das Profil _Benutzerdefiniert_                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

Wie schnell Positionen und Räume reagieren, hängt vor allem von den Knoten ab: Sie glätten den RSSI über `rssi_window_ms` und melden ein
Gerät höchstens alle `skip_ms` (früher, wenn es sich um mehr als `skip_distance` bewegt hat). Mit den Firmware-Standardwerten dauert es
etwa 30 s, bis eine Bewegung sichtbar wird; _Ausgewogen_ oder _Schnell_ ist deutlich schneller. iPhones entscheiden selbst, wie oft sie senden
(seltener, wenn gesperrt und in Ruhe). Solange ein Profil aktiv ist, werden beim nächsten Start des Adapters die Werte in `global.skip_ms`,
`global.rssi_window_ms` und `global.skip_distance` überschrieben.

### Geräteauswahl

Der Schritt _Geräte_ im Reiter _Einrichtung_ listet alle Geräte auf, die in den letzten 5 Minuten empfangen wurden. Haken Sie die Geräte an, die verfolgt werden sollen, und vergeben Sie für sie einen Namen, ein Symbol und eine Farbe. Geräte ohne Namen werden mit ihrer ESPresense-ID aufgeführt, z. B. `phone:tim`, `irk:...`, `iBeacon:...` oder einer MAC-Adresse.

Speichern Sie nach einer Änderung. **Sobald mindestens ein Gerät ausgewählt ist, werden nur die ausgewählten Geräte verarbeitet**, und beim Start entfernt der Adapter die Objekte aller anderen Geräte unterhalb von `devices.*`. Ohne Auswahl werden alle Geräte verarbeitet. Ein Gerät ohne Haken wird wieder übernommen, sobald es empfangen wird.

## Raumzuordnung

Ohne gelernte Räume wird jedes Gerät dem Raum (= Knotenname) mit der kleinsten Entfernung zugeordnet. Das Ergebnis wird in `devices.<id>.room` (bzw. `not_home`) und `devices.<id>.roomDistance` geschrieben. Für jeden Raum listet `rooms.<node>.devices` die Geräte-IDs in diesem Raum und `rooms.<node>.occupancy` deren Anzahl auf.

BLE-Entfernungen sind verrauscht: Der RSSI springt je nach Körperausrichtung, Wänden und Reflexionen um mehrere dB, und ein Gerät meldet
sich bei einem Knoten oft nur alle 5-15 s. Wählt man blind den nächsten Knoten, springen Geräte zwischen benachbarten
Räumen hin und her. Deshalb gilt:

- Ein anderer Raum wird nur übernommen, wenn er mindestens um _Hysterese_ Prozent **und** um mindestens 0,3 m näher liegt, und
  dies muss für _Mindestzeit vor dem Raumwechsel_ durchgehend zutreffen.
- Ein Messwert ist nur gültig, wenn er nicht älter als max(unseenTime, 30 s) ist und nicht weiter entfernt als
  `rooms.<node>.max_distance_ioBroker` (ist dies gesetzt, bedeutet `-1` keine Begrenzung). Wird der Messwert des aktuellen
  Raums ungültig, wechselt das Gerät sofort in den besten gültigen Raum.
- Ohne gültigen Messwert ist der Raum `not_home`. Räume werden alle 5 s neu bewertet, sodass Geräte, die nicht mehr senden, `not_home` werden. Bei einem [Eingang](#coming-home) behält ein Gerät zu Hause seinen letzten Raum.
- Andere ESPresense-Knoten, die als Geräte gemeldet werden (`node:...`), werden bei Räumen und Positionen ignoriert.

`rooms.<node>.max_distance_ioBroker` begrenzt die Reichweite eines Knotens innerhalb des Adapters. Anders als die eigene
`max_distance` von ESPresense wird das Gerät weiterhin gemeldet, sodass der Adapter bemerkt, wenn es den Bereich verlässt. Außerdem steuert er die
veralteten `presense`-Zustände (siehe [Zustände](#states)).

## Räume von ioBroker

Knoten werden nach sich selbst benannt, nicht unbedingt nach einem Raum Ihres ioBroker. Ordnen Sie jeden Empfänger (Knoten oder NSPanel) einem Raum aus `enum.rooms.*` zu; die Zuordnung identifiziert dann den Raum, unabhängig davon, wie der Empfänger heißt.

- **Wo:** im Reiter _Einrichtung_, Schritt _Räume einlernen_, tippen Sie auf den Raum (_Name und Wege_), in der Tabelle des Reiters _Grundriss / Kalibrierung_ und bei Panels im Reiter _NSPanels_ oder direkt im Datenpunkt `rooms.<receiver>.roomEnum` (vollständige ID, z. B. `enum.rooms.living_room`; der Datenpunkt bietet alle Räume zur Auswahl an). Es ist derselbe Wert und wirkt sofort. Eine nicht existierende ID wird abgelehnt und der alte Wert wieder geschrieben. Leer = kein Raum.
- **Wird automatisch gefüllt**, bis Sie etwas auswählen: aus dem Raum, in dem das Objekt `espresense.<n>.rooms.<receiver>` Mitglied ist, andernfalls aus dem Raum, der im [Grundriss von 3D Home](#floor-plan-from-3d-home) verknüpft ist. Die Räume von ioBroker werden niemals verändert.
- **Ergebnis pro Gerät:** `devices.<id>.roomId` und `devices.<id>.roomName` (in der Sprache des Systems). **Für neue Skripte empfohlen**; `devices.<id>.room` bleibt wie immer: der nächstgelegene Knoten nach Entfernung (Empfänger-ID unterhalb von `rooms.*`), auch wenn gelernte Punkte das Gerät in einen anderen Raum setzen.
- **Mehrere Empfänger in einem Raum** zählen als ein Raum: Der nächstgelegene spricht für den Raum, und ein Wechsel zwischen ihnen ist keine Änderung des Raums. `areas.<room>.devices` und `areas.<room>.occupancy` listen die Geräte pro ioBroker-Raum auf.
- Gelernte Räume ohne Empfänger haben dieselbe Auswahl. Bereits gelernte Punkte bleiben gültig.
- Das Umbenennen eines Raums ändert `roomName` sofort. Wird ein Raum gelöscht, wird die Zuordnung als ungültig angezeigt und einmalig protokolliert.

| Raum des Geräts (gelernt oder nach Entfernung)   | `roomId`       | `roomName`                               |
| ------------------------------------------------ | -------------- | ---------------------------------------- |
| Empfänger mit ioBroker-Raum                      | `enum.rooms.…` | Name des ioBroker-Raums                  |
| Empfänger oder gelernter Raum ohne einen solchen | leer           | Name des Empfängers bzw. gelernten Raums |
| `not_home`                                       | `not_home`     | leer                                     |

Ohne jede Zuordnung funktioniert alles wie bisher.

## Nachhause kommen

Ein Telefon, das nicht mehr empfangen wird, hat entweder den Bereich verlassen oder ist nur still geworden, und eines, das empfangen wird, kann im Garten sein. Deshalb prüft der Adapter den Ausgang. Fügen Sie im Reiter _Anwesenheit_ für jede Tür, die nach draußen führt, einen **Eingang** hinzu:

- **Raum:** Aus welchem Raum führt sie nach draußen? Möglich sind ein Empfänger, ein gelernter Raum oder ein Raum von ioBroker, auch mehrere.
- **Türsensor:** dringend empfohlen, ein beliebiger Datenpunkt, der offen oder geschlossen meldet. Mehrere Eingänge können denselben Sensor verwenden.

**Verlassen:** Ein Gerät gilt etwa eine halbe Minute nach seinem letzten Empfang als abwesend, wenn

- es zuletzt im Raum eines Eingangs war (mit Türsensor: während die Tür offen war oder innerhalb einer Minute danach), oder
- der Eingang einen Türsensor hat, das Gerät bis zum Öffnen der Tür mindestens alle 10 s empfangen wurde und während die Tür offen war (höchstens eine Minute vor dem Schließen) oder innerhalb von 60 s nach dem Schließen verstummte. Der Raum, in dem es zuletzt gesehen wurde, spielt dann keine Rolle: Wer schnell geht, fällt im Flur kaum auf.

Solange es draußen noch empfangen wird, bleibt es zu Hause. Ein Gerät, das zu einem anderen Zeitpunkt verstummt, bleibt ebenfalls zu Hause, egal wie lange.

Ein Gerät, das für die _Zeit innen_ im Haus empfangen wird, hat das Haus nicht verlassen (30 s, 10 bis 600 s; im Raum des Eingangs doppelt so lang, ab dem Schließen der Tür). Erhöhen Sie den Wert, wenn Personen, die gegangen sind, häufig noch als zu Hause angezeigt werden, verringern Sie ihn, wenn Personen zu Hause als abwesend angezeigt werden. Ausnahme: Die zweite Regel oben gilt trotzdem.

**Ankommen:** Das Gerät wird empfangen, nachdem eine Tür geöffnet wurde. Bei einem Eingang ohne Sensor muss es sich in dessen Raum befinden.

**Nicht zu Hause (empfohlen):** Sobald ein Eingang eingerichtet ist, hat der Schritt _Räume einlernen_ am Ende ein Kästchen _Nicht zu Hause_. Halten Sie dort fest, wie das Gerät draußen empfangen wird: vor der Tür, in der Einfahrt, im Garten. Ohne diesen Schritt gilt ein Gerät, das dort noch empfangen wird, häufig als wieder drinnen und bleibt zu Hause. Dafür werden eingelernte Räume benötigt: mindestens zwei und mindestens einer für jeden Eingang. Es wirkt nur auf die Anwesenheit, niemals auf die Räume.

**Ich bin zu Hause (optional):** Wenn Ihr Telefon ioBroker bereits mitteilt, ob Sie zu Hause sind (z. B. über Apple Home), wählen Sie diesen Datenpunkt pro Gerät (`true` = zu Hause). Für _abwesend_ und _zu Hause_ legen Sie fest, was er bewirkt: _Akzeptieren_ = er entscheidet sofort, _Bedingung_ = beide müssen es bestätigen, _Aus_ = wird ignoriert. Standardmäßig wird nur _abwesend_ akzeptiert.

**Tasten:** `devices.<id>.setHome` und `devices.<id>.setAway` zählen gleichzeitig, was auch immer sonst gemeldet wird. Nach `setAway` kann das Gerät erst dann wieder erscheinen, nachdem es einmal vollständig verschwunden war.

Der Tab zeigt für jedes Gerät an, ob es zu Hause ist und warum.

| Grenzen                                                                                                      |                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| kein Türsensor                                                                                               | deutlich weniger zuverlässig: Ein Telefon, das in der Nähe des Eingangs verstummt, zählt als abwesend, und wer schnell hinausgeht, bleibt oft trotzdem zu Hause |
| die Tür bleibt offen und ein Telefon verstummt im Raum des Eingangs                                          | zählt als abwesend                                                                                                                                              |
| ein Telefon, das zu Hause ist, verstummt zufällig innerhalb einer Minute, nachdem eine Tür geschlossen wurde | zählt als abwesend                                                                                                                                              |
| ein Telefon wird seltener als alle 10 s empfangen (z. B. gesperrt und ruhend)                                | Verlassen wird nur bemerkt, wenn das Gerät zuvor im Raum des Eingangs gesehen wurde                                                                             |
| wird noch länger als eine Minute nach dem Schließen der Tür außerhalb empfangen                              | bleibt oft zu Hause. _Nicht zu Hause_ hilft, wenn das Gerät vorher im Raum des Eingangs bemerkt wurde, nicht aber, wenn Sie dafür zu schnell gegangen sind      |
| ein Raum eines Eingangs hat keinen Empfänger und wurde nicht eingelernt                                      | er wird nie erkannt: lernen Sie ihn ein                                                                                                                         |

Nur Geräte, die **ausgewählt** sind oder einen **ESPresense-Alias** haben (ein Eintrag unter `settings.*`, z. B. ein angemeldetes Telefon), nehmen teil. `devices.<id>.home` ist das Ergebnis, `presenceEvent` die letzte Änderung (`arrived` oder `left`). Solange ein Gerät zu Hause, aber nicht empfangen wird, bleibt sein Raum der letzte bekannte. Das Ergebnis übersteht einen Neustart des Adapters.

### Eingangsraum (Einstellungen ab 1.0)

Ohne Eingänge bleiben die Einstellungen aus 1.0 in Kraft. Zum Umstellen drücken Sie im Tab _Presence_ auf _Als Eingang übernehmen_ und speichern. Alle alten Eingangsräume und der Türkontakt werden zu einem Eingang zusammengefasst; fügen Sie für jede weitere Tür einen weiteren hinzu. Die drei Zeitangaben zählen dann nicht mehr: Ein Telefon, das innen verstummt, bleibt ohne Zeitlimit zu Hause. Bis dahin verfolgt der Adapter die Anwesenheit so (Issue #74):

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

Geräte ohne Eingangsraum erhalten keinen `home`-Zustand. `home` übersteht einen Neustart des Adapters.

## Position

Der einfache Weg ist der Schritt _Karte_ im Tab _Setup_: Wählen Sie eine Karte, tippen Sie auf die Position jedes Empfängers und geben Sie seine Höhe über dem Boden ein. Der Tab _Grundriss / Kalibrierung_ zeigt, wo sich Ihre Geräte befinden; Empfänger lassen sich dort mit _Empfänger verschieben_ versetzen.

Ohne Karte tragen Sie die Koordinaten in Metern in `rooms.<node>.positionsArray` ein, z. B. `[3.5,1.2,0.8]` (`[x,y]` wird ebenfalls akzeptiert, z = 0). Fehler von 50 cm sind bereits relevant.

Nach geführten Rundgängen oder Einzelpunkten stammt die Position aus dem dort Gelernten. Andernfalls wird sie aus den Abständen berechnet:

- Mindestens **3 Knoten** mit Koordinaten müssen eine aktuelle Entfernung zum Gerät haben (nicht älter als unseenTime).
- Werden weniger als 4 Knoten verwendet oder liegen alle Knoten (nahezu) auf gleicher Höhe (< 0,5 m Unterschied), werden nur x/y bestimmt und z ist die mittlere Knotenhöhe. Eine echte 3D-Position erfordert >= 4 Knoten, die nicht auf einer Ebene liegen.
- Gewichtete kleinste Quadrate: Nahe Knoten zählen deutlich mehr als entfernte, da kurze BLE-Entfernungen weitaus zuverlässiger sind. Das Ergebnis wird mit einem Kalman-Filter geglättet.
- `devices.<id>.position` enthält die Position als JSON `[x,y,z]` in Metern. `devices.<id>.positionQuality` ist der RMS-Residuenwert der Anpassung in Metern: `0` bedeutet, dass alle Entfernungen perfekt übereinstimmen; größere Werte bedeuten eine geringere Verlässlichkeit.

Realistische Erwartungen: Die BLE-RSSI-Positionsbestimmung erreicht in einem guten Aufbau etwa 1–2 m Genauigkeit. Mehr Knoten helfen sehr - hören 5 oder mehr Knoten ein Gerät, wird die Position deutlich stabiler. Eine gute Kalibrierung (nächster Abschnitt) ist wichtiger als alles andere. Hinter Wänden bleiben die Abstände selbst dann falsch; [gelernte Punkte](#learning-rooms-and-positions) lösen dieses Problem.

## Räume und Positionen lernen

Eine Wand lässt ein Gerät weiter entfernt erscheinen, daher ist der nächste Empfänger oft der falsche Raum, und die berechnete Position liegt meterweit daneben. Das _Muster_ der Signalstärken an allen Empfängern ist jedoch für einen Ort charakteristisch. Zeichnen Sie es an einigen bekannten Orten auf, vergleicht der Adapter das aktuelle Muster mit diesen und ermittelt daraus Raum **und** Position, auch für Räume ohne eigenen Empfänger (Bad, Ankleide).

Sie benötigen mindestens 3 Empfänger (Knoten oder NSPanels), besser 4 oder mehr. Der empfohlene Weg sind die Schritte _Räume einlernen_ und _Abschlusstest_ im Tab _Setup_: ein Rundgang von einigen Minuten pro Raum, keine Karte nötig.

- **Alle Räume:** Lernen Sie jeden Raum ein, den Sie nutzen, auch jene ohne Empfänger. Ein Gerät in einem nicht eingelernten Raum wird leicht einem Nachbarraum zugeordnet.
- **Freier Rundgang:** Gehen Sie langsam durch den gesamten Raum, auch in die Ecken. Legen Sie das Gerät ab und zu für 15 Sekunden dorthin, wo es häufig liegt, leicht gedreht, und entfernen Sie sich dann davon. Ohne Karte ist dies der einzige Weg, er verrät den Raum.
- **Geführter Rundgang** (mit Karte): Gehen Sie eine Runde ab, die auf der Karte eingezeichnet ist, und drücken Sie unterwegs die Tasten: _Runde beginnt_, _Zurück am Punkt_ und am Ende _Runden fertig_. So lernt der Adapter auch die Position. Ohne die Tasten lernt er nur den Raum, starten Sie ihn daher am Telefon.
- Die Aufzeichnung läuft im Adapter: Der Bildschirm darf sich ausschalten und die Seite darf geschlossen werden.
- Ein Rundgang pro Raum genügt für alle Geräte; nur der Abschlusstest ist für jedes Gerät einzeln nötig.

**Abschlusstest:** Der Adapter prüft in jedem Raum, ob er das Gerät findet, 45 s lang liegend und 45 s lang mitgetragen. Davor bleiben 80 s, um dorthin zu gehen und es abzulegen. Beide Teile müssen zu 80 % richtig sein. Sobald alle Räume getestet wurden, werden die gelernten Räume für das Gerät aktiviert, wenn keiner schlechter ist als mit dem nächsten Empfänger und mindestens einer besser ist. Nach einem weiteren Rundgang werden die Tests aus ihren aufgezeichneten Werten neu berechnet; Sie müssen sie nicht wiederholen. Ein weiterer Rundgang kann einen Nachbarraum verschlechtern. Die Seite nennt ihn dann; gehen Sie dort einmal erneut herum. Ein Test ist eine Stichprobe an einem Ort: Zwei Räume, deren Empfänger dicht beieinander hängen, können bestehen und dennoch an anderer Stelle verwechselt werden. Wenn weitere Rundgänge nichts bringen, versetzen oder ergänzen Sie einen Empfänger oder geben Sie beiden Räumen denselben ioBroker-Raum.

### Einzelpunkte

Nur mit Karte: Punkte an bekannten Orten verfeinern das Gelernte, vor allem die Position. Drücken Sie im Tab _Grundriss / Kalibrierung_ auf _Einzelpunkte aufzeichnen_, wählen Sie den Raum, tippen Sie auf die Stelle im Plan oder ziehen Sie die Markierung dorthin, starten Sie, bleiben Sie 30 s dort und drehen Sie sich einmal langsam um. Der Punkt wird sofort gespeichert; wiederholen oder löschen Sie ihn bei Bedarf gleich. _Prüfen_ lässt dann jeden Punkt einmal weg und vergleicht ihn mit den übrigen.

**Komplexe Räume ohne direkte Sichtverbindung benötigen unter Umständen mehr Punkte**: L-förmige Räume, durch Möbel unterteilte Räume und Stellen, an denen ein Empfänger nur von der Seite oder durch ein Hindernis hindurch sichtbar ist. Ein flach an der Wand montiertes Panel empfängt beispielsweise unter einem steilen Winkel deutlich schlechter, und Schalter oder Schränke in der Nähe schirmen zusätzlich ab. Dort ändern sich die Signale auf einen Meter Entfernung stark.

**Farben der Räume:** Grün: in 80 % oder mehr der Fälle erkannt, Gelb: 60 bis 79 %, Rot: weniger. Nach dem finalen Test zählt dessen Ergebnis, und zwar das schwächere aus Liegend- und Getragen-Messung. Davor lässt der Adapter jeden gelernten Punkt und jede Stelle eines Durchgangs einmal aus und sucht sie mit den übrigen; ein Raum mit weniger als 10 solchen Prüfungen erhält noch keine Farbe. Ein Warnzeichen an einem Punkt bedeutet, dass dessen Stelle ohne ihn für einen anderen Raum gehalten würde. Die Farben dienen nur der Information, die Erkennung verwendet sie nicht.

Tippen Sie auf einen gelernten Punkt, um ihn anzusehen, zu löschen oder neu aufzunehmen. Während des Lernens halten und ziehen Sie einen Punkt, um ihn zu verschieben. Seine Werte bleiben erhalten, verschieben Sie ihn daher nur an die Stelle, an der Sie beim Aufnehmen tatsächlich gestanden haben. Mit einem Grundriss aus home3d zeigt die Markierung ihren Abstand zu den nächstgelegenen Wänden an (Flächen, Türen zählen als Wand), sodass sich Stellen mit einem Maßband ausmessen lassen. Räume ohne Empfänger können umbenannt werden; ihre ID unter `rooms.*` bleibt bestehen.

Es ist wichtig, wie das Gerät liegt: Wenn es jedes Mal anders liegt (Schreibtisch, Sofa), drehen Sie es beim Aufnehmen einmal langsam vollständig herum. In einer Dockingstation oder Halterung lassen Sie es, wie es ist. Warum das so ist und wie der Vergleich funktioniert, erfahren Sie unter [Hintergrund](#background-learning).

**Höhe eines Punktes:** Ein gelernter Punkt kann eine Höhe über dem Boden haben (Boden, Sitz, Tisch oder ein beliebiger Wert). Bei Möbeln aus einem home3d-Grundriss ist die Höhe des Möbelstücks voreingestellt. Dieselbe Stelle in einer anderen Höhe ist ein anderer Punkt: Das Muster der Signale unterscheidet sich. Wenn die Punkte hinter einer Position ihre Höhe kennen, wird diese zur Höhe in `position` und `positionHome3d`.

**Durchgänge im Detail:** Ein Durchgang zeichnet jede einzelne Meldung aller Empfänger auf, während das Gerät durch einen Raum getragen wird. Während eines Durchgangs melden die NSPanels alle 500 ms, die ESPresense-Knoten ebenfalls, sofern ein Tuning-Profil gewählt ist; danach kehrt die normale Frequenz zurück.

- _Geführter Durchgang:_ Tippen Sie auf einem Bild zuerst auf den Startpunkt und danach auf die Ecken Ihres Rundgangs. Bei einem Grundriss aus 3D Home wählen Sie als Start einen gelernten Punkt oder eine beliebige Stelle des Raums; der Adapter schlägt eine Route entlang der Wände vor, 45 cm von ihnen und von großen Möbelstücken entfernt; an engen Stellen kommt er näher heran. Möbelstücke ab 1 m² (Bett, Tisch, Sofa) und alles, was höher als 1 m ist, werden umgangen, über kleine und niedrige Gegenstände hinweg, soweit der Arm reicht. Der Adapter kennt nur, was in home3d eingezeichnet ist. Passen Sie die Route im Grundriss an (tippen, um einen Wegpunkt hinzuzufügen, auf eine Linie tippen, um einen einzufügen, ziehen, um zu verschieben). Die Route beschreibt den Weg des Geräts, nicht Ihren eigenen: Führen Sie es auch dort entlang, wo Sie sich nur darüberbeugen, z. B. über das Bett. Sie wird für den Raum gespeichert. Dann gilt: Das Gerät liegt 10 s auf dem Punkt, folgen Sie der Route und legen Sie es 10 s zurück, in der anderen Richtung ebenso, danach bewegen Sie sich frei. Halten Sie während eines Rundgangs eine ähnliche Höhe ein (sie wird vor dem Start abgefragt), außer unter schrägen Decken.
- Während ein Durchgang läuft, markiert ein Tippen in den Grundriss, wo sich das Gerät gerade befindet.

Durchgänge dauern bis zu 30 Minuten und werden als je eine Datei in den Dateien der Instanz gespeichert (`learning/walks/<id>.json`, bis zu 200). Jeder Durchgang wird in Stellen von 5 s aufgeteilt, mit denen Räume und Positionen zusätzlich zu den gelernten Punkten verglichen werden. Oberhalb von 5000 Stellen werden diejenigen weggelassen, die sich um weniger als 3 dB unterscheiden. Geführte Rundgänge mit der Schaltfläche _Zurück am Punkt_ bestimmen ebenfalls die Position, ebenso Tipper in den Grundriss; alles andere bestimmt nur den Raum.

Punkte und Durchgänge sind Teil des ioBroker-Backups (die Punkte in `learning/points.json`). Lernen Sie einen Raum neu an, wenn ein Empfänger versetzt wurde oder Möbel sich stark verändert haben. Erhält ein Knoten einen neuen Namen, lernen Sie seinen Raum neu an; umbenannte NSPanels werden automatisch übernommen.

### Grundriss aus 3D Home

Wenn Sie Ihre Wohnung im Adapter [home3d](https://github.com/psychoschurik/ioBroker.home3d) (3D Home) gezeichnet haben, wählen Sie im Reiter _Setup_, Schritt _Karte_, die Karte _3D Home: ..._. Hat noch kein Empfänger eine Stelle, ist der Grundriss sofort bereit: Tippen Sie auf die Stelle jedes Empfängers. Andernfalls ziehen Sie den Grundriss (oder geben Sie seine untere linke Ecke ein, drehen Sie ihn um 90°), bis Wände und Empfänger zusammenpassen, und bestätigen Sie dann mit _Fixieren_. Die Stellen der Empfänger bleiben unverändert.

- Der Schritt _Räume lernen_ bietet die Räume des Grundrisses an; diejenigen unter 1,5 m² werden gesondert aufgeführt. Ein Empfänger mit demselben Namen oder einer Aufhängung im Raum gehört zu diesem Raum.
- Geeignete Stellen für die Punkte werden angezeigt, und der Raum eines Punktes ergibt sich aus seiner Stelle.
- Die berechnete Position bleibt innerhalb der Umrisse des erkannten Raums, auch wenn der Raum L-förmig ist.
- `devices.<id>.positionHome3d` enthält die Position in Metern in den Koordinaten von 3D Home (z nach unten), sodass sie dort ohne Umrechnung angezeigt werden kann: `{"x":3.42,"y":3.9,"z":-1.85,"reference":"home3d.0/default/main"}`. `reference` nennt Instanz, Projekt und Grundriss, zu denen die Koordinaten gehören, `y` ist die Höhe: die des Bodens (`elevation` in 3D Home) zuzüglich des z-Werts von `position`. Der Raum ist `devices.<id>.roomId`, dieselbe ID wie `area_id` in 3D Home.
- Wird der Grundriss in 3D Home erweitert, bleibt der übrige Teil dort, wo er ist, sein Ursprung ist der Fixpunkt.
- Änderungen in 3D Home werden sofort übernommen; der Grundriss wird beim Start des Adapters und jedes Mal eingelesen, wenn sich seine Datei ändert.
- Wird eine Wand in 3D Home korrigiert, wandern die Empfänger und gelernten Punkte neben ihr mit: Sie hängen weiterhin dort, wo sie hingen, nur die Zeichnung war falsch. Wände werden über ihre Lage erkannt, nicht über IDs. Es spielt daher keine Rolle, ob Räume andere IDs bekommen, geteilt werden oder zusätzliche Ecken erhalten. Ein Empfänger an der Wand wandert bis zur Wand mit, einer in der Raummitte entsprechend weniger. Beim Verschieben des Plans im Reiter _Grundriss_ bewegt sich nichts, dadurch wird der Plan an den Empfängern ausgerichtet.
- Beim Vergleich werden alle Stellen der Räume berücksichtigt, nicht nur die gelernten Punkte. Zwischen und neben den Punkten werden die Signale geschätzt; ein Raum ist so wahrscheinlich wie alle seine Stellen zusammen. Auch Räume, die Sie angelegt, aber nicht eingelernt haben, werden erkannt. Dies ist aktiv, sobald der Plan festgelegt ist. Schalten Sie _Positionen zwischen gelernten Punkten schätzen_ aus (Schaltfläche _Wände und Möbel_ neben dem Plan), um nur mit den gelernten Punkten zu vergleichen.

**Mehrere Etagen:** Alle Etagen des Plans mit Räumen werden übernommen; sie liegen wie in 3D Home übereinander. Gibt es mehr als eine, zeigt eine Auswahl über jeder Ansicht jeweils eine Etage mit der Anzahl der Geräte auf ihr an.

- Wählen Sie die Etage jedes Empfängers in der Tabelle der Knoten aus. Bis dahin hängt er auf der Etage, mit der der Plan platziert wurde (bei einem neuen Plan die Etage auf Nullniveau). Wird ein Empfänger auf eine andere Etage verschoben, bleibt der eingelernte Raum, für den er stand, mit allen seinen Punkten erhalten.
- Alle Höhen (z) werden für Empfänger und Geräte ab dem Boden der Etage gemessen. Nur `positionHome3d` enthält die Höhe der Etage.
- Die Etage eines Geräts ist die seines Raums; es hat dafür keinen eigenen Zustand. Bei der Bestimmung zählen alle Empfänger auf allen Etagen. Ein Empfänger pro Etage reicht meist aus, um die Etagen zu unterscheiden, auch wenn dort nichts eingelernt wurde: Das Gerät befindet sich dann im Raum des Empfängers. Um die Räume einer Etage voneinander zu unterscheiden, hängen Sie dort mehr Empfänger auf und lernen Punkte ein. Hängen Sie die Empfänger einer Etage tief (etwa 1 m): Direkt unter der Decke hören sie die Geräte darüber nahezu genauso gut.

3D Home wird nur gelesen; Änderungen dort werden sofort übernommen. Das Dateiformat ist intern für diesen Adapter: Kann es nicht gelesen werden, bleibt der letzte gültige Plan in Verwendung und das Protokoll nennt den Grund. Ohne 3D Home funktioniert alles wie bisher.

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

| Zustand          | Bedeutung                                                                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `absorption`     | Pfadverlust-Exponent (siehe oben)                                                                                                                                       |
| `rx_offset_rssi` | Empfängerversatz in dB (ESPresense v5). `rx_adj_rssi` ist die veraltete v4-Einstellung und hier nur lesbar.                                                             |
| `ref_rssi`       | RSSI\@1m, das für Geräte verwendet wird, die keinen eigenen Wert senden                                                                                                 |
| `tx_ref_rssi`    | RSSI\@1m, den der Knoten selbst ankündigt (wird verwendet, wenn Knoten einander messen)                                                                                 |
| `forget_ms`      | Zeit, nach der ein Knoten ein nicht mehr empfangenes Gerät vergisst                                                                                                     |
| `max_distance`   | Maximale Entfernung, die der Knoten meldet (ESPresense-Seite), `0` = aus. Bei eingelernten Räumen siehe [Räume und Positionen einlernen](#learning-rooms-and-positions) |

Ein Knoten, der nicht mehr existiert (umbenannt oder abgebaut), bleibt im Adapter, weil der MQTT-Broker seine letzten Nachrichten behält. Solange er offline ist, entfernt die Mülltonnen-Schaltfläche in der Empfängertabelle des Grundrisses ihn: seine gespeicherten Nachrichten auf dem Broker, seine Zustände und die Einstellungen seines eigenen Beacons. Eingelernte Punkte und Wege bleiben erhalten; ein eingelernter Raum, der welche hat, besteht als Raum ohne Empfänger weiter. Meldet sich der Knoten erneut, wird er wie üblich angelegt.

### RSSI\@1m pro Gerät

`settings.<id>.config.rssi_at_1m` ist das eigene rssi\@1m-Override des Geräts in ESPresense. Das Schreiben veröffentlicht `espresense/settings/<id>/config` (retained) mit `rssi@1m`; `0` oder ein leerer Wert entfernt das Override, sodass wieder der Standardwert des Knotens verwendet wird. Dies funktioniert nur für Geräte, für die ESPresense einen Einstellungseintrag veröffentlicht hat (`settings.<id>` existiert, z. B. nach dem Anmelden oder Vergeben eines Alias für das Gerät in ESPresense).

### Kalibrierungsschaltfläche `calibrate2m`

Wählen Sie im Reiter _Grundriss_ ein Gerät aus und drücken Sie _2 m kalibrieren_: Ein Fenster zeigt den Countdown, die Anzahl der Werte und das Ergebnis oder den Grund eines Fehlschlags. Bei NSPanels können Sie auswählen, was korrigiert wird:

- **das Gerät** (`rssi@1m`): wie laut es ist. Wirkt sich auf alle Empfänger aus, daher nur einmal pro Gerät durchführen.
- **das Panel** (`rx_offset_rssi`): wie gut es empfängt. Wirkt sich nur auf dieses Panel aus und gleicht Unterschiede zwischen Panels aus. Korrigieren Sie zuerst das Gerät an einem Panel, dann den Versatz der übrigen.

Für jedes Gerät und jeden Knoten gibt es außerdem eine Schaltfläche `devices.<id>.<node>.calibrate2m`, die das Gerät korrigiert:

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

iPhones und Apple Watches verwenden zufällige, wechselnde MAC-Adressen. Ohne weitere Einrichtung erscheinen sie daher als Strom neuer unbekannter Geräte. Melden Sie sie in ESPresense an (der Knoten lernt den IRK des Geräts) und vergeben Sie einen Namen; danach werden sie mit einer stabilen ID wie `phone:<name>` gemeldet und erscheinen unter `devices.<id>`. Siehe die ESPresense-Anleitungen [Apple](https://espresense.com/apple/) und [Geräte anmelden](https://espresense.com/guides/enrolling-devices/). Wählen Sie das Gerät dann im Reiter _Einrichtung_, Schritt _Geräte_, aus.

## NSPanels als Empfänger

Dieser Teil ist optional und nur für diejenigen gedacht, die ohnehin NSPanels besitzen; der Adapter benötigt sie nicht. Der Reiter _NSPanels_ wird nur angezeigt, wenn der Adapter nspanel-lovelace-ui installiert ist oder wenn [Empfänger mit eigener Firmware](#protocol-for-receivers-with-their-own-firmware) im Reiter _Erweitert_ eingeschaltet sind.

Die Panels benötigen eine spezielle Tasmota-Firmware mit dem BLE-Treiber. Wenn Sie diese nutzen möchten, fragen Sie ticaki danach, z. B. im [Forenthread](https://forum.iobroker.net/topic/71189/test-adapter-espresense).

NSPanels mit einem Tasmota-Image mit BLE-Treiber (`nlui-ble`) können neben oder anstelle zusätzlicher ESPresense-Knoten als Empfänger verwendet werden. Jedes Panel wird zu einem Raum. Die Panels liefern nur Rohwerte; der Adapter erkennt die Geräte und berechnet die Entfernung, mit denselben Geräte-IDs wie bei den ESPresense-Knoten. Dies ist eine zweite, optionale MQTT-Verbindung (Reiter _NSPanels_, standardmäßig aus). Die erste Verbindung bleibt erforderlich; die Geräteliste und die Schlüssel angemeldeter Telefone stammen von dort.

1. Aktivieren Sie _Mit den NSPanels verbinden_ und speichern Sie. Drücken Sie in den Einstellungen des NSPanel-Adapters die Schaltfläche für den MQTT-Zugang, wählen Sie dann hier die Instanz aus, drücken Sie _Zugang abrufen_ und **speichern** (das Passwort wird nur einmal übertragen). Bei einem externen Broker oder einem älteren NSPanel-Adapter geben Sie die Daten von Hand ein. Der interne Broker verwendet ein selbstsigniertes Zertifikat: Schalten Sie _Zertifikat prüfen_ aus.
2. Schalten Sie den BLE-Scanner ein und speichern Sie. Bis dahin hört der Adapter nur zu. Kein anderes Programm darf gleichzeitig den Scanner der Panels steuern.
3. Es werden nur die im Reiter _Einrichtung_ ausgewählten Geräte gemeldet, alles andere wird auf dem Panel gefiltert. **Ohne Auswahl melden die Panels nichts** (anders als ESPresense-Knoten). _Geräte suchen_ zeigt alles, was die Panels erkennen, für 5 Minuten, mit dem stärksten Signal zuerst; markieren Sie die Geräte, übernehmen Sie sie und speichern Sie. Einträge mit der Markierung _nicht eindeutig_ ändern sich oder werden von vielen Geräten geteilt.
4. Optional: Raumnamen. Ohne Eintrag wird der Name des Panels verwendet. Ein Raum darf nicht den Namen eines echten Knotens tragen.

Wenn der Scanner eingeschaltet ist, senden die Panels außerdem alle 30 Sekunden ein BLE-Signal (Einstellung _Panels senden selbst ein BLE-Signal_, 0 = aus; die Firmware des Panels muss dies unterstützen). Knoten und Panels empfangen es, und ein Panel erscheint als `devices.node_<panel room>.<receiver>`. Panels melden außerdem, welche ESPresense-Knoten sie empfangen (`devices.node_<node>.<panel room>`). Für alle Verbindungen zwischen Empfängern, also auch zwischen Knoten, schreibt der Adapter einmal pro Stunde `rssiHour` (dBm ohne Empfänger-Offset, Mittelwert des mittleren Viertels der Messwerte) und `rssiHourCount`; Stunden mit weniger als 40 Messwerten werden übersprungen. Langsame Änderungen zeigen zum Beispiel Luftfeuchtigkeit oder verschobene Möbel.

Zum Beenden schalten Sie den Scanner aus und speichern **bevor** Sie die Verbindung deaktivieren oder die Instanz löschen, da die Panels sonst weiter scannen.

`rooms.<panel>.*` eines Panels enthält nur Zustände, die eine Wirkung haben: `absorption` (Standard 2,7), `rx_offset_rssi` (Standard 0, Empfang hinter dem Display), `max_distance` (Standard 0 = aus), `max_distance_ioBroker`, `positionsArray`, Status und Telemetrie. Die Kalibrierung mit `calibrate2m` funktioniert wie bei Knoten. `global.*`-Befehle erreichen Panels nicht.

Nach einem Ausfall eines Panels oder seines Brokers (z. B. einem Neustart des NSPanel-Adapters) bleiben die letzten Werte 60 s gültig. Die Log-Stufe _debug_ zeigt für jedes Gerät, welche ID, Distanz und Raum gewählt wurden und warum; Schlüssel werden niemals protokolliert.

| Zustand                                         | Beschreibung                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `info.scannerConnection`                        | Verbunden mit dem MQTT-Broker der Panels (`info.panelConnection` bis 2.1)                                    |
| `scanners.epoch`                                | Nummer der zuletzt an die Panels gesendeten Konfiguration                                                    |
| `scanners.<mac>.name`, `room`, `ip`, `firmware` | Panel und sein Raum                                                                                          |
| `scanners.<mac>.online`, `scanning`             | Panel meldet sich / BLE-Scanner läuft                                                                        |
| `scanners.<mac>.configConfirmed`                | Das Panel verwendet die Konfiguration dieses Adapters; `false` seit Minuten: ein anderes Programm steuert es |
| `scanners.<mac>.scannerRequested`               | Der Scanner wurde von diesem Adapter eingeschaltet                                                           |
| `scanners.<mac>.lost`                           | BLE-Pakete verloren seit dem letzten Bericht                                                                 |

Bis Version 2.1 wurden diese Zustände `panels.*` genannt. Der Adapter übernimmt, was er benötigt, und entfernt die alten. Geräte mit eigener Firmware (siehe [das Protokoll](#protocol-for-receivers-with-their-own-firmware)) erscheinen hier ebenfalls.

## Widget für vis und vis-2

Das Widget _Gerätekarte_ (Widget-Set `espresense`) zeigt die Karte des Reiters _Grundriss_ in einer Ansicht von vis oder vis-2: das Bild oder den Plan von home3d mit den Geräten an ihren Orten. Empfänger werden nicht angezeigt. Angezeigt werden die Geräte mit einem Symbol, also diejenigen, die in den Einstellungen ausgewählt wurden, mit denselben Symbolen, Farben und Namen.

![Zwei Widgets in einer Ansicht: mit der Auswahl der Etage sowie fest auf eine Etage eingestellt, mit Möbeln und dunklen Farben](../../../en/adapterref/iobroker.espresense/img/widget-map.png)

_Links: die Auswahl der Etage mit der Anzahl der Geräte je Etage. Rechts: ein zweites Widget, fest auf eine Etage eingestellt, nur ein Gerät, mit Möbeln und dunklen Farben._

Bei einem Plan mit mehreren Etagen wird eine davon angezeigt; Schaltflächen über der Karte wählen eine andere aus und zeigen an, wie viele Geräte sich auf jeder Etage befinden. Ein Gerät, dessen Etage nicht bekannt ist, wird auf allen Etagen angezeigt.

| Attribut                     | Bedeutung                                                                                                                  |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Beispiel                     | Nummer der Adapter-Instanz, `0` für `espresense.0`                                                                         |
| Etage                        | Name der Etage, die zuerst angezeigt wird; leer: die Basisetage des Plans                                                  |
| Etage auswählen              | Schaltflächen für die Etagen anzeigen. Ohne sie bleibt das Widget auf der oben genannten Etage, z. B. ein Widget pro Etage |
| Nur diese Geräte             | Namen der anzuzeigenden Geräte, durch Komma getrennt; leer: alle                                                           |
| Namen der Räume / der Geräte | Beschriftungen in der Karte                                                                                                |
| Möbel                        | Umrisse der Möbel aus home3d                                                                                               |
| Dunkle Farben                | für einen dunklen Hintergrund; der Hintergrund selbst wird mit den CSS-Einstellungen des Widgets festgelegt                |

![Das Widget im Editor von vis-2 mit seinen Attributen](../../../en/adapterref/iobroker.espresense/img/widget-editor.png)

_Das Widget im Editor von vis-2: Widget-Set `espresense` in der Palette, die Attribute rechts. In vis 1 sieht es genauso aus._

Das Widget fragt den Adapter alle 2 Sekunden ab, solange seine Ansicht sichtbar ist; es benötigt keine Datenpunkte. Der Benutzer von vis benötigt daher das Recht, Nachrichten zu senden (`sendTo`), was der Standard ist. Nach der Installation oder Aktualisierung des Adapters werden vis und vis-2 neu gestartet, um das Widget zu übernehmen; fehlt es, führen Sie `iobroker upload vis` oder `iobroker upload vis-2` aus.

## Staaten

`<id>` ist die ESPresense-Geräte-ID und `<node>` der Node- (Raum-) Name; Zeichen, die in ioBroker-IDs nicht erlaubt sind, werden ersetzt.

### `devices.<id>.*`

| Zustand              | Typ                            | Einheit | Beschreibbar | Beschreibung                                                                                                                                                                                                                                                                         |
| -------------------- | ------------------------------ | ------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `presense`           | boolescher Wert                |         | –            | `true`, solange mindestens ein Node das Gerät meldet (innerhalb von `max_distance_ioBroker`, falls gesetzt); wird nach unseenTime auf `false` zurückgesetzt. Rolle `sensor.presence`, aus Kompatibilitätsgründen beibehalten - verwenden Sie für neue Einrichtungen `room` / `home`. |
| `room`               | Zeichenkette                   |         | –            | Nächstgelegenes Gerät (ESPresense-Knoten oder NSPanel) nach Distanz, dessen ID darunter steht `rooms.*`, oder `not_home`; wie in 1.0, auch mit gelernten Punkten. Der Raum des Geräts steht in `roomId`/`roomName`                                                                   |
| `roomId`             | Zeichenkette                   |         | –            | Aktueller [ioBroker-Raum](#rooms-of-iobroker) (`enum.rooms.…`), `not_home`, oder leer, wenn der Raum keinen hat. Empfohlen                                                                                                                                                           |
| `roomName`           | Zeichenkette                   |         | –            | Name des aktuellen Raums in der Systemsprache; leer, wenn `not_home`. Empfohlen                                                                                                                                                                                                      |
| `roomDistance`       | Nummer                         | M       | –            | Entfernung zum Node des aktuellen Raums (wird bei Raumwechsel oder Änderung >= 0,2 m aktualisiert)                                                                                                                                                                                   |
| `home`               | boolescher Wert                |         | –            | [Zuhause](#coming-home) (nur mit Eingang oder Eingangsraum). Für Anwesenheit empfohlen                                                                                                                                                                                               |
| `setHome`, `setAway` | boolescher Wert (Schaltfläche) |         | Ja           | Gerät von Hand auf zuhause oder abwesend setzen (nur mit Eingang)                                                                                                                                                                                                                    |
| `presenceEvent`      | Zeichenkette                   |         | –            | Letztes Anwesenheitsereignis: `arrived` oder `left` (nur mit Eingang oder Eingangsraum)                                                                                                                                                                                              |
| `position`           | Array (JSON)                   | M       | –            | Position `[x,y,z]` (behält den letzten Wert, wenn das Gerät weg ist oder sich in einem Raum befindet, der nicht auf der Karte ist; `positionQuality` = `-100` bedeutet keine Position)                                                                                               |
| `positionHome3d`     | Zeichenkette (JSON)            | M       | –            | Position im Adapter home3d: `{"x":3.42,"y":3.9,"z":-1.85,"reference":"home3d.0/default/main"}`. Nur mit einem festen [Grundriss aus 3D Home](#floor-plan-from-3d-home). Behält den letzten Wert, wenn das Gerät weg ist: prüfen Sie `roomId` auf `not_home`                          |
| `positionQuality`    | Nummer                         | M       | –            | RMS-Residuum der Positionsanpassung: 0 = perfekt, größer = weniger zuverlässig, `-100` = keine Position. Mit gelernten Punkten: erwarteter Fehler in Metern                                                                                                                          |

### `devices.<id>.<node>.*` (ein Kanal pro Node, der das Gerät empfängt)

Standardmäßig werden `distance`, `distanceConverted`, `rssi`, `rawRssi`, `rssiVar`, `var` und `int` nur alle 10 Minuten geschrieben; der Adapter selbst rechnet immer mit jeder Meldung. Reiter _Erweitert_, _Die einzelnen Werte je Empfänger schreiben_: _Aktuell_ (nach einer Änderung von 2 dB oder 20 %, höchstens alle 4 Sekunden), _Von Zeit zu Zeit_ (Standard) oder _Aus_ (diese Zustände werden entfernt).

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

| Zustand                                                                                                                                 | Typ                            | Einheit        | Beschreibbar | Beschreibung                                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | -------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `status`                                                                                                                                | Zeichenkette                   |                | –            | Node-Status (`online` / `offline`)                                                                                                                                                                       |
| `unreach`                                                                                                                               | boolescher Wert                |                | –            | Der Empfänger ist nicht erreichbar: Er wird als offline gemeldet, oder seit 5 Minuten wurde nichts von ihm gehört. ESPresense-Knoten und NSPanels; wird auch beim Empfänger in der Objektliste angezeigt |
| `restart`                                                                                                                               | boolescher Wert (Schaltfläche) |                | Ja           | Node neu starten                                                                                                                                                                                         |
| `positionsArray`                                                                                                                        | Array (JSON)                   | M              | Ja           | Node-Koordinaten `[x,y,z]` für die Positionsberechnung (nur Adapter)                                                                                                                                     |
| `max_distance_ioBroker`                                                                                                                 | Nummer                         | M              | Ja           | Reichweitenbegrenzung innerhalb des Adapters für die Raumzuordnung und `presense`; `-1` = aus (nur Adapter)                                                                                              |
| `roomEnum`                                                                                                                              | Zeichenkette                   |                | Ja           | [ioBroker-Raum](#rooms-of-iobroker) dieses Empfängers (`enum.rooms.…`), leer = keiner (nur Adapter)                                                                                                      |
| `devices`                                                                                                                               | Array (JSON)                   |                | –            | IDs der Geräte, die sich aktuell in diesem Raum befinden                                                                                                                                                 |
| `occupancy`                                                                                                                             | Nummer                         |                | –            | Anzahl der Geräte in diesem Raum                                                                                                                                                                         |
| `absorption`                                                                                                                            | Nummer                         |                | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                                                               |
| `rx_offset_rssi`                                                                                                                        | Nummer                         | dB             | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                                                               |
| `ref_rssi`                                                                                                                              | Nummer                         | dBm            | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                                                               |
| `tx_ref_rssi`                                                                                                                           | Nummer                         | dB             | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                                                               |
| `forget_ms`                                                                                                                             | Nummer                         | MS             | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                                                               |
| `max_distance`                                                                                                                          | Nummer                         | M              | Ja           | Siehe [Node-Einstellungen](#node-settings)                                                                                                                                                               |
| `skip_distance`                                                                                                                         | Nummer                         | M              | Ja           | Früher melden, wenn sich ein Gerät um mehr als diesen Wert bewegt (0-10)                                                                                                                                 |
| `skip_ms`                                                                                                                               | Nummer                         | MS             | Ja           | Meldung überspringen, wenn die letzte Meldung jünger als dieser Wert ist (0-3000000)                                                                                                                     |
| `max_divisor`                                                                                                                           | Nummer                         |                | Ja           | Maximaler Divisor für das Meldeintervall (2-10)                                                                                                                                                          |
| `rssi_window_ms`                                                                                                                        | Nummer                         | MS             | Ja           | Glättungsfenster für RSSI (100-60000); kleinere Werte reagieren schneller, sind aber verrauschter                                                                                                        |
| `include`, `exclude`                                                                                                                    | Zeichenkette                   |                | Ja           | Nur bzw. niemals diese Geräte-ID-Präfixe veröffentlichen (durch Leerzeichen getrennt)                                                                                                                    |
| `known_macs`, `known_irks`                                                                                                              | Zeichenkette                   |                | Ja           | Stabile IDs für feste MACs / Apple-IRKs (durch Leerzeichen getrennt)                                                                                                                                     |
| `query`, `requery_ms`                                                                                                                   | Zeichenkette / Zahl            | – / ms         | Ja           | Diese Geräte-ID-Präfixe aktiv abfragen (z. B. `flora:`), Abfrageintervall in ms (30000-3600000)                                                                                                          |
| `count_ids`, `count_enter`, `count_exit`, `count_ms`                                                                                    | Zeichenkette / Zahl            | – / m / m / ms | Ja           | Gerätezählung (`telemetry.count`): ID-Präfixe, Start-/Stopp-Entfernung, maximales Alter                                                                                                                  |
| `name`                                                                                                                                  | Zeichenkette                   |                | Ja           | Raumname des Nodes. Beim Schreiben wird der Node umbenannt (wirksam nach einem Neustart; leer = MAC). Der Node erscheint danach unter einer neuen `rooms.<name>`                                         |
| `enroll`                                                                                                                                | Zeichenkette                   |                | Ja           | Starten Sie die BLE-Registrierung (2 Min.): `id\|name`, `name` oder `PRESS`. Siehe die ESPresense-Anleitung zu Apple                                                                                     |
| `cancelEnroll`                                                                                                                          | boolescher Wert (Schaltfläche) |                | Ja           | Registrierung beenden                                                                                                                                                                                    |
| `update`                                                                                                                                | Zeichenkette                   |                | Ja           | Firmware-Update: eine `http(s)://`-URL oder z. B. `PRESS` für die integrierte Release-URL. Der Node wird neu gestartet. Leere Werte werden ignoriert                                                     |
| `arduino_ota`, `auto_update`, `prerelease`                                                                                              | boolescher Wert                |                | Ja           | Optionen für das ESPresense-Firmware-Update (gesendet als `ON`/`OFF`)                                                                                                                                    |
| `update_error`                                                                                                                          | Zeichenkette                   |                | –            | Letzter Fehler beim Firmware-Update                                                                                                                                                                      |
| `input_<n>`                                                                                                                             | boolescher Wert                |                | –            | Am Node konfigurierte Eingänge (Bewegungsmelder, Taster, Schalter)                                                                                                                                       |
| `output_<n>`                                                                                                                            | boolescher Wert                |                | Ja           | Am Node konfigurierte Ausgänge (Relais) (gesendet als `ON`/`OFF`)                                                                                                                                        |
| `led_<n>.*`                                                                                                                             |                                |                | Ja           | Über MQTT gesteuerte LEDs: `state`, `brightness` (0-255), `color.r/g/b`; Schreiben sendet einen JSON-Befehl an `led_<n>/set`                                                                             |
| `power`, `energy`, `voltage`, `current`                                                                                                 | Nummer                         | W, kWh, V, A   | –            | Energiezähler, falls konfiguriert                                                                                                                                                                        |
| `temperature`, `humidity`, `co2`, `tvoc`, `*_temperature`, `*_humidity`, `*_pressure`, `*_lux`, `ds18b20_temperature_<n>`, `raw_weight` | Nummer                         |                | –            | Sensoren des Knotens (AHTX0, BME280, BMP180/280, SCD30, BH1750, TSL2561, DS18B20, HX711 …)                                                                                                               |
| `rx_adj_rssi`                                                                                                                           | Nummer                         | dB             | –            | Veraltete Einstellung aus v4 (verwenden Sie `rx_offset_rssi`)                                                                                                                                            |
| `motion`, `switch`, `button`, `button_1`, `*_timeout`                                                                                   |                                |                | –            | Nur ESPresense v4 (v5 verwendet `input_<n>`)                                                                                                                                                             |
| `telemetry.*`                                                                                                                           |                                |                | –            | Telemetrie des Knotens: `ip`, `uptime`, `firm`, `rssi`, `ver`, `count`, `adverts`, `seen`, `reported`, `freeHeap`, `maxHeap`, `scanStack`, `loopStack`, `bleStack`                                       |

Ein [gelernter Raum](#learning-rooms-and-positions) ohne Empfänger hat nur `roomEnum`, `devices` und `occupancy`.

### `areas.<room>.*`

Ein Kanal pro verwendetem [ioBroker-Raum](#rooms-of-iobroker); Punkte in verschachtelten IDs werden durch `-` ersetzt: `devices` (JSON-Array) und `occupancy` (Zahl) aller seiner Empfänger zusammen.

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

**Funktioniert es mit gewöhnlichen ESP32-Boards, oder brauche ich NSPanels?**
Gewöhnliche ESP32-Boards mit der Firmware ESPresense sind der Normalfall und für alles ausreichend. NSPanels sind nur eine zusätzliche Art von Empfängern für diejenigen, die sie besitzen.

**Alle Distanzen sind zu kurz (oder zu lang).** Der rssi\@1m des Geräts stimmt nicht. Verwenden Sie `calibrate2m` (oder setzen Sie `settings.<id>.config.rssi_at_1m`). Wenn die Distanzen bei 2 m stimmen, aber weiter entfernt falsch sind, passen Sie `absorption` an. Wenn nur ein Knoten abweicht, verwenden Sie dessen `rx_offset_rssi`.

**Geräte werden im falschen Raum oder an falscher Position angezeigt, obwohl alles kalibriert ist.**
Wände. [Räume einlernen](#learning-rooms-and-positions).

**Die abschließende Prüfung passt, aber der Raum ist noch falsch oder wechselt verspätet.**
Ein Wechsel dauert etwa 15 s, zwischen Räumen, die ähnlich empfangen werden, bis zu einer Minute oder mehr. Die Prüfung ist eine Stichprobe an einem Ort. Gehen Sie in beiden Räumen erneut umher; hilft das nicht, versetzen Sie einen Empfänger, fügen Sie einen hinzu oder geben Sie beiden Räumen denselben ioBroker-Raum.

**Geräte wechseln ständig zwischen zwei Räumen.**
[Räume einlernen](#learning-rooms-and-positions). Ohne das: _Hysterese_ und/oder _Mindestzeit vor dem Raumwechsel_ erhöhen, das Gerät kalibrieren und `max_distance_ioBroker` für Knoten setzen, die durch Wände "sehen". Mehr Knoten helfen am meisten.

**Ein Gerät zeigt `not_home`, obwohl es anwesend ist.**
Das Gerät sendet zu selten oder ein Knoten verpasst es. Erhöhen Sie _unseenTime_ (die Raumzuordnung wartet immer mindestens 30 s). Bei einem [Eingang](#coming-home) bleibt ein Gerät, das nur innen verstummt, zuhause.

**Ein Gerät bleibt zu Hause, obwohl ich weggegangen bin.**
Der Tab _Presence_ zeigt den Grund. Fügen Sie einen Türsensor am Eingang hinzu, lernen Sie den Raum des Eingangs an und erfassen Sie [_Nicht zu Hause_](#coming-home) vor der Tür.

**Es erscheinen viele unbekannte Geräte.**
Dabei handelt es sich um zufällige bzw. wechselnde MAC-Adressen von Telefonen, Fernsehern, Headsets usw. Wählen Sie im Tab _Setup_, Schritt _Devices_, die gewünschten Geräte aus (danach werden nur diese verarbeitet) und/oder verwenden Sie die Einstellungen `include`/`exclude`/`query` von ESPresense.

**Hohe CPU- oder Systemlast.**
Wählen Sie im Tab _Advanced_ das Profil _Calm_ und belassen Sie _Write the single values per receiver_ auf _Now and then_ oder _Off_. Wählen Sie Ihre Geräte aus und begrenzen Sie, was die Nodes melden (siehe oben).

** `settings.<id>` ist verschwunden.** Der Alias bzw. die Geräteeinstellungen wurden in ESPresense entfernt; der Adapter löscht den zugehörigen `settings.<id>`-Baum.

**Das Schreiben von `rssi_at_1m` bewirkt nichts bzw. protokolliert "No ESPresense settings known".** ESPresense hat noch keine Einstellungen für dieses Gerät veröffentlicht. Registrieren Sie das Gerät oder vergeben Sie ihm in ESPresense einen Alias, oder verwenden Sie `calibrate2m`, wodurch ein Einstellungseintrag erstellt wird.

## Hintergrund: Lernen

Für die Einrichtung ist davon nichts erforderlich.

**Die Ausrichtung des Geräts ist wichtig.** Die Antennen eines Telefons senden nicht in alle Richtungen gleich stark, und Tisch, Fenster und Metall in der Nähe reflektieren das Signal. Beispiel für ein Telefon, das auf einem Schreibtisch an derselben Stelle lag (6 Receiver, ein gelernter Punkt dort): Die angezeigte Position wich mit nach oben gerichtetem Bildschirm um 2,5 m ab, mit nach unten gerichtetem Bildschirm um 1 m, bei einer Drehung um 30° fast exakt und bei einer weiteren Drehung um 40° um 4 m.

Was dagegen zu tun ist:

- Das Gerät liegt immer gleich (Ladestation, Halterung): Erfassen Sie die Stelle einmal, ohne das Gerät zu bewegen. Danach wird sie nahezu exakt angezeigt.
- Es liegt jedes Mal anders (Schreibtisch, Sofa): Drehen Sie das Gerät während der Erfassung einmal langsam vollständig im Kreis. Der Fehler beträgt dann etwa 1 m, unabhängig von der Ausrichtung.

Die mehrfache Erfassung einer solchen Stelle in verschiedenen Ausrichtungen verbessert dies kaum (simuliert).

So funktioniert es:

- Gespeichert werden die rohen Signalstärken, nicht Entfernungen. Eine spätere Änderung von `rx_offset_rssi`, `absorption` oder `rssi@1m` macht gelernte Punkte nicht ungültig. Jede einzelne Meldung zählt, auch wenn der Adapter Nachrichten über einen Zeitraum sammelt.
- `max_distance` eines ESPresense-Nodes bestimmt, was der Node überhaupt meldet: Über ein Gerät, das er als weiter entfernt berechnet, schweigt er, und hinter Wänden ist diese Entfernung deutlich zu groß (ein kalibriertes Telefon einige Meter entfernt hinter einer Wand kann als mehr als 16 m gelten). Die Grenze verschiebt sich außerdem mit `absorption`, `rx_offset_rssi` und dem `rssi@1m` des Geräts.
  - Aus (`0`): Der Node meldet alles, was er hört. Die schwachen Signale aus den Nachbarräumen helfen, Räume voneinander zu unterscheiden. Bei sehr vielen fremden BLE-Geräten in der Umgebung (eine Wohnung in der Innenstadt) haben Node und Broker mehr zu tun.
  - Begrenzt: weniger Datenverkehr, doch der Node schweigt in Räumen, in denen er das Gerät noch schwach hören würde.
  - Der Adapter schaltet die Einstellung einmal pro Node beim ersten Durchlauf oder beim Einschalten gelernter Räume aus. Danach liegt die Einstellung bei Ihnen.
  - Gelernte Punkte und Durchläufe merken sich die Grenze, die bei ihrer Erfassung galt. Stille unterhalb dieser Grenze zählt nicht gegen eine Stelle, sodass mit unterschiedlichen Einstellungen erfasste Punkte vergleichbar bleiben.
- "Gerät nicht gehört" ist eine Information, "war offline" dagegen nicht: Ein Receiver, der ausfällt oder später hinzukommt, wird ausgelassen.
- Andere Geräte und Haltungen sind lauter oder leiser. Ein gemeinsamer Versatz von bis zu ±10 dB über alle Receiver wird ausgeglichen.
- Zwischen den Punkten eines Raums wird die Position interpoliert und anschließend wie zuvor geglättet. Sie liegt immer im erkannten Raum.
- _Hysteresis_ und _Minimum time before switching rooms_ wirken im gleichen Sinn: Ein anderer Raum muss um diesen Prozentsatz besser passen, und das für diese Zeit, oder zumindest etwas besser für den größten Teil einer Minute.
- Je schlechter die Punkte passen, desto stärker zählt für die Position die Berechnung aus den Entfernungen. Passt nichts mehr oder bleiben weniger als 3 Receiver übrig, wird wieder der Raum nach Entfernung verwendet (nach 20 bzw. 60 s).
- Ob ein Gerät überhaupt vorhanden ist (`not_home`), entscheiden weiterhin die Entfernungen und `max_distance_ioBroker`.

`positionQuality` ist dann der **erwartete Fehler in Metern**: In etwa zwei von drei Fällen liegt das Gerät innerhalb dieser Entfernung, nie weniger als 0,3 m. Er wird mit Ihren eigenen Punkten kalibriert: Jeder Punkt wird einmal weggelassen und mit den übrigen gefunden; dies wird nach jeder Änderung der Punkte wiederholt. Ein Gerät, das einem gelernten Punkt vollständig entspricht, erhält etwa einen halben Meter. Ohne gelernte Punkte bleibt es der Rest der Anpassung. Ein Raum ohne Receiver hat nur `rooms.<id>.roomEnum`, `rooms.<id>.devices` und `rooms.<id>.occupancy`. `devices.<id>.room` und `devices.<id>.roomDistance` bleiben wie ohne gelernte Punkte der nächste Node nach Entfernung; der gelernte Raum steht in `roomId`, `roomName` und in den Listen der Räume. Es kann auch der Raum eines [Eingangs](#coming-home) sein. Auf der Log-Stufe _debug_ wird jede Position mit Signalen, besten Räumen und verwendeten Punkten erklärt.

**Punkte eines Geräts für ein anderes:** Während des Lernens werden die Punkte der anderen Geräte als Rauten angezeigt. Tippen Sie auf eine davon und erfassen Sie dort, ohne den Marker zu bewegen: Dies ist ein _gemeinsamer Punkt_. Drei davon genügen für ein zweites Gerät. Aus ihm ist der Unterschied zwischen den beiden Geräten bekannt, und die übrigen Punkte des ersten Geräts werden für das zweite umgerechnet (und umgekehrt), bis dieses sie selbst erfasst hat. Eine echte Messung hat immer Vorrang. Der Unterschied ist für alle Empfänger ein einziger Wert, nämlich der Mittelwert über die Empfänger am gemeinsamen Punkt: An einem Ort unterscheiden sich die Empfänger durch Fading deutlich stärker als durch das Gerät. In einem Raum mit gemeinsamem Punkt wird der erste dieses Raums verwendet, andernfalls der erste aller Räume. Bei drei gemeinsamen Punkten lässt der Adapter jeden von ihnen einmal weg und prüft, ob der Median aller übrigen sie besser vorhersagt. Ist dies der Fall, wird er verwendet.

**Wände und Möbel:** Die Schaltfläche neben dem Grundriss von 3D Home enthält zwei Versuche, die beide **standardmäßig deaktiviert** sind:

- _Wände berücksichtigen:_ Die Dämpfung jeder Wand, Tür, jedes Fensters und Möbelstücks wird anhand Ihrer Punkte geschätzt, ausgehend von vorsichtigen Werten. Schränke über 1,2 m stammen aus 3D Home und können als nahezu leer, normal oder voll / Metall klassifiziert werden. _Prüfen_ (Schaltfläche _Einzelpunkte erfassen_) vergleicht beide Varianten mit Ihren eigenen Punkten. Wählen Sie die bessere aus.
- _Grundriss auch ohne gelernte Punkte verwenden:_ Raum und Position werden anhand üblicher Werte geschätzt. Ein Signal kann deutlich schwächer sein als erwartet (unbekannte Hindernisse), kaum jedoch stärker, weshalb jeder Empfänger die Entfernung nach oben begrenzt.

| Simulation, 4 Empfänger                                                                                      | Richtiger Raum            | Positionsfehler (Median) |
| ------------------------------------------------------------------------------------------------------------ | ------------------------- | ------------------------ |
| Entfernungen                                                                                                 | 55 %                      | 2,0 m                    |
| Grundriss ohne gelernte Punkte                                                                               | 72 %                      | 1,6 m                    |
| Dasselbe, ein Schrank fehlt im Grundriss                                                                     | 63 % (Entfernungen: 52 %) | 1,8 m (2,2 m)            |
| 1 Punkt pro Raum: ohne Grundriss / mit Grundriss / mit Wänden                                                | 77 / 79 / 80 %            | 1,6 / 1,4 / 1,4 m        |
| 2 bis 5 Punkte pro Raum: ohne Grundriss / mit Grundriss / mit Wänden                                         | 84 / 83 / 83 %            | 1,3 / 1,3 / 1,3 m        |
| Jeder dritte Raum eingerichtet, aber nicht gelernt, 5 Empfänger: ohne Grundriss / mit Grundriss / mit Wänden | 60 / 79 / 81 %            | 1,7 / 1,3 / 1,3 m        |

Mit 2 bis 5 Punkten in jedem Raum kostet der Grundriss etwas und bringt etwas: Über 1250 simulierte Wohnungen wurde der richtige Raum in 0,35 ± 0,14 Prozentpunkte seltener gefunden, die Position war dafür 5 cm genauer.

In einer realen Wohnung wichen einzelne Signale um bis zu 23 dB von den erwarteten Werten ab. Deshalb bleiben gelernte Punkte der empfohlene Weg.

Typischer Gewinn in einer Simulation mit Wänden, Rauschen und wechselnder Haltung (4 Empfänger, 7 Räume, 3 davon ohne Empfänger): Der richtige Raum wurde in 76 % statt 49 % der Fälle gefunden, der Positionsfehler (Median) betrug 1,5 m statt 2,3 m. Reale Wohnungen unterscheiden sich davon. _Prüfen_ und der abschließende Test zeigen die Werte Ihrer eigenen Wohnung.

## Protokoll für Empfänger mit eigener Firmware

**Erfordert Version 2.2.0 oder neuer dieses Adapters.** Experimentell: Version 1 des Protokolls kann sich noch ändern.

ESPresense-Nodes erkennen die Geräte selbst. Dieses Protokoll ist für den umgekehrten Fall gedacht: ein Gerät, das nur Bluetooth Low Energy empfangen kann und MQTT unterstützt, z. B. ein Smart Speaker oder ein Display mit einer eigenen Firmware. Es liefert Rohwerte; der Adapter erkennt die Geräte (auch iPhones mit wechselnden Adressen), filtert, glättet und berechnet die Entfernung. Kein Schlüssel wird jemals an das Gerät übertragen. Die NSPanels mit ihrem Tasmota-Treiber verwenden dasselbe Protokoll.

**Ein iPhone benötigt weiterhin mindestens einen ESPresense-Node:** Ein Telefon wird an einem Node registriert, und sein Schlüssel stammt von dort. Ohne ein registriertes Telefon sieht ein solcher Empfänger nur Geräte mit fester Identität, z. B. Beacons. Ein Node reicht aus.

- **Spezifikation:** [docs/protocol-nlui-ble.md](/#/docs/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md).
  Sie ist in sich abgeschlossen, mit allen Feldern, dem erwarteten Verhalten des Geräts, Testvektoren und einer Checkliste, sodass sich eine Firmware allein daraus schreiben lässt, durch eine Person oder durch eine KI.
- **Einschalten:** Reiter _Erweitert_ > _Empfänger mit eigener Firmware_. Die Geräte verbinden sich mit demselben Broker wie die ESPresense-Nodes. Ihre Einstellungen (Scanner, Räume, Gerätesuche) befinden sich im Reiter _NSPanels_, ihre Zustände unterhalb von `scanners.<mac>`. Der Scanner muss dort eingeschaltet sein, andernfalls hört der Adapter nur zu.
- Wenn Ihre Firmware die Geräte selbst erkennen kann, benötigen Sie dies nicht: Veröffentlichen Sie im Format von ESPresense (`espresense/devices/<device id>/<node>`), das mit jeder Version funktioniert.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (ticaki) Settings on small screens: the bar of the tabs stays readable, and all headings have their widths (Responsive Design Initiative)
- (ticaki) Floor plan from 3D Home: buildings drawn as very thick walls (a neighbouring house, a garage) no longer make the plan unreadable, they are left out

### 2.2.0 (2026-12-28)
- (ticaki) Receivers with their own firmware: any device that delivers raw BLE readings can be a receiver now, over the normal MQTT connection of the adapter. Switch it on in the tab *Advanced*; the protocol is described in `docs/protocol-nlui-ble.md`
- (ticaki) The protocol tells what was open for a second firmware: the share of listening as a hint, behaviour after a lost connection, the median, the own beacon on older Bluetooth controllers. fixed #247
- (ticaki) The states of the NSPanels are called `scanners.*` and `info.scannerConnection` instead of `panels.*` and `info.panelConnection`; rooms and settings are taken over

### 2.1.0 (2026-12-27)
- (ticaki) New widget *Device map* for vis and vis-2: the map with the devices at their places, without receivers; with several floors the floor can be chosen
- (ticaki) `presense` of the devices has the role `sensor.presence` instead of the deprecated `indicator.reachable`: a phone that left is away, not unreachable
- (ticaki) The tab *NSPanels* is only shown when the adapter nspanel-lovelace-ui is installed (needs admin 8.4 or newer, older versions show it always). It now tells that the panels need a special Tasmota firmware and whom to ask for it

### 2.0.0 (2026-12-26)
- (ticaki) **BREAKING** for scripts: the single values per receiver below `devices.<id>.<receiver>` (`distance`, `distanceConverted`, `rssi`, `rawRssi`, `rssiVar`, `var`, `int`) are only written every 10 minutes now. To get distances and signal levels on change again (at most every 4 seconds), choose *Current* under *Write the single values per receiver* in the tab *Advanced*. Room, position and presence do not depend on them
- (ticaki) New tab *Setup*: leads step by step from the connection over the devices to learned rooms and a final test, on a phone or a computer. A map is optional: none, a picture or the plan of the adapter home3d (3D Home)
- (ticaki) Learned rooms: walk through every room once, then the adapter recognises it by the pattern of all receivers, also rooms without a receiver. A final test shows for every room whether that works better than the nearest receiver; if it does, the learned rooms are switched on for the device by themselves. With a map the position gets better too
- (ticaki) With the first walk, or when learned rooms are switched on, `max_distance` of every ESPresense node is set to 0 once, so that the nodes report weak signals too; it can be limited again afterwards
- (ticaki) New tab *Presence*: entrances with their rooms and door sensors tell who came home and who left, a phone that only falls silent inside stays at home. An own state per device (e.g. from Apple Home) and the new buttons `devices.<id>.setHome` and `setAway` can decide too. The previous entry room settings stay in effect until an entrance is set up
- (ticaki) Rooms of ioBroker: every receiver can be assigned to one, several receivers in a room count as one. New states `devices.<id>.roomId`, `devices.<id>.roomName` and `areas.*` with the devices per room; `devices.<id>.room` stays the nearest node
- (ticaki) Floorplan: a picture as background or the plan of home3d with rooms, walls and several floors, zoom and use on a phone, position for home3d in `devices.<id>.positionHome3d`
- (ticaki) Floorplan: nodes that do not exist any more can be removed together with their messages stored on the MQTT broker; "Calibrate 2 m" shows countdown and result
- (ticaki) NSPanels with BLE image can be used as receivers. They can also send a BLE signal themselves, so that the receivers measure each other
- (ticaki) New state `rooms.<receiver>.unreach` tells that a receiver has failed, also shown in the object list (fixed #230)
- (ticaki) Devices can have an icon and a colour
- (ticaki) The tuning profiles also cover NSPanels and the collecting interval of the adapter, which has its own setting only with "Custom"; new instances start with "Balanced"
- (ticaki) Less load: objects and texts are read only once at the start, which saves time and memory, and `position` and `positionQuality` are only written after a relevant change
- (ticaki) Fixed: restarting a node via the adapter switched the room of devices or reset their values
- (ticaki) Fixed: the distances measured between the nodes were missing in the floorplan as soon as devices were selected in the settings
- (ticaki) Fixed: the internal MQTT server lost stored messages (e.g. settings for the nodes) when other messages arrived at the same time; aedes 2.2.1 with current security fixes
- (ticaki) Fixed: identity resolving keys (IRK) were written to the log
- (ticaki) Repository checker issues fixed (fixed #241)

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
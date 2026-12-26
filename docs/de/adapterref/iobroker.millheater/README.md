---
chapters: {"pages":{"en/adapterref/iobroker.millheater/README.md":{"title":{"en":"ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/README.md"},"en/adapterref/iobroker.millheater/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.millheater/README.md
title: ioBroker.millheater
hash: HsI0NeOHjnJApz+GoZCbKYylBX6dCFepMEKiIgFX+nw=
---
![Logo](../../../en/adapterref/iobroker.millheater/admin/millheater.png)

![Anzahl der Installationen](https://iobroker.live/badges/millheater-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/millheater-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.millheater.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.millheater.svg)
![Testen und Veröffentlichen](https://github.com/webbummler/ioBroker.millheater/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.millheater

## Um

Der `millheater` Der Adapter integriert Mill-Heizgeräte in ioBroker mithilfe der lokalen API des Heizgeräts.

Der Adapter ist für die intelligente Heizungsautomatisierung konzipiert. Er liefert die Werte und Steuerfunktionen, die zum Betrieb von Mill-Geräten von ioBroker benötigt werden, beispielsweise um überschüssigen Photovoltaikstrom (PV) zum Heizen zu nutzen.

Wählen Sie dazu als Betriebsmodus am Heizgerät ** `Control individually` **. In diesem Modus folgt das Heizgerät der von ioBroker eingestellten Zieltemperatur anstelle seines Wochenprogramms oder seiner Timer. Je nach Heizgerätetyp kann ioBroker außerdem die verfügbare Heizleistung anpassen.

Dadurch ist es beispielsweise möglich, überschüssige PV-Leistung zum Heizen zu nutzen, indem die Heizstufe automatisch an den verfügbaren Überschuss angepasst wird.

Der Adapter kommuniziert direkt über das lokale Netzwerk mit dem Heizgerät. Für die Kommunikation zwischen ioBroker und dem Heizgerät ist weder ein Mill-Cloud-Konto noch eine Cloud-Verbindung erforderlich.

Der Adapter unterstützt derzeit Millheat-Heizgeräte der Generation 3.

## Merkmale

- Zusätzliche Modussteuerung für WLAN-Steckdosen
- Automatische Erkennung des angeschlossenen Gerätetyps
- Steuerung der Kindersicherung und der gewerblichen Sperre
- Verbindungsstatus für jedes Gerät
- Gerätekarten im Geräte-Manager des Admins für den täglichen Betrieb
- Gerätespezifische Leistungsregelung für Öl- und Plattenheizungen
- Effektive Leistung und Gesamtenergieverbrauch (kWh) jedes Geräts, mit unabhängig wählbaren Leistungs- und Energiequellen
- Lokale Kommunikation mit Mill-Geräten; keine Cloud-Verbindung erforderlich
- Manuelle Suche nach Mill-Geräten im lokalen Netzwerk
- Mehrere Mill-Geräte in einer Adapterinstanz verwalten
- Einstellungen zur Erkennung eines geöffneten Fensters
- Optionale Abfrage bei ausgeschalteter Heizung
- PID-Reglereinstellungen für Paneelheizkörper
- Einstellungen zur prädiktiven Heizung
- Lesen und Ändern der Temperaturkalibrierung und der Temperaturvoreinstellungen
- Lesen und Bearbeiten von Wochenprogrammen und einmaligen Timern
- Auslesen der Raumtemperatur, der Luftfeuchtigkeit der WLAN-Steckdose, der Heizleistung und des Gerätestatus
- Erkennung von Geräten anhand ihrer MAC-Adresse, auch nach einer Änderung der IP-Adresse
- Auswählbarer Reglertyp PID oder Slow PID für Paneel- und Speicherheizungen
- Schnelle und langsame Abfrageintervalle trennen
- Separater Status und separate Steuerung für jedes Gerät
- Einstellen der Zieltemperatur und des Betriebsmodus
- Geeignet für externe Automatisierung, einschließlich PV-Überschusssteuerung
- Unterstützung für Konvektor-, Öl-, Paneel- und Speicherheizungen sowie WLAN-Steckdosen
- Urlaubsmodus und Zeitzoneneinstellungen
- Widgets und fertige Ansichten für vis 1

## Anforderungen

- ioBroker
- Node.js 22 oder neuer, vorbehaltlich der Anforderungen der installierten ioBroker-Version
- Unterstützte Mill-Geräte der 3. Generation mit verfügbarer lokaler API
- Die Mill-Geräte und ioBroker müssen über das lokale Netzwerk erreichbar sein.

## Konfiguration

Konfigurieren Sie Ihre Mill-Geräte in der Geräteliste des Adapters. Geben Sie die IP-Adresse oder den Hostnamen jedes Geräts ein, optional gefolgt von einem TCP-Port von 1 bis 65535 (zum Beispiel `192.0.2.10:8080`). Die lokale Mill-API verwendet standardmäßig den TCP-Port 80. Wenn ein Gerät einen anderen API-Port ankündigt, verwendet der Adapter diesen Port. Eine Adapter-Instanz kann bis zu 84 Geräte verwalten.

Verwenden Sie **Mill-Geräte suchen**, um Geräte in Ihrem lokalen Netzwerk zu finden. Die Suche dauert etwa acht Sekunden und wird manuell gestartet; der Adapter führt keine automatischen Hintergrundsuchen durch. Gefundene Geräte werden vor dem Hinzufügen geprüft, und Geräte, die bereits konfigurierten Hosts zugewiesen sind, werden übersprungen. Neu hinzugefügte Einträge werden mit **Neu** markiert, bis Sie die Konfiguration speichern. Kommt ein Name mehrfach vor, hängt der Adapter an jeden betroffenen neu gefundenen Eintrag `#` und die vollständige MAC-Adresse an. Bestehende Einträge behalten ihre Namen. Der schreibgeschützte Datenpunkt `info.discoveryRunning` zeigt an, wann diese Suche aktiv ist.

Die mDNS-Erkennung funktioniert normalerweise nur innerhalb desselben lokalen Netzwerks. Geräte in anderen VLANs, gerouteten Netzwerken oder Docker-Bridge-Netzwerken werden unter Umständen nicht erreicht, sofern keine mDNS-Weiterleitung konfiguriert ist. Ein Gerät, das über seinen Hostnamen konfiguriert ist, kann vorübergehend auch unter seiner IP-Adresse erscheinen, bis der Adapter es zuverlässig identifizieren kann.

### Konfigurationsparameter

| Admin-Einstellung                  | Beschreibung                                                                                            |    Standard |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------: |
| Name                               | Optionaler Name zur Identifizierung des Geräts in ioBroker                                              |           — |
| IP-Adresse oder Hostname           | Netzwerkadresse für die Kommunikation mit dem Mill-Gerät; ein optionaler TCP-Port kann angegeben werden |           — |
| Abfrage bei ausgeschaltetem Gerät  | Weiterhin abfragen, während das Gerät ausgeschaltet ist                                                 |  Ermöglicht |
| Energie im Geräte-Manager anzeigen | Die Gesamtenergie auf der Karte dieses Geräts anzeigen                                                  | Deaktiviert |
| HTTP-Timeout                       | Maximale Wartezeit auf eine Antwort der lokalen API in Sekunden                                         |           5 |
| Abfrageintervall 1                 | Schnelles Abfrageintervall für häufig wechselnde Werte in Sekunden                                      |          30 |
| Abfrageintervall 2                 | Langsames Abfrageintervall für Einstellungen und seltener wechselnde Werte in Sekunden                  |       86400 |

Timeout- und Abfrageintervalle müssen ganze Zahlen sein. Der Adapter überprüft die Werte in der Admin-Oberfläche und erneut beim Start.

- HTTP-Timeout: 1 bis 60 Sekunden
- Schnelles Abfrageintervall: mindestens das HTTP-Timeout plus 1 Sekunde; maximal 3.600 Sekunden (1 Stunde)
- Langsames Abfrageintervall: mindestens das schnelle Abfrageintervall plus das HTTP-Timeout; maximal 86.400 Sekunden (24 Stunden)

### Umfrage bei ausgeschalteter Heizung

Die Option `pollWhenOff` legt fest, ob der Adapter ein Heizgerät auch dann weiter abfragt, wenn es ausgeschaltet ist.

- **Aktiviert:** Die Abfrage läuft auch dann weiter, wenn das Heizgerät ausgeschaltet ist. Dies ist sinnvoll, wenn das Heizgerät auch außerhalb von ioBroker ein- oder ausgeschaltet werden kann.
- **Deaktiviert:** Sobald der Adapter erkennt, dass das Heizgerät ausgeschaltet ist (`operation_mode = Off`), wird die Abfrage für dieses Gerät beendet. Ein externes Einschalten wird bei beendeter Abfrage nicht erkannt. Um die Kommunikation wieder aufzunehmen, schalten Sie das Heizgerät über ioBroker ein oder starten Sie den Adapter neu.

Wenn eine externe Steuerung oder die Erkennung eines extern eingeschalteten Heizgeräts erforderlich ist, lassen Sie diese Option aktiviert.

### Leistung und Energie

Die Datenpunkte unter `consumption` stellen die effektive Leistung und einen kumulativen Energiezähler pro Gerät bereit. Die ursprünglichen Mill-Werte unter `control-status` bleiben unverändert.

Die Quellen werden unabhängig voneinander über die beschreibbaren Datenpunkte `consumption.power_source` und `consumption.energy_source` ausgewählt:

- `power_source`: `mill` verwendet `control-status.current_power`, `external` verwendet die Datenpunkt-ID in `power_source_id`, und `none` deaktiviert die Leistungserfassung.
- `energy_source`: `power` berechnet die Energie aus `consumption.power`, `external` zählt die Differenz des Energiezählers in `energy_source_id`, und `none` deaktiviert die Energieerfassung.

Die Datenpunkt-IDs werden direkt im Objektbaum oder per Skript konfiguriert. Eine ID wird ignoriert, solange die zugehörige Quelle nicht auf `external` gesetzt ist.

Die Quelleneinstellungen, der kumulative Energiewert und der Basiswert des externen Energiezählers werden als Datenpunkte gespeichert; ihre Objektdefinitionen liegen in der Objektdatenbank von ioBroker. Ein vollständiges Backup muss sowohl Datenpunkte als auch Objekte enthalten; für ein selektives Backup oder eine selektive Wiederherstellung müssen die entsprechenden Datenpunkte und Objekte ebenfalls einbezogen werden. Externe Leistungswerte müssen die Einheit W oder kW haben; externe Energiezähler müssen die Einheit Wh, kWh oder MWh haben. Werte werden nur verwendet, wenn der Datenpunkt bestätigt (`ack=true`), von guter Qualität (`q=0`), numerisch und innerhalb des unterstützten Bereichs ist. Der Adapter liest die ausgewählten Datenpunkte einmal beim Start und abonniert anschließend Änderungen. Er schreibt nie in externe Datenpunkte und prüft auch nicht deren Adapter- oder Gerätestatus. Standardmäßig gibt es kein Alterslimit: Eine Quelle, die nicht mehr aktualisiert wird, behält aber die Metadaten der guten Qualität bei, bleibt so lange akzeptiert, bis sich ihr Wert oder ihre Qualität ändert.

`consumption.power_max_age` begrenzt optional das Alter eines positiven externen Leistungswerts, wenn `power_source=external` und `energy_source=power`. Der Wert wird pro Gerät in Minuten konfiguriert; `0` (Standard) deaktiviert das Limit, das Maximum beträgt 1440 Minuten (24 Stunden). Das Alter wird ab dem Zeitstempel der Datenpunktaktualisierung gemessen, daher aktualisiert das erneute Schreiben desselben Wertes dessen Alter. Wird das Limit erreicht, bleibt der letzte Leistungswert mit schlechter Qualität erhalten und die Energieintegration stoppt. Sie wird erst fortgesetzt, wenn eine neue, gültige Aktualisierung eintrifft. Ohne dieses Limit könnte eine externe Quelle, die bei einem positiven Wert einfriert, unbegrenzt weiter Energie hinzufügen.

Kann eine ausgewählte Quelle keinen gültigen Wert liefern, bleibt der letzte numerische Wert erhalten und seine Qualität wird als schlecht markiert. Der zugehörige Statusdatenpunkt erklärt das Problem. Der Adapter ersetzt eine ausgefallene Quelle nicht durch eine andere. Aus Leistung berechnete Energie wird pausiert, solange die Leistung ungültig ist; ein externer Energiezähler wird nur verwendet, wenn er ausgewählt ist. Ein ausgewählter externer Energiezähler wird niemals mit einer aus Leistung berechneten Energie kombiniert.

`consumption.energy` ist die kumulative Gesamtsumme in kWh und bleibt über Neustarts hinweg erhalten. `consumption.reset_energy_counter` setzt diese interne Gesamtsumme zurück. Ist ein externer Energiezähler ausgewählt, wird sein aktueller Stand zum neuen Basiswert; der externe Zähler selbst wird niemals zurückgesetzt.

Während einer Adapter-Downtime verhalten sich die beiden Methoden der Energieberechnung unterschiedlich. Bei `energy_source=external` wird der nächste gültige Zählerstand mit dem zuletzt gespeicherten Basiswert verglichen, sodass ein während des Stillstands des Adapters aufgelaufener Anstieg nach dem Neustart hinzugerechnet wird, sofern er die Plausibilitätsprüfung besteht. Bei `energy_source=power` wird für eine Unterbrechung oder Neustartlücke keine Energie geschätzt; die Integration wird mit den nächsten gültigen Leistungswerten fortgesetzt.

Einige Mill-Firmwareversionen melden die Nennleistung statt der gemessenen Leistung. Der Adapter versucht nicht, dies zu erkennen. Die passende Quelle für jedes Gerät wählt der Benutzer aus.

## Unterstützte Heizgerätetypen

Der Adapter unterstützt die folgenden Gerätetypen der Mill Generation 3:

- Konvektionsheizungen
- Ölheizungen
- Paneelheizkörper
- Speicherheizungen
- WLAN-Steckdosen

Der Adapter erkennt den Gerätetyp anhand der von der Mill-API gemeldeten Informationen und stellt gegebenenfalls die entsprechenden gerätespezifischen Einstellungen bereit.

### Konvektionsheizungen

Konvektionsheizgeräte stellen die gemeinsamen Temperatur-, Status- und Einstellungsdaten bereit, die das Gerät unterstützt. Sie verfügen nicht über die oben aufgeführten zusätzlichen Steuerungen für Öl-, Paneel- oder Steckdosengeräte.

### Ölheizungen

Ölheizungen liefern den beschreibbaren Zustand `settings.heating_level_percentage`:

|  Wert | Heizniveau |
| ----: | ---------- |
|  `40` | 40 %       |
|  `60` | 60 %       |
| `100` | 100 %      |

Die Einstellung steuert den ausgewählten Prozentsatz der Nennleistung des Heizgeräts und kann durch ioBroker-Automatisierung entsprechend dem verfügbaren PV-Überschuss angepasst werden.

### Paneelheizkörper

Paneelheizkörper stellen den beschreibbaren Datenpunkt `settings.limited_heating_power` bereit. Er akzeptiert ganzzahlige Werte von `10` bis `100` und begrenzt die maximal verfügbare Heizleistung in Prozent.

Paneelheizungen bieten zusätzlich Einstellungen für ihren PID-Temperaturregler; diese werden in der Datenpunktübersicht unten beschrieben. Der beschreibbare Datenpunkt `settings.controller_type` erlaubt die Auswahl von **PID** oder **Slow PID**.

### Speicherheizungen

Speicherheizungen bieten `settings.controller_type` zur Auswahl von **PID** oder **Slow PID**. Sie verfügen nicht über die paneelspezifische Leistungsbegrenzung oder die PID-Parametereinstellungen.

### WLAN-Steckdosen

WLAN-Steckdosen bieten den beschreibbaren Datenpunkt `settings.additional_mode`. Er akzeptiert ganzzahlige Werte von `0` bis `4` und wählt einen der zusätzlichen, vom Gerät unterstützten Steckdosenmodi aus. Der schreibgeschützte Datenpunkt `control-status.humidity` meldet die von der Steckdose gemessene relative Luftfeuchtigkeit in Prozent.

## Betriebsmodi und Temperatur

Der Datenpunkt `control-status.operation_mode` zeigt den aktuellen Betriebsmodus an und kann zum Ändern des Modus verwendet werden.

| Wert                   | Beschreibung                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `Control individually` | Das Heizgerät folgt der von ioBroker vorgegebenen Zieltemperatur, ohne Timer oder das Wochenprogramm zu verwenden. |
| `Independent device`   | Das Heizgerät arbeitet unabhängig vom Wochenprogramm und kann Timer verwenden.                                     |
| `Off`                  | Das Gerät ist ausgeschaltet.                                                                                       |
| `Weekly program`       | Das Heizgerät folgt seinem Wochenplan.                                                                             |

Verwenden Sie für die Steuerung durch ioBroker, insbesondere für die Automatisierung bei PV-Überschuss, ** `Control individually` **. So wird verhindert, dass das Wochenprogramm oder die Timer die von Ihrer Automatisierung verwaltete Zieltemperatur verändern.

Die Zieltemperatur wird über `control-status.set_temperature` gesetzt. Werte von 5 °C bis 35 °C werden akzeptiert. Die Zieltemperatur kann auch geändert werden, während das Heizgerät ausgeschaltet ist. Je nach Gerät meldet das Heizgerät den neuen Wert unter Umständen erst zurück, wenn es wieder eingeschaltet wird.

Temperaturvoreinstellungen, das Wochenprogramm und einmalige Timer werden unten mit ihren Datenpunkten beschrieben.

## Geräteidentifizierung

Der Adapter verwendet die MAC-Adresse, um jedes physische Mill-Gerät zu identifizieren. Die IP-Adresse oder der Hostname dient der Kommunikation mit dem Gerät; er ist nicht dessen Identität.

- Dieselbe MAC-Adresse identifiziert dasselbe physische Gerät, auch wenn sich dessen konfigurierte IP-Adresse ändert.
- Eine abweichende MAC-Adresse an einer konfigurierten Adresse wird als ein anderes Gerät behandelt.
- Zuvor bekannte Geräte können anhand ihrer MAC-Adresse wiedererkannt werden.
- Falls eine MAC-Adresse fehlt oder ungültig ist, wird eine bereits festgelegte Geräteidentität beibehalten.

Die Netzwerkerkennung ist nur verfügbar, wenn sie in den Instanzeinstellungen angefordert wird; der Adapter scannt nicht im Hintergrund. Melden zwei konfigurierte Geräte dieselbe MAC-Adresse, wird das doppelte Gerät deaktiviert, damit es die Daten des Geräts, das dieser MAC-Adresse bereits zugewiesen ist, nicht überschreibt.

## Datenpunkte

Der Adapter legt für jedes erkannte Mill-Gerät einen eigenen Datenpunktbaum an. Die Geräte-ID basiert auf der MAC-Adresse. Gerätespezifische Einstellungen stehen nur für den jeweiligen Heizgerätetyp zur Verfügung.

Die folgende Übersicht zeigt den grundlegenden Aufbau:

```text
millheater.0
├── info
│   ├── connection
│   └── discoveryRunning
└── <device MAC address>
    ├── consumption
    │   ├── energy
    │   ├── energy_baseline
    │   ├── energy_source
    │   ├── energy_source_id
    │   ├── energy_status
    │   ├── power
    │   ├── power_max_age
    │   ├── power_source
    │   ├── power_source_id
    │   ├── power_status
    │   └── reset_energy_counter
    ├── control-status
    │   ├── ambient_temperature
    │   ├── connected_to_cloud
    │   ├── control_signal
    │   ├── current_power
    │   ├── humidity                         (Wi-Fi socket)
    │   ├── lock_active
    │   ├── open_window_active_now
    │   ├── operation_mode
    │   ├── raw_ambient_temperature
    │   ├── set_temperature
    │   └── switched_on
    ├── info
    │   ├── connection
    │   ├── deviceType
    │   ├── host
    │   ├── name
    │   └── unreachable
    ├── settings
    │   ├── additional_mode                 (Wi-Fi socket)
    │   ├── child_lock
    │   ├── commercial_lock
    │   ├── controller_type                 (panel/storage heater)
    │   ├── heating_level_percentage        (oil heater)
    │   ├── limited_heating_power           (panel heater)
    │   ├── non_repeatable_timers
    │   │   ├── active
    │   │   └── timers
    │   ├── open_window
    │   │   ├── drop_temperature_threshold
    │   │   ├── drop_time_range
    │   │   ├── enabled
    │   │   ├── increase_temperature_threshold
    │   │   ├── increase_time_range
    │   │   └── max_time
    │   ├── pid_parameters                  (panel heater)
    │   │   ├── kd
    │   │   ├── kd_filter_N
    │   │   ├── ki
    │   │   ├── kp
    │   │   └── windup_limit_percentage
    │   ├── predictive_heating_type
    │   ├── temperature
    │   │   ├── away
    │   │   ├── comfort
    │   │   └── sleep
    │   ├── temperature_calibration_offset
    │   ├── vacation_mode
    │   │   ├── period
    │   │   └── reset
    │   └── weekly_program
    │       ├── active
    │       └── timers
    ├── status
    │   ├── custom_name
    │   ├── mac_address
    │   ├── name
    │   ├── operation_key
    │   └── version
    └── system
        ├── cloud_communication
        ├── reboot
        └── timezone_offset
```

Der Instanz-Datenpunkt `millheater.0.info.connection` ist `true`, sobald mindestens ein konfiguriertes Gerät verbunden ist. Der schreibgeschützte Datenpunkt `millheater.0.info.discoveryRunning` ist `true`, solange die manuelle mDNS-Suche aktiv ist; Admin verwendet ihn, um die Fortschrittsmeldung anzuzeigen und die Geräteliste vorübergehend auszublenden. Jedes Gerät hat zwei Erreichbarkeitsdatenpunkte: `info.unreachable` ist der offizielle Offline-Indikator (`indicator.maintenance.unreach`; `true`, wenn das Gerät nicht erreicht werden kann), während `info.connection` aus Kompatibilitätsgründen für seine veraltete Rolle `indicator.reachable` beibehalten wird und den umgekehrten Wert enthält (`true`, wenn das Gerät online ist). Verwenden Sie in neuen Skripten und Automatisierungen `info.unreachable`.

### `consumption` – Leistung und Energie

Die Quellenauswahl, die externen Datenpunkt-IDs und die Reset-Schaltfläche sind beschreibbar. Gemessene Werte und Statusdatenpunkte sind nur lesbar.

| Zustand                | Beschreibung                                                                                                                             | Einheit | Lesen | Schreiben |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------- | :---: | :-------: |
| `power_source`         | `mill`, `external` oder `none`; wählt die effektive Leistungsquelle                                                                      |         |   ✓   |     ✓     |
| `power_source_id`      | Datenpunkt-ID der externen Leistung; wird nur verwendet, wenn `power_source=external`                                                    |         |   ✓   |     ✓     |
| `power_max_age`        | Maximales Alter in Minuten eines positiven externen Leistungswerts für die Energieberechnung; `0` deaktiviert das Limit (max. 1440 Min.) | min     |   ✓   |           |
| `power`                | Effektive Leistung aus der ausgewählten Quelle; behält bei Fehlern ihren letzten numerischen Wert bei                                    | W       |   ✓   |           |
| `power_status`         | `ok`, `waiting`, `inactive`, `not_configured`, `missing`, `unavailable` oder `invalid`                                                   |         |   ✓   |           |
| `energy_source`        | `power`, `external` oder `none`; wählt, wie die Gesamtenergie gezählt wird                                                               |         |   ✓   |     ✓     |
| `energy_source_id`     | Datenpunkt-ID des externen Energiezählers; wird nur verwendet, wenn `energy_source=external`                                             |         |   ✓   |     ✓     |
| `energy`               | Kumulative Gesamtenergie; bleibt über Neustarts hinweg erhalten                                                                          | kWh     |   ✓   |           |
| `energy_baseline`      | Interner JSON-Basiswert für den ausgewählten externen Energiezähler; nicht manuell bearbeiten                                            | JSON    |   ✓   |           |
| `energy_status`        | Status der ausgewählten Energiequelle                                                                                                    |         |   ✓   |           |
| `reset_energy_counter` | Setzt die interne kumulative Energiesumme zurück; der externe Zähler wird niemals verändert                                              | Taste   |       |     ✓     |

### `control-status` - Aktuelle Werte

| Zustand                   | Beschreibung                                                      | Einheit | Lesen | Schreiben |
| ------------------------- | ----------------------------------------------------------------- | ------- | :---: | :-------: |
| `ambient_temperature`     | Aktuelle Raumtemperatur einschließlich des Kalibrierungsversatzes | °C      |   ✓   |           |
| `connected_to_cloud`      | Ob die Heizung derzeit mit der Mill-Cloud verbunden ist           |         |   ✓   |           |
| `control_signal`          | Aktuelle Reglerausgabe                                            | %       |   ✓   |           |
| `current_power`           | Aktuelle Heizleistung                                             | W       |   ✓   |           |
| `humidity`                | Von WLAN-Steckdosen gemeldete relative Luftfeuchtigkeit           | %       |   ✓   |           |
| `lock_active`             | Vom Heizgerät gemeldeter Sperrstatus                              |         |   ✓   |           |
| `open_window_active_now`  | Aktueller Status der Fensteröffnungserkennung                     |         |   ✓   |           |
| `operation_mode`          | Aktueller Betriebsmodus                                           |         |   ✓   |     ✓     |
| `raw_ambient_temperature` | Raumtemperatur ohne Kalibrierungsversatz                          | °C      |   ✓   |           |
| `set_temperature`         | Aktuelle Zieltemperatur                                           | °C      |   ✓   |     ✓     |
| `switched_on`             | Ob die Heizung eingeschaltet ist                                  |         |   ✓   |           |

### `info` - Geräteinformationen

| Zustand       | Beschreibung                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `connection`  | Veraltet, aus Kompatibilitätsgründen mit umgekehrtem Wert; `true`, wenn das Heizgerät online ist |
| `deviceType`  | Erkannter Typ: `Convection`, `Oil`, `Panel`, `Storage`, `Unknown` oder `Wi-Fi Socket`            |
| `host`        | Konfigurierte IP-Adresse oder konfigurierter Hostname                                            |
| `name`        | Im Adapter für dieses Gerät konfigurierter Name                                                  |
| `unreachable` | Offizieller Offline-Indikator; `true`, wenn das Heizgerät nicht erreicht werden kann             |

### `settings` - Allgemeine Einstellungen

| Zustand                          | Beschreibung                                          | Werte                                            | Lesen | Schreiben |
| -------------------------------- | ----------------------------------------------------- | ------------------------------------------------ | :---: | :-------: |
| `additional_mode`                | Zusätzlichen Betriebsmodus auswählen (WLAN-Steckdose) | 0–4                                              |   ✓   |     ✓     |
| `child_lock`                     | Kindersicherung aktivieren oder deaktivieren          | `true` / `false`                                 |   ✓   |     ✓     |
| `commercial_lock`                | Gewerbliche Sperre aktivieren oder deaktivieren       | `true` / `false`                                 |   ✓   |     ✓     |
| `controller_type`                | Temperaturregler auswählen (Paneel-/Speicherheizung)  | `pid` (PID), `hysteresis_or_slow_pid` (Slow PID) |   ✓   |     ✓     |
| `heating_level_percentage`       | Heizstufe einstellen (Ölheizung)                      | 40, 60, 100 %                                    |   ✓   |     ✓     |
| `limited_heating_power`          | Maximale Heizleistung begrenzen (Paneelheizung)       | 10–100 %                                         |   ✓   |     ✓     |
| `predictive_heating_type`        | Vorausschauendes Heizverhalten auswählen              | `Off`, `Simple`, `Advanced`                      |   ✓   |     ✓     |
| `temperature_calibration_offset` | Gemessene Raumtemperatur anpassen                     | -30 bis +30 °C                                   |   ✓   |     ✓     |

Die vorausschauende Heizung bestimmt, wie sich die Heizung auf eine geplante Temperaturänderung vorbereitet:

- **Aus:** Die Temperatur ändert sich zum geplanten Zeitpunkt.
- **Einfach:** Die Heizung beginnt früher mit dem Aufheizen, und zwar mit einer festen Vorlaufzeit pro Grad.
- **Erweitert:** Die Heizung schätzt die benötigte Vorlaufzeit anhand des erlernten Raumverhaltens.

### `settings.non_repeatable_timers` - Einmalige Timer

Der schreibgeschützte Datenpunkt `active` zeigt an, ob einmalige Timer aktiv sind. Der beschreibbare Datenpunkt `timers` enthält ein JSON-Array mit einem Datum/Uhrzeit und einem Typ für jeden Timer:

```json
[
  { "time": "15.01.2027 06:00", "type": "Normal" },
  { "time": "15.01.2027 22:00", "type": "Off" }
]
```

Verwenden Sie das lokale Datums-/Zeitformat `DD.MM.YYYY HH:mm` in der Zeitzone des ioBroker-Hosts. Zulässige Typen sind `AlwaysHeating`, `Normal` und `Off`. Es werden bis zu 84 einmalige Timer unterstützt; jedes Datum/jede Uhrzeit muss eindeutig sein. Das Schreiben des Arrays ersetzt die Timer-Liste; schreiben Sie `[]`, um sie zu leeren. Einmalige Timer werden im Modus ** `Independent device` ** verwendet.

### `settings.open_window` - Erkennung offener Fenster

Diese Einstellungen steuern die Erkennung offener Fenster der Heizung. Deren aktueller Status wird separat unter `control-status.open_window_active_now` angezeigt.

| Zustand                          | Beschreibung                                                               | Einheit  | Lesen | Schreiben |
| -------------------------------- | -------------------------------------------------------------------------- | -------- | :---: | :-------: |
| `drop_temperature_threshold`     | Temperaturabfall, der erforderlich ist, um ein offenes Fenster zu erkennen | °C       |   ✓   |     ✓     |
| `drop_time_range`                | Zeitraum, in dem der Temperaturabfall ausgewertet wird                     | Sekunden |   ✓   |     ✓     |
| `enabled`                        | Erkennung offener Fenster aktivieren oder deaktivieren                     |          |   ✓   |     ✓     |
| `increase_temperature_threshold` | Von der Erkennungsfunktion verwendeter Temperaturanstieg                   | °C       |   ✓   |     ✓     |
| `increase_time_range`            | Zeitraum, in dem der Temperaturanstieg ausgewertet wird                    | Sekunden |   ✓   |     ✓     |
| `max_time`                       | Maximale Dauer eines Ereignisses der Erkennung offener Fenster             | Sekunden |   ✓   |     ✓     |

Wenn die Erkennung offener Fenster aktiv ist und die Heizung einen plötzlichen Temperaturabfall feststellt, kann sie das Heizen vorübergehend einstellen. Die Heizung nimmt den normalen Betrieb wieder auf, sobald die konfigurierten Temperaturbedingungen erfüllt sind oder die maximale Dauer erreicht ist.

### `settings.pid_parameters` - PID-Regler (nur Paneelheizkörper)

Paneelheizungen bieten Zugriff auf die Einstellungen des PID-Reglers. Das Ändern der PID-Parameter schaltet den Regler der Heizung in den PID-Modus.

| Zustand                   | Beschreibung                      | Akzeptierte Werte | Lesen | Schreiben |
| ------------------------- | --------------------------------- | ----------------- | :---: | :-------: |
| `kd`                      | Differenzialverstärkung           | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `kd_filter_N`             | Parameter des Differenzialfilters | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `ki`                      | Integralverstärkung               | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `kp`                      | Proportionalverstärkung           | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `windup_limit_percentage` | Grenzwert für den Integralanteil  | 0–100 %           |   ✓   |     ✓     |

Ändern Sie diese Werte nur, wenn Sie ihre Auswirkung auf die Temperaturregelung verstehen. Mill veröffentlicht keine Obergrenzen für die ersten vier Parameter; der Adapter prüft daher nur, dass sie endlich und nicht negativ sind, legt aber keine zusätzliche Höchstgrenze fest.

### `settings.temperature` - Temperaturvoreinstellungen

Die Datenpunkte `away`, `comfort` und `sleep` konfigurieren die gespeicherten Voreinstellungen für Abwesend-, Komfort- und Schlaftemperatur. Sie akzeptieren Werte von 5 °C bis 35 °C und ändern die aktuelle Solltemperatur nicht direkt.

| Zustand   | Beschreibung                                               | Werte   | Lesen | Schreiben |
| --------- | ---------------------------------------------------------- | ------- | :---: | :-------: |
| `away`    | Gespeicherte Voreinstellung für die Abwesenheitstemperatur | 5–35 °C |   ✓   |     ✓     |
| `comfort` | Gespeicherte Voreinstellung für die Komforttemperatur      | 5–35 °C |   ✓   |     ✓     |
| `sleep`   | Gespeicherte Voreinstellung für die Schlaftemperatur       | 5–35 °C |   ✓   |     ✓     |

### `settings.vacation_mode` - Urlaubsmodus

Der Status `period` enthält Beginn und Ende des Urlaubszeitraums als JSON-Zeichenkette. Damit legen Sie fest, wann die Heizung in den Urlaubsmodus wechseln und ihn wieder verlassen soll. Geben Sie die Datumsangaben in lokaler Zeit im Format `DD.MM.YYYY HH:mm` ein:

```json
{
  "start": "15.01.2027 12:30",
  "end": "20.01.2027 18:00"
}
```

Jedes Datum kann `null` sein, wenn es nicht benötigt wird. Sind beide Daten gesetzt, muss das Ende später als der Beginn liegen. Um beide Daten zu löschen, schreiben Sie `true` in `settings.vacation_mode.reset`. Nach dem Befehl kehrt der Status auf `false` zurück.

### `settings.weekly_program` - Wochenprogramm

Der schreibgeschützte Datenpunkt `active` zeigt an, ob das Wochenprogramm aktiv ist. Der beschreibbare Datenpunkt `timers` enthält die Schaltpunkte als JSON-Array. Jeder Eintrag besteht aus einem Wochentag (`Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` oder `Sun`), einer Uhrzeit im Format `HH:mm` und einem Typ:

```json
[
  { "day": "Mon", "time": "06:00", "type": "Comfort" },
  { "day": "Mon", "time": "22:00", "type": "Sleep" },
  { "day": "Sat", "time": "08:00", "type": "Normal" }
]
```

Zulässige Typen sind `AlwaysHeating`, `Away`, `Comfort`, `Normal`, `Off` und `Sleep`. Es werden bis zu 84 Schaltpunkte (12 pro Tag) unterstützt. Eine Kombination aus Wochentag und Uhrzeit muss eindeutig sein. Das Schreiben des Arrays ersetzt das Wochenprogramm; schreiben Sie `[]`, um es zu löschen. Um den Zeitplan am Heizgerät zu aktivieren, wählen Sie als Betriebsmodus ** `Weekly program` **.

### `status` - Gerätestatus

| Zustand         | Beschreibung                                             | Lesen | Schreiben |
| --------------- | -------------------------------------------------------- | :---: | :-------: |
| `custom_name`   | Auf dem Heizgerät gespeicherter benutzerdefinierter Name |   ✓   |     ✓     |
| `mac_address`   | MAC-Adresse zur Identifizierung des Heizgeräts           |   ✓   |           |
| `name`          | Vom Heizgerät gemeldeter Modellname                      |   ✓   |           |
| `operation_key` | Vom Heizgerät gemeldeter Bedienschlüssel                 |   ✓   |           |
| `version`       | Vom Heizgerät gemeldete Versionsinformationen            |   ✓   |           |

Der benutzerdefinierte Name kann über `status.custom_name` geändert werden. Er muss 1 bis 32 Zeichen lang sein; führende und abschließende Leerzeichen werden entfernt.

### `system` - Systemfunktionen

| Zustand               | Beschreibung                                                                | Werte                 | Lesen | Schreiben |
| --------------------- | --------------------------------------------------------------------------- | --------------------- | :---: | :-------: |
| `cloud_communication` | Die Kommunikation der Heizung mit der Mill-Cloud erlauben oder deaktivieren | `true` / `false`      |   ✓   |     ✓     |
| `reboot`              | Den Steuer-MCU der Heizung neu starten                                      | Taste                 |       |     ✓     |
| `timezone_offset`     | Vom Heizgerät verwendeter Zeitzonenversatz                                  | -840 bis +720 Minuten |   ✓   |     ✓     |

Der Zeitzonenversatz wird in ganzen Minuten angegeben. Er stellt die Differenz zwischen der lokalen Zeit der Heizung und UTC dar. Der Adapter akzeptiert Werte von -840 bis +720 Minuten. Die Einstellung ist für die zeitabhängigen Funktionen der Heizung relevant, etwa für ihr Wochenprogramm und ihre Timer.

`system.cloud_communication` steuert, ob die Heizung selbst mit der Mill-Cloud kommunizieren darf:

- `true`: Die Kommunikation mit der Cloud ist erlaubt.
- `false`: Die Kommunikation mit der Cloud ist deaktiviert.

Damit eine Änderung wirksam wird, ist ein Neustart der Heizung erforderlich. Verwenden Sie `system.reboot`, um den Steuer-MCU der Heizung neu zu starten. Der Adapter startet die Heizung nicht automatisch neu, wenn die Cloud-Kommunikation geändert wird. Diese Einstellung deaktiviert **nicht** die lokale Verbindung zwischen ioBroker und der Heizung. Die tatsächliche Cloud-Verbindung wird separat unter `control-status.connected_to_cloud` angezeigt.

## Gerätemanager

Jedes konfigurierte Gerät hat eine Karte im Geräte-Manager des Admins (Reiter _Geräte_, Admin 7.6.20 oder neuer). Die Karten dienen nur dem täglichen Betrieb; das Hinzufügen oder Entfernen von Geräten sowie alle Einstellungen erfolgen weiterhin in den Instanzeinstellungen und im Objektbaum.

- **Statuszeile:** Erreichbarkeit (`info.unreachable`; `true` bedeutet offline), Fehlermeldung (`status.operation_key`, als Warnung angezeigt, wenn nicht leer), ein Ein-/Aus-Schalter, eine Heizungsanzeige und der Status des offenen Fensters.
- **Ein/Aus:** Ein Klick fragt nach einer Bestätigung und schreibt `control-status.operation_mode`. Das Ausschalten setzt `Off`; das Einschalten stellt den zuletzt verwendeten Thermostatmodus wieder her (`Control individually`, `Weekly program` oder `Independent device`), Standard ist `Control individually`. Der Adapter speichert diesen Modus in `native.lastThermostatMode` des Geräteobjekts, sodass er einen Neustart übersteht; das Objekt wird nur geschrieben, wenn sich der Modus ändert.
- **Heizung:** Die Anzeige verwendet den für jeden Heizungstyp passenden Wert: Ölheizungen verwenden `control-status.current_power`, Paneel- und Speicherheizungen verwenden `control-status.control_signal`. WLAN-Steckdosen und Konvektionsheizungen verwenden `control_signal`, sofern verfügbar, andernfalls `current_power`.
- **Werte und Steuerelemente:** Raumtemperatur, Betriebsmodus (Auswahl), Solltemperatur und effektive Leistung aus `consumption.power`. Wenn für ein Gerät "Energie im Geräte-Manager anzeigen" aktiviert ist, zeigt die Karte zusätzlich dessen kumulierten Energieverbrauch (`consumption.energy`) in kWh an. Die angezeigte Summe verwendet die unabhängig ausgewählte Energiequelle und bleibt bei Neustarts des Adapters erhalten. Wenn die ausgewählte Energiequelle keine gültige Messung liefern kann, wird ein Hinweis angezeigt. Der Schieberegler für die Solltemperatur schreibt `control-status.set_temperature` und wird nur im Modus `Control individually` angezeigt, da nur dort der angezeigte Sollwert der Temperatur entspricht, die der Schieberegler einstellt. Im Modus `Off` meldet das Gerät 0 °C als Solltemperatur; in diesem Fall blendet die Karte den Sollwert aus.

Alle Steuerelemente schreiben dieselben Zustände wie ein Benutzer oder ein Skript (ack = false), daher gilt die Validierung des Adapters unverändert.

## vis-Widgets

Der Adapter bringt das Widget-Set _millheater_ für **vis 1** (`iobroker.vis` 1.x) mit: Gerätekarte, Telefonkarte, Raumtemperatur mit Ziel und − / +, Werte, Betriebsmodus, Gerätetitel, heutiger Betrieb mehrerer Geräte, Gesamtleistung und ein Verlaufsdiagramm. Jedes Widget benötigt nur das Geräteobjekt (`millheater.0.<mac>`) und findet seine Datenpunkte selbst. Fertige Ansichten für Tablet und Telefon finden Sie unter [`vis-templates/`](/#/docs/adapterref/iobroker.millheater/vis-templates/README.md).

- **Ein/Aus** schreibt `control-status.operation_mode`: Aus = `Off`, Ein = der zuletzt in diesem Browser beobachtete Thermostatmodus (Standard `Control individually`), niemals dauerhaftes Heizen.
- **Ziel − / +** schreibt `control-status.set_temperature` und ist nur in `Control individually` aktiviert.
- **Heizung:** Die Heizungsanzeige verwendet den für jeden Heizungstyp passenden Wert, wie im Abschnitt Geräte-Manager beschrieben.
- **Leistung:** Die Widgets und das Diagramm verwenden immer `consumption.power`; das ursprüngliche `control-status.current_power` bleibt unverändert und wird weiterhin dort verwendet, wo die eigene Heizaktivität des Heizkörpers ausgewertet wird. Wenn Sie zuvor `control-status.current_power` für das Verlaufsdiagramm aufgezeichnet haben, ändern Sie die Verlaufskonfiguration so, dass stattdessen `consumption.power` aufgezeichnet wird. Der bisherige Verlauf bleibt beim alten Datenpunkt und wird nicht automatisch übernommen.
- **Nicht verfügbare Leistung:** Leistungs-Widgets zeigen `– W` an, sobald `consumption.power_status` nicht `ok` ist, auch `waiting` direkt nach dem Start. So wird verhindert, dass ein zurückgehaltener oder initialer Zahlenwert als aktuelle Messung dargestellt wird.
- **Heutiger Betrieb:** Das Widget liest den Wochenplan aus `settings.weekly_program.timers`. Ist das Wochenprogramm nicht verfügbar, greift es auf den Betriebsmodus des Geräts für den aktuellen Tag zurück.

vis 2 wird noch nicht unterstützt.

## Verwendung des Adapters für Automatisierungen

Der Adapter kann mit ioBroker-Skripten, Blockly, Node-RED oder anderen Automatisierungswerkzeugen verwendet werden. Ein PV-Überschuss-Automatisierung kann zum Beispiel den verfügbaren Überschuss nutzen, um festzulegen, wie viel Heizleistung angefordert wird:

- Bei Ölheizungen wählen Sie eine Heizstufe von 40 %, 60 % oder 100 %.
- Bei Paneelheizungen stellen Sie die maximale Heizleistung zwischen 10 % und 100 % ein.
- Bei allen unterstützten Heizungstypen stellen Sie die Zieltemperatur zwischen 5 °C und 35 °C ein.

Verwenden Sie für diese Art der Automatisierung `Control individually`, damit das Wochenprogramm oder die Timer der Heizung die von ioBroker gesetzten Werte nicht überschreiben. Stellen Sie sicher, dass Ihre Automatisierung nicht mit anderen Steuerungen derselben Heizung kollidiert.

## Umfragen

Der Adapter aktualisiert jedes Gerät in den beiden Intervallen, die in den Adaptereinstellungen konfiguriert sind. Das schnelle Abfragen ist für Werte gedacht, die sich häufig ändern, etwa Raumtemperatur, Heizleistung und Betriebsart. Das langsame Abfragen aktualisiert Einstellungen und Werte, die sich normalerweise seltener ändern, etwa Temperaturvoreinstellungen, Sperren, Kalibrierung, Urlaubsmodus und Reglereinstellungen.

Die Intervalle werden für jede Heizung unabhängig verwaltet. Eine langsamere Antwort von einem Gerät verhindert nicht, dass die anderen konfigurierten Geräte aktualisiert werden.

## Entwicklung

Der Quellcode ist in TypeScript geschrieben.

Der Quellcode des VIS-1-Widgets wird in `src-vis/millheater.ts` gepflegt. Führen Sie `npm run watch:widgets` in einem separaten Terminal parallel zu `npm run watch` aus, wenn Sie an den Widgets arbeiten.

Führen Sie `npm run build` aus, bevor Sie manuell ein Paket mit `npm pack` erstellen. Der ioBroker-Dev-Server baut den Adapter automatisch, bevor er ihn packt.

## Entwicklungsrichtlinien

Der Adapter folgt den Entwicklungs- und Programmierrichtlinien von ioBroker.

Für Datenpunkte verwendet der Adapter die offiziellen ioBroker-Rollen.

### Statusaktualisierungen

Der Adapter verwendet `setStateChanged()` nach Möglichkeit für Aktualisierungen des jeweiligen Bundesstaates.

Dadurch werden unnötige Datenbankzugriffe und Zustandsänderungsereignisse vermieden, wenn sich ein Wert nicht geändert hat. Dies ist besonders nützlich für regelmäßig abgefragte Gerätedaten.

Der Adapter folgt diesen Prinzipien:

- Verbindungsstatusaktualisierungen werden nur dann geschrieben, wenn sich der Verbindungsstatus ändert.
- Gerätewerte werden nur dann geschrieben, wenn sich ihre Werte ändern.
- Ungültige oder fehlende API-Werte überschreiben niemals bestehende Zustände.
- Erfolgreich verarbeitete Schreibbefehle werden sofort bestätigt. `ack = true` Die

## Lokale API

Der Adapter kommuniziert direkt über die lokale HTTP-API mit Mill-Geräten. Für die lokale Kommunikation ist kein Mill-Cloud-Konto erforderlich. Die lokale API wird von Mill International AS bereitgestellt und ist in der [Dokumentation der REST-API der Generation 3](https://github.com/Mill-International-AS/Generation_3_REST_API) beschrieben.

Die Verfügbarkeit einzelner Funktionen hängt vom Heizungstyp und der Firmware ab.

## Changelog

### 0.9.0
- (@SmarthomeElektroniker) Add selectable power and energy sources and a cumulative energy counter per device. The original Mill data points remain unchanged.
- (@SmarthomeElektroniker) Add the external data point IDs to the device object tree and a reset for the internal energy counter.
- (@SmarthomeElektroniker) Use `consumption.power` in VIS widgets and the history chart. Existing history recorded from `control-status.current_power` is not transferred; change the history configuration to `consumption.power`.
- (@SmarthomeElektroniker) Show `– W` in VIS power widgets while the power status is not `ok`, including `waiting` after startup; the Device Manager energy line can be enabled per device.
- (@webbummler) Add an optional per-device age limit for external power values used to calculate energy.

### 0.8.0
- (@webbummler) Add a manual search in Admin to find Mill devices on the local network. Newly found devices are marked as **New** until the configuration is saved. The adapter does not search automatically.
- (@webbummler) Skip devices that are already configured. If a newly found device has a name that is already in use, its MAC address is added to distinguish it. Existing device names remain unchanged.
- (@webbummler) Show a status message in Admin while the device search is running.
- (@webbummler) Correct the roles of existing data points to follow ioBroker standards and ensure that online/offline indicators are displayed correctly. Existing device values and settings are preserved.
- (@webbummler) Update project dependencies.

### 0.7.0
- (@webbummler) Add the official ioBroker `info.unreachable` state for each device and use it in the Device Manager and VIS widgets; retain `info.connection` for backward compatibility.
- (@webbummler) Synchronize Admin translations, including host validation messages across all supported languages.

### 0.6.0
- (@webbummler) Improve state-write error handling and restore device values after failed writes.
- (@webbummler) Restore device values when writes are rejected because the pending-write queue is full.
- (@webbummler) Improve initialization recovery and ensure API requests resume after MAC changes, even when identity registration fails.
- (@webbummler) Validate IP addresses and hostnames consistently; allow optional TCP ports and reject unsupported syntax or port values.
- (@webbummler) Strengthen numeric validation and fix UTF-8 decoding of streamed API responses.
- (@webbummler) Reuse shared mode and weekly-program values; reorganize integration tests.
- (@webbummler) Test and document local date/time formats, including DST behavior.
- (@webbummler) Fix VIS weekly-program and heating displays; add storage-heater support.
- (@webbummler) Update project dependencies.

### 0.5.0
- (@webbummler) Add storage heater support and selectable PID or Slow PID temperature control for panel and storage heaters.
- (@webbummler) Add support for reading and editing weekly programs and one-time timers.
- (@webbummler) Show relative humidity reported by Wi-Fi sockets.

Older changelogs can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 webbummler [moin@webbummler.de](mailto:moin@webbummler.de)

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
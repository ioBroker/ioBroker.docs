---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.millheater/README.md
title: ioBroker.millheater
hash: qQlmtZXA/3VMUNtYaZGYiPyW5RS3HYLSmq4R/Y4Dqeg=
---
![Logo](../../../en/adapterref/iobroker.millheater/admin/millheater.png)

![Anzahl der Installationen](https://iobroker.live/badges/millheater-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/millheater-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.millheater.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.millheater.svg)
![Testen und Release](https://github.com/webbummler/ioBroker.millheater/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.millheater

## Um

Der `millheater` Der Adapter integriert Mill-Heizgeräte in ioBroker mithilfe der lokalen API des Heizgeräts.

Der Adapter ist für die intelligente Heizungsautomatisierung konzipiert. Er liefert die Werte und Steuerfunktionen, die zum Betrieb von Mill-Geräten von ioBroker benötigt werden, beispielsweise um überschüssigen Photovoltaikstrom (PV) zum Heizen zu nutzen.

Wählen Sie dazu als Betriebsmodus am Heizgerät ** `Control individually` **. In diesem Modus folgt das Heizgerät der von ioBroker vorgegebenen Zieltemperatur statt seines Wochenprogramms oder seiner Timer. Je nach Heizgerätetyp kann ioBroker außerdem die verfügbare Heizleistung anpassen.

Dadurch ist es beispielsweise möglich, überschüssige PV-Leistung zum Heizen zu nutzen, indem die Heizstufe automatisch an den verfügbaren Überschuss angepasst wird.

Der Adapter kommuniziert direkt über das lokale Netzwerk mit dem Heizgerät. Für die Kommunikation zwischen ioBroker und dem Heizgerät ist weder ein Mill-Cloud-Konto noch eine Cloud-Verbindung erforderlich.

Der Adapter unterstützt derzeit Millheat-Heizgeräte der Generation 3.

## Merkmale

- Lokale Kommunikation mit Mill-Geräten; keine Cloud-Verbindung erforderlich
- Mehrere Mill-Geräte in einer Adapterinstanz verwalten
- Unterstützung für Konvektions-, Öl- und Paneelheizungen sowie WLAN-Steckdosen
- Automatische Erkennung des angeschlossenen Gerätetyps
- Erkennung von Geräten anhand ihrer MAC-Adresse, auch nach einer Änderung der IP-Adresse
- Separater Status und separate Steuerung für jedes Gerät
- Raumtemperatur, Heizleistung und Gerätestatus
- Einstellen der Zieltemperatur und des Betriebsmodus
- Lesen und Ändern der Temperaturkalibrierung und der Temperaturvoreinstellungen
- Gerätespezifische Leistungsregelung für Öl- und Plattenheizungen
- Zusätzliche Modussteuerung für WLAN-Steckdosen
- Steuerung der Kindersicherung und der gewerblichen Sperre
- Einstellungen zur Erkennung eines geöffneten Fensters
- Einstellungen zur prädiktiven Heizung
- PID-Reglereinstellungen für Paneelheizkörper
- Urlaubsmodus und Zeitzoneneinstellungen
- Schnelle und langsame Abfrageintervalle trennen
- Optionale Abfrage bei ausgeschalteter Heizung
- Verbindungsstatus für jedes Gerät
- Geeignet für externe Automatisierung, einschließlich PV-Überschusssteuerung

## Anforderungen

- ioBroker
- Unterstützte Mill-Geräte der 3. Generation mit verfügbarer lokaler API
- Die Mill-Geräte und ioBroker müssen über das lokale Netzwerk erreichbar sein.
- Node.js 22 oder neuer, vorbehaltlich der Anforderungen der installierten ioBroker-Version

## Konfiguration

Konfigurieren Sie die Mill-Geräte in der Geräteliste des Adapters. Geben Sie für jedes Gerät die IP-Adresse oder den Hostnamen ein. Eine Adapterinstanz kann bis zu 84 Geräte verwalten.

Verwenden Sie eine feste IP-Adresse, eine DHCP-Reservierung oder einen Hostnamen, der zuverlässig zum Heizgerät auflöst. Die MAC-Adresse dient dazu, das physische Gerät unabhängig von seiner Netzwerkadresse zu identifizieren. Ändert sich die IP-Adresse, aktualisieren Sie sie in der Adapterkonfiguration; der Adapter kann das Gerät dann anhand seiner MAC-Adresse wiedererkennen.

### Konfigurationsparameter

| Parameter                  | Beschreibung                                                                          |   Standard |
| -------------------------- | ------------------------------------------------------------------------------------- | ---------: |
| Geräteadresse              | IP-Adresse oder Hostname jedes Mill-Geräts                                            |          — |
| HTTP-Timeout               | Maximale Wartezeit für eine API-Antwort in Sekunden                                   |          5 |
| Schnelles Abfrageintervall | Aktualisierungsintervall für häufig wechselnde Werte in Sekunden                      |         30 |
| Langsames Abfrageintervall | Aktualisierungsintervall für Einstellungen und seltener wechselnde Werte, in Sekunden |      86400 |
| `pollWhenOff`              | Die Umfrage wird fortgesetzt, während die Heizung ausgeschaltet ist.                  | Ermöglicht |

Timeout- und Abfrageintervalle müssen ganze Zahlen sein. Der Adapter überprüft die Werte in der Admin-Oberfläche und erneut beim Start.

- HTTP-Timeout: 1 bis 60 Sekunden
- Schnelles Abfrageintervall: mindestens das HTTP-Timeout plus 1 Sekunde; maximal 3.600 Sekunden (1 Stunde)
- Langsames Abfrageintervall: mindestens das schnelle Abfrageintervall plus das HTTP-Timeout; maximal 86.400 Sekunden (24 Stunden)

### Umfrage bei ausgeschalteter Heizung

Die Option `pollWhenOff` legt fest, ob der Adapter ein Heizgerät auch dann weiter abfragt, wenn es ausgeschaltet ist.

- **Aktiviert:** Die Abfrage läuft auch dann weiter, wenn das Heizgerät ausgeschaltet ist. Dies ist sinnvoll, wenn das Heizgerät auch außerhalb von ioBroker ein- oder ausgeschaltet werden kann.
- **Deaktiviert:** Sobald der Adapter erkennt, dass das Heizgerät ausgeschaltet ist (`operation_mode = Off`), wird die Abfrage für dieses Gerät beendet. Ein externes Einschalten wird bei beendeter Abfrage nicht erkannt. Um die Kommunikation wieder aufzunehmen, schalten Sie das Heizgerät über ioBroker ein oder starten Sie den Adapter neu.

Wenn eine externe Steuerung oder die Erkennung eines extern eingeschalteten Heizgeräts erforderlich ist, lassen Sie diese Option aktiviert.

## Unterstützte Heizgerätetypen

Der Adapter unterstützt die folgenden Gerätetypen der Mill Generation 3:

- Konvektionsheizungen
- Ölheizungen
- Paneelheizkörper
- WLAN-Steckdosen

Der Adapter erkennt den Gerätetyp anhand der von der Mill-API gemeldeten Informationen und stellt gegebenenfalls die entsprechenden gerätespezifischen Einstellungen bereit.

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

Paneelheizkörper bieten außerdem zusätzliche Einstellungen für ihren PID-Temperaturregler; diese sind in der Datenpunktübersicht unten beschrieben.

### WLAN-Steckdosen

WLAN-Steckdosen stellen den beschreibbaren Datenpunkt `settings.additional_mode` bereit. Er akzeptiert ganzzahlige Werte von `0` bis `4` und wählt einen der zusätzlichen, vom Gerät unterstützten Steckdosenmodi aus.

### Konvektionsheizungen

Konvektionsheizgeräte stellen die gemeinsamen Temperatur-, Status- und Einstellungsdaten bereit, die das Gerät unterstützt. Sie verfügen nicht über die oben aufgeführten zusätzlichen Steuerungen für Öl-, Paneel- oder Steckdosengeräte.

## Betriebsmodi und Temperatur

Der Datenpunkt `control-status.operation_mode` zeigt den aktuellen Betriebsmodus an und kann zum Ändern des Modus verwendet werden.

| Wert                   | Beschreibung                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `Off`                  | Das Gerät ist ausgeschaltet.                                                                                       |
| `Weekly program`       | Das Heizgerät folgt seinem Wochenplan.                                                                             |
| `Independent device`   | Das Heizgerät arbeitet unabhängig vom Wochenprogramm und kann Timer verwenden.                                     |
| `Control individually` | Das Heizgerät folgt der von ioBroker vorgegebenen Zieltemperatur, ohne Timer oder das Wochenprogramm zu verwenden. |

Verwenden Sie für die Steuerung durch ioBroker, insbesondere für die PV-Überschussautomatisierung, ** `Control individually` **. So wird verhindert, dass das Wochenprogramm oder Timer die von Ihrer Automatisierung verwaltete Zieltemperatur verändern.

Die Zieltemperatur wird über `control-status.set_temperature` gesetzt. Werte von 5 °C bis 35 °C werden akzeptiert. Die Zieltemperatur kann auch geändert werden, während das Heizgerät ausgeschaltet ist. Je nach Gerät meldet das Heizgerät den neuen Wert unter Umständen erst zurück, wenn es wieder eingeschaltet wird.

Die Datenpunkte `settings.temperature.comfort`, `settings.temperature.sleep` und `settings.temperature.away` konfigurieren die gespeicherten Voreinstellungen für Komfort-, Schlaf- und Abwesenheitstemperatur. Sie akzeptieren Werte von 5 °C bis 35 °C und ändern die aktuelle Zieltemperatur nicht direkt.

## Geräteidentifizierung

Der Adapter verwendet die MAC-Adresse, um jedes physische Mill-Gerät zu identifizieren. Die IP-Adresse oder der Hostname dient der Kommunikation mit dem Gerät; er ist nicht dessen Identität.

- Dieselbe MAC-Adresse identifiziert dasselbe physische Gerät, auch wenn sich dessen konfigurierte IP-Adresse ändert.
- Eine abweichende MAC-Adresse an einer konfigurierten Adresse wird als ein anderes Gerät behandelt.
- Zuvor bekannte Geräte können anhand ihrer MAC-Adresse wiedererkannt werden.
- Falls eine MAC-Adresse fehlt oder ungültig ist, wird eine bereits festgelegte Geräteidentität beibehalten.

Der Adapter durchsucht das Netzwerk nicht automatisch nach Geräten unter unbekannten Adressen. Melden zwei konfigurierte Geräte dieselbe MAC-Adresse, wird das doppelte Gerät deaktiviert, damit es die Daten des Geräts, das dieser MAC-Adresse bereits zugeordnet ist, nicht überschreibt.

## Datenpunkte

Der Adapter legt für jedes erkannte Mill-Gerät einen eigenen Datenpunktbaum an. Die Geräte-ID basiert auf der MAC-Adresse. Gerätespezifische Einstellungen stehen nur für den jeweiligen Heizgerätetyp zur Verfügung.

Die folgende Übersicht zeigt den grundlegenden Aufbau:

```text
millheater.0
├── info
│   └── connection
└── <device MAC address>
    ├── info
    │   ├── connection
    │   ├── name
    │   ├── host
    │   └── deviceType
    ├── status
    │   ├── name
    │   ├── custom_name
    │   ├── version
    │   ├── operation_key
    │   └── mac_address
    ├── control-status
    │   ├── ambient_temperature
    │   ├── connected_to_cloud
    │   ├── control_signal
    │   ├── current_power
    │   ├── lock_active
    │   ├── open_window_active_now
    │   ├── operation_mode
    │   ├── raw_ambient_temperature
    │   ├── set_temperature
    │   └── switched_on
    ├── settings
    │   ├── additional_mode                 (Wi-Fi socket)
    │   ├── child_lock
    │   ├── commercial_lock
    │   ├── heating_level_percentage        (oil heater)
    │   ├── limited_heating_power           (panel heater)
    │   ├── open_window
    │   │   ├── enabled
    │   │   ├── drop_temperature_threshold
    │   │   ├── drop_time_range
    │   │   ├── increase_temperature_threshold
    │   │   ├── increase_time_range
    │   │   └── max_time
    │   ├── pid_parameters                  (panel heater)
    │   │   ├── kp
    │   │   ├── ki
    │   │   ├── kd
    │   │   ├── kd_filter_N
    │   │   └── windup_limit_percentage
    │   ├── predictive_heating_type
    │   ├── temperature
    │   │   ├── comfort
    │   │   ├── sleep
    │   │   └── away
    │   ├── temperature_calibration_offset
    │   └── vacation_mode
    │       ├── period
    │       └── reset
    └── system
        ├── cloud_communication
        ├── reboot
        └── timezone_offset
```

Der Datenpunkt `millheater.0.info.connection` auf Instanzebene hat den Wert `true`, sobald mindestens ein konfiguriertes Gerät verbunden ist. Jedes Gerät besitzt zusätzlich einen eigenen Datenpunkt `info.connection`.

### Geräteinformationen – `info`

| Zustand      | Beschreibung                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------- |
| `connection` | Verbindung zur lokalen API des Heizgeräts; unabhängig davon, ob das Heizgerät eingeschaltet ist |
| `name`       | Im Adapter für dieses Gerät konfigurierter Name                                                 |
| `host`       | Konfigurierte IP-Adresse oder konfigurierter Hostname                                           |
| `deviceType` | Erkannter Typ: `Oil`, `Panel`, `Wi-Fi Socket`, `Convection` oder `Unknown`                      |

### Gerätestatus – `status`

| Zustand         | Beschreibung                                             | Lesen | Schreiben |
| --------------- | -------------------------------------------------------- | :---: | :-------: |
| `name`          | Vom Heizgerät gemeldeter Modellname                      |   ✓   |           |
| `custom_name`   | Auf dem Heizgerät gespeicherter benutzerdefinierter Name |   ✓   |     ✓     |
| `version`       | Vom Heizgerät gemeldete Versionsinformationen            |   ✓   |           |
| `operation_key` | Vom Heizgerät gemeldeter Bedienschlüssel                 |   ✓   |           |
| `mac_address`   | MAC-Adresse zur Identifizierung des Heizgeräts           |   ✓   |           |

Der benutzerdefinierte Name kann über `status.custom_name` geändert werden. Er muss 1 bis 32 Zeichen lang sein; führende und abschließende Leerzeichen werden entfernt.

### Aktuelle Werte – `control-status`

| Zustand                   | Beschreibung                                                      | Einheit | Lesen | Schreiben |
| ------------------------- | ----------------------------------------------------------------- | ------- | :---: | :-------: |
| `ambient_temperature`     | Aktuelle Raumtemperatur einschließlich des Kalibrierungsversatzes | °C      |   ✓   |           |
| `raw_ambient_temperature` | Raumtemperatur ohne Kalibrierungsversatz                          | °C      |   ✓   |           |
| `connected_to_cloud`      | Ob die Heizung derzeit mit der Mill-Cloud verbunden ist           |         |   ✓   |           |
| `control_signal`          | Aktuelle Reglerausgabe                                            | %       |   ✓   |           |
| `current_power`           | Aktuelle Heizleistung                                             | W       |   ✓   |           |
| `lock_active`             | Vom Heizgerät gemeldeter Sperrstatus                              |         |   ✓   |           |
| `open_window_active_now`  | Aktueller Status der Fensteröffnungserkennung                     |         |   ✓   |           |
| `operation_mode`          | Aktueller Betriebsmodus                                           |         |   ✓   |     ✓     |
| `set_temperature`         | Aktuelle Zieltemperatur                                           | °C      |   ✓   |     ✓     |
| `switched_on`             | Ob die Heizung eingeschaltet ist                                  |         |   ✓   |           |

### Allgemeine Einstellungen – `settings`

| Zustand                          | Beschreibung                                               | Werte                       | Lesen | Schreiben |
| -------------------------------- | ---------------------------------------------------------- | --------------------------- | :---: | :-------: |
| `child_lock`                     | Kindersicherung aktivieren oder deaktivieren               | `true` / `false`            |   ✓   |     ✓     |
| `commercial_lock`                | Gewerbliche Sperre aktivieren oder deaktivieren            | `true` / `false`            |   ✓   |     ✓     |
| `predictive_heating_type`        | Vorausschauendes Heizverhalten auswählen                   | `Off`, `Simple`, `Advanced` |   ✓   |     ✓     |
| `temperature_calibration_offset` | Gemessene Raumtemperatur anpassen                          | -30 bis +30 °C              |   ✓   |     ✓     |
| `temperature.comfort`            | Gespeicherte Voreinstellung für die Komforttemperatur      | 5–35 °C                     |   ✓   |     ✓     |
| `temperature.sleep`              | Gespeicherte Voreinstellung für die Schlaftemperatur       | 5–35 °C                     |   ✓   |     ✓     |
| `temperature.away`               | Gespeicherte Voreinstellung für die Abwesenheitstemperatur | 5–35 °C                     |   ✓   |     ✓     |

Die vorausschauende Heizung bestimmt, wie sich die Heizung auf eine geplante Temperaturänderung vorbereitet:

- **Aus:** Die Temperatur ändert sich zum geplanten Zeitpunkt.
- **Einfach:** Die Heizung beginnt früher mit dem Aufheizen, und zwar mit einer festen Vorlaufzeit pro Grad.
- **Erweitert:** Die Heizung schätzt die benötigte Vorlaufzeit anhand des erlernten Raumverhaltens.

### Erkennung offener Fenster – `settings.open_window`

Diese Einstellungen steuern die Erkennung offener Fenster der Heizung. Deren aktueller Status wird separat unter `control-status.open_window_active_now` angezeigt.

| Zustand                          | Beschreibung                                                               | Einheit  | Lesen | Schreiben |
| -------------------------------- | -------------------------------------------------------------------------- | -------- | :---: | :-------: |
| `enabled`                        | Erkennung offener Fenster aktivieren oder deaktivieren                     |          |   ✓   |     ✓     |
| `drop_temperature_threshold`     | Temperaturabfall, der erforderlich ist, um ein offenes Fenster zu erkennen | °C       |   ✓   |     ✓     |
| `drop_time_range`                | Zeitraum, in dem der Temperaturabfall ausgewertet wird                     | Sekunden |   ✓   |     ✓     |
| `increase_temperature_threshold` | Von der Erkennungsfunktion verwendeter Temperaturanstieg                   | °C       |   ✓   |     ✓     |
| `increase_time_range`            | Zeitraum, in dem der Temperaturanstieg ausgewertet wird                    | Sekunden |   ✓   |     ✓     |
| `max_time`                       | Maximale Dauer eines Ereignisses der Erkennung offener Fenster             | Sekunden |   ✓   |     ✓     |

Wenn die Erkennung offener Fenster aktiv ist und die Heizung einen plötzlichen Temperaturabfall feststellt, kann sie das Heizen vorübergehend einstellen. Die Heizung nimmt den normalen Betrieb wieder auf, sobald die konfigurierten Temperaturbedingungen erfüllt sind oder die maximale Dauer erreicht ist.

### PID-Regler – `settings.pid_parameters` (nur Paneelheizungen)

Paneelheizungen bieten Zugriff auf die Einstellungen des PID-Reglers. Das Ändern der PID-Parameter schaltet den Regler der Heizung in den PID-Modus.

| Zustand                   | Beschreibung                      | Akzeptierte Werte | Lesen | Schreiben |
| ------------------------- | --------------------------------- | ----------------- | :---: | :-------: |
| `kp`                      | Proportionalverstärkung           | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `ki`                      | Integralverstärkung               | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `kd`                      | Differenzialverstärkung           | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `kd_filter_N`             | Parameter des Differenzialfilters | Endliche Zahl ≥ 0 |   ✓   |     ✓     |
| `windup_limit_percentage` | Grenzwert für den Integralanteil  | 0–100 %           |   ✓   |     ✓     |

Ändern Sie diese Werte nur, wenn Sie ihre Auswirkung auf die Temperaturregelung verstehen. Mill veröffentlicht keine Obergrenzen für die ersten vier Parameter; der Adapter prüft daher nur, dass sie endlich und nicht negativ sind, legt aber keine zusätzliche Höchstgrenze fest.

### Urlaubsmodus – `settings.vacation_mode`

Der Status `period` enthält Beginn und Ende des Urlaubszeitraums als JSON-Zeichenkette. Damit legen Sie fest, wann die Heizung in den Urlaubsmodus wechseln und ihn wieder verlassen soll. Geben Sie die Datumsangaben in lokaler Zeit im Format `DD.MM.YYYY HH:mm` ein:

```json
{
  "start": "15.01.2027 12:30",
  "end": "20.01.2027 18:00"
}
```

Jedes Datum kann `null` sein, wenn es nicht benötigt wird. Sind beide Daten gesetzt, muss das Ende später als der Beginn liegen. Um beide Daten zu löschen, schreiben Sie `true` in `settings.vacation_mode.reset`. Nach dem Befehl kehrt der Status auf `false` zurück.

### Systemfunktionen – `system`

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

## Entwicklungsrichtlinien

Der Adapter folgt den Entwicklungs- und Programmierrichtlinien von ioBroker.

Für Datenpunkte verwendet der Adapter die offiziellen ioBroker-Rollen.

### Statusaktualisierungen

Der Adapter verwendet `setStateChanged()` nach Möglichkeit für Aktualisierungen des jeweiligen Bundesstaates.

Dadurch werden unnötige Datenbankzugriffe und Zustandsänderungsereignisse vermieden, wenn sich ein Wert nicht geändert hat. Dies ist besonders nützlich für regelmäßig abgefragte Gerätedaten.

Der Adapter folgt diesen Prinzipien:

- Gerätewerte werden nur dann geschrieben, wenn sich ihre Werte ändern.
- Erfolgreich verarbeitete Schreibbefehle werden sofort bestätigt. `ack = true` Die
- Verbindungsstatusaktualisierungen werden nur dann geschrieben, wenn sich der Verbindungsstatus ändert.
- Ungültige oder fehlende API-Werte überschreiben niemals bestehende Zustände.

## Lokale API

Der Adapter kommuniziert direkt über die lokale HTTP-API mit Mill-Geräten. Für die lokale Kommunikation ist kein Mill-Cloud-Konto erforderlich. Die lokale API wird von Mill International AS bereitgestellt und ist in der [Dokumentation der REST-API der Generation 3](https://github.com/Mill-International-AS/Generation_3_REST_API) beschrieben.

Die Verfügbarkeit einzelner Funktionen hängt vom Heizungstyp und der Firmware ab.

## Changelog

### Unreleased

- Add child-lock, commercial-lock and cloud-communication controls.
- Add open-window detection settings and predictive heating configuration.
- Add Comfort, Sleep and Away temperature presets.
- Add PID controller settings for panel heaters.
- Add time-zone offset and vacation-period settings.
- Extend device information and status data points.

### 0.2.4

- Device custom names can now be changed directly via ioBroker. Input validation ensures names contain 1–32 characters.

### 0.2.3

- Improve security and reliability of API communication and logging.
- Improve device identification and replacement handling, including after adapter restarts.
- Improve management of historical device data while protecting active devices and their existing values.
- Ensure consistent handling of the operating mode reported by the Mill API.
- Extend integration tests for security, reliability and device management.

### 0.2.2

- Improve API security and reliability: external response data is sanitized before logging, response sizes and total request durations are limited, and pending state changes are capped at 10 per device.

### 0.2.1

- Update dependencies.

### 0.2.0

- **BREAKING:** The adapter now supports multiple Mill devices within a single instance. The configuration and device data point structure have changed. Existing scripts and visualizations may need to be adapted.
- Introduce per-device handling for status, polling and control.
- Identify physical devices by MAC address, including recognition after an IP address change.
- Handle device replacement and previously known devices.
- Add the `pollWhenOff` option to control polling while a heater is switched off.
- Improve device-specific state handling and write operations.
- Improve configuration validation and polling behaviour.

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
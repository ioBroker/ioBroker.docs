---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md
title: Fahrzeug- und Ladegerätekonfiguration
hash: h/Rxyd/F7B2GU+lkmoWfyrby5xwRFslTZGG+Lcrl3mY=
---
# Fahrzeug- und Ladegerätekonfiguration

_Teil der [ioBroker.tibberlink-Dokumentation](/#/adapters/tibberlink) ._

Tibber betreibt zwei separate APIs mit unterschiedlichen Zwecken:

- **Developer GraphQL API** (`api.tibber.com`) – Energiepreise, Verbrauchshistorie und der Pulse-Live-Feed. Darauf hat man mit dem Standard-Tibber-API-Token (von [developer.tibber.com](https://developer.tibber.com) ) Zugriff.
- **Tibber Data API** (`data-api.tibber.com`) — IoT-Gerätedaten für gekoppelte Fahrzeuge, Ladegeräte, Wärmepumpen und Wechselrichter. Dies ist eine neuere, separate REST-API, die eine eigene OAuth2-Client-Registrierung erfordert.

Die APIs ersetzen einander nicht – sie ergänzen sich. Die hier beschriebene Fahrzeug- und Ladegerätfunktion nutzt die Daten-API und benötigt daher neben dem Haupt-API-Token eigene Zugangsdaten.

> Entwickler-/Forschungsnotizen zur Data API (Endpunkte, Geräteschema, Funktionen) befinden sich in [../info/TibberDataAPI.md](/#/docs/adapterref/iobroker.tibberlink/info/TibberDataAPI.md) .

## Voraussetzungen

1. Öffnen Sie <https://data-api.tibber.com/clients/manage> und klicken Sie auf **+ Neuer Client** .

 <img src="dataApi1.png" width="938" alt="Tibber Data API Client Management">

2. Geben Sie dem Kunden einen Namen (z. B. `ioBrokerTibber`), die **Umleitungs-URI** genau auf den Wert setzen. `http://localhost/` (mit abschließendem Schrägstrich) und aktivieren Sie mindestens diese Bereiche:

   - `data-api-homes-read`
   - `data-api-vehicles-read`
   - `data-api-chargers-read`

    <img src="dataApi2.png" width="938" alt="Create client form with scopes">

3. Klicken Sie auf **„Erstellen“** . Kopieren Sie sofort die **Client-ID** und **den Client-Schlüssel** – der Schlüssel wird nur einmal angezeigt.

 <img src="dataApi3.png" width="938" alt="Client created with ID and Secret">

4. Öffnen Sie die Registerkarte **„Fahrzeuge & Ladegeräte“** in der Adapterkonfiguration, geben Sie beide Werte ein und speichern Sie.
5. Starten Sie den Adapter neu. Es wird eine **Warnung** protokolliert, die die sofort einsatzbereite Autorisierungs-URL mit Ihrer bereits eingetragenen Client-ID enthält:
   ```
   [tibberDataAPI]: no auth code configured — please authorize. URL: https://thewall.tibber.com/connect/authorize?client_id=<your-id>&...
   ```
6. Öffnen Sie diese URL in einem Browser und melden Sie sich mit Ihrem Tibber-Konto an, um Zugriff zu gewähren.
7. Der Browser wird umleiten zu `http://localhost/` und zeigt einen Verbindungsfehler an – das ist **zu erwarten und korrekt** . Kopieren Sie die vollständige URL aus der Adressleiste (sie enthält `?code=...`).

 <img src="dataApi4.png" width="938" alt="Browser showing localhost connection refused with code in URL">

8. Fügen Sie die vollständige URL in das Feld **„Auth-Code“** in der Adapterkonfiguration ein und speichern Sie die Einstellungen.
9. Der Adapter tauscht den Code gegen Tokens aus und beginnt mit dem Polling. Das Feld „Authentifizierungscode“ wird automatisch geleert.

Der Adapter speichert das Aktualisierungstoken intern und erneuert das Zugriffstoken automatisch, sodass dieser einmalige Autorisierungsschritt nicht wiederholt werden muss.

## Fehlerbehebung bei der Autorisierung

Wenn das Protokoll anzeigt `initialization failed: HTTP 400 …` Nach dem Einfügen des Autorisierungscodes sind die häufigsten Ursachen:

- **Der Code ist nur einmal verwendbar und kurzlebig.** Ein Autorisierungscode kann genau einmal ausgetauscht werden und verfällt innerhalb weniger Minuten. Wenn Sie den Ablauf zuvor manuell getestet haben (und dabei den Code verbraucht haben) oder zu lange gewartet haben, lehnt Tibber den Austausch mit HTTP 400 ab. `invalid_grant` Ein Neustart des Adapters hilft **nicht** – er versucht lediglich, den bereits ausgeführten Code erneut auszuführen. Führen Sie die Schritte 5–8 mit **neuem** Code erneut aus und fügen Sie ihn anschließend sofort ein.
- **Verwenden Sie ausschließlich die vom Adapter protokollierte Autorisierungs-URL.** Diese enthält die vom Adapter erwarteten PKCE-Parameter. Eine selbst erstellte Autorisierungs-URL (andere) `code_challenge` Der Austausch schlägt immer fehl. Bei einem fehlgeschlagenen Austausch protokolliert der Adapter diese URL erneut als Warnung, sodass Sie den Datenfluss direkt neu starten können.
- **Die Redirect-URI muss exakt `http://localhost/` lauten** (mit abschließendem Schrägstrich) und mit dem für den Client registrierten Wert übereinstimmen.

Bei einem fehlgeschlagenen Austausch enthält das Protokoll die Fehlerantwort von Tibber (Statuscode und Inhalt, z. B. `invalid_grant`) und nicht nur "Request failed with status code 400".

## Verfügbare Staaten

Fahrzeugdaten werden geschrieben nach `Vehicles.<VIN>.*`:

| Zustand               | Beschreibung                                                 |
| --------------------- | ------------------------------------------------------------ |
| `ChargingStatus`      | Aktueller Ladestatus                                         |
| `HomeId`              | Zugehörige Tibber-Haus-ID                                    |
| `LastSeen`            | Zeitstempel, wann das Gerät zuletzt von Tibber gesehen wurde |
| `LastUpdated`         | Zeitstempel der letzten Datenaktualisierung                  |
| `PlugStatus`          | Steckerverbindungsstatus                                     |
| `Range`               | Restreichweite in km                                         |
| `StateOfCharge`       | Batterieladestand in %                                       |
| `TargetStateOfCharge` | Zielladezustand in %                                         |

Die Daten des Ladegeräts werden geschrieben an `Chargers.<id>.*` Da die Ladefunktionen je nach Hersteller variieren können (z. B. go-e, Wallbox Pulsar Plus), wird jede gemeldete Funktion als eigener Zustand definiert, benannt nach der Funktion-ID der Data API (Punkte werden durch Unterstriche ersetzt) und mit der von der API bereitgestellten Beschreibung versehen. Typische Zustände sind:

| Zustand                            | Beschreibung                                                 |
| ---------------------------------- | ------------------------------------------------------------ |
| `connector_status`                 | Ladeanschlussstatus                                          |
| `charging_status`                  | Ladestatus des Ladegeräts                                    |
| `charging_current_max`             | Maximal zulässiger Ladestrom (A)                             |
| `charging_current_offlineFallback` | Notstromversorgung bei Ausfall des Ladegeräts (A)            |
| `grid_phaseCount`                  | Anzahl der zum Laden verwendeten Phasen                      |
| `HomeId`                           | Zugehörige Tibber-Haus-ID                                    |
| `LastSeen`                         | Zeitstempel, wann das Gerät zuletzt von Tibber gesehen wurde |
| `LastUpdated`                      | Zeitstempel der letzten Datenaktualisierung                  |

## Umfrageintervall

Das Abfrageintervall kann auf der Registerkarte **Fahrzeuge & Ladegeräte** konfiguriert werden (1–60 Minuten, Standard: 5 Minuten).
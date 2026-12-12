---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.bmw/README.md
title: ioBroker.bmw
hash: 1CPJy9Tg3X1qiAzVNbaOEUdLRC2awYJfcXo+f3qQCJA=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.bmw.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.bmw.svg)
![node-lts](https://img.shields.io/node/v-lts/iobroker.bmw?style=flat-square)
![Libraries.io-Abhängigkeitsstatus für die neueste Veröffentlichung](https://img.shields.io/librariesio/release/npm/iobroker.bmw?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/TA2k/iobroker.bmw?style=flat-square)
![GitHub-Repo-Größe](https://img.shields.io/github/repo-size/TA2k/iobroker.bmw?logo=github&style=flat-square)
![GitHub-Commit-Aktivität](https://img.shields.io/github/commit-activity/m/TA2k/iobroker.bmw?logo=github&style=flat-square)
![GitHub letzter Commit](https://img.shields.io/github/last-commit/TA2k/iobroker.bmw?logo=github&style=flat-square)
![GitHub-Issues](https://img.shields.io/github/issues/TA2k/iobroker.bmw?logo=github&style=flat-square)
![GitHub-Workflow-Status](https://img.shields.io/github/actions/workflow/status/TA2k/iobroker.bmw/test-and-release.yml?branch=master&logo=github&style=flat-square)
![SNYK Bekannte Schwachstellen](https://snyk.io/test/github/TA2k/ioBroker.bmw/badge.svg)
![Beta](https://img.shields.io/npm/v/iobroker.bmw.svg?color=red&label=beta)
![Stabil](https://iobroker.live/badges/bmw-stable.svg)
![Installiert](https://iobroker.live/badges/bmw-installed.svg)
![NPM](https://nodei.co/npm/iobroker.bmw.png?downloads=true)

<img src="admin/bmw.png" alt="Logo" width="200">

# ioBroker.bmw

## Versionen

## BMW-Adapter für ioBroker

Dieser Adapter integriert BMW-Fahrzeuge in ioBroker mithilfe der neuen BMW CarData API mit OAuth2-Authentifizierung und Echtzeit-MQTT-Streaming. Er ermöglicht die umfassende Überwachung von Fahrzeugdaten für alle mit Ihrem BMW-Konto verknüpften BMW-Modelle.

## Sentry

Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden. Weitere Informationen und Hinweise zum Deaktivieren der Fehlerberichterstattung finden Sie in der [Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry#plugin-sentry) !

## Datenaktualisierung während des Ladevorgangs

Während des Ladevorgangs kann es vorkommen, dass der Akkustand nicht per Stream aktualisiert wird, da sich das Fahrzeug im Schlaf-/Standby-Modus befindet. Beim Einschalten des Fahrzeugs werden die Daten aktualisiert. Sie können eine Aktualisierung über die API auslösen. `bmw.0.vin.remote.fetchViaAPI`

## Datenpunktbeschreibung

Eine detaillierte Beschreibung der Datenpunkte finden Sie hier: [telematic.json](https://github.com/TA2k/ioBroker.bmw/blob/master/telematic.json)

## Einrichtungsanleitung

### 1. BMW ConnectedDrive Portal einrichten

1. Besuchen Sie das BMW ConnectedDrive Portal: **<https://www.bmw.de/de-de/mybmw/vehicle-overview>** oder <https://www.mini.de/de-de/mymini/vehicle-overview>
2. Navigieren Sie zum Bereich **BMW CarData** (dort sehen Sie verschiedene Servicekategorien).

![BMW Portal – Übersicht](../../../en/adapterref/iobroker.bmw/img/bmw-portal-overview.png)

3. Klicken Sie auf die Schaltfläche **„CarData-Client erstellen“** .
4. Kopieren Sie die Client-ID.
5. Warten Sie 30 Sekunden
6. Klicken Sie auf CarData API
7. Warten Sie 30 Sekunden
8. Klicken Sie auf CarData Streaming

![CarData-Client-Einrichtung](../../../en/adapterref/iobroker.bmw/img/cardata-client-setup.png)

## **WICHTIG** : Klicken Sie auf einen Dienst und warten Sie 30 Sekunden, falls eine Fehlermeldung erscheint. Klicken Sie dann erneut. Klicken Sie nicht auf „Gerät Authentifizieren“. Geben Sie die Client-ID in den iobroker-Einstellungen ein. Falls dies nicht funktioniert, versuchen Sie es mit Kleinbuchstaben.

### 2. CarData-Streaming-Konfiguration

**SIE MÜSSEN CARDATA STREAMING KONFIGURIERN UND ALLE 244 DATENPUNKTE AUSWÄHLEN**

Nachdem Sie Ihre Client-ID erstellt haben, konfigurieren Sie das Streaming:

1. Suchen Sie im Abschnitt CarData nach **„CARDATA STREAMING“.**
2. Der Konfigurationsstatus sollte als **„bereit“** angezeigt werden.
3. Beachten Sie den Zeitstempel **„Letztes Konfigurationsupdate“** .

![CarData-Streaming-Einrichtung](../../../en/adapterref/iobroker.bmw/img/cardata-streaming-setup.png)

4. Klicken Sie auf die Schaltfläche **„Datenauswahl ändern“** .
5. **Wählen Sie ALLE Kategorien aus** (Fahrzeugstatus, Ladevorgang, Fahrtdaten usw.).
6. **Überprüfen Sie alle 244 einzelnen Datenpunkte manuell.**
7. Oder geben Sie dies in der Google Developer Console ein und drücken Sie F12. `document.querySelectorAll('label.chakra-checkbox:not([data-checked])').forEach(l => l.click());`
8. Speichern Sie Ihre Konfiguration, indem Sie gegebenenfalls auf **„Stream löschen“** klicken, um sie zurückzusetzen, und konfigurieren Sie sie anschließend neu.

**Ohne die Auswahl aller Datenpunkte liefert MQTT-Streaming keine vollständigen Daten!**

### 3. Adapterkonfiguration

1. Geben Sie Ihre **Client-ID** in den Adaptereinstellungen ein.
2. Wählen Sie Ihre **Fahrzeugmarke** (BMW, Mini, Toyota Supra)
3. **Aktualisierungsintervall** festlegen (mindestens 10 Minuten aufgrund des API-Kontingents)
4. Konfigurieren Sie bei Bedarf **die Liste der zu ignorierenden Fahrgestellnummern.**

### 3a. Optionale Live-Telemetrie von ABRP (A Better Route Planner).

Der Adapter kann Telemetriedaten der BMW-Hochvoltbatterie ohne OBD-Dongle an ABRP weiterleiten. Diese Funktion ist standardmäßig deaktiviert und erzeugt keine zusätzlichen BMW-API-Aufrufe. Sie verwendet ausschließlich aktuelle Daten, die der Adapter bereits über BMW MQTT-Streaming oder die konfigurierte Telematikaktualisierung empfängt. Die primäre SoC-Datenquelle ist `vehicle.drivetrain.batteryManagement.header`; `vehicle.powertrain.electric.battery.stateOfCharge.displayed` wird als Kompatibilitäts-Fallback verwendet.

Sie benötigen zwei ABRP-Zugangsdaten:

1. Erstellen Sie einen kostenlosen **Telemetry-API-Schlüssel** unter <https://abetterrouteplanner.com/home/app/api-keys/telemetry> .
2. In ABRP speichern/wählen Sie Ihr Fahrzeug aus, öffnen Sie die Live-Dateneinstellungen, verknüpfen Sie den **generischen** Anbieter und kopieren Sie das fahrzeugspezifische Token.
3. Aktivieren Sie ABRP in den BMW-Adaptereinstellungen und geben Sie den Telemetrie-API-Schlüssel ein.
4. Fügen Sie pro Fahrzeug eine Zeile mit der BMW-Fahrzeugidentifikationsnummer (VIN) und dem entsprechenden ABRP-Generic-Token hinzu.
5. Speichern/starten Sie die Instanz neu und warten Sie auf ein aktuelles BMW SoC-Update.

Es werden nur diese Werte übertragen:

- `soc`: Aktueller Ladezustand der Hochvoltbatterie in Prozent
- `utc`: Originaler BMW-Messzeitstempel
- `is_charging`: `1` während des aktiven Ladevorgangs, ansonsten `0`
- `is_dcfc`: `1` für Gleichstromladung und `0` Für Wechselstrom, wird nur während des Ladevorgangs gesendet.
- `est_battery_range` Verbleibende elektrische Reichweite in Kilometern

Der Adapter sendet weder die Fahrzeugidentifikationsnummer (VIN), den Standort, die Geschwindigkeit, die Route noch den Fahrverlauf an ABRP. API-Schlüssel und generische Token werden als geschützte, verschlüsselte Einstellungen gespeichert und niemals in Adapterstatus oder Protokolle geschrieben.

Die ABRP-Konfiguration erfordert ioBroker Admin 8.2.0 oder neuer, damit die Fahrzeugtoken in der Konfigurationstabelle korrekt verschlüsselt und entschlüsselt werden. Installationen, die von der älteren Doppelverschlüsselungskonfiguration betroffen sind, werden zur Laufzeit wiederhergestellt. Geben Sie nach dem Update jedes generische Token erneut ein und speichern Sie es, um die gespeicherten Einstellungen zu migrieren.

Der ABRP-Telemetrie-API-Schlüssel wird in den v1-APIs übertragen. `Authorization: APIKEY ...` Im Header werden lediglich das fahrzeugspezifische generische Token und die Telemetrie-JSON-Daten als URL-codierte Anfrageparameter gesendet; der API-Schlüssel ist nicht in der Anfrage-URL enthalten.

ABRP erlaubt maximal zwei Telemetrieanfragen pro Sekunde und API-Schlüssel. Der Adapter wendet einen gemeinsamen Limiter auf alle konfigurierten Fahrzeuge, Wiederholungsversuche und manuelle Sendevorgänge an. Wenn BMW MQTT einen Burst sendet, werden ältere, noch nicht gesendete Werte durch die neuesten SoC-Werte für die jeweilige Fahrgestellnummer ersetzt, anstatt unbegrenzt in der Warteschlange zu bleiben.

Der Status ist unten verfügbar. `bmw.0.VIN.abrp.*` Diese Objekte werden aus der lokalen ABRP-Konfiguration vor der BMW-Fahrzeugerkennung erstellt und stehen daher auch dann zur Verfügung, wenn das BMW REST-Kontingent erschöpft ist. `lastAttempt` protokolliert eine ausgehende Anfrage, `lastSuccess` Und `lastSoc` werden erst aktualisiert, nachdem ABRP sie akzeptiert hat, und `lastError` Enthält den HTTP-Status sowie, falls verfügbar, die bereinigte Fehlermeldung von ABRP. Der Adapter protokolliert außerdem die erste akzeptierte Aktualisierung auf Informationsebene und abgelehnte Aktualisierungen auf Warnebene. `sendNow` Die Schaltfläche sendet lediglich einen zwischengespeicherten, noch aktuellen SoC erneut und löst niemals eine BMW API-Anfrage aus. Die Verfügbarkeit von „Live“ ist weiterhin davon abhängig, wann BMW CarData einen neuen SoC veröffentlicht; ein Fahrzeug im Ruhemodus wird möglicherweise nicht sofort aktualisiert.

Nach jedem Start des Adapters wird der zuletzt gültige gespeicherte SoC-Wert einmalig als aktueller Initialisierungswert gesendet. Dadurch kann die ABRP-Verbindung getestet werden, während sich das Fahrzeug im geparkten Zustand oder im Ruhemodus befindet. Dieser einmalige Startwert verwendet die Sendezeit als `utc` Alle späteren Live-Updates verwenden den ursprünglichen BMW-Messzeitstempel und müssen die übliche Aktualitätsprüfung bestehen. Für den Seed wird kein zusätzlicher BMW-API-Aufruf durchgeführt.

### 3b. Optionales Spritmonitor.de-Ladeprotokoll

Der Adapter kann jeden abgeschlossenen Ladevorgang als Eintrag für Ihr Fahrzeug auf [Spritmonitor.de](https://www.spritmonitor.de) hinterlegen, einer kostenlosen Website, die Verbrauch und Kosten aus Ihren Tankvorgängen und Ladungen berechnet. Diese Funktion ist standardmäßig deaktiviert. Es werden nur Ladevorgänge übermittelt, die nach dem Einschalten enden; ältere Ladevorgänge werden nicht nachträglich übertragen.

Der Adapter speichert keine eigenen Ladesitzungen. Die Daten zum Ladevorgang stammen daher aus dem Ladeverlauf von BMW:

- Meldet der MQTT-Stream, dass das Ladekabel abgezogen wurde (`vehicle.body.chargingPort.combinedStatus`, ersatzweise `vehicle.body.chargingPort.status`), wartet der Adapter fünf Minuten und sendet dann **einen** `chargingHistory`-Aufruf.
- Hat BMW die Sitzung noch nicht abgeschlossen, fragt der Adapter nach 30 Minuten, 2 Stunden, 6 Stunden und 24 Stunden erneut nach. Dies geschieht jedoch nur nach einem Anstecken, bei dem der Stream ein Laden des Fahrzeugs angezeigt hat.
- Jeder Aufruf zählt auf das Tageskontingent von 50 CarData-Aufrufen. Der erste Aufruf nach dem Abziehen erfolgt, solange noch Aufrufe verfügbar sind; die Wiederholungen warten, solange weniger als 10 Aufrufe übrig sind, damit die telematische Aktualisierung nie ausgehungert wird.
- Ihr BMW-CarData-Stream muss den Status des Ladeanschlusses enthalten. Ohne ihn erkennt der Adapter das Abziehen nicht; die Schaltfläche `checkNow` unten funktioniert trotzdem.

Einrichtung:

1. Legen Sie ein kostenloses Konto auf Spritmonitor.de an und fügen Sie das Fahrzeug hinzu (Kraftstoffart **Elektrizität**, mit seiner **Batteriekapazität**: ohne diese lehnt Spritmonitor den Ladestand ab, und der Adapter sendet die Ladung dann ohne ihn und protokolliert eine Warnung).
2. Öffnen Sie auf Spritmonitor.de **Passwort ändern → API-Zugriffstoken → Neues Token erstellen** und kopieren Sie das Token.
3. Aktivieren Sie das Spritmonitor-Ladeprotokoll in den Einstellungen des BMW-Adapters und fügen Sie je Fahrzeug eine Zeile mit der BMW-FIN (VIN) und dem Token hinzu. Lassen Sie die Fahrzeug-ID leer, wenn das Konto nur ein Elektrofahrzeug enthält. Andernfalls geben Sie die Nummer aus der Adresse der Fahrzeugseite ein (zum Beispiel `1234567` aus `https://www.spritmonitor.de/en/detail/1234567.html`); das Protokoll listet die infrage kommenden Fahrzeuge auf, sobald sie benötigt werden.

Jeder Ladevorgang wird aus BMWs Sitzungsdaten als ein Eintrag erstellt:

| Spritmonitor        | Aus dem BMW-Ladeverlauf                                                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Datum               | `endTime`, in der Zeitzone der Sitzung                                                                                                               |
| Kilometerstand      | `mileage`, umgerechnet in die Einheit des Spritmonitor-Fahrzeugs                                                                                     |
| Menge (kWh)         | `energyConsumedFromPowerGridKwh`, als an der Ladestation gemessen markiert                                                                           |
| Art, Ladestand      | `displayedSoc`: voll ab 99,5 %, sonst teilweise mit dem Ladestand; der erste Eintrag eines leeren Spritmonitor-Tanks wird als Erstbefüllung markiert |
| Ladedauer, Leistung | `totalChargingDurationSec`, höchste `averagePowerGridKw` der Ladeblöcke                                                                              |

Sitzungen ohne Energie- oder Kilometerangabe werden übersprungen. Es werden keine FIN und keine Routendaten übermittelt.

Zwei optionale Spalten je Fahrzeug:

- **Heimstrompreis pro kWh.** Der BMW-Verlauf enthält keinen Preis. Wenn Sie Ihren Heimtarif eintragen (zum Beispiel `0.32`), erhält ein Ladevorgang innerhalb von 200 m um den Standort von ioBroker (Systemeinstellungen → Haupteinstellungen) als Gesamtkosten Energie × Preis, in der Währung, die über der Tabelle eingestellt ist (ISO-Code wie auf Spritmonitor.de, Standard `EUR`). Ladevorgänge an anderen Orten erhalten keine Kosten, sodass ein öffentlicher oder Schnellladepreis nie geschätzt wird; Sie können ihn auf der Website ergänzen. Die Kosten basieren auf BMWs eigener Energieangabe und nicht auf Ihrem Zähler, weshalb sie um einige Prozent abweichen können. Der Standort von ioBroker wird nur verglichen, nie übermittelt.
- **Standort** (standardmäßig aus). Sendet außerdem die Position des Ladevorgangs (`chargingLocation.mapMatchedLatitude/Longitude`), eine kurze Adresse und, wenn nicht zu Hause geladen wird, den Ladepunktbetreiber, sofern alle möglichen Ladepunkte von BMW denselben Betreiber nennen. Bei einem Ladevorgang zu Hause ist dies Ihre Heimadresse. Auf Spritmonitor.de sind diese Felder nur für Sie sichtbar (Tooltip in der Eintragsliste, API, CSV-Export); die öffentliche Fahrzeugseite zeigt sie nie an.

Jeder Eintrag erhält eine aus der Sitzung abgeleitete ID (ein gesalzener Hash aus FIN und Sitzungsbeginn). Spritmonitor speichert ein erneutes Senden mit derselben ID als denselben Eintrag, sodass eine verlorene Antwort nie ein Duplikat erzeugt, und das Sendeprotokoll in `bmw.0.VIN.spritmonitor.sentLog` verhindert, dass ein Ladevorgang nach einem Neustart doppelt gesendet wird.

Wird ein Fahrzeug ausgeschaltet (oder die gesamte Funktion), wird der Sendestand dieses Fahrzeugs zurückgesetzt. Wird es wieder eingeschaltet, beginnt die Übertragung ab diesem Zeitpunkt, statt die Ladevorgänge der Pause nachzuholen. Wie bei der ABRP-Tabelle benötigt die Token-Spalte ioBroker Admin 8.2.0 oder neuer, damit sie verschlüsselt korrekt gespeichert wird.

Der Adapter identifiziert sich gegenüber Spritmonitor mit einer Anwendungs-ID, die Spritmonitor für diesen Adapter ausgestellt hat. Sie gewährt ohne Ihr eigenes Token keinen Zugriff und ist daher Teil des Quellcodes. Token werden als geschützte verschlüsselte Einstellungen gespeichert und nie in Datenpunkte oder Protokolle geschrieben.

Der Status ist unterhalb von `bmw.0.VIN.spritmonitor.*` verfügbar: `status` (`waiting`, `ok`, `token_refused`, `app_refused`, `no_vehicle`, `error`), `lastSuccess`, `lastEntryId` und `lastError`. Ein abgelehntes Token oder Fahrzeug pausiert das Senden für sechs Stunden, und die Ladevorgänge warten so lange. `app_refused` bedeutet, dass Spritmonitor diese Adapterversion nicht mehr akzeptiert; aktualisieren Sie den Adapter. Antwortet Spritmonitor nicht, versucht der Adapter es stündlich erneut und gibt einen Ladevorgang erst nach drei Serverfehlern auf. Die Schaltfläche `checkNow` fordert sofort neue Ladevorgänge bei BMW an; dies kostet einen CarData-Aufruf.

### 4. Authentifizierungsprozess

1. Schalten Sie den Adapter ein.
2. Überprüfen Sie die Protokolle auf die OAuth2-Autorisierungs-URL.
3. Besuchen Sie die URL und melden Sie sich mit Ihrem BMW-Konto an.
4. Autorisieren Sie die Anwendung
5. Der Adapter wird nach der Autorisierung automatisch fortgesetzt.

## Datenstruktur

Fahrzeugdaten sind organisiert unter `bmw.0.VIN.*` Wo `VIN` steht für Ihre Fahrzeugidentifikationsnummer:

### Hauptordnerstruktur

- ** `bmw.0.VIN.api.*` ** - API-Daten (periodische Aktualisierungen)
  - Die Daten wurden über die BMW CarData REST API via .remote abgerufen.
  - Nutzt das API-Kontingent (50 Aufrufe pro 24 Stunden).

- ** `bmw.0.VIN.stream.*` ** - Stream-Daten (Echtzeit-MQTT)
  - Daten, die über Echtzeit-MQTT-Streaming oder remote.fetchViaAPI empfangen werden.
  - Sofortige Aktualisierungen bei Änderungen der Fahrzeugdaten
  - Beinhaltet alle 244 konfigurierten Datenpunkte

### Verfügbare API-Endpunkte (konfigurierbar)

Sie können diese Endpunkte in den Adaptereinstellungen aktivieren/deaktivieren (BMW CarData API v1):

- `bmw.0.VIN.api.basicData.*` - Fahrzeuginformationen, Modell, Marke, Baureihe ✅ **(Standard: Aktiviert)**
- `bmw.0.VIN.api.chargingHistory.*` - Ladevorgänge und Verlauf ✅ **(Standard: Aktiviert)**
- `bmw.0.VIN.api.image.*` - Fahrzeugbild dient nur zu Darstellungszwecken
- `bmw.0.VIN.api.locationBasedChargingSettings.*` - Standortspezifische Ladepräferenzen und -einstellungen
- `bmw.0.VIN.api.smartMaintenanceTyreDiagnosis.*` - Intelligentes Reifenwartungssystem und Reifendiagnose

### Metadaten

- `bmw.0.VIN.lastStreamViaAPIUpdate` - Zeitstempel der letzten Datenaktualisierung (API)
- `bmw.0.VIN.lastStreamUpdate` - Zeitstempel der letzten Aktualisierung des MQTT-Streams

## Echtzeit-Updates

Der Adapter empfängt Echtzeit-Updates per MQTT-Streaming, wenn:

- Das Auto befindet sich nicht im Schlaf-/Standby-Modus.
- Fahrzeugstatusänderungen (Türen, Fenster, Lichter)
- Aktualisierungen zum Ladestatus
- Standortänderungen während der Fahrt
- Klimaanlagenaktivierung
- Servicebenachrichtigungen

## Fernbefehle

**Verfügbare Fernbedienungen:**

Die BMW CarData API ist nur lesend nutzbar. Daher bietet dieser Adapter keine Funktion zum direkten Senden von Fahrzeugbefehlen. Um Befehle wie die Klimatisierung aus ioBroker auszulösen, siehe die unten stehende [Umgehungslösung mit iOS-Kurzbefehlen](#ios-shortcuts-workaround). Für Fernsteuerungsfunktionen verwenden Sie:

**Offizielle BMW Lösungen:**

- **MyBMW Mobile App** – Volle Fernbedienungsfunktionalität
- **BMW ConnectedDrive Portal** – Webbasierte Fahrzeugverwaltung
- **BMW Alexa Skill** – Sprachsteuerungsintegration mit Amazon Alexa für Befehle wie:
  - „Alexa, bitte BMW, mein Auto zu verriegeln.“
  - "Alexa, bitte BMW, die Klimaanlage einzuschalten."
  - "Alexa, bitte BMW, meine Lichter blinken zu lassen."

**In diesem Adapter verfügbare Fernbedienungen:**

- `fetchViaAPI` - Aktuelle Telematikdaten über die Container-API abrufen
- `basicData` - Fahrzeuggrundinformationen aktualisieren (Modell, Marke, Baureihe)
- `chargingHistory` - Ladevorgänge der letzten 30 Tage abrufen
- `image` - Aktuelles Fahrzeugbild abrufen
- `locationBasedChargingSettings` - Standortbasierte Ladepräferenzen abrufen
- `smartMaintenanceTyreDiagnosis` - Reifendiagnosedaten abrufen

_Hinweis: Dies sind ausschließlich Datenabrufbefehle – Fahrzeugsteuerungsbefehle werden von der BMW CarData API nicht unterstützt._

### Umgehungslösung mit iOS-Kurzbefehlen

Sie können ein iPhone mit der My BMW App verwenden, um Fahrzeugbefehle wie die Klimatisierung aus ioBroker auszulösen. ioBroker sendet eine E-Mail oder eine Telegram-Nachricht an Ihr iPhone, eine Automatisierung in der **Kurzbefehle**-App von Apple erkennt diese, und eine BMW-Kurzbefehlsaktion startet die Klimatisierung. Der Fahrzeugbefehl wird von der My BMW App gesendet; dadurch wird der CarData API keine Befehlsunterstützung hinzugefügt.

#### iPhone vorbereiten

1. Öffnen Sie die **My BMW App**, gehen Sie zu Ihrem Profil und richten Sie **"Siri und iOS-Steuerung"** ein oder erlauben Sie diese Option.
2. Öffnen Sie **Kurzbefehle** und erstellen Sie eine Automatisierung. Je nach iOS-Version verwenden Sie **Automation > +** oder erstellen einen Kurzbefehl mit **+**, wählen **Bearbeiten** und fügen unter **Wenn** einen Automatisierungsauslöser hinzu. Falls Ihre Version KI-generierte Kurzbefehle anbietet, können Sie die Automatisierung auch beschreiben und anschließend Auslöser, Filter und BMW-Aktion im Editor prüfen.
3. Fügen Sie die My-BMW-Aktion **"Klimaanlage starten"** oder **"Climatize (Control Center)"** hinzu und wählen Sie bei Aufforderung Ihr Fahrzeug aus. Verwenden Sie die BMW-Aktion selbst und nicht eine Aktion, die nur die App öffnet. Führen Sie sie einmal manuell aus, um erforderliche Berechtigungen zu erteilen, und prüfen Sie, ob sie funktioniert.
4. Aktivieren Sie die Automatisierung und konfigurieren Sie sie so, dass sie ohne Bestätigung läuft: Wählen Sie je nach Oberfläche **Sofort ausführen** oder deaktivieren Sie **"Vor dem Ausführen bestätigen"**. Falls nötig, erlauben Sie in den Datenschutzeinstellungen, dass der Kurzbefehl auch bei gesperrtem iPhone ausgeführt werden kann. Für den unbeaufsichtigten Betrieb muss die gewählte BMW-Aktion außerdem ohne zusätzliche Face-ID-Prüfung oder sonstige Bestätigung ausgeführt werden.

#### Option 1: E-Mail

1. Richten Sie das Empfangspostfach in **Apple Mail** auf dem iPhone ein. Die E-Mail muss tatsächlich in diesem Postfach auf dem Gerät eintreffen.
2. Wählen Sie den Auslöser **E-Mail** ("Wenn ich eine E-Mail erhalte"). Legen Sie beide Filter fest: **Absender** ist die von ioBroker verwendete Adresse, und **Betreff enthält** `BMW Klima an`. Verwenden Sie einen eigenen Betreff, damit nicht zusammenhängende E-Mails den Befehl nicht auslösen.
3. Verwenden Sie die BMW-Klimaaktion und die oben beschriebenen Einstellungen für die automatische Ausführung.
4. Senden Sie in ioBroker über Ihren E-Mail-Adapter immer dann eine E-Mail an dieses Postfach, wenn der gewünschte Auslöser eintritt, zum Beispiel bei einem Tastendruck oder nach einem Zeitplan. Verwenden Sie den konfigurierten Absender und den Betreff `BMW Klima an`.

Das folgende Beispiel zeigt die Absender- und Betreff-Filter, die aktivierte Automatisierung, die deaktivierte Bestätigung und die BMW-Klimaaktion:

![iOS-E-Mail-Automatisierung mit Betreff BMW Klima an und der BMW-Klimaaktion](../../../en/adapterref/iobroker.bmw/img/siri.png)

#### Option 2: Telegram

1. Konfigurieren Sie Ihren ioBroker-Telegram-Adapter so, dass er eine Nachricht an das Telegram-Konto auf Ihrem iPhone sendet. Stellen Sie sicher, dass Benachrichtigungen für den empfangenden Chat aktiviert sind und das Gerät erreichen.
2. Wählen Sie in Kurzbefehle den Auslöser **Mitteilung** und wählen Sie **Telegram**: **"Wenn ich eine Mitteilung von Telegram erhalte"**. Diese Option erfordert eine iOS-Version, die den Mitteilungsauslöser bietet. Falls er auf Ihrem Gerät nicht verfügbar ist, verwenden Sie stattdessen die E-Mail-Option.
3. Filtern Sie die Benachrichtigung so, dass sie genau Ihrem Befehlstext entspricht, zum Beispiel `BMW Klima an`. Fügen Sie bei Bedarf vor der BMW-Aktion eine **Wenn**-Bedingung hinzu, um den Text zu vergleichen. Führen Sie die Aktion nur aus, wenn der Text übereinstimmt.
4. Fügen Sie **"Klimaanlage starten"** oder **"Climatize (Control Center)"** aus My BMW hinzu und aktivieren Sie die automatische Ausführung wie oben beschrieben.
5. Lassen Sie ioBroker genau `BMW Klima an` senden, wenn der gewählte Auslöser eintritt. Die eingehende Telegram-Benachrichtigung löst dann die BMW-Aktion aus.

SMS ist eine weitere Option, wenn Ihre ioBroker-Installation SMS versenden kann: Verwenden Sie den Auslöser **Nachricht** mit dem erwarteten Absender und Befehlstext und führen Sie anschließend dieselbe BMW-Aktion aus.

Testen Sie den gesamten Ablauf bei gesperrtem iPhone. Das iPhone muss online sein und die E-Mail bzw. Benachrichtigung empfangen können; Verzögerungen bei der Zustellung verzögern auch den Fahrzeugbefehl. Weitere Befehle lassen sich auf die gleiche Weise einrichten, sofern My BMW für Ihr Fahrzeug eine passende Kurzbefehl-Aktion bereitstellt.

Apple dokumentiert die Einrichtung der Automatisierung und die Berechtigungen im [Benutzerhandbuch für Kurzbefehle](https://support.apple.com/guide/shortcuts/add-automations-apdfbdbd7123/ios). Menünamen und verfügbare Auslöser können sich je nach iOS- und My-BMW-App-Version unterscheiden.

## Fehlerbehebung

### Authentifizierungsprobleme (400 Bad Request)

Falls Authentifizierungsfehler auftreten:

1. Überprüfen Sie, ob die CarData-API für Ihre Client-ID aktiviert ist.
2. Stellen Sie sicher, dass CarData Streaming aktiviert ist.
3. Prüfen Sie, ob alle 244 Datenpunkte ausgewählt sind.
4. Erwägen Sie, Ihre Client-ID neu zu generieren.

### Keine MQTT-Daten

Falls Sie keine Echtzeit-Updates erhalten:

1. Überprüfen Sie, ob CarData Streaming abonniert und aktiv ist.
2. Stellen Sie sicher, dass alle Datendeskriptoren (244 Punkte) ausgewählt sind.
3. Prüfen Sie, ob Ihr Fahrzeug CarData-Streaming unterstützt.
4. Starten Sie den Adapter nach Änderungen der Deskriptorkonfiguration neu.

### API-Kontingent überschritten

Der Adapter verwaltet das Limit von 50 API-Aufrufen pro 24 Stunden automatisch:

- **Deaktivieren Sie unnötige API-Endpunkte** in den Adaptereinstellungen, um die Kontingentnutzung zu reduzieren.
- Erhöhen Sie das Aktualisierungsintervall, wenn Sie häufig an Ihre Kontingentgrenzen stoßen.
- MQTT-Streaming wird nicht auf das API-Kontingent angerechnet und liefert Echtzeitdaten.
- Jeder aktivierte API-Endpunkt verwendet einen Kontingentaufruf pro Aktualisierungsintervall

### Fehlende Daten im API-Ordner

Wenn Sie die erwarteten Daten nicht sehen in `VIN.api.*`:

1. Prüfen Sie, ob der entsprechende Endpunkt in den Adaptereinstellungen aktiviert ist.
2. Prüfen Sie, ob Sie Ihr API-Kontingent überschritten haben (Adapterprotokolle prüfen).
3. Einige Endpunkte sind möglicherweise nicht für alle Fahrzeugtypen verfügbar.
4. Prüfen Sie die Adapterprotokolle auf spezifische Endpunktfehler (404, 403 usw.).

### Datenquellen verstehen

- ** `VIN.api.*` ** - Wird periodisch aktualisiert, abhängig vom Intervall und den aktivierten Endpunkten
- ** `VIN.stream.*` ** - Wird in Echtzeit über MQTT aktualisiert, wenn sich die Fahrzeugdaten ändern
- ** `VIN.lastUpdate` ** - Zeitstempel der letzten Datenaktualisierung (API oder MQTT)
- ** `VIN.lastStreamUpdate` ** - Zeitstempel der letzten MQTT-Stream-Aktualisierung

## Quelle

Dieser Adapter ist verfügbar unter: <https://github.com/TA2k/ioBroker.bmw>

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 5.1.0 (2026-12-10)

- (FundF) add optional Spritmonitor.de charging log: each finished charge from BMW's charging history becomes one entry in the owner's vehicle on Spritmonitor.de, fetched once after the unplug
- (HombachC) enable type checking and build step in CI; fail CI if the committed `build/` does not match a fresh build of `src/`
- (HombachC) migrate the adapter to TypeScript (sources in `src/`, compiled to `build/`); no functional changes
- (HombachC) split `src/main.ts` into modules under `src/lib/` (auth, CarData requests/quota, vehicles, telematic container, remote API, MQTT, reverse geocoding, ABRP states); no functional changes
- (HombachC) updated dependencies

### 5.0.7 (2026-12-04)

- (HombachC) enable automated npm releases via GitHub Actions with npm trusted publishing (provenance) and GitHub releases; align npm scripts (`test` incl. integration, `make`)
- (HombachC) add unit tests for token refresh, reverse-geocode debounce, telematic container fallback and charging history paging
- (HombachC) retry vehicle discovery and always schedule periodic telematic updates when the vehicle lookup fails at startup (e.g. DNS not ready after a host reboot); network errors without a server response no longer count against the daily API quota
- (HombachC) updated @iobroker/testing to 6.3.4
- (HombachC) add typings for the session, quota and map state to prepare a later TypeScript migration
- (HombachC) updated dependencies
- (HombachC) add @iobroker/types as a direct devDependency

### 5.0.6 (2026-11-18)

- (HombachC) report MQTT as connected only after a successful subscription acknowledgement
- (TA2k) add optional ABRP live telemetry using per-vehicle Generic tokens
- (TA2k) send charging state, DC charging state, and estimated electric range alongside SoC
- (TA2k) enforce the ABRP limit of two requests per second and API key across all vehicles and retries
- (TA2k) encrypt and protect ABRP credentials and expose sanitized delivery status states
- (TA2k) create ABRP diagnostics independently of BMW REST quota and log ABRP response errors without credentials
- (TA2k) stop further BMW CarData REST calls temporarily after the server reports quota error `CU-429` and preserve that cooldown across adapter restarts
- (TA2k) prevent BMW OAuth refresh tokens from appearing in debug logs
- (HombachC) updated iobroker/testing
- (HombachC) updated dependencies

### 5.0.5 (2026-10-26)

- (TA2k) container now includes non-streaming data keys again (e.g. charging level), so the adapter shows more values
- (TA2k) existing installations update to the new container automatically

### 5.0.4 (2026-10-19)

- (TA2k) fixed unnecessary container cleanup that used up the daily API request limit
- (TA2k) fixed telematic data fetching (CU-400): the container now uses only the data keys BMW accepts
- (TA2k) existing installations update to the new container automatically
- (HombachC) fixed repochecker error
- (HombachC) fixed translations
- (HombachC) updated dependencies

### Old Changes see CHANGELOG OLD

## License

MIT License

Copyright (c) 2021-2026 TA2k <tombox2020@gmail.com>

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
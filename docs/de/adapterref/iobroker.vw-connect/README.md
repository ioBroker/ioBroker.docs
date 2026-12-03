---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vw-connect/README.md
title: ioBroker.vw-connect
hash: EChgPeMw9f4aSvgiJl2vHNCi0H6c3f5DyX0/V5s/gUY=
---
![Logo](../../../en/adapterref/iobroker.vw-connect/admin/vw-connect.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.vw-connect.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.vw-connect.svg)
![Abhängigkeitsstatus](https://img.shields.io/david/ta2k/iobroker.vw-connect.svg)
![Bekannte Sicherheitslücken](https://snyk.io/test/github/ta2k/ioBroker.vw-connect/badge.svg)
![NPM](https://nodei.co/npm/iobroker.vw-connect.png?downloads=true)
![Travis-CI](https://img.shields.io/travis/ta2k/ioBroker.vw-connect/master.svg)

# IoBroker.vw-connect
## Vw-connect-Adapter für ioBroker
Adapter für VW We Connect, We Connect ID, We Charge, myAudi, Skoda Connect, Seat Connect und We Connect Go

Bitte aktualisieren Sie Ihr System auf Node 10. <https://forum.iobroker.net/topic/22867/how-to-node-js-f%C3%BCr-iobroker-richtig-updaten>

## Kurzfassung (Stand Juni 2026)
VW hat den klassischen App-Login für **VW ID, CUPRA und SEAT** abgeschaltet. Für diese Marken funktionieren nur noch zwei Wege - beide unten konfigurierbar, lassen sich auch parallel laufen:

- **EU Data Act Portal** - kostenlos, läuft automatisch nach einmaliger Browser-Aktivierung im Portal, liefert ein detailliertes Datenpaket aber **nur alle 15 Minuten** und ist in der Praxis **unzuverlässig**: das Auto liefert nur Daten wenn es gerade aktiv ist (fahren, laden, Klima), parkende Autos erzeugen leere Datasets. Außerdem hat das Portal selbst öfter 5xx-Aussetzer.
- **Tibber Data API (empfohlen)** - kostenlos, **liefert aktuelle Werte** (SoC, Reichweite, Lade-Status). **Man muss kein Tibber-Stromkunde sein**, nur einen Tibber-Account in der App anlegen. Beim Anlegen verlangt die App eine deutsche Adresse - die muss **nicht korrekt sein**, irgendeine plausible Straße/PLZ reicht. Dann das Fahrzeug in der App verbinden und einen OAuth-Client unter <https://data-api.tibber.com/clients/manage> registrieren (Details in der Adapter-UI).

Für die anderen Marken (Audi, MyŠKODA, Seat Elli, ŠKODA Powerpass, Audi DataPlug, ŠKODA Alt, VW Connect Go) funktioniert der klassische Login weiterhin.

## VW ID: Das EU-Data-Act-Portal ist seit 2026-06-01 die einzige Datenquelle
VW hat den klassischen VW-ID-OAuth-Client (`a24fba63-...`) am **01.06.2026** eingestellt. Der IdP unter `identity.vwgroup.io/oidc/v1/authorize` liefert für diesen Client HTTP 403 mit einer Auth0-Fehlerseite zu "tenant misconfiguration" zurück; der BFF-Spiegel unter `emea.bff.cariad.digital/auth/v1/idk/oidc/authorize` verhält sich genauso. Die Clients anderer Marken (Audi `cc29b87a-...`, Skoda `3ea88bf9-...`, Seat/Cupra `f85e5b69-...`, VW Passenger Cars EU-Data-Act `9b58543e-...`) sind nicht betroffen.

Für `config.type === "id"` verzichtet der Adapter nun vollständig auf die klassische Anmeldung und stützt sich stattdessen auf die **Tibber Data API (empfohlen)** oder das Portal nach dem EU Data Act. **Sie MÜSSEN mindestens eines davon einrichten, da sonst keine Daten fließen.** Siehe die Abschnitte "Tibber Data API" und "EU Data Act portal" weiter unten.

## Cupra / SEAT: klassische Anmeldung deaktiviert (seit 2026-06-10)
Das Cupra/SEAT-OLA-Backend (`ola.prod.code.seat.cloud.vwgroup.com`) begann etwa 2026-06 mit der Durchsetzung von **Firebase App Check** mit dem Anbieter **Play Integrity**. Jeder API-Aufruf benötigt nun einen `X-Firebase-AppCheck`-Header. Das dekompilierte MyCupra-2.18.0-APK bestätigt: Ein OkHttp-Interceptor (`es.seat.ola.attestation.interceptor.AppCheckInterceptor`, Firebase-Projekt `ola-apps-prod`, App-ID `1:530284123617:android:9b9ba5a87c7ffd37fbeea0`) hängt das Token automatisch an. Ohne es gibt der Server `403 Forbidden device detected, missing-device-token` zurück.

Play-Integrity-Tokens werden von **Google Play Services auf einem echten Android-Gerät** mit dem registrierten SHA-256-Zertifikat der APK-Signatur erzeugt. Ein Node.js-Adapter kann sie nicht erzeugen. Es gibt keine dokumentierte Umgehung.

Für `config.type === "seatcupra"` und `"seat"` überspringt der Adapter jetzt die klassische Anmeldung. **Verwenden Sie stattdessen die Tibber Data API (empfohlen) oder das Portal des EU Data Act** - beide funktionieren weiterhin für Cupra- und SEAT-Fahrzeuge. Siehe die Abschnitte unten.

## Optional: EU Data Act-Portal als zusätzliche Datenquelle (seit v0.9.0)
Für alle VW-Konzernmarken (VW, Audi, Škoda, Seat, Cupra) kann die Adapter-Instanz **zusätzlich** die fortlaufenden 15-Minuten-Datensätze nutzen, die VW über das EU-Data-Act-Portal unter <https://eu-data-act.drivesomethinggreater.com> bereitstellt. Dies ist **optional** - die klassische markenspezifische Anmeldung ist die primäre Quelle und funktioniert auch allein. Der EU-Data-Act-Pfad fügt pro Datensatz einige hundert zusätzliche Datenpunkte hinzu (größtenteils Diagnose-, Konfigurations- und Berichtsfelder) unter `<vin>.statuseudata.*` (snake_case-Namen mit Punkten wie `battery_state_report.soc`, `mileage.value`, `parking_brake`, `charging_state_report.current_charge_state`).

Dasselbe Portal bedient alle Marken - nur der OIDC-Marken-Schlüssel unterscheidet sich. Der Adapter wählt anhand der konfigurierten `type` den richtigen aus:

| Adapter `type` | Marke gemäß EU Data Act |
| `VW ID / Volkswagen App`               | `VOLKSWAGEN_PASSENGER_CARS`     |
| `Audi E-tron`, `Audi DataPlug`         | `AUDI`                          |
| `MyŠKODA`, `ŠKODA Alt`                 | `SKODA`                         |
| `My SEAT`                              | `SEAT`                          |
| `My CUPRA`                             | `CUPRA`                         |
| `My CUPRA`                             | `CUPRA`                         |

Um dies zu aktivieren, müssen Sie **einmalig in einem Browser** eine kontinuierliche Datenanfrage einrichten; der Adapter lädt nur herunter, was das Portal bereitstellt, und kann die Anfrage nicht selbst für Sie erstellen. Wenn Sie diesen Schritt überspringen, funktioniert der Adapter trotzdem einwandfrei, nur der EU-Data-Act-Teil bleibt im Log stumm.

### Einrichtung der Datenanfrage (einmalig, im Browser)
1. Öffnen Sie <https://eu-data-act.drivesomethinggreater.com/> und **melden Sie sich mit Ihrem markenspezifischen Konto an** (mit derselben E-Mail-Adresse und demselben Passwort, die Sie in der Volkswagen / myAudi / MyŠKODA / SEAT Connect / MyCUPRA App und in den Einstellungen dieses Adapters verwenden).
2. Gehen Sie zu **Data clusters → Vehicle overview**.
3. Klicken Sie auf **Connect your car**, falls Ihre VIN noch nicht aufgelistet ist, und folgen Sie den Anweisungen auf dem Bildschirm zur Kopplung und Zustimmung.
4. Klicke **Benutzerdefinierte Daten anfragen** ("Get customised data"). Hinweis vom Portal: es kann immer nur eine benutzerdefinierte Datenanfrage gleichzeitig aktiv sein.
5. **Vereinbarung gemäß Artikel 4 EU Data Act** ankreuzen ("Ich bestätige, dass ich die Vereinbarung gemäß Artikel 4 EU Data Act gelesen und akzeptiert habe.") → **Weiter**.
6. **Data Cluster auswählen**: **All data** anhaken ("All EU Data Act relevant data points"). Andere Cluster nur wenn du gezielt einschränken willst - picking only some restricts what `<vin>.statuseudata.*` will contain.
7. **Name des Datenpakets** vergeben (frei wählbar, z.B. "ioBroker"). Erscheint später als `_dataset_name`-Prefix in den Filenames.
8. **Frequenz wählen**: **Alle 15 Minuten**. Andere Optionen (täglich) liefern nicht genug Auflösung für Live-Werte.
9. **Dauer**: **Kein Enddatum** (fortlaufend ohne Enddatum).
10. Anfrage absenden. Datensätze erscheinen in der Regel **15 Minuten bis einige Stunden** später. Der erste Batch wird möglicherweise als `*_no_content_found.zip` angezeigt, bis Ihr Fahrzeug aufwacht. Eine erzwungene Synchronisierung über die Volkswagen-App oder einmaliges Fahren weckt die Produzentenseite auf.

Der Adapter nimmt die Anfrage automatisch auf - es ist keine zusätzliche Einstellung in ioBroker nötig. Solange `type` `VW ID / Volkswagen App` ist und Ihre Zugangsdaten mit dem Portal übereinstimmen, fragt er die Auflistung jede Minute ab und lädt nur dann herunter, wenn eine neue ZIP-Datei erscheint.

Objektbaum pro VIN, sobald der EU Data Act aktiv ist:

```text
<vin>.general.vin
<vin>.general.nickname
<vin>.general.licensePlate
<vin>.general.imageLocation
<vin>.statuseudata.battery_state_report.soc          (= 58 %)
<vin>.statuseudata.battery_state_report.charge_power (= 0.0 kW)
<vin>.statuseudata.charging_state_report.current_charge_state
<vin>.statuseudata.mileage.value
<vin>.statuseudata.parking_brake
<vin>.statuseudata.locked
<vin>.statuseudata._dataset_name
<vin>.statuseudata._dataset_created_on
... and many more (depending on the Data Clusters you ticked on the portal)
```

### Aktualität der Fahrzeugdaten
Jeder importierte Fahrzeugdatenpunkt enthält seinen Messwert in `val` und seinen ursprünglichen `Data[].timestampUtc` in der vorhandenen Eigenschaft `ts` als Unix-Millisekunden. Beispielsweise wird ein Messwert von 82 % aus `2026-11-17T22:46:12.000Z` als `{ val: 82, ack: true, ts: 1794955572000 }` veröffentlicht. Wert und Quellzeitstempel werden gemeinsam in einer einzigen Aktualisierung des Datenpunkts veröffentlicht. Es werden keine separaten Zeitstempel-Datenpunkte angelegt. Der Kanal `_timestamps` aus früheren Testversionen wird beim Import entfernt.

Für einen gültigen `state.ts > 0` gibt `Date.now() - state.ts` das Alter des Messwerts in Millisekunden an. Vergleichen Sie es mit `Date.parse(_dataset_created_on)`, um die Verzögerung zwischen dem Messwert der Quelle und der Erstellung des Pakets zu berechnen. Die Paketmetadaten und `_meta` behalten ihre üblichen ioBroker-Veröffentlichungszeitstempel. Der Controller verwaltet weiterhin `lc`, die Zeit der letzten Wertänderung.

`state.ts === 0` kennzeichnet einen fehlenden oder ungültigen Quell-Zeitstempel oder einen Wert, der aus anderen Feldern rekonstruiert wurde. Wiederholte Importe desselben Messwerts behalten die ursprüngliche Messzeit bei, auch wenn sich der Wert nicht geändert hat. Bei doppelten Feldern gehört der Zeitstempel zu dem Eintrag, der nach den bestehenden Auswahlregeln ausgewählt wurde. Wenn ein Datensatz für ein Feld keinen verwendbaren Messwert hat, bleiben sein zuletzt bekannter Wert und Zeitstempel gemeinsam verfügbar. Historische Zeitstempel machen veraltete Backend-Daten sichtbar; sie machen die Fahrzeugmesswerte nicht aktueller.

### Eigenständige Diagnose der Anmeldung für den EU Data Act
Führen Sie den **echten `EuDataActClient` ** des Adapters aus, ohne ioBroker zu starten (Node.js und die npm-Abhängigkeiten des Repositorys werden benötigt):

```sh
EUDA_EMAIL='you@example.com' EUDA_PASSWORD='secret' \
  npm run test:login -- --brand cupra --country de --language en

node tools/test_login.js --list-brands
node tools/test_login.js --help
```

Sie können `tools/test_login.js` auch direkt mit Ihrem Node-Executable aufrufen.
`EUDA_BRAND`, `EUDA_COUNTRY`, `EUDA_LANGUAGE` und `EUDA_VIN` liefern Standardwerte für die entsprechenden CLI-Optionen. Die Standardwerte entsprechen dem Adapter: Volkswagen, Land `de`, Sprache `en`. Verwenden Sie `--vin VIN`, um ein Fahrzeug auszuwählen; andernfalls wird das erste verwendet.

Das Skript meldet sich an, listet Fahrzeuge auf, liest Metadaten, listet Datensätze auf und lädt den neuesten nicht leeren Snapshot über die üblichen Client-Methoden herunter. Es legt keine Abonnements an und erteilt keine Einwilligung. Schließen Sie zuerst die oben beschriebene Browser-Einrichtung ab.
Die gemeinsame Anmeldung folgt den IDP-Weiterleitungen und führt die Anfragen `/login` und `/services/callbacklogin` des Portals aus. Dabei behält sie die Cookies des Callbacks bei und stoppt, bevor sie der Weiterleitung zur finalen, lokalisierten `user.html`-Seite folgt. Für eine erfolgreiche Anmeldung ist ein gültiges `access_token`-Cookie für die Portal-API erforderlich. Fehlende oder abgelaufene Cookies führen zu einem expliziten Fehler und nicht zum Download der Benutzerseite.
Zeilen mit `TRACE` zeigen jede HTTP-Methode, URL, Antwort-Statuscode und Dauer an, einschließlich aller Zwischenweiterleitungen und Fehler. Abfragewerte, Fragmente und übergebene Zugangsdaten werden geschwärzt. Request- und Response-Bodies sowie Header werden nicht ausgegeben.
Fahrzeug-Identifizierungsnummern (VINs) und Datensatz-Kennungen bleiben sichtbar. Prüfen Sie die Logs daher, bevor Sie sie teilen.
Anfragen werden nach 60 Sekunden abgebrochen.

Exitcodes: **0** = Datensatz heruntergeladen mit Datenpunkten; **1** = Anmelde-, API- oder Eingabefehler (einschließlich keine Fahrzeuge); **2** = Anmeldung erfolgreich, aber noch kein Abonnement oder keine echten Daten vorhanden. Im Repository sind keine echten Zugangsdaten gespeichert.

### Fehlerbehebung (nur EU Data Act - diese blockieren nie den klassischen Ablauf)
** `EU Data Act ... no data request configured` **: Sie haben die Einrichtung im Portal (siehe oben) noch nicht durchgeführt. Der klassische Login funktioniert bis dahin weiterhin.
- ** `portal has N dataset(s) but all are '_no_content_found'` **: Das Fahrzeug war zu jedem Abtastzeitpunkt im Ruhezustand. Erzwingen Sie die Synchronisierung des Fahrzeugs über die VW-App oder fahren Sie einfach einmal.
- **Der Channel `<vin>.statuseudata` fehlt**: Das Portal enthält noch keine Inhaltsdatensätze - gleiche Lösung wie oben.
- **HTTP 400 unmittelbar nach der Aktivierung**: Das Portal richtet Ihre Datenanfrage noch ein. Das Problem behebt sich nach einigen Stunden von selbst.
- **Veraltete Werte**: Das Portal führt mehrere Berichts-Snapshots pro Datensatz zu einem flachen Array zusammen. Der Adapter wählt bei monotonen Feldern wie dem Kilometerstand den größten verwertbaren Wert und bei anderen Feldern das zuletzt verwertbare Vorkommen. Das `ts` jedes Fahrzeug-Datenpunkts gibt den Messzeitpunkt des ausgewählten Messwerts an; `0` bedeutet unbekannt.
- **Referenzimplementierung** (Home Assistant, Python): <https://github.com/mikrohard/hass-vw-eu-data-act>

## Verwendung
Verwenden Sie den Datenpunkt unter „remote control“, um Ihr Auto aus der Ferne zu steuern.
„Normale refresh“ ist das Abfrageintervall, in dem Daten aus der VAG Cloud abgerufen werden. „Force refresh“ dient bei Nicht-E-Autos dazu, eine Aktualisierung zu erzwingen. Diese Anzahl wird von VAG begrenzt, bis das Fahrzeug erneut eingeschaltet wird.
Fahrtdaten sind nur für Nicht-E-Autos verfügbar.

Sie können die Klimatisierungstemperatur in .climater.settings.targetTemperature.content festlegen.

## Diskussion und Fragen
<https://forum.iobroker.net/topic/26438/test-adapter-vw-connect-für-vw-id-audi-seat-skoda>

## Erklärung der Status-Felder
### Liste der Einträge
```

```

### **IN ARBEIT**
### 0.10.2 (2026-11-16)
- EU Data Act: Folgt dem Umzug des VW-Portals von eu-data-act.drivesomethinggreater.com zu eu-data-act.vwgroup-datahub.com (der alte Host leitet jetzt per 301 weiter); behebt den Fehler "Login did not complete", durch den nach der Host-Änderung jede Anmeldung fehlschlug. Während der Übergangsphase werden beide Hosts akzeptiert

### 0.10.1 (2026-11-04)
- EU-Data-Act: Unterstützung für VWs neues Auth0 Universal Login (CUPRA/SEAT, weitere Marken folgen) und automatisches Weiterschalten der Zwischenseiten für Land, Nutzungsbedingungen und Einwilligung; behebt den Anmeldefehler "Could not parse signin form (missing hmac/_csrf)"

### 0.10.0 (2026-10-08)
- EU Data Act: Behebung eines Login-Fehlers auf der wiederkehrenden, optionalen Seite zur Marketing-Einwilligung von VW - diese wird nun über den eingebetteten Callback übersprungen (wie bei evcc), anstatt den Login fehlschlagen zu lassen; die einmalige rechtliche Einwilligung benötigt weiterhin einen Browser
- EU Data Act: HTTP-Schicht von der veralteten Bibliothek `request` auf `axios` mit einem `tough-cookie`-Jar (auf ^6 angehoben) umgestellt, wodurch die request-bezogenen Sicherheitshinweise für den Client behoben sind
- EU Data Act: Parallele Portal-Anmeldungen werden serialisiert, damit mehrere Fahrzeuge bei Ablauf der Sitzung nicht jeweils eine vollständige Anmeldung auslösen (entspricht evcc #34492). VWs Beschleunigung der Anmeldung übernommen (PR #457, stoppt vor der aufwendigen Seite user.html)
- Laufzeit- und Entwicklungsabhängigkeiten aktualisiert

### 0.9.12 (2026-09-29)
- EU Data Act: Last am Portal deutlich reduziert - nach jedem Download wird die nächste Auflistung auf den erwarteten 15-Minuten-Datenslot (ausgehend von createdOn des Datensatzes) terminiert, statt jede Minute aufzulisten; fällt auf 1-Minuten-Polling zurück, wenn createdOn fehlt, und ist auf maximal einen Slot begrenzt
- EU Data Act: übernahm den eigenen PR #456 von VW - entfernte die veraltete Portal-Priming-Anfrage und setzte einen versionsbasierten User-Agent (ioBroker.VW_Connect/<version>)

### 0.9.11 (2026-09-23)
- Skoda (type=skodae, MyŠKODA): Abfragen (Polling) und Fernbefehle laufen jetzt über die offizielle öffentliche API (public.api.connect.skoda-auto.cz). Ein API-Schlüssel wird automatisch mit dem bestehenden Login erzeugt und in info.skodaApiKeys gespeichert; die Daten landen unter `<vin>.statusApi.*`. Der klassische mysmob-Pfad bleibt als Fallback erhalten (Ratenbegrenzung 20/h pro VIN, Abfrageintervall auf mindestens 5 Minuten begrenzt).
- Audi (type=audi / audietron): klassischer myAudi-Login deaktiviert - myAudi wurde auf Auth0 mit Google-Play-Integrity-Attestierung umgestellt, die ein Node.js-Adapter nicht erzeugen kann. Verwenden Sie stattdessen das EU-Data-Act-Portal (brand=AUDI) oder die Tibber Data API

### 0.9.10 (2026-08-18)
VW ID (type=id): klassische BFF-Device-Flow-Anmeldung deaktiviert - VW hat den device_code-Grant entfernt. Der EU Data Act ist jetzt die einzige Datenquelle für VW ID (der Device-Flow-Code bleibt auskommentiert für eine spätere Reaktivierung)

### 0.9.9 (2026-08-17)
- VW ID (type=id) klassische BFF-Datenquelle, über Device-Flow-Login reaktiviert, läuft parallel zum EU Data Act
- EU Data Act: Der Fehler bei fehlgeschlagener Anmeldung enthält jetzt den HTTP-Status und den Seitentext für eine einfachere Diagnose.

### 0.9.8 (2026-08-13)
- Audi (audietron) Verriegelung/Entriegelung aktiviert
- Warnung wegen verwaister Datenpunkte bei remote.access behoben (Issue #441)
- Skoda: Polling von connection-status/readiness bei dauerhaftem 500 stoppen (Log-Spam)

### 0.9.7 (2026-08-09)
- Skoda: Fehlerbehandlung verbessert
- Audi-Wakeup verbessert

### 0.9.6 (2026-06-27)
- Parsing von EU-Daten verbessert

### 0.9.5 (2026-06-13)
- Cupra-App-Anmeldung deaktiviert

### 0.9.4 (2026-06-06)
- Tibber-Unterstützung hinzufügen

### 0.9.3 (2026-05-31)
- Abruf von eudata verbessern

### 0.9.2 (2026-05-31)
- Unterstützung für das Abrufen von eudata für Seat, Skoda und Audi hinzufügen
- Abruf von eudata verbessern

### 0.9.1 (2026-05-30)
- den normalen Login für VW und Audi beheben
- optionalen Datenfluss für das EU-Data-Act-Portal hinzufügen

### 0.8.8 (2026-05-28)
- Anmeldung bei Audi und VW reparieren

### 0.8.7 (2026-05-27)
- Audi-Login beheben

### 0.8.6 (2026-05-27)
- ID-Anmeldung beheben

### 0.8.5 (2026-05-24)
- cupra beheben

### 0.8.4 (2026-05-14)
- skoda mqtt deaktivieren

### 0.8.3 (2026-05-10)
- skoda mqtt beheben

### 0.8.1 (2026-05-06)
- skoda mqtt beheben

### 0.8.0 (2026-04-13)
- Korrektur für Seat Cupra

### 0.7.16 (2026-03-18)
- Korrektur der MQTT-Verbindung von myskoda

### 0.7.15 (2025-11-26)
- vw Refresh-Token beheben

### 0.7.14 (2025-11-25)
- Anmeldung mit VW ID beheben

### 0.7.13 (2025-11-09)
- Fehlerbehebung für Skoda-Login

### 0.7.12 (2025-05-05)
- Fix für skoda Refresh-Token
- Fix für die Aktivierung der Lüftung
- neue, nicht unterstützte Endpunkte hinzufügen

### 0.7.9 (2025-03-20)
- Fix für id Wallbox

### 0.7.7 (2025-03-02)
- Fix für Skoda auxiliaryheating und duration
- Fix für Skoda Verriegeln/Entriegeln

### 0.7.6 (2025-02-28)
- Fehlerbehebung für Ladestatus-Aktualisierungen nur beim Start
- Fix für skoda ismoving-Datenpunkt

### 0.7.3 (2025-02-26)
- Korrektur für set setTemperature
- Fix für Skoda Schloss-Entriegelung

### 0.7.0 (2025-02-25)
- Fix für Skoda und Seat
- Die Datenpunktstruktur hat sich komplett geändert, bitte löschen Sie die alten Datenpunkte unter Objekte

### 0.6.1 (2024-10-01)
- Fehlerbehebung für Skoda-Login

### 0.6.0 (2024-04-11)
- weitere Cupra-Datenpunkte hinzufügen

### 0.5.4 (2024-03-17)
- Tür- und Fenster-Datenpunkte korrigieren

### 0.4.1
- Fehlerbehebung beim VW-Statusupdate

### 0.0.65
- Cupra-Anmeldung beheben

### 0.0.63
- Anmeldung bei VW/Skoda etron beheben

### 0.0.62
- Anmeldung bei Audi etron beheben

### 0.0.61
- ID-Anmeldung beheben

### 0.0.60
- Kleinere Verbesserungen. Das Mindestintervall für WeCharge beträgt jetzt 15 Minuten

### 0.0.55
- Aktualisierung des ID-Status beheben

### 0.0.51
- Audi etron Login beheben

### 0.0.48
- Login reparieren, Audi-Update reparieren, Limit für Wallbox hinzufügen

### 0.0.43
- Timeouts für Refresh-Tokens erhöhen

### 0.0.42
- Skoda-Login beheben

### 0.0.40
- climate v3 für neuere Autos hinzufügen. Powerpass und Seat Elli hinzufügen

### 0.0.39
- ID-Anmeldung beheben

### 0.0.36
- Unterstützung für Skoda Enyaq hinzufügen

### 0.0.35
- Kompatibilität mit nodeJS v10 hinzufügen

### 0.0.34
- Automatische Annahme der neuen Datenschutzeinwilligung hinzufügen

### 0.0.32
- korrekte Auswahl der letzten Fahrten

### 0.0.31
- Mehrfachauswahl von Reisetypen aktivieren

### 0.0.30
- Mehrere Auto-Probleme beheben, VWv2-Modus hinzufügen. Derzeit gibt es keinen Unterschied zwischen VW und VWv2.

### 0.0.29
- Skoda refreshToken behoben, kleinere Verbesserungen

### 0.0.26
- Fehlerbehebungen

### 0.0.25
- we charge hinzufügen

### 0.0.24
- Aktualisierung des Remote-Datenpunkts hinzufügen

### 0.0.23
- Seat hinzufügen und neue Klimatisierung v2

### 0.0.22
- Außentemperatur in °C auch für Skoda und Audi berechnen

### 0.0.21
- Remotes für ID hinzufügen

### 0.0.20
- Audi-Login beheben, ID-Login hinzufügen

### 0.0.19
- Status-Objekte in Datenpunkten anhand ihrer ID speichern statt mit fortlaufenden Nummern

### 0.0.18
- Batteriestatus für 2020er-Modelle beheben

### 0.0.17
- Unterstützung für Modelle aus dem Jahr 2020 hinzufügen

### 0.0.16
- js.controller 3 Probleme beheben

### 0.0.11
- Audi-Fehler bei mehreren Fahrzeugen beheben
- Fehler bei der Statusaktualisierung ausblenden, wenn die Funktion nicht verfügbar ist

## License

MIT License

Copyright (c) 2019-2030 ta2k <tombox2020@gmail.com>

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
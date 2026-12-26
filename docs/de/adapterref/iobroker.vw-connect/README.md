---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vw-connect/README.md
title: ioBroker.vw-connect
hash: FQHIjta2pWXlf67gPheF00sBFaBj5mi2WqZX9GwkW9c=
---
![Logo](../../../en/adapterref/iobroker.vw-connect/admin/vw-connect.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.vw-connect.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.vw-connect.svg)
![Abhängigkeitsstatus](https://img.shields.io/david/ta2k/iobroker.vw-connect.svg)
![Bekannte Schwachstellen](https://snyk.io/test/github/ta2k/ioBroker.vw-connect/badge.svg)
![NPM](https://nodei.co/npm/iobroker.vw-connect.png?downloads=true)
![Travis-CI](https://img.shields.io/travis/ta2k/ioBroker.vw-connect/master.svg)

# ioBroker.vw-connect

## vw-connect-Adapter für ioBroker

Adapter für VW We Connect, We Connect ID, We Charge, myAudi, Skoda Connect, Seat Connect und We Connect Go

Bitte aktualisieren Sie Ihr System auf Node 10.
<https://forum.iobroker.net/topic/22867/how-to-node-js-f%C3%BCr-iobroker-richtig-updaten>

## Kurzfassung (Stand Juni 2026)

VW hat den klassischen App-Login für **VW ID, CUPRA und SEAT** abgeschaltet. Für diese Marken funktionieren nur noch zwei Wege. Beide sind unten konfigurierbar und lassen sich auch parallel betreiben:

- **EU Data Act Portal** - kostenlos, läuft nach einmaliger Aktivierung im Browser automatisch und liefert ein detailliertes Datenpaket, aber **nur alle 15 Minuten**. In der Praxis ist es **unzuverlässig**: Das Auto liefert nur Daten, wenn es gerade aktiv ist (Fahren, Laden, Klimatisierung), parkende Autos erzeugen leere Datensätze. Außerdem hat das Portal selbst immer wieder 5xx-Aussetzer.
- **Tibber Data API (empfohlen)** - kostenlos, **liefert aktuelle Werte** (SoC, Reichweite, Ladestatus). **Sie müssen kein Tibber-Stromkunde sein**, es genügt, in der App ein Tibber-Konto anzulegen. Beim Anlegen verlangt die App eine deutsche Adresse. Diese muss **nicht korrekt** sein, eine plausible Straße und PLZ reichen aus. Anschließend verbinden Sie das Fahrzeug in der App und registrieren unter <https://data-api.tibber.com/clients/manage> einen OAuth-Client (Details in der Adapter-Oberfläche).

Für die anderen Marken (Audi, MyŠKODA, Seat Elli, ŠKODA Powerpass, Audi DataPlug, ŠKODA Alt, VW Connect Go) funktioniert der klassische Login weiterhin.

## Tibber Data API

Tibber funktioniert allein oder zusammen mit der Datenquelle des Herstellers. Wenn Sie nur Tibber verwenden, lassen Sie beide Felder der Connect App leer. Ein Dummy-Passwort ist nicht erforderlich. Verknüpfen Sie das Fahrzeug in der Tibber-App, geben Sie Client-ID und Client-Secret ein und öffnen Sie dann den Autorisierungslink in den Adaptereinstellungen. Fügen Sie die **Weiterleitungs-URL**, die `?code=...` enthält, ein (nicht den Autorisierungslink) und speichern Sie. Behandeln Sie die URL und die Tokens als Zugangsdaten. Der Adapter speichert ein rotierendes Refresh-Token und löscht den einmaligen Code. Bei einem normalen Neustart ist kein neuer Code erforderlich.

Überprüfen Sie `<vin>.statustibber` (oder die Geräte-ID, falls keine VIN verfügbar ist). Der reine Tibber-Modus liest nur Daten; er aktiviert keine Befehle des Herstellers. `info.connection` wird gemeinsam genutzt: Er kann true sein, weil eine andere Quelle online ist. Tibber trägt erst nach einem erfolgreichen Geräteauslesen bei. Wenn kein Gerät antwortet, prüfen Sie die Kontoverknüpfung und die Berechtigungen. Vorübergehende Fehler beim Polling werden im konfigurierten Intervall erneut versucht; wird ein Refresh-Grant abgelehnt, ist eine erneute Autorisierung erforderlich.

## VW ID: Tibber oder EU-Data-Act-Portal

VW hat den klassischen VW-ID-OAuth-Client (`a24fba63-...`) am **01.06.2026** abgeschaltet. Der IdP unter `identity.vwgroup.io/oidc/v1/authorize` liefert für diesen Client HTTP 403 mit einer Auth0-Fehlerseite „tenant misconfiguration“. Der BFF-Spiegel unter `emea.bff.cariad.digital/auth/v1/idk/oidc/authorize` verhält sich ebenso. Die Clients der anderen Marken (Audi `cc29b87a-...`, Skoda `3ea88bf9-...`, Seat/Cupra `f85e5b69-...`, VW Passenger Cars EU-Data-Act `9b58543e-...`) sind nicht betroffen.

Für `config.type === "id"` überspringt der Adapter den klassischen Login vollständig und verwendet die **Tibber Data API (empfohlen)** oder das EU Data Act Portal. **Sie MÜSSEN mindestens eines davon einrichten, sonst fließen keine Daten.** Siehe die Abschnitte „Tibber Data API“ und „EU Data Act Portal“ weiter unten.

## Cupra / SEAT: klassischer Login deaktiviert (seit dem 10.06.2026)

Das OLA-Backend von Cupra/SEAT (`ola.prod.code.seat.cloud.vwgroup.com`) erzwingt seit etwa Juni 2026 **Firebase App Check** mit dem Anbieter **Play Integrity**. Jeder API-Aufruf benötigt nun einen `X-Firebase-AppCheck`-Header. Ein dekompiliertes MyCupra-2.18.0-APK bestätigt: Ein OkHttp-Interceptor (`es.seat.ola.attestation.interceptor.AppCheckInterceptor`, Firebase-Projekt `ola-apps-prod`, App-ID `1:530284123617:android:9b9ba5a87c7ffd37fbeea0`) hängt das Token automatisch an. Ohne dieses Token antwortet der Server mit `403 Forbidden device detected, missing-device-token`.

Play-Integrity-Tokens werden von den **Google Play Services auf einem echten Android-Gerät** mit dem registrierten SHA-256 des APK-Signaturzertifikats erzeugt. Ein Node.js-Adapter kann sie nicht erzeugen. Eine dokumentierte Umgehung gibt es nicht.

Für `config.type === "seatcupra"` und `"seat"` überspringt der Adapter den klassischen Login. **Nutzen Sie stattdessen die Tibber Data API (empfohlen) oder das EU Data Act Portal**. Beide funktionieren weiterhin für Cupra- und SEAT-Fahrzeuge. Siehe die Abschnitte unten.

## Optional: EU Data Act Portal als zusätzliche Datenquelle (seit v0.9.0)

Für alle VW-Konzernmarken (VW, Audi, Škoda, Seat, Cupra) kann der Adapter **zusätzlich** die kontinuierlichen 15-Minuten-Datensätze nutzen, die VW über das EU Data Act Portal unter <https://eu-data-act.drivesomethinggreater.com> bereitstellt. Das ist **optional**. Der klassische markenspezifische Login ist die primäre Quelle und funktioniert für sich allein. Der EU-Data-Act-Pfad ergänzt einige hundert zusätzliche Datenpunkte pro Datensatz (überwiegend Diagnose-, Konfigurations- und Berichtsfelder) unter `<vin>.statuseudata.*` (snake\_case-Namen mit Punkten wie `battery_state_report.soc`, `mileage.value`, `parking_brake`, `charging_state_report.current_charge_state`).

Dasselbe Portal bedient alle Marken. Nur der OIDC-Markenschlüssel unterscheidet sich. Der Adapter wählt den passenden anhand Ihrer konfigurierten `type`:

| Adapter `type`                 | EU-Data-Act-Marke           |
| ------------------------------ | --------------------------- |
| `VW ID / Volkswagen App`       | `VOLKSWAGEN_PASSENGER_CARS` |
| `Audi E-tron`, `Audi DataPlug` | `AUDI`                      |
| `MyŠKODA`, `ŠKODA Alt`         | `SKODA`                     |
| `My SEAT`                      | `SEAT`                      |
| `My CUPRA`                     | `CUPRA`                     |

Um es zu aktivieren, müssen Sie eine kontinuierliche Datenanfrage **einmal in einem Browser** einrichten. Der Adapter lädt nur herunter, was das Portal bereitstellt, und kann die Anfrage nicht für Sie erstellen. Wenn Sie diesen Schritt überspringen, funktioniert der Adapter trotzdem einwandfrei. Der Teil zum EU Data Act bleibt dann lediglich im Log stumm.

### Datenanfrage einrichten (einmalig, im Browser)

1. Öffnen Sie <https://eu-data-act.drivesomethinggreater.com/> und **melden Sie sich mit Ihrem markenspezifischen Konto an** (dieselbe E-Mail-Adresse und dasselbe Passwort wie in der Volkswagen-, myAudi-, MyŠKODA-, SEAT-Connect- oder MyCUPRA-App und in den Einstellungen dieses Adapters).
2. Gehen Sie zu **Data clusters → Vehicle overview**.
3. Klicken Sie auf **Connect your car**, falls Ihre FIN noch nicht aufgeführt ist, und folgen Sie den Schritten zur Kopplung und Zustimmung auf dem Bildschirm.
4. Klicken Sie auf **Benutzerdefinierte Daten anfragen** („Get customised data“). Hinweis des Portals: Es kann immer nur eine benutzerdefinierte Datenanfrage gleichzeitig aktiv sein.
5. Setzen Sie den Haken bei **Vereinbarung gemäß Artikel 4 EU Data Act** („Ich bestätige, dass ich die Vereinbarung gemäß Artikel 4 EU Data Act gelesen und akzeptiert habe.“) und klicken Sie auf **Weiter**.
6. **Data Cluster auswählen**: Haken Sie **All data** an („All EU Data Act relevant data points“). Andere Cluster wählen Sie nur, wenn Sie gezielt einschränken möchten. Wenn Sie nur einige auswählen, beschränkt sich der Inhalt, den `<vin>.statuseudata.*` erhält, entsprechend.
7. Vergeben Sie einen **Namen für das Datenpaket** (frei wählbar, z. B. "ioBroker"). Er erscheint später als `_dataset_name`-Präfix in den Dateinamen.
8. **Frequenz wählen**: **Alle 15 Minuten**. Andere Optionen (täglich) liefern nicht genug Auflösung für Live-Werte.
9. **Dauer**: **Kein Enddatum** (fortlaufend ohne Enddatum).
10. Senden Sie die Anfrage ab. Datensätze erscheinen typischerweise **15 Minuten bis einige Stunden** später. Die erste Charge wird unter Umständen als `*_no_content_found.zip` angezeigt, bis Ihr Auto aufwacht. Ein Synchronisieren über die Volkswagen-App oder eine einmalige Fahrt weckt die Fahrzeugseite auf.

Der Adapter übernimmt die Anfrage automatisch - in ioBroker ist keine zusätzliche Einstellung nötig. Solange `type` auf `VW ID / Volkswagen App` steht und Ihre Zugangsdaten mit dem Portal übereinstimmen, fragt er die Auflistung jede Minute ab und lädt nur dann herunter, wenn eine neue ZIP-Datei erscheint.

Objektbaum pro VIN, sobald die Seite des EU Data Act aktiv ist:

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

Jeder importierte Fahrzeugdatenpunkt enthält seinen Messwert in `val` und seinen ursprünglichen `Data[].timestampUtc` im bestehenden Eigenschaftsfeld `ts`, als Unix-Millisekunden. Ein Messwert von 82 % aus `2026-11-17T22:46:12.000Z` wird beispielsweise als `{ val: 82, ack: true, ts: 1794955572000, q: 0 }` veröffentlicht. Wert, Zeitstempel und Qualität werden gemeinsam in einem einzigen Datenpunkt-Update veröffentlicht. Es werden keine separaten Zeitstempel-Datenpunkte angelegt; der Kanal `_timestamps` aus früheren Testversionen wird beim Import entfernt.

Bei einem Fahrzeugmesswert mit `state.q === 0` und `state.ts > 0` ergibt `Date.now() - state.ts` das Alter des Messwerts in Millisekunden. Vergleichen Sie es mit `Date.parse(_dataset_created_on)`, um die Verzögerung zwischen dem Quellmesswert und der Paketerstellung zu berechnen. Paketmetadaten und `_meta` behalten ihre normalen ioBroker-Veröffentlichungszeitstempel. Der Controller verwaltet weiterhin `lc`, den Zeitpunkt der letzten Wertänderung.

Fehlende oder ungültige Quellzeitstempel und Werte, die aus anderen Feldern rekonstruiert wurden, verwenden die aktuelle Veröffentlichungszeit in `ts` und `q: 0x01` (ioBroker-Qualität BAD). Dadurch wird vermieden, dass `ts: 0` (1970) geschrieben wird, was Historiendatenbanken ablehnen können, während unbekannte Messzeiten für Verbraucher erkennbar bleiben. Der Wert bleibt lesbar, sein Alter ist jedoch unbekannt: Verwenden Sie diesen `ts` nicht als Beleg für Aktualität. Historien-Adapter, die Werte mit schlechter Qualität ignorieren, können diese Punkte auslassen. Der nächste Messwert mit einem gültigen Quellzeitpunkt setzt `q` im selben Schreibvorgang auf `0` zurück, auch wenn sein Wert unverändert ist. `q: 0` bedeutet, dass die Quellzeit bekannt ist; es bedeutet nicht, dass der Messwert aktuell ist. Prüfen Sie sein Alter separat. Numerische Quellzeitstempel in Epochen-Millisekunden werden ebenso akzeptiert wie Datumszeichenketten.

Wiederholte Importe desselben Messwerts mit bekannter Quellzeit behalten den ursprünglichen Messzeitpunkt bei, selbst wenn der Wert unverändert ist. Bei doppelten Feldern gehört der Zeitstempel zu dem Eintrag, der nach den bestehenden Auswahlregeln gewählt wurde. Hat ein Datensatz keinen verwertbaren Messwert für ein Feld, bleiben der letzte bekannte Wert und sein Zeitstempel gemeinsam verfügbar. Historische Zeitstempel zeigen veraltete Backend-Daten an; sie machen die Fahrzeugmesswerte nicht aktueller.

### Eigenständige Diagnose der Anmeldung beim EU Data Act

Führen Sie den **echten `EuDataActClient` ** des Adapters aus, ohne ioBroker zu starten (Node.js und die npm-Abhängigkeiten des Repositorys sind erforderlich):

```sh
EUDA_EMAIL='you@example.com' EUDA_PASSWORD='secret' \
  npm run test:login -- --brand cupra --country de --language en

node tools/test_login.js --list-brands
node tools/test_login.js --help
```

Sie können `tools/test_login.js` auch direkt mit Ihrer Node-Executable aufrufen. `EUDA_BRAND`, `EUDA_COUNTRY`, `EUDA_LANGUAGE` und `EUDA_VIN` liefern Standardwerte für die entsprechenden CLI-Optionen. Die Standardwerte entsprechen dem Adapter: Volkswagen, Land `de`, Sprache `en`. Verwenden Sie `--vin VIN`, um ein Fahrzeug auszuwählen; andernfalls wird das erste verwendet.

Das Skript meldet sich an, listet Fahrzeuge auf, liest Metadaten, listet Datensätze auf und lädt den neuesten nicht leeren Snapshot über die üblichen Client-Methoden herunter. Es erstellt keine Abonnements und akzeptiert keine Einwilligung: Schließen Sie zuerst die oben beschriebene Einrichtung im Browser ab. Die gemeinsame Anmeldung folgt den IDP-Weiterleitungen und führt die Anfragen `/login` und `/services/callbacklogin` des Portals aus. Sie behält die Cookies des Callbacks bei und stoppt, bevor der Weiterleitung zur endgültigen, lokalisierten `user.html`-Seite gefolgt wird. Für eine erfolgreiche Anmeldung ist ein gültiges `access_token`-Cookie für die Portal-API erforderlich; fehlende oder abgelaufene Cookies führen zu einem ausdrücklichen Fehler und nicht zum Herunterladen einer Benutzerseite. `TRACE`-Zeilen zeigen jede HTTP-Methode, URL, Antwortstatus und Dauer, einschließlich aller Zwischenweiterleitungen und Fehler. Abfragewerte, Fragmente und übergebene Zugangsdaten werden unkenntlich gemacht; Request- und Response-Inhalte sowie Header werden nicht ausgegeben. VINs und Datensatz-Kennungen bleiben sichtbar, prüfen Sie die Logs daher, bevor Sie sie teilen. Anfragen laufen nach 60 Sekunden ab.

Exitcodes: **0** = Datensatz mit Datenpunkten heruntergeladen; **1** = Fehler bei Anmeldung, API oder Eingabe (einschließlich keine Fahrzeuge gefunden); **2** = Anmeldung erfolgreich, aber noch kein Abonnement oder keine echten Daten vorhanden. Im Repository werden keine echten Zugangsdaten gespeichert.

### Fehlerbehebung (nur EU Data Act - diese betreffen niemals den klassischen Ablauf)

- ** `EU Data Act ... no data request configured` **: Sie haben das portalseitige Setup oben noch nicht durchgeführt. Der klassische Login funktioniert in der Zwischenzeit weiterhin.
- ** `portal has N dataset(s) but all are '_no_content_found'` **: Das Auto war bei jedem Abfrage-Zeitfenster im Ruhezustand. Synchronisieren Sie das Auto über die VW-App manuell oder fahren Sie einfach einmal damit.
- **Kanal `<vin>.statuseudata` fehlt**: Das Portal hat noch keine Inhalts-Datensätze - gleiche Lösung wie oben.
- **HTTP 400 direkt nach der Aktivierung**: Das Portal bereitet Ihre Datenanfrage noch vor. Das Problem behebt sich nach einigen Stunden von selbst.
- **Veraltete Werte**: Das Portal führt mehrere Berichts-Snapshots zu einem flachen Array pro Datensatz zusammen. Der Adapter wählt für monotone Felder wie den Kilometerstand den größten brauchbaren Wert und für andere Felder das letzte brauchbare Vorkommen. Der `ts` jedes Fahrzeugzustands gibt den Messzeitpunkt des ausgewählten Werts an; `0` bedeutet unbekannt.
- **Referenzimplementierung** (Home Assistant, Python): <https://github.com/mikrohard/hass-vw-eu-data-act>

## Verwendung

Verwenden Sie den Zustand unter Fernsteuerung, um Ihr Auto aus der Ferne zu steuern.
Normales Aktualisierungsintervall ist das Abfrageintervall für den Empfang von Daten aus der VAG Cloud.
Erzwungene Aktualisierung ist für Nicht-Elektrofahrzeuge gedacht, um eine Aktualisierung zu erzwingen. Diese Anzahl ist von VAG begrenzt, bis das Auto erneut eingeschaltet wird.
Fahrtdaten sind nur für Nicht-Elektrofahrzeuge verfügbar.

Die Klimatisierungstemperatur können Sie einstellen unter
.climater.settings.targetTemperature.content

## Diskussion und Fragen

<https://forum.iobroker.net/topic/26438/test-adapter-vw-connect-für-vw-id-audi-seat-skoda>

## Erläuterung der Statusfelder

### Liste der Einträge

```
```

### **IN BEARBEITUNG**

- Ermöglicht den Start des reinen Tibber-Betriebs ohne Connect-App-Zugangsdaten und meldet den Verbindungsstatus über alle aktiven Datenquellen (#484).

### 0.10.4 (2026-12-19)

- MySkoda: Wenn Škoda den klassischen Login ablehnt (HTTP 403 beim Token-Austausch, der Fall für Drittanbieter-Clients seit dem 24. November 2026), meldet der Adapter dies einmalig und deaktiviert den klassischen Login bis zum nächsten Neustart, anstatt alle 30 Minuten neu zu starten. Der EU Data Act liefert die Daten weiterhin; falls dessen Einrichtung fehlgeschlagen ist, weil das Portal nicht erreichbar war, wird sie erneut versucht. Befehle und Status greifen nicht mehr auf die Legacy-Endpunkte zurück, die ohnehin fehlgeschlagen wären und den Adapter neu gestartet hätten.
- MySkoda: Die gespeicherten Public-API-Schlüssel werden für alle parallelen Anfragen einmalig gelesen, sodass eine Abfrage, die parallel zu einem Befehl läuft, keinen zusätzlichen Schlüssel mehr erzeugt.

### 0.10.3 (2026-12-19)

- EU Data Act: Die Anmeldung beginnt jetzt am Portal, weshalb sich die Marken, die zu group.identity.vwgroup.io gewechselt sind (Audi, Škoda, Bentley), erneut anmelden müssen. Schlägt eine Sitzungserneuerung fehl, pausiert die Abfrage, anstatt die Zugangsdaten erneut zu übermitteln (#482, Dank an @robbieffm).
- EU Data Act: Die Seiten für Land, Nutzungsbedingungen und Einwilligung nach dem Login werden mit ihren echten Transaktionsdaten übermittelt, und Ketten von Marketing-Einwilligungen werden übersprungen, ohne zuzustimmen. Behebt den HTTP-500-Fehler auf der Einwilligungsseite, der die Logins bei Škoda und Audi unterbrochen hat.
- EU Data Act: Behebt den Fehler "Cannot read properties of undefined (reading 'error')" beim Import des Datensatzes, durch den der Adapter bei jeder Abfrage denselben Datensatz erneut herunterlud.
- EU Data Act: HTTP 429 Retry-After wird berücksichtigt: Kurze Wartezeiten werden einmal abgewartet, längere pausieren das Fahrzeug. Ein Rate-Limit bei der Erneuerung der Sitzung stoppt die Abfrage nicht mehr.
- EU Data Act: Der Messzeitpunkt wird in den nativen Zeitstempel des Datenpunkts geschrieben. Unbekannte Zeitpunkte werden mit schlechter Qualität markiert und niemals als 1970 geschrieben (#472, #476, #477, Dank an @fuchs-1978 und @ninja-warrior).
- Škoda: Seit dem 24. November 2026 lehnt Škoda den klassischen MySkoda-Login für Drittanbieter-Clients ab (HTTP 403 "Access Denied"). Mit dem Typ MySkoda stammen die Daten nun aus dem Portal des EU Data Act.

### 0.10.2 (2026-11-16)

- EU Data Act: Anpassung an den Umzug des VW-Portals von eu-data-act.drivesomethinggreater.com auf eu-data-act.vwgroup-datahub.com (der alte Host leitet nun per 301 weiter). Behebt den Fehler "Login did not complete", der nach dem Host-Wechsel jede Anmeldung scheitern ließ. Während der Übergangszeit werden beide Hosts akzeptiert

### 0.10.1 (2026-11-04)

- EU Data Act: Unterstützung für die neue Auth0-Universal-Login-Seite von VW (CUPRA/SEAT, weitere Marken folgen) und automatisches Weiterklicken der Zwischenseiten für Land, Nutzungsbedingungen und Einwilligung; behebt den Anmeldefehler "Could not parse signin form (missing hmac/\_csrf)"

### 0.10.0 (2026-10-08)

- EU Data Act: Problem behoben, dass die Anmeldung auf der regelmäßig wiederkehrenden, optionalen Marketing-Einwilligungsseite von VW scheiterte. Diese Seite wird nun über den eingebetteten Callback übersprungen (wie bei evcc), statt die Anmeldung fehlschlagen zu lassen. Die einmalige rechtliche Einwilligung erfordert weiterhin einen Browser
- EU Data Act: Die HTTP-Schicht wurde von der veralteten `request`-Bibliothek auf `axios` mit einem `tough-cookie`-Jar umgestellt (auf ^6 aktualisiert). Dadurch sind die Sicherheitshinweise zu den Anfrage-Funktionen des Clients behoben
- EU Data Act: Gleichzeitige Anmeldungen am Portal werden nun serialisiert, sodass bei abgelaufener Sitzung nicht mehr jedes Fahrzeug eine vollständige Anmeldung auslöst (analog zu evcc #34492). Die Anmeldebeschleunigung von VW (PR #457) wird übernommen; sie bricht vor der aufwendigen Seite user.html ab
- Laufzeit- und Entwicklungsabhängigkeiten aktualisiert

### 0.9.12 (2026-09-29)

- EU Data Act: Portalaufkommen deutlich reduziert. Nach jedem Download wird die nächste Auflistung auf den erwarteten 15-Minuten-Datenslot gelegt (abgeleitet von createdOn des Datensatzes), statt jede Minute aufzulisten. Fehlt createdOn, wird auf 1-Minuten-Abfrage zurückgegriffen; die Verzögerung wird auf höchstens einen Slot begrenzt
- EU Data Act: Übernahme von VWs eigenem PR #456 - die veraltete Portal-Vorabanfrage wurde entfernt, und der User-Agent enthält nun die Version (ioBroker.VW\_Connect/<version>)

### 0.9.11 (2026-09-23)

- Skoda (type=skodae, MyŠKODA): Abfragen und Fernbefehle laufen nun über die offizielle öffentliche API (public.api.connect.skoda-auto.cz). Ein API-Schlüssel wird automatisch mit der bestehenden Anmeldung erzeugt und in info.skodaApiKeys gespeichert; die Daten landen unter `<vin>.statusApi.*`. Der klassische mysmob-Weg bleibt als Fallback erhalten (Limit 20/h pro VIN, Abfrageintervall mindestens 5 Minuten)
- Audi (type=audi / audietron): Klassische myAudi-Anmeldung deaktiviert. myAudi wurde auf Auth0 mit Google-Play-Integrity-Attestierung umgestellt, die ein Node.js-Adapter nicht erzeugen kann. Verwenden Sie stattdessen das EU-Data-Act-Portal (brand=AUDI) oder die Tibber Data API

### 0.9.10 (2026-08-18)

- VW ID (type=id): Klassische BFF-Anmeldung per Device-Flow deaktiviert, da VW den device\_code-Grant entfernt hat. EU Data Act ist nun die einzige Datenquelle für VW ID (der Device-Flow-Code bleibt für eine spätere Reaktivierung auskommentiert)

### 0.9.9 (2026-08-17)

- VW ID (type=id): Die klassische BFF-Datenquelle wurde über die Device-Flow-Anmeldung wiederbelebt und läuft parallel zu EU Data Act
- EU Data Act: Die Fehlermeldung bei fehlgeschlagener Anmeldung enthält nun den HTTP-Status und den Seitentext, um die Fehlersuche zu erleichtern

### 0.9.8 (2026-08-13)

- Audi (audietron): Verriegeln und Entriegeln aktiviert
- Warnung über verwaisten Datenpunkt remote.access behoben (Issue #441)
- Skoda: Abfrage von Verbindungsstatus/Bereitschaft wird bei dauerhaftem Fehler 500 beendet (um Log-Spam zu vermeiden)

### 0.9.7 (2026-08-09)

- Skoda: Fehlerbehandlung verbessert
- Audi: Aufwecken verbessert

### 0.9.6 (2026-06-27)

- EU-Data-Auswertung verbessert

### 0.9.5 (2026-06-13)

- Cupra-App-Anmeldung deaktiviert

### 0.9.4 (2026-06-06)

- Tibber-Unterstützung hinzugefügt

### 0.9.3 (2026-05-31)

- Abruf der EU-Daten verbessert

### 0.9.2 (2026-05-31)

- Unterstützung für den Abruf von EU-Daten für Seat, Skoda und Audi hinzugefügt
- Abruf der EU-Daten verbessert

### 0.9.1 (2026-05-30)

- Normale Anmeldung für VW und Audi repariert
- Optionalen Datenfluss über das EU-Data-Act-Portal hinzugefügt

### 0.8.8 (2026-05-28)

- Anmeldung für Audi und VW repariert

### 0.8.7 (2026-05-27)

- Anmeldung für Audi repariert

### 0.8.6 (2026-05-27)

- ID-Anmeldung repariert

### 0.8.5 (2026-05-24)

- Cupra repariert

### 0.8.4 (2026-05-14)

- Skoda MQTT deaktiviert

### 0.8.3 (2026-05-10)

- Skoda MQTT repariert

### 0.8.1 (2026-05-06)

- Skoda MQTT repariert

### 0.8.0 (2026-04-13)

- Fehlerbehebung für Seat Cupra

### 0.7.16 (2026-03-18)

- MySkoda-MQTT-Verbindung repariert

### 0.7.15 (2025-11-26)

- VW-Refresh-Token repariert

### 0.7.14 (2025-11-25)

- VW-ID-Anmeldung repariert

### 0.7.13 (2025-11-09)

- Fehlerbehebung für die Skoda-Anmeldung

### 0.7.12 (2025-05-05)

- Skoda-Refresh-Token repariert
- Fehlerbehebung für die Aktivierung der Belüftung
- Neue, nicht unterstützte Endpunkte hinzugefügt

### 0.7.9 (2025-03-20)

- Fehlerbehebung für die ID-Wallbox

### 0.7.7 (2025-03-02)

- Fehlerbehebung für Skoda-Standheizung und -Dauer
- Fehlerbehebung für Skoda Verriegeln/Entriegeln

### 0.7.6 (2025-02-28)

- Fehlerbehebung: Ladestatus wurde nur beim Start aktualisiert
- Fehlerbehebung für den Skoda-Bewegungsstatus (ismoving)

### 0.7.3 (2025-02-26)

- Fehlerbehebung für setTemperature
- Fehlerbehebung für Skoda Entriegeln/Verriegeln

### 0.7.0 (2025-02-25)

- Fehlerbehebung für Skoda und Seat
- Die Struktur der Datenpunkte wurde vollständig geändert. Bitte löschen Sie die alten Datenpunkte unter Objekte

### 0.6.1 (2024-10-01)

- Fehlerbehebung für die Skoda-Anmeldung

### 0.6.0 (2024-04-11)

- Zusätzliche Cupra-Datenpunkte hinzugefügt

### 0.5.4 (2024-03-17)

- Tür- und Fensterzustände korrigiert

### 0.4.1

- VW-Statusaktualisierung repariert

### 0.0.65

- Cupra-Anmeldung repariert

### 0.0.63

- VW/Skoda-e-tron-Anmeldung repariert

### 0.0.62

- Audi-e-tron-Anmeldung repariert

### 0.0.61

- ID-Anmeldung repariert

### 0.0.60

- Kleinere Verbesserungen. Das minimale Intervall für WeCharge beträgt nun 15 Minuten

### 0.0.55

- ID-Statusaktualisierung repariert

### 0.0.51

- Audi-e-tron-Anmeldung repariert

### 0.0.48

- Anmeldung repariert, Audi-Aktualisierung repariert, Grenzwert für Wallbox hinzugefügt

### 0.0.43

- Timeouts für Refresh-Token erhöht

### 0.0.42

- Skoda-Anmeldung repariert

### 0.0.40

- Climate v3 für neuere Fahrzeuge hinzugefügt. Powerpass und Seat Elli hinzugefügt

### 0.0.39

- ID-Anmeldung repariert

### 0.0.36

- Unterstützung für Skoda Enyaq hinzugefügt

### 0.0.35

- Kompatibilität mit Node.js v10 hinzugefügt

### 0.0.34

- Automatische Annahme der neuen Datenschutzeinwilligung hinzugefügt

### 0.0.32

- Auswahl der zuletzt aufgezeichneten Fahrten korrigiert

### 0.0.31

- Mehrfachauswahl von Fahrttypen ermöglicht

### 0.0.30

- Problem mit mehreren Fahrzeugen behoben, VWv2-Modus hinzugefügt. Derzeit gibt es keinen Unterschied zwischen VW und VWv2

### 0.0.29

- Skoda-refreshToken repariert, kleinere Verbesserungen

### 0.0.26

- Fehlerbehebungen

### 0.0.25

- WeCharge hinzugefügt

### 0.0.24

- Aktualisierung des Fernsteuerungsstatus hinzugefügt

### 0.0.23

- Seat und neue Klimatisierung v2 hinzugefügt

### 0.0.22

- Außentemperatur in °C auch für Skoda und Audi berechnet

### 0.0.21

- Fernsteuerungen für ID hinzugefügt

### 0.0.20

- Audi-Anmeldung repariert, ID-Anmeldung hinzugefügt

### 0.0.19

- Statusobjekte im State nach ID statt nach fortlaufenden Nummern speichern

### 0.0.18

- Batteriestatus für Modelle aus 2020 beheben

### 0.0.17

- Unterstützung für Modelle aus 2020 hinzufügen

### 0.0.16

- js.controller: 3 Probleme beheben

### 0.0.11

- Audi-Fehler bei mehreren Fahrzeugen beheben
- Fehlermeldung zur Statusaktualisierung ausblenden, wenn die Funktion nicht verfügbar ist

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
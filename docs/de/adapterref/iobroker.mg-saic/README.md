---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mg-saic/README.md
title: ioBroker MG/SAIC
hash: DyAejpwrzeAPpJa/dEBK+J7CP0vQhcouzBW6Vo7qP9c=
---
# ioBroker MG/SAIC

![NPM-Version](https://img.shields.io/npm/v/iobroker.mg-saic.svg)
![Anzahl der Installationen](https://iobroker.live/badges/mg-saic-installed.svg)

<img src="admin/MG.png" alt="MG" width="314">

Der Adapter dient der Verbindung von MG- und SAIC-Fahrzeugen mit ioBroker über den iSmart-Cloud-Dienst. Er steht in keiner Verbindung zu MG, SAIC oder iSmart und wird von diesen Unternehmen auch nicht unterstützt.

Herstellerinformationen finden Sie unter [MG Motor](https://www.mgmotor.eu/) und [SAIC Motor](https://www.saicmotor.com/) .

## Aufstellen

### Bevor Sie beginnen

- Node.js 22.22.2 oder höher wird benötigt.
- Es wird ioBroker js-controller Version 7.2.2 oder höher benötigt.
- ioBroker Admin ab Version 8.3.15 ist erforderlich.
- Verwenden Sie ein iSmart-Konto, das Zugriff auf das Fahrzeug hat. Um Störungen der mobilen App-Sitzung zu vermeiden, wird ein separates, mit dem Fahrzeug gemeinsam genutztes Konto empfohlen.
- Erstellen oder wählen Sie im Credential-Store von ioBroker einen benutzerdefinierten Login/Password-Credential aus. Verwenden Sie als Login die E-Mail-Adresse oder Telefonnummer von iSmart.
- Wählen Sie die Region für das Konto aus. Verfügbare Regionen sind die Europäische Union, China, Australien, Brasilien, Israel, Türkei, Thailand und die übrige Welt. Indien wird nicht unterstützt.

### Konfigurieren Sie den Adapter

1. Installieren Sie den Adapter und erstellen Sie eine Instanz in ioBroker Admin.
2. Wählen Sie die Kontoregion, den Anmeldetyp (E-Mail-Adresse oder Telefonnummer) und den passenden benutzerdefinierten Login/Password-Credential aus dem Credential-Store aus. Das Login des Credentials muss die E-Mail-Adresse oder Telefonnummer von iSmart sein; das Passwort wird zentral gespeichert. Bei Anmeldung per Telefonnummer geben Sie außerdem die Ländervorwahl in den Adaptereinstellungen ein.
3. Stellen Sie das Statusabfrageintervall auf 60 Sekunden oder mehr ein. Der Standardwert beträgt 1800 Sekunden.
4. Speichern Sie die Einstellungen und starten Sie die Instanz. Die Fahrzeuge, die dem Konto zur Verfügung stehen, erscheinen unter `vehicles.<VIN>`.
   Bestehende Fahrzeug-Objekt-IDs werden weiterverwendet, wenn die Cloud-API die Schreibweise der VIN ändert (Groß-/Kleinschreibung). Gerätebezeichnungen verwenden den lokalisierten generischen Fahrzeugnamen; VIN, Marke, Modell und weitere verfügbare Fahrzeugmetadaten werden als schreibgeschützte Datenpunkte bereitgestellt. Der schreibgeschützte Textdatenpunkt `vehicles.<VIN>.commands.lastCommand` meldet die Antwort der SAIC-API auf den letzte Befehl bzw. die letzte Aktion. Der zugehörige boolesche Datenpunkt `vehicles.<VIN>.commands.lastCommandSucceeded` ist `true`, wenn die API die Anfrage annimmt und ein erfolgreiches Ergebnis zurückgibt; er ist `false`, während eine Anfrage läuft oder nach einem API-Fehler. Das letzte Ergebnis bleibt über Adapter-Neustarts hinweg erhalten. Dies spiegelt die API-Antwort von SAIC wider und bestätigt nicht unabhängig, dass das Fahrzeug die Aktion physisch ausgeführt hat. Wenn der Adapter stoppt, bevor eine Antwort aufgezeichnet wurde, markiert der Start die Anfrage als unterbrochen mit unbekanntem Ergebnis und setzt `lastCommandSucceeded` auf `false`.

Der Adapter importiert zuvor gespeicherte native Login- oder Passwortwerte nicht. Beim Start löscht er diese veralteten Felder. Konfigurieren Sie einen zentralen Login/Password-Credential, bevor sich der Adapter verbinden kann.

## Merkmale

- Verbindet ioBroker mit dem iSmart-Cloud-Dienst und ruft den Fahrzeugstatus ab.
- Bietet Fernsteuerungsmöglichkeiten für unterstützte Fahrzeugfunktionen.
- Zeigt an, ob die SAIC-API Fernbefehle, Einstellungsaktionen und Änderungen der Sitzheizung angenommen und ein erfolgreiches Ergebnis zurückgegeben hat. Der schreibgeschützte Textdatenpunkt `commands.lastCommand` jedes Fahrzeugs beschreibt die API-Antwort, während `commands.lastCommandSucceeded` bei API-Erfolg `true` ist und `false` während eine Anfrage aussteht, nach einem Fehler oder wenn eine unterbrochene Anfrage ein unbekanntes Ergebnis hat. Dies ist eine Bestätigung durch die SAIC-API und überprüft nicht unabhängig, ob das Fahrzeug die Aktion physisch ausgeführt hat.
- Unterstützt Klimatisierungs-, Heizungs- und Ladefunktionen, sofern diese für das Fahrzeug verfügbar sind.
- Nicht erkannte Freitextangaben zum Ladevorgang werden ausgeblendet, während numerische Messwerte und validierte Ladepunktkennungen beibehalten werden.

### Gerätemanager

Öffnen Sie den **Geräte-Manager** in ioBroker Admin und wählen Sie die MG-SAIC-Instanz aus. Jedes bekannte Fahrzeug wird als kompakte Karte mit Batterie, Reichweite und Ladeleistung dargestellt. Über die Werkzeugleiste des Geräte-Managers wählen Sie zusätzliche Informationen aus; die Sichtbarkeitseinstellungen werden lokal im Browser pro Adapter-Instanz gespeichert. Die Gamepad-Schaltfläche öffnet gruppierte Informationen zu Klima, Laden, Fahrzeug und Diagnose sowie die unterstützten Steuerelemente. Unterstützte Aktionen zum Verriegeln, Entriegeln, für Fenster, Kofferraum und Ladeanschluss erscheinen als kompakte Symbolschaltflächen auf der Fahrzeugkarte mit übersetzten Tooltips. Jede Aktion erfordert eine ausdrückliche Bestätigung, bevor sie gesendet wird. Klima-, Heizungs- und Ladesteuerungen sind direkt im Gamepad-Dialog verfügbar; die Steuerelemente verwenden die vorhandenen Datenpunkt- und Befehlshandler des Adapters, nicht separate SAIC-Anfragen. Die Felder zum letzten Befehl melden die Annahme durch die API, sind aber kein unabhängiger Nachweis dafür, dass das Fahrzeug die Aktion tatsächlich ausgeführt hat. Der Geräte-Manager fragt das Fahrzeug nicht selbst ab. Die gemeldeten Stufen der Sitzheizung werden im Geräte-Manager nur angezeigt und sind nicht änderbar; für die Fernbedienung verwenden Sie die neuen modellabhängigen Schalter. Die bisherigen beschreibbaren Datenpunkte für die Sitzheizungsstufen bleiben für bestehende Skripte erhalten. Nicht unterstützte Steuerelemente werden nicht angeboten, und nicht verfügbare oder veraltete Messwerte dürfen nicht als aktuelle Beobachtung interpretiert werden.

### Klima, Heizung und Fahrzeugzugang

Die neuen Klimasteuerungen sind modell- und regionsspezifisch. `status.climate.climateMode` dekodiert das beobachtete `remoteClimateStatus`, anstatt jedes Byte ungleich null als bekannten Zustand zu behandeln. Die neuen beschreibbaren Steuerungen unter `commands.climate` und `commands.heating` sind auf unterstützten Profilen des EU-EH32 (MG4) und des MIS3E (MGS6) aktiviert, sofern gültige Nachweise zu Fähigkeiten und Status vorliegen. Die Modusauswahl bietet für das jeweilige Profil nur verifizierte Optionen an: Kühlen/Heizen beim EH32 und automatische Klimatisierung/Belüftung beim MIS3E sowie Aus. Ein angenommenes, aber nicht bestätigtes Statusbyte für reine Lüftung beim EH32/EC32 bleibt unbekannt. Die bestehenden Bereiche für die Solltemperatur bleiben erhalten; Anfragen ohne verifizierten Temperaturindex werden abgelehnt. Die Schalter für Klimaanlage, vordere und hintere Entfrostung sowie für die Heizung der vorderen Sitze verwenden die Rückmeldung des Fahrzeugs; eine abgelehnte oder unzureichend belegte Anfrage erzeugt keine erfundene Rückmeldung. Steuerungen für die Heizung der hinteren Sitze und des Lenkrads setzen beim unterstützten MIS3E-Profil einen positiven Hardwarenachweis voraus. Ein Sitzschalter ändert absichtlich nicht die gewählte Einstellung des anderen Sitzes. Vorhandene Befehlsschaltflächen und Einstellungen behalten ihre IDs. `status.charging.session.batteryHeatingActive` und `batteryHeatingStopReason` zeigen die Rückmeldung zur Heizung, sofern verfügbar. Sie werden nicht aus einem Start-/Stopp-Befehl abgeleitet.

Die Fensterbelüftung, das Öffnen/Schließen der Fenster und das motorisierte Schließen der Heckklappe sind auf das nachgewiesene europäische MIS3E-Profil beschränkt. Bevor Sie diese Befehle unter `commands.access` verwenden, aktivieren Sie für das jeweilige Fahrzeug ausdrücklich `windowControlEnabled` oder `powerTailgateEnabled`; der Standardwert ist false. Verwenden Sie diese Befehle nur, wenn das physische Fahrzeug für die Fernbedienung ausgestattet ist, und vergewissern Sie sich, dass die Umgebung frei ist. `status.access.ventilationRequested` beschreibt den angenommenen Belüftungsbefehl, nicht einen Sensor, der belegt, dass sich die Fenster in einer bestimmten Position befinden. Er wird bei späteren angenommenen Öffnen-/Schließen-Befehlen oder bei einem qualifizierten beobachteten Schließen der Fenster zurückgesetzt und ist nach einem Neustart unbekannt. Für andere Modelle, einschließlich des MG4, wird für diese neuen Zugangsbefehle keine Kompatibilität angenommen.

Die Einstellung `status.tires.tyrePressureLowThreshold` wird pro Fahrzeug in bar angegeben (Standard 2,34). `tyrePressureLow` ist eine abgeleitete Warnung aus den gemeldeten Reifendrücken; `tyrePressureLowWheels` ist eine JSON-Liste der entsprechenden Feld-IDs. Unvollständige Messwerte können nicht belegen, dass alle Reifen in Ordnung sind; nicht verfügbare oder bekannte Platzhalterwerte erzeugen keine falsche Entwarnung.

Diese modellspezifischen Zuordnungen wurden anhand von [MG-SAIC für Home Assistant, Commit a7a76a8](https://github.com/townsmcp/mg-saic-ha/tree/a7a76a815566eee05da18c40ce3c9731e83bc5d5) und dessen festgelegtem `mg-saic-client` 0.10.1-Anfragevertrag recherchiert. Die neuen Fernbefehle sind mit simulierten Anfragen getestet, nicht an physischen Fahrzeugen. Andere Zuordnungen für Regionen und Modelle werden nicht angenommen.

### Fahrt- und Energiestatistik

Der Kanal `vehicles.<vehicleId>.status.trips` stellt die zuletzt beobachtete abgeschlossene Fahrt bereit: `lastTripDistance` (km), `lastTripEfficiency` (km/kWh), `lastTripFuelEconomy` (L/100 km), `lastTripStart` und `lastTripEnd` (beobachtete Zeitstempel, Unix-Millisekunden). Er nutzt den ursprünglichen Live-Status, gepaart ausschließlich mit vorhandenen Ladebeobachtungen, ohne zusätzliche Aufwachvorgänge des Fahrzeugs. Zwischengespeicherter Status, einschließlich zwischengespeicherter Kilometerstände als Ersatz für fehlende Live-Kilometerstände, zählt nicht zur Fahrt. Zeiträume, in denen nur der Zwischenspeicher vorliegt, können daher dazu führen, dass die Schätzwerte nicht verfügbar sind. Fahrtgrenzen sowie Energie- und Kraftstoffverbrauch sind Schätzungen; eine Fahrt kann verpasst werden, wenn das Fahrzeug während der Fahrt nicht beobachtet wird. Der Kraftstoffverbrauch wird nur für die nachgewiesenen Tankprofile des EU-ZP22 (36 L) und des IS31P (65 L) berechnet, nicht für andere Fahrzeuge abgeleitet.

Die Berechnung `efficiencySinceLastCharge` verwendet die gemeldeten Zählerstände seit dem letzten Laden. `drivingEfficiencySinceLastCharge` und `parkedEnergySinceLastCharge` erfordern einen kohärenten, beobachteten Null-Zählerstand als Ausgangswert sowie aufeinanderfolgende, verwertbare Beobachtungen. Zählerrücksetzungen, verpasste Fahrten, Ladelücken und Neustarts machen die unvollständige Aufteilung ungültig, anstatt eine Null anzunehmen oder unbekannte Energie dem Fahren oder Parken zuzuordnen. `sinceChargeUpdatedAt` und `sinceChargeStale` zeigen die Aktualität der Daten an. Historische, abgeschlossene Fahrtwerte bleiben erhalten; fehlende, veraltete oder nicht überprüfbare Berechnungen bleiben `null`. Der interne, versionierte `tracker`-Zustand wird vom Adapter verwaltet. Referenz: [HA-Fahrtstatistiken](https://github.com/townsmcp/mg-saic-ha/blob/a7a76a815566eee05da18c40ce3c9731e83bc5d5/custom_components/mg_saic/trip_stats.py).

### Batteriekapazität, Ladezustand und verfügbare Energie

Der Adapter ermittelt die Brutto- und die nutzbare bzw. Netto-Batteriekapazität für jedes Fahrzeug unabhängig voneinander. In der Admin-Instanzkonfiguration können Sie unter **Batteriekapazität** die erkannten Fahrzeuge prüfen und beide Werte gemeinsam bearbeiten. Findet der Adapter mögliche lokale Profiltreffer, für die die Beweislage für eine automatische Erkennung nicht ausreicht, können Sie in Admin einen Treffer auswählen, um die bearbeitbaren Felder für Brutto- und Netto-Kapazität zu befüllen. Eine Kapazität, die der Kandidat nicht liefert, wird auf `0` (automatisch) gesetzt. Prüfen Sie die Werte und speichern Sie sie mit **Beide Werte speichern**, um die Überschreibungen des Fahrzeugs zu aktualisieren. Die ausgewählte Profil-ID wird nicht gespeichert, daher werden die resultierenden Werte als manuelle Überschreibungen angezeigt. Die Kandidatenliste ist im Adapter enthalten; sie durchsucht EV Database nicht online. Dieselben dauerhaften Zustände sind unter `vehicles.<vehicleId>.status.charging.statistics` verfügbar; die Zustände pro Fahrzeug sind die einzige Quelle der Wahrheit. Das Speichern der Einstellungen meldet sich nicht an, weckt kein Fahrzeug auf und sendet keine zusätzliche API-Anfrage. Ist der Adapter gestoppt, bleibt ein übermitteltes Wertepaar bis zu seinem nächsten Start ausstehend. Direkte Zustandsänderungen werden ebenfalls unterstützt; für eine abgestimmte Änderung verwenden Sie das Admin-Wertepaar-Speichern oder schreiben `batteryCapacityOverridesCommit` mit einem JSON-Paar wie `{"gross":51,"net":48}`.

`0` bedeutet automatische Erkennung für beide Überschreibungen. Brutto ist die volle Akkukapazität, netto ist die werkseitig nutzbare Kapazität, die für Energieschätzungen verwendet wird. Beworbene Batteriegrößen sind häufig Bruttowerte. Prüfen Sie das genaue Modell, das Modelljahr, den Verkaufsmarkt und die Batterievariante und bevorzugen Sie Herstellerangaben, die die Art der Kapazität eindeutig ausweisen. Die Admin-Hilfe verlinkt auf [EV Database](https://ev-database.org/) und [ADAC](https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/).

#### Batterie-Datenpunkte

- `batteryCapacityGrossOverride` und `batteryCapacityNetOverride` sind beschreibbare kWh-Überschreibungen. Jeder Wert kann unabhängig geändert werden; die Werte müssen endlich und positiv sein oder genau `0`. Sind beide ausdrücklich gesetzt, darf der Netto-Wert den Brutto-Wert nicht übersteigen. Der Adapter lehnt ungültige Schreibvorgänge ab, ohne die bisherigen Werte zu verlieren, und meldet Konflikte, anstatt einen der beiden Werte stillschweigend anzupassen.
- `batteryCapacityGross` und `batteryCapacityNet` zeigen die wirksamen Werte an, mit getrennten Zuständen `batteryCapacityGrossSource` und `batteryCapacityNetSource`. Unbekannte oder widersprüchliche Werte sind `null`, nicht `0`.
- `batteryCapacityProfileCandidates` ist ein schreibgeschützter JSON-Zustand mit lokalen, auswählbaren Profiltreffern für Admin. Die Auswahl eines Treffers befüllt die bearbeitbaren Kapazitätsfelder, ändert die gespeicherten Überschreibungen jedoch erst, wenn der Benutzer diese Werte mit **Beide Werte speichern** speichert.
- `batteryCapacityOverridesCommit` ist der atomare JSON-Paarzustand, den die Admin-Oberfläche verwendet. `batteryCapacityOverrideError` meldet Validierungs- oder Konsistenzfehler.
- Das bisherige `batteryCapacityOverride` wird nur noch als einmalige Migrationseingabe akzeptiert. Beim Start wird sein positiver Wert nur dann nach `batteryCapacityNetOverride` kopiert, wenn keine gültige kanonische Netto-Überschreibung vorliegt und die Migration noch nicht als abgeschlossen markiert ist; kanonische Werte, einschließlich `0`, haben Vorrang. Der alte Alias `totalBatteryCapacity`, `batteryCapacitySource` sowie der alte `session.totalBatteryCapacity`-Spiegel werden gelöscht. Skripte sollten die kanonischen Zustände wie `batteryCapacityNet` und `batteryCapacityNetOverride` verwenden.
- `totalBatteryCapacityRaw` zeigt die rohe SAIC-Kapazität, skaliert mit `0.1` (zum Beispiel wird die Rohangabe `725` als `72.5 kWh` angezeigt), ausschließlich zur Diagnose. Die Bedeutung des Brutto-/Netto-Feldes der API ist nicht verifiziert, daher wird sie allein nicht als wirksame Kapazität verwendet.
- `vehicles.<vehicleId>.status.energy.stateOfCharge` zeigt den zuletzt validierten SoC (0-100 %). Ein gültiger BMS-Messwert (`bmsPackSOCDsp`, skaliert mit 0,1) hat innerhalb jeder Abfrage Vorrang. Für europäische (`EU`) MG4-Fahrzeuge der EH32-Serie kann der Adapter auf `basicVehicleStatus.extendedData1` (ganzzahlige Prozentwerte, mit Zeitstempel, höchstens 15 Minuten alt) aus der bestehenden Live- oder zwischengespeicherten Statusanfrage zurückgreifen. Ältere Beobachtungen, ungültige Werte sowie nicht verifizierte regionale oder modellbezogene Zuordnungen werden verworfen. Es sind keine zusätzlichen Anfragen oder Weckvorgänge erforderlich. `stateOfChargeSource` gibt die zuletzt gültige Quelle an, `stateOfChargeUpdatedAt` den Empfangszeitpunkt bei BMS-Daten bzw. den Fahrzeugzeitstempel bei der Ersatzquelle, und `stateOfChargeStale` ist true, wenn der letzte Wert nicht mehr bestätigt ist. Ein beibehaltener Messwert wird beim Start als veraltet markiert, auch wenn die Anmeldung fehlschlägt, bis ein gültiger Messwert empfangen wird. Das Alter wird während der regulären Abfrage geprüft. Bei fehlenden oder ungültigen Daten bleibt der angezeigte Wert erhalten; ist kein bekannter Messwert vorhanden, wird `null` angezeigt. Das bestehende Lade-`bmsPackSOCDsp` bleibt das BMS-Signal, und `bmsPackSOCDspRaw` bleibt dessen unverarbeiteter Diagnosewert.
- `batteryAvailableEnergy` ist `batteryCapacityNet × stateOfCharge / 100`, auf zwei Dezimalstellen gerundet. Er ist `null`, wenn einer der beiden Eingangswerte unbekannt oder ungültig ist oder der SoC veraltet ist, und genau `0` bei einem gültigen `0%`. Es handelt sich um eine Schätzung auf Basis der nominalen nutzbaren Kapazität und des SoC, nicht um einen gemessenen Energiewert, und es wird keine Korrektur für Batteriegesundheit (SoH) angewendet. Eine Alterung der Batterie wird nicht automatisch berücksichtigt.

Der SAIC-API-Client stellt optional `bmsPackSOCDsp` als rohes numerisches Feld bereit, während Community-Implementierungen den Wert mit `0.1` skalieren. Es gibt keine offizielle öffentliche SAIC-Feldspezifikation, die einen Sentinel-Wert bestätigt. Dieser Adapter akzeptiert nur skalierte Werte von `0` bis `100` und begrenzt ungültige Werte nicht. Ein roher Wert `1023` wird zu `102.3%` und abgelehnt. Die [Home-Assistant-Integration](https://github.com/townsmcp/mg-saic-ha/blob/main/custom_components/mg_saic/sensor.py) verwendet ebenfalls den SoC aus dem regulären Status und behält den letzten gültigen Messwert bei; dieser Adapter beschränkt den Ersatzwert auf die nachweislich unterstützte EU-MG4-Familie und kennzeichnet veraltete Daten eindeutig. Die Validierung dieses Ersatzwerts an einem realen Fahrzeug steht noch aus. Die Forschungsreferenzen sind festgelegt auf [saic-python-client-ng 0.10.0, Commit `cc83075`](https://github.com/SAIC-iSmart-API/saic-python-client-ng/tree/cc83075f8ff1c86a7c22e210b5c854144c18521c), das [`vehicle_info.py`-Gateway, Commit `444b370`](https://github.com/SAIC-iSmart-API/saic-python-mqtt-gateway/blob/444b370a6b0eba4ed578535ac789d1d06a6b0c88/src/vehicle_info.py), sowie die [Fahrzeugkonstanten](https://github.com/townsmcp/mg-saic-ha/blob/ac4ac56c25a45cfb106f9df2d9d306f225a4cbbf/custom_components/mg_saic/const.py) und die [Modelllogik](https://github.com/townsmcp/mg-saic-ha/blob/ac4ac56c25a45cfb106f9df2d9d306f225a4cbbf/custom_components/mg_saic/logic.py) der Home-Assistant-Integration, Commit `ac4ac56`.

#### Automatisch erkannte Profile

Profile erfordern die passende Serie/Variante und, sofern eine Reichweite bekannt ist, Nachweise zum Modelljahr. Die aufgeführten Herkunftsmärkte beschreiben den zitierten Katalogeintrag; der Adapter kann den Verkaufsmarkt eines Fahrzeugs nicht selbst aus der Region des SAIC-Kontos ableiten. Weicht Ihr Modell, Baujahr, Markt oder Batterievariante ab, verwenden Sie eine verifizierte manuelle Überschreibung, anstatt eine Übereinstimmung anzunehmen.

- MG4 Electric: `EH32` / Modellname `EH32 X3`, MY23–25 sind 77 / 74,4 kWh; `EH32` mit `BType` `1`, MY22–25 sind 64 / 61,7 kWh; `BType` `0` sind 51 / 50,8 kWh.
- MG4 Urban: `AH4EM L`, MY26 sind 42,8 / 41,9 kWh; `AH4EM S`, MY26 sind 53,9 / 52,8 kWh.
- MGS5 EV: `MZS3E` mit `BType` `0`, ab MY25 sind 49 / 47,1 kWh; `BType` `1` sind 64 / 62,1 kWh.
- MG5 Electric: `EP2DP3`, MY22–25 sind 61,1 / 57,4 kWh. `EP2CP3`, MY22–25, hat einen Nennwert von 50,3 kWh, doch sein nutzbarer Wert von 46,0 kWh ist von der Quelle als geschätzt markiert und wird nicht für die Netto-Kapazität verwendet.
- MG ZS EV: `BType` `0`, MY22–25 sind 51,1 / 49 kWh; `BType` `1`, MY22–25 sind 72,6 / 68,3 kWh.
- MGS6 EV: Serie `MIS3E`, ab MY25 sind 77 / 74,3 kWh für die zitierten RWD- und Dual-Motor-Varianten.

Für die Admin-Vorschau ist das vom Eigentümer bestätigte `EH32MCE S`-Profil für MY22–25 MG4 nur als explizite Auswahl verfügbar (64 kWh brutto / 61,7 kWh nutzbar); es wird nicht automatisch angewendet. Die Profildatenbank hält außerdem ungeklärte Belege von der automatischen Auflösung fern: `EC32` (Cyberster) hat widersprüchliche Angaben von 72,5 kWh gegenüber den Werten von EV Database mit 77 / 74,4 kWh und ungeprüfter SAIC-Feldsemantik; `EP21` und `AS33P` haben kein automatisches Kapazitätsprofil. Wenn die mitgelieferten Profildaten eine mögliche Übereinstimmung enthalten, kann Admin diese zur ausdrücklichen Auswahl durch die Nutzer anbieten; nicht unterstützte Varianten werden nicht automatisch abgeleitet. Lokale Profilwerte sind mit ihrer Quelle verknüpft; der Adapter führt keine externe Laufzeitabfrage durch und kopiert keine externe Fahrzeugdatenbank.

#### Ladeleistung und weitere modellspezifische Messwerte

`realtimePower` ist die geschätzte **DC-Batteriepack-Leistung**, berechnet aus `bmsPackCrnt` und `bmsPackVol`; sie ist nicht die AC-Leistung der Wallbox. Die Skalierungen der Felder und das Gültigkeitsflag des Stroms sind Implementierungskonventionen aus dem zitierten Gateway und den Integrationen, keine formale öffentliche Protokollspezifikation. Ein gültiger mathematischer Nullwert bleibt `0 kW`; fehlende oder abgelehnte Signale ergeben `null`. Eine Messung an einem realen Fahrzeug hat bisher nicht bestätigt, dass dies die gemeldeten 0 kW beim Laden behebt. Zur Untersuchung stellen Sie bitte anonymisierte Rohwerte von `bmsPackCrnt`, `bmsPackVol`, `bmsPackCrntV`, `bmsPackSOCDsp`, Modellserie/Baujahr sowie die entsprechenden normalisierten Werte bereit; geben Sie keine FIN und keine Kontodaten an.

`bmsChrgOtptCrntReq` ist der angeforderte Ladeausgangsstrom und kein gemessener Batteriestrom. Entsprechend der in der Community beobachteten Behandlung und nicht einer formalen SAIC-Spezifikation werden der Sentinel-Wert `1023`, negative Werte und Messwerte, die durch ein von null verschiedenes `bmsChrgOtptCrntReqV`-Flag als ungültig markiert sind, als `null` gespeichert; gültige Werte werden nur für Profile mit einem verifizierten modellspezifischen Faktor umgerechnet.

`vehicles.<vehicleId>.status.energy.batteryVoltage` wird erstellt, sobald der Fahrzeugstatus erstmals verarbeitet wird, und bleibt verfügbar, wenn eine Statusantwort die Messung auslässt. In diesem Fall wird er als `null` gemeldet; verfügbare Messwerte werden auf Volt normalisiert. Bei anderen modellspezifischen Werten verwendet die Batteriespannung `AH4EM L` die gemessene Korrektur `reported voltage × 0.82 + 4.85`, die in der Home-Assistant-Integration dokumentiert ist; sie gilt nicht für `AH4EM S`. Bei `AS33P` verwendet die angezeigte elektrische Reichweite `imcuVehElecRng` aus den Ladedaten, die der Adapter bereits abgerufen hat, anstelle des unzuverlässigen Messwerts `fuelRangeElec`. Der letzte gültige IMCU-Reichweitenwert wird beibehalten, wenn eine spätere Antwort ihn auslässt; bis der erste gültige IMCU-Wert nach dem Start eintrifft, wird für dieses Modell keine Reichweitenschätzung veröffentlicht. Diese Korrekturen erzeugen keine zusätzlichen API-Anfragen.

#### Melden eines falschen oder nicht unterstützten Fahrzeugs

Bitte [eröffnen Sie ein GitHub-Issue](https://github.com/Voodoo2man/ioBroker.mg-saic/issues/new), schreiben Sie an <Voodoo2man@outlook.de> oder senden Sie eine Direktnachricht über das [ioBroker-Forum](https://forum.iobroker.net). Sie können gerne den genauen `series`-Zustandswert (`vehicles.<vehicleId>.series`) sowie die überprüften Brutto- und Netto-Batteriekapazitäten in kWh mitteilen, damit diese als Fahrzeugprofil in den Adapter aufgenommen werden können. Bitte geben Sie außerdem Modell und Modelljahr, Markt und Batterievariante an, sofern bekannt, sowie die Quelle der Kapazitätsangabe. Wenn Sie ein Problem mit Live-Signalen melden, fügen Sie anonymisierte Rohwerte des Ladevorgangs bei. Geben Sie weder Ihre FIN, Kontodaten noch Zugangsdaten an.

## Abfragemodi

Die Abfrage legt fest, wie oft der Adapter die iSmart-Cloud nach Fahrzeuginformationen fragt. Häufigere Aktualisierungen können die angezeigten Werte aktueller machen, erzeugen aber auch mehr Cloud-Anfragen und können das Fahrzeug aufwecken. Kein Abfragemodus garantiert den Schutz der 12-V-Batterie. Auch andere Apps und Integrationen können das Fahrzeug aufwecken.

### Standardmodus

`Standard` behält das reguläre Abfrageverhalten bei: Der Adapter fragt den Status alle `pollIntervalSeconds` ab (Standard: 1800 Sekunden bzw. 30 Minuten). Verwenden Sie diesen Modus, wenn Sie das gewohnte feste Intervall wünschen und die Energiesparregeln nicht anwenden möchten. Das Intervall ist von 60 Sekunden bis 2.147.483 Sekunden konfigurierbar.

### So funktioniert die energiesparende Abfrage

Energiesparmodi fragen zunächst den zwischengespeicherten Status in der Cloud ab (`/vehicle/status/cache`). Zwischengespeicherter Status sind Informationen, die die Cloud bereits besitzt; sie können daher verzögert oder unvollständig sein. Eine Live-Statusanfrage (`/vehicle/status`) fordert neuere Fahrzeugdaten an und kann das Fahrzeug aufwecken.

Der Adapter fordert den Live-Status an, wenn aktuelle Fahrzeugmeldungen Aktivität zeigen und das gewählte aktive Intervall fällig ist, wenn eine konfigurierte Parkprüfung fällig ist, wenn Sie eine manuelle Aktualisierung anfordern oder nachdem SAIC einen Befehl angenommen hat, sofern die Aktualisierung nach Befehlen aktiviert ist. Aktivität wird anhand aktueller Statusaktualisierungen erkannt, die sich im Zeitverlauf weiterentwickeln. Das Flag `online` der Cloud allein gilt nicht als Nachweis dafür, dass das Fahrzeug aktiv ist. Eine fehlgeschlagene Cache-Anfrage löst **nicht** automatisch eine Live-Anfrage aus. Wenn eine Fahrzeugstatusmeldung mit einem Zeitstempel eintrifft, der innerhalb der Schonfrist nach dem Abschalten weniger Zeit lässt als das konfigurierte Intervall, verkürzt der Adapter die Wartezeit, damit die letzte Anfrage noch vor Ablauf der Schonfrist erfolgen kann.

### Fünf feste Energiespar-Profile

Wählen Sie im Admin eine Stufe, um alle Werte auf einmal anzuwenden. `s` bedeutet Sekunden und `min` bedeutet Minuten. „Nach dem Abschalten“ zeigt das Intervall für Live-Anfragen während der Schonfrist an.

| Profil                             |        Cache | Aktive Live-Abfrage | Intervall nach dem Abschalten / Schonfrist | Live-Prüfung im Parkzustand | Versuche pro Aktualisierung | Aktualisierung nach Befehl |
| ---------------------------------- | -----------: | ------------------: | -----------------------------------------: | --------------------------: | --------------------------: | -------------------------- |
| Stufe 1 - Maximale Einsparung      | 300 Sekunden |        300 Sekunden |                                120 s / aus |                         Aus |                           1 | NEIN                       |
| Stufe 2 - Sehr sparsam             |        180 s |               180 s |                              120 s / 120 s |                         Aus |                           1 | NEIN                       |
| Stufe 3 - Ausgewogen               |        120 s |               120 s |                              120 s / 300 s |                         Aus |                           1 | Ja                         |
| Stufe 4 - Aktueller                |   60er Jahre |          60er Jahre |                              120 s / 300 s |   Einmal täglich (1440 min) |                           1 | Ja                         |
| Stufe 5 - Häufige Aktualisierungen |   60er Jahre |          60er Jahre |                               60 s / 600 s |          Stündlich (60 min) |                           2 | Ja                         |

Im Alltag bedeutet das:

- **Stufe 1 - Maximale Einsparung:** wartet am längsten zwischen den Prüfungen. Sie fügt keine Prüfungen nach dem Abschalten, keine Prüfungen im Parkzustand und keine zusätzliche Aktualisierung nach einem Befehl hinzu. Wählen Sie diese Stufe, wenn es wichtiger ist, automatische Anfragen zu reduzieren, als Änderungen schnell zu sehen.
- **Stufe 2 - Sehr sparsam:** prüft etwa alle drei Minuten, während das Fahrzeug aktiv ist, und erlaubt eine Nachlaufzeit nach dem Abschalten von bis zu zwei Minuten mit einem Intervall von 120 Sekunden. Es gibt keine periodische Prüfung im abgestellten Zustand und keine automatische Aktualisierung nach einem Befehl.
- **Stufe 3 - Ausgewogen:** prüft etwa alle zwei Minuten, während das Fahrzeug aktiv ist, erlaubt eine Nachlaufzeit nach dem Abschalten von fünf Minuten mit einem Intervall von 120 Sekunden und aktualisiert einmal nach einem akzeptierten Befehl. Ein abgestelltes Fahrzeug wird nicht periodisch aufgeweckt.
- **Stufe 4 - Aktueller:** prüft etwa einmal pro Minute, während das Fahrzeug aktiv ist, und darf einmal täglich eine Live-Anfrage an ein abgestelltes Fahrzeug senden. Diese Anfrage kann das Fahrzeug aufwecken.
- **Stufe 5 - Häufige Aktualisierungen:** prüft etwa einmal pro Minute, während das Fahrzeug aktiv ist, kann ein abgestelltes Fahrzeug stündlich prüfen und erlaubt bis zu zwei Live-Versuche pro Aktualisierung. Sie liefert die häufigsten Aktualisierungen und hat das höchste Potenzial für Cloud-Anfragen und das Aufwecken von Fahrzeugen.

Alle fünf Profile schalten das Event-Polling aus. Sie sind vorgefertigte Auswahlmöglichkeiten, deren Intervall- und Wiederholungswerte sich nicht einzeln bearbeiten lassen. Wählen Sie `Advanced (manual settings)`, um diese Werte selbst festzulegen.

### Erweiterter Modus: alle Einstellungen im Detail

Der erweiterte Modus zeigt die einzelnen Einstellungen an. Er ist für Personen gedacht, die das Verhältnis zwischen Aktualisierungshäufigkeit und automatischen Fahrzeuganfragen selbst abstimmen möchten. Konfigurationen, die als `pollingMode: "powerSaving"` gespeichert wurden, verwenden weiterhin ihre manuellen Werte; eine Migration ist nicht erforderlich.

- **Intervall für Status-Polling (`pollIntervalSeconds`):** Wird nur im Standardmodus verwendet. Es bleibt auch dann verfügbar, wenn ein Stromspar-Modus ausgewählt ist, und wird wirksam, sobald Sie wieder in den Standardmodus wechseln. Der Standardwert ist 1800 Sekunden (30 Minuten); erlaubte Werte sind 60-2.147.483 Sekunden.
- **Intervall für Cache-Abfrage im Stromspar-Modus (`powerSavingCacheIntervalSeconds`):** Wie oft zwischengespeicherte Statusinformationen abgefragt werden. Dies ist getrennt von Live-Statusanfragen. Zwischengespeicherte Informationen können veraltet oder unvollständig sein. Erlaubte Werte sind 60-2.147.483 Sekunden.
- **Live-Intervall für aktive Fahrzeuge (`powerSavingActiveIntervalSeconds`):** Mindestzeit zwischen Live-Anfragen, wenn aktuelle Statusaktualisierungen zeigen, dass das Fahrzeug aktiv ist. Kürzere Intervalle zeigen Änderungen früher an, Live-Anfragen können das Fahrzeug jedoch aufwecken. Erlaubte Werte sind 60-2.147.483 Sekunden.
- **Live-Intervall nach dem Abschalten (`powerSavingAfterShutdownIntervalSeconds`):** Wie oft Live-Anfragen während der Nachlaufzeit nach dem Abschalten gesendet werden. Ohne Wirkung, wenn die unten stehende Nachlaufzeit 0 ist. Erlaubte Werte sind 60-2.147.483 Sekunden.
- **Nachlaufzeit nach dem Abschalten (`powerSavingAfterShutdownGraceSeconds`):** Wie lange Live-Anfragen nach dem Abschalten fortgesetzt werden, nachdem der Adapter eine aktuelle Änderung von aktiv zu inaktiv erkannt hat. Setzen Sie den Wert auf 0, um diese Phase zu deaktivieren. Erlaubte Werte sind 0-3600 Sekunden.
- **Live-Intervall für abgestellte Fahrzeuge (`powerSavingParkedIntervalMinutes`):** Wie oft eine Live-Anfrage gesendet wird, wenn das Fahrzeug inaktiv ist oder sein Zustand unbekannt ist. Setzen Sie den Wert auf 0, um diese automatischen Anfragen zu deaktivieren. Das kleinste aktivierte Intervall beträgt 60 Minuten; 1440 Minuten entsprechen einmal täglich. Live-Anfragen für abgestellte Fahrzeuge können das Fahrzeug aufwecken. Erlaubte Werte sind 0 oder 60-35.791 Minuten.
- **Maximale Live-Versuche (`powerSavingMaxLiveAttempts`):** Maximale Anzahl an Live-Anfragen für ein Fahrzeug während einer Aktualisierung, einschließlich Wiederholungen. Setzen Sie den Wert auf 1, um nur einen Versuch zu erlauben. Erlaubte Werte sind 1-5.
- **Event-Polling aktivieren (`powerSavingEventsEnabled`):** Event-Polling ist nicht implementiert, da für diesen Adapter keine verifizierte Event-API existiert. Wenn diese Option aktiviert wird, werden keine Event-Anfragen gesendet; `polling.eventsStatus` meldet `unsupported`. Die festen Profile deaktivieren diese Option.
- **Event-Polling-Intervall (`powerSavingEventIntervalSeconds`):** Für eine künftige, unterstützte Event-API reserviert. Derzeit ohne Wirkung, da Event-Polling nicht implementiert ist. Erlaubte Werte sind 60-2.147.483 Sekunden.
- **Live-Status nach erfolgreichem Befehl aktualisieren (`powerSavingRefreshAfterCommand`):** Wenn aktiviert, sendet der Adapter eine Live-Anfrage, nachdem SAIC einen Fahrzeugbefehl akzeptiert hat. Dies verursacht eine zusätzliche Cloud-Anfrage und kann das Fahrzeug aufwecken. Es bestätigt nicht eigenständig, dass das Fahrzeug den Befehl ausgeführt hat.

Zusammengefasst steuert das Cache-Intervall, wie oft der Adapter bereits zwischengespeicherte Informationen prüft, während die Live-Intervalle Anfragen nach neueren Fahrzeuginformationen steuern. Eine Nachlaufzeit von 0 deaktiviert das Polling nach dem Abschalten, und ein Intervall von 0 für abgestellte Fahrzeuge deaktiviert periodische Live-Anfragen für inaktive oder unbekannte Fahrzeuge. Dies sind voneinander getrennte Einstellungen.

### Laufzeitsteuerung und Diagnose

Der Kanal `polling` stellt außerdem Laufzeitsteuerungen bereit: `mode` wählt Standard, Erweitert (manuelle Einstellungen) oder eine der fünf festen Stromspar-Stufen aus. Bei Auswahl einer Stufe werden alle zugehörigen Werte auf die unten stehenden Polling-Einstellungen angewendet. Wird eine einzelne Einstellung bearbeitet, während eine feste Stufe ausgewählt ist, wechselt `mode` in den Erweitert-Modus. Weitere Steuerelemente sind `cacheInterval` (Sekunden), `activeInterval` (Sekunden), `parkedInterval` (Minuten), `afterShutdownInterval` und `afterShutdownGrace` (Sekunden), `maxLiveAttempts`, `eventsEnabled`, `eventInterval` (Sekunden), `refreshAfterCommand` sowie die Schaltfläche `resetOverrides`. Laufzeitwerte müssen die deklarierten Werttypen verwenden; ungültige Werte werden abgelehnt und die wirksamen Werte wiederhergestellt. Akzeptierte Überschreibungen bleiben über Neustarts hinweg erhalten. Wenn sich ein Admin-Wert ändert, wird die zugehörige gespeicherte Laufzeit-Überschreibung beim nächsten Start verworfen; andere Überschreibungen bleiben bestehen. `resetOverrides` entfernt alle Laufzeit-Überschreibungen und stellt die Admin-Einstellungen wieder her.

`polling.mode` meldet den ausgewählten effektiven Modus, und `polling.lastError` enthält den neuesten relevanten Abfrage- oder Konfigurationsfehler. `polling.eventsStatus` ist `unsupported`, wenn Ereignisse im Energiesparmodus aktiviert sind: Es ist kein Ereignis-Endpunkt und keine Zuordnung von Ereigniscodes verifiziert, daher fragt dieser Adapter keine Fahrzeugereignisse ab. Er meldet `disabled`, wenn Ereignisse deaktiviert sind oder der Standardmodus aktiv ist. `polling.lastEventPoll` enthält einen ISO-8601-UTC-Datums-/Zeitstring nach einer erfolgreichen Ereignisabfrage; er ist derzeit leer, weil die Ereignisabfrage nicht implementiert ist.

Jeder `vehicles.<vehicleId>.polling`-Kanal meldet `vehicleState`, `stateSource`, `stateSince`, `lastActivity`, `effectiveMode`, `effectiveLiveInterval`, `lastLiveAttempt`, `lastLiveUpdate`, `lastCacheUpdate`, `lastChargingUpdate`, `nextLiveUpdate`, `nextCacheUpdate`, `dataAge`, `lastLiveReason`, `liveRequestsToday`, `chargingRequestsToday`, `cacheRequestsToday`, `consecutiveFailures`, `backoffUntil`, `lastSkipReason` und `counterDate`. Zeitstempelwerte verwenden Unix-Epoch-Millisekunden. Die Zustände `stateSince`, `lastActivity`, `lastCacheUpdate`, `nextLiveUpdate`, `nextCacheUpdate` und `backoffUntil` haben keine Einheitenbezeichnung; `dataAge` und Intervalle verwenden Sekunden, sofern nicht anders angegeben. `lastLiveUpdate` ist die Abrufzeit, während `dataAge` aus dem Statuszeitstempel des Fahrzeugs berechnet wird. Anfragezähler zählen logisch initiierte Fahrzeuganfragen, einschließlich jedes neuen Live-Wiederholungsversuchs, nicht HTTP-Event-ID-Abfragen; sie werden nach UTC-Datum zurückgesetzt und bleiben über Neustarts am selben Datum erhalten.

Prüfen Sie zur Diagnose den effektiven Modus sowie für jedes Fahrzeug `vehicleState`, `lastLiveReason`, `lastSkipReason`, die Anfragezähler und `dataAge`. Es ist keine unabhängig verifizierte Zuordnung des Ladestatus verfügbar, daher wird Laden nicht als eigener Aktivitätszustand abgeleitet. Teilen Sie nur anonymisierte Protokolle; veröffentlichen Sie niemals Zugangsdaten, FIN, Standortdaten oder Kontodaten. Aktivitätszuordnungen und das Ladeverhalten können je nach Modell und Region variieren; der Adapter behauptet nicht, dass seine Statusklassifizierung den tatsächlichen physischen Fahrzeugzustand belegt.

## Systemstatus im Admin

Bei einem kompatiblen ioBroker-Admin meldet der Adapter `loginRejected`, wenn die iSmart-Anmeldung mindestens zweimal ausdrücklich mit demselben SAIC-Antwortcode abgelehnt wird und zwischen der ersten und der bestätigenden Antwort mindestens eine Minute liegt. Prüfen Sie, ob Sie sich in der iSmart-App anmelden können, und kontrollieren Sie anschließend Region, Anmeldemethode und die ausgewählten Zugangsdaten in den Adaptereinstellungen. Das bedeutet allein nicht, dass das Passwort falsch ist. Eine erfolgreiche Anmeldung hebt diesen Befund auf. Ein einzelner Fehlschlag, ein Netzwerkausfall oder ein HTTP-Fehler erzeugt diesen Befund nicht.

Der Admin liest das Ergebnis der bereits bestehenden Anmeldeversuche des Adapters. Die `getHealth`-Anfrage löst keine Cloud-Anmeldung aus, und der Bericht enthält weder Kontodaten noch rohe Antworten des Anbieters. Auf älteren Admin-Versionen arbeitet der Adapter wie bisher.

## Installation

Der Adapter ist auf npm veröffentlicht und über das Stable-Adapter-Repository von ioBroker verfügbar.

## Entwicklung

Verwenden Sie Node.js 22.22.2 oder neuer. Führen Sie `npm ci` aus, danach `npm run check`, `npm run lint`, `npm test` und `npm run build`. Verwenden Sie `npm run format`, um den gemeinsamen Oxfmt-Stil von ioBroker anzuwenden. Die Oxlint-Konfiguration im Root-Verzeichnis prüft auch die React-Admin-Quellen.

Der Adapter verwendet TypeScript 7 und tsx für Unit-Tests. Der separate `src-admin`-Build bleibt bei TypeScript 6, weil Module Federation Deklarationsdateien mit der klassischen TypeScript-Compiler-API erzeugt, die TypeScript 7 nicht mehr bereitstellt.

## Unterstützung

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog
### 0.8.0 (2026-12-24)

- (Voodoo2man) Added model-aware climate and heating controls, optional window/tailgate commands, and tyre pressure warnings.
- (Voodoo2man) Added observed trip and since-charge energy statistics without extra vehicle requests.
- (Voodoo2man) Added vehicle information and controls to ioBroker Device Manager.

### 0.7.0 (2026-12-23)

- (Voodoo2man) Reported repeated iSmart login rejection in ioBroker Admin System Health.

- (Voodoo2man) Added a validated EU MG4 state-of-charge fallback and retained the last known reading with a stale indicator.
- (Voodoo2man) Corrected connection and pending-setting error handling and prevented overlapping capacity-editor refreshes and misleading save confirmations.

### 0.6.0 (2026-12-05)

- (Voodoo2man) Updated development dependencies, rebuilt Admin assets, and restored the Admin TypeScript build.
- (Voodoo2man) Added validated SoC and battery-pack DC reporting, clarified the realtime DC charging power label, and kept missing voltage and invalid charging current readings empty.
- (Voodoo2man) Added per-vehicle gross/net capacity settings and responsive Admin profile selection with a normal capacity-save flow.
- (Voodoo2man) Removed the legacy `batteryCapacityOverride`, `totalBatteryCapacity`, and `batteryCapacitySource` states; migrated eligible net overrides to `batteryCapacityNetOverride`, so scripts must use the canonical capacity IDs.

### 0.5.0 (2026-12-01)

- (Voodoo2man) Added per-vehicle battery-capacity resolution and overrides, logged API/profile capacity differences as informational messages, and corrected model-specific voltage and range values.

### 0.4.0 (2026-12-01)

- (Voodoo2man) Added five fixed power-saving profiles and a runtime selector that applies them, clarified polling timestamp displays, and documented polling behavior and diagnostics.

Older changelog entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Voodoo2man Voodoo2man@outlook.de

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
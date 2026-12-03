---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mg-saic/README.md
title: ioBroker MG/SAIC
hash: +1LEaJlDGHV8N5Q2xXpSpm1+FBV6tyobydSKSQN2v+Y=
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

### Batteriekapazität und verfügbare Energie

Der Adapter versucht, die Batteriekapazität Ihres Fahrzeugs automatisch zu ermitteln. Einige SAIC-Werte können falsch oder unklar sein. Daher können Sie den Wert für jedes Fahrzeug separat korrigieren. Dies geschieht in den Datenpunkten des Fahrzeugs, nicht in den allgemeinen Adaptereinstellungen.

#### Kapazität manuell korrigieren

1. Öffnen Sie in ioBroker Admin **Objekte** und suchen Sie Ihr Fahrzeug unter `mg-saic.<instance> > vehicles > <vehicleId>` (`<instance>` lautet meist `0`).
2. Öffnen Sie `status > charging > statistics` und bearbeiten Sie `batteryCapacityOverride`.
3. Geben Sie die **nutzbare Kapazität** der Batterie in kWh ein. Dies ist die Kapazität, die zum Fahren des Fahrzeugs zur Verfügung steht, nicht die größere Brutto-/Nennkapazität des Akkus. Wenn Sie nicht sicher sind, welchen Wert Sie haben, melden Sie zuerst die Details, statt einen Schätzwert einzugeben.
4. Setzen Sie `batteryCapacityOverride` auf `0`, um den manuellen Wert zu löschen und zur automatischen Erkennung zurückzukehren.

Die Überschreibung wird für jedes Fahrzeug separat gespeichert, bleibt nach einem Adapter-Neustart erhalten und wird sofort wirksam. Eine Änderung sendet keinen Befehl an das Fahrzeug und löst keine zusätzliche SAIC-API-Anfrage aus. Ungültige Werte werden abgelehnt, und der zuletzt gültige Wert wird wiederhergestellt.

#### Was die Batterie-Datenpunkte anzeigen

- `totalBatteryCapacity` ist die Kapazität, die der Adapter derzeit verwendet. Ihre Quelle wird in `batteryCapacitySource` angezeigt: `manual` (Ihre Überschreibung), `profile` (ein erkanntes Fahrzeug), `api` (ein vertrauenswürdiger SAIC-Wert) oder `unknown`.
- `totalBatteryCapacityRaw` zeigt den von SAIC gemeldeten Wert, umgerechnet in kWh. Er dient dem Vergleich und der Fehlersuche; er kann falsch oder nicht verfügbar sein.
- `batteryCapacityOverride` ist die oben beschriebene beschreibbare, fahrzeugspezifische Korrektur. Ein Wert von `0` bedeutet automatische Erkennung.
- `batteryAvailableEnergy` wird nur aus dem Ladezustand berechnet, wenn der Adapter eine nutzbare Batteriekapazität kennt. Er bleibt `null`, statt eine irreführende Schätzung anzuzeigen, wenn diese Information nicht zuverlässig ist.

Der Adapter prüft zuerst eine manuelle Überschreibung, dann ein exaktes Fahrzeugprofil und anschließend einen gültigen API-Wert. Ist keiner davon vertrauenswürdig, meldet er die Kapazität als unbekannt. Manche Profile listen die Brutto-/Nennkapazität, andere die nutzbare Kapazität. Wo diese Unterscheidung nicht verifiziert ist, behandelt der Adapter die Zahl nicht als nutzbare Energie. Verwenden Sie deshalb für die manuelle Überschreibung einen bestätigten nutzbaren Wert.

#### Automatisch erkannte Fahrzeuge

Die Profile umfassen derzeit:

- MG4: `EH32MCE S` hat 64 kWh Brutto-/Nennkapazität mit 59,5 kWh nutzbarer Kapazität; `EH32 X3` hat 77 kWh. Andere `EH32`-Varianten erfordern einen Batterietyp-Wert (`BType`): `1` entspricht 64 kWh und `0` entspricht 51 kWh. Die Kapazitätsbasis für diese anderen Werte ist nicht bestätigt.
- Marvel R (`EP21`): 69,9 kWh nutzbar, wenn die Kontoregion des Adapters auf `EU` eingestellt ist. Die Regionsprüfung ist eine Schutzmaßnahme und kein Nachweis des Verkaufsmarktes des Fahrzeugs. Verwenden Sie eine manuelle Überschreibung, wenn Ihr Fahrzeug aus einem anderen Markt stammt.
- MG4 Urban: `AH4EM L` beträgt 43 kWh; `AH4EM S` beträgt 54 kWh.
- MGS5: `MZS3E` mit `BType` `0` beträgt 49 kWh; `BType` `1` beträgt 64 kWh brutto bzw. 62,1 kWh nutzbar.
- MG5: Serie, die mit `EP2CP3` beginnt, beträgt 50,3 kWh; `EP2DP3` beträgt 61,1 kWh.
- ZS EV: `BType` `0` beträgt 49 kWh; `BType` `1` beträgt 68,3 kWh.
- Cyberster (`EC32`): 72,5 kWh nutzbar (77 kWh nominal werden ebenfalls angegeben).
- MGS6 (Serie, die mit `MIS3E` beginnt): 74,3 kWh nutzbar.
- HS PHEV (Serie, die mit `AS33P` beginnt): 23,2 kWh nutzbar (24,7 kWh nominal werden ebenfalls angegeben).

Diese Liste ist nicht vollständig. Manche Varianten lassen sich anhand der verfügbaren Fahrzeugdaten derzeit nicht zuverlässig identifizieren, und der Adapter rät die Batteriegröße in diesem Fall nicht. Insbesondere kann ein unverarbeiteter SAIC-Wert von `725` (72,5 kWh) ein Platzhalter sein. Er wird nur dann automatisch übernommen, wenn ein passendes Profil diesen Wert bestätigt, etwa das Cyberster-Profil. Der Rohwert bleibt zur Fehlersuche in `totalBatteryCapacityRaw` sichtbar.

Bei weiteren modellspezifischen Messwerten verwendet `AH4EM L` für die Batteriespannung die gemessene Korrektur `reported voltage × 0.82 + 4.85`, die in der Home-Assistant-Integration dokumentiert ist; sie gilt nicht für `AH4EM S`. Bei `AS33P` verwendet die angezeigte elektrische Reichweite `imcuVehElecRng` aus den bereits vom Adapter abgerufenen Ladedaten, statt des unzuverlässigen Messwerts `fuelRangeElec`. Der letzte gültige IMCU-Reichweitenwert wird beibehalten, wenn eine spätere Antwort ihn nicht enthält. Bis der erste gültige IMCU-Wert nach dem Start eintrifft, wird für dieses Modell keine Reichweitenschätzung veröffentlicht. Diese Korrekturen erzeugen keine zusätzlichen API-Anfragen.

#### Melden eines falschen oder nicht unterstützten Fahrzeugs

Bitte [eröffnen Sie ein GitHub-Issue](https://github.com/Voodoo2man/ioBroker.mg-saic/issues/new), schreiben Sie eine E-Mail an <Voodoo2man@outlook.de> oder senden Sie mir eine Direktnachricht über das [ioBroker-Forum](https://forum.iobroker.net). Bitte geben Sie Folgendes an:

- den genauen Wert des Fahrzeug-Datenpunkts `series` (`vehicles.<vehicleId>.series`);
- die tatsächliche Batteriekapazität in kWh sowie, falls bekannt, ob es sich um nutzbar/netto oder brutto/nominal handelt;
- das Fahrzeugmodell und das Modelljahr, falls verfügbar.

Bitte fügen Sie keine Fahrgestellnummer (VIN), Kontodaten oder Zugangsdaten bei. Der genaue Wert von `series` und die verifizierte Kapazität helfen uns, das passende Fahrzeugprofil zu korrigieren oder hinzuzufügen.

Referenzen zu Profilen und Korrekturen: [SAIC-iSmart-API/saic-python-mqtt-gateway](https://github.com/SAIC-iSmart-API/saic-python-mqtt-gateway/blob/444b370a6b0eba4ed578535ac789d1d06a6b0c88/src/vehicle_info.py), die [Fahrzeugprofile von mg-saic-ha](https://github.com/townsmcp/mg-saic-ha/blob/ac4ac56c25a45cfb106f9df2d9d306f225a4cbbf/custom_components/mg_saic/const.py), deren [modellspezifische Logik](https://github.com/townsmcp/mg-saic-ha/blob/ac4ac56c25a45cfb106f9df2d9d306f225a4cbbf/custom_components/mg_saic/logic.py) sowie der [EP21-EU-Besitzerbericht](https://github.com/townsmcp/mg-saic-ha/issues/374).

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

## Installation

Der Adapter ist auf npm veröffentlicht und über das Stable-Adapter-Repository von ioBroker verfügbar.

## Unterstützung

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog
### 0.5.0 (2026-12-01)

- (Voodoo2man) Added per-vehicle battery-capacity resolution and overrides, logged API/profile capacity differences as informational messages, and corrected model-specific voltage and range values.

### 0.4.0 (2026-12-01)

- (Voodoo2man) Added five fixed power-saving profiles and a runtime selector that applies them, clarified polling timestamp displays, and documented polling behavior and diagnostics.

### 0.3.0 (2026-11-28)

- (Voodoo2man) Reported SAIC API acceptance and success results for commands through text and boolean feedback states.

### 0.2.0 (2026-11-28)

- (Voodoo2man) Moved iSmart credentials to ioBroker's credential store; existing users must create a new Login/Password credential and re-enter their login details.

### 0.1.4 (2026-11-11)

- (Voodoo2man) Corrected command-response validation, status values, charging-field handling, vehicle ID reuse, and cloud polling intervals; removed the non-informative vehicle name state.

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
---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md
title: Philips DA IoT Cloud-Verbindungen
hash: FOcetGctrbJWtwGdBg71HJ9pU0tYe/1vRiA4wZ5v5xY=
---
# Philips DA IoT-Cloud-Verbindungen

Statische Verbindungsreferenz für die APK, die im [Verbindungsinventar](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence) identifiziert wurde. Analysedatum: 2026-10-26. Klassen- und Methodennamen beziehen sich auf dieses Artefakt. Diese statische Referenz ist getrennt von späteren autorisierten Konto- und schreibgeschützten MQTT-Tests an einem AC0651; siehe [Cloud-Einrichtung und Grenzen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Hardware-Befehle bleiben ungetestet.

## Anwendungsrouting und Konfiguration

`classes2.dex`, `mj1.p` leitet CTN `AC0651` an `uj1` weiter, dessen Basiskette `ri1 -> qi1 -> aj1` `IoTConnect.getRemoteClient()` bezieht. Die konkrete Implementierung ist `DaIotConnect`, die `DaRemoteControlClient` mit sowohl MQTT- als auch HTTP-Clients erzeugt. AC0650 wählt stattdessen `tj1`. Dies belegt einen Fernsteuerungsweg der App, nicht das Fehlen einer separaten LAN-Schnittstelle der Firmware.

`dm1.h` wählt `pj1` für `Testing`, `rj1` für `Staging` und andernfalls `qj1`. Die folgenden Werte sind Konfigurationseingaben, keine verifizierten Live-Dienste oder universellen Adressen für jedes Konto:

| Konfiguration    | Mandant | REST-Host                                                            | MQTT-Host-Eingabe                      |
| ---------------- | ------- | -------------------------------------------------------------------- | -------------------------------------- |
| Produktion `qj1` | `da`    | `prod.eu-da.iot.versuni.com`                                         | `ats.prod.eu-da.iot.versuni.com`       |
| Staging `rj1`    | `da`    | `acc.eu-da.iot.versuni.com`                                          | `ats.acc.eu-da.iot.versuni.com`        |
| Testing `pj1`    | `ref`   | Bedingt `acc.eu-da.iot.versuni.com` oder `dev.eu-da.iot.versuni.com` | Passend `ats.acc...` oder `ats.dev...` |

Produktion liefert zusätzlich:

```text
https://prod.global-da.iot.versuni.com/configuration
https://air.prod.eu-da.iot.versuni.com/api
```

Staging liefert `https://acc.global-da.iot.versuni.com/configuration` und `https://air.acc.eu-da.iot.versuni.com/api`. Testing liefert `https://dev.global-da.iot.versuni.com/configuration` und dieselbe Air-API wie Staging. Die bedingte Host-Auswahl des Testing-Konstruktors darf nicht auf eine einzige Produktionsadresse reduziert werden.

`FusionConfiguration.getArchPlatformBaseUrl...` erzeugt `https://<platformRestApiBaseUrl>/api/<tenant>`. Der Mapper für die dynamische Konfiguration `com.philips.cl.daconnect.l.apply` übernimmt die Antwortfelder `api` und `iot` in die REST- und MQTT-Konfiguration. `DaIotConnect.configure` akzeptiert außerdem einen expliziten `IoTConfiguration`. Die dynamische Antwort enthält die Felder `version`, `region`, `iot`, `api`. Der untersuchte Mapper verarbeitet `api` und `iot`, verwendet jedoch die Standardregion `eu-west-1` des Konstruktors statt der Region `region` aus der Antwort. Dies ist beobachtetes Verhalten der App, kein Beleg für die tatsächliche Region jedes Kontos. `DaIotConnect.c` erstellt eine GET-URL, indem `countryCode=<country>` an die globale Discovery-URL angehängt wird. `mj1.<init>` liefert das aktuelle Locale-Land; hat es nicht die Länge von zwei Zeichen, ersetzt es dieses durch `GB`. Worker `DaIotConnect$b.a(HttpUrl)` verwendet einen separaten HTTP-Client, parst `DynamicConfigurationResponse`, mappt `api`/`iot` und aktualisiert anschließend die Konfiguration. Bei der Überladung mit Fallback-Konfiguration installiert `$c.a` den statischen Fallback **bei der Subscription**, bevor dynamische Werte abgerufen werden; `$d.a` gibt `Configuration.STATIC` zurück, falls die Discovery endgültig fehlschlägt. Der Wiederholungsaufruf übergibt die Anzahl 2 und `IoTConnect.DYNAMIC_CONFIG_RETRY_DELAY`. Dies ist keine universelle Regionsgarantie und kein Nachweis dafür, dass sich die Endpunktkonfiguration nie ändert.

## OneID- / Home.ID-Kontoverbindung

Belege: `classes2.dex`, `uz0`; `classes.dex`, `com.airmatters.oneid.OneIdAuth` und `cn`.

`uz0` wählt diese Endpunkte, wenn die Kontoumgebung `Production` entspricht; andere Werte wählen Acceptance:

| Zweck         | Produktion                                                           | Acceptance                                                           |
| ------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Auth-UI-Basis | `https://www.accounts.home.id/authui`                                | `https://acc.accounts.home.id/authui`                                |
| OIDC-Basis    | `https://cdc.accounts.home.id/oidc/op/v1.0/4_JGZWlP8eQHpEqkvQElolbA` | `https://cdc.accounts.home.id/oidc/op/v1.0/4_iX8FG_ECkagDbamClfS7Fg` |

| Basis   | Suffix                           | Zweck in der untersuchten Konfiguration     |
| ------- | -------------------------------- | ------------------------------------------- |
| OIDC    | `/authorize`                     | Interaktive Anfrage nach Autorisierungscode |
| OIDC    | `/oauth/token`                   | Endpunkt für Code-Austausch und Refresh     |
| OIDC    | `/userinfo`                      | Benutzerinformationen                       |
| Auth UI | `/client/account`                | Konto-UI                                    |
| Auth UI | `/api/autologin`                 | Autologin-Endpunkt                          |
| Auth UI | `/api/Account/self`              | Kontoprofil                                 |
| Auth UI | `/api/Account/self/ConsentGrant` | Einwilligungserteilung                      |
| Auth UI | `/api/Consent`                   | Einwilligungsinformationen                  |

Die App-Konfiguration liefert `com.philips.air://loginredirect` als Redirect-URI. `OneIdAuth.a` erkennt außerdem den Host `accounteditredirect` unter demselben Schema. Diese Android-Callbacks sind keine ioBroker-Callback-Implementierung. `uz0.getClientId` dekodiert ein umgebungsspezifisches Literal mithilfe von `tj0.d`; die genauen dekodierten Bezeichner, das Parsen der Token, die Persistenz und das Refresh-Verhalten sind in [Kontoauthentifizierung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md) beschrieben.

Der untersuchte Ablauf ist der Autorisierungscode-Flow mit PKCE:

1. `OneIdAuth.u` erstellt `/authorize` mit `client_id`, `code_challenge`, `code_challenge_method`, `response_type=code`, Redirect-URI, Locale und Scopes. Zu den Scopes gehören `openid`, `email`, `profile`, `address`, `offline_access` sowie Berechtigungen für Konto/Profil/Einwilligung/Subscription.
2. `cn.d/e` erzeugt aus 64 `SecureRandom` Bytes einen Verifier, kodiert als URL-sichere Base64-Kodierung ohne Padding oder Zeilenumbrüche. `cn.c` hasht dessen ISO-8859-1-Bytes mit SHA-256 und wendet dieselbe Base64-Kodierung an. `cn.f` gibt `S256` zurück, wenn SHA-256 verfügbar ist; die Hilfsfunktion enthält einen `plain`-Fallback für den Fall, dass SHA-256 nicht verfügbar ist. Dieser Fallback ist beobachtetes Verhalten der App und keine Empfehlung für einen neuen Client.
3. Der Callback-Handler `OneIdAuth.b` liest die Autorisierung `code`. `OneIdAuth.z` erstellt die Formularfelder `client_id`, `code`, `grant_type=authorization_code`, Redirect-URI und `code_verifier`. `OneIdAuth.Q` führt die Formular-POSTs aus.
4. `OneIdAuth.y` erstellt ein Refresh-Formular mit `client_id`, `grant_type=refresh_token`, URL-kodiertem Refresh-Token und Access-Token. `OneIdAuth.G` fügt für eine Profilanfrage eine Bearer-Autorisierung hinzu. Die Persistenz der Kontodaten, die Planung des Ablaufs und alle Fehlerpfade müssen noch auf Implementierungsebene nachverfolgt und durch autorisierte Laufzeitnachweise belegt werden.

Autorisierungscodes, Verifier, Refresh-, Access- und ID-Tokens sowie Profildaten sind private Laufzeitdaten. Die Protokollierung von Authentifizierungs-URLs oder Token-Werten in der App darf nicht in Adapter-Diagnosen übernommen werden.

## Plattformidentität, REST-Autorisierung und MQTT-Signatur

Alle nachstehenden Pfade sind relativ zur oben konfigurierten Plattform-Basis. Die Nachweise befinden sich in `classes2.dex` unter `com.philips.cl.daconnect`.

| Quelle                                              | Anfrage oder Verhalten                                                                                                                                                                                                                                       |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `UserIdProvider$Companion.a`                        | `POST user/self/get-id`, JSON `{"idToken":"<ID token>"}`                                                                                                                                                                                                     |
| `MqttConnectionInfoProvider$fetch$2`                | `GET user/self/signature`; zwischengespeicherte Signatur wird nur für das jeweils passende Access-Token wiederverwendet                                                                                                                                      |
| `ClientAuthenticationInterceptor.signRequest`       | Ruft ein Access-Token ab und fügt die Autorisierung über `RequestKt.addAuthorization...` hinzu                                                                                                                                                               |
| Gleicher Interceptor, HTTP 401 mit Fehlerbehandlung | Serialisiert die Wiederherstellung mit einem Mutex, liest das aktuelle Token erneut, löscht den MQTT-Signatur-Speicher und ruft `refreshAccessToken` auf, wenn das fehlgeschlagene Token noch aktuell ist; wiederholt die Anfrage mit dem ausgewählten Token |
| `DaAuthenticationService`                           | Stellt Benutzer-ID, MQTT-Verbindungsinformationen, Invalidierung, Abmeldung und das Löschen der Benutzerdaten bereit                                                                                                                                         |

Für das Konto-Token wird eine Signatur angefordert. Sie ist nicht das feste Legacy-CoAP-Geheimnis und darf nicht fest codiert werden. Der untersuchte 401-Wiederherstellungszweig begründet keine identische Behandlung für HTTP 403 oder unbegrenzte, sichere Wiederholungsversuche.

## MQTT über WebSocket

Nachweise: `DaMqttClientImpl.createMqttConnectOptions`, dessen Publish-Worker `d`, `TopicPublish`, `TopicSubscribe`, `TopicSubscribe$Companion.a` und `RemotePortCommand`, alle in `classes2.dex`.

`FusionConfiguration.getAwsIotDeviceControlUrl...` liefert den Broker-Host. `MqttConnectionInfoProvider$fetch$2` umschließt ihn in `core.models.WebSocketUrl`, dessen `getUrl...` genau `wss://<host>:443/mqtt` konstruiert. Für die Eingabe des Produktions-Fallbacks ist dies `wss://ats.prod.eu-da.iot.versuni.com:443/mqtt`. Die dynamische Erkennung kann einen anderen Host liefern. Die Konstruktorzeichenkette `wss://localhost.com` wird unter Verwendung von `setServerURIs` überschrieben; sie ist ein Platzhalter und keine Broker-Adresse, mit der eine Verbindung hergestellt werden soll.

Benutzerdefinierte WebSocket-Header:

```text
x-amz-customauthorizer-name: CustomAuthorizer
x-amz-customauthorizer-signature: <account MQTT signature>
token-header: Bearer <access token>
tenant: <configured tenant>
content-type: application/json
```

Verbindungsoptionen: Timeout 10 Sekunden, Keepalive 30 Sekunden, Clean Session true, automatische Wiederverbindung von Paho false. Die höheren SDK-Schichten übernehmen den Lebenszyklus: `pauseInternal` / `doResumeInternal` und der Event-Worker `l` können bei Lebenszyklus-, Benutzer- oder Geräteänderungen die Verbindung trennen und wieder aufnehmen bzw. neu verbinden. Ein deaktiviertes Paho-Flag bedeutet nicht, dass das vollständige SDK niemals neu verbindet; die rekonstruierten Wiederholungs- und Lebenszyklusregeln erscheinen unten.

Hier ist `<thing>` die Thing-Kennung des SDK, nicht eine Marketing-Modellnummer und nicht unbedingt die Plattform-Geräte-ID:

| Betrieb                                       | Thema                                                        |
| --------------------------------------------- | ------------------------------------------------------------ |
| Shadow-Lesevorgang veröffentlichen            | `$aws/things/<thing>/shadow/get`                             |
| Shadow-Änderung veröffentlichen               | `$aws/things/<thing>/shadow/update`                          |
| Ergebnis des Lesevorgangs abonnieren          | `$aws/things/<thing>/shadow/get/accepted` Und `/rejected`    |
| Ergebnis der Shadow-Aktualisierung abonnieren | `$aws/things/<thing>/shadow/update/accepted` Und `/rejected` |
| Port-Befehl veröffentlichen                   | `<tenant>_ctrl/<thing>/to_ncp`                               |
| Port-Antwort abonnieren                       | `<tenant>_ctrl/<thing>/from_ncp`                             |

Die abgelehnten Suffixe ersetzen `accepted`; sie werden nicht angehängt. `TopicSubscribe` setzt die fünf Abonnements standardmäßig auf `AT_MOST_ONCE` (QoS 0). `RemotePortCommand` erstellt `_ctrl/<thing>/to_ncp`; der MQTT-Publisher stellt den konfigurierten Mandanten voran. Halten Sie dies getrennt von Gaodas `Philips/.../ai-notice` und dessen Abonnementfiltern, beschrieben in [Gaoda-Verbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md).

## Port-Befehle und REST-Shadow-Lesevorgänge

`RemotePortCommand.toJson` erstellt:

```json
{"cid":"<correlation ID>","time":"<request time>","type":"command","cn":"getPort","ct":"mobile","data":{"portName":"<port>"}}
```

Befehlsnamen umfassen `getPort`, `setPort`, `updatePort` und `getAllPorts`. Die Serialisierung erfordert eine nicht leere Korrelations-ID und einen Befehlsnamen; `data` ist optional. `DaRemoteControlClient.G` erstellt eine Get-Port-Nutzlast mit `portName`; `m` fügt die Eigenschaften für eine Set-Port-Anfrage hinzu. Port-Operationen haben Timeout-Meldungen nach 30 Sekunden und unterscheiden `SUCCESS`, `ERROR`, `BUSY`. Die Serialisierung von Zeitstempeln und die Korrelation sind unten beschrieben; das Port-/Eigenschafts-Mapping des AC0651 ist in [AC0651-Befehle](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md) dokumentiert. Eine Veröffentlichung auf Transportebene oder ein akzeptierter Sollzustand ist kein physischer Nachweis.

Daneben gibt es noch einen HTTP-Lesevorgang zusätzlich zu MQTT:
`device_control.remote.DaRemoteControlClient$t.a` baut
`GET <platformBase>/device/<deviceId>/shadow` auf. Dieser verwendet die Geräte-ID der Plattform aus
`RemoteControlInfo` und nicht die Annahme, dass sie dem MQTT-Thing-Namen entspricht.
Der zugehörige Fehler-Mapper wandelt HTTP 404 in `DeviceUnavailableException`, 408 in
`ResponseTimeoutException` und andere HTTP-Fehler der Plattform in
`ServiceUnavailableException` um. Diese Methode allein belegt nicht, dass jeder MQTT-Fehler einen REST-Fallback auslöst.

Steuerwerte des AC0651 müssen modellspezifisch bleiben. Insbesondere darf `D0310D` nicht blind in eine boolesche Leistungsangabe umgewandelt werden; die vorhandenen Modellnachweise verwenden ihn für die Lüfterstufe. Filterrücksetzungen, die Semantik der Berichte und alle Steuerungen benötigen weiterhin bereinigte Geräteantworten und Abnahmetests am realen Gerät.

## Genaue Befehls-Payloads und Antwortzuordnung

Belege: `RemotePortCommand.toJson`, `NcpRequestTime`, `UIntKt.generateId`,
`DaMqttClientImpl$d.a`, `DaRemoteControlClient.G/m/o`, `$l`, `$n`,
`NcpHeaderResponse` Feldannotationen und `PortResponse`.

Die UTF-8-JSON-Port-Payload wird direkt als MQTT-Nachrichtenkörper gesendet, ohne CoAP-Zähler, Base64 oder anwendungsseitiges AES. Die standardmäßige QoS für das Veröffentlichen am Port ist `AT_LEAST_ONCE` (1); der Publisher verwendet den nicht-retained Standardwert von `MqttMessage`. `NcpRequestTime` nimmt die aktuelle UTC-Zeit und formatiert sie als `yyyy-MM-dd'T'HH:mm:ss'Z'` ohne Sekundenbruchteile, zum Beispiel `2026-01-01T12:00:00Z`.

Jeder Veröffentlichungsversuch weist vor der Serialisierung eine neue `cid` und einen neuen Zeitstempel zu. `UIntKt.generateId` erhält eine zufällige vorzeichenlose 32-Bit-Ganzzahl, kehrt ihre vier Bytes um und gibt sie dann als Kleinbuchstaben-Hexadezimalzahl zur Basis 16 **ohne Auffüllung** aus. Zum Beispiel ergibt die Eingabe `0x12345678` die Ausgabe `78563412`; die Eingabe `0x01000000` ergibt `1`. Dies ist ein Zeichenketten-Identifikator und nicht die MQTT-Nachrichten-ID.

Die folgenden synthetischen Beispiele zeigen die genaue Hülle und Datenstruktur; Zeitstempel, IDs und Eigenschaften sind Platzhalter und keine erfassten Gerätewerte.

```json
{"cid":"1234abcd","time":"2026-01-01T12:00:00Z","type":"command","cn":"getPort","ct":"mobile","data":{"portName":"Status"}}
```

```json
{"cid":"1234abcd","time":"2026-01-01T12:00:00Z","type":"command","cn":"setPort","ct":"mobile","data":{"portName":"Control","properties":{"D0310D":1}}}
```

Für `getAllPorts` liefert `DaRemoteControlClient.o` kein Datenobjekt:

```json
{"cid":"1234abcd","time":"2026-01-01T12:00:00Z","type":"command","cn":"getAllPorts","ct":"mobile"}
```

`ControlCommand$GetCurrentState` veröffentlicht den zweibyteigen JSON-Body `{}` an
`$aws/things/<thing>/shadow/get`. Dies unterscheidet sich vom leeren Nachrichtenkörper von Gaoda.
`ControlCommand$UpdateTimeZone` veröffentlicht
`{"state":{"desired":{"timezones":{"posix":"<POSIX>","iana":"<IANA>"}}}}`
an shadow/update. Dabei handelt es sich um zusätzliche Shadow-Operationen, nicht um NCP-Port-Befehle.
Der separate Power-Shadow-Befehl verwendet diese Hülle auf
`$aws/things/<thing>/shadow/update`:

```json
{"state":{"desired":{"powerOn":true}}}
```

`NcpHeaderResponse` parst die Felder `cid` (Zeichenkette), `time` (Zeichenkette), `ct`
(Zeichenkette), `type` (Nachrichten-Enum), `status` (Ganzzahl), `cn` (Befehls-Enum)
und `data`. Die genauen Literale für den Nachrichtentyp sind `command`, `error`, `event`,
`response` (DEX-Enum-Annotationen). Der Mapper `device_control.mappers.c.a` parst die Zeit mit demselben, nur Sekunden enthaltenden Zeitstempelmuster, bildet Status 0 auf SUCCESS, 1 auf BUSY, andere Status auf ERROR und unbekannte Codes auf CLIENT\_API\_UNDEFINED ab. Ein Port-Ergebnis verwendet `data.portName` und `data.properties`, nicht Eigenschaften direkt auf der äußeren Ebene. `PortResponse.getProperties` gibt eine leere Map zurück, wenn Eigenschaften fehlen. Unbekannte fehlerhafte Antworten dürfen nicht als erfolgreicher physischer Befehl gemeldet werden.

Das beobachtbare Objekt für Befehle wartet auf MQTT-Konnektivität. Es lauscht auf NCP-Header und kombiniert sie mit der ID, die vom Publisher zurückgegeben wurde; `$l.test` akzeptiert eine übereinstimmende `cid` per Vergleich von Zeichenketten ohne Berücksichtigung der Groß-/Kleinschreibung. `$n.a` gibt SUCCESS unverändert weiter und wandelt ERROR oder BUSY in `NcpException` um. `createRetryingNcpCommandObservable` wiederholt nur `CLIENT_API_BUSY` (`DaRemoteControlClient.E`), höchstens dreimal, mit einer zufälligen Verzögerung aus einem konfigurierten Bereich von 300-1000 ms. Jede erneute Veröffentlichung erhält eine eigene neue Korrelations-ID. Die umschließenden Operationen setzen das dokumentierte Antwort-Timeout von 30 Sekunden; das Veröffentlichen über MQTT hat ein eigenes Timeout von 10 Sekunden. Zeitüberschrittene Schreibvorgänge dürfen nicht automatisch erneut ausgeführt werden, als wäre bekannt, dass sie nicht ausgeführt wurden.

Die numerischen Werte von `NcpStatusCode` stammen aus dem Argument responseCode seines Konstruktors, nicht aus seiner Enum-Ordinalzahl:

| Code | Bedeutung                                           |
| ---- | --------------------------------------------------- |
| -3   | Falsche Port-Richtung für diesen Vorgang            |
| -2   | Geräte-Subscription gestoppt                        |
| -1   | Undefinierte/nicht parsbare Antwort                 |
| 0    | OK                                                  |
| 1    | Gerät ist beschäftigt                               |
| 2    | JSON-Struktur-/Parsing-Fehler                       |
| 3    | Fehlende/ungültige Korrelations-ID                  |
| 4    | Fehlender/ungültiger Client-Typ                     |
| 5    | Fehlende/ungültige Zeit                             |
| 6    | Fehlender/ungültiger Nachrichtentyp                 |
| 7    | Fehlender/ungültiger Befehlsname                    |
| 8    | Fehlender/ungültiger Port oder fehlende Eigenschaft |
| 9    | Schreibzugriff auf schreibgeschützten Port          |
| 10   | Lesezugriff auf nur-schreibbaren Port               |
| 11   | MQTT-Serialisierungsfehler                          |
| 12   | MQTT-Sendefehler                                    |

Die Port-Beobachtung hat zwei Pfade. `observeNcpPortProperties` filtert eingehende NCP-Nachrichten nach `type=event`, Befehl `updatePort` und anschließend dem angeforderten Portnamen. `observePort(PortInfo)` validiert zunächst die Leserichtung und ermittelt den initialen Port. Die Überladung `observePort(Port)` initialisiert den Property-Stream mit diesem Anfangszustand und führt nachfolgende Aktualisierungen mithilfe von scan zusammen. Vorherige Properties müssen beim Empfang einer partiellen Aktualisierung erhalten bleiben.

`doVirtualSubscription` führt außerdem einen `getPort`-Refresh-Pfad zusammen: Er kombiniert einen initialen Timer-Wert `-1`, gefolgt von einem **einzelnen** 14-Minuten-Timer, mit lokalen Ereignissen. Sein Prädikat akzeptiert den Timer nach Ablauf oder `MQTTReconnected`. `$q.apply` führt `getPort` aus und unterdrückt diesen Refresh-Fehler. Der geprüfte Code verwendet `timer`, nicht `interval`; er darf nicht als garantierte periodische 14-Minuten-Polling-Schleife beschrieben werden. Abschließende Geräte- oder Benutzerereignisse beenden den Stream.

## Lebenszyklus- und Wiederholungsvertrag für MQTT

Nachweise: `DaMqttClientImpl.<init>`, `h`, `handleReconnect`, `pauseInternal`, `resumeInternal`, `logout`, Worker `$e/$f/$g`, `MQTTConnectionConfiguration$RetryConfiguration`, `ExponentialDelay` und `ObservableKt$retry$2` mit ihren verschachtelten Funktionen.

- Die Client-ID lautet `<platform user ID>_<random UUID>` und verwendet eine In-Memory-Persistenz. Paho `setTimeToWait` beträgt 10.000 ms.
- Die Verbindung veröffentlicht die Zustände DISCONNECTED, CONNECTING oder CONNECTED. Der Verbindungs-Worker vermeidet einen zweiten Verbindungsaufbau, während CONNECTING aktiv ist, und verwendet einen bereits verbundenen Client wieder.
- Die Standardanzahl der Wiederholungen im SDK beträgt fünf, mit der Verzögerungsfunktion `1000 ms * 1.5^n`, wobei die Zählung der Wiederholungen bei `n=1` beginnt (die Umrechnung in Millisekunden kürzt Bruchteile von Millisekunden ab). Dies unterscheidet sich von der Aktivierung des automatischen Wiederverbindens von Paho. Das äußere Zeitlimit für den Verbindungsaufbau entspricht der konfigurierten Summe der Verzögerungen plus einer Sekunde; langsame Verbindungsversuche können daher dieses äußere Zeitlimit ausschöpfen, bevor alle Wiederholungen abgeschlossen sind.
- Das Wiederholungsprädikat prüft `hasConnectivity`; `handleReconnect` gibt zurück, wenn dieses Flag false ist. `shouldReconnectOnInternetReachability` ist standardmäßig false. Wenn explizit aktiviert, beobachtet es den Konnektivitätsprüfer des SDK; `mj1.<init>` verwendet in diesem App-Pfad die Standard-MQTT-Konfiguration.
- Bei der Wiederherstellung bindet `$e.a` jedes nicht-leere Geräte-Subject erneut an alle fünf Topics. Wenn die Wiederherstellung erschöpft ist, versieht `$f.a` die Geräte-Subjects mit einer Service-Exception, leert beide Subject- und Observable-Maps und setzt DISCONNECTED.
- Eine Pause im Hintergrund hebt die Subscription der Geräte-Topics auf. Fortsetzen bricht einen eventuell vorherigen Resume-Job ab und plant einen neuen; die Behandlung im Vordergrund kann sie wieder binden. `$o.connectionLost` plant das Fortsetzen, sofern nicht pausiert; `$o.a` fordert eine Verzögerung von 800 ms an, wenn die Konnektivitätsüberwachung aktiviert ist, andernfalls keine Verzögerung. Dieser Android-Lebenszyklus ist keine Anforderung, einen ioBroker-Daemon zu pausieren.
- Die Freigabe (Dispose) entfernt das Geräte-Subject und hebt die Subscription seiner Topics auf. Logout trennt die Verbindung bzw. schließt sie und setzt den verzögert erstellten MQTT-Client zurück. Das Herunterfahren muss außerdem ausstehende Jobs, Wiederholungs-Timer und Observer abbrechen.

Dies sind statische SDK-Regeln. Ablauf von Serversitzungen, Drosselung, Berechtigungsfehler und das langfristige Wiederverbindungsverhalten erfordern weiterhin Beobachtungen mit autorisiertem Konto und Hardware.

## Ergänzende Kontoverknüpfung und Freigabe

Dies sind App- bzw. Kontoverbindungen, getrennt von den Gerätetransporten. Nachweise: `classes2.dex`, `AirSettingsActivity$b.b`, `AlexaActivity.onCreate` und `ProfileFragment.Y`.

- Die Freigabe erstellt `https://www.api.air.philips.com/airplus/share/<runtime code>`.
- Die Verarbeitung des Alexa-App-Links erstellt `https://www.api.air.philips.com/accountlink/alexa/authorize?code=<runtime code>&type=applinking` und prüft einen Zeitstempel des Zustands gegen den Anwendungszustand.
- Die Einwilligung zur Kontoverknüpfung startet `https://alexa.amazon.com/spa/skill-account-linking-consent` oder den Fallback `https://www.amazon.com/ap/oa`, mit Scope `alexa::skills:account_linking`, Stage `live` und Redirect `https://www.api.air.philips.com/applink/alexa`.

Laufzeit-Freigabecodes, Codes zur Kontoverknüpfung und signierte URLs sind keine gemeinsamen Protokoll-Geheimnisse. Diese Einstiegspunkte dokumentieren die vollständige serverseitige Implementierung der Kontoverknüpfung bei Amazon oder Philips nicht.

## Erneuerung der Adaptersitzung

Der Adapter plant die Erneuerung 60 Sekunden, bevor das Zugriffstoken abläuft, das von jeder MQTT-Sitzung verwendet wird. Er bezieht aktuelle Kontodaten und eine passende Signatur, bevor er den alten Client schließt, und erstellt dann einen neuen Client und abonniert erneut. Aktualisierungen der Konto-Token nutzen gemeinsam die bereits laufende Anfrage und den verschlüsselten Persistenzpfad; ein neueres Token von einem anderen Gerät kann wiederverwendet werden.

Ein geplanter Wechsel wird auf der Debug-Ebene protokolliert. Ein unerwarteter Ausfall von 60 Sekunden erzeugt eine einzige Warnung mit der verbleibenden Lebensdauer des Session-Tokens. Kürzere Ausfälle und deren Wiederherstellung werden auf der Debug-Ebene protokolliert. Schlägt die Erneuerung fehl, wird der bestehende, begrenzte Reconnect-Pfad verwendet. Ausstehende Befehle werden mit unbekanntem Ergebnis abgelehnt und nicht erneut gesendet. Beim Trennen der Verbindung und beim Herunterfahren wird der Erneuerungs-Timer abgebrochen, und späte Antworten zu den Zugangsdaten werden ignoriert.

Dies ist das Verhalten des Adapters, getrennt vom oben geprüften App-Lebenszyklus.

## Verbleibender Nachweis

Diese Referenz behandelt erkannte Verbindungsfamilien und untersuchte Operationen, nicht einen fertigen Cloud-Adapter. Die detaillierte [Authentifizierung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md), die [REST-/Geräte- und Kopplungs-APIs](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md) sowie die [Eigenschaften und Befehle des AC0651](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md) ergänzen die oben genannten Regeln. Die Überprüfung von Konto und Gerät im Live-Betrieb sowie das nicht dokumentierte Verhalten von Firmware und Server bleiben erforderlich; eine Rekonstruktion aus dem Quellcode kann sie nicht belegen. Die Provisionierung und die Bereitstellung von Zertifikaten sind unter [Onboarding](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md) dokumentiert.
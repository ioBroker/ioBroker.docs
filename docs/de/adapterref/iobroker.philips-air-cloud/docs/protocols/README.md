---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md
title: Verbindungen zu Philips-Geräten
hash: PzKdmR5Gq/xI/MraT75MX3ldTTQbl3TB2qCyscIQVWQ=
---
# Philips-Geräteverbindungen

Reverse-Engineering-Notizen zur Identifizierung von Verbindungsfamilien, bevor Geräte an diesen Adapter angebunden werden. Dies sind Beobachtungen aus der Implementierung, keine offizielle Philips-Protokollspezifikation.

Analysedatum: 2026-10-26. Das folgende Inventar beschreibt die statische App-Analyse. Anschließende autorisierte Tests haben die Konto-Anmeldung, die Erkennung und den nur lesenden MQTT-Status für einen AC0651 bestätigt; siehe [Cloud-Einrichtung und Grenzen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Physische Befehle bleiben ungetestet. Ein Codepfad in der App belegt keine Firmware-Kompatibilität.

## Quellen und Belege

Die bereitgestellte Android-APK wurde statisch mit Androguard 4.1.4 untersucht. Klassen- und Methodennamen unten beziehen sich auf genau dieses Artefakt; verschleierte Namen können sich zwischen Releases ändern.

| Eigentum                   | Wert                                                               |
| -------------------------- | ------------------------------------------------------------------ |
| Bereitgestellter Dateiname | `com.philips.ph.homecare_3.19.0-112_minAPI29(nodpi).apk`           |
| Größe                      | 86.545.939 Byte                                                    |
| SHA-256                    | `1c79f75b7562eaa122abfadc44c41cad1462015ca21c3ec4f817e28e9105278c` |
| Bytecode                   | `classes.dex`, `classes2.dex`, `classes3.dex`                      |
| Verfahren                  | DEX-String-Inspektion, gefolgt von Methoden-Disassemblierung       |

Die Version im Dateinamen ist nur die bereitgestellte Bezeichnung. Herausgeber-Identität und Signaturechtheit der APK wurden nicht überprüft. Es wurde kein APK-Code ausgeführt.

Weitere Quellen:

- Aktueller Adapter [CoAP transport][], [HTTP transport][] und [HTTP client][].
- Aktuelle [model mapping][] und [protocol selection][].
- [AC0651 issue #237][] und dessen Kommentare des Maintainers aus Juni 2026.

## Detaillierte Referenzen und Abdeckung

- [Legacy CDP/CDP2](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md): SSDP/mDNS-Erkennung, HTTP/DH, UDP-Benachrichtigungen, WLAN-Einrichtung und der separate SDK-HTTPS/PIN-Zweig.
- [Gaoda / MXCHIP](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md): MQTT, Broker-Informationen, gleichzeitige LAN-/Cloud-Verbindung und Transportpräferenz.
- [DA IoT-Cloud](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md): Modell-Routing, Umgebungseingaben, Home.ID/PKCE, Beschaffung von Token und Signatur, MQTT-Topics und REST-Shadow-Lesezugriffe.
- [Kontoauthentifizierung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md): dekodierte Client-IDs, PKCE, Parsing der Token-Antwort, verschlüsselter App-Speicher und Refresh-/Provider-Verdrahtung.
- [DA REST-APIs](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md): Geräteauflistung und Geräteidentität, Homes, Kopplung, Freigabe, Zeitpläne und Migrationsvorgänge.
- [AC0651-Schema](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md): genaue Ports, Befehle, Sensorschlüssel, Schreibvorgänge für Filtersummen und Zurücksetzen sowie Grenzen geerbter Felder.
- [Gemeinsame Cloud-Profile](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md): aus der App abgeleitete Luftreinigerfamilien, Modus-Überschreibungen und Grenzen der Fähigkeitserkennung.
- [Provisionierungs-Drahtformate](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md): Espressif-Sitzungs-, Konfigurations- und Scan-Protobuf-Schemata sowie Sicherheits-Handshakes.
- [Lokales Onboarding](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md): DA Espressif BLE/SoftAP, durch Fähigkeiten gewählte Sitzungssicherheit, Zertifikatsbereitstellung, Gaoda TCP/SoftAP, BLE-Schlüssel und der separate Diagnoseschlüssel.

Die Klasseninventur umfasste alle drei DEX-Dateien. Relevante Einstiegspunkte für Erkennung, Steuerung, Provisionierung und Konto wurden bis zu ihren Aufrufern verfolgt; die detaillierten Referenzen unterscheiden die tatsächliche Anwendungsverdrahtung von reinen Bibliothekszweigen. Dies ist ein Inventar der ermittelten Verbindungsfamilien, kein Nachweis, dass jeder Netzwerkaufruf, jede Firmware-Variante oder das vollständige Drahtschema rekonstruiert wurde. Wetter, Analytics, Werbung, Inhaltsdownloads und allgemeine Android- oder Bibliotheks-Netzwerkfunktionen liegen außerhalb des Geltungsbereichs der Geräteverbindungen.

## Verbindungsfamilien

| Familie                                        | Verbindungsaufbau                                              | Status/Steuerung                                                                     | Adapter-Unterstützung                                                     |
| ---------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Legacy CDP/CDP2 HTTP                           | SSDP/mDNS, Diffie-Hellman-Austausch                            | AES-CBC HTTP; die App unterstützt außerdem UDP-Status-Abonnements                    | HTTP implementiert; UDP-Abonnementpfad fehlt                              |
| Einfacher CoAP-App-Zweig                       | Keine Synchronisierung im untersuchten Zweig                   | CoAP observe und POST                                                                | Vom aktuellen Adapter nicht ausgewählt                                    |
| Verschlüsseltes CoAP, Legacy-Geheimnis         | `/sys/dev/sync`                                                | CoAP, AES-CBC und SHA-256-Frame-Digest                                               | Implementiert                                                             |
| Verschlüsseltes CoAP, ausgehandeltes Geheimnis | RSA-Austausch bei `/sys/dev/info/tls`, danach Synchronisierung | CoAP, AES-GCM und SHA-256-Frame-Digest                                               | Nicht implementiert                                                       |
| Gaoda-Cloud-Pfad                               | Vom Server bereitgestellte Broker-Informationen                | MQTT-Shadow und KI-Hinweise, kombinierte LAN-/Cloud-Auswahl                          | Nicht implementiert                                                       |
| Philips-DA-IoT-Remote-Pfad                     | Token, Signatur, konfigurierte WebSocket-URL                   | MQTT-Shadow-/Port-Operationen und REST-Shadow-Lesezugriff                            | Cloud-Transport implementiert; Abnahmetest im Live-Betrieb steht noch aus |
| DA-IoT-Onboarding                              | BLE oder SoftAP, Espressif-Sitzungsaushandlung                 | WLAN-Einrichtung und Protobuf-Zertifikatsbereitstellung                              | Nicht implementiert                                                       |
| Gaoda-Onboarding                               | TCP SoftAP oder BLE mit Backend-Schlüssel                      | WLAN-Einrichtung, separate verschlüsselte Konfiguration                              | Nicht implementiert                                                       |
| Legacy-SDK-HTTPS/PIN-Zweig                     | Kopplung/PIN-Autorisierung                                     | HTTPS mit `PHILIPS-Condor`-Autorisierung; die Legacy-App-Factory wählt explizit HTTP | Nicht implementiert                                                       |

Der Gaoda-App-Pfad startet LAN und Cloud gemeinsam und bevorzugt die zuerst verbundene Verbindung, wobei LAN Vorrang hat; siehe die detaillierte Routing-Referenz. Dies weist nicht jedem Modell diesen Pfad zu. Ebenso belegt der Name `isTls` der App nicht, dass ihre CoAP-Pakete TLS oder DTLS verwenden: Der untersuchte Zweig erzeugt `coap://`-URLs auf Port 5683 und führt einen Schlüsselaustausch auf Anwendungsebene durch.

## Lokale Erkennung und Verbindungsauswahl

Belege in `classes.dex`:

- `com.gaoda.sdk.coap.SearchLanDeviceList.searchLanDeviceList`.
- `SearchLanDeviceList$b.run`, `SearchLanDeviceList$c.receiveResponse`.
- `com.gaoda.sdk.coap.FogCoap.<init>`.
- `com.gaoda.util.OptionUtil.isTls`.

Der Discovery-Worker fordert immer an:

```text
GET coap://224.0.1.187:5683/sys/dev/info/encryption
```

Wenn sein boolescher Parameter wahr ist, fordert er zusätzlich an:

```text
GET coap://224.0.1.187:5683/sys/dev/info
```

`coapGetRequest` verwendet einen zufälligen Accept-Wert aus `nextInt(65535)`. Der Response-Interceptor ermittelt die Quell-IP und parst ein `FoundDeviceInfoBean`, einschließlich `option` und `didt`.

Bei `option == "3"` oder dem TLS-Flag der App entschlüsselt die Erkennung `didt` mit AES-CBC. Die MD5-Eingabe kombiniert das SDK-Discovery-Geheimnis und die lokale IP-Adresse des Telefons. Der hexadezimale Digest wird in zwei Hälften geteilt, die als Schlüssel- bzw. IV-Text dienen. Daher sollte eine Discovery-Antwort weder als einfache Modellbeschreibung noch als mit der Adresse eines anderen Hosts entschlüsselbar angenommen werden.

`FogCoap` wählt seine Engine anhand der dezimalen `option`-Zeichenkette:

```text
if option is present:
    flags = parseInt(option)
    if ((flags >>> 6) & 1) == 1:
        v80(option, deviceId, host)    # negotiated-secret branch
    else if (flags & 0x07) != 0:
        v80(deviceId, host)            # encrypted branch
    else:
        jf1(deviceId, host)            # plain branch
```

Im untersuchten Konstruktor bleibt die Engine nicht gesetzt, wenn `option` leer ist.
Dies ist eine Beschreibung der App und kein empfohlener Fallback für den Adapter.
Wählen Sie die Verschlüsselung nicht allein anhand einer Marketing-Modellnummer aus.

## Verschlüsseltes CoAP mit dem Legacy-Geheimnis

Nachweise im Adapter: `sync`, `_subscribe`, `encryptPayload`, `decryptPayload` und
`control` in [CoAP transport][]. Nachweise in der App: `v80.e0`, `v80.a0`,
`v80$a.run` und `v80$c.onLoad` in `classes.dex`.

```text
Client                         Device, UDP 5683
POST /sys/dev/sync   ---------> 8 ASCII hexadecimal counter characters
                     <--------- counter returned by device
GET /sys/dev/status  ---------> Observe registration
                     <--------- encrypted status notifications
POST /sys/dev/control --------> encrypted desired state
```

Der Adapter und das untersuchte APK verwenden das unten angegebene feste Legacy-Protokoll-Geheimnis.
Dabei handelt es sich um gemeinsam genutzte Protokollkonstanten, nicht um Kontozugangsdaten eines Benutzers.

| Name                                    | Exakter Wert | Nachweis                                                                                                                         |
| --------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Adapter `SECRET_KEY`                    | `JiangPan`   | `lib/coap.js`, verwendet von `encryptPayload` und `decryptPayload`                                                               |
| APK `CoapConstants.FOUND_DEVICE_SECRET` | `JiangPan`   | `SearchLanDeviceList.searchLanDeviceList` weist das Literal zu; die Konstruktoren von `v80` verwenden es als initiales Geheimnis |

Beide Namen beziehen sich auf denselben groß-/kleinschreibungsabhängigen Wert mit acht Byte in UTF-8/ASCII:

```text
Text: JiangPan
Hex:  4A 69 61 6E 67 50 61 6E
```

Die Discovery leitet ihr AES-CBC-Schlüsselmaterial aus `JiangPan` zusammen mit dem lokalen IP-Text des Telefons ab. Verschlüsselte Legacy-Befehle leiten ihres aus `JiangPan` zusammen mit dem Zähler-Text ab, wie unten beschrieben. Die Zeichenkette ist selbst nicht der endgültige 16-Byte-AES-Schlüssel. Für den Cloud-Pfad des AC0651 wurde durch diese Analyse kein zusätzliches festes Geheimnis ermittelt. Der separate AES-Schlüssel für die Gaoda-Diagnose ist `1551F7B9A135714B737A588726442228` (32 hexadezimale Zeichen, dekodiert zu 16 AES-Schlüssel-Bytes). Sein `gz0.c`-CLI/Log-Handshake und das Zero-IV-Framing sind unter [Onboarding](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md#gaoda-ble-backend-issued-key-then-encrypted-json) beschrieben; es handelt sich nicht um einen Steuerschlüssel des Luftreinigers. Weitere gemeinsam genutzte App-IDs/Signaturgeheimnisse sind genau unter [Gaoda-Konfiguration](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md#fixed-app-ids-and-signing-secrets) aufgeführt, feste Decoder-Schlüssel für Strings/Speicher des APK unter [Authentifizierung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md). Diese Konstanten haben unterschiedliche Geltungsbereiche; Konto-Tokens und Geräte-Sitzungsschlüssel bleiben Laufzeitmaterial.

Der Adapter-Frame ist ASCII-hexadezimal:

| Position          | Inhalt                                                |
| ----------------- | ----------------------------------------------------- |
| Erste 8 Zeichen   | Zähler, Großbuchstaben-Hexadezimal                    |
| Mitte             | AES-CBC-Chiffrat, Großbuchstaben-Hexadezimal          |
| Letzte 64 Zeichen | SHA-256-Hex-Digest aus Zähler-Text plus Chiffrat-Text |

Schlüsselableitung im Adapter:

```text
digest = UPPERCASE_HEX(MD5(UTF8(legacySecret + counterText)))
key    = UTF8(digest[0:16])
iv     = UTF8(digest[16:32])
```

Schlüssel und IV sind Bytes aus hexadezimalem Text, nicht hex-dekodierte Digest-Hälften. AES-128-CBC verwendet Padding. Das äußere SHA-256 ist ein ungeschlüsselter Digest, trotz des Log-Labels `hmacSha256` in der App; es darf nicht als HMAC implementiert werden.

Der Adapter erhöht den Befehlszähler als vorzeichenlose 32-Bit-Zahl. Die untersuchte App setzt ihren Befehlszähler dagegen von 2.000.000.000 auf 1 zurück. Bewahren Sie diese Unterscheidung bei der Erstellung von Interoperabilitäts-Fixtures bei.

Status-JSON wird unter `state.reported` verarbeitet. Der Adapter sendet Steuer-JSON unter `state.desired`, einschließlich `CommandType: "app"`, `DeviceId` und
`EnduserId`. Discovery-IDs und Befehlsfelder dürfen nicht mit der modellabhängigen D-Code-Zuordnung verwechselt werden.

## CoAP mit RSA-Aushandlung und AES-GCM

Dieser Zweig existiert im APK und fehlt im aktuellen Adapter.
Diese Analyse hat ihn nicht dem AC0651 zugeordnet.

Nachweis in `classes.dex`:

- `v80.c`: optionaler Austausch vor dem Aufruf von `e0` zur Synchronisierung.
- `v80.d`: Verarbeitung der Antwort und Ableitung des Sitzungsgeheimnisses.
- `com.gaoda.util.TSLKeyPairGenerator`: RSA- und SHA-256-Operationen.
- `v80$a.run`: Befehlsverschlüsselung und Framing.
- `com.gaoda.util.AESCBCUtil.encryptNew` / `decryptNew`: AES-GCM.

Wenn Optionsbit 6 gesetzt ist und kein Schlüsselpaar existiert, führt die App Folgendes aus:

1. Erzeugt ein RSA-1024-Schlüsselpaar.

2. Exportiert seinen öffentlichen Schlüssel in PEM-`PUBLIC KEY`-Form.

3. Wählt `random2 = Random.nextInt(8999) + 1000`.

4. Sendet dieses JSON mit CoAP-Content-Format 50:

   ```text
   POST coap://<device>:5683/sys/dev/info/tls
   {"type":"config_encrypt","random2":<integer>,"pk":<PEM public key>}
   ```

5. Liest `prekey` und `random1` aus dem Antwort-JSON.

6. Hex-dekodiert `prekey`, entschlüsselt es mit `RSA/ECB/PKCS1Padding`, kehrt seine Bytes in hexadezimalen Text um und parst diesen Text als Java-Integer.

7. Addiert diese Ganzzahl, `random1` und `random2` mit der Ganzzahlarithmetik von Java.

8. Hasht die Summe, kodiert als vier Little-Endian-Bytes, mit SHA-256.

9. Verwendet die ersten 16 hexadezimalen Zeichen in Großbuchstaben als Sitzungsgeheimnis, sofern das bisherige Geheimnis noch dem Discovery-Standardwert entspricht.

10. Fährt mit dem normalen `/sys/dev/sync`-Austausch und der Statusbeobachtung fort.

Die App kann mit der Synchronisierung fortfahren, wenn der Austausch-Callback keine Antwort erhält. Dieser Fallback ist kein Nachweis dafür, dass ein Gerät Legacy-Verschlüsselung akzeptiert.

Bei einem ausgehandelten Geheimnis ändert sich die Befehlsschlüssel-Ableitung:

```text
digest = UPPERCASE_HEX(MD5(HEX_DECODE(sessionSecret) + UTF8(counterText)))
key    = UTF8(digest[0:16])
ivText = digest[16:32]
nonce  = UTF8(ivText[0:12])
```

`encryptNew` verwendet AES-GCM mit einem 128-Bit-Authentifizierungstag und den Schlüssel-Bytes als zusätzliche authentifizierte Daten (AAD). Die hexadezimale Chiffrat-Ausgabe behält das äußere Frame aus Zähler/Chiffrat/SHA-256 bei. Die `ivText`-Kürzung und die AAD sind wesentliche Kompatibilitätsdetails; das bloße Ersetzen von CBC durch GCM reicht nicht aus.

Länge des RSA-Klartexts, Integer-Bereich, Antwort-Framing und Fehlerfälle benötigen noch Geräte-Fixtures. Übernehmen Sie Legacy-Kryptografieentscheidungen nicht in unabhängige neue Protokolle; diese Details beschreiben die bestehende Interoperabilität der App.

## Zweig für unverschlüsseltes CoAP

`jf1$b.run` beobachtet `coap://<device>:5683/sys/dev/status` direkt.
`jf1$a.run` sendet `ControlUtils.getContent(...)` an
`coap://<device>:5683/sys/dev/control` ohne die `v80` Verschlüsselungssequenz.
`ControlUtils.getContent` verpackt das übergebene Steuer-JSON in `state.desired`.

In dieser Analyse wurde kein Modell auf Hardware gegen diesen Zweig verifiziert.
Der Adapter startet CoAP derzeit immer mit verschlüsselter Synchronisierung, daher kann dieser Zweig nicht durch Auswahl von
`Generic` aktiviert werden.

## Philips DA IoT Remote-Pfad und AC0651

Der AC0651 hat einen direkten Modellzweig in `classes2.dex`:

```text
mj1.p(oj0): "AC0651" -> new uj1(..., IoTConnect, ...)
uj1 extends ri1 extends qi1 extends aj1
aj1 constructor -> IoTConnect.getRemoteClient()
                -> DaIoTRemoteControlClient
```

Die gemeinsame Basis ruft Remote-Client-Operationen auf, darunter `getPort`,
`observePort`, `observeDeviceState` und `setPort`. AC0650 wählt eine andere konkrete Klasse, `tj1`; ähnliche Modellnummern sind keine austauschbaren Belege.

Die konkrete SDK-Verdrahtung wird wie folgt fortgesetzt:

```text
IoTConnect.Companion.invoke -> DaIotConnect
DaIotConnect.getRemoteClient -> DaRemoteControlClient
DaRemoteControlClient       -> DaMqttClient / DaMqttClientImpl
DaMqttClientImpl            -> Paho MQTT over WebSocket
```

`DaIotConnect.f` erstellt den Remote-Client mit einem MQTT- und einem HTTP-Client.
`DaRemoteControlClient` delegiert Gerätebeobachtungen und Steuerbefehle an den MQTT-Client. Der Verbindungsaufbau verwendet:

| Quelle                                             | Wert oder Operation                                                                                                                                              |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MqttConnectionInfoProvider$fetch$2`               | Ruft die Signatur per HTTP `GET user/self/signature` unter der konfigurierten Plattform-Basis-URL ab oder verwendet eine wiederverwendete Signatur für das Token |
| `FusionConfiguration.getAwsIotDeviceControlUrl...` | Liefert die WebSocket-Server-URL                                                                                                                                 |
| `DaMqttClientImpl.createMqttConnectOptions`        | Setzt benutzerdefinierte WebSocket-Header und die tatsächliche Server-URI                                                                                        |
| `TopicPublish`                                     | Definiert die Suffixe `/shadow/get` und `/shadow/update`                                                                                                         |

Die benutzerdefinierten WebSocket-Header sind:

```text
x-amz-customauthorizer-name: CustomAuthorizer
x-amz-customauthorizer-signature: <signature>
token-header: Bearer <access token>
tenant: <configured tenant>
content-type: application/json
```

Die geprüften Verbindungsoptionen setzen einen Verbindungs-Timeout von 10 Sekunden, ein Keepalive von 30 Sekunden, aktivieren Clean Session und deaktivieren die automatische Wiederverbindung von Paho.
Die letzte Einstellung beweist nicht, dass höhere SDK-Schichten niemals erneut verbinden.

Der Server wird aus der Laufzeitkonfiguration bezogen, nicht aus einer fest verdrahteten lokalen Geräte-IP. Ein Konstruktorwert von `wss://localhost.com` in der APK ist ein Platzhalter; die Verbindungsoptionen ersetzen die Server-URI. Er ist keine verwendbare Broker-Adresse. Topic-Aufbau, Account-/PKCE-Einstiegspunkte, Refresh-Formulare und Konfigurationseingaben, URI-Aufbau, Antwortzuordnung und Wiederholungen werden in [DA IoT Cloud](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md) erläutert. Token-Lebenszyklus und AC0651-Befehlsformen sind in den verlinkten Authentifizierungs- und Modellreferenzen beschrieben. Firmware- und Serververhalten bleiben ungetestet.

Dies ist eine stärkere Evidenz als die Annahme, dass jeder neue Luftreiniger den lokalen CoAP-Handshake des Adapters verwendet. Sie belegt einen App-Fernsteuerungspfad für den AC0651, beweist aber nicht, dass seine Firmware keine zusätzliche lokale Schnittstelle besitzt.

Das mitgelieferte Log von Adapter 2.2.0 schlägt bei `POST /sys/dev/sync` fehl, und zwar noch vor der Statusdekodierung oder den Modellsteuerungen. Weder eine neue D-Code-Zuordnung noch die Wahl von `Generic` behebt diese fehlende Antwort. Netzwerkerreichbarkeit und Firmware-Verhalten sind separate, ungetestete Fragen.

## Verschlüsselte HTTP-Referenz

Die bestehende [HTTP client][] beschreibt eine andere, eigenständige lokale Familie:

1. `PUT /di/v1/products/0/security` mit `{"diffie":<public key hex>}`.
2. Extrahieren Sie `hellman` und verschlüsseltes `key` aus der Antwort.
3. Berechnen Sie das Diffie-Hellman-Geheimnis anhand der fest vorgegebenen Parameter der Quelle.
4. Verwenden Sie die ersten 16 Bytes davon, um den zurückgegebenen Schlüssel mit AES-CBC und einem Null-IV zu entschlüsseln.
5. Behalten Sie die ersten 16 entschlüsselten Bytes als Sitzungsschlüssel.
6. Lesen Sie Status und Metadaten per GET; schreiben Sie Luftsteuerungen per PUT.

| Endpunkt                     | Zweck                  |
| ---------------------------- | ---------------------- |
| `/di/v1/products/1/air`      | Status und Steuerung   |
| `/di/v1/products/0/firmware` | Firmware-Informationen |
| `/di/v1/products/1/fltsts`   | Filterstatus           |
| `/di/v1/products/0/wifi`     | Wi-Fi-Informationen    |

Nutzlasten verwenden AES-128-CBC, einen Null-IV, manuelles PKCS#7-Padding, ein `AA`-Klartext-Präfix und Base64-Kodierung für die Übertragung. Der Transport verwendet die minimalen HTTP-Header, die in der Quelle dokumentiert sind, weil eingebettete Server Header anderer Clients ablehnen können. Dieser Absatz beschreibt den Adapter: Die `ha`-Krypto-Implementierung der APK stellt dagegen zwei zufällige Bytes voran. Die App registriert zusätzlich HTTP-Subscriptions und empfängt verschlüsselte UDP-Benachrichtigungen auf dem lokalen Port 8080. Erkennung, Subscription-Endpunkte und die ausdrückliche HTTP-Auswahl der App sind in [Legacy-Verbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md) dokumentiert. HTTP-Kompatibilität ist nicht durch einen CoAP-Timeout impliziert.

## Benötigte Nachweise für ein weiteres Gerät

Erfassen Sie für jedes zusätzliche Gerät dessen exakte Modellendung, Firmware, Erkennungsantwort und den Modellzweig der App. Klassifizieren Sie die Verbindung, bevor Sie Werte zuordnen.

| Beobachtung                                                 | Nächste zuständige Schicht                                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Legacy-Synchronisierung und Statusdekodierung funktionieren | Gemeinsame Modellzuordnung; Steuerungen separat prüfen                                     |
| Erkennung meldet Zweig mit ausgehandeltem Geheimnis         | Zuerst RSA-Austausch und GCM-Fixtures validieren                                           |
| App wählt einfaches CoAP                                    | Einfaches Observe-/Steuerungs-Framing prüfen, bevor Transportänderungen vorgenommen werden |
| App wählt den DA-IoT-Remote-Client                          | Die Cloud-Referenz verwenden; Kontolebenszyklus und modellspezifisches Port-Schema prüfen  |
| Keine Geräteantwort                                         | Erreichbarkeit und tatsächliches Endpunktverhalten zuerst feststellen                      |

Für eine verifizierte Verbindung bewahren Sie bereinigte Request-/Response-Fixtures auf, die Handshake, ein Statusupdate, einen harmlosen Steuerbefehl und dessen bestätigten Zustand abdecken. Schließen Sie fehlerhafte Nutzlasten, ungültigen Digest/Tag, Timeout, Wiederverbindung und Herunterfahren ein. Die Bedeutungen von Lese- und Schreibvorgängen halten Sie modellspezifisch in [model mapping][] fest.

Aktuelle Prüfungen befinden sich in `test/testCoap.js`, `test/testHttpClient.js`,
`test/testHttp.js` und `test/testMapping.js`. Synthetische Tests belegen Parser- und Transportverhalten; erfolgreiche Kommunikation und Firmware-Kompatibilität erfordern separate Gerätenachweise.

Private Mitschnitte, APKs, Account-Zugangsdaten, Session-Secrets und identifizierende Gerätedaten verbleiben lokal. Die Analysewerkzeuge und Disassemblierungen unter `tmp/` sind Arbeitsartefakte und keine Laufzeitabhängigkeiten des Adapters.

[CoAP transport]: ../../lib/coap.js
[HTTP transport]: ../../lib/http.js
[HTTP client]: ../../lib/httpClient.js
[model mapping]: ../../lib/mapping.js
[protocol selection]: ../../main.js
[AC0651 issue #237]: https://github.com/iobroker-community-adapters/ioBroker.philips-air/issues/237
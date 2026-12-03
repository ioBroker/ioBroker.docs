---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md
title: Lokale Onboarding-Verbindungen
hash: gfR1mRdNAWc3qF7Pwbhp+1TQnVwFMQr3oV0/Me7y3z0=
---
# Lokale Onboarding-Verbindungen
Ergänzung zu [Geräteverbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md), unter Verwendung desselben bereitgestellten APK, desselben SHA-256-Werts und derselben Grenze der statischen Analyse. Analysedatum: 2026-10-26.
Die im Folgenden genannten Namen kennzeichnen DEX-Klassen und -Methoden in diesem Artefakt. Es wurden keine App ausgeführt, keine Konten angemeldet, keine Bluetooth-Verbindung aufgebaut und kein Gerätetraffic verwendet.

Das Onboarding gibt es in **zwei verschiedenen Implementierungen**: Philips DA IoT verwendet das Espressif-Provisioning über BLE oder SoftAP; Gaoda verwendet eigene BLE- und SoftAP-Protokolle. Diese Verbindungen konfigurieren WLAN und Cloud-Identität. Sie etablieren kein austauschbares LAN-Protokoll für Status und Steuerung von Luftreinigern.

Die genaue Espressif-Sitzung, die Wi-Fi-Konfiguration und die Scan-Meldungen, die Reihenfolge der Chiffren und die SRP-Arithmetik finden Sie in [Provisioning-Wire-Referenz](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md).

## Philips DA IoT: tatsächliche Aufrufkette
`com.philips.cl.daconnect.DaIotConnect` konstruiert `device_management.DaDeviceClient` mit `g`, das `DeviceBleClient` implementiert, und `i`, das `DeviceSoftApClient` implementiert. Das ist ein Nachweis aus Aufrufern, der über die bloße Einbindung von Espressif-Klassen hinausgeht.

`DaDeviceClient.connectToDevice` verteilt anhand von `BleOnboardingDevice` gegenüber `SoftApOnboardingDevice`; beide Clients verwenden `ESPProvisionManager`:

| Pfad | Tatsächliche Einrichtung |
| --- | --- |
| BLE, `g.a` | `createESPDevice(TRANSPORT_BLE, SECURITY_1)`, dann `connectBLEDevice(BluetoothDevice, parcelUuid.toString())` |
| SoftAP, `i.a` | `createESPDevice(TRANSPORT_SOFTAP, SECURITY_1)`, dann `connectWiFiDevice(ssid, "")` |

Die BLE-Service-UUID stammt vom Onboarding-Geräteobjekt. Sie sollte nicht durch die unten genannten Gaoda-UUIDs ersetzt werden. `BLETransport` ordnet Endpunktnamen GATT-Characteristics zu, indem es deren Descriptors ausliest; `sendConfigData` sucht den angeforderten Pfad in dieser Zuordnung nach. Außerdem enthält es einen expliziten `0000ff52-0000-1000-8000-00805f9b34fb`-Zweig für Characteristics. Eine vollständige gerätespezifische Zuordnung der Characteristics erfordert eine tatsächliche Service-Discovery.

`SoftAPTransport.<init>` hat standardmäßig den Wert `192.168.4.1:80`. `sendPostRequest` erstellt `http://<baseUrl>/<endpoint>` und verwendet `POST`, `Accept: text/plain` und `Content-type: application/x-www-form-urlencoded`, während die übergebenen Bytes gesendet werden. Dabei handelt es sich um einen eingebetteten HTTP-Provisionierungs-Transport, der getrennt von der HTTP-Familie des Adapters `/di/v1/products/...` ist.

| Endpunkt | Geprüfter Aufrufer und Zweck |
| --- | --- |
| `proto-ver` | `ESPDevice$14.run`, Austausch von Fähigkeiten/Version; BLE liest diese zugeordnete Characteristic ebenfalls |
| `prov-scan` | `ESPDevice.startNetworkScan/getWiFiScanList`, WLAN-Scan |
| `prov-config` | `ESPDevice.sendWiFiConfig/applyWiFiConfig/pollForWifiConnectionStatus`, WLAN-Konfiguration und -Status |
| `da-iot-service` | Philips `TransportLayerImpl.a`, benutzerdefinierte Geräteinformationen, Autorisierungs- und Statusmeldungen sowie Provisionierungsnachrichten |
| `da-iot-service` | Philips `TransportLayerImpl.a`, benutzerdefinierte Geräteinformationen, Autorisierungs-/Statusnachrichten und Provisioning-Nachrichten |

Bei SoftAP bilden diese Namen HTTP-Pfade wie `/prov-session` und `/da-iot-service`; BLE verwendet stattdessen benannte GATT-Endpunkte anstelle von HTTP-URLs.

## DA-Sitzungsverschlüsselung und Zugangsdaten
Das explizite Konstruktorargument `SECURITY_1` ist eine anfängliche Auswahl.
`ESPDevice.initSession` liest das Objekt `prov` aus den Versionsinformationen: Wenn `sec_ver` vorhanden ist, wählt `0` Security0, `1` Security1 und andere Werte Security2 aus. Ohne diesen Wert fällt eine anfängliche Security2 auf Security1 zurück.
Daher ist die tatsächlich angekündigte Security-Version entscheidend.

| Sicherheitsimplementierung | Bytecode-Nachweis |
| --- | --- |
| `Security0` | Session-Handshake existiert; `encrypt` und `decrypt` geben die Eingabebytes zurück |
| `Security2` | `getStep0Request/processStep0Response` verwenden SHA-512 und den SRP6-Client; die Nutzdaten-Chiffre ist `AES/GCM/NoPadding`; der Konstruktor akzeptiert Benutzername und Besitznachweis/Passwort |
| `Security2` | `getStep0Request/processStep0Response` verwenden SHA-512 und den SRP6-Client; die Payload-Verschlüsselung erfolgt mit `AES/GCM/NoPadding`; der Konstruktor akzeptiert Benutzername und Proof of Possession/Passwort |

`ESPDevice` initialisiert den Besitznachweis (proof of possession) mit einer leeren Zeichenkette. Die untersuchten Philips-Verbindungsmethoden `g.a` und `i.a` setzen weder diesen Nachweis noch einen Benutzernamen.
Dies beweist nicht, dass jedes Gerät einen leeren Nachweis akzeptiert oder dass kein anderer Ablauf einen Nachweis liefert. Anforderungen der Firmware und die ausgehandelte Version wurden nicht getestet.

Wi-Fi-Zugangsdaten folgen einem tatsächlichen Aufruf: `DaDeviceClient.provisionDevice-Rzoe31c` delegiert über das passende ESP-Gerät an `ESPDevice.provision(ssid, password, ProvisionListener)`.
Das SDK sendet und wendet die Wi-Fi-Konfiguration über `prov-config` an, und zwar über die bestehende Sitzung.

Philips-spezifische Cloud-Zugangsdaten verwenden den separaten benutzerdefinierten Endpunkt:

1. Anfragen an `IoTServiceClient.getDeviceProvisionConfiguration-NWPrwBM`

`GET <platformBase>/provision-configuration/<argument>`.

2. `createTemporaryProvisionClaim-1cvj_tg`-Anfragen

`POST <platformBase>/provisioning-templates/<template>/provisioning-claim` mit einem leeren Request-Body. Die Antwort wird auf `TemporaryProvisionClaim` abgebildet, einschließlich des Zertifikats im PEM-Format und eines Schlüsselpaars.

3. `TransportLayerImpl.sendProvisionInput` erstellt

`AWSCredentialsCommand` mit Zertifikat (PEM), privatem Schlüssel, Name der Provisioning-Vorlage und Thing-Name. Es verpackt dies in Protobuf-Nachrichten `Payload`, `PayloadType.REQUEST`, `ProtoVersion.VER_2` und sendet sie dann über `ESPDevice.sendDataToCustomEndPoint` an `da-iot-service`.

4. `IoTServiceClient.createPairingClaim-OWvY0A4` sendet separat

`{"claimCertificateId": "<claim certificate ID>"}` bis `<platformBase>/user/self/pairing-claim`.

Dies sind Laufzeit-Zugangsdaten aus einer Backend-Antwort und keine festen APK-Schlüssel. Die Basis-URL der Cloud stammt von `FusionConfiguration`. Die Methodenauflistung liefert weder einen universellen Server noch eine kontounabhängige Identität. Die oben genannten Punkte kennzeichnen einzelne Aufrufe, nicht eine nachweislich vollständige zeitliche Reihenfolge aller Varianten des Onboardings von Anwendungen.

`TransportLayerImpl.sendOnboardingConfiguration` sendet ebenso einen Protobuf `OnboardingConfigCommand`, der POSIX/IANA-Zeitzonen, Locale, die IoT-Basis-URL und das Wi-Fi-Land enthält. `deviceInfo` und `deviceStatus` verwenden `GetDeviceInfoCommand` und `StatusCheckCommand`.

## DA-Framing für benutzerdefinierte Endpunkte
Das folgende Framing liegt innerhalb der Espressif-Sitzungsverschlüsselung, bevor die verschlüsselten Bytes HTTP oder GATT erreichen. Belege: `extensions.ByteArrayKt.toChunk/toChunks`, `TransportLayerImpl.sendPayloadToDevice/sendData` sowie Antwort-Mapper `device_management.mappers.a/i`.

Sei `P` ein serialisierter Protobuf-Byte-Stream, `L = len(P)` und `K` die konfigurierte Chunk-Größe. Erster Chunk:

```text
FF | (L >> 8) & FF | L & FF | first min(L, K-3) payload bytes
```

Falls noch Bytes übrig sind, folgen die nachfolgenden Blöcke:

```text
sequence & FF | next at most K-1 payload bytes
```

Die Sequenznummer beginnt bei **0** für die erste Fortsetzung und wird bei jeder Fortsetzung um eins erhöht. Es gibt kein Kennzeichen für das letzte Segment: Die big-endian-16-Bit-Länge im ersten Header bestimmt, wann die Übertragung abgeschlossen ist. Die Nutzdaten-Bytes werden nach dem drei Byte großen ersten Header und den ein Byte großen Fortsetzungs-Headern aneinandergehängt, bis `L` Bytes gesammelt wurden. Diese Beschreibung ist die Umkehrung des Sendeencoders der APK; eine geräteseitige Validierung bzw. Zusammensetzung ist in der APK nicht vorhanden. Der Encoder kürzt Länge und Sequenznummer auf Bytes, ohne eine explizite Überlaufprüfung, daher ist dies kein Beleg für die Unterstützung von mehr als 65.535 Bytes oder für einen Sequenz-Überlauf.

| Client | K | Kapazität der ersten Nutzlast | Kapazität für Fortsetzung | Antwort-Timeout pro Chunk |
| --- | --- | --- | --- | --- |
| BLE, `g.<init>` | 256 | 253 | 255 | 5 Sekunden |
| SoftAP, `i.<init>` | 1024 | 1021 | 1023 | 10 Sekunden |

`toChunk` lehnt Nutzlasten ab, die größer als `K-3` sind, und wird für Geräteinformationen und Statusabfragen verwendet. `toChunks` wird für die Onboarding-Konfiguration und AWS-Zugangsdaten verwendet. `Single.concat` sendet Chunks nacheinander und wartet auf die Antwort jedes Endpunkts, bevor es fortfährt. Der Response-Reducer behält die letzte Antwort und einen Zähler bei; er verkettet Antworten **nicht**.

Die Antworten sind asymmetrisch: Leere Bytes lösen einen Kommunikationsfehler aus; genau ein Byte ist ein Legacy-`TransportLayerResponse`; längere Antworten werden direkt als `Payload`-Protobuf geparst, ohne dass der Header des Anfrage-Chunks entfernt wird. Eingehendes Protobuf darf daher nicht blind mit dem ausgehenden FF/Sequenz-Format wieder zusammengesetzt werden. Der APK-Mapper legt dieses Client-Verhalten fest, nicht jede mögliche Antwortgröße der Firmware.

Legacy-Antwort-Bytewerte:

| Hex | Bedeutung |
| --- | --- |
| `00` | NOT_PROVISIONED |
| `02` | INVALID_CHUNK_FORMATTING |
| `03` | SEQUENCE_NUMBER_SKIPPED |
| `04` | MEMORY_ALLOCATION_ERROR |
| `05` | NICHT AUTORISIERT |
| `06` | WIFI_API_FAIL |
| `07` | ONLY_WIFI_PROVISIONED |
| `08` | ONLY_CLOUD_PROVISIONED |
| `09` | WIFI_AND_CLOUD_PROVISIONED |
| `0A` | CLOUD_PROVISIONING_IN_PROGRESS |
| `0B` | ERROR_DURING_AWS_PROVISIONING |
| `7F` | UNRECOGNIZED-Enum-Sentinel; andere nicht zugeordnete Bytes werden ebenfalls darauf abgebildet |
| `7F` | UNRECOGNIZED-Enum-Sentinel; auch andere nicht zugeordnete Bytes werden ebenfalls darauf abgebildet |

`k0` stuft 01-06, 0B und UNRECOGNIZED als Fehler ein; 05 erzeugt den spezifischen Fehler für Proof-of-Possession/Ownership. Diese veralteten Werte unterscheiden sich von den unten aufgeführten Protobuf-Statuswerten, insbesondere bei Wert 7.

## DA-Protobuf-Wire-Schema
Rekonstruiertes, wire-kompatibles Schema, nicht die originale `.proto`-Datei des Herausgebers. Belege sind die generierten Klassen in `com.philips.cl.daconnect.device`: `*_FIELD_NUMBER`-Konstanten, Java-Feldtypen, `dynamicMethod`-Message-Info-Deskriptoren und Enum-Konstanten `*_VALUE`. Der Deskriptor für `DeviceInfoResponse.revision` verwendet Typ 11 (`uint32`), nicht signed `int32`. Namen und Schreibweise unten sind zur besseren Lesbarkeit normalisiert; Feldnummern und Wire-Typen sind maßgeblich.

```proto
syntax = "proto3";

enum ProtoVersion { VER_0 = 0; VER_1 = 1; VER_2 = 2; }
enum PayloadType { REQUEST = 0; RESPONSE = 1; }
enum PayloadStatus {
  STATUS_OK = 0;
  ERR_UNKNOWN = 1;
  ERR_INVALID_CHUNK_FORMATTING = 2;
  ERR_SEQUENCE_MISSING = 3;
  ERR_MEMORY_FAIL = 4;
  ERR_UNAUTHORIZED = 5;
  ERR_WIFI_API_FAIL = 6;
  ERR_AWS_PROVISIONING = 7;
}
message Payload {
  PayloadType type = 1;
  ProtoVersion proto_ver = 2;
  PayloadStatus status = 3;
  oneof payload {
    AWSCredentialsCommand credentials_command = 10;
    StatusCheckCommand status_check_command = 11;
    OnboardingConfigCommand onboarding_config_command = 12;
    GetDeviceInfoCommand get_device_info_command = 13;
    StatusResponse status_response = 61;
    DeviceInfoResponse device_info_response = 62;
  }
}
message AWSCredentialsCommand {
  string cert = 1;
  string priv_key = 2;
  string thing_name = 3;
  string template_name = 4;
}
message StatusCheckCommand {}
message GetDeviceInfoCommand {}
message OnboardingConfigCommand {
  message Timezones { string posix = 1; string iana = 2; }
  string locale = 1;
  Timezones timezones = 2;
  string iot_base_url = 3;
  string wifi_country_code = 4;
}
message StatusResponse {
  bool wifi_provisioned = 1;
  bool wifi_connected = 2;
  bool aws_provisioned = 3;
  bool aws_provisioning_in_progress = 4;
}
message DeviceInfoResponse {
  optional string thing_name = 1;
  string mac_address = 2;
  string host_firmware_version = 3;
  string ncp_firmware_version = 4;
  string ctn = 5;
  string brand = 6;
  uint32 revision = 7;
}
```

Enums und Booleans verwenden den Protobuf-Wire-Typ 0 (Varint), Strings und verschachtelte Nachrichten den Typ 2 (length-delimited). `UNRECOGNIZED` ist der generierte Java-Enum-Sentinel und kein zusätzlicher regulärer Protokollwert.
`TransportLayerImpl$j` akzeptiert Protobuf-Antworten nur mit `VER_2` und prüft danach `PayloadStatus`. Die einbyteige Legacy-Antwort hat einen eigenen Mapper.

Synthetische Statusanfrage, bei der der Standardwert REQUEST/status weggelassen wurde:

```text
protobuf:    10 02 5A 00       # proto_ver=2, empty field 11 command
first chunk: FF 00 04 10 02 5A 00
```

Der entsprechende leere Geräteinfo-Befehl verwendet `6A 00` (Feld 13).
Diese Beispiele beschreiben Bytes vor der Sitzungsverschlüsselung. Es handelt sich um aus dem Quellcode abgeleitete Testdaten, nicht um aufgezeichnete Gerätenachrichten.

## Gaoda SoftAP: ein anderes Socket-Protokoll
Der Anwendungsaufrufer `iq1.E0/Y` ruft `SoftAP_NetWorkConfigManager.startCheckSoftApVersion` auf; `iq1.g` ruft `startSoftAp` auf, und `iq1.r` fordert die Wi-Fi-Liste an. Somit wird dieser Manager vom Anwendungscode aufgerufen.

`startCheckSoftApVersion` behandelt die exakte SSID `PHILIPS Setup` gesondert und ordnet sie `10.0.0.1` zu. Dessen Worker `SoftAP_NetWorkConfigManager$a.run` öffnet einen TCP-Socket auf Port **30123** mit einem Verbindungs-Timeout von acht Sekunden.
Dies ist nicht der HTTP-Transport von Espressifs `192.168.4.1:80`.

`startSoftAp` stellt Wi-Fi `ssid` und `password` sowie `ExtraData` zusammen, die Gerätename, Felder für die Registrierung und den Push-Versand von Benachrichtigungen, App-ID, Secret und Benutzer-ID enthalten. Dafür wird ein `type: "config"`, `option`, `data`-Umschlag verwendet.
`sendGetWifiListOrder` erstellt eine `type: "ssid"`-Anfrage mit den Feldern RSSI und `meta`; beim Auswerten der Antwort wird außerdem `bind_token` verarbeitet.

Der Zweig für die verschlüsselte Konfiguration ist ausdrücklich angegeben:

1. `sendWifiInfoWithEncrypt` erstellt `TSLKeyPairGenerator`, generiert ein

Schlüsselpaar und sendet `{"type":"config_encrypt","random2":...,"pk":...}`.

2. Callback-Hilfsfunktion `SoftAP_NetWorkConfigManager.b` benötigt eine Antwort

`prekey` hex-dekodiert es und entschlüsselt es mit `decryptDataInternal`.

3. Es parst die entschlüsselte Ganzzahl im Reverse-Hex-Format und addiert `random1` des Geräts

und Client `random2` sowie Aufrufe `getSHA256(sum)`.

4. Es verschlüsselt das Konfigurations-JSON mit `AESUtil.encryptFog` unter Verwendung von

diesen abgeleiteten Hex-Schlüssel, sendet dann Hex-Chiffretext als `data` in einem `type: "config"`-Umschlag mit `option`.

`encryptFog` verwendet `AES/CBC/NoPadding`, wandelt den Hex-Schlüssel in Bytes um, verwendet einen 16-Byte-IV aus Nullen und füllt den Klartext mit Null-Bytes auf eine 16-Byte-Grenze auf. Es wird kein PKCS#7 verwendet. `TSLKeyPairGenerator` erzeugt RSA-1024 und exportiert die DER-Kodierung des Java-Public-Keys als Android Base64 DEFAULT zwischen `-----BEGIN PUBLIC KEY-----` und `-----END PUBLIC KEY-----` (SubjectPublicKeyInfo PEM). Die Entschlüsselung in `prekey` verwendet `RSA/ECB/PKCS1Padding`. `getSHA256(int)` hasht die vierbytige Little-Endian-Ganzzahl und nicht deren Dezimaltext und gibt einen 64 Zeichen langen Hex-String in Kleinbuchstaben zurück. Der abgeleitete AES-Schlüssel hat daher 32 Byte (AES-256).
Die clientseitige Zufallszahl ist `Random.nextInt(8999) + 1000` (1000 bis 9998).

`SoftAP_NetWorkConfigManager.t` schreibt rohe JSON-Bytes direkt in den TCP-Ausgabestrom und leert danach den Puffer; es wird kein Längenpräfix, kein Zeilenumbruch und kein HTTP-Wrapper hinzugefügt. Die Empfangsschleife liest in einen 10.000-Byte-Puffer und gibt einen einzelnen Lesevorgang als UTF-8 dekodiert zurück, wenn die erneute Kodierung dieselbe Byteanzahl ergibt. Teilweise Lesevorgänge werden ersetzt statt akkumuliert. Der initiale Geräteinfo-Leser `s` hat dieselbe Schwachstelle bei den Grenzen. Folglich definiert die APK keine robuste TCP-Stream-Reassemblierung. Eine neue Implementierung benötigt inkrementelles JSON-Parsing, und Gerätetraces müssen klären, ob mehrere Nachrichten, eingebettete Terminatoren oder größere Antworten auftreten.

## Gaoda BLE: vom Backend ausgestellter Schlüssel, danach verschlüsseltes JSON
Die `PhilipsPairingCommunicationFragment.I0`, `iq1.x0` und `PhilipsPairingWifiListFragment` der App verweisen auf Gaoda-Objekte für erkannte Geräte.
`af.o` instanziiert `gz0`, die `IViewMode`-Implementierung, die für deren BLE-Verbindungen verwendet wird. Diese stellen die eigentliche Integration mit der locklib-Schicht her.

`BleLockCharacteristics.<clinit>` definiert:

| Rolle | UUID |
| --- | --- |
| Dienst | `00000922-0000-1000-8000-00805f9b34fb` |
| Benachrichtigung | `0000fed6-0000-1000-8000-00805f9b34fb` |
| Log schreiben | `0000fff1-0000-1000-8000-00805f9b34fb` |
| Log lesen | `0000fff2-0000-1000-8000-00805f9b34fb` |
| Log lesen | `0000fff2-0000-1000-8000-00805f9b34fb` |

`af.l` extrahiert Modell-ID, MAC und den Device-Random aus dessen Discovery-Datensatz und ruft anschließend `HttpRequestManager.postDeviceVerifyUrl` mit dem Cipher-Wert des Geräts auf. Diese Methode sendet die JSON-Felder `modelid`, `mac`, `random`, `cipher` an die konfigurierte Geräteverifizierungs-URL.
`af$e.onSuccess` parst `DeviceBleKeyBean.data.ble_key` und speichert es in `af.d`. Dabei handelt es sich um einen vom Backend ausgestellten Schlüssel und nicht um die CoAP-Konstante `JiangPan`.

Wenn das Discovery-Optionsbit `0x20` gesetzt ist, sendet dieser Callback:

```json
{"type":"ssid","rssi":-75,"meta":{"message":"scan ssid","code":200}}
```

`af.v` verschlüsselt dieses JSON mit `AESUtil.encryptFog(ble_key, jsonBytes)` und leitet es an `IViewMode.writejson` weiter. `af.x` wendet dieselbe Verschlüsselung auf das JSON für die WLAN-Provisionierung an. Der Empfangs-Handler `ye.i` unterscheidet die Antworten `cipher`, `ssid` und `config` und meldet die Ergebnisse der WLAN- und Kopplungsvorgänge.

Das Gaoda-BLE-Framing wird von `mi.a` implementiert, aufgerufen von `ye.k/h` mit einer Nutzlastkapazität von **200**. Es ist vom FF-/Längen-Framing von DA getrennt:

| Erstes Byte | Bedeutung | Folgende Bytes |
| --- | --- | --- |
| `02` | Vollständiges Einzelpaket | Bis zu 200 Nutzdaten-Bytes |
| `82` | Mittleres Fragment | 200 Nutzlast-Bytes |
| `C2` | Letztes Fragment | Verbleibende Nutzdaten-Bytes |
| `C2` | Letztes Fragment | Verbleibende Nutzdaten-Bytes |

Bei einer Payload-Länge größer als 200 gibt `mi.a` `floor(length / 200) + 1` Fragmente aus. Ein exaktes Vielfaches endet daher mit einem leeren `C2`-Fragment. Lassen Sie dieses beim Nachbauen dieses Encoders nicht stillschweigend weg. Beispielsweise ergeben 400 Bytes `42 + 200`, `82 + 200` und anschließend nur `C2`. Es gibt keine Sequenznummern und keine Bytes für die Gesamtlänge.
`ye.b` entfernt das erste Byte, setzt seinen Puffer bei `42` zurück, hängt bei `82` an, hängt bei `C2` an und parst; `02` wird direkt geparst. Unbekannte Header werden ignoriert. Dieser Parser prüft die Reihenfolge der Fragmente nicht.

`ye.i` dekodiert die resultierenden Bytes direkt als UTF-8-JSON; dieser Empfangspfad ruft keine AES-Entschlüsselung auf. Mit `af.v/x` verschlüsselte Anfragen sind daher kein Beleg dafür, dass alle Antworten verschlüsselt sind. Der tatsächliche Antwort-Parser akzeptiert `cipher`, `ssid` und `config` sowie die diagnostischen Formen `msgtype`/Message-Formen. Die genaue Auflösung der Verifizierungs-URL und die vollständige Autorisierungsabfolge sind weiterhin offen. Das Geräteverhalten bei fehlerhaften, umsortierten oder fehlenden Fragmenten wurde nicht getestet.

Der `gz0.c` CLI/Log-Callback verwendet den festen Diagnose-AES-Schlüssel `1551F7B9A135714B737A588726442228`. `AESUtil.encryptFog` dekodiert diese 32 Zeichen hexadezimal zu 16 Schlüsselbytes (AES-128); der IV besteht aus 16 Nullbytes.
Bei einem eingehenden 17-Byte-CLI-Paket, dessen erstes Byte `0x02` ist, entfernt dieser Callback das erste Byte, verschlüsselt die verbleibenden 16 Bytes und übergibt das Ergebnis an `gz0.writeCli`. Dies ist eine gemeinsam genutzte Protokollkonstante der APK und kein Konto- oder Sitzungsnachweis. Ihr nachgewiesener Geltungsbereich ist der Diagnose-Handshake für CLI/Log; sie belegt weder einen Provisionierungsschlüssel noch einen gewöhnlichen Steuerschlüssel für den Luftreiniger.

## Grenze: Lokale DA-Steuerung ist nicht eingerichtet
Das DA SDK enthält `LocalControllableDevice.getLocalControlInfo` und eine `LocalControlInfo`-Datenklasse, die MAC-Adresse und Geräte-ID enthält. `Device.getLocalControlInfo` erstellt dieses Objekt. Dabei handelt es sich um Metadaten, nicht um einen Nachweis für einen lauschenden LAN-Port, einen Schlüsselaustausch oder einen nutzbaren Steuerungsclient. Bei diesem Durchgang wurde in den drei DEX-Dateien kein Aufrufer von `LocalControllableDevice.getLocalControlInfo` gefunden.

Die oben beschriebenen, bewährten lokalen DA-Verbindungen führen Onboarding-, Informations- und Provisioning-Status-Operationen aus. Sie stellen keine gewöhnliche Fan-/Power-Steuerung nach dem Onboarding über BLE, SoftAP oder LAN her. Der Remote-MQTT-Pfad der App ist separat in [Geräteverbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md) dokumentiert.

Vor der Implementierung sind bereinigte Hardware-Traces für die ausgewählte Produktfamilie, die Sicherheitsversion, die Discovery-Datensätze, die Sitzungsaushandlung und einen vollständigen Provisionierungsvorgang zu beschaffen. Eine Auswahlregel je Modell, die Gültigkeitsdauer und Rotation von Zertifikaten, das Verhalten bei der Kontoautorisierung, die Firmware-Unterstützung sowie die langfristige Konnektivität sind noch nicht verifiziert.
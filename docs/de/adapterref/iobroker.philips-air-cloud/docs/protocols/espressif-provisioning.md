---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md
title: Espressif-Provisionierung: Wire-Referenz
hash: nJx5HQUkKIhSBLa9zB6D/4oSEHWZcDXxmsgMxqEYo/4=
---
# Espressif-Provisioning-Wire-Referenz

Begleitdokument zu [Onboarding-Verbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md). Die Grundlage ist dieselbe mitgelieferte APK, die in [Geräteverbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md) identifiziert wurde und am 2026-10-26 statisch untersucht wurde. Dies sind rekonstruierte Wire-Verträge und APK-Verhalten, keine Aussage über verifizierte Hardware-Kompatibilität.

## Kodierung und Endpunkte

`proto-ver` tauscht Versions- und Fähigkeits-JSON aus. `ESPDevice$14` sendet ASCII `ESP` über den Transport. `ESPDevice.initSession` liest `prov.ver` und `prov.sec_ver` aus dem zurückgegebenen JSON. Letzteres wählt das Sicherheitsschema 0, 1 oder 2, wie in der Onboarding-Referenz beschrieben.

`prov-session` tauscht **unverschlüsselte Protobuf-Session-Envelopes** aus. Eingebettete Verifikationsfelder können selbst verschlüsselte Bytes enthalten. Nach dem Aufbau der Session werden `prov-config`, `prov-scan` und Philips-`da-iot-service`-Anfragen über `Session.sendDataToDevice` und dessen Sicherheits-Cipher geleitet. `Session$2.onSuccess` entschlüsselt Antworten vor dem Parsen. Um `prov-session`, `prov-config` oder `prov-scan` gibt es keinen Philips-FF/Längen-Chunk-Header. Dieser Header gehört nur zum benutzerdefinierten Philips-Endpunkt.

Die folgenden Tabellen beschreiben jedes Feld in den generierten APK-Nachrichten. Notation: `number name:type`; `bytes` und verschachtelte Nachrichten verwenden den Protobuf-Wire-Typ 2. `string` ist UTF-8 mit Wire-Typ 2, Enums, Bools und Ganzzahlen verwenden Wire-Typ 0. Negatives `int32` verwendet die normale Protobuf-Varint-Kodierung, nicht Zigzag. Nicht aufgeführte Felder sind in diesen Nachrichtendeskriptoren nicht definiert. Gewöhnliche Proto3-Standardwerte können weggelassen werden. Ein explizit gewählter leerer Befehl hat dennoch ein längenbegrenztes Tag mit der Länge null.

## Session-Protobufs

Generierte Klassennamen verwenden `espressif.<family>$<message>`.

| Klasse                | Felder                                                                                                                  |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `Session$SessionData` | `2 sec_ver:SecScheme`; Oneof `10 sec0:Sec0Payload`, `11 sec1:Sec1Payload`, `12 sec2:Sec2Payload`                        |
| `Sec0$Sec0Payload`    | `1 msg:Sec0Msg`; Oneof `20 sc:S0SessionCmd`, `21 sr:S0SessionResp`                                                      |
| `Sec0$S0SessionCmd`   | Leer                                                                                                                    |
| `Sec0$S0SessionResp`  | `1 status:Status`                                                                                                       |
| `Sec1$Sec1Payload`    | `1 msg:Sec1Msg`; Oneof `20 sc0:SessionCmd0`, `21 sr0:SessionResp0`, `22 sc1:SessionCmd1`, `23 sr1:SessionResp1`         |
| `Sec1$SessionCmd0`    | `1 client_pubkey:bytes`                                                                                                 |
| `Sec1$SessionResp0`   | `1 status:Status`, `2 device_pubkey:bytes`, `3 device_random:bytes`                                                     |
| `Sec1$SessionCmd1`    | `2 client_verify_data:bytes`                                                                                            |
| `Sec1$SessionResp1`   | `1 status:Status`, `3 device_verify_data:bytes`                                                                         |
| `Sec2$Sec2Payload`    | `1 msg:Sec2Msg`; Oneof `20 sc0:S2SessionCmd0`, `21 sr0:S2SessionResp0`, `22 sc1:S2SessionCmd1`, `23 sr1:S2SessionResp1` |
| `Sec2$S2SessionCmd0`  | `1 client_username:bytes`, `2 client_pubkey:bytes`                                                                      |
| `Sec2$S2SessionResp0` | `1 status:Status`, `2 device_pubkey:bytes`, `3 device_salt:bytes`                                                       |
| `Sec2$S2SessionCmd1`  | `1 client_proof:bytes`                                                                                                  |
| `Sec2$S2SessionResp1` | `1 status:Status`, `2 device_proof:bytes`, `3 device_nonce:bytes`                                                       |

| Enum / APK-Klasse | Numerische Werte                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| SecScheme / `i92` | 0 SecScheme0, 1 SecScheme1, 2 SecScheme2                                                                                              |
| Sec0Msg / `j62`   | 0 S0\_Session\_Command, 1 S0\_Session\_Response                                                                                       |
| Sec1Msg / `l62`   | 0 Session\_Command0, 1 Session\_Response0, 2 Session\_Command1, 3 Session\_Response1                                                  |
| Sec2Msg / `n62`   | 0 S2Session\_Command0, 1 S2Session\_Response0, 2 S2Session\_Command1, 3 S2Session\_Response1                                          |
| Status / `ir`     | 0 Success, 1 InvalidSecScheme, 2 InvalidProto, 3 TooManySessions, 4 InvalidArgument, 5 InternalError, 6 CryptoError, 7 InvalidSession |

Security0 sendet SecScheme0/Sec0Payload/sc, empfängt sr und lässt danach die Anwendungsbytes unverändert. Synthetische vollständige Anfrage: `52 03 A2 01 00` (Schema- und Nachrichten-Enums sind ihre Null-Standardwerte).

## Security1-Handshake und Cipher-Reihenfolge

Grundlage: `Security1.getStep0Request/getStep1Request`, `processStep0Response/processStep1Response`, `encrypt/decrypt` und `lw2`.

1. Erzeugen Sie einen neuen 32-Byte-Curve25519-Privatschlüssel `a` und den zugehörigen öffentlichen Schlüssel `A`. Senden Sie SessionData `sec_ver=1`, `sec1.msg=0`, `sec1.sc0.client_pubkey=A`.
2. Empfangen Sie `sec1.sr0.device_pubkey=B` und `device_random=IV`. Beide öffentlichen Schlüssel liegen in der rohen 32-Byte-Curve25519-Darstellung vor, nicht als PEM oder Hex. Berechnen Sie `shared = X25519(a, B)`.
3. Ist der Proof of Possession nicht leer, ersetzen Sie `shared` durch `shared XOR SHA256(proofOfPossession.getBytes())`. Die Standard-Zeichenkodierung von Android wird von diesem Konstruktor verwendet. Ein leerer Proof fügt weder einen Hash aus lauter Nullen noch einen Hash aus einem leeren String hinzu.
4. Initialisieren Sie **einen einzigen** AES-256-CTR-Cipher mit diesem 32-Byte-Schlüssel und dem Zufallswert des Geräts als IV (`AES/CTR/NoPadding`, Verschlüsselungsmodus). Verschlüsseln Sie `B` mit `cipher.update`: Diese 32 Bytes sind `client_verify_data`.
5. Senden Sie SessionData `sec_ver=1`, `sec1.msg=2`, `sec1.sc1.client_verify_data=<ciphertext>`.
6. Empfangen Sie `sec1.sr1.device_verify_data`, leiten Sie es durch den nächsten `update` desselben Ciphers und prüfen Sie die Gleichheit mit `A`.
7. Verwenden Sie weiterhin **denselben fortlaufenden CTR-Stream** für die Verschlüsselung von Anwendungsanfragen und die Entschlüsselung von Antworten in der tatsächlichen Austauschreihenfolge. Keine der beiden Methoden initialisiert den Cipher neu oder stellt ein neues IV voran.

`Session.init` sendet rekursiv die Ausgabe von `getNextRequestInSession` an `prov-session`. Eine Null-Folgeanfrage bedeutet, dass der Aufbau abgeschlossen ist. Der Code teilt sich den Cipher über beide Richtungen. Unabhängige Sende- und Empfangszähler, die bei der ersten Anwendungsnachricht oder bei parallelen Anfragen zurückgesetzt werden, würden diesen Client daher nicht nachbilden.

Die Hilfsfunktion für den privaten Schlüssel setzt den Skalar für X25519 per Clamping und verwendet den Basispunkt 9. Gemeinsamer Schlüssel und IV werden zur Laufzeit festgelegt; in diesem Pfad gibt es keinen festen AES-Schlüssel für Security1. Die Weitergabe von Authentifizierungsfehlern muss unabhängig überprüft werden: Einige Parse- und Kryptografie-Ausnahmen im untersuchten SDK werden protokolliert, statt konsistent weitergegeben zu werden.

## Security2: SRP und GCM in der Umsetzung dieser APK

Belege: `Security2`, `SRP6ClientSession.step2_for_client_evidence`, `XRoutineWithUserIdentity`, `ClientSRP6Routines`, `SRP6Routines`, `BigIntegerUtils` und `SRP6CryptoParams`.

1. Der Konstruktor ruft SRP `step1(username, password)` auf; das Passwort ist der konfigurierte Besitznachweis. SRP verwendet die 3072-Bit-Gruppe, den Generator **5** und SHA-512.
2. Gesendet werden `sec_ver=2`, `sec2.msg=0`, `sc0.client_username=username.getBytes()` und `sc0.client_pubkey=A`, wobei `A=g^a mod N`.
3. Empfangen werden `sr0.device_pubkey=B` und `device_salt`. Validierung von `B mod N != 0`; Ableitung des gemeinsamen SRP-Schlüssels und des Client-Beweises `M1`.
4. Gesendet werden `sec2.msg=2`, `sc1.client_proof=M1`.
5. Empfangen werden `sr1.device_proof=M2` und `device_nonce`. `step3` vergleicht den Server-Beweis; der AES-Schlüssel wird zu den ersten 32 Bytes des vorzeichenlos serialisierten gemeinsamen SRP-Schlüssels `K`.

Exakte Byte-Arithmetik, die von den Standardroutinen verwendet wird:

```text
H = SHA512
U(n) = unsigned big-endian integer bytes without leading zero bytes
PAD(n) = U(n) left-padded with zeroes to 384 bytes
I = UTF-8 username; P = UTF-8 password
s = U(unsigned_integer(device_salt))
k = unsigned_integer(H(PAD(N) || PAD(g)))
u = unsigned_integer(H(PAD(A) || PAD(B)))
x = unsigned_integer(H(s || H(I || ASCII(":") || P)))
S = (B - k * g^x)^(a + u*x) mod N
K = unsigned_integer(H(U(S)))
M1 = H((H(U(N)) XOR H(PAD(g))) || H(I) || s || U(A) || U(B) || U(K))
M2 = H(U(A) || U(unsigned_integer(M1)) || U(K))
```

Der Client überträgt die Beweise nach der Serialisierung als vorzeichenlose Ganzzahlen, daher kann ein führendes Null-Byte des Hashs verloren gehen. Ebenso wird das Salt in diesem Pfad in eine vorzeichenlose Ganzzahl umgewandelt und erneut serialisiert. Diese Details sind wichtig, wenn eine generische SRP-Implementierung ausgewählt wird. `N` ist der 3072-Bit-Modulus, der in `SRP6CryptoParams.N_3072` eingebettet ist und unten wiedergegeben wird.

```text
FFFFFFFFFFFFFFFFC90FDAA22168C234C4C6628B80DC1CD129024E088A67CC74
020BBEA63B139B22514A08798E3404DDEF9519B3CD3A431B302B0A6DF25F1437
4FE1356D6D51C245E485B576625E7EC6F44C42E9A637ED6B0BFF5CB6F406B7ED
EE386BFB5A899FA5AE9F24117C4B1FE649286651ECE45B3DC2007CB8A163BF05
98DA48361C55D39A69163FA8FD24CF5F83655D23DCA3AD961C62F356208552BB
9ED529077096966D670C354E4ABC9804F1746C08CA18217C32905E462E36CE3B
E39E772C180E86039B2783A2EC07A28FB5C55DF06F4C52C9DE2BCBF695581718
3995497CEA956AE515D2261898FA051015728E5A8AAAC42DAD33170D04507A33
A85521ABDF1CBA64ECFB850458DBEF0A8AEA71575D060C7DB3970F85A6E1E4C7
ABF5AE8CDB0933D71E8C94E04A25619DCEE3D2261AD2EE6BF12FFA06D98A0864
D87602733EC86A64521F2B18177B200CBBE117577A615D6C770988C0BAD946E2
08E24FA074E5AB3143DB5BFCE0FD108E4B82D120A93AD2CAFFFFFFFFFFFFFFFF
```

Für jede Verschlüsselungs- bzw. Entschlüsselungsoperation der Anwendung erstellt `Security2` einen AES-Schlüssel aus diesen ersten 32 Bytes und einen `IvParameterSpec` aus dem gespeicherten `device_nonce`, initialisiert `AES/GCM/NoPadding` neu und ruft dann `doFinal` auf. Die Methode enthält **keine Nonce-Erhöhung, kein übertragenes Nonce-Präfix, keine AAD und keine explizite Einstellung der Tag-Länge**. Sie gibt die GCM-Ausgabe des Providers unverändert zurück; bei der Entschlüsselung wird diese Ausgabe unverändert an `doFinal` übergeben. Tag-Länge, Akzeptanz des Nonce und die Frage, ob reale Geräte genau diesen Zweig unterstützen, sind auf Android-Provider-Seite noch nicht verifiziert. Ein abgeleitetes Nonce-Zähler-Protokoll darf nicht als Ersatz eingesetzt werden, und dieses APK-Verhalten darf nicht als empfohlenes Verschlüsselungsdesign beschrieben werden.

## Wi-Fi-Konfigurations-Protobufs

| Klasse                             | Felder                                                                                                                                                                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `WifiConfig$WiFiConfigPayload`     | `1 msg:ConfigMsg`; Oneof `10 cmd_get_status:CmdGetStatus`, `11 resp_get_status:RespGetStatus`, `12 cmd_set_config:CmdSetConfig`, `13 resp_set_config:RespSetConfig`, `14 cmd_apply_config:CmdApplyConfig`, `15 resp_apply_config:RespApplyConfig` |
| `WifiConfig$CmdGetStatus`          | Leer                                                                                                                                                                                                                                              |
| `WifiConfig$CmdSetConfig`          | `1 ssid:bytes`, `2 passphrase:bytes`, `3 bssid:bytes`, `4 channel:int32`                                                                                                                                                                          |
| `WifiConfig$CmdApplyConfig`        | Leer                                                                                                                                                                                                                                              |
| `WifiConfig$RespSetConfig`         | `1 status:Status`                                                                                                                                                                                                                                 |
| `WifiConfig$RespApplyConfig`       | `1 status:Status`                                                                                                                                                                                                                                 |
| `WifiConfig$RespGetStatus`         | `1 status:Status`, `2 sta_state:WifiStationState`; Oneof `10 fail_reason:WifiConnectFailedReason`, `11 connected:WifiConnectedState`                                                                                                              |
| `WifiConstants$WifiConnectedState` | `1 ip4_addr:string`, `2 auth_mode:WifiAuthMode`, `3 ssid:bytes`, `4 bssid:bytes`, `5 channel:int32`                                                                                                                                               |

| Enum / APK-Klasse               | Numerische Werte                                                                                                              |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| ConfigMsg / `at2`               | 0 TypeCmdGetStatus, 1 TypeRespGetStatus, 2 TypeCmdSetConfig, 3 TypeRespSetConfig, 4 TypeCmdApplyConfig, 5 TypeRespApplyConfig |
| WifiStationState / `ft2`        | 0 Connected, 1 Connecting, 2 Disconnected, 3 ConnectionFailed                                                                 |
| WifiConnectFailedReason / `et2` | 0 AuthError, 1 NetworkNotFound                                                                                                |
| WifiAuthMode / `dt2`            | 0 Open, 1 WEP, 2 WPA\_PSK, 3 WPA2\_PSK, 4 WPA\_WPA2\_PSK, 5 WPA2\_ENTERPRISE, 6 WPA3\_PSK, 7 WPA2\_WPA3\_PSK                  |

`ESPDevice.sendWiFiConfig` erstellt die Set-Config-Anfrage aus den SSID- und Passwort-Bytes; anschließend wendet `applyWiFiConfig` sie an, und `pollForWifiConnectionStatus` fragt den Status ab. Synthetischer Anwendungsklartext: Get-Status `52 00`; Apply-Config `08 04 72 00`. Diese Bytes müssen vor dem Transportaufruf `prov-config` durch die gewählte Session-Chiffre laufen. Dass die Philips-Oberfläche BSSID- und Kanalangaben liefert, lässt sich aus den zusätzlichen Feldern des Schemas nicht ableiten.

## Wi-Fi-Scan-Protobufs

| Klasse                     | Felder                                                                                                                                                                                                                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `WifiScan$WiFiScanPayload` | `1 msg:ScanMsg`, `2 status:Status`; Oneof `10 cmd_scan_start:CmdScanStart`, `11 resp_scan_start:RespScanStart`, `12 cmd_scan_status:CmdScanStatus`, `13 resp_scan_status:RespScanStatus`, `14 cmd_scan_result:CmdScanResult`, `15 resp_scan_result:RespScanResult` |
| `WifiScan$CmdScanStart`    | `1 blocking:bool`, `2 passive:bool`, `3 group_channels:uint32`, `4 period_ms:uint32`                                                                                                                                                                               |
| `WifiScan$RespScanStart`   | Leer                                                                                                                                                                                                                                                               |
| `WifiScan$CmdScanStatus`   | Leer                                                                                                                                                                                                                                                               |
| `WifiScan$RespScanStatus`  | `1 scan_finished:bool`, `2 result_count:uint32`                                                                                                                                                                                                                    |
| `WifiScan$CmdScanResult`   | `1 start_index:uint32`, `2 count:uint32`                                                                                                                                                                                                                           |
| `WifiScan$RespScanResult`  | `1 entries:repeated_WiFiScanResult`                                                                                                                                                                                                                                |
| `WifiScan$WiFiScanResult`  | `1 ssid:bytes`, `2 channel:uint32`, `3 rssi:int32`, `4 bssid:bytes`, `5 auth:WifiAuthMode`                                                                                                                                                                         |

ScanMsg / APK `ht2`: 0 TypeCmdScanStart, 1 TypeRespScanStart, 2 TypeCmdScanStatus, 3 TypeRespScanStatus, 4 TypeCmdScanResult, 5 TypeRespScanResult. Status- und Authentifizierungs-Enums sind oben gemeinsam aufgeführt.

`ESPDevice.startNetworkScan`, `getFullWiFiList`, `getWiFiScanList` und ihre Antwort-Callbacks implementieren das Start-, Status- und Ergebnis-Paging über `prov-scan`. Synthetischer Klartext für die Statusabfrage: `08 02 62 00`. In dieser Analyse wurden kein Live-Scan, kein Edge Case bei Locale- oder SSID-Kodierung, kein SRP-Testvektor und kein Vergleich mit dem Crypto-Provider von Android ausgeführt.
---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md
title: DA IoT REST API und Geräteidentität
hash: FTF2USL/NWIZNBk6nm3YMz6Lb0SNH/13hqoX1yJFR+w=
---
# DA IoT REST API und Geräteidentität

Statische API-Übersicht aus der APK, die unter [Quellen und Belege](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence) beschrieben ist, geprüft am 2026-10-26. Es wurden keine Anfragen gesendet. Dabei handelt es sich um Anfrage-Builder und Antwortmodelle des SDK, nicht um einen öffentlichen Dienstvertrag oder verifizierte Serverantworten. Authentifizierung, Umgebungsauswahl und MQTT sind unter [Cloud-Verbindungen](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md) beschrieben; die lokale Bereitstellung ist unter [Onboarding](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md) dokumentiert.

## Anfragekonventionen

Alle Pfade unten werden an `FusionConfiguration.getArchPlatformBaseUrl...` angehängt:

```text
https://<configured platform REST host>/api/<tenant>
```

Die Produktionseingaben in diesem Artefakt sind `prod.eu-da.iot.versuni.com` und Mandant `da`; die dynamische Konfiguration kann die Hosts ersetzen. Verwenden Sie das tatsächliche Ergebnis dieser Konfiguration, statt einen Host aus einem Modell abzuleiten. `ClientAuthenticationInterceptor` signiert Anfragen mit dem Zugriffstoken des Kontos. Die Wiederherstellung der Authentifizierung ist in der Cloud-Referenz beschrieben.

`IoTServiceClient` erstellt Pfadkomponenten mit `HttpUrl.Builder.addPathSegment` und Abfrageparameter mit `addQueryParameter`: Kodieren Sie jeden Wert, statt unmaskierte IDs oder Codes zu verketten. JSON-Bodies verwenden `StringKt.toRequestBodyWithJsonMediaType`; Operationen, die unten als „empty POST“ bezeichnet werden, verwenden `RequestKt.EMPTY_REQUEST`. DELETE-Operationen verwenden den standardmäßigen leeren DELETE-Body von OkHttp. Der genaue Medientyp der leeren Anfrage ist hier nicht festgelegt.

Methodenverweise lassen das von Kotlin generierte Namenssuffix weg. Alle API-Methoden in den Endpunkt-Tabellen gehören zu `com.philips.cl.daconnect.iot.IoTServiceClient`, `classes2.dex`, sofern keine andere Quelle genannt ist. Die Antwort-Feldnamen unten wurden anhand der DEX-Gson-`SerializedName`-Annotationen geprüft und nicht aus Java-Getter-Namen abgeleitet.

## Bereits gekoppelte Geräte ermitteln

| Verfahren            | Anfrage                                                       | Vom SDK dekodiertes Ergebnis                               |
| -------------------- | ------------------------------------------------------------- | ---------------------------------------------------------- |
| `getUserDevices`     | `GET user/self/device`                                        | Oberste Ebene ist ein Array aus `DeviceResponse`           |
| `getDevicesFromHome` | `GET home/{homeId}/device`                                    | Geräteliste                                                |
| `updateDevice`       | `PATCH device/{deviceId}` mit `{"friendlyName":"<name>"}`      | Abschluss                                                  |
| `deleteDevice`       | `DELETE device/{deviceId}?option=confirm` oder `option=force` | Abschluss; veröffentlicht `DeviceDeletedEvent` nach Erfolg |
| `getDeviceUsers`     | `GET device/{deviceId}/users`                                 | Gerätebenutzer                                             |
| `updateDeviceUser`   | `PATCH device/{deviceId}/users/{userId}`                      | Mitglieds-Update-Body unten                                |
| `removeDeviceUser`   | `DELETE device/{deviceId}/users/{userId}`                     | Abschluss                                                  |

`getUserDevices -> IoTServiceClient$m0 -> iot.u$b.onResponse` parst `DeviceResponse[]` direkt; in diesem Decoder gibt es keinen `data`-Wrapper. Ein synthetisches Beispiel mit ausschließlich Platzhalterwerten:

```json
[
  {
    "id": "<platform-device-id>",
    "homeId": "<home-id>",
    "localCredentials": "<private-runtime-value>",
    "macAddress": "<device-mac>",
    "thingName": "<mqtt-thing-name>",
    "ctn": "<model-ctn>",
    "friendlyName": "<user-name>",
    "isOwner": true,
    "role": "OWNER"
  }
]
```

| Feld               | Dekodierter Typ und Verwendung                                             |
| ------------------ | -------------------------------------------------------------------------- |
| `id`               | String; Plattform `DeviceId`, verwendet in REST-Gerätepfaden               |
| `homeId`           | Nullable String; abgebildet auf optionales `HomeId`                        |
| `thingName`        | String; separates `ThingName`, verwendet in MQTT-Topics                    |
| `localCredentials` | String im Antwortmodell; privates Material, kein festes Protokollgeheimnis |
| `macAddress`       | String; verfügbar für lokale Steuerungsinformationen                       |
| `ctn`              | String; Modell- bzw. Produktkennung                                        |
| `friendlyName`     | String; vom Benutzer vergebener Gerätename                                 |
| `isOwner`          | Boolean im Netzwerk-Antwortmodell                                          |
| `role`             | Serialisiertes Enum `OWNER` oder `USER`; wird vom Domain-Mapper verwendet  |

`iot.mappers.h.toDomainModel` ordnet `id` und `thingName` unabhängig voneinander zu. Zum Erstellen des Domain-`Device.myMemberRole` verwendet es `role`, nicht `isOwner`. `Device.getRemoteControlInfo` behält beide Kennungen bei; REST-Shadow-Lesevorgänge verwenden `deviceId`, MQTT verwendet `thingName`. `Device.getLocalControlInfo` verwendet Geräte-ID und MAC. Ersetzen Sie keine der beiden Remote-Kennungen durch CTN, MAC, Einladungs-ID oder Pairing-Claim-ID.

Beide `device(...)`-Überladungen durchsuchen das Ergebnis von `getUserDevices` lokal mit `mapOptional`; sie belegen keinen eigenen `GET device/{id}`-Detail-Endpunkt. `device(LocalDeviceInfo)`, `canControlDevice` und `isOwner` bauen auf der Geräteabfrage und den Rolleninformationen auf.

## Bereitstellung und Kontokopplung

| Verfahren                         | Anfrage                                                                     | Dekodierte Antwort                     |
| --------------------------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| `getDeviceProvisionConfiguration` | `GET provision-configuration/{model}`                                       | `DeviceProvisionConfigurationResponse` |
| `createTemporaryProvisionClaim`   | Leeres `POST provisioning-templates/{templateName}/provisioning-claim`      | `TemporaryProvisionClaimResponse`      |
| `createPairingClaim`              | `POST user/self/pairing-claim`, `{"claimCertificateId":"<certificate-id>"}` | `PairingClaimResponse`                 |
| `getPairingClaimState`            | `GET user/self/pairing-claim/{claimId}`                                     | `PairingClaimStateResponse`            |

Felder der Bereitstellungskonfiguration:

```json
{
  "defaultWifiProvisionType": "BLE",
  "minFirmwareVersion": "<minimum-version>",
  "provisionTemplateName": "<template>",
  "provisionType": "CLAIM",
  "supportedWifiProvisionTypeDetails": {
    "ap": {"searchConfig": {"ssidPrefix": "<prefix>"}},
    "ble": {"searchConfig": {"namePrefix": "<prefix>"}}
  }
}
```

Dies ist eine Felderläuterung, keine Aussage, dass für jedes Gerät beide Übertragungswege zurückgegeben werden. Serialisierte Enums sind `AP` / `BLE` sowie `CLAIM` / `TRUSTED_USER`. Das BLE-Feld im Wire-Format heißt im Singular `namePrefix`; der Mapper `iot.mappers.a` verpackt es in eine Domain-Liste `namePrefixes`. Senden Sie den Feldnamen der Domain-Liste nicht an die API.

Form der Antwort für das temporäre Zertifikat:

```json
{
  "certificateId": "<id>",
  "certificatePem": "<certificate-pem>",
  "expiration": 0,
  "keyPair": {"PrivateKey": "<private-key-pem>", "PublicKey": "<public-key-pem>"}
}
```

`expiration` wird als `BigDecimal` dekodiert; die Zeiteinheit geht aus diesem Modell nicht hervor. `PrivateKey` und `PublicKey` beginnen mit einem Großbuchstaben. Zertifikats- und Schlüsselwerte sind Laufzeit-Zugangsdaten und dürfen niemals als Fixture-Literale oder in Logs erscheinen. Die [Onboarding-Referenz](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md) beschreibt, wie sie das Gerät erreichen.

Die Felder zum Anlegen einer Kopplung sind `id`, `thingName`, `status`. Die Felder des Kopplungsstatus sind `thingName`, `status`, `deviceId`; gehen Sie nicht davon aus, dass die Antwort auf den Claim bereits die plattforminterne Geräte-ID enthält. Die Statuswerte im Wire-Format lauten `PENDING`, `ACTIVE`, `FAILED`, `DELETED` (`StatusResponse`-Annotationen).

`pollActivePairingClaim` liest den Status sofort und wiederholt dies, solange `PENDING`, mit einer konstanten Verzögerung von drei Sekunden. Es wendet ein vom Aufrufer übergebenes Gesamt-Timeout an. `IoTServiceClient$s0` behandelt den Endstatus: `ACTIVE` gibt zurück; `FAILED` löst `CLOUD_PAIRING_CLAIM_FAILED` aus; `DELETED` löst `CLOUD_PAIRING_CLAIM_DELETED` aus; ein Timeout löst `CLOUD_PAIRING_CLAIM_ACTIVE_PAIRING_STATE_TIMEOUT` aus. Plattform-Anfragefehler werden auf `CLOUD_GET_PAIRING_CLAIM_STATUS_UPDATE_FAILED` abgebildet. `subscribeToActivePairingClaimState` verwirft das zurückgegebene Objekt; `subscribeToDeviceActive` extrahiert `deviceId` und schlägt mit `CLOUD_PAIRING_CLAIM_FAILED` fehl, wenn es fehlt. Diese Namen beschreiben REST-Polling, nicht ein MQTT-Abonnement.

Belege aus der Anwendung umfassen, dass `io.airmatters.philips.daconnect.PDAProvisioning` die Methoden zur Bereitstellungskonfiguration und zum temporären Claim aufruft; danach ruft dessen Worker `$f` `createPairingClaim` auf. Das Vorhandensein eines Bereitstellungs-Endpunkts allein beweist nicht, dass jedes Gerät diesen Bereitstellungstyp verwendet oder dass ein wiederholter Claim idempotent ist.

## Homes und Freigabe

| Verfahren                    | Anfrage                                  | Body/Query                        |
| ---------------------------- | ---------------------------------------- | --------------------------------- |
| `getUserHomes`               | `GET user/self/home`                     | Keiner                            |
| `createHome`                 | `POST user/self/home`                    | `HomeInfo` JSON                   |
| `updateHome`                 | `PUT home/{homeId}`                      | `HomeInfo` JSON                   |
| `deleteHome`                 | `DELETE home/{homeId}`                   | Keiner                            |
| `attachDeviceToHome`         | `POST home/{homeId}/device`              | `{"deviceId":"<device-id>"}`      |
| `detachDeviceFromHome`       | `DELETE home/{homeId}/device/{deviceId}` | Keiner                            |
| `getHomeMembers`             | `GET home/{homeId}/member`               | Keiner                            |
| `updateHomeMember`           | `PATCH home/{homeId}/member/{memberId}`  | JSON für Mitgliederaktualisierung |
| `deleteHomeMember`           | `DELETE home/{homeId}/member/{memberId}` | Keiner                            |
| `createHomeInvitation`       | `POST home/{homeId}/share`               | `{"nickname":"<nickname>"}`       |
| `getActiveHomeInvitations`   | `GET home/{homeId}/share`                | Keiner                            |
| `acceptHomeInvitation`       | Leer `POST home/{homeId}/member`         | Query `code`, `invitationId`      |
| `createDeviceInvitation`     | `POST device/{deviceId}/share`           | `{"nickname":"<nickname>"}`       |
| `getActiveDeviceInvitations` | `GET device/{deviceId}/share`            | Keiner                            |
| `acceptDeviceInvitation`     | Leer `POST device/{deviceId}/accept`     | Query `code`, `invitationId`      |

`HomeInfo` enthält `country`, `locale`, `name`, `timezone`, `nickname`. Es wird direkt mit Gson ohne Wrapper serialisiert. `HomeResponse` enthält `country`, `id`, `locale`, `name`, `timezone`, `isOwner`, `role`. `HomeInvitationResponse` enthält `id`, `code`, `homeId`, `nickname`, `expiresAt`; `DeviceInvitationResponse` verwendet `deviceId` anstelle von `homeId`. Beide Ablauffelder sind Java-`long`; Einheit und serverseitige Durchsetzung bleiben ungeprüft.

Die Felder der Mitgliederaktualisierung sind `nickname` und `role`; die Anfrage serialisiert `MemberUpdateParams` direkt. Die Anfrage verwendet das Domänen-Enum `ResourceMemberRole`, dessen deklarierte Konstanten `OWNER` und `USER` sind, ohne Feldumbenennungs-Annotationen. Bei standardmäßiger Gson-Enum-Serialisierung ergeben diese dieselben Großbuchstaben-Zeichenketten; ein eigener Enum-Adapter wurde hier nicht nachgewiesen. Der Bezeichner der Geräte-Benutzer-Antwort ist im JSON `userId`, obwohl das Java-Feld `id` heißt. Der Bezeichner des Home-Mitglieds ist im JSON `id`. Beide enthalten `name`, `nickname`, `isOwner`, `role`, `me`. Akzeptierte Ressourceneinladungen veröffentlichen `ResourceAcceptedEvent` nach Abschluss.

App-Aufrufe umfassen `q7.J -> createDeviceInvitation`, `DeviceShareDelegate.d` und `MujiDevActivity.D2 -> acceptDeviceInvitation` sowie `MujiDevActivity.L2 -> getActiveDeviceInvitations`. Home-Operationen bleiben im untersuchten Inventar direkter Aufrufer SDK-Funktionen. Diese Endpunkte können Eigentum, Mitgliedschaft oder Kontoressourcen ändern. Ihr Inventar ist ein statischer Beleg, keine Berechtigung, sie auszuführen. Die App-Nutzung muss pro Funktion festgestellt werden; das SDK enthält Funktionalität über den beobachteten Steuerungsablauf des Luftreinigers hinaus.

## Gerätepläne

| Verfahren                  | Anfrage                                          | Ergebnis      |
| -------------------------- | ------------------------------------------------ | ------------- |
| `getDeviceTaskSchedules`   | `GET device/{deviceId}/schedule`                 | Zeitplanliste |
| `createDeviceTaskSchedule` | `POST device/{deviceId}/schedule`                | Zeitplan      |
| `updateDeviceTaskSchedule` | `PUT device/{deviceId}/schedule/{scheduleId}`    | Abschluss     |
| `deleteDeviceTaskSchedule` | `DELETE device/{deviceId}/schedule/{scheduleId}` | Abschluss     |

Die Builder zum Erstellen und Aktualisieren (`iot.mappers.g`, `iot.mappers.x`) erzeugen dieselben Body-Schlüssel:

```json
{
  "friendlyName": "<schedule-name>",
  "startTime": "<schedule-time-string>",
  "configuration": {
    "runWhenOffline": false,
    "standbyTask": false,
    "enabled": true
  },
  "taskCommand": {"<model-property>": "<value>"},
  "portName": "<port>"
}
```

`TaskScheduleResponse` hat diese Felder plus `id`. Die Domänennamen im SDK unterscheiden sich: `name -> friendlyName`, `scheduledTime -> startTime`, `command -> taskCommand`. Entscheidend ist, dass `standbyTask = !requireWakeUp` in beiden Request-Mappern invertiert wird; der Response-Mapper kehrt diesen booleschen Wert wieder um. Ein fehlendes `portName` in der Antwort wird in `iot.mappers.x` standardmäßig auf `Control` gesetzt. Die API akzeptiert für `startTime` eine Zeichenkette; deren Grammatik, Zeitzonen- und Wiederholungssemantik werden durch diese Builder nicht festgelegt. Die Befehlszuordnung ist modellspezifisch, kein universeller D-Code-Vertrag. Die App-Klasse `br1` ruft alle vier Zeitplan-Operationen auf; diese werden von der App genutzt und sind nicht nur ungenutzte SDK-Methoden.

## Fähigkeiten, Migration und Hilfs-APIs

| Verfahren                       | Anfrage                                                                              | Body/Ergebnis                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `getDeviceCapabilities`         | `GET device/{deviceId}/capabilities?proposition={ctn}&version={hostFirmwareVersion}` | Der SDK-Decoder zielt auf einen JSON-String (`iot.l$b`); nehmen Sie kein einfaches Objektschema an |
| `getDeviceOTAJobs`              | `GET device/{deviceId}/jobs`                                                         | Modell der OTA-Jobs für Geräte                                                                     |
| `getDeviceMigration`            | `GET user/self/device-migration?ctn={ctn1}&ctn={ctn2}`                               | Wiederholter Query-Parameter, einer pro Eingabe-CTN                                                |
| `migrate`                       | `POST user/self/device-migration`                                                    | `DeviceMigrationRequest` unten                                                                     |
| `currentUser`                   | `GET user/self`                                                                      | Benutzermodell (`id`, `name`)                                                                      |
| `updateUser`                    | `PATCH user/self`                                                                    | `{"name":"<username>"}`; die Wire-Annotation benennt `username` um                                 |
| `convertTimeZone`               | `GET timezone/convert?inputtzFmt={format}&desttzFmt={format}&value={timezone}`       | Konvertierungsergebnis; Werte des Format-Enums erfordern eine separate Nachverfolgung              |
| `enableExternalControlService`  | `POST control/link/{deviceId}`                                                       | `{"skillId":"<id>","service":"<service>","ports":["<port-name>"]}`                                 |
| `disableExternalControlService` | `DELETE control/link/{deviceId}/{service}/{skillId}`                                 | Abschluss                                                                                          |

Der Migrations-Body hat genau die Felder `sourceAppId`, `deviceIds` (Array aus Plattform-ID-Strings), optional `homeId`. `iot.mappers.d` bildet `Application.appId` auf `sourceAppId` ab. Die Migrations-Antwortmodelle enthalten `application: {"appId":"<id>"}` und `devices` (Geräteantwortliste). Die Migrations-Leseanfrage fügt pro CTN einen Query-Parameter hinzu. Der Migrations-Schreib-Builder iteriert über eine leere CTN-Liste, daher fügt die untersuchte `migrate`-Methode keine CTN-Query-Parameter hinzu.

`DeviceOTAJobResponse` enthält `deviceId`, `jobs`; jedes `OTAJobResponse` enthält `executionNumber` (Ganzzahl), `jobId`, `lastUpdatedAt`, `queuedAt` (Strings). Dies stellt Job-Informationen bereit, nicht eine verifizierte API zum Auslösen eines Firmware-Updates. `ControlServiceRequest` serialisiert Port-Objekte als Liste ihrer `portName`-Strings, nicht als Property-Maps.

Die Application `aj1` ruft `updateDevice` und `convertTimeZone` auf; `mj1.F` ruft `getUserDevices` auf, `mj1.q` ruft `deleteDevice` auf, `mj1.s` ruft `currentUser` auf und `mj1$f.b` ruft `removeDeviceUser` auf. Die Endpunkte in diesem Abschnitt bleiben ansonsten SDK-Fähigkeiten, sofern kein konkreter App-Aufrufer nachvollzogen wurde. Setzen Sie die Verfügbarkeit im SDK nicht mit einer für AC0651 aktivierten Funktion, einem unterstützten Drittanbieter-Client oder einer einem bestimmten Konto erteilten Berechtigung gleich.

## Fehlerbehandlung und Grenze des unabhängigen Clients

Netzwerk-Antwortmodelle enthalten `ErrorResponse` mit einem Ganzzahl-Feld `code` und einem String-Feld `message`. `iot.u$b` unterscheidet Netzwerk-IO-Fehler (SDK-Code 1002, HTTP-Status -1), Parse-Ausnahmen (1001), fehlende Pflichtdaten (1000) sowie nicht erfolgreiche HTTP-Antworten, die von `CallKt.parseErrorResponse` geparst werden. Arrays durchlaufen dessen Array-Zweig; dies belegt nicht die Vollständigkeit der Elemente und begründet keinen serverseitigen Schema-Validator. Validieren Sie nicht vertrauenswürdige Antworten in einem neuen Client explizit.

Ein minimaler Client für ein bereits gekoppeltes Gerät benötigt Kontoauthentifizierung, dynamische Konfiguration, Geräteaufzählung, die Speicherung beider IDs, den Aufbau der MQTT-Signatur/Sitzung, modellspezifische Ports und sicheres Token-Refresh. Homes, Freigabe, Zeitplan-Schreibvorgänge, Löschung, Migration und Provisionierung sind eigenständige Fähigkeiten; keine davon ist allein zum Auslesen eines bereits gekoppelten Luftreinigers erforderlich.

Ungeklärt: Live-Antwort-Fixtures und Kontoberechtigungen; Paginierung/Ratenbegrenzungen; exakte Bytes leerer POST-Anfragen; Zeiteinheiten und Ablaufformat/Syntax; Format der Fähigkeitsinhalte über den String-Decoder hinaus; Idempotenz und Wiederholungssicherheit von Schreibvorgängen; Regeln zur Migrationsauswahl; Routing von Konto/Region zur Laufzeit; Firmware-Akzeptanz des Geräts. Aus dieser Bestandsaufnahme folgt keine Aussage zur Kompatibilität mit Laufzeitumgebung, Konto oder Gerät.

## Nachweise zur Reproduktion

Alle oben genannten benannten Klassen stammen aus `classes2.dex` der fixierten APK. Lokale Arbeitsartefakte, die nicht zu den Laufzeitabhängigkeiten des Protokolls gehören:

- `tmp/apk-onboarding-analysis/com_philips_cl_daconnect_iot_IoTServiceClient.txt`: vollständige Request-Builder und Polling.
- Dasselbe Verzeichnis, `com_philips_cl_daconnect_iot_response_*.txt`, `..._mappers_*.txt` sowie Disassemblierungen des Kerns `Device`: Modell-Zuordnung und Erstellung der Payloads.
- `tmp/apk-rest-analysis/schema.py` / `schema.txt`: Feldtypen sowie exakte Gson-Feld-/Enum-Annotationen, mit Androguard extrahiert.
- `tmp/apk-rest-analysis/callers.py` / `callers.txt`: direkte Aufrufe von `DaIoTServiceClient` von außerhalb des SDK über alle drei DEX-Dateien.

Die Validierung ist eine statische Gegenprüfung von Buildern, Annotationen, Decoder-Zielen und Aufrufern. Diese Artefakte enthalten keine mitgeschnittenen Konto-Token, keine Live-Geräteantworten und keine Ergebnisse von Anfragenausführungen.
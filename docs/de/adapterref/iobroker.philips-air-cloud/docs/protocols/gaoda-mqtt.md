---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md
title: Gaoda / MXCHIP Cloud-MQTT und lokales Routing
hash: PsDS2H8mZyS75ar/P5Sb500DINF1UBKuQ6f2RU0pm8s=
---
# Gaoda / MXCHIP Cloud-MQTT und lokales Routing
Statische Referenz für das Gaoda SDK in der bereitgestellten Philips-Android-APK. Der [Verbindungsübersicht](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence) dokumentiert den Artefaktnamen, den SHA-256-Wert und die Analysemethode. Dieses Dokument bezieht sich auf dieselbe APK und nicht auf eine andere SDK-Version. Es wurden keine App-Ausführung, keine Cloud-Anmeldung, kein Packet Capture und keine Gerätekommunikation durchgeführt. Namen wie `bn` sind releasespezifische DEX-Bezeichner.

## Geltungsbereich und Auswahl des Transports
Die App verfügt für ihren MXCHIP-Gerätepfad über einen kombinierten lokalen/Cloud-Transport. Dieser unterscheidet sich vom im [Übersicht](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md) beschriebenen Philips-DA-IoT-Remote-Client. Dass eine MQTT-Klasse vorhanden ist, bedeutet nicht, dass jedes Philips-Modell ihr zugeordnet ist.

Belege: `classes2.dex`, `e01.v2`, `bo`, `wv0`, `bn`, `qc2`.

```text
e01.v2():
    if deviceRecord.m:
        transport = qc2(context, deviceId)       # asset simulator
    else:
        transport = bo([
            wv0(context, deviceId, localHost, option),
            bn(deviceId)
        ])
```

`qc2` identifiziert sich als `Simulator` und lädt `simulator/<deviceId>` aus den Android-Assets. Es ist kein anderes Netzwerkprotokoll.

Der Zweig ohne Simulator verhält sich wie folgt:

| Methode | Beobachtetes Verhalten |
| --- | --- |
| `bo.a` | Hängt Callbacks an und startet beide untergeordneten Transporte. |
| `bo.i`, ohne verbundenes Kindelement | Fügt die Befehlszeichenfolge einer Liste im Arbeitsspeicher hinzu. |
| `bo$b.c` / `bo.q` | Bei einem Datenpunkt-Callback wird der Datenpunkt weitergeleitet und der erste Befehl in der Warteschlange erneut ausgeführt. |
| `bo.l` | Leitet lokale Adress- und Optionsaktualisierungen an untergeordnete Elemente weiter. |
| `bo.m` | Übergibt die MQTT-Host-Informationen an untergeordnete Elemente. |
| `bo.b` | Trennt die Callbacks und löst die Verbindung zu beiden Kindern. |
| `bo.b` | Entfernt die Callbacks und trennt beide Kinder. |

Dies betrifft die verbindungsbasierte Auswahl und Ausweichlogik. Der untersuchte Sender wiederholt einen einzelnen Befehl über MQTT nach einem lokalen Sendefehler nicht; er wählt stattdessen einen aktuell verbundenen Transportweg aus. Wenn Cloud und LAN gemeinsam gestartet werden, ist es außerdem falsch, die Cloud-Verbindung so zu beschreiben, als würde sie erst nach einem CoAP-Timeout beginnen.

## LAN-Seite des kombinierten Transports
Nachweise: `classes2.dex`, `wv0.a`, `wv0.e`, `wv0.i`, `wv0.l`, `wv0$b`; `classes.dex`, `com.gaoda.sdk.coap.FogCoap`.

`wv0.a()` benötigt einen nicht-null lokalen Host und den Verbindungszustand null. Es setzt den Zustand auf eins, erstellt `FogCoap(String.valueOf(option), deviceId, host)` und legt eine Beobachtung an. `wv0.e()` betrachtet das LAN nur dann als verfügbar, wenn sein interner Zustand zwei ist und Android ein verbundenes Netzwerk vom Typ eins (WLAN) meldet.
Befehle werden an `FogCoap.sendMessage` weitergeleitet. Änderungen am lokalen Host oder an relevanten Optionsinformationen beenden das alte CoAP-Objekt und starten die Verbindung erneut.

Die eigentlichen CoAP-Engines für unverschlüsseltes Klartext, für die legacy-verschlüsselte Variante und für die Variante mit ausgehandeltem Geheimnis werden innerhalb von `FogCoap` ausgewählt, wie in [Übersicht](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md) dokumentiert.
Der kombinierte Transport selbst führt keine vierte CoAP-Verschlüsselung ein.

## Broker-Informationen und Cloud-Einrichtung
Belege: `classes.dex`, Konstruktoren `com.gaoda.sdk.mqtt.MxMqttClient`, `MxMqttClient$d.run`; `classes2.dex`, `f71.<init>`, `bn.m`, `bn.s`.

`f71` erweitert `com.gaoda.sdk.bean.mqtt.HostBean`. Sein JSON-Konstruktor lautet:

```json
{
  "device_id": "<device identifier>",
  "client_id": "<MQTT client identifier>",
  "endpoint": "<server supplied>",
  "host": "<server supplied broker URI>",
  "path": "<server supplied>"
}
```

Dabei wird `device_id` in das Ein-Element-`device_list` umgewandelt, das von `HostBean` erwartet wird. `bn.m` speichert diese Information und startet den MQTT-Client. Der Konstruktor `HostBean` von `MxMqttClient` nimmt `host`, `client_id` und das erste Element von `device_list` entgegen. Ein zweiter Konstruktor akzeptiert `MqttInfoBean.MqttInfos` und nimmt stattdessen dessen Einzelform `device_id` entgegen. Dabei handelt es sich um zwei Eingabeformen für denselben Client und nicht um Hinweise auf zwei verschiedene MQTT-Protokolle.

`MxMqttClient$d.run` erstellt einen Paho `MqttClient(host, clientId, MemoryPersistence)`, installs callbacks, creates `MqttConnectOptions`, setzt `skipPortDuringHandshake` auf true und ruft `connectWithResult` auf.
Die Methode setzt keinen MQTT-Benutzernamen, kein Passwort, keine Zertifikate und keine SSL-Socket-Factory explizit. Die URI stammt aus dem vom Server bereitgestellten `host`; ihr tatsächliches Schema, ihr Port, die signierten Query-Parameter und das Ablaufdatum lassen sich allein aus dieser Methode nicht ableiten. Insbesondere sollte das Fehlen eines expliziten Passwort-Setters nicht als Aussage verstanden werden, dass der Broker anonymen Zugriff erlaubt.

Das SDK enthält außerdem folgende HTTP-Methoden zur Broker-Erkennung:

| Methode | Anfrage |
| --- | --- |
| `HttpRequestManager.getDeviceHost` | GET `<HOST>enduser/mqttInfo/`, Query `device_id` |
| `HttpRequestManager.getDeviceHostV2` | POST `<HOST>enduser/v2/mqttInfo/`, JSON `device_id`, das ein Array von Kennungen enthält |

Belege: `classes.dex`, `HttpRequestManager.getDeviceHost`, `getDeviceHostV2`, `ge.getHostUrl`, `ge.getHostUrlV2`.
Die App verwendet die V2-Methode und nicht lediglich einen ungenutzten SDK-Einstiegspunkt. Die rekonstruierte Aufrufkette lautet:

```text
za1.B(deviceIds)
  → ab1.O(deviceIds, listener)
  → HttpRequestManager.getDeviceHostV2
  → POST <HOST>enduser/v2/mqttInfo/
  → ab1$c.onSuccess: response.data.mqttinfos[]
  → f71(each item)
  → za1$a: look up device by f71.deviceId
  → e01.b3 → bo.m → bn.m → bn.s → MxMqttClient
```

Der Request-Body ist `{"device_id":["<id>","<id>"]}`. `za1.B` verwendet einen In-Flight-Boolean, um parallele Anfragen zu unterdrücken. Sowohl der Success- als auch der Error-Callback in `za1$a` setzen diesen zurück. Eine JSON-Parsing-Exception in `ab1$c.onSuccess` gibt die Exception nur in der untersuchten Methode aus. Daher wird das Manager-Flag auf diesem Exception-Pfad nicht sichtbar zurückgesetzt.

### Region und Umgebung
Nachweis: `classes2.dex`, `mk1.w`, `a5.G`, `App.m`, `App.s`, `od`; `ab1.<init>`, `tj0.e`, `tj0.f`, `tj0.h`.

`mk1.w()` erstellt die Konfiguration, die über `bb1.w()` bis `ab1` bereitgestellt wird. `a5.G(region)` vergleicht die Region mit `CN` und ignoriert dabei die Groß- und Kleinschreibung. `App.m()` gibt die vom App ausgewählte Backend-Region zurück. Ist keine Region gesetzt, lautet der Standardwert `UK`. Wenn `App.h()` `CN` zurückgibt, wechselt er zu `CN`, und die Auswahl wird gespeichert. Die Umgebung stammt aus `App.s()`. `Development`, `Testing` und `Staging` haben eigene explizite Verzweigungen. Andere Umgebungswerte landen im Produktionszweig.

Die Basis-URLs wurden anhand der Konstanten in `mk1.w` mithilfe der String-Dekodierungsoperationen der APK wiederhergestellt. Beide verschachtelten AES-GCM-Authentifizierungs-Tags wurden bei der lokalen Dekodierung validiert. Dabei werden eingebettete Konfigurationsstrings entschlüsselt, nicht Netzwerkverkehr oder private Kontodaten.

| Umgebung | `CN` Backend | Andere Backend-Region |
| Entwicklung | `https://philipsapi.fogcloud.io/` | `https://philipsapi.fogcloud.io/` |
| Testen | `https://philipsapi-cn.fogcloud.io/` | `https://philipsapi-de.fogcloud.io/` |
| Staging | `https://airapi.fogcloud.io/` | `https://airapifr.fogcloud.io/` |
| Produktions-Branch | `https://www.api.air.philips.com.cn/` | `https://www.api.air.philips.com/` |
| Produktionszweig | `https://www.api.air.philips.com.cn/` | `https://www.api.air.philips.com/` |

Dies sind exakte APK-Konfigurationswerte und keine Aussage darüber, dass die einzelnen Dienste derzeit erreichbar sind. `ab1.<init>` legt anhand dieser Konfiguration den SDK-Host, das Signing-Geheimnis der Anwendung und ein gespeichertes Konto-Token fest. App-IDs und Signing-Geheimnisse können je nach Branch unterschiedlich sein. Sie dürfen nicht mit einem Benutzerpasswort, einem Konto-Token, einem CoAP-Geheimnis oder einer MQTT-Client-ID verwechselt werden.

### Feste App-IDs und Signaturgeheimnisse
Dies sind gemeinsam genutzte Anwendungskonstanten, die im `mk1.w`-Pfad dieser APK eingebettet sind, keine persönlichen Zugangsdaten, Kontotoken oder Broker-URLs. Die Tabelle enthält den exakt dekodierten Text. Übergeben Sie die ASCII-/UTF-8-Bytes des Geheimnisses einschließlich seines `a_`-Präfixes an HMAC. Dekodieren Sie die App-ID oder das Geheimnis nicht hexadezimal. Zum Ermitteln dieser Werte wurde kein Konto und keine Live-Konfiguration gelesen.

| Backend/Umgebung | App-ID (`od.a`) | Signatur-Geheimnis (`od.b`) |
| CN / Entwicklung | `85de0a4ff14c11e8ac91f8cab81d2c1a` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| CN / Tests | `60ddc560960211e8b3a9066cf4d4679c` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| CN / Staging | `bae27e8698b111e9b4d90619fb770252` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| CN / Produktions-Branch | `9b6cb0e09c6b11e98cf8062e84275fee` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| Sonstiges / Entwicklung | `85de0a4ff14c11e8ac91f8cab81d2c1a` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| Sonstiges / Testen | `cf9ccc28c14811e892040afc02e5d660` | `a_85de0a4ff14c11e8ac91f8cab81d2c1a` |
| Sonstige / Staging | `942a9e9498b211e9a50b02539fbc60ac` | `a_z6hq010n55mdtu7u234tbz3f4lbviktz` |
| Andere / Produktiv-Branch | `9fd505fa9c7111e9a1e3061302926720` | `a_c57842684d0411f184bfacde48001122` |
| Sonstige / Produktions-Branch | `9fd505fa9c7111e9a1e3061302926720` | `a_c57842684d0411f184bfacde48001122` |

Der CN-Zweig weist das gemeinsame Geheimnis zu, bevor er die Umgebung auswählt.
Der Nicht-CN-Zweig weist es getrennt für Development und Testing zu und verwendet die unterschiedlichen Geheimnisse für Staging und production. Dieser Geltungsbereich ist wichtig: Wer nur das Hostname-Suffix abgleicht oder das Standardgeheimnis des SDK-Konstruktors übernimmt, reproduziert nicht jeden App-Zweig.

### Abrufen des Account-Tokens
Belege: `classes2.dex`, `ab1.J`, `ab1.F`, `mk1.b`, `ab1$k`, `xa1`; `classes.dex`, `HttpRequestManager.getTokenV2`, `HttpRequestManager$a.onSuccess`, `HMACSHA256Utils.sha256_HMAC`, `ge.getServerTimeUrl`, `ge.getTokenV2Url`, `fe.OkEncryptionPost`.

`ab1.J()` ruft `getTokenV2(context, username, configuredAppId, callback)` auf. `mk1.b()` liefert den Benutzernamen als `PHILIPS:<account field b>`, wenn die App einen Kontoeintrag hat, oder als `ahc:id=<App.e()>`, wenn dies nicht der Fall ist. Letzteres wird durch das Fehlerprotokoll von `dn0$q` als Pfad für anonyme Konten identifiziert. Der reguläre Kontopfad wird durch `dn0$m` identifiziert. Dies legt nicht fest, wie eine echte Philips-Konto-Identität außerhalb des Kontosubsystems der App erlangt werden kann.

Das SDK führt Folgendes aus:

1. GET `<HOST>device/serverTime/`.
2. Lesen Sie `timestamp2` aus dem JSON, das in der Antwort `data` kodiert ist.
3. Erstellen Sie JSON, das `timestamp`, den nicht escapten `username` und `app_id` enthält.
4. Den Signiertext in genau dieser Reihenfolge erstellen:

`app_id=<appId>&timestamp=<timestamp>&username=<urlEncodedUsername>`.
Die Kodierung des Benutzernamens ist Java `URLEncoder.encode(username, "utf-8")`.

5. Berechnen Sie den HMAC-SHA256 dieses Textes als Hex-String in Kleinbuchstaben mit der konfigurierten App

Geheimnis. Berechnen Sie einen zweiten HMAC-SHA256 in kleingeschriebener Hex-Darstellung von diesem **Hex-String**, wobei der unveränderte Benutzername als Schlüssel dient.

6. Senden Sie das JSON per POST an `<HOST>enduser/v2/getToken/` mit dem zweiten Ergebnis in der

`Signature` Kopfzeile.

`sha256_HMAC` nimmt `(message, key)` entgegen. Die `getBytes()`-Aufrufe des SDK verwenden den standardmäßigen Zeichensatz der Plattform; der explizit angegebene Zeichensatz für die URL-Kodierung ist UTF-8.
`OkEncryptionPost` ist der Methodenname; ihr geprüfter Rumpf schreibt JSON ohne zusätzliche Verschlüsselung der Nutzlast. Ihr nicht leeres vorhandenes Token wird, sofern vorhanden, außerdem als `Authorization: jwt <token>` hinzugefügt.

`xa1` akzeptiert eine Antwort, deren `meta.code` null ist, und liest `data.enduser_id`, `data.token` und `data.ur_id`. `ab1$k.onSuccess` installiert das neue Token im HTTP-Client, speichert die Sitzung über `bb1.c` oder aktualisiert deren Token über `bb1.r` und ruft den Request-Listener auf. Die Implementierung von `mk1` speichert diese über den `sb0`-Speicher der App. `ab1.q()` löscht die Sitzung im Arbeitsspeicher und das SDK-Token.

Nachfolgende SDK-GET/POST-Anfragen, einschließlich der Broker-Erkennung, verwenden bei entsprechender Konfiguration `Authorization: jwt <token>`. `dn0.W0`, `dn0.i0` und `dn0.X0` rufen `ab1.J` auf; erfolgreiche Login-Callbacks setzen danach die Initialisierung der Geräteliste bzw. Sitzung fort. Für diese Gaoda-Token-Anfrage wird kein Passwort direkt übergeben. Das umfassendere Philips/OneID-Authentifizierungsverfahren ist ein separates Subsystem und wird in diesem Dokument nicht als rekonstruierte Login-API beschrieben.

### Grenze für die Broker-Erneuerung
`ab1$c` assembliert oder signiert keine WebSocket-URL. Es kopiert `host`, `path`, `endpoint`, `client_id` und `device_id` aus der Serverantwort bis einschließlich `f71`.
`MxMqttClient` übergibt `host` unverändert an Paho. In dieser rekonstruierten Kette taucht kein AWS-Zugriffsschlüssel, kein SigV4-Signierer, kein Parser für den Ablauf der URL und keine Erneuerung signierter Query-Parameter auf.
Damit ist belegt, dass die Broker-Konfiguration vom Server bereitgestellt wird. Nicht belegt sind jedoch das konkrete URI-Format und die Frage, ob der zurückgegebene Host eine Signatur enthält.

Die App aktualisiert die Broker-Informationen bei Prüfungen auf getrennte Transportverbindungen, wie unten beschrieben. In dieser Kette wird eine noch verbundene Broker-URI nicht sichtbar über einen Ablauf-Timer erneuert. Die genaue, vom Server ausgestellte URI und ihre Gültigkeitsdauer erfordern eine bereinigte Antwort-Fixture. Das Erfinden eines festen Broker-Hosts oder eines client-seitig erzeugten Signaturverfahrens würde über die vorliegenden Belege hinausgehen.

## MQTT-Themen
Beleg: `classes.dex`, `g71.a` bis `g71.g`, `MxMqttClient.o`, `MxMqttClient$b.run`, `MxMqttClient$f.messageArrived`.
Hier ist `<id>` der Geräte-Identifier, der an `MxMqttClient` übergeben wird.
Schreibweise und Groß-/Kleinschreibung des Topics unten sind wörtlich übernommene APK-Konstanten.

| Helfer | Thema | Verwendung im untersuchten Client |
| --- | --- | --- |
| `g71.f` | `$aws/things/<id>/shadow/get/#` | Nach dem Verbinden abonnieren; nach dem akzeptierten ersten Lesevorgang abbestellen. |
| `g71.a` | `$aws/things/<id>/shadow/update/accepted` | Abonnieren. |
| `g71.e` | `$aws/things/<id>/shadow/update/rejected` | Abonnieren. |
| `g71.b` | `Philips/<id>/ai-notice` | Abonnieren und KI-Hinweise erkennen. |
| `g71.d` | `$aws/things/<id>/shadow/get` | Leere MQTT-Nachricht zum Lesen des Datenpunkts veröffentlichen. |
| `g71.g` | `$aws/things/<id>/shadow/update` | Steuer-Payload veröffentlichen. |
| `g71.g` | `$aws/things/<id>/shadow/update` | Steuerungs-Payload veröffentlichen. |

`MxMqttClient.o` abonniert die vier aufgelisteten Subscription-Filter, veröffentlicht eine initiale leere Datenpunkt-Lese-Nachricht und startet einen Timer. `n` plant diesen Timer sofort und danach alle 20.000 ms. Der Timer prüft die Verbindung und veröffentlicht eine weitere leere Datenpunkt-Lese-Nachricht, wenn das `isPublishGetDataTopic()` des Listeners true zurückgibt. Der App-Listener `bn$b` gibt immer true zurück. Diese Lesevorgänge sind getrennt vom MQTT-Protokoll-Keepalive; in der untersuchten connect-Methode findet kein explizites Überschreiben des Keepalive statt.

Die eingehenden Listener-Tests prüfen das akzeptierte Read-Topic, das Update-Topic-Präfix und das AI-Notice-Topic. Dabei wird die MQTT-Nachricht direkt in eine JSON-Response-Bean umgewandelt und sowohl die geparste als auch die rohe Form an den App-Listener übergeben.
Der Update-Test verwendet `contains` und deckt damit sowohl akzeptierte als auch abgelehnte Suffixe ab. Allein diese Methode belegt jedoch keine vollständige Behandlung abgelehnter Fälle.

## Steuerung und empfangener Datenpunkt
Belege: `classes.dex`, `MxMqttClient$b.run`, `com.gaoda.util.ControlUtils.getContent`, `MxMqttClient.m`; `classes2.dex`, `bn$b.onMessageArrived`.

Der Aufrufer übergibt einen JSON-Objekt-String. `ControlUtils.getContent` verpackt ihn in den gewünschten Zustand im Format eines AWS-Shadows:

```json
{"state":{"desired":{"<model-specific-key>":"<value>"}}}
```

Der Publisher sendet dieses JSON als Nachrichtenbytes mit QoS 1 und retained false an `$aws/things/<id>/shadow/update`. In diesem untersuchten MQTT-Publish-/Receive-Pfad gibt es keine Transformation auf Anwendungsebene mittels AES, Base64, Digest oder Signatur. Das unterscheidet sich vom lokalen verschlüsselten CoAP-Rahmen. Die Transportsicherheit hängt weiterhin von der vom Server bereitgestellten URI und der Verbindung ab.

`bn$b.onMessageArrived` verarbeitet rohes JSON wie folgt:

- Eine Eigenschaft auf oberster Ebene, `D0BJ80` oder `eco`, nimmt den Callback-Pfad für Benachrichtigungen.
- Andernfalls sucht es nach dem obersten `state`-Objekt.
- `state.desired` ohne `state.reported` löst den Command-Callback aus.
- Andere Datenpunkt-Objekte folgen dem Callback-Pfad für Datenpunktdaten.

Eine Antwort mit dem Soll-Zustand ist daher nicht automatisch ein Nachweis dafür, dass das Gerät einen Steuerbefehl übernommen hat. Die vom Modell gemeldeten Werte, Einheiten, akzeptierten Steuerbefehle und Bestätigungszeitpunkte müssen weiterhin separat belegt werden.

## Wiederverbindung und Grenzwerte
Nachweis: `classes.dex`, `MxMqttClient.reConnect`, `disconnect`, `l`, `MxMqttClient$a.run`; `classes2.dex`, `bn$b.onConnectionLost`, `bn.h`.

Der MQTT-Timer meldet einen Verbindungsverlust, wenn Paho getrennt wird. `MxMqttClient$e.connectionLost` bricht außerdem den Timer ab und informiert den Listener. Der App-Listener `bn$b` setzt seinen Verbindungsstatus zurück, ruft `reConnect` auf dem vorhandenen Client auf und leitet den Verbindungsverlust an die übergeordnete Komponente weiter. `reConnect` ruft `reconnect()` in Paho auf und startet `MxMqttClient$c`, wodurch alle 500 ms `isConnected()` abgefragt wird. Nach dem Verbinden werden die Subscriptions erneut angelegt und das Lesen der Datenpunkte über `o` neu gestartet. In dieser Worker-Schleife ist weder ein Timeout für das Abfragen noch ein Abbruch-Flag erkennbar. Der Callback `onFailure` der Connect-Aktion schreibt in der untersuchten Methode nur ein Log.

Es gibt eine zweite Wiederherstellungsebene oberhalb von Paho:

```text
za1.D starts appliance connections and schedules za1$d
za1$d message 3 runs every 20,000 ms
  → za1.k gathers devices where e01.F2() is true
  → e01.F2 → combinedTransport.h → bn.h
  → za1.B requests fresh MQTT configuration
  → response → bn.m → bn.s creates a new MxMqttClient
```

`bn.h` fordert Informationen an, wenn Paho getrennt ist, außer wenn der Status one ist und der aktuelle Verbindungsversuch jünger als 30.000 ms ist.
`bn.s` setzt diesen Status bzw. diese Zeit, trennt einen bestehenden MQTT-Client und erstellt einen neuen mit der neuesten Serverantwort. `za1.o` beendet die periodische Manager-Nachricht und trennt deren aktive Appliance-Transporte. Damit wird ein Weg auf Anwendungsebene beschrieben, nach einem Fehler über vom Server ausgestellte Broker-URLs eine frische Verbindung herzustellen, unabhängig von einer Wiederverbindung mit der alten Paho-URI. Der Takt beträgt 20 Sekunden. Er garantiert keinen genauen Wiederholungsversuch nach 30 Sekunden, und ebenso wenig eine Obergrenze für Wiederholungsversuche insgesamt oder exponentielles Backoff. Die Richtlinie für HTTP- bzw. Kontofehler über diese Callbacks hinaus ist nicht festgelegt.

`disconnect()` entfernt die Listener und bricht den MQTT-Timer ab bzw. leert ihn.
`onPause()` ruft `close()` auf, wenn die Verbindung hergestellt ist. Dabei handelt es sich um eine eigenständige Lebenszyklus-Methode und nicht um einen Hinweis auf ein ordnungsgemäßes Abmelden von Subscriptions oder eine Aktualisierung einer abgelaufenen URL.

Die Warteschlange des kombinierten Transports ist ein `ArrayList<String>`, der `bo` gehört: Befehle werden nur angehängt, wenn kein Child verbunden ist. `bo.q` entfernt das erste Element und sendet es über `bo.i`; ist weiterhin kein Child verbunden, hängt dieser Sendevorgang es erneut an. Ein Callback mit Datenpunkt-Daten rückt um ein Element vor, und neue Datenpunkt-Callbacks können das Abarbeiten der Warteschlange fortsetzen. In den untersuchten Methoden von `bo` erscheinen keine Größenbegrenzung, Persistenz, Ablaufzeit, Deduplizierung oder ausdrückliches Leeren der Warteschlange.
Ein Veröffentlichungsfehler eines bereits ausgewählten Transports wird im SDK-Worker nur protokolliert; der Befehl wird dadurch nicht in diese Warteschlange zurückgegeben und auch nicht automatisch über den anderen Transport gesendet. Dabei handelt es sich um Beobachtungen aus der App, nicht um empfohlene Semantik für Adapter-Warteschlangen.

Offene Arbeiten vor der Implementierung eines weiteren Clients:

- Philips/OneID-Kontoidentität-Beschaffung rekonstruieren, falls eine Cloud implementiert wird

Anmeldung außerhalb der App; Kontoablauf validieren und Wiederherstellung nach Fehlern prüfen.

- Eine bereinigte, tatsächliche Broker-Antwort beschaffen, um URI-Schema und Signierung festzustellen

Parameter und Ablaufzeit, statt sie aus Paho abzuleiten.

- Exakte Modelle und Firmware mit diesem kombinierten Transport gegenüber DA IoT abgleichen.
- Bereinigte Discovery-, MQTT-Datenpunkt- und harmlose Steuerungs-Testfixtures beschaffen.
- Überprüfung des Wechsels zwischen lokal und Cloud, Ablehnung von Befehlen, Wiederverbindung, Ablauf der Sitzung

und Herunterfahren mit einem autorisierten Testgerät/-konto.

Hier wird weder die Verfügbarkeit eines Cloud-Dienstes, der Erfolg eines lokalen Fallbacks, die Firmware-Kompatibilität noch ein vollständiges Inventar des gesamten Netzwerkcodes in der APK behauptet.
---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md
title: Legacy CDP / CDP2 LAN-Verbindungen
hash: y5/py93CTYvK0aUS0vrrqjhLm8cSMKCY/oh92VMGUhg=
---
# Legacy-CDP-/CDP2-LAN-Verbindungen

Dies ergänzt [the connection inventory][] für dieselbe APK von Air+ 3.19.0.
Analysedatum: 2026-10-26. Die Belege stammen aus statischer DEX-Disassemblierung; es wurden weder App, Gerät, Konto noch Netzwerksitzung ausgeführt. Verschleierte Namen identifizieren nur diese APK. Die Paketnamen CDP und CDP2 existieren nebeneinander in einem funktionierenden Legacy-Stack; allein daraus lassen sich keine zwei unterschiedlichen Übertragungsprotokolle ableiten.

## Tatsächlicher Anwendungspfad

Die folgenden Aufrufe befinden sich in `classes2.dex`:

```text
vs.<init>
  -> xv0.<init>                 LAN/discovery factory
  -> xv0.g(new ha())            app CryptoInterface implementation
  -> new ja(xv0, appContext)    legacy appliance factory
  -> new z91(ja, ..., [xv0])    discovery/device management

ja.b(NetworkNode)
  -> NetworkNode.useLegacyHttp()
  -> xv0.c(NetworkNode)
  -> new qv0(...)               LanCommunicationStrategy
  -> new xn([qv0])              exactly one communication strategy here
  -> model-specific appliance
```

`ja.a` prüft `NetworkNode.getDeviceType()` anhand der von `kk1.i()` bereitgestellten Liste der Anwendung. `ja.b` wählt die Geräteklasse anhand der erkannten Modell-ID aus. Dies ist ein konkreter Verbraucher von `dicommclient` und nicht nur eine mitgelieferte Bibliothek. Die ausgewählte Factory deaktiviert HTTPS ausdrücklich, bevor sie ihre LAN-Strategie anwendet. In dieser Methode wird nicht auf MQTT oder CoAP zurückgegriffen.

Die folgenden Klassenauswahlen sind geordnete Verzweigungen in `ja.b`, die Prädikate stehen in `a5`. Sie beschreiben diese Factory, nachdem ein Gerät sie erreicht; sie sind **keine** Aussage darüber, dass jede Firmware oder jedes Suffix der einzelnen Modelle legacy HTTP verwendet.

| Bedingung für das erkannte Modell      | Prädikat          | Geräteklasse |
| -------------------------------------- | ----------------- | ------------ |
| Leer, `AC4373` oder `AC4375`           | `K` / Leerprüfung | `gs0`        |
| Beginnt mit `AC28`                     | `I`               | `co`         |
| Beginnt mit `AC12`                     | `b0`              | `lc2`        |
| Genau `AS3501`                         | `d0`              | `ak2`        |
| Genau `AS3502`                         | `e0`              | `uo2`        |
| Beginnt mit `AC3259`                   | `a0`              | `zv1`        |
| Beginnt mit `AC3829`                   | `O`               | `a31`        |
| Beginnt mit `AC56`                     | `T`               | `s61`        |
| Genau `AC6675`                         | `N`               | `wz0`        |
| Beginnt mit `AC66` oder genau `AC6918` | `M`               | `vz0`        |
| Beginnt mit `AC86` oder genau `AC8988` | `Z`               | `ps1`        |
| Beginnt mit `AC27`                     | `V`               | `t61`        |
| Beginnt mit `FC8932` oder `FC88`       | `X`               | `fs1`        |
| Beginnt mit `FC87`                     | `L`               | `sw0`        |
| Übrige Modelle                         | Standard          | `dp2`        |

Die Verzweigung `AC6675` steht vor der allgemeineren Verzweigung `AC66`. Mehrere Prädikate enthalten außerdem redundante Exact-Matches, die bereits durch ihr Präfix abgedeckt sind; die Tabelle gibt die tatsächlich wirksamen Bedingungen wieder. Verzweigungen für Saugroboter sind enthalten, weil die APK mehr als Luftreiniger unterstützt; deren Port-Schemata dürfen nicht in die Steuerelemente für Luftreiniger übernommen werden.

## Discovery: SSDP und mDNS

`xv0.e` erstellt `sv0` (`LanDiscovery`). Seine Methode `r` startet sowohl `p10` (SSDP) als auch `k11` (mDNS), solange seine LAN-/Aktivierungsbedingungen erfüllt sind. Fehler werden als `DiscoveryException` weitergegeben; beim Stoppen werden beide Discovery-Mechanismen geschlossen und das Multicast-Lock freigegeben.

| Mechanismus                  | Nachweis                       | Aus dem Code abgeleitete Übertragungsbeobachtung                                                                          |
| ---------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| SSDP                         | `p10.<init>`, `p10.v`, `p10.w` | Zieladresse zunächst `239.255.255.250:1900`; akzeptiert `HTTP/1.1 200 OK`-Antworten und `NOTIFY * HTTP/1.1`-Ankündigungen |
| SSDP-Lebensdauer             | `p10.t`                        | Verarbeitet `ssdp:alive`, `ssdp:update` und `ssdp:byebye`                                                                 |
| SSDP-Beschreibung            | `y32.b`, `x32.y/z/B`           | Liest `LOCATION` und ruft die übergebene URL der Gerätebeschreibung auf                                                   |
| mDNS                         | `k11.k/l`                      | Fügt den Service-Listener für `_philipscondor._tcp.local.` hinzu bzw. entfernt ihn                                        |
| Normalisierung der Discovery | `sv0.p`                        | Wandelt `w50` in `NetworkNode` mit CPP-ID, Host, Name, Modell, Gerätetyp, Boot-ID, aktueller SSID und Ablaufzeitraum um   |
| Filterung                    | `sv0.t`                        | Ein leerer Filter akzeptiert alles; andernfalls muss die Modell-ID oder der Gerätetyp im Filter enthalten sein            |

`p10$a.run` und `y32$a` erstellen die folgende Suchanfrage. `y32.toString` verwendet CRLF-Trennzeichen und eine abschließende leere Zeile; die Iteration über die Header-Map legt keine stabile Reihenfolge der Header fest.

```http
M-SEARCH * HTTP/1.1
HOST: 239.255.255.250:1900
MAN: "ssdp:discover"
MX: 5
ST: urn:philips-com:device:DiProduct:1

```

Im IPv4-Broadcast-Modus kann sie dies zunächst an die Broadcast-Adresse der Schnittstelle auf Port 1900 senden und danach zu Multicast wechseln (`p10$a.run`).

`x32$b` erwartet `<root>` und `<device>` im XML-Namespace `urn:schemas-upnp-org:device-1-0`. Es liest folgende Textelemente des Geräts aus:

| XML-Element                                                                                                               | Verwendung in der Normalisierung der Discovery                                              |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `cppId`                                                                                                                   | `NetworkNode` CPP-ID                                                                        |
| `friendlyName`                                                                                                            | Knotenname                                                                                  |
| `modelNumber`                                                                                                             | Modell-ID des Knotens                                                                       |
| `modelName`                                                                                                               | Gerätetyp des Knotens, verwendet von `sv0.p`                                                |
| `bootId`                                                                                                                  | Zunächst geparst; durch den Header der `BOOTID.UPNP.ORG`-Antwort ersetzt                    |
| `ipAddress`                                                                                                               | Zunächst geparst; durch den Host der `LOCATION`-URL ersetzt                                 |
| `deviceType`, `manufacturer`, `manufacturerURL`, `modelDescription`, `modelURL`, `serialNumber`, `UDN`, `presentationURL` | Im Beschreibungsobjekt beibehalten; wird von `sv0.p` nicht zur Auswahl des Geräts verwendet |

Unbekannte XML-Elemente werden übersprungen. `x32` setzt das Discovery-Ablaufintervall auf 15.000 ms; `sv0.p` übergibt dies an den Geräte-Ablaufverfolger. Das Schema der Beschreibungs-URL wird in `x32` als HTTPS erfasst, aber `sv0.p` erzeugt einen neuen Knoten, und die Legacy-Factory für Geräte wählt ausdrücklich HTTP aus.

Für mDNS fordert `k11$a` in `classes3.dex` Service-Informationen an, sobald ein Dienst hinzugefügt wird, und wandelt aufgelöste bzw. entfernte Dienste über `l11` um. Die TXT-Zuordnung lautet:

| TXT-Schlüssel | `w50` / Knotenfeld                                    |
| ------------- | ----------------------------------------------------- |
| `fn`          | Anzeigename / Knotenname                              |
| `id`          | CPP-ID                                                |
| `mn`          | Gerätetyp (nicht das separate Feld für die Modell-ID) |

`l11` übernimmt die erste IPv4-Adresse, sofern vorhanden, andernfalls die erste IPv6-Adresse. Der beworbene Dienstport wird im untersuchten Konstruktor nicht gelesen, Modell-ID und Boot-ID bleiben ungesetzt. Der Ablaufwert beträgt 31.536.000.000 ms. Eine fehlende oder nicht numerische Boot-ID wird in `sv0.p` zu `-1`. Das Entfernen von Diensten wird ebenfalls explizit gemeldet. Diese Fakten sollten beim Nachbilden der Erkennung beibehalten werden, statt eine Modell-ID aus TXT `mn` zu erfinden. Dieser Erkennungspfad ist getrennt von der CoAP-Multicast-Erkennung von Gaoda.

## Pfad für HTTP-Anfragen und Verschlüsselung

`uv0.<init>` erstellt die Anfrage-URL aus `NetworkNode`, Portname und Produkt:

```text
http://<host>/di/v<protocolVersion>/products/<product>/<port>
https://<host>/di/v<protocolVersion>/products/<product>/<port>
```

`NetworkNode.getDICommProtocolVersion()` liefert in dieser APK `1` zurück. Die URL enthält keinen expliziten Port; diese Formen verwenden daher den Standardport des Schemas, sofern der angegebene Host keinen Port enthält. Die oben beschriebene Legacy-Factory wählt HTTP aus. `qv0.T0`, `D0`, `a0`, `W` und `T` reihen GET-, PUT-, POST-, DELETE- bzw. Subskriptions-POST-Anfragen in dieser Reihenfolge in die Warteschlange ein.

`uv0.d` öffnet eine Verbindung über das gewählte Android-`Network`. Ist kein Netzwerk verfügbar, wirft `TransportUnavailableException` eine Exception. Es setzt `content-type:
application/json `, ` connection: close ` sowie Verbindungs- und Lese-Timeouts von jeweils 30 Sekunden. Vor dem Senden kodiert ` uv0.e ` Map-Werte vom Typ Byte-Array mit Base64, serialisiert JSON und ruft ` DISecurity.encryptData ` nur auf, wenn ` isHttps == false ` gesetzt ist und eine ` DISecurity `-Instanz vorhanden ist (` uv0.m`). Antworten folgen dem jeweils passenden bedingten Entschlüsselungspfad. Eine fehlerhafte oder nicht entschlüsselbare Antwort wird als fehlgeschlagene Anfrage zurückgegeben und nicht als gültiger Status behandelt.

Für HTTP reiht `qv0.p` den Schlüsselaufbau vor den Anfragen in die Warteschlange ein, wenn der Node keinen Schlüssel hat. `qv0.o` wählt `ra0` aus und stellt sie an den Anfang der Anfragenwarteschlange:

```text
PUT /di/v1/products/0/security
{"diffie":"<public DH value in hexadecimal>"}

response fields: hellman, key
```

`ByteUtil.generateRandomNum` erzeugt den privaten Exponenten mit `BigInteger.probablePrime(224, SecureRandom)`. `EncryptionUtil.generateDiffieKey` und `generateSecretKey` verwenden den festen Modulus und Generator, die ebenfalls in [the adapter HTTP client][] enthalten sind. Der Schlüsselaustausch berechnet das gemeinsame DH-Geheimnis, normalisiert dessen hexadezimale Darstellung auf eine gerade Länge, entschlüsselt die hex-kodierte Antwort `key` über `CryptoInterface.aesDecryptData` und speichert den resultierenden Schlüssel als Hexadezimalwert in Großbuchstaben (`DISecurity.extractEncryptionKey`, `qv0$b`). Callbacks bei Verschlüsselungs- bzw. Entschlüsselungsfehlern leeren den zwischengespeicherten Schlüssel und planen den Schlüsselaufbau erneut ein (`qv0$a`, `qv0.s`).

Die installierte Anwendungskryptografie ist `ha` und wird durch `vs.<init>` ausgewählt:

- AES/CBC/PKCS7Padding mit einem 16 Byte langen IV, das vollständig aus Nullen besteht.
- Der hexadezimale Schlüssel wird über `BigInteger.toByteArray` konvertiert. Ein führendes Vorzeichenbyte wird, sofern vorhanden, entfernt; anschließend werden die ersten 16 Bytes verwendet.
- `ByteUtil.addRandomBytes` stellt vor der Verschlüsselung **zwei Zufallsbytes** voran; `removeRandomBytes` entfernt die ersten beiden entschlüsselten Bytes.
- `DISecurity.encryptData` kodiert die verschlüsselten Bytes ohne Zeilenumbrüche mit Base64.

Der Adapter verwendet derzeit ein festes Klartext-Präfix aus `AA`. Die App verwendet zufällige Präfix-Bytes. Beide reservieren zwei Bytes vor dem JSON. Allein dieser statische Vergleich beweist kein Kompatibilitätsproblem mit der Firmware und erfordert keine Änderung am Adapter. Bereinigte Gerätefixtures würden zeigen, welches Framing akzeptiert wird.

## Subskription: HTTP-Registrierung, UDP-Ereignisse

Dieser Stack verfügt über einen eigenen Ereignistransport. Er verwendet kein CoAP Observe.

`qv0.T` aktiviert `ey0` (`LocalSubscription`) und registriert anschließend eine Subskription per HTTP-POST für den angeforderten Port. `sg1.a` / `sg1$a` erzeugen:

```json
{"subscriber":"deadbeef<eight lowercase hex digits>","ttl":300}
```

Der Subscriber ist weder eine IP, eine Callback-URL noch ein Kontotoken. `eo.<clinit>` erzeugt ein Singleton `p9`; dessen Konstruktor formatiert eine `Random.nextInt()` als `deadbeef%08x`. Der Wert bleibt gleich, solange dieses Singleton existiert. Erzeugen Sie einen clientlokalen Wert; das obige Beispiel ist ein Format und keine wörtliche Anfrage. Das genaue Präfix der App lautet `deadbeef`. Firmware-Anforderungen an das Präfix wurden nicht getestet.

`qv0.k` liefert eine TTL von `300` Sekunden zurück. `DICommPort.subscribe` registriert den Ereignis-Listener, entfernt eventuell eingereihte Erneuerungs-Callbacks und plant `cw.run` nach 300.000 ms über `Handler.postDelayed` ein. `cw.run` ruft `refreshSubscriptionIfNecessary` auf, die wiederum `subscribe` erneut aufruft, solange die Subskription noch besteht. Der Callback wird eingeplant, sobald eine Subskription angefordert wird, nicht erst nach einer erfolgreichen HTTP-Antwort. Der untersuchte Code zieht keine Ablaufreserve ab. `stopResubscribe` entfernt Callbacks und setzt den Subskriptionsstatus zurück. Dies beschreibt die Terminplanung der App, nicht eine Garantie der Firmware für das TTL-Verhalten.

`DICommPort.performSubscribe` liefert Portname und Produkt-ID direkt; `AirPort` verwendet `air` und Produkt `1`, daher lautet seine Registrierung POST `/di/v1/products/1/air`. Im HTTP-Zweig wird das obige JSON wie andere Request-Bodies verschlüsselt. `qv0.h1` sendet DELETE an denselben Port mit einem Body, der nur `subscriber` enthält; der Empfang wird beendet, wenn die Listener-Menge leer ist. Die zurückgegebene Registrierungsnutzlast wird von `DICommPort$4.onSuccess` als Portstatus verarbeitet.

`ey0.enableSubscription -> qo2.g/h -> ro2.run` startet einen `DatagramSocket`, der an **lokalen UDP-Port 8080** gebunden wird, mit Address Reuse (`ro2.h`). Die Konstante `4919` in `ro2.run` ist ein Android-TrafficStats-Tag und kein Geräteport. `ro2.f` empfängt in einen 1024-Byte-Puffer und teilt das dekodierte Paket an Zeilenumbrüchen auf:

1. Parsen Sie die erste Zeile als durch Leerzeichen getrennten Text und verwenden Sie ihr zweites Token als Pfad.
2. Teilen Sie diesen Pfad an `/` und verbinden Sie die Komponenten ab Index 4 als Port-Pfad.
3. Behandeln Sie die letzte Zeile als Nutzlast und behalten Sie die Quell-IP des Datagramms bei.
4. `ey0.a` akzeptiert Ereignisse nur von der IP des zugehörigen Knotens, entschlüsselt die Nutzlast über `DISecurity` und leitet das Port-Ereignis dann an die Listener weiter.

`DICommPort$1.pathMatchesMyPort` akzeptiert den extrahierten Pfad entweder als Portnamen (`air`) oder als `<product>/<port>` (`1/air`). Ein passender Entschlüsselungsfehler löst ein erneutes Laden der HTTP-Eigenschaften aus. Der Parser verwendet nur die erste und die letzte Zeile: Er prüft weder das erforderliche Methoden-Token noch Zwischen-Header, Content-Length oder Absenderport. Er wandelt den gesamten 1024-Byte-Puffer in einen String um und trimmt ihn, statt nur `DatagramPacket.getLength()` zu dekodieren.

Ein synthetisches Parser-Beispiel lautet daher:

```text
<method> /di/v1/products/1/air <version>
<optional intermediate lines>
<Base64 AES-CBC payload>
```

Der obige Pfad extrahiert `1/air`; `/di/v1/products/air` extrahiert `air`. Dies sind Parser-Beispiele, keine mitgeschnittenen oder firmware-validierten Pakete. Es wurde kein Beispielpaket mitgeschnitten. Die `AirPort.processProperties` des SDK akzeptiert einen JSON-Wrapper mit `port: "air"` und einem `data`-Objekt oder ein unverpacktes Objekt. `FilterPort.processResponse` verhält sich für `port: "fltsts"` genauso. JSON-Envelope-Varianten benötigen vor einer Implementierung noch Fixtures.

## Zusätzlicher SDK-HTTPS-Zweig: Erreichbarkeit unterscheiden

Die generische LAN-Strategie enthält außerdem einen anderen Sicherheitsmodus:

- `qv0.o` wählt `ak0`, wenn `NetworkNode.isHttps()` wahr ist.
- `ak0` führt GET auf Produkt 0 `security` aus und liest dessen Feld `key`.
- `qv0.n` erstellt einen TLS-Kontext mit `xd2` (`SslPinTrustManager`). Er speichert den ersten Zertifikats-Pin im Knoten, akzeptiert nachfolgende Übereinstimmungen und löst bei Abweichungen `PinMismatchException` aus.
- `uv0.m` überspringt die Verschlüsselung der Anwendungsnutzlast bei HTTPS.
- `vb` fügt `Authorization` aus zwischengespeicherten Knotenzugangsdaten oder einem aus einer Challenge abgeleiteten Wert hinzu. Seine 16-Byte-`WWW-Authenticate`-Challenge wird mit der dekodierten Client-ID und dem Secret kombiniert: `Base64(clientId || SHA256(challenge || clientId ||
  clientSecret)) `, dem das Schema ` PHILIPS-Condor ` vorangestellt wird, das von ` mm1` geliefert wird.

Diese Methoden belegen eine SDK-Fähigkeit. Die nachverfolgte Anwendungs-Factory `ja.b` ruft `useLegacyHttp` auf. Es ist daher falsch, diese Legacy-Modellzweige allein deshalb als aktiv HTTPS-nutzend zu bezeichnen, weil diese Klassen mitgeliefert werden. Das Autorisierungsschema und die Hash-Konstruktion sind statische Protokollkonstanten; Client-ID, Client-Secret, Challenge und Zertifikats-Pin sind Werte pro Knoten bzw. zur Laufzeit. Über diesen Pfad wird kein universeller Zugangsdatenwert festgelegt. Ein automatisches Herabstufen nach einer fehlgeschlagenen TLS-Verbindung wurde nicht nachgewiesen; `useLegacyHttp` ist eine explizite Factory-Entscheidung vor dem Verbindungsaufbau.

## Legacy-Pfad für die WLAN-Provisionierung

`oa0.l` erstellt einen `NetworkNode`, wählt explizit Legacy-HTTP, setzt die Boot-ID auf `-1`, setzt seinen Namen bzw. seine CPP-ID und verwendet die wörtliche Setup-Adresse `192.168.1.1`. Dabei handelt es sich um eine Protokoll-/Setup-Konstante aus dem APK und nicht um eine mitgeschnittene private Installationsadresse. Über `vs.j().b(node)` wird eine LAN-Strategie aufgebaut.

`oa0$e` erstellt `WifiNetworksPort` und `WifiPort`. Die konkreten Operationen sind:

| Betrieb                                               | HTTP-Endpunkt                         | Dekodiertes JSON                                                                                             |
| ----------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `oa0.j -> WifiNetworksPort.reloadProperties`          | GET `/di/v1/products/0/wifi/networks` | `strongestssids`-Array, Einträge mit einem groß-/kleinschreibungssensitiven `SSID`-String und `RSSI`-Integer |
| `oa0.k -> WifiPort.reloadProperties`                  | GET `/di/v1/products/0/wifi`          | Unten aufgelistete WLAN-Eigenschaften                                                                        |
| `oa0.m -> oa0$e.p2 -> WifiPort.setWifiNetworkDetails` | PUT `/di/v1/products/0/wifi`          | `{"ssid":"<network>","password":"<password>"}`                                                               |

Der Antwortname `strongestssids` wird anhand der Annotation `SerializedName` von `WifiNetworksPortProperties.wifiNetworksList` verifiziert. Der benutzerdefinierte Collection-Deserializer überspringt Nullwerte, leere SSIDs, wörtliche `"null"`-SSIDs und SSIDs, die mit NUL (`WifiNetworkPortResponseDeserializer`) beginnen. Ein Sicherheitstyp wird nicht aus dem RSSI abgeleitet.

`WifiPortProperties` hat String-Felder `cppid`, `gateway`, `ipaddress`, `macaddress`, `netmask`, `password`, `protection`, `ssid`, `travelpassword` und `travelssid` sowie den nullable Boolean `dhcp`. Für diese Klasse gibt es keine Annotationen zur Umbenennung von Feldnamen. Dass das Property-Objekt existiert, belegt nicht, dass jedes Gerät jedes Feld liefert oder jedes Feld beschreibbar ist.

Eine eigenständige SDK-Überladung mit sechs Argumenten schreibt `ssid`, `password`, `ipaddress`, Boolean `dhcp`, `netmask` und `gateway`. Der nachverfolgte Einrichtungsablauf von `oa0$e.p2` verwendet die **Überladung mit zwei Argumenten**. Dabei werden nur SSID und Passwort gesendet, eine statische Adressierung oder ein expliziter Schutzmodus wird nicht erzwungen. Keiner der beiden WLAN-Ports unterstützt in seiner Implementierung Subscriptions.

`oa0.r` erstellt den Node neu, wenn die CPP-ID aktualisiert wird, und behält den bisherigen Verschlüsselungsschlüssel bei. Der Ablauf nutzt den üblichen HTTP-Schlüsselaustausch bzw. Verschlüsselungspfad, der oben beschrieben ist. In dieser Beschreibung ist kein fest codiertes WLAN-Passwort und keine Konto-Zugangsdaten erforderlich. Vollständige Bedingungen für den Einstieg in die Benutzeroberfläche sowie die Akzeptanz des bereitgestellten Netzwerks durch das Gerät bleiben unverifiziert.

## Grenzen und verbleibende Nachweise

Die Nachweise ergänzen eine verwendete HTTP-Familie CDP/CDP2 mit SSDP/mDNS-Erkennung, verschlüsselter HTTP-Steuerung und UDP-Benachrichtigungen sowie deren älteren Einrichtungsablauf. Daraus folgt nicht, dass jeder mitgelieferte gemeinsame Port (BLE, Backend, HSDP-Kopplung, Firmware, Zeitplanung) für Luftreiniger aktiviert ist. In der nachverfolgten Kette aus LAN-Factory und Strategy wurde kein älterer WebSocket-Transport identifiziert.

Offene Arbeiten für einen kompatiblen, unabhängigen Client: bereinigte reale Discovery- und UDP-Pakete, modellspezifische Schemata für Luft, Filter und Steuerung, Voraussetzungen für die Kopplung, vollständiges Routing der Einrichtungs-UI sowie gerätebasierte Prüfung von Timeout, Wiederverbindung und Herunterfahren. Konto-Zugangsdaten, Live-Konfigurationen und generierte Disassemblate bleiben außerhalb der committeten Dokumentation. [The existing HTTP client][] stellt die aktuelle Implementierung des Adapters bereit. Dieses Dokument ändert das Laufzeitverhalten nicht.

[the connection inventory]: README.md
[the adapter HTTP client]: ../../lib/httpClient.js
[The existing HTTP client]: ../../lib/httpClient.js
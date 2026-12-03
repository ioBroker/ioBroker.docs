---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md
title: AC0651 Anwendungsschema
hash: LZqoll/DmVqlGLaw+F5qWMDKcyE+APr2fDaikxsu78I=
---
# AC0651-Anwendungsschema

Statische Rekonstruktion des AC0651-Steuerpfads in der in [connection sources][] identifizierten APK. Diese Beschreibung betrifft App-Code, keine Firmware-Spezifikation und keine fertige Adapter-Implementierung. Es wurde keine Kommunikation mit Gerät oder Konto durchgeführt. Verschleierte Bezeichner gelten nur für diese APK.

## Auswahl von Modell und Transport

In `classes2.dex` kopiert `oj0.b(Device)` `Device.getCtn()` in das geerbte Feld `la.e`; der JSON-Konstruktor bezieht dasselbe Feld aus `ctn`. `mj1.p(oj0)` prüft diese Modellzeichenkette gegen `AC0651` und erzeugt `uj1` mit der `IoTConnect`-Instanz der Anwendung. Die Klassenkette lautet:

```text
uj1 (MUJI plus) -> ri1 (AirPurifier) -> qi1 -> aj1
aj1 -> IoTConnect.getRemoteClient() -> DaIoTRemoteControlClient
```

Die konkrete Cloud-/MQTT-Verdrahtung, Authentifizierung und Nachrichtenhüllen sind in [DA IoT cloud][] dokumentiert. Dieser Zweig etabliert keine lokale CoAP-Schnittstelle für den AC0651. Der AC0650 hat einen eigenen `tj1`-Zweig.

## Port-Zuständigkeit und Zustandsfluss

`aj1.<init>` definiert die folgenden groß-/kleinschreibungsabhängigen Namen. Die Eigenschaften eines Ports sind eine Map; D-Code-Werte in den unten beschriebenen Methoden sind JSON-Zahlen, die mit Java `Number.intValue()` konvertiert werden. Sie sind keine Strings oder Wire-Booleans, sofern nicht anders angegeben.

| Hafen     | Verwendung in der App                                                                     | Quelle                           |
| --------- | ----------------------------------------------------------------------------------------- | -------------------------------- |
| `Config`  | Empfangener Port, zwischengespeichert als `aj1.H`; Metadaten/Konfiguration                | `aj1.j3`, `aj1.P`                |
| `Status`  | Empfangener Port, zwischengespeichert als `aj1.I`; alle nachfolgenden D-Code-Statusgetter | `aj1.j3`, `aj1.V2`               |
| `devRd`   | Empfangener Port, zwischengespeichert als `aj1.K`; unterscheidet sich von `Status`        | `aj1.<init>`, `aj1.j3`           |
| `Control` | WRITE `PortInfo` zwischengespeichert als `aj1.G`; normale D-Code-Befehle                  | `aj1.<init>`, `aj1.u3`           |
| `filtRd`  | READ `PortInfo` `aj1.E`; empfangener Port `aj1.J`                                         | `aj1.<init>`, `aj1.H2`, `aj1.R2` |
| `filtWr`  | WRITE `PortInfo` `aj1.F`; Filter-Resets                                                   | `aj1.<init>`, `aj1.Q2`, `qi1.t0` |

Diese Namen sind SDK-Port-Namen und keine eigenständigen Netzwerk-Endpunkte. `aj1.E2()` fordert `allPorts` an; `aj1.d3()` fordert `allReadablePorts` an. `aj1.f3()` abonniert mit `observePort` für die übergebenen Port-Definitionen. `aj1.j3(Port)` führt Eigenschaften in einem kombinierten Cache zusammen, aktualisiert den dedizierten Port-Cache und ruft den `o3(Port)`-Hook des Modells auf. `uj1.o3` aktualisiert die Sensordarstellung nur, wenn der empfangene Name gleich `Status` ist.

`aj1.u3(properties)` ruft `setPort(device, Control/WRITE, properties)` auf und abonniert Callbacks für Abschluss und Fehler. Diese Eigenschaften werden dem lokalen `Status`-Cache nicht zugewiesen. Ein abgeschlossener Befehl darf daher nicht als neu beobachteter Gerätezustand behandelt werden. Der Filter-Reset verwendet einen separaten Aufruf mit `filtWr/WRITE`.

`aj1.C2()` startet den Beobachter für den Verbindungszustand (`l3`) und den Beobachter für den Gerätezustand (`m3`), wenn der lokale Verbindungszustand anfangs getrennt ist. Deren Rx-Timeouts betragen jeweils eine bzw. zwei Minuten. `f3` wendet auf jede Port-Beobachtung ein Timeout von zwei Minuten an und behält Abonnements nach Port-Name bei. `aj1.D2()` setzt das lokale Verbindungs-Flag zurück, entfernt Handler-Nachrichten, verwirft die gespeicherten Abonnements für Verbindung, Gerät und Lesen, leert die Disposables für ausstehende Posts und verwirft die Abonnements pro Port. Dies sind Lebenszyklusregeln der App-Beobachter; sie legen kein Keepalive-Timing des Geräts fest. Retry-Hilfsfunktionen und Callbacks wirken ebenfalls mit, daher ist allein aus den Timeouts keine vollständige Reconnect-Strategie ableitbar.

## AC0651-Modus- und Lüfterbefehle

Diese Auswahlmöglichkeiten sind explizit durch `uj1` definiert und nicht nur von einer generischen Geräteklasse geerbt. Die Beispiele unten sind die Eigenschaften, die an `setPort` übergeben werden, keine vollständigen MQTT-Nachrichten.

| Einstellung               | `Control`-Property | Numerischer Wert | Quelle                      |
| ------------------------- | ------------------ | ---------------- | --------------------------- |
| Auto                      | `D0310C`           | `0`              | `uj1.n1`, `uj1.J3`, `ri1.Y` |
| Gentle/Medium-Bezeichnung | `D0310C`           | `1`              | `uj1.n1`, `gw1.i`, `ri1.Y`  |
| Sleep                     | `D0310C`           | `17`             | `uj1.n1`, `ri1.Y`           |
| Turbo                     | `D0310C`           | `18`             | `uj1.n1`, `ri1.Y`           |
| Lüfterstufe 1 / 2 / 3     | `D0310D`           | `1` / `2` / `3`  | `uj1.N0`, `ri1.a`           |
| Lüfter-Turbo              | `D0310D`           | `18`             | `uj1.N0`, `ri1.a`           |

```json
{"D0310C":17}
```

```json
{"D0310D":2}
```

`ri1.m0()` liest den gemeldeten Modus aus `Status.D0310C`; `ri1.z1()` liest den gemeldeten Lüfterwert aus `Status.D0310D`. Beide akzeptieren `Number` und vergleichen dessen Ganzzahlwert mit der Auswahlliste. Unbekannte Werte werden in Fallback-Auswahlobjekten (`ri1.V3`, `ri1.W3`) beibehalten und nicht stillschweigend auf Auto abgebildet. Der Befehl für die Lüfterstufe sendet in diesem Codepfad kein zusätzliches Modusfeld.

## Power ist ein Shadow-Boolean

`qi1.M(boolean)` erzeugt `ControlCommand.UpdatePowerState` und ruft `publishDeviceCommand` auf. Dessen Konstruktor serialisiert diese Form des Soll-Zustands:

```json
{"state":{"desired":{"powerOn":true}}}
```

Der Status-Reader `qi1.D()` liest `DeviceState.reported.powerOn` und gibt `false` zurück, wenn das Objekt state/reported fehlt. Power wird in dieser Klassenkette nicht als `D03102`-Port-Schreibvorgang umgesetzt. Das gewünschte Boolean des Befehls und das vom Gerät gemeldete Boolean sind getrennte Werte.

## Sensoren und Filterzustand

| Gemeldeter Speicherort | Durch die App festgelegte Bedeutung                            | Umrechnung / fehlender Wert                                                          | Quelle                               |
| ---------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------ |
| `Status.D03120`        | Index für Allergene in Innenräumen (`iaql`, Bezeichnung `/12`) | Ganzzahl; fehlende bzw. nicht numerische Werte werden zu `0`                         | `qi1.b1`, `qi1.S3`, `PHAirReading.h` |
| `Status.D03221`        | PM2.5, Ressource der App-Einheit `unit_ugm3_text` (µg/m³)      | Ganzzahl; keine Dezimalskalierung; fehlender bzw. nicht numerischer Wert wird zu `0` | `qi1.c1`, `qi1.S3`, `PHAirReading.i` |
| `Status.D03240`        | Bitfeld für Status/Fehler                                      | Ganzzahl; fehlender bzw. nicht numerischer Wert wird zu `0`                          | `qi1.O0`, `qi1.l0`, `ri1.U3`         |
| `filtRd.D05207`        | Gesamtzähler des Reinigungsfilters                             | Ganzzahl, übergeben als total                                                        | `ri1.U3`                             |
| `filtRd.D0520D`        | Restzähler des Reinigungsfilters                               | Ganzzahl, übergeben als remaining                                                    | `ri1.U3`                             |
| `filtRd.D05408`        | Gesamtzähler des Austauschfilters                              | Ganzzahl, übergeben als total                                                        | `ri1.T3`                             |
| `filtRd.D0540E`        | Restzähler des Austauschfilters                                | Ganzzahl, übergeben als remaining                                                    | `ri1.T3`                             |

`uj1` wählt PM2.5 als primär angezeigten Messwert aus und ordnet dessen Messwerte in der Reihenfolge PM2.5, dann Allergenindex. `qi1.S3` speichert für jeden den Rohwert als Ganzzahl. Der Präsentationshelfer für Allergene `a5.c` behandelt `0` als keinen Wert; seine Bereiche ungleich null sind `<4` gut, `<7` mittel, `<10` schlecht und sonst sehr schlecht. Sein normierter Skalenwert ist `index / 12`. PM2.5 behält seine Rohkonzentration bei; seine Skala kann eine zur Laufzeit gültige Kalibrierliste aus `kk1.o` verwenden, und Qualitätstext und -farbe werden aus dem Allergenwert übernommen. Diese Skalenwerte sind Präsentationsdaten, keine weitere physikalische Messung und keine feste PM2.5-Umrechnung.

`PHFilter.g(total, remaining)` deaktiviert das Verfügbarkeits-Flag des Filters, wenn `total == 0` oder `remaining == 65535` zutrifft. Andernfalls speichert es beide Zähler und berechnet `ceil(100 * remaining / total)` als angezeigten Prozentwert. Dieser Code legt keine Umrechnung von Sekunden in Stunden fest. Zähleinheiten und tatsächliche Wertebereiche der Firmware benötigen noch Gerätetestdaten; die bestehende stundenbasierte Zuordnung des Adapters ist ein eigenständiger Beleg.

`qi1.l0` prüft `(error & 32781) == 32781` oder `(error & 32782) == 32782`. `ri1.U3` markiert einen Zustand des Reinigungsfilters, wenn `(error & 193) == 193` oder `(error & 49153) == 49153` zutrifft, und übergibt dieses Flag, den Restzähler und den Filter an `kk1.v`. Die Bedeutung einzelner Bits lässt sich aus diesen zusammengesetzten Prüfungen allein nicht ableiten. `ri1.T3` übergibt Restzähler und Filter des Austauschfilters an `kk1.d`; sein Fehlerargument-Parameter wird nicht verwendet.

## Befehle zum Zurücksetzen der Filter

`uj1.getFilters()` erzeugt einen Reinigungsfilter (Typ `1`, anfänglicher Gesamtwert `360`, Reset-Schlüssel `D0520D`) und einen Austauschfilter (Typ `2`, Reset-Schlüssel `D0540E`). `PHFilter` wählt anhand dieser Typen die Beschriftungsressourcen für Reinigen bzw. Ersetzen aus. Wenn `filtRd` verfügbar ist, aktualisieren `ri1.U3/T3` die Gesamtwerte aus `D05207/D05408`.

`qi1.t0(filter)` sendet `{filter.v: filter.e}` an `filtWr`, wobei `v` der Reset-Schlüssel und `e` der aktuelle Gesamtwert ist. Es werden weder `0` noch `true` gesendet:

```text
Cleaning:    filtWr properties = {"D0520D": current D05207 total}
Replacement: filtWr properties = {"D0540E": current D05408 total}
```

Der anfängliche Gesamtwert für die Reinigung `360` ist ein Konstruktor-Standardwert und kein verifizierter universeller Reset-Wert. Der Austauschfilter hat in diesem Konstruktor keinen expliziten Standardwert ungleich null. Der aufrufende Code muss vor dem Zurücksetzen einen gültigen Filterzustand ermitteln und die daraus resultierenden gemeldeten Zähler separat bestätigen. Die generische Reset-Methode der App erzwingt diese Voraussetzung selbst nicht.

## Weitere geerbte Felder: exakte Operationen, eingeschränkter Modellnachweis

Die folgenden Methoden existieren in der Vererbungskette des AC0651. Ihre Existenz belegt nicht, dass die Firmware des AC0651 jedes Feld liefert oder dass seine Benutzeroberfläche jeden Setter bereitstellt. Namen, die nicht unabhängig identifiziert wurden, bleiben hier Methodennamen; Semantik aus einem anderen Modell darf nicht automatisch übernommen werden. Alle folgenden Schreibvorgänge betreffen `Control` bis `aj1.u3`.

| Eigentum | Report-Leser in `qi1`                                                                                                                             | Befehlsmethode und genaue Umwandlung                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `D03103` | `A1`: true genau dann, wenn die numerische Ganzzahl `1` ist, andernfalls false                                                                    | `G(boolean)`: Ganzzahl `1` oder `0`                                                                                          |
| `D03104` | `K1`: Ganzzahl, Standard `0`; `b2`: true genau für die Ganzzahl `1`                                                                               | `g0(boolean)`: `100` oder `0`; `z(int)` schreibt die Ganzzahl plus `D03105=0`, wenn sie null ist, andernfalls `100`          |
| `D03110` | `N1`: Ganzzahl, Standard `0`                                                                                                                      | `d1(int)`: unveränderte Ganzzahl                                                                                             |
| `D0312A` | `ri1.U0` sucht seine Ganzzahl unter den `A0()` Auswahlmöglichkeiten.                                                                              | `ri1.g1`: ausgewählter Auswahlwert; `qi1.A0()` liefert in dieser Kette null zurück                                           |
| `D0312C` | `p1`: sucht den Wert in `[1,4,7,10]` und gibt die 1-basierte Position zurück; ohne Treffer wird `1`, bei fehlendem Port `0`                       | `H0(position)`: schreibt `[1,4,7,10][position-1]`; es gibt keine lokale Grenzwertprüfung.                                    |
| `D03130` | `M0`: Ganzzahl, Standardwert `0`                                                                                                                  | `v(int)`: Ganzzahl, unverändert                                                                                              |
| `D03133` | `f0`: true bei Ganzzahl `1`; ohne port/properties ist der Standardwert true, bei fehlendem oder nicht numerischem Feld ist der Standardwert false | `V(boolean)`: Ganzzahl `1` oder `0`                                                                                          |
| `D03134` | `H1`: gleiche Boolean- und Standardwertregeln wie bei `f0`                                                                                        | `J1(boolean)`: Ganzzahl `1` oder `0`                                                                                         |
| `D03135` | `g`: Ganzzahl, Standardwert `0`                                                                                                                   | `F1(int)`: unverändert; `o1(int,int)`: gleiche erste Ganzzahl, fügt `D03137` nur hinzu, wenn das zweite Argument positiv ist |
| `D03136` | `aj1.k0`: Ganzzahl, Standardwert `0`                                                                                                              | In dieser Kette wurde kein dedizierter Setter gefunden                                                                       |
| `D03137` | `z0`: Ganzzahl, Standardwert `0`                                                                                                                  | Über `o1`, wie oben                                                                                                          |
| `D0313F` | `P0`: Ganzzahl; bei nicht numerischem Feld `-1`, bei fehlenden port/properties `0`                                                                | In dieser Kette wurde kein Setter gefunden                                                                                   |
| `D03211` | `Z1`: Ganzzahl, Standardwert `0`                                                                                                                  | In dieser Kette wurde kein Setter gefunden                                                                                   |

`aj1.n()` prüft nur, ob `Status` den Schlüssel `D03115` enthält; der Wert wird nicht decodiert. `aj1.i(key,value)` ist außerdem ein generischer Schreiber für eine einzelne Eigenschaft in `Control`; dessen Existenz belegt keine Unterstützung beliebiger Schlüssel.

Die Unterscheidung zwischen Reader und Setter bei `D03104` (`1` gegenüber `100`) wurde aus dem Bytecode übernommen. Sie darf ohne Firmware-Nachweis nicht zu einem scheinbar symmetrischen Boolean-Vertrag normalisiert werden. `qi1.Y0` definiert außerdem Darstellungsoptionen `0,25,50,75,100`; es belegt nicht, welche Eigenschaft der AC0651-Firmware welchen Wert akzeptiert. `qi1.B0` prüft `D0310C == 49`, während `F0` den Rohwert mit der Zeichenkette `"M"` vergleicht; keiner dieser Werte erscheint in der obigen Auswahlliste der AC0651.

## Belege und verbleibende Grenzen

Alle Belege zu Klassen und Methoden stammen aus `classes2.dex`, einschließlich `io.airmatters.philips.model.PHFilter`, `PHAirReading`, `gw1`, `a5` und `com.philips.cl.daconnect.device_control.model.remote.ControlCommand$UpdatePowerState`. Die Extraktion bewahrte vollständige Befehlsfolgen der Methoden, nicht nur Zeichenkettentreffer. Lokale Arbeitsdumps sind `tmp/apk-model-analysis/{route,parents,fields}.txt`; sie sind keine Verteilungsdateien und keine dauerhaften Abhängigkeiten der Dokumentation.

Die untersuchten Methoden belegen verwendete Schlüssel und erzeugte Befehle, nicht ein vollständiges JSON-Schema von Server oder Gerät. Zur Laufzeit können in den Port-Maps weitere Eigenschaften vorhanden sein. Unbekannte Felder sollten beobachtbar bleiben, bis bereinigte Fixtures Typ, Einheit, Wertebereich und firmwarespezifische Bedeutung belegen. Es wurden kein lokaler Transport, keine physische Wirkung, kein Reset-Ergebnis, keine regionale Kalibrierungs-Nutzlast und kein langfristiges Verhalten verifiziert.

[connection sources]: README.md#sources-and-evidence
[DA IoT cloud]: da-iot-mqtt.md
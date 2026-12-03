---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md
title: Gemeinsam genutzte DA/NCP-Geräteprofile
hash: okyVkZqWlfyahbiapP26Nz6tMQjFoiYhUMrl6QLMjg0=
---
# Gemeinsame DA/NCP-Geräteprofile

Statische Hinweise aus der HomeCare-APK im [Inventar](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence),
SHA-256 `1c79f75b7562eaa122abfadc44c41cad1462015ca21c3ec4f817e28e9105278c`.
Es wurde keine Kommunikation mit einem Konto oder Gerät durchgeführt. Dies erweitert die
[AC0651-Analyse](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md) um die während der Implementierung angeforderte allgemeine Cloud-Verbindung. Es handelt sich nicht um eine Liste getesteter Geräte.

## Routing nach Produktfamilie

`classes2.dex`, `mj1.p(oj0)` leiten Modellpräfixe in diese Klassen weiter.
Alle erben von `ri1 -> qi1 -> aj1`; Pico erbt zusätzlich von `hk1`.
Die Modusauswahl wird in der `n1()` jeder konkreten Klasse deklariert.

| App-Route                          | Klasse            | Modi von `Control.D0310C`                            |
| ---------------------------------- | ----------------- | ---------------------------------------------------- |
| AC0650                             | `tj1` / Muji      | Gentle 1, Sleep 17, Turbo 18                         |
| AC0651                             | `uj1` / Muji plus | Auto 0, Gentle 1, Sleep 17, Turbo 18                 |
| AC17-Präfix, einschließlich AC1715 | `yj1` / Nala      | Auto 0, Speed 1 = 1, Speed 2 = 2, Sleep 17, Turbo 18 |
| AC0710, AC0720, AC0721             | `zj1` / Pico      | Gentle **19**, Sleep 17, Turbo 18                    |

`gw1.i()` liefert den semantischen Schlüssel `gentle` mit dem Wert 1; `gw1.j()` liefert
denselben Schlüssel mit dem Wert 19. Die Darstellung Auto/AutoPlus ändert hier nichts am
numerischen Auto-Wert. Diese Unterschiede sind Mapping-Daten und keine Transportzweige.
Unbekannte CTNs behalten die Standardtabelle, wobei die Steuerungen abhängig von gemeldeten Eigenschaften freigeschaltet werden.
Dies ist die angeforderte Fallback-Richtlinie und kein Beleg dafür, dass
alle unbekannten CTNs diese Modi teilen: Die übrige Route der App wählt
`ik1 -> aj1`, was diese Luftreinigersteuerungen nicht belegt.

## Gemeinsame Operationen

`ri1.Y(gw1)` schreibt Modus `D0310C`; `ri1.a(gw1)` schreibt Lüfter `D0310D`,
beides über `aj1.u3(HashMap)` und den WRITE-Port `Control`. Die Ein-/Ausschaltung verwendet
davon getrennt den Shadow `powerOn`. AC0651 `uj1.N0()` listet die Lüfterstufen 1, 2, 3 und 18;
Nala `yj1.N0()` listet 1, 2, 3, 4 und 18. Der Adapter meldet die Lüftergeschwindigkeit
getrennt, ohne eine universelle Liste von Lüfterbefehlen abzuleiten.

Alle vier Filterlisten verwenden die Reset-Schlüssel `D0520D` und `D0540E`.
Gemeinsame Leser `ri1.U3/T3` verarbeiten Paare aus verbleibend/gesamt `D0520D/D05207`
und `D0540E/D05408` aus `filtRd`. Beim Reset wird der aktuell gültige Gesamtwert
über `filtWr` in das passende Restwert-Register kopiert. Weder ein konstanter Zielwert noch eine Zählereinheit ist durch diese Methoden belegt.

## Bedingter Standby-Monitor

Gemeinsame `qi1.H1()` liest `D03134`; `qi1.J1(boolean)` schreibt Ganzzahlen 1/0
über `aj1.u3`. Der Adapter stellt gültige gemeldete 0/1-Werte schreibgeschützt am vorhandenen
Pfad `control.standbyMonitor` bereit. Schreibvorgänge bleiben bis zur Hardware-Validierung deaktiviert.
Geerbte Getter-Standardwerte und gemeldete Werte belegen keine Schreibunterstützung.

`AirSettingsActivity.onCheckedChanged` bindet `philipsSetting_monitoring_id`
an `J1`, getrennt von `philipsSetting_standby_display_id -> V` (`D03133`).
Die `m2` initialisiert die Überwachung über `H1` nur dann, wenn Presenter `m7.A()`
true ist; die geprüfte Methode gibt unabhängig davon false zurück. Ein aktivierendes
Presenter-Override wurde nicht nachgewiesen. Die tatsächliche Firmware- bzw. UI-Unterstützung des AC0651 bleibt offen.

## Grenze der Fähigkeitserkennung

Das SDK stellt `GET device/{id}/capabilities?proposition={ctn}&version={firmware}` bereit.
`iot.l$b` dekodiert das Ergebnis als Zeichenkette. Ein abgeschlossener Scan über alle drei DEX-Dateien
ergab keine direkten Aufrufe von `getDeviceCapabilities`. Reflexions- und dynamische Aufrufer liegen
außerhalb dieses Ergebnisses. Es wurden kein automatisch verwertbares Eigenschaftsschema, keine Bezeichnungen und keine Befehlsbereiche ermittelt. Daher kann dieser Endpunkt die Mapping-Tabellen noch nicht ersetzen.

Reproduktionsartefakte bleiben unter `tmp/apk-cloud-profiles/` privat:
`profiles.py/profiles.txt`, `extra.py/extra.txt`, `capabilities.txt`, `standby.txt`.
Die veröffentlichte Dokumentation setzt diese Arbeitsdateien nicht voraus.
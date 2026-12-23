---
chapters: {"pages":{"en/adapterref/iobroker.eebus-go/README.md":{"title":{"en":"ioBroker.eebus-go"},"content":"en/adapterref/iobroker.eebus-go/README.md"},"en/adapterref/iobroker.eebus-go/doc/architecture-scenario.md":{"title":{"en":"Architecture Scenario: Controlbox + EEBUS Energy Guards + Manual Energy Guards (LPC & LPP)"},"content":"en/adapterref/iobroker.eebus-go/doc/architecture-scenario.md"},"en/adapterref/iobroker.eebus-go/doc/setup.md":{"title":{"en":"Setup of iobroker.eebus-grpc sidecar"},"content":"en/adapterref/iobroker.eebus-go/doc/setup.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.eebus-go/README.md
title: ioBroker.eebus-go
hash: Ps0o4bDhABOf6kKI2V/iaG0YHnBLKd/qVpv12BkAXug=
---
![Logo](../../../en/adapterref/iobroker.eebus-go/admin/eebus-go.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.eebus-go.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.eebus-go.svg)
![Anzahl der Installationen](https://iobroker.live/badges/eebus-go-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/eebus-go-stable.svg)
![NPM](https://nodei.co/npm/iobroker.eebus-go.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/FernetMenta/ioBroker.eebus-go/workflows/Test%20and%20Release/badge.svg)

# ioBroker.eebus-go

## eebus-go-Adapter für ioBroker

Dieser Adapter ermöglicht es iobroker, im Sinne von § 14a EnWG und § 9 EEG als benutzerdefinierter Energiemanager zu fungieren. § 14a EnWG ist ein deutsches Gesetz, das die Dimmbarkeit von steuerbaren Systemen wie Wanddosen oder Wärmepumpen vorschreibt, wenn diese mehr als 4,2 kW verbrauchen. § 9 EEG schreibt vor, dass Produktionsanlagen (z. B. PV-Wechselrichter) vom Netzbetreiber regelbar sein müssen. Die Einhaltung dieser Gesetze wird durch Steuereinheiten gewährleistet, die auf Smart-Meter-Gateways laufen oder mit diesen verbunden sind. Eine Steuereinheit signalisiert ein Leistungsbegrenzungsereignis direkt an ein steuerbares System oder an einen benutzerdefinierten Energiemanager. Die Nutzung von iobroker als benutzerdefinierter Energiemanager bietet folgende Vorteile:

- Wenn Sie mehrere steuerbare Systeme besitzen, beispielsweise eine Wallbox und eine Wärmepumpe, können Sie die begrenzte Leistung bedarfsgerecht auf die Geräte verteilen. Bei zwei steuerbaren Geräten beträgt die vertraglich vereinbarte maximale Leistung während einer Leistungsbegrenzung Pdim = 4,2 kW + (CS – 1) × SF × 4,2 kW. Der Gleichzeitigkeitsfaktor SF für zwei steuerbare Systeme liegt bei 0,8. Das bedeutet, dass Sie Ihr Auto während einer Dimmphase beispielsweise mit 7,56 kW belasten können, wenn Sie die Wärmepumpe abschalten.
- Die Steuereinheiten kommunizieren über EEBUS-Protokolle. Falls Ihr steuerbares Gerät dieses Protokoll nicht unterstützt, kann dieser Adapter es auf anderem Wege steuern, beispielsweise durch Schalten eines Relais über ein Benutzerskript.

Der Adapter unterstützt zwei EEBUS-Anwendungsfälle:

- **LPC** (Limitation of Power Consumption) — begrenzt, wie viel Strom Geräte verbrauchen dürfen (§14a EnWG)
- **LPP** (Begrenzung der Stromerzeugung) — begrenzt, wie viel Stromerzeugungsgeräte (z. B. PV-Wechselrichter, Batteriespeicher) einspeisen dürfen (§9 EEG).

Beide Anwendungsfälle können unabhängig voneinander auf der Registerkarte „Basiskonfiguration“ aktiviert werden. Jeder verfügt über eine eigene Zustandsmaschine, eine eigene Energieschutzkonfiguration und einen eigenen ioBroker-Objektbaum.

Sie sollten zumindest Grundkenntnisse der EEBUS-Anwendungsfälle besitzen: EEBus UC TS – Begrenzung des Stromverbrauchs und EEBus UC TS – Begrenzung der Stromerzeugung. Die Spezifikationen stehen auf [eebus.org](https://www.eebus.org/) zum Download bereit.

### Kaskadierende Sternbilder

Der Adapter fungiert sowohl als steuerbares System (CS) gegenüber der Steuereinheit des Netzbetreibers als auch als Energieschutz (EG) gegenüber nachgeschalteten Geräten. Dies ermöglicht eine kaskadierte Grenzwertverteilung sowohl für den Verbrauch (LPC) als auch für die Erzeugung (LPP), wie in den jeweiligen EEBUS-Anwendungsfallspezifikationen beschrieben:

<img src="doc/images/cascading-constellations.svg" alt="Cascading Constellations" width="700">

### Ausfallsicher

Die EEBUS-Spezifikation fordert für steuerbare Systeme einen ausfallsicheren Zustand, in dem sie nur eine definierte Leistung von maximal 4,2 kW verbrauchen (LPC) oder erzeugen (LPP). Geräte wechseln in diesen Zustand, wenn die Kommunikation mit dem Energiemanager oder der Steuereinheit abbricht. Eine funktionierende Kommunikation wird durch bidirektionale Heartbeats sichergestellt.

Wenn Sie diesen Adapter zur Steuerung eines Nicht-EEBUS-Geräts wie einer Wanddose verwenden, stellen Sie sicher, dass diese Wanddose nur dann Notstrom bezieht, wenn iobroker sie nicht steuern kann. Bei mehreren steuerbaren Systemen muss die Summe der Notstromversorgungen die vertraglich vereinbarte maximale Leistung nicht überschreiten (siehe oben). Dasselbe gilt für Produktionsgeräte, die über LPP verwaltet werden.

### Zustandsautomat des steuerbaren Systems

Der Adapter implementiert unabhängige Zustandsautomaten für LPC (Limitation of Power Consumption) und LPP (Limitation of Power Production) gemäß EEBus UC TS §2.3.2. Beide Zustandsautomaten teilen sich die gleichen Zustände und Übergänge, arbeiten aber unabhängig voneinander:

<img src="doc/images/lpc-state-machine.svg" alt="LPC/LPP State Machine" width="700">

| Zustand                     | Beschreibung                                                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **init**                    | CS beginnt hier nach dem (Neu-)Start. Begrenzt durch die Ausfallsicherheits-Leistungsgrenze. Wartet 120 Sekunden auf den ersten Herzschlag. |
| **unbegrenzt kontrolliert** | CS ist nicht begrenzt, wird aber von Energy Guard kontrolliert. Herzschlag aktiv.                                                           |
| **beschränkt**              | CS im eingeschränkten Zustand, gesteuert durch Energy Guard. Es gilt eine aktive Leistungsbegrenzung.                                       |
| **Ausfallsicherung**        | CS wird nicht von Energy Guard gesteuert. Begrenzt durch Ausfallsicherheitsgrenze. Timer läuft.                                             |
| **unbegrenzt autonom**      | CS nicht beschränkt. Funktioniert, als ob keine externe Beschränkung bestünde. Steuereinheit getrennt.                                      |

### Architektur

Die vollständige Systemübersicht finden Sie [im Architekturdiagramm](/#/docs/adapterref/iobroker.eebus-go/doc/architecture-scenario.md) .

### Aufstellen

Dieser Adapter nutzt die Open-Source-EEBUS-Implementierung von Enable (siehe [https://enbility.net/)](https://enbility.net/) . Da diese Implementierung in Go geschrieben ist, lässt sie sich nicht direkt in einen iobroker-Adapter integrieren. Enable bietet jedoch eine Komponente mit einem gRPC-Server an. Aus Gründen der Einfachheit und Kompatibilität stellen die Entwickler dieses Adapters diese Komponente als Docker-Container bereit. Folgen Sie dieser [Installationsanleitung](/#/docs/adapterref/iobroker.eebus-go/doc/setup.md) .

### Konfiguration

Konfigurieren Sie die Verbindung zum gRPC-Server auf dem Tab BaseConfig der Admin-Oberfläche und speichern Sie die Konfiguration. Wenn der Adapter eine Verbindung zum gRPC-Server herstellen kann, zeigt er auf diesem Tab eine Tabelle mit den erkannten EEBUS-Geräten an. Die Seriennummer kann beliebig gewählt werden. Es handelt sich um die Seriennummer Ihres selbst gebauten Energiemanagers, die über die Controlbox eingesehen werden kann. Ändern Sie sie nach dem Pairing mit einer Controlbox nicht mehr. Der Standardwert von 60 Sekunden für das Heartbeat-Timeout sollte für die meisten (wenn nicht sogar alle) Fälle passen.

#### Entfernte Docker-Hosts und Sicherheit

Die Docker-API-URL kann auf einen anderen Docker-Host zeigen als den, auf dem ioBroker läuft. In diesem Fall verwaltet der Adapter den Container dort, die gRPC-Zieladresse ergibt sich jedoch nicht mehr automatisch. Drei Adressen sind beteiligt:

- **Docker-API-URL**: Ort, an dem der Adapter den Container verwaltet.
- **gRPC-Endpunkt**: Ort, an dem ioBroker sich mit dem Sidecar verbindet. Bei einem lokalen Docker-Host ist er fest auf `127.0.0.1:50051` eingestellt. Bei einem entfernten Host müssen Sie eine Adresse dieses Hosts eingeben, die ioBroker erreichen kann, z. B. `192.168.1.20:50051`.
- **gRPC-Bind-Adresse** (`dockerGrpcBind`, nur für entfernte Hosts, Standardwert `127.0.0.1`): Die IPv4-Adresse der Schnittstelle, auf der der Sidecar lauscht (IPv6 und Hostnamen werden nicht unterstützt; ungültige Werte verhindern den Start des verwalteten Containers). Setzen Sie `0.0.0.0` oder die Schnittstellenadresse des Hosts, da der Sidecar sonst nur über das Loopback des entfernten Hosts erreichbar ist. Bei einem lokalen Docker-Host wird ein gespeicherter Nicht-Loopback-Wert auf `127.0.0.1` zurückgesetzt. Eine Docker-API-URL mit einer beliebigen Nicht-Loopback-Adresse (einschließlich der eigenen LAN-Adresse von ioBroker) gilt als entfernt. Der Sidecar lauscht immer auf Port 50051, verwenden Sie daher diesen Port im gRPC-Endpunkt.

Die Ports eines Containers auf einem entfernten Host werden dem js-controller (`declareUsedResources`) nicht als auf dem ioBroker-Host belegt gemeldet. Lokale Installationen behalten den Loopback-Standardwert und sind davon nicht betroffen.

**Sicherheit:** Die Docker-HTTP-API (Port 2375) ist unverschlüsselt und nicht authentifiziert; wer sie erreichen kann, hat root-äquivalente Kontrolle über den Host. Auch der gRPC-Port ist unverschlüsselt und nicht authentifiziert; wird er an eine Nicht-Loopback-Adresse gebunden, ist er für alle Hosts in diesem Netzwerk sichtbar. Verwenden Sie die HTTPS-Docker-API mit Client-Zertifikaten (TLS), betreiben Sie sie nur in einem vertrauenswürdigen Netzwerk und beschränken Sie den Zugriff auf beide Ports mit einer Firewall auf den ioBroker-Host.

#### Anwendungsfallaktivierung

Auf der Registerkarte „Basiskonfiguration“ können Sie die Anwendungsfälle LPC und LPP unabhängig voneinander aktivieren oder deaktivieren:

- **LPC aktivieren** (Standard: aktiviert) – aktiviert die Begrenzung des Stromverbrauchs. Geben Sie die vertraglich vereinbarte maximale Stromverbrauchsmenge ein, die Sie von Ihrem Energieversorger erhalten haben.
- **Aktivieren Sie LPP** (Standard: deaktiviert) – aktiviert die Begrenzung der Stromerzeugung. Geben Sie die vertraglich vereinbarte maximale Produktionsleistung ein (z. B. die Nennleistung Ihrer PV-Anlage).

Wenn die Steuereinheit mit demselben Subnetz verbunden ist, sollte sie in der Liste der erkannten Geräte angezeigt werden. Wählen Sie sie aus und speichern Sie die Konfiguration. Die SKI dieses Adapters wurde beim ersten Start des gRPC-Containers generiert. Sie ist im QR-Code oben rechts codiert. Sie wird möglicherweise für die Kopplung der Steuereinheit mit diesem benutzerdefinierten Energiemanager benötigt.

#### Energieschutz

Auf der Registerkarte **„LPC-Energieschutz“** können Sie Energieschutzmechanismen definieren, die Verbrauchergeräte (EEBUS oder manuell) steuern. Auf der Registerkarte **„LPP-Energieschutz** “ (nur sichtbar, wenn LPP aktiviert ist) können Sie Energieschutzmechanismen für Produktionsgeräte definieren. Für jeden Energieschutzmechanismus erstellt der Adapter Objekte, mit denen der Energiemanager überwacht und gesteuert werden kann.

### iobroker-Objekte

Staaten im Zusammenhang mit allgemeinen Adapterinformationen:

- info.connection: Verbindung zum gRPC-Server
- info.discoveredDevices: Liste der erkannten EEBUS-Geräte
- info.ski: die SKI dieser Adapterinstanz

Staaten im Zusammenhang mit LPC (unter `LPC/`):

- LPC.state: Der Status des LPC-Anwendungsfalls; siehe die oben erwähnte EEBUS-Anwendungsfallspezifikation.
- LPC.limit: Aktueller Verbrauchsgrenzwert, der von der Steuereinheit gesendet wird, falls der Grenzwert aktiv ist
- LPC.limitDuration: Dauer des aktiven Verbrauchslimits
- LPC.limitMinutesToday: Gesamtdauer der Dimmung. Laut Gesetz darf diese 2 Stunden pro Tag nicht überschreiten. Sollte sie überschritten werden, wenden Sie sich bitte an Ihren Energieversorger.

Staaten im Zusammenhang mit LPP (unter `LPP/` (nur wenn LPP aktiviert ist):

- LPP.state: der Zustand des LPP-Anwendungsfalls (dieselbe Zustandsmaschine wie LPC)
- LPP.limit: Aktuelles Produktionslimit, das von der Steuereinheit gesendet wird, falls das Limit aktiv ist
- LPP.limitDuration: Dauer des aktiven Produktionslimits
- LPP.limitMinutesToday: Gesamtdauer der Produktionsdrosselung

Staaten, die mit allen Energieschutzmaßnahmen in Verbindung stehen (unter `LPC.EnergyGuards.Guard_{name}/` oder `LPP.EnergyGuards.Guard_{name}/`):

- Prozentsatz: Prozentsatz des Steuerkastenlimits, der diesem Gerät während einer Beschränkung zugewiesen werden soll
- currentLimit: Falls nicht null, das aktuell aktive Limit für dieses Gerät
- failsafeLimit: Maximale Leistungsaufnahme im Failsafe-Modus des Geräts. Durch Schreiben in diesen Zustand wird die Konfiguration eines EEBus-Geräts geändert.
- lastHeartbeat: Zeitpunkt des letzten vom Gerät empfangenen Herzschlags (Timeout entspricht dem für die Verbindung mit der Steuereinheit konfigurierten Wert)

Staaten im Zusammenhang mit EEBUS-Energieschutzsystemen:

- eebusConnected: true, wenn eine EEBUS-Verbindung zum Gerät besteht.
- Bestätigter Grenzwert: Wenn der Energiewächter einen Grenzwert festgelegt hat, zeigt dieser Wert den vom überwachten Gerät bestätigten Wert an.
- manuelle Begrenzung: Wenn vom Steuergerät keine Begrenzung festgelegt wurde, können Benutzer ihre eigenen Begrenzungen festlegen.

Staaten im Zusammenhang mit manuellen Energieschutzvorrichtungen:

- Heartbeat: Das Benutzerskript muss diesen Zustand regelmäßig schreiben, um zu signalisieren, dass sich das steuerbare Gerät in einem Zustand befindet, in dem es gedimmt werden kann.
- verbunden: Wenn manuelle Herzschläge rechtzeitig empfangen werden, ist dieser Wert wahr, andernfalls falsch. Kann bei Bedarf direkt eingestellt werden.

Ein Beispiel für einen manuellen Schutz finden Sie im Ordner „doc“.

**Hinweis:** Beim Upgrade von einer Version ohne LPP-Unterstützung werden vorhandene LPC-Zustände automatisch migriert. `info.*` Zu `LPC.*` und Energieschutzobjekte von `EnergyGuards.Guard_*` Zu `LPC.EnergyGuards.Guard_*` Benutzerskripte, die auf die alten Pfade verweisen, müssen aktualisiert werden.

### Verhalten

Wenn die Steuereinheit einen aktiven Grenzwert sendet, verteilt der Adapter diesen an alle konfigurierten Energiewächter entsprechend ihrer prozentualen Einstellung.

**So funktionieren Prozentrechnungen:**

Jeder Energiewächter verfügt über einen voreingestellten Prozentsatz, der seinen Anteil am Gesamtbudget definiert. Die Verteilung hängt nicht davon ab, ob ein Wächter gerade angeschlossen oder getrennt ist – jeder Wächter nimmt immer teil.

- Wenn die Summe aller Prozentsätze kleiner oder gleich 100 % ist, erhält jeder Wachmann seinen festgelegten Anteil am Budget.
- Wenn die Summe 100 % übersteigt, werden alle Prozentsätze proportional heruntergerechnet, sodass sie innerhalb von 100 % liegen.

**Ausfallsichere Grenzwerte:**

Jeder Energiewächter verfügt über eine Ausfallsicherheitsgrenze (die Mindestleistung, die er stets beziehen oder erzeugen darf). Der Verteilungsalgorithmus durchläuft die Wächter: Ist der prozentuale Anteil eines Wächters am verbleibenden Budget niedriger als seine Ausfallsicherheitsgrenze, wird der Wächter auf diese Grenze festgelegt und der entsprechende Betrag vom Budget abgezogen. Dieser Vorgang wird wiederholt, bis keine Wächter mehr festgelegt werden müssen. Das verbleibende Budget wird dann proportional unter den nicht festgelegten Wächtern verteilt.

**Beispiel:** Die Steuereinheit hat eine Leistungsgrenze von 4200 W. Schutzfunktion A ist zu 70 % ausgelegt und verfügt über eine Ausfallsicherung von 4200 W. Schutzfunktion B ist zu 30 % ausgelegt und verfügt über keine Ausfallsicherung.

- Der prozentuale Anteil von Schutz A würde 2940 W betragen, aber seine Ausfallsicherung erfordert 4200 W → auf 4200 W festgelegt.
- Restbudget = 0W. Wache B erhält den Mindestbetrag von 1W (Minimum, unterscheidbar von „kein Limit“).

**Beispiel:** Die Steuereinheit ist auf 4200 W begrenzt. Schutzfunktion A hat 70 % Auslöseleistung und keine Ausfallsicherung. Schutzfunktion B hat 30 % Auslöseleistung und keine Ausfallsicherung.

- Wachmann A erhält 2940 W (70 %), Wachmann B erhält 1260 W (30 %). Summe = 4200 W.

**Manuelle Grenzwerte:**

Wenn an den EEBUS-Energiewächtern manuelle Grenzwerte eingestellt wurden und die Steuereinheit einen aktiven Grenzwert sendet, setzt der Adapter alle manuellen Grenzwerte zurück, bevor er den Grenzwert der Steuereinheit anwendet. Manuelle Grenzwerte können nicht eingestellt werden, solange ein Grenzwert der Steuereinheit aktiv ist.

**Unabhängigkeit:**

LPC und LPP arbeiten unabhängig voneinander – eine Verbrauchsbegrenzung der Steuereinheit hat keinen Einfluss auf die Produktionsanlagen und umgekehrt.

### Testen

Bevor Sie Ihr System mit einer echten Steuereinheit verbinden, sollten Sie es mit einem Simulator testen, zum Beispiel mit dem Simulator [https://github.com/FernetMenta/eebus-device-tester.](https://github.com/FernetMenta/eebus-device-tester) Wenn Sie einen Browser von einem anderen Rechner als dem, auf dem der Gerätetester ausgeführt wird, verwenden möchten, müssen Sie in der Umgebungsvariablen WEB\_ADDR die öffentliche IP-Adresse dieses Rechners angeben. Beispiel:

```
WEB_ADDR=192.168.171.49 ./device-tester -p 4815 -c cert.pem -k key.pem
```

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- fix: on heartbeat timeout of an EEBUS guard the EG heartbeat is now actually stopped, so the device enters failsafe. When the device's heartbeat returns, the EG heartbeat is restarted and a limit is written so the device leaves failsafe. This also ends the endless "Heartbeat timeout" warnings.
- change: default heartbeat timeout raised from 30 to 60 seconds

### 1.5.3 (2026-12-11)
- fix: translate the new remote Docker admin strings (#113)

### 1.5.2 (2026-12-10)
- fix: support managed containers on remote Docker hosts with an explicit gRPC endpoint and bind address; remote ports are no longer registered as used locally; document security concerns (#112)
- update dependencies

### 1.5.1 (2026-12-08)

- fix: reconnect to the gRPC server after a successful (re)start. A stale shutdown flag suppressed all reconnect scheduling (#94)

### 1.5.0 (2026-12-07)

- bump eebus-grpc container to 2.1.0

### 1.4.1 (2026-12-07)

- bump eebus-grpc container to 2.0.5

## License

Copyright (c) 2024-2026 FernetMenta <fernetmenta@online.de>

                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
Everyone is permitted to copy and distribute verbatim copies
of this license document, but changing it is not allowed.

                            Preamble

The GNU General Public License is a free, copyleft license for
software and other kinds of works.

The licenses for most software and other practical works are designed
to take away your freedom to share and change the works. By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users. We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors. You can apply it to
your programs, too.

When we speak of free software, we are referring to freedom, not
price. Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights. Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received. You must make sure that they, too, receive
or can get the source code. And you must show them these terms so they
know their rights.

Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software. For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so. This is fundamentally incompatible with the aim of
protecting users' freedom to change the software. The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable. Therefore, we
have designed this version of the GPL to prohibit the practice for those
products. If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary. To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

0. Definitions.

"This License" refers to version 3 of the GNU General Public License.

"Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

"The Program" refers to any copyrightable work licensed under this
License. Each licensee is addressed as "you". "Licensees" and
"recipients" may be individuals or organizations.

To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy. The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

A "covered work" means either the unmodified Program or a work based
on the Program.

To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy. Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

To "convey" a work means any kind of propagation that enables other
parties to make or receive copies. Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License. If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

1. Source Code.

The "source code" for a work means the preferred form of the work
for making modifications to it. "Object code" means any non-source
form of a work.

A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form. A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities. However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work. For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

The Corresponding Source for a work in source code form is that
same work.

2. Basic Permissions.

All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met. This License explicitly affirms your unlimited
permission to run the unmodified Program. The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work. This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force. You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright. Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

Conveying under any other circumstances is permitted solely under
the conditions stated below. Sublicensing is not allowed; section 10
makes it unnecessary.

3. Protecting Users' Legal Rights From Anti-Circumvention Law.

No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

4. Conveying Verbatim Copies.

You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

5. Conveying Modified Source Versions.

You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit. Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

6. Conveying Non-Source Forms.

You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling. In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage. For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product. A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

"Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source. The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information. But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed. Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

7. Additional Terms.

"Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law. If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it. (Additional permissions may be written to require their own
removal in certain cases when you modify the work.) You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10. If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term. If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

8. Termination.

You may not propagate or modify a covered work except as expressly
provided under this License. Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License. If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

9. Acceptance Not Required for Having Copies.

You are not required to accept this License in order to receive or
run a copy of the Program. Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance. However,
nothing other than this License grants you permission to propagate or
modify any covered work. These actions infringe copyright if you do
not accept this License. Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

10. Automatic Licensing of Downstream Recipients.

Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License. You are not responsible
for enforcing compliance by third parties with this License.

An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations. If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License. For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

11. Patents.

A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based. The
work thus licensed is called the contributor's "contributor version".

A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version. For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement). To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients. "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License. You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

12. No Surrender of Others' Freedom.

If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License. If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all. For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

13. Use with the GNU Affero General Public License.

Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work. The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

14. Revised Versions of this License.

The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time. Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

Each version is given a distinguishing version number. If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation. If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

Later license versions may give you additional or different
permissions. However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

15. Disclaimer of Warranty.

THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW. EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE. THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU. SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

16. Limitation of Liability.

IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

17. Interpretation of Sections 15 and 16.

If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

To do so, attach the following notices to the program. It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License. Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

The GNU General Public License does not permit incorporating your program
into proprietary programs. If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library. If this is what you want to do, use the GNU Lesser General
Public License instead of this License. But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
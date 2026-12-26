---
chapters: {"pages":{"en/adapterref/iobroker.go-e-charger/README.md":{"title":{"en":"ioBroker.go-eCharger"},"content":"en/adapterref/iobroker.go-e-charger/README.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md":{"title":{"en":"Migrating from the go-e adapter (ioBroker.go-e) to go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md":{"title":{"en":"Umstieg vom go-e-Adapter (ioBroker.go-e) auf go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.go-e-charger/README.md
title: ioBroker.go-eCharger
hash: F+Qh2RGJfF7gUN4jFqlLOJv4qSCnljZb4Q0rz9Qhn4k=
---
![Logo](../../../en/adapterref/iobroker.go-e-charger/admin/go-eCharger.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.go-e-charger?style=flat-square)
![Downloads](https://img.shields.io/npm/dm/iobroker.go-e-charger?label=npm%20downloads&style=flat-square)
![node-lts](https://img.shields.io/node/v-lts/iobroker.go-e-charger?style=flat-square)
![Libraries.io-Abhängigkeitsstatus für die neueste Version](https://img.shields.io/librariesio/release/npm/iobroker.go-e-charger?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/hombach/iobroker.go-e-charger?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub-Commit-Aktivität](https://img.shields.io/github/commit-activity/m/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub-Issues](https://img.shields.io/github/issues/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub-Workflow-Status](https://img.shields.io/github/actions/workflow/status/hombach/iobroker.go-e-charger/test-and-release.yml?branch=master&logo=github&style=flat-square)
![CodeQL](https://github.com/hombach/ioBroker.go-e-charger/actions/workflows/codeql-analysis.yml/badge.svg)
![Appveyor-CI](https://ci.appveyor.com/api/projects/status/github/hombach/ioBroker.go-e-charger?branch=master&svg=true)
![SNYK bekannte Schwachstellen](https://snyk.io/test/github/hombach/ioBroker.go-e-charger/badge.svg)
![Beta](https://img.shields.io/npm/v/iobroker.go-e-charger.svg?color=red&label=beta)
![Stabil](https://iobroker.live/badges/go-e-charger-stable.svg)
![Installiert](https://iobroker.live/badges/go-e-charger-installed.svg)
![NPM](https://nodei.co/npm/iobroker.go-e-charger.png?downloads=true)

# ioBroker.go-eCharger

## Versionen

## Sentry

Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden. Weitere Informationen und Hinweise zum Deaktivieren der Fehlerberichterstattung finden Sie in der [Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry#plugin-sentry) !

## ioBroker-Adapter für go-e Charger EV-Wallboxen

Dieser Adapter integriert eine oder mehrere go-e Charger Wallboxen in Ihre ioBroker-Hausautomation. Er fragt jede Wallbox zyklisch über ihre lokale HTTP-API ab, stellt alle relevanten Daten gemäß den ioBroker-Statusmeldungen bereit und ermöglicht Ihnen die direkte Steuerung des Ladevorgangs von Ihrem Smart Home aus.

Weitere Informationen zur go-e Charger Hardware finden Sie auf der Website des Herstellers: [go-e GmbH](https://go-e.com) .

### Merkmale

- unterstützt mehrere go-e Ladegeräte innerhalb einer einzigen Adapterinstanz

- Überwachung des Fahrzeugzustands, der Ladeleistung, des Ladestroms, der Netzphasen und der Energiestatistik

- **ChargeNOW** – Sofortiger Ladevorgang mit einstellbarem Strom

- **ChargeManager** – automatisches Laden von PV-Überschussstrom: Der Ladestrom wird kontinuierlich an die verfügbare Solarenergie angepasst und berücksichtigt dabei den Hausverbrauch sowie den Ladezustand Ihrer Heimbatterie. Das Laden Ihres Elektrofahrzeugs kann verzögert werden, bis die Heimbatterie einen konfigurierbaren Mindestladezustand erreicht hat.

  > **Hinweis:** Wenn ChargeManager auf mehreren Ladegeräten gleichzeitig aktiviert ist, wird der verfügbare Überschuss in der Reihenfolge der Wallbox-Liste auf diese aufgeteilt – siehe [Mehrere Wallboxen mit einem PV-Überschuss](#several-wallboxes-on-one-pv-surplus) .

- Umschaltung zwischen einphasigem und dreiphasigem Laden (Hardwaregeneration 3 und neuer)

- Energiestatistik pro RFID-Karte (Kartenname, ID und geladene Energie)

- Diagnosedatenpunkte pro Wallbox: Temperaturen, Fehlercode und -text, der eigene Ladegrund der Wallbox (`modelStatus`), Strom, Leistung und Leistungsfaktor pro Phase, Kabelkodierung und -verriegelung, WLAN und Seriennummer - siehe [Diagnosedatenpunkte](#diagnostic-datapoints)

- Nur-Lese-Modus pro Wallbox – Überwachung des Ladegeräts ohne Senden **von** Steuerbefehlen (keine Ladungsabgabe, kein Ladestrom, keine Phasenumschaltung), z. B. wenn der Ladevorgang extern gesteuert oder der Zugriff über RFID-Tags verwaltet wird.

Getestet mit den Firmware-Versionen V033, V040.0, V041.0, V054.7, V054.11, V055.5, V055.7, V055.8, V56.1, V56.2, V56.8, V56.9, V56.11, V57.0, V57.1, V59.4, V60.0, V60.1, V60.2, V60.4, V60.5, V60.6 sowie mit bis zu 3 parallel betriebenen Ladestationen.

### Anforderungen

- Bei Hardware-Generation 3 und 4 (z. B. HOME+, HOMEfix, Gemini) muss "HTTP API v1" in der go-e App aktiviert werden.
- Für die Phasenumschaltung müssen Sie zusätzlich "HTTP API v2" in Ihrer go-e-App aktivieren (Hardwaregeneration 3 und neuer).
- Ladestationen ohne HTTP API v1 (z. B. go-e Charger CORE / PRO mit Firmware 60.x) werden automatisch erkannt und ausschließlich über "HTTP API v2" gelesen und gesteuert, die in der go-e App aktiviert werden muss. Bei diesen Ladestationen erteilt und entzieht der Adapter die Ladefreigabe über den Force-State (`frc` ein / aus) und setzt den Ladestrom mit `amp`. Ein Passwortschutz (Authentifizierung) der lokalen HTTP API wird derzeit noch nicht unterstützt; wie sich die Ladestation mit einem solchen Schutz verhält (`hsa`), ist von go-e nicht dokumentiert und nicht verifiziert (eine go-e CORE mit Firmware 60.4 beantwortet lokale Leseanfragen mit `hsa` aktiviert, und ihre App bietet keine Passworteinstellung).
- Eine Ladestation, die eine RFID-/App-Autorisierung verlangt, ignoriert die Ladefreigabe (Force-State), bis sie autorisiert wurde; der Adapter protokolliert dies einmalig. Für Ladestationen, die ausschließlich über HTTP API v2 genutzt werden, startet die Option "Transaktion ohne RFID bei reinen API-v2-Ladestationen starten (trx=0)" in den Ladestation-Einstellungen vor jeder Freigabe eine Transaktion ohne Karte, solange ein Fahrzeug angesteckt ist. Sie ist standardmäßig deaktiviert, da sie den RFID-/App-Zugriffsschutz der Ladestation umgeht.

## Konfiguration

Fügen Sie für jedes go-e Ladegerät einen Eintrag in die Wallbox-Liste ein und geben Sie dessen IP-Adresse ein. Optional können Sie jedem Ladegerät einen Namen zuweisen.

Aktivieren Sie **den Nur-Lese-Modus** für ein Ladegerät, wenn der Adapter dessen Daten nur lesen, aber niemals beschreiben soll. Im Nur-Lese-Modus sendet der Adapter keinerlei Steuerbefehle – weder die Ladefreigabe noch den Ladestrom noch die Phasenumschaltung. Die Zustände „ChargeNOW“ und „ChargeManager“ können weiterhin umgeschaltet werden, haben aber keine Auswirkung auf ein Ladegerät im Nur-Lese-Modus. Verwenden Sie diesen Modus, wenn der Ladevorgang der Wallbox von einem anderen System gesteuert oder lokal über RFID-Tags verwaltet wird.

Die Abfragezykluszeit legt fest, wie oft der Adapter Daten von den Ladegeräten abruft und den Ladestrom anpasst (Minimum 3 Sekunden, Standard 10 Sekunden).

#### Strombegrenzungen pro Wanddose

Jeder Wallbox kann optional ein eigener **minimaler** und **maximaler Ladestrom** \[A] zugewiesen werden. Diese Werte gelten **sowohl** für ChargeManager (PV-Überschuss) als auch für ChargeNOW, beispielsweise um ein einzelnes Ladegerät zu drosseln oder die Last zwischen mehreren Boxen an einer gemeinsamen Stromversorgung auszugleichen.

- Der Wert `0` bedeutet "nicht gesetzt": Das Minimum fällt auf die technische Untergrenze von 6 A zurück, und das Maximum fällt auf den **maximalen Ladestrom pro Wallbox** aus den Standardeinstellungen zurück.
- Ein Maximum pro Box kann eine Ladestation nur unter den Standardwert senken, niemals über ihn anheben.
- Wenn der konfigurierte Minimalwert höher als der Maximalwert ist, wird der Minimalwert auf den Maximalwert begrenzt und eine Warnung protokolliert.

Der Adapter liest außerdem die von jedem Ladegerät gemeldeten Stromgrenzen – den absoluten Maximalstrom, die Kabelstrombegrenzung und (über API v2) den minimalen Ladestrom – und integriert diese in die effektiven Grenzwerte, sodass ein Ladegerät nie über die Grenzen seiner Hardware oder des angeschlossenen Kabels hinaus belastet wird. Die erfassten Grenzwerte werden veröffentlicht als `Wallbox_X.info.hardwareMaxChargeCurrent` Und `Wallbox_X.info.hardwareMinChargeCurrent` um Ihnen bei der Auswahl sinnvoller Preise pro Box zu helfen.

### PV-Überschussladung mit ChargeManager

ChargeManager berechnet den Ladestrom anhand numerischer ioBroker-Zustände, die von einem Energiemanagementsystem, Wechselrichter, Zähler oder einer benutzerdefinierten Datenquelle bereitgestellt werden. Er ist herstellerunabhängig, die ausgewählten Zustände müssen jedoch die unten beschriebenen Größen repräsentieren.

Die Konfigurationsseite des ChargeManagers ist in drei Blöcke gegliedert, die dem Ablauf der Berechnung folgen. Optionen stehen direkt neben dem Objekt, zu dem sie gehören, Felder, die für die aktuelle Auswahl nicht zutreffen, sind ausgeblendet, und jedes Wertefeld zeigt seine Einheit an:

| Block                   | Einstellungen                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Überschusseingang**   | **Überschussquelle**; für _PV-Erzeugung und Hausverbrauch_: Objekte für die Solarleistung und den Hausverbrauch, jeweils mit ihrer Option Negieren, _Ladestationsverbrauch ist enthalten_ und die optionale **Einspeisegrenze**; für _Netzzähler_ oder bei aktivierter Einspeisegrenze: Objekt für die Netzleistung mit Negieren, Nur Ack-Werte und maximalem Alter \[s]; bei aktiver Einspeisegrenze außerdem Importschwelle \[W], Importdauer \[min] und Entspannungsrate \[W/min] |
| **Heimspeicher**        | **Heimspeicher-Modus**; sofern nicht _Deaktiviert_: SoC-Objekt, SoC-Hysterese \[%] und maximales SoC-Alter \[s]; im Modus _Batterie-Priorität_ zusätzlich bis zu maximaler Batterie-Bonus \[W]                                                                                                                                                                                                                                                                                       |
| **Überschusssteuerung** | Netzreserveleistung \[W], minimaler ChargeManager-Strom \[A] und die optionale **gelernte Ladeleistung**                                                                                                                                                                                                                                                                                                                                                                             |

Wählen Sie im ersten Block die **Überschussquelle** aus und konfigurieren Sie anschließend die Objekt-IDs der folgenden Zustände:

- _PV-Erzeugung und Hausverbrauch_ (Standard): aktuell verfügbare Solarleistung \[W] und aktueller Hausstromverbrauch \[W]
- _Netzzähler (vorzeichenbehafteter Bezug/Einspeisung)_: aktuelle Netzleistung \[W], siehe unten [Netzzähler-Eingang](#grid-meter-input)
- Aktueller Ladezustand Ihrer Heimbatterie \[%] (nur in den batteriegesteuerten Modi erforderlich, siehe _Heimbatteriemodus_ unten)

#### Eingabeanforderungen

| Eingang                      | Erwartungswert                | Einheit | Zeichen             |
| ---------------------------- | ----------------------------- | ------- | ------------------- |
| Solarenergie                 | Aktuelle PV-Gesamterzeugung   | W       | Positive Generation |
| Stromverbrauch im Haushalt   | Gesamtnachfrage der Haushalte | W       | Positiver Konsum    |
| Ladezustand der Heimbatterie | Aktueller Batterieladestand   | %       | 0 bis 100           |

Alle konfigurierten Datenpunkte müssen numerische Werte enthalten. Leistungswerte in kW müssen vor der Auswahl in W umgerechnet werden. Wenn eine Quelle die PV-Erzeugung oder den Haushaltsverbrauch mit umgekehrtem Vorzeichen meldet, aktivieren Sie neben dem Objekt **Solarleistung umkehren** bzw. **Hausverbrauch umkehren** (Standard: deaktiviert). Ist nur ein einzelner Wert für Netzbezug/Netzeinspeisung verfügbar, verwenden Sie stattdessen die Eingabe Netzzähler anstelle der beiden oben genannten Werte.

Ist kein Heimspeicher installiert, stellen Sie den **Heimspeichermodus** auf _„Deaktiviert“_ (siehe unten). Es muss kein Ladezustand des Speichers konfiguriert werden, und ChargeManager lädt ausschließlich mit dem verfügbaren PV-Überschuss. Die frühere Problemumgehung mit dem Hilfszustand (ein konstanter Zustand, der auf … gesetzt ist) wird dadurch nicht mehr unterstützt. `Settings.Setpoint_HomeBatSoC`) wird nicht mehr benötigt.

#### Wallbox-Verbrauch im Haushaltsverbrauchswert

**Der Stromverbrauch des Ladegeräts wird in den Haushaltsstromverbrauch einbezogen,** wenn der ausgewählte Haushaltsstromverbrauch nach dem Ladebeginn um etwa die Ladeleistung ansteigt. ChargeManager addiert dann die gemessene Leistung der Wallbox wieder hinzu, bevor der verfügbare Überschuss berechnet wird. Dadurch wird verhindert, dass der Controller seine eigene Ladelast als zusätzlichen Haushaltsstromverbrauch behandelt.

Lassen Sie die Option deaktiviert, wenn der ausgewählte Zustand den Verbrauch der Wallbox bereits ausschließt.

#### Netzzähler-Eingang

Viele Installationen liefern am Netzanschlusspunkt nur einen Wert mit Vorzeichen (Smart Meter, Shelly 3EM, Wechselrichter `P_Grid`, …). Stellen Sie **Überschussquelle** auf _Netzzähler (Bezug/Einspeisung mit Vorzeichen)_ und wählen Sie diesen Datenpunkt als **Netzleistung** \[W] aus:

| Netzstrom | Bedeutung                    |
| --------- | ---------------------------- |
| positiv   | Bezug (Strom aus dem Netz)   |
| negativ   | Einspeisung (Strom ins Netz) |

Dies entspricht derselben Konvention wie bei der go-e API v2 (`pGrid < 0` = Einspeisung ins Netz). Die Objekte für die PV-Erzeugung und den Hausstromverbrauch werden in diesem Fall nicht verwendet, auch wenn sie noch ausgefüllt sind.

- **Netzleistung negieren** – kehrt das Vorzeichen für Quellen um, die Einspeisung als positiv und Bezug als negativ melden (z. B. ein Fronius `P_Grid`, der mit "Negate" im alten go-e-Adapter verwendet wurde).
- **Nur bestätigte Werte verwenden (ack=true)** – ignoriert Aktualisierungen, die mit `ack=false` geschrieben wurden (z. B. Befehle aus Skripten); der zuletzt bestätigte Wert bleibt in Verwendung.
- **Maximales Alter der Netzleistung** \[s] (Standard 0 = aus) – die Überschussladung stoppt, wenn die Netzleistung innerhalb dieser Zeit nicht aktualisiert wurde, damit ein ausgefallener Zähler das Auto nicht weiterhin aus dem Netz laden lässt.

Der Netzwert enthält immer die Leistung der Wallboxen, daher addiert der ChargeManager die gemessene Wallbox-Leistung stets wieder hinzu (die Option _Ladestationsverbrauch ist enthalten_ wird in diesem Modus nicht verwendet). Ein fehlender, nicht numerischer oder zu alter Netzwert stoppt die Überschussladung, ebenso wie ein ungültiger PV- oder Verbrauchswert. Der Adapter abonniert den Datenpunkt der Netzleistung und verwendet in jedem Zyklus seinen zuletzt akzeptierten Wert.

#### Einspeisegrenze

Mit _PV-Erzeugung und Hausverbrauch_ kann der berechnete Überschuss größer sein als das, was die Anlage tatsächlich liefert: Ein Hybridwechselrichter begrenzt PV und Batterie gemeinsam auf seine AC-Grenze, die Hausbatterie hat eine Entladegrenze oder ist leer. Die Differenz kommt dann aus dem Netz, obwohl der Überschuss ausreichend erscheint. Die optionale **Versorgungsgrenze** (Standard: deaktiviert) erkennt dies anhand der Netzleistung und reduziert den Ladestrom.

Aktivieren Sie **Versorgungsgrenze** und wählen Sie das Objekt **Netzleistung** \[W] aus (Bezug positiv, Einspeisung negativ; Umkehren, Ack-only und maximales Alter funktionieren wie für die Eingabe Netzzähler beschrieben). Die Objekte PV-Erzeugung und Hausverbrauch bleiben die Überschussquelle; die Netzleistung wird nur für die Begrenzung verwendet.

- Während eine ChargeManager-Wallbox lädt und der Netzbezug über dem **Bezugsschwellwert** \[W] (Standard 150) für die **Bezugsdauer** \[Min] (Standard 2) liegt, übernimmt ChargeManager den gesamten Hausverbrauch abzüglich des Bezugs als Versorgungsgrenze. Die Dauer verhindert, dass ein Wechselrichter, der eine Weile braucht, um dem Ladebeginn zu folgen, eine Grenze festlegt. Eine bestehende Grenze wird nach zwei Zyklen gesenkt. Eine solche Absenkung kann auch durch kurze Wolken oder Lastspitzen ausgelöst werden. Danach steigt die Grenze nur noch schrittweise mit der konfigurierten Lockerungsrate (Standard 250 W/min).
- Der Überschuss wird anschließend auf die Versorgungsgrenze abzüglich der restlichen Hauslast und der Netzreserve begrenzt. Mehrere Wallboxen teilen sich die Grenze in der Reihenfolge der Liste. Ein Abfall um ein Ampere wird sofort nachvollzogen. Die automatische Phasenumschaltung und das Gesamtstrombudget arbeiten mit dem begrenzten Wert. Liegt die Grenze unter dem Dreiphasen-Minimum, wird ein Ladevorgang auf eine Phase umgeschaltet, statt ihn zu stoppen.
- Ohne Netzbezug steigt die Grenze mit der **Lockerungsrate** \[W/min] (Standard 250). Sie wird aufgehoben, sobald sie die Wallboxen nicht mehr begrenzt, also nicht mehr unter deren maximalem Strom auf drei Phasen bzw. unter dem Gesamtstrombudget, falls dieses niedriger ist. Sie wird ebenfalls aufgehoben, wenn keine Wallbox mehr von ChargeManager gesteuert wird, und sie wird nicht über Neustarts des Adapters hinweg gespeichert.
- Ein fehlender, nicht numerischer oder zu alter Netzwert zählt als kein Netzbezug: Die Grenze lockert sich, und das Laden mit Überschuss läuft weiter.

Die Versorgungsgrenze wird nicht mit der Überschussquelle _Netzzähler_ verwendet, denn dort senkt ein Netzbezug den Überschuss bereits.

#### Berechnung

ChargeManager verwendet die folgende Berechnung einmal pro Abfragezyklus:

```text
available power =
    solar power
  - home power consumption
  + wallbox power, if it is included in home power consumption
  - grid reserve
  + battery bonus (Battery priority mode only)

grid meter input:
available power =
  - grid power (import positive, export negative)
  + wallbox power
  - grid reserve
  + battery bonus (Battery priority mode only)

target current = floor(available power / 230 V / active phases)
```

Bei _PV-Erzeugung und Hausverbrauch_ kann die optionale Versorgungsgrenze die berechnete verfügbare Leistung begrenzen (siehe [Versorgungsgrenze](#supply-limit)). Ist die gelernte Ladeleistung aktiviert, ist der Sollstrom der höchste Strom, dessen gelernte Leistung in die verfügbare Leistung passt (siehe [Gelernte Ladeleistung](#learned-charging-power)).

Sieben Einstellungen auf der ChargeManager-Konfigurationsseite beeinflussen diese Berechnung:

- **Heimbatteriemodus** (Standardeinstellung: _Batteriepriorität_ ) – wie die Heimbatterie berücksichtigt wird:
  - _Deaktiviert_ – es wird keine Heimbatterie verwendet. Es muss kein SoC-Status konfiguriert werden, und dem Fahrzeug wird keine Batterieleistung zugewiesen.
  - _Mindest-SOC_ – Das Laden von Elektrofahrzeugen ist unterhalb dieses Wertes blockiert. `Settings.Setpoint_HomeBatSoC` Die Batterie trägt jedoch niemals zur Stromversorgung des Autos bei.
  - _Batteriepriorität_ – wie oben, zuzüglich des unten beschriebenen Batteriebonus.
- **SoC-Hysterese** \[%] (Standard 0) – wie weit der SoC unter den Mindestwert fallen darf, bevor ein _laufender_ Controller stoppt. Dadurch wird verhindert, dass ein Akku, der sich nahe seinem Mindestwert befindet, die Ladefreigabe in jedem Zyklus umschaltet; zum Starten ist weiterhin der volle Mindest-SoC erforderlich.
- **Maximales Batterie-SoC-Alter** \[s] (Standard 0 = aus) – Die Überschusssteuerung stoppt, wenn der SoC-Zustand innerhalb dieser Zeit nicht aktualisiert wurde, sodass ein toter Hilfszustand das Auto nicht stillschweigend weiter aufladen kann.
- **Netzreserveleistung** \[W] (Standard 100) – Leistung, die im Stromnetz freigehalten wird, anstatt dem Fahrzeug zugewiesen zu werden. Erhöhen Sie diesen Wert, um mehr Sicherheitsreserve zu gewährleisten; stellen Sie ihn auf ein. `0` den gesamten Überschuss dem Auto übergeben.
- **Maximaler Batteriebonus** \[W] (Standardwert 2000) – wie viel zusätzliche Leistung über den reinen Solarstromüberschuss hinaus entnommen werden kann, solange sich der Hausspeicher über seinem Mindestladezustand befindet. Der Bonus beträgt `0` Wenn der Akku genau den minimalen Ladezustand (SoC) erreicht hat und dieser linear bis zum Maximum ansteigt, je näher der Akku 100 % kommt, ermöglicht ein vollerer Akku ein schnelleres Laden des Autos. Stellen Sie es so ein: `0` Das Fahrzeug wird ausschließlich mit dem gemessenen Solarstromüberschuss geladen, ohne dass die Heimbatterie jemals in das Auto entladen wird.
- **Minimaler Ladestrom des ChargeManagers** \[A] (Standardwert 6) – der Überschussladestrom, unterhalb dessen das Ladegerät nach kurzer Verzögerung abgeschaltet wird. Dies gilt nur für das Laden von PV-Überschussstrom.
- **Die Ladeleistung des Fahrzeugs pro Ladestrom lernen** (Standard: aus) - siehe [Gelernte Ladeleistung](#learned-charging-power) unten.

Der **maximale Ladestrom pro Wallbox** \[A] (Standard 16, bis 32) wird auf der **Standardeinstellungsseite** konfiguriert, nicht hier: Er ist die Obergrenze und der Standardwert für jede einzelne Wallbox und kein Einstellwert von ChargeManager. Er begrenzt den Strom, den der Adapter einer **einzelnen** Wallbox jemals zuweisen kann, und zwar in **sowohl** ChargeManager (PV-Überschuss) **als auch** ChargeNOW. Eine engere Grenze lässt sich in der Wallbox-Liste pro Box festlegen. Die Summe der Ströme aller Wallboxen wird davon getrennt durch den **maximalen Gesamtladestrom** begrenzt.

> **⚠️ Setzen Sie den maximalen Ladestrom pro Wallbox nicht höher, als Ihre go-e-Charger-Hardware und der Stromkreis, der diese Wallbox versorgt, zulassen.** Die go-e-Charger-Modelle sind für unterschiedliche Maximalströme ausgelegt (z. B. 16 A oder 32 A). Die tatsächliche Grenze hängt außerdem von Ihrem Kabel, Stecker und Ihrer Verkabelung ab. Ein Wert oberhalb der Nennwerte von Hardware oder Stromkreis kann Schutzeinrichtungen auslösen oder Geräte beschädigen. Behalten Sie im Zweifel den Standardwert von 16 A bei.

In den batterieschonenden Modi ist das Laden von Elektrofahrzeugen unten deaktiviert. `Settings.Setpoint_HomeBatSoC` Die Heimbatterie hat somit Priorität. Der Ladevorgang beginnt, sobald der interne Zielwert 10 A erreicht (oder der Mindeststrom, falls dieser höher eingestellt ist); anschließend wird der Ladestrom bis zum Erreichen des Mindeststroms kontinuierlich angepasst. Der berechnete Strom ist auf den konfigurierten Maximalwert begrenzt, und der interne Zielwert ändert sich um maximal 1 A pro Abfragezyklus, um plötzliche Änderungen zu vermeiden.

#### Gelernte Ladeleistung

Der Sollstrom geht davon aus, dass jedes Ampere 230 V pro Phase zieht. Manche Fahrzeuge nehmen den eingestellten Strom voll auf, aber bei niedrigem Strom mit einem geringen Leistungsfaktor, sodass sie deutlich weniger Leistung benötigen als angenommen: Ein Renault Zoe zieht auf drei Phasen bei 8 A 4,1 kW statt 5,5 kW, und der Regler hielt 8 A bei 6 kW Überschuss, während der Rest ins Netz ging. Mit **Die Ladeleistung des Fahrzeugs pro Ladestrom lernen** (Standard: aus) lernt ChargeManager, welche Leistung das angeschlossene Fahrzeug tatsächlich aufnimmt:

- Während das Fahrzeug lädt, wird die gemessene Ladeleistung des an der Wallbox eingestellten Stroms je Phasenanzahl gelernt, sobald die Wallbox zweimal hintereinander denselben Strom meldet. Ein Messwert, bei dem das Fahrzeug weniger als 85 % des eingestellten Stroms aufnimmt, wird nicht gelernt: Dann lässt das Fahrzeug am Ende des Ladevorgangs nach, und das spiegelt nicht die Leistung dieses Stroms wider.
- Der Sollstrom ist der höchste Strom, dessen gelernte Leistung in die verfügbare Leistung passt. Ein Strom, der noch nicht gelernt wurde, wird aus einem gelernten Wert abgeschätzt, der höchstens 2 A darüber liegt. Ohne einen solchen Wert wird mit mindestens 230 V pro Phase gerechnet, weil der Leistungsfaktor mit steigendem Strom zunehmen kann.
- Die nächsthöhere Stufe wird gesetzt, sobald ihre gelernte Leistung passt. Eine Stufe, die noch nicht gelernt wurde, wartet weiterhin, bis der Sollstrom 2 A höher liegt, wie ohne Lernen. Der Weg nach unten bleibt unverändert.
- Die gelernten Werte gehören zum Fahrzeug: Sie werden vergessen, wenn das Fahrzeug abgesteckt wird, wenn ChargeManager die Wallbox übernimmt und wenn der Adapter neu startet. Das Debug-Log zeigt sie in der ChargeManager-Zeile jeder Wallbox an.
- Das automatische Umschalten zwischen einer und drei Phasen rechnet weiterhin mit 230 V pro Phase.

#### Mehrere Wandkästen an einem PV-Überschuss

Der Überschuss ist eine gemeinsam genutzte Ressource und wird daher auf die Wallboxen aufgeteilt, anstatt jeder einzelnen vollständig zur Verfügung zu stehen. Die Wallboxen werden in der **Reihenfolge ihrer Liste** bedient, was gleichzeitig ihre Priorität bestimmt: Die erste Wallbox erhält so viel Überschuss wie möglich, die nachfolgenden Wallboxen erhalten nur den verbleibenden Betrag. Durch Ändern der Reihenfolge in der Liste kann die Ladereihenfolge der Fahrzeuge angepasst werden.

Eine Wallbox reserviert nur dann überschüssige Energie, solange ein Fahrzeug daran angeschlossen ist. Eine leere Wallbox wird übersprungen und kann daher keinen Überschuss zurückhalten, den eine andere Wallbox gerade nutzen könnte.

Die oben beschriebenen Strombegrenzungen pro Wanddose gelten weiterhin für jede einzelne Dose, sodass Sie ein einzelnes Ladegerät begrenzen können, selbst wenn es an erster Stelle in der Liste steht.

#### ChargeManager aktivieren

Nach dem Start des Adapters verwenden Sie die unten aufgeführten beschreibbaren Zustände. Instanz ersetzen `0` und Wandkastennummer `0` wo dies erforderlich ist.

| Zustand                                           | Zweck                                                                             |
| ------------------------------------------------- | --------------------------------------------------------------------------------- |
| `go-e-charger.0.Settings.Setpoint_HomeBatSoC`     | Mindestladezustand der Heimbatterie, bevor zusätzliches Laden zulässig ist        |
| `go-e-charger.0.Wallbox_0.Settings.ChargeManager` | Aktiviert oder deaktiviert die PV-Überschusssteuerung                             |
| `go-e-charger.0.Wallbox_0.Settings.ChargeNOW`     | Erzwingt den Ladevorgang; schaltet ChargeManager aus                              |
| `go-e-charger.0.Wallbox_0.Settings.ChargeCurrent` | Stromverbrauch von ChargeNOW                                                      |
| `go-e-charger.0.Wallbox_0.Settings.Charge3Phase`  | Wählt bei unterstützter Hardware zwischen einphasigem und dreiphasigem Laden aus. |
| `go-e-charger.0.Wallbox_0.Settings.PhaseMode`     | `1` /`3` korrigiert die Phasenanzahl, `0` Schaltet automatisch                    |

Für Überschussladung einstellen `ChargeManager` Zu `true` ChargeNOW lädt zu dem konfigurierten Preis. `ChargeCurrent` ohne Berücksichtigung des verfügbaren Überschusses. Die beiden Modi schließen sich gegenseitig aus: Das Einschalten des einen schaltet den anderen aus.

ChargeNOW endet von selbst und schaltet sich aus, wenn das Fahrzeug abgesteckt wird, oder - wenn für die Wallbox **Freigabe zurückziehen, wenn das Fahrzeug nicht mehr lädt** aktiviert ist - wenn das Fahrzeug 5 Minuten lang keine Leistung mehr aufnimmt, nachdem es in der Sitzung geladen hat. Ein Fahrzeug, das noch nicht mit dem Laden begonnen hat, z. B. weil es seinen Akku vorwärmt, behält ChargeNOW, bis es lädt oder abgesteckt wird. ChargeNOW vor dem Einstecken einzuschalten ist unproblematisch: Es wartet auf das Fahrzeug, ohne die Wallbox aufzuwecken.

#### Einphasen- und Dreiphasenladung

Auf Hardware der 3. Generation und neuer, `Charge3Phase` wählt den Phasenmodus aus:

- `false`: einphasige Ladung
- `true`: dreiphasige Ladung

Die go-e-App bietet außerdem die eigene automatische Phasenumschaltung des Ladegeräts (`psm` 0, angezeigt als „auto“). Der Adapter überschreibt diese bewusst durch einen festen Ein- oder Dreiphasenmodus (`psm` 1/2), sobald ChargeNOW oder ChargeManager das Ladegerät steuern. Grund dafür ist, dass die eigene Umschaltung des Ladegeräts bei mehreren Ladegeräten auf verdrehten Phasen Probleme verursacht. Die Überschreibung wird einmalig protokolliert. Während ein Ladegerät auf automatische Phasenumschaltung eingestellt ist, zeigt `Power.EnabledPhases` die Phasen an, auf denen es lädt (0, wenn es im Leerlauf ist).

Da die aktuelle Implementierung den Ladevorgang startet, sobald der interne Zielwert 9 A überschreitet, liegt der effektive Startpunkt bei 10 A. Dies erfordert nach Berücksichtigung der Reserve und der Batterieeinstellungen ca. 2,3 kW im Einphasenbetrieb bzw. 6,9 kW im Dreiphasenbetrieb. Der Einphasenbetrieb bietet daher einen größeren Betriebsbereich für kleinere PV-Anlagen oder bei wechselnden Wetterbedingungen.

##### Automatische Phasenumschaltung

**Automatische 1-/3-Phasen-Umschaltung** pro Wanddose aktivieren (nur Gen 3+, standardmäßig deaktiviert), damit ChargeManager den Phasenmodus aus dem verfügbaren Überschuss auswählt:

- Es schaltet auf **bis zu drei Phasen** um, sobald der Überschuss sowohl das Maximum für eine Phase als auch das 1,25-Fache des Dreiphasen-Minimums übersteigt (bei 6-16 A also 5175 W). So startet das Dreiphasenladen mit Reserve über dem eigenen Minimum und nicht direkt darauf.
- Es schaltet **auf eine Phase zurück**, sobald der Überschuss unter das Dreiphasen-Minimum (4140 W bei 6 A) fällt, aber noch das Einphasenladen mit dem Minimum (1380 W bei 6 A) trägt. Darunter würde auch eine Phase nicht laden, daher stoppt der Ladevorgang, statt umzuschalten.
- Für das Umschalten nach oben muss der höhere Überschuss 1 Minute lang anliegen, für das Umschalten nach unten der niedrigere Überschuss 3 Minuten lang. Ein Dreiphasenladen, das ansonsten wegen zu geringen Überschusses gestoppt würde, wird sofort heruntergeschaltet. Vor Ablauf der eigenen Mindestzeit des Ladegeräts zwischen zwei Umschaltungen (`mptwt`, standardmäßig 10 Minuten) erfolgt keine weitere Umschaltung. Jede Umschaltung bedeutet für das Ladegerät eine Pause, und manche Firmware-Versionen hängen in dieser Pause fest. Eine Umschaltung, die geschrieben wird, während kein Ladevorgang läuft (das Fahrzeug wartet auf die Freigabe, ist fertig geladen oder nicht angesteckt), unterbricht nichts und startet deshalb diese Wartezeit nicht.
- Die Phasenanzahl wird nur dann an das Ladegerät geschrieben, wenn die Ladefreigabe aktiv ist (Erzwingungszustand „on“). Dies ist bei Geräten der 3. Generation und höher mit Firmware 60.6 geprüft. Bei Ladegeräten, die nur die HTTP-API v1 sprechen (z. B. Gemini, HOME+), ist es noch nicht getestet. Solange das Ladegerät abgeschaltet gehalten wird, wird die Phasenanzahl für den nächsten Start nur vorgemerkt: Sie folgt dem Überschuss sofort ohne Wartezeit, verwendet den Startstrom (10 A) statt des Minimums, bemisst den Ladestrom direkt und wird unmittelbar nach der nächsten Ladefreigabe geschrieben. Dasselbe gilt für einen festen Phasenmodus und für ChargeNOW.
- Ein Ladegerät, das auf seine eigene automatische Phasenumschaltung (`psm` 0) eingestellt ist, wird anhand der Phasen übernommen, auf denen es lädt. Solange es nicht lädt, wird die Startphase sofort anhand des Überschusses gewählt.

Diese Option ermöglicht das automatische Umschalten; `Settings.PhaseMode` Wählt es zur Laufzeit aus, ohne den Adapter neu zu starten:

- `0` Automatische Umschaltung (nur akzeptiert, wenn die Option aktiviert ist und Hardware der 3. Generation oder höher verwendet wird; dann Standardeinstellung), beginnt mit der Phasenanzahl, die das Ladegerät verwendet
- `1`: feste einphasige Ladung, Sätze `Charge3Phase` Zu `false`
- `3`: feste dreiphasige Ladung, Sätze `Charge3Phase` Zu `true`

Im Automatikmodus wählt der ChargeManager die Phasenanzahl aus, ohne sie zu ändern. `Charge3Phase`, das sich immer wieder bei ChargeNOW bewirbt. Schreiben `Charge3Phase` Das direkte Beenden des Automatikmodus wird dadurch nicht beendet. Da ein Schalter den Ladevorgang kurzzeitig unterbricht und nicht jedes Fahrzeug dies problemlos verkraftet, ist diese Option standardmäßig deaktiviert.

#### Betriebsarten

| ChargeNOW | ChargeManager | Ergebnis                                                       |
| --------- | ------------- | -------------------------------------------------------------- |
| `false`   | `false`       | Der Adapter lädt nicht.                                        |
| `false`   | `true`        | Die Ladung erfolgt entsprechend dem berechneten PV-Überschuss. |
| `true`    | `false`       | Zwangsladung bei `ChargeCurrent`                               |

Sind beide Modi deaktiviert, entnimmt der Adapter nur die von ihm selbst freigegebene Ladung. Ein Ladevorgang, der über die go-e App, die Taste am Ladegerät oder die Standardeinstellung des Ladegeräts gestartet wurde, bleibt unberührt.

Im Nur-Lese-Modus können diese Zustände zwar noch geändert werden, es wird jedoch kein resultierender Steuerbefehl an das Ladegerät gesendet.

#### Überprüfung und Fehlerbehebung

Bevor Sie sich auf die automatische Abrechnung verlassen, überprüfen Sie die ausgewählten Eingangszustände in der ioBroker-Objektansicht:

1. Nachts ist die Solarstromerzeugung nahezu null und orientiert sich tagsüber an der aktuellen Stromerzeugung.
2. Der Stromverbrauch der Haushalte bleibt positiv und reagiert plausibel, wenn Verbraucher eingeschaltet werden.
3. Der Ladezustand der Batterie bleibt zwischen 0 und 100.
4. Alle Leistungswerte werden in Watt (W) anstatt in Kilowatt (kW) angegeben.
5. Die Option „Wallbox-Verbrauch“ hängt davon ab, ob die Ladeleistung im gewählten Haushaltsverbrauchswert enthalten ist.
6. `Wallbox_0.info.connection` Ist `true` Die
7. `Wallbox_0.Power.Charge`, `Wallbox_0.Power.GridPhases` und, auf unterstützter Hardware, `Wallbox_0.Power.EnabledPhases` enthalten plausible Werte.

Der Ladevorgang kann mehrere Abfragezyklen benötigen, da der interne Zielwert pro Zyklus nur um 1 A ansteigt. Bei einem standardmäßigen Zyklus von 10 Sekunden und einem anfänglichen Zielwert von 0 A kann es etwa 100 Sekunden dauern, bis der standardmäßige Startwert von 10 A erreicht ist.

Wenn ChargeManager mehrere Wallboxen gleichzeitig betreibt, wird der PV-Überschuss in der Reihenfolge der Wallbox-Liste zwischen ihnen aufgeteilt, wobei der erste Eintrag Priorität hat und die nachfolgenden nur den verbleibenden Überschuss erhalten (siehe [PV-Überschuss-Aufladung mit ChargeManager](#pv-surplus-charging-with-chargemanager) oben).

#### Gesamtstrombudget (Sicherungsschutz)

Um eine gemeinsame Sicherung oder Zuleitung für mehrere Wallboxen zu schützen, legen Sie den **maximalen Gesamtladestrom** \[A] auf der Seite mit den Standardeinstellungen fest. Dieser Wert gilt für die gesamte Anlage: Der summierte Ladestrom **aller** Wallboxen überschreitet ihn weder in ChargeManager **noch** in ChargeNOW. Im Gegensatz zum PV-Überschuss (der in Watt gemessen wird) ist die Sicherung in **Ampere** abgesichert, da eine Zuleitung mit einer Nennleistung von z. B. 20 A unabhängig davon, ob eine Wallbox ein- oder dreiphasig lädt, 20 A führt.

Das Budget wird in Prioritätsreihenfolge verteilt: Zuerst die ChargeNOW-Wallboxen, danach die ChargeManager-Wallboxen in der Reihenfolge der Wallbox-Liste. Eine Wallbox, die nicht mehr hineinpasst, wird auf den verbleibenden Strom gedrosselt oder abgeschaltet, wenn auch ihr Minimum nicht mehr passt. Solange das Budget aktiv ist, bleibt eine Wallbox ohne angeschlossenes Fahrzeug ausgeschaltet und reserviert nichts. Ein Fahrzeug gilt als angeschlossen in den go-e-Fahrzeugzuständen „charging“, „waiting for car“ und „charge finished“. So kann es nie passieren, dass mehrere gleichzeitig eingesteckte, untätige Wallboxen die Sicherung überlasten, bevor der nächste Zyklus neu plant. Eine untätige Wallbox verdrängt außerdem nie eine Wallbox, die bereits lädt.

Ein Wert von `0` deaktiviert das Budget (ein aktives Budget benötigt mindestens 6 A; neue Instanzen starten mit 16 A). Der Adapter erzwingt dann kein kombiniertes Limit. Stellen Sie daher sicher, dass die Summe der maximalen Ströme aller Wallboxen innerhalb der Kapazität Ihrer Installation bleibt.

Solange das Budget aktiv ist, **passt sich der Adapter dem tatsächlich gemessenen Ladestrom an** : Zieht eine Wallbox deutlich weniger Strom als zulässig (z. B. bei einem Fahrzeug mit geringerer Ladekapazität des Bordladegeräts, einem fast voll geladenen Auto oder bei temperaturabhängiger Leistungsreduzierung), wird der nicht verbrauchte Strom nach einigen Ladezyklen zurückgewonnen und der nächsten Wallbox in der Reihenfolge ihrer Priorität zur Verfügung gestellt. Die Wallbox hält eine kleine Reserve über ihrem tatsächlichen Stromverbrauch und erhält pro Ladezyklus ein Ampere mehr, solange sie den verfügbaren Strom nutzt, um ihre Kapazität wieder aufzufüllen. Aus Sicherheitsgründen wird die Leistung einer Wallbox nur dann _gedrosselt_ , wenn Kapazität zurückgewonnen wird – die Ladespannung bleibt nie hoch, während die freigegebenen Ampere abgegeben werden –, sodass der Gesamtstrom die Sicherung niemals überschreiten kann, selbst wenn ein Fahrzeug plötzlich wieder stark lädt.

> Es handelt sich um ein konservatives, phasenunabhängiges Modell: Jeder Ampere zählt zu einem Gesamtbudget, unabhängig davon, auf welcher Phase er anliegt. Die Nennleistung der Sicherung wird nie überschritten, aber bei Lasten, die auf mehrere Phasen verteilt sind, kann ein Teil der Kapazität ungenutzt bleiben.

## Diagnosedatenpunkte

Neben den Hauptzuständen veröffentlicht der Adapter für jede Wallbox unterhalb von `Wallbox_X` schreibgeschützte Diagnosedatenpunkte. Sie stammen aus den Statusabfragen, die der Adapter ohnehin durchführt (die Schlüssel wurden zu den bestehenden Anfragen hinzugefügt), sodass die Wallbox nicht häufiger abgefragt wird. Ein Datenpunkt wird nur angelegt, wenn die Wallbox den Wert liefert: Wallboxen der Generation 1/2 haben keine API v2 (kein `modelStatus`, keinen Kabelverriegelungsstatus oder WLAN-Signal), eine go-e CORE / PRO hat keine API v1 (keine Reglertemperatur) und liefert mit Firmware 60.4 nur den Fehlercode, `modelStatus` und die `nrg`-Werte dieser (keine Temperaturen, kein WLAN, keine Seriennummer und kein Kabelverriegelungsstatus), und die Firmwareversionen unterscheiden sich. Ein fehlender Wert ist kein Fehler und wird nicht protokolliert. Werte werden nur geschrieben, wenn sie sich ändern, und solange eine Wallbox nicht erreichbar ist, werden die Live-Werte auf `null` zurückgesetzt.

| Zustand                                       | Einheit | go-e-Schlüssel         | Anmerkungen                                                                                                                                 |
| --------------------------------------------- | ------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.temperature1`, `info.temperature2`, …   | °C      | `tma` (Array)          | ein Datenpunkt pro Temperatursensor, so viele, wie die Wallbox meldet                                                                       |
| `info.temperatureController`                  | °C      | `tmp` (API v1)         | Temperatur des Reglers                                                                                                                      |
| `info.errorCode`, `info.errorCodeString`      |         | `err`                  | 0 = kein Fehler; Text für die Codes von go-e (API-v2-Codes, API-v1-Codes bei Wallboxen, die nur auf API v1 antworten)                       |
| `info.modelStatus`, `info.modelStatusString`  |         | `modelStatus` (API v2) | der eigene Grund der Wallbox, warum sie lädt oder nicht, z. B. "Charging: PV surplus"; die Zahlen-Datenpunkte listen alle Texte auf         |
| `Power.CurrentL1` … `Power.CurrentL3`         | A       | `nrg`                  | gemessener Strom pro Phase (`Power.MeasuredMaxPhaseCurrent` ist weiterhin der Maximalwert der drei)                                         |
| `Power.PowerL1` … `Power.PowerL3`             | W       | `nrg`                  | gemessene Leistung pro Phase                                                                                                                |
| `Power.PowerFactorL1` … `Power.PowerFactorL3` | %       | `nrg`                  | nur bei Wallboxen mit API v1: go-e dokumentiert die Einheit des Leistungsfaktors der API v2 nicht                                           |
| `Power.VoltageN`                              | V       | `nrg`                  | Spannung des Neutralleiters (die Spannungen von L1-L3 sind `Power.VoltageL1` … `L3`)                                                        |
| `info.cableCurrentLimit`                      | A       | `cbl`                  | im eingesteckten Kabel kodierte Stromgrenze, 0 = kein Kabel (bereits in `info.hardwareMaxChargeCurrent` enthalten)                          |
| `info.cableLockState`                         |         | `cus` (API v2)         | Kabelverriegelung: unbekannt, entriegelt, Entriegelung fehlgeschlagen, verriegelt, Verriegelung fehlgeschlagen, Ver-/Entriegelung Strom aus |
| `info.wifiState`                              |         | `wst`                  | WLAN-Verbindungsstatus, z. B. 3 = verbunden                                                                                                 |
| `info.wifiSignal`                             | dBm     | `rssi` (API v2)        | WLAN-Signalstärke                                                                                                                           |
| `info.serialNumber`                           |         | `sse`                  | Seriennummer                                                                                                                                |

Die Werte pro Phase stammen aus demselben `nrg`-Array wie `Power.Charge`. Die Fehlercodes von API v1 und API v2 sind verschieden, daher wird der Code immer mit der API interpretiert, auf der die Wallbox antwortet; sobald eine Wallbox auf API v2 antwortet, wird ihr API-v2-Fehlercode verwendet.

## Migration vom go-e Adapter

Kommen Sie vom Adapter [ioBroker.go-e](https://github.com/MK-2001/ioBroker.go-e) ? Der Migrationsleitfaden ordnet Datenpunkte und Einstellungen zu, beantwortet häufig gestellte Fragen (go-e-App-Modus, HTTP-API v1/v2, Vorzeichen der Eingabewerte, paralleler Betrieb beider Adapter im Nur-Lese-Modus) und listet auf, was noch nicht unterstützt wird:

- [Migrationsleitfaden (Englisch)](/#/docs/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md)
- [Umstiegsanleitung (Deutsch)](/#/docs/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md)

## Spenden

<a href="https://www.paypal.com/donate/?hosted_button_id=76GBRV9BX5US8"><img src="https://raw.githubusercontent.com/Hombach/ioBroker.go-e-charger/master/docu/bluePayPal.svg" height="40"></a> Wenn dir dieses Projekt gefallen hat – oder du einfach nur in spendabler Stimmung bist – spendier mir doch ein Bier. Prost! 😉

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (HombachC) run adapter tests on Ubuntu and Windows only (removed macOS from the GitHub Actions test matrix)
- (typhosj) ChargeManager: optional learned charging power (off by default). It learns the power the connected vehicle draws at each charging current and picks the current by that power instead of 230 V per phase, for vehicles with a low power factor at low current - a Renault Zoe held at 8 A drew 4.1 kW instead of 5.5 kW while the rest of the surplus went to the grid (#931)

### 1.13.1 (2026-12-21)

- (HombachC) less HTTP traffic and CPU load: gen 3+ chargers with HTTP API v2 enabled are now polled in a single `/api/status` request per cycle instead of polling both API v1 (`/status`) and API v2 (`/api/status`), while preserving automatic API v1 fallback for gen 1/2 or when API v2 is disabled
- (HombachC) fixed writable settings (e.g. Settings.Charge3Phase) staying unacknowledged after a restart when never changed; startup now confirms or seeds them with ack=true
- (HombachC) less memory and database load: per-instance HTTP client with interceptor cleanup on unload (fixes compact-mode leak), and periodic ChargeManager/statistics polling now reads subscribed foreign states and own wallbox metrics from memory instead of querying js-controller every cycle
- (HombachC) less CPU and database load: states are created only once (object cache) and read-only states are only written when their value changes; faster empty check for state reads
- (HombachC) updated dependencies
- (HombachC) updated iobroker/adapter-core to 3.5.0

### 1.13.0 (2026-12-14)

- (HombachC) new read-only datapoints per charger from the existing status reads: temperatures (`info.temperature1…`), error code and text, `modelStatus` and text, current, power and power factor per phase, neutral voltage, cable current limit and cable lock state, WiFi state and signal strength and serial number; only for values the charger delivers (#922)
- (typhosj) ChargeManager: optional supply limit for the PV generation and house consumption surplus source (off by default). It lowers the charging current while the house draws from the grid although the calculated surplus looks sufficient, e.g. at the AC limit of a hybrid inverter or the discharge limit of the home battery, and reads the grid power object of the grid meter input (#930)
- (HombachC) updated @iobroker/testing to 6.3.4
- (HombachC) updated dependencies
- (typhosj) an adapter restart no longer resets the ChargeNOW charging current (`Settings.ChargeCurrent`) to the minimum - a running ChargeNOW charge went on at 6 A after the restart until the current was set again
- (typhosj) ChargeNOW no longer switches itself off when a vehicle has not started charging within 5 minutes of being plugged in, e.g. while it warms up its battery. With "withdraw release when the vehicle stops charging", only a vehicle that has already charged in the session ends ChargeNOW by drawing no power

### 1.12.2 (2026-11-26)

- (typhosj) a charge release the adapter no longer requests is no longer counted as ignored: after the vehicle was unplugged, the charger reports the release as withdrawn by itself, the adapter wrote nothing and kept waiting for its last release - five minutes later the log said the release was ignored 30 times, and a later start at car state 4 could send the release only every 6 cycles from the first attempt on
- (typhosj) ChargeManager: a phase switch written while no charge runs - together with the charge release, while the vehicle waits, has finished or is not plugged in - no longer holds back the next switch for the charger's minimum time between two switches; a start switched to one phase at the release used to wait ten minutes before it could go up to three phases
- (HombachC) ChargeManager: documented that on firmware 60.6 a start phase switch does not count towards the charger's minimum time between two switches (`mptwt`), and added a regression test that a switch written before the car draws current does not block the next one

### 1.12.1 (2026-11-26)

- (HombachC) added support for firmware V60.4

### 1.12.0 (2026-11-23)

- (typhosj) ChargeManager: the automatic 1-/3-phase switching now keeps a real gap between switching up and switching back down - for a 16 A wallbox both thresholds used to be the same value
- (typhosj) ChargeManager: the automatic phase switching no longer switches down to one phase when the surplus would not be enough for one-phase charging either, waits 1 minute before switching up and 3 minutes before switching down, and never switches again before the charger's own minimum time between two switches has passed - every switch costs the charger a pause, and on some firmware versions it hangs in that pause
- (typhosj) ChargeManager: a three-phase charge whose surplus no longer carries three phases but still carries one now switches down to one phase instead of being stopped - the shutdown delay ran out before the 3-minute down dwell, so the charge stopped and restarted on one phase instead
- (typhosj) the phase count is no longer switched while the charger is held off - neither by the automatic switching, nor by a fixed phase mode, nor by ChargeNOW. The new phase count is planned at once without the switching dwell, sizes the charging current right away and is written right after the next charge release. A switch without a release is never needed, starts the charger's minimum time between two switches, which can then block the switch the start needs, and left the go-e hanging in "min pause duration" for hours on some firmware versions. The info log reports a phase switch when it is written to the charger, the plan only at debug level
- (typhosj) ChargeManager: before a charge starts, the automatic phase switching now plans with the start current (10 A) instead of the minimum current - a surplus between the three-phase minimum and the three-phase start (5520 to 6900 W with 8-16 A) kept the charger on three phases, where it never started, although one phase could have charged at full current
- (typhosj) ChargeManager: a charger set to its own automatic phase switching (`psm` 0) now starts the automatic phase switching from the phases it charges on, or - while it does not charge - picks the start phase from the surplus right away; it used to be switched to one phase first, and the charger's minimum time between two switches then kept a sunny start on one phase for ten minutes
- (HombachC) fixed ChargeNOW and ChargeManager never starting with the total current budget (`maxAmpTotal`) active when the charger reported car state 4 (charge finished / paused): the budget took only car states 2 and 3 as a connected vehicle, withdrew the release and logged "waiting for vehicle", and without a release the charger stays at car state 4; car state 4 now counts as a connected vehicle, as everywhere else in the adapter
- (HombachC) the maximum total charging current across all wallboxes accepts 0 (budget disabled) again in the admin page, as its label and help say; values 1-5 A are refused; it is placed next to the maximum charging current per wallbox
- (HombachC) clarified the labels and help texts of the maximum charging current per wallbox (`maxChargeCurrent`): it is the upper limit and default for each individual wallbox, not the installation fuse; a tighter per-box limit is set in the wallbox list, and the summed current is limited by the maximum total charging current

## License

MIT License

Copyright (c) 2020-2026 C.Hombach <go-e-charger@homba.ch>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
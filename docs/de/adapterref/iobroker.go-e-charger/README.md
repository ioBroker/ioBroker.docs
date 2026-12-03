---
chapters: {"pages":{"en/adapterref/iobroker.go-e-charger/README.md":{"title":{"en":"ioBroker.go-eCharger"},"content":"en/adapterref/iobroker.go-e-charger/README.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md":{"title":{"en":"Migrating from the go-e adapter (ioBroker.go-e) to go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md":{"title":{"en":"Umstieg vom go-e-Adapter (ioBroker.go-e) auf go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.go-e-charger/README.md
title: ioBroker.go-eCharger
hash: acw/JUgVZ6NFLZrdPLI4F+vesM4OJmHx2vDnnED0PuA=
---
![Logo](../../../en/adapterref/iobroker.go-e-charger/admin/go-eCharger.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.go-e-charger?style=flat-square)
![Downloads](https://img.shields.io/npm/dm/iobroker.go-e-charger?label=npm%20downloads&style=flat-square)
![node-lts](https://img.shields.io/node/v-lts/iobroker.go-e-charger?style=flat-square)
![Libraries.io-Abhängigkeitsstatus für die neueste Veröffentlichung](https://img.shields.io/librariesio/release/npm/iobroker.go-e-charger?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/hombach/iobroker.go-e-charger?style=flat-square)
![GitHub-Repo-Größe](https://img.shields.io/github/repo-size/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub-Commit-Aktivität](https://img.shields.io/github/commit-activity/m/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub letzter Commit](https://img.shields.io/github/last-commit/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub-Issues](https://img.shields.io/github/issues/hombach/iobroker.go-e-charger?logo=github&style=flat-square)
![GitHub-Workflow-Status](https://img.shields.io/github/actions/workflow/status/hombach/iobroker.go-e-charger/test-and-release.yml?branch=master&logo=github&style=flat-square)
![CodeQL](https://github.com/hombach/ioBroker.go-e-charger/actions/workflows/codeql-analysis.yml/badge.svg)
![Appveyor-CI](https://ci.appveyor.com/api/projects/status/github/hombach/ioBroker.go-e-charger?branch=master&svg=true)
![SNYK Bekannte Schwachstellen](https://snyk.io/test/github/hombach/ioBroker.go-e-charger/badge.svg)
![Beta](https://img.shields.io/npm/v/iobroker.go-e-charger.svg?color=red&label=beta)
![Stabil](https://iobroker.live/badges/go-e-charger-stable.svg)
![Installiert](https://iobroker.live/badges/go-e-charger-installed.svg)
![NPM](https://nodei.co/npm/iobroker.go-e-charger.png?downloads=true)

# IoBroker.go-eCharger
## Versionen
## Sentry
Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden. Weitere Details und Informationen dazu, wie die Fehlerberichterstattung deaktiviert werden kann, finden Sie in [Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!

## IoBroker-Adapter für go-e Charger EV-Wallboxen
Dieser Adapter integriert eine oder mehrere go-e Charger Wallboxen in Ihre ioBroker-Hausautomatisierung. Er fragt jede Wallbox zyklisch über deren lokale HTTP-API ab, stellt alle relevanten Daten als Datenpunkte in ioBroker bereit und ermöglicht es Ihnen, das Laden direkt aus Ihrem Smart Home heraus zu steuern.

Weitere Informationen zur Hardware des go-e Chargers finden Sie auf der Website des Herstellers: [go-e GmbH](https://go-e.com).

### Funktionen
- unterstützt mehrere go-e Charger innerhalb einer einzelnen Adapter-Instanz
- Überwachung von Fahrzeugstatus, Ladeleistung, Ladestrom, Netzphasen und Energiestatistiken
- **ChargeNOW** - startet den Ladevorgang sofort mit einer konfigurierbaren Stromstärke
- **ChargeManager** - automatisches Laden mit PV-Überschuss: Der Ladestrom wird kontinuierlich an die verfügbare Solarleistung angepasst, wobei der Hausverbrauch und der Ladezustand Ihres Hausspeichers berücksichtigt werden. Das Laden Ihres Elektrofahrzeugs kann so lange verzögert werden, bis der Hausspeicher einen konfigurierbaren minimalen Ladezustand erreicht hat.

> **Hinweis:** Wenn ChargeManager auf mehreren Ladestationen gleichzeitig aktiviert ist, wird der verfügbare Überschuss in der Reihenfolge der Wallbox-Liste auf sie aufgeteilt - siehe [Mehrere Wallboxen bei einem PV-Überschuss](#several-wallboxes-on-one-pv-surplus).

- Umschalten zwischen 1-phasigem und 3-phasigem Laden (Hardware-Generation 3 und neuer)
- Energiestatistik pro RFID-Karte (Kartenname, ID und geladene Energie)
- Nur-Lese-Modus pro Wallbox - eine Ladestation rein überwachen, ohne **irgendwelche** Steuerbefehle an sie zu senden (keine Ladefreigabe, kein Ladestrom, keine Phasenumschaltung), z. B. wenn das Laden anderweitig gesteuert wird oder der Zugang über RFID-Tags verwaltet wird

Getestet mit Firmware V033, V040.0, V041.0, V054.7, V054.11, V055.5, V055.7, V055.8, V56.1, V56.2, V56.8, V56.9, V56.11, V57.0, V57.1, V59.4, V60.0, V60.1, V60.2, V60.4, V60.5, V60.6 und mit bis zu 3 parallel betriebenen Ladegeräten.

### Anforderungen
- Für Hardware-Generation 3 und 4 (z. B. HOME+, HOMEfix, Gemini) müssen Sie die "HTTP API v1" in Ihrer go-e App aktivieren.
- Für das Umschalten der Phasen müssen Sie zusätzlich die "HTTP API v2" in Ihrer go-e App aktivieren (Hardware-Generation 3 und neuer).
- Wallboxen ohne HTTP API v1 (z. B. go-e Charger CORE / PRO mit Firmware 60.x) werden automatisch erkannt und ausschließlich über die "HTTP API v2" ausgelesen und gesteuert, die in der go-e-App aktiviert werden muss. Bei diesen Wallboxen erteilt und entzieht der Adapter die Ladefreigabe mit dem Force-State (`frc` on / off) und setzt den Ladestrom mit `amp`. Passwortschutz (Authentifizierung) der lokalen HTTP API wird noch nicht unterstützt. Wie sich die Wallbox damit verhält (`hsa`), ist von go-e nicht dokumentiert und nicht verifiziert (eine go-e CORE mit Firmware 60.4 beantwortet lokale Lesezugriffe bei aktiviertem `hsa`, und ihre App bietet keine Passworteinstellung an).
Ein Ladegerät, das eine RFID-/App-Autorisierung erfordert, ignoriert die Ladefreigabe (Force-State), bis es autorisiert wurde - der Adapter protokolliert dies einmalig. Für Ladegeräte, die ausschließlich über die HTTP API v2 genutzt werden, startet die Option "Start transaction without RFID on API-v2-only chargers (trx=0)" in den Ladegeräte-Einstellungen vor jeder Freigabe eine Transaktion ohne Karte, solange ein Fahrzeug angeschlossen ist. Die Option ist standardmäßig deaktiviert, da sie den RFID-/App-Zugriffsschutz des Ladegeräts umgeht.

## Konfiguration
Fügen Sie für jeden go-e Charger einen Eintrag zur Wallbox-Liste hinzu und tragen Sie dessen IP-Adresse ein. Optional können Sie jedem Charger einen Namen zuweisen.

Aktivieren Sie den **Nur-Lese-Modus** für eine Ladestation, wenn der Adapter deren Daten nur lesen und niemals darauf schreiben soll. Im Nur-Lese-Modus sendet der Adapter überhaupt keine Steuerbefehle - weder die Ladefreigabe, noch den Ladestrom, noch die Phasenumschaltung. Die Datenpunkte ChargeNOW und ChargeManager können weiterhin umgeschaltet werden, haben bei einer Ladestation im Nur-Lese-Modus jedoch keine Wirkung. Verwenden Sie diesen Modus, wenn das Laden dieser Wallbox durch ein anderes System gesteuert oder lokal über RFID-Karten verwaltet wird.

Die Poll-Zykluszeit legt fest, wie oft der Adapter Daten von den Ladegeräten liest und den Ladestrom anpasst (Minimum 3 Sekunden, Standard 10 Sekunden).

#### Strombegrenzungen pro Wallbox
Jede Wallbox kann optional einen eigenen **minimalen** und **maximalen Ladestrom** [A] erhalten. Diese gelten **sowohl** für ChargeManager (PV-Überschuss) **als auch** für ChargeNOW, zum Beispiel um einen einzelnen Lader zu drosseln oder die Last zwischen mehreren Wallboxen an einer gemeinsamen Stromversorgung auszugleichen.

- Ein Wert von `0` bedeutet „nicht gesetzt“: Das Minimum fällt auf die technische Mindestgrenze von 6 A zurück, und das Maximum fällt auf den **maximalen Ladestrom pro Wallbox** aus den Standardeinstellungen zurück.
Ein Maximalwert pro Box kann eine Ladestation nur unter diesen Standardwert senken, niemals darüber anheben.
- Wenn das konfigurierte Minimum größer als das Maximum ist, wird das Minimum auf den Wert des Maximums begrenzt und eine Warnung protokolliert.

Der Adapter liest außerdem die aktuellen Obergrenzen aus, die jede Wallbox meldet - den absoluten Maximalstrom, die Kabelstrombegrenzung und (über API v2) den minimalen Ladestrom - und fließt sie in die effektiven Grenzwerte ein, sodass eine Wallbox nie über das hinaus betrieben wird, was ihre Hardware oder das angesteckte Kabel zulässt. Die erkannten Obergrenzen werden als `Wallbox_X.info.hardwareMaxChargeCurrent` und `Wallbox_X.info.hardwareMinChargeCurrent` veröffentlicht, damit Sie sinnvolle Werte pro Box wählen können.

### PV-Überschussladung mit ChargeManager
ChargeManager berechnet den Ladestrom aus numerischen ioBroker-Datenpunkten, die von einer Energiemanagement-, Wechselrichter-, Zähler- oder vom Benutzer erstellten Datenquelle bereitgestellt werden. Er ist nicht an einen bestimmten Hersteller gebunden, die ausgewählten Datenpunkte müssen jedoch die unten beschriebenen Größen abbilden.

Die Konfigurationsseite von ChargeManager ist in drei Blöcke gegliedert, die dem Ablauf der Berechnung folgen. Optionen stehen direkt neben dem Objekt, zu dem sie gehören, Felder, die für die aktuelle Auswahl nicht zutreffen, sind ausgeblendet, und jedes Wertfeld zeigt seine Einheit an:

| Block               | Einstellungen                                                                                                                                                                                                                                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Überschusseingang**   | **Überschussquelle**; für _PV-Erzeugung und Hausverbrauch_: Objekte für Solarleistung und Hausverbrauchsleistung, jeweils mit ihrer Option Negate, und _Ladestationsverbrauch ist enthalten_; für _Netzzähler_: Objekt für Netzleistung mit Negate, Ack-only und maximalem Alter [s] |
| **Hausbatterie**    | **Hausbatterie-Modus**; sofern nicht _Disabled_: SoC-Objekt, SoC-Hysterese [%] und maximales SoC-Alter [s]; bei _Battery priority_ zusätzlich der maximale Batteriebonus [W]                                                                                                       |
| **Überschusssteuerung** | Netzreserveleistung [W] und minimaler ChargeManager-Strom [A]                                                                                                                                                                                                     |

Wählen Sie die **Überschussquelle** im ersten Block aus und konfigurieren Sie die Objekt-IDs der folgenden Datenpunkte:

- _PV-Erzeugung und Hausverbrauch_ (Standard): aktuell verfügbare Solarleistung [W] und aktueller Stromverbrauch des Hauses [W]
- _Netzzähler (vorzeichenbehafteter Bezug/Einspeisung)_: aktuelle Netzleistung [W], siehe unten [Netzzähler-Eingang](#grid-meter-input)
- aktueller Ladezustand Ihrer Hausbatterie [%] (nur in den batteriebewussten Modi erforderlich, siehe _Home battery mode_ unten)

#### Eingabeanforderungen
| Eingabe | Erwarteter Wert | Einheit | Vorzeichen |
| ---------------------------- | ------------------------------ | ---- | -------------------- |
| Solarleistung                  | Aktuelle PV-Gesamterzeugung    | W    | Positive Erzeugung  |
| Hausstromverbrauch       | Aktueller Gesamtbedarf des Haushalts | W    | Positiver Verbrauch |
| Ladezustand der Heimbatterie | Aktueller Batterieladestand | % | 0 bis 100 |

Alle konfigurierten Datenpunkte müssen numerische Werte enthalten. Leistungswerte in kW müssen vor der Auswahl in W umgerechnet werden. Meldet eine Quelle die PV-Erzeugung oder den Haushaltsverbrauch mit umgekehrtem Vorzeichen, aktivieren Sie neben dem Objekt <b>Negate solar power</b> bzw. <b>Negate home power consumption</b> (Standard: deaktiviert). Ist nur ein einzelner Wert für Netzbezug und Netzeinspeisung verfügbar, verwenden Sie stattdessen den Netzzähler-Eingang anstelle der beiden oben genannten Werte.

Falls kein Heimspeicher installiert ist, setzen Sie den **Heimspeicher-Modus** auf _Deaktiviert_ (siehe unten). Es muss kein Ladezustand des Akkus konfiguriert werden, und ChargeManager lädt ausschließlich mit dem verfügbaren PV-Überschuss. Der bisherige Workaround mit einem Hilfsdatenpunkt (einem konstanten Datenpunkt, der auf `Settings.Setpoint_HomeBatSoC` gesetzt wird) ist nicht mehr erforderlich.

#### Wallbox-Verbrauch im Hausverbrauchswert
Aktivieren Sie **Ladeleistung ist im Wert für den Hausstromverbrauch enthalten**, wenn der ausgewählte Datenpunkt für den Hausverbrauch nach dem Ladestart um ungefähr die Ladeleistung steigt. ChargeManager addiert anschließend die gemessene Wallbox-Leistung wieder hinzu, bevor der verfügbare Überschuss berechnet wird. Dadurch wird verhindert, dass der Regler die eigene Ladelast als zusätzlichen Haushaltsbedarf wertet.

Lassen Sie die Option deaktiviert, wenn der ausgewählte Datenpunkt den Verbrauch der Wallbox bereits ausschließt.

#### Netzzähler-Eingang
Viele Installationen liefern am Netzanschlusspunkt nur einen vorzeichenbehafteten Wert (Smart Meter, Shelly 3EM, Wechselrichter `P_Grid`, …). Setzen Sie **Überschussquelle** auf _Netzzähler (vorzeichenbehafteter Import/Export)_ und wählen Sie diesen Datenpunkt als **Netzleistung** [W]:

| Netzleistung | Bedeutung |
| ---------- | ------------------------------ |
| positiv   | Import (Bezug aus dem Netz) |
| negativ   | Export (Einspeisung ins Netz) |

Dies entspricht der gleichen Konvention wie bei der go-e API v2 (`pGrid < 0` = Einspeisung ins Netz). Die Objekte für die PV-Erzeugung und den Hausstromverbrauch werden dann nicht verwendet, auch wenn sie weiterhin befüllt sind.

**Netzleistung negieren** - kehrt das Vorzeichen für Quellen um, die den Export als positiv und den Import als negativ melden (z. B. ein Fronius `P_Grid`, das beim alten go-e-Adapter mit "Negate" verwendet wurde).
- **Nur bestätigte Werte verwenden (ack=true)** - ignoriert Aktualisierungen, die mit `ack=false` geschrieben werden (z. B. Befehle aus Skripten). Der zuletzt bestätigte Wert bleibt aktiv.
- **Maximales Alter der Netzleistung** [s] (Standard 0 = aus) - Das Überschussladen wird beendet, wenn die Netzleistung innerhalb dieser Zeit nicht aktualisiert wurde, damit ein ausgefallener Zähler das Auto nicht weiterhin aus dem Netz laden lässt.

Der Netzwert enthält immer die Leistung der Wallboxen, daher addiert ChargeManager die gemessene Wallbox-Leistung stets wieder hinzu (die Option _Charger consumption is included_ wird in diesem Modus nicht verwendet). Ein fehlender, nicht numerischer oder zu alter Netzwert stoppt die Überschussladung, genauso wie ein ungültiger PV- oder Verbrauchswert. Der Adapter abonniert den Datenpunkt der Netzleistung und verwendet in jedem Zyklus dessen letzten akzeptierten Wert.

#### Berechnung
ChargeManager führt die folgende Berechnung einmal pro Abfragezyklus aus:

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

Sechs Einstellungen auf der Konfigurationsseite von ChargeManager stimmen diese Berechnung fein ab:

- **Heimspeicher-Modus** (Standard _Battery priority_) - wie der Heimspeicher berücksichtigt wird:
- _Deaktiviert_ - es wird kein Heimspeicher verwendet. Es muss kein SoC-Datenpunkt konfiguriert werden, und dem Fahrzeug wird niemals Batterieleistung zugewiesen.
- _Mindest-SOC_ - Das Laden des E-Autos wird blockiert, solange der Ladezustand unter `Settings.Setpoint_HomeBatSoC` liegt, die Batterie liefert jedoch niemals Strom an das Auto.
- _Batterie-Priorität_ - wie oben, plus den unten beschriebenen Batteriebonus.
- **Hysterese des Batterie-SoC** [%] (Standard 0) - wie weit der SoC unter das Minimum fallen darf, bevor ein _laufender_ Controller stoppt. Dadurch wird verhindert, dass eine Batterie, die um ihr Minimum schwankt, die Ladefreigabe bei jedem Zyklus umschaltet; zum Starten ist weiterhin der volle Mindest-SoC erforderlich.
- **Maximales Alter des Batterie-SoC** [s] (Standard 0 = aus) - die Überschusssteuerung stoppt, wenn der SoC-Datenpunkt innerhalb dieser Zeit nicht aktualisiert wurde. So kann ein nicht mehr aktualisierter Hilfsdatenpunkt das Laden des Fahrzeugs nicht unbemerkt weiterlaufen lassen.
- **Netzreserveleistung** [W] (Standard: 100) - Leistung, die am Netzanschluss frei gehalten wird, anstatt dem Auto zugewiesen zu werden. Erhöhen Sie den Wert, um mehr Sicherheitsreserve zu behalten; setzen Sie ihn auf `0`, um den gesamten Überschuss dem Auto zu überlassen.
- **Maximaler Batteriebonus** [W] (Standard 2000) - wie viel zusätzliche Leistung zum reinen Solarüberschuss aus dem Hausspeicher entnommen werden darf, solange dessen Ladezustand über dem Mindestladezustand liegt. Der Bonus beträgt `0`, wenn die Batterie genau den Mindestladezustand erreicht hat, und steigt linear bis zu diesem Maximum, je näher die Batterie an 100 % kommt. Eine vollere Batterie lässt das Auto somit schneller laden. Setzen Sie den Wert auf `0`, um ausschließlich aus dem gemessenen Solarüberschuss zu laden, ohne dass die Hausbatterie jemals in das Auto entlädt.
- **Minimale ChargeManager-Stromstärke** [A] (Standard 6) - der Überschuss-Ladestrom, unterhalb dessen die Ladestation nach kurzer Verzögerung abgeschaltet wird. Dies gilt nur für das Laden mit PV-Überschuss.

Der **maximale Ladestrom pro Wallbox** [A] (Standard 16, bis 32) wird auf der **Seite mit den Standardeinstellungen** konfiguriert, nicht hier: Er ist die Obergrenze und der Standardwert für jede einzelne Wallbox und kein Tuning-Wert von ChargeManager. Er begrenzt den Strom, den der Adapter einer **einzelnen** Wallbox höchstens zuweisen kann, sowohl in **ChargeManager** (PV-Überschuss) als auch in **ChargeNOW**. Ein niedrigerer Grenzwert kann pro Box in der Wallbox-Liste eingestellt werden. Die Summe der Ströme aller Wallboxen wird separat durch den **maximalen Gesamtladestrom** begrenzt.

> **⚠️ Stellen Sie den maximalen Ladestrom pro Wallbox nicht höher ein, als die go-e Charger-Hardware und der Stromkreis, der diese Wallbox versorgt, unterstützen.** go-e Charger-Modelle sind für unterschiedliche Maximalströme ausgelegt (z. B. 16 A oder 32 A), und die tatsächliche Grenze hängt außerdem von Ihrem Kabel, Stecker und der Verkabelung ab. Ein Wert oberhalb der Nennleistung der Hardware oder des Stromkreises kann Schutzeinrichtungen auslösen oder Geräte beschädigen. Im Zweifel belassen Sie den Standardwert von 16 A.

In den batteriebasierten Modi ist das Laden des E-Autos deaktiviert, wenn der Wert unter `Settings.Setpoint_HomeBatSoC` liegt, damit der Heimspeicher Vorrang hat. Das Laden beginnt, sobald der interne Sollwert 10 A erreicht (oder der Mindeststrom, falls dieser höher eingestellt ist). Ein laufender Ladevorgang folgt dem Sollwert bis hinunter zum Mindeststrom. Der berechnete Strom wird auf den konfigurierten Maximalwert begrenzt. Der interne Stromsollwert ändert sich pro Abfragezyklus um höchstens 1 A, um plötzliche Änderungen zu reduzieren.

#### Mehrere Wallboxen bei einem PV-Überschuss
Der Überschuss ist eine einzige gemeinsam genutzte Ressource und wird daher auf die Wallboxen aufgeteilt, statt jeder Wallbox vollständig angeboten zu werden. Die Wallboxen werden in der **Reihenfolge der Wallbox-Liste** bedient, die damit zugleich ihre Priorität bestimmt: Der erste Eintrag nimmt so viel Überschuss, wie er nutzen kann, und die folgenden Einträge sehen nur noch, was übrig bleibt. Ordnen Sie die Liste neu an, um festzulegen, welches Auto zuerst geladen wird.

Eine Wallbox reserviert Überschuss nur, solange ein Fahrzeug mit ihr verbunden ist. Eine leere Wallbox wird übersprungen, sodass sie keinen Überschuss zurückhalten kann, den eine andere Wallbox aktuell nutzen könnte.

Die weiter oben beschriebenen Stromgrenzen pro Wallbox gelten weiterhin für jede Box einzeln, sodass Sie einen einzelnen Ladepunkt auch dann begrenzen können, wenn er an erster Stelle der Liste steht.

#### Aktivieren des ChargeManagers
Nachdem der Adapter gestartet wurde, verwenden Sie die folgenden beschreibbaren Datenpunkte. Ersetzen Sie gegebenenfalls die Instanz `0` und die Wallbox-Nummer `0`.

| Datenpunkt                                             | Zweck                                                         |
| ------------------------------------------------- | --------------------------------------------------------------- |
| `go-e-charger.0.Settings.Setpoint_HomeBatSoC`     | Minimaler Ladezustand (SoC) des Heimspeichers, ab dem Überschussladen erlaubt ist     |
| `go-e-charger.0.Wallbox_0.Settings.ChargeNOW`     | Erzwingt das Laden; schaltet ChargeManager aus                     |
| `go-e-charger.0.Wallbox_0.Settings.ChargeCurrent` | Aktuell von ChargeNOW verwendet                                       |
| `go-e-charger.0.Wallbox_0.Settings.Charge3Phase`  | Wählt einphasiges oder dreiphasiges Laden auf unterstützter Hardware aus |
| `go-e-charger.0.Wallbox_0.Settings.PhaseMode`     | `1` / `3` legt die Phasenanzahl fest, `0` schaltet automatisch um     |
| `go-e-charger.0.Wallbox_0.Settings.PhaseMode`     | `1` / `3` legt die Phasenanzahl fest, `0` schaltet automatisch um     |

Für das Überschussladen setzen Sie `ChargeManager` auf `true`. ChargeNOW lädt mit dem in `ChargeCurrent` konfigurierten Wert, ohne den verfügbaren Überschuss zu berücksichtigen. Die beiden Modi schließen sich gegenseitig aus: Wird der eine aktiviert, wird der andere deaktiviert.

ChargeNOW endet von selbst und schaltet sich aus, wenn das Fahrzeug abgesteckt wird, oder, wenn für die Wallbox **withdraw release when the vehicle stops charging** aktiviert ist, wenn das Fahrzeug 5 Minuten lang keinen Strom bezieht. Sie können ChargeNOW auch einschalten, bevor Sie das Fahrzeug anstecken: Es wartet dann auf das Fahrzeug, ohne die Wallbox aufzuwecken.

Einphasiges und dreiphasiges Laden
Bei Hardware-Generation 3 und neuer wählt `Charge3Phase` den Phasenmodus:

- `false`: einphasiges Laden
- `true`: Dreiphasenladung

Die go-e-App bietet außerdem die eigene automatische Phasenumschaltung des Ladegeräts (`psm` 0, angezeigt als "auto"). Der Adapter überschreibt diese bewusst durch einen festen ein- oder dreiphasigen Modus (`psm` 1/2), sobald ChargeNOW oder der ChargeManager das Ladegerät steuern, da die eigene Phasenumschaltung des Ladegeräts bei mehreren Ladegeräten an rotierten Phasen Probleme verursacht. Die Überschreibung wird einmalig protokolliert. Während ein Ladegerät auf automatische Phasenumschaltung eingestellt ist, zeigt `Power.EnabledPhases` an, auf welchen Phasen es lädt (0 im Leerlauf).

Da die aktuelle Implementierung das Laden erst startet, wenn das interne Ziel 9 A überschreitet, liegt der effektive Startpunkt bei 10 A. Dafür werden nach den Reserve- und Batterieanpassungen etwa 2,3 kW im einphasigen Modus oder 6,9 kW im dreiphasigen Modus benötigt. Der einphasige Modus bietet daher einen größeren Betriebsbereich für kleinere PV-Anlagen oder wechselhaftes Wetter.

##### Automatische Phasenumschaltung
Aktivieren Sie das **automatische Umschalten zwischen 1- und 3-phasig** pro Wallbox (nur Gen 3+, standardmäßig deaktiviert), damit ChargeManager den Phasenmodus anhand des verfügbaren Überschusses wählt:

- Es schaltet **auf bis zu drei Phasen** um, sobald der Überschuss sowohl das Maximum für eine Phase als auch das 1,25-Fache des Minimums für drei Phasen überschreitet (5175 W bei 6-16 A). Das Laden mit drei Phasen beginnt dadurch mit einem Puffer über dem eigenen Minimum und nicht genau an dieser Grenze.
- Es schaltet **auf eine Phase herunter**, sobald der Überschuss unter das Minimum für dreiphasiges Laden (4140 W bei 6 A) fällt, lädt aber noch einphasig mit dem Minimum (1380 W bei 6 A). Darunter würde auch einphasig nicht geladen, daher stoppt der Ladevorgang, anstatt umzuschalten.
- Mehr Überschuss muss 1 Minute anliegen, bevor auf eine höhere Stufe umgeschaltet wird, weniger Überschuss muss 3 Minuten anliegen, bevor auf eine niedrigere Stufe umgeschaltet wird. Eine dreiphasige Ladung, die sonst wegen zu geringen Überschusses gestoppt würde, wird sofort auf eine niedrigere Stufe umgeschaltet. Vor Ablauf der eigenen minimalen Zeit zwischen zwei Umschaltungen des Ladegeräts (`mptwt`, standardmäßig 10 Minuten) erfolgt keine Umschaltung: Jede Umschaltung bedeutet für das Ladegerät eine Pause, und einige Firmware-Versionen hängen während dieser Pause. Eine Umschaltung, die geschrieben wird, während kein Ladevorgang läuft (das Fahrzeug wartet auf die Freigabe, ist fertig geladen oder nicht angesteckt), unterbricht nichts und startet deshalb diese Wartezeit nicht.
- Die Phasenanzahl wird nur dann an die Wallbox geschrieben, wenn die Ladefreigabe aktiv ist (Force-Datenpunkt auf „on“). Dies ist auf Hardware ab Generation 3 mit Firmware 60.6 verifiziert und noch nicht auf Wallboxen getestet, die nur die HTTP-API v1 sprechen (z. B. Gemini, HOME+). Solange die Wallbox gesperrt ist, wird die Phasenanzahl für den nächsten Start nur geplant: Sie folgt dem Überschuss sofort ohne Wartezeit, verwendet den Startstrom (10 A) statt des Minimalstroms, dimensioniert den Ladestrom sofort und wird unmittelbar nach der nächsten Ladefreigabe geschrieben. Dasselbe gilt für einen festen Phasenmodus sowie für ChargeNOW.
- Ein Ladegerät, das auf seine eigene automatische Phasenumschaltung (`psm` 0) eingestellt ist, übernimmt die Phasen, auf denen es gerade lädt. Solange es nicht lädt, wird die Startphase sofort aus dem Überschuss gewählt.

Die Option ermöglicht die automatische Umschaltung; `Settings.PhaseMode` wählt sie zur Laufzeit aus, ohne den Adapter neu zu starten:

- `0`: automatische Umschaltung (wird nur akzeptiert, solange die Option aktiviert ist, und bei Hardware ab Generation 3; dann ist sie der Standardwert), beginnt mit der Anzahl der Phasen, die das Ladegerät gerade verwendet
- `1`: feste einphasige Ladung, setzt `Charge3Phase` auf `false`
- `3`: feste Dreiphasenladung, setzt `Charge3Phase` auf `true`

Im automatischen Modus wählt der ChargeManager die Phasenanzahl, ohne `Charge3Phase` zu ändern, das weiterhin für ChargeNOW gilt. Das direkte Schreiben von `Charge3Phase` beendet den automatischen Modus nicht. Da ein Umschalten das Laden kurzzeitig unterbricht und nicht jedes Fahrzeug dies problemlos verkraftet, ist die Option standardmäßig deaktiviert.

#### Betriebsmodi
| ChargeNOW | ChargeManager | Ergebnis                                     |
| --------- | ------------- | ------------------------------------------ |
| `false`   | `false`       | Der Adapter erhebt keine Kosten.                |
| `true`    | `false`       | Erzwungenes Laden bei `ChargeCurrent`         |
| `true`    | `false`       | Erzwungenes Laden mit `ChargeCurrent`         |

Bei ausgeschalteten beiden Modi nimmt der Adapter nur eine Ladefreigabe zurück, die er selbst erteilt hat. Ein Ladevorgang, der über die go-e App, die Taste am Ladegerät oder die Standardeinstellung des Ladegeräts gestartet wurde, bleibt unberührt.

Im Nur-Lese-Modus können diese Datenpunkte weiterhin geändert werden, es wird jedoch kein daraus resultierender Steuerbefehl an die Ladestation gesendet.

#### Verifizierung und Fehlerbehebung
Bevor Sie sich auf das automatische Laden verlassen, überprüfen Sie die ausgewählten Eingangsdatenpunkte in der Objektansicht von ioBroker:

1. Solarstrom liegt nachts nahe null und folgt tagsüber der aktuellen Erzeugung.
2. Der Stromverbrauch des Haushalts bleibt positiv und reagiert plausibel, wenn Haushaltsverbraucher eingeschaltet werden.
3. Der Ladezustand der Batterie bleibt zwischen 0 und 100.
4. Alle Leistungswerte werden in W statt in kW angegeben.
5. Die Option wallbox-consumption legt fest, ob die Ladeleistung im ausgewählten Hausverbrauchswert enthalten ist.
6. `Wallbox_0.info.connection` ist `true`.
7. `Wallbox_0.Power.Charge`, `Wallbox_0.Power.GridPhases` und, bei unterstützter Hardware, `Wallbox_0.Power.EnabledPhases` enthalten plausible Werte.

Das Laden kann mehrere Abfragezyklen benötigen, bis es beginnt, da das interne Ziel pro Zyklus nur um 1 A steigt. Bei dem Standard-Zyklus von 10 Sekunden und einem anfänglichen Ziel von 0 A kann das Erreichen des Standard-Startwerts von 10 A etwa 100 Sekunden dauern.

Wenn der ChargeManager mehrere Wallboxen gleichzeitig betreibt, wird der PV-Überschuss in der Reihenfolge der Wallbox-Liste unter ihnen aufgeteilt. Der erste Eintrag hat daher Vorrang, spätere erhalten nur noch den verbleibenden Überschuss (siehe [Laden mit PV-Überschuss über ChargeManager](#pv-surplus-charging-with-chargemanager) oben).

#### Aktuelles Gesamtbudget (Sicherungsschutz)
Um eine gemeinsam genutzte Sicherung oder Versorgungsleitung zu schützen, die mehrere Wallboxen speist, legen Sie den **maximalen Gesamtladestrom** [A] auf der Standard-Einstellungsseite fest. Dabei handelt es sich um ein installationsweites Budget: Die Summe des Ladestroms **aller** Wallboxen überschreitet diesen Wert nie, und zwar **sowohl** in ChargeManager **als auch** in ChargeNOW. Anders als der PV-Überschuss, der in Watt gemessen wird, wird die Sicherung in **Ampere** geschützt, denn eine Leitung mit z. B. 20 A Nennstrom führt 20 A, unabhängig davon, ob eine Wallbox ein- oder dreiphasig lädt.

Das Budget wird in Prioritätsreihenfolge verteilt: zuerst die ChargeNOW-Wallboxen, danach die ChargeManager-Wallboxen in der Reihenfolge der Wallbox-Liste. Eine Wallbox, die nicht mehr hineinpasst, wird auf den verbleibenden Strom gedrosselt, oder ausgeschaltet, wenn selbst ihr Minimum nicht mehr passt. Solange das Budget aktiv ist, bleibt eine Wallbox ohne angeschlossenes Fahrzeug ausgeschaltet und reserviert keinen Strom (ein Fahrzeug gilt als angeschlossen, wenn der go-e-Fahrzeugzustand charging, waiting for the car oder charge finished ist). Dadurch können mehrere ungenutzte, gleichzeitig eingesteckte Wallboxen die Sicherung nie überschreiten, bevor der nächste Zyklus neu plant, und eine ungenutzte Wallbox verdrängt nie eine Wallbox, die bereits lädt.

Ein Wert von `0` deaktiviert das Budget (ein aktives Budget benötigt mindestens 6 A; neue Instanzen starten mit 16 A). Der Adapter erzwingt dann keine gemeinsame Begrenzung, daher sollten Sie sicherstellen, dass die Summe der maximalen Ströme pro Wallbox innerhalb der Kapazität Ihrer Installation bleibt.

Während das Budget aktiv ist, berücksichtigt der Adapter außerdem den tatsächlich gemessenen Ladestrom: Zieht eine Wallbox spürbar weniger, als ihr erlaubt ist (z. B. bei einem Fahrzeug mit niedrigerem Ladegerätelimit, einem Auto, das kurz vor dem Vollladen die Leistung reduziert, oder bei temperaturbedingter Leistungsreduzierung), wird ihr ungenutzter Strom nach einigen Zyklen zurückgewonnen und in Prioritätsreihenfolge an die nächste Wallbox weitergegeben. Die Wallbox behält eine kleine Reserve oberhalb ihres tatsächlichen Verbrauchs und erhält in jedem Zyklus ein Ampere mehr, solange sie den zugeteilten Strom auch nutzt, sodass sie bis zu ihrem Limit wieder anwachsen kann. Aus Sicherheitsgründen wird eine Wallbox nur nach unten gedrosselt, um Kapazität zurückzugewinnen. Ihr Sollwert wird nie hoch belassen, während die freigewordenen Ampere bereits vergeben werden. So kann die Summe der Ströme die Sicherung auch dann nicht überschreiten, wenn ein Fahrzeug plötzlich wieder hochfährt.

> Dies ist ein konservatives, phasenunabhängiges Modell: Jedes Ampere wird auf ein gemeinsames Budget angerechnet, unabhängig davon, auf welcher Phase es anfällt. Die Sicherungsnennleistung wird dabei nie überschritten, allerdings kann bei auf die Phasen verteilten Lasten ein Teil der Kapazität ungenutzt bleiben.

## Migration vom go-e-Adapter
Kommen Sie vom Adapter [ioBroker.go-e](https://github.com/MK-2001/ioBroker.go-e)? Der Migrationsleitfaden ordnet Datenpunkte und Einstellungen einander zu, beantwortet häufige Fragen (go-e-App-Modus, HTTP-API v1/v2, Vorzeichen der Eingabewerte, paralleler Betrieb beider Adapter im Nur-Lese-Modus) und listet auf, was noch nicht unterstützt wird:

- [Migrationsanleitung (Englisch)](/#/docs/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md)
- [Umstiegsanleitung (Deutsch)](/#/docs/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md)

## Spenden
<a href="https://www.paypal.com/donate/?hosted_button_id=76GBRV9BX5US8"><img src="https://raw.githubusercontent.com/Hombach/ioBroker.go-e-charger/master/docu/bluePayPal.svg" height="40"></a> Wenn Ihnen dieses Projekt gefällt - oder Sie einfach großzügig sind - erwägen Sie, mir ein Bier zu spendieren. Prost! :beers:

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**

- (HombachC) updated @iobroker/testing to 6.3.4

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

### 1.11.0 (2026-11-22)

- (HombachC) added grid meter input for ChargeManager: one signed grid power value (import positive, export negative) instead of PV generation and house consumption, with Negate, Ack-only and maximum age options (#919)
- (HombachC) added Negate options for the solar power and home power consumption objects (#919)
- (HombachC) reorganized the ChargeManager configuration page into the logical blocks surplus input, home battery and surplus control: options are placed next to the object they belong to, settings that do not apply to the selected surplus source or home battery mode are hidden, and all value fields show their unit (#919)
- (HombachC) added support for chargers without HTTP API v1 (e.g. go-e Charger CORE / PRO, firmware 60.x): they are detected automatically and read and controlled over HTTP API v2 only; HTTP error answers (e.g. 404 for a disabled API, 401/403 for probable password protection) are now logged with a hint instead of asking to verify the IP address; a charger waiting for RFID/app authorization is logged once, and the new charger option "Start transaction without RFID on API-v2-only chargers (trx=0)" (off by default) can authorize it; rejections of API v2 writes are logged with the charger's reason; car states "Initializing" and "Unknown" are no longer shown as "Error"; these chargers are no longer asked for `ast`, `cbl` and `cards` (the go-e CORE 60.4 has none of them, and unknown keys are ignored); the cause of an HTTP 400 on a go-e CORE 60.4 is unknown, and as a safety net a charger that refuses the filtered status with HTTP 400 is read without filter; every HTTP request to a charger is logged at debug level with URL, HTTP status, duration and response length (#939)
- (HombachC) a charger set to its own automatic phase switching (`psm` 0) is still switched to the fixed phase mode of the adapter on purpose - this is now logged once; `Power.EnabledPhases` shows the phases in use instead of 0 while the charger is set to automatic phase switching
- (HombachC) moved the Sentry notice near the top of README.md to satisfy the repository checker (#938)
- (HombachC) updated iobroker/testing
- (HombachC) updated dependencies

### 1.10.2 (2026-11-01)

- (HombachC) added a migration guide from the go-e adapter (ioBroker.go-e) in English and German
- (HombachC) fixed the RFID card energy (statistics.RFID<n>.chargedEnergy) on gen 3+ chargers freezing at the value read at adapter start: it is now read from the API V2 card keys in Wh precision, with an API V1 fallback refreshed every cycle (#889)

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
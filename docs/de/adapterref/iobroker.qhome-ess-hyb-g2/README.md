---
BADGE-Test and Release: https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2/actions/workflows/test-and-release.yml/badge.svg?branch=main
---
![Logo](../../admin/qhome-ess-hyb-g2.png)

# ioBroker.qhome-ess-hyb-g2 – Beschreibung auf Deutsch

Liest die Echtzeitwerte eines **Q CELLS Q.HOME+ ESS HYB-G2** Heimspeichers (Hybrid-Wechselrichter mit Batterie,
[Q CELLS](https://www.q-cells.de/)) über dessen lokale Web-Schnittstelle aus und stellt sie als Datenpunkte in
ioBroker bereit. Zusätzlich zählt der Adapter die Energieflüsse (PV-Erzeugung, Netzbezug und Einspeisung, Laden und
Entladen der Batterie, Verbrauch) je Tag, Woche, Monat, Quartal, Halbjahr, Jahr und insgesamt.

Der Speicher wird lokal im Heimnetz abgefragt (`http://<host>/R3EMSAPP_REAL.ems?file=ESSRealtimeStatus.json`), ein
Cloud-Zugang oder Konto ist nicht nötig.

Objektnamen, Statustexte und Log-Meldungen sind englisch; die Objektnamen haben eine deutsche Übersetzung, die Admin
bei deutscher Systemsprache anzeigt.

## Installation

Den Adapter wie jeden anderen Adapter in der Admin-Oberfläche unter *Adapter* installieren und eine Instanz
anlegen.

Voraussetzungen: Node.js ≥ 22, js-controller ≥ 6.0.11, Admin ≥ 7.6.20.

## Konfiguration

| Einstellung | Beschreibung | Standard |
|---|---|---|
| ESS Hostname / IP-Adresse | Hostname oder IP des Speichers | `qhome.local` |
| Speicherkapazität (kWh) | Nutzbare Kapazität der Batterie | `4` |
| Abfrageintervall (Sekunden) | Abstand zwischen zwei Abrufen (1 … 2.147.483 s) | `1` |
| Zusätzliche PV-Erzeuger | Leistungs-Datenpunkte weiterer Wechselrichter, siehe unten | – |
| Höchstalter der Werte (Sekunden) | Ältere Werte der zusätzlichen Erzeuger zählen als 0 (0 = unbegrenzt) | `60` |

### Zusätzliche PV-Erzeuger

Weitere Wechselrichter, die über einen anderen Adapter in ioBroker eingebunden sind
(z. B. `sungrow-local.0.inverter.activePower`), lassen sich in einer Tabelle eintragen:
Datenpunkt, Einheit (W oder kW) und ein Name für das Log. Der Adapter abonniert die
Datenpunkte und rechnet ihre Leistung bei jedem Abruf ein:

- `PvPwExt` ist die Summe der zusätzlichen Erzeuger, `PvPwTotal` = `PvPw` + `PvPwExt`.
- Die Zähler (`PvGen` usw.) verwenden `PvPwTotal`.
- **Verbrauch:** Der Q.HOME misst am Hausanschluss und kennt nur seine eigene PV. Die
  Leistung der zusätzlichen Erzeuger sieht er nur als geringeren Netzbezug bzw. höhere
  Einspeisung, sein eigener Verbrauchswert ist dann zu niedrig. Sobald mindestens ein
  Erzeuger eingetragen ist, berechnet der Adapter `ConsPw` deshalb aus der Energiebilanz:
  `PvPwTotal` + Netzbezug − Einspeisung + Batterie-Entladung − Batterie-Ladung.
- Es zählen nur bestätigte Werte (`ack = true`). Werte, die älter als das Höchstalter sind (Standard 60 Sekunden;
  z. B. nachts, wenn der Wechselrichter nicht antwortet, oder wenn dessen Adapter ausfällt), zählen als 0. War der
  letzte Wert größer als 0, steht eine Warnung im Log. Schreibt der andere Adapter seinen Datenpunkt nur bei
  Änderungen, das Höchstalter erhöhen oder auf 0 setzen.

## Datenpunkte

| ID | Beschreibung | Einheit |
|---|---|---|
| `ColecTm` | Abfragezeitpunkt (Zeitstempel in ms, Rolle `date`) | ms |
| `PvPw` | Photovoltaikleistung des Q.HOME | kW |
| `PvPwExt` | Photovoltaikleistung der zusätzlichen Erzeuger | kW |
| `PvPwTotal` | Photovoltaikleistung gesamt (`PvPw` + `PvPwExt`) | kW |
| `ConsPw` | Verbrauch (mit zusätzlichen Erzeugern aus der Energiebilanz) | kW |
| `GridPw` | Netzleistung | kW |
| `GridStusCd` | Netzstatus (0 = Bezug, 1 = Einspeisung) | |
| `GridPwPurchase` / `GridPwPurchaseWb` | Netzbezug | kW / W |
| `GridPwFeedIn` / `GridPwFeedInWb` | Netzeinspeisung | kW / W |
| `BtSoc` | Batterie Ladezustand | % |
| `BtCap` | Batterie Kapazität (aktuell gespeicherte Energie) | kWh |
| `BtPw` | Batterieleistung | kW |
| `BtStusCd` | Batteriestatus (0 = Entladen, 1 = Laden, 2 = Ruhe, d. h. weder Laden noch Entladen) | |
| `BtPwCharge` / `BtPwDisCharge` | Lade-/Entladeleistung Batterie | W |
| `BtChargeIndicator` / `BtDisChargeIndicator` | `true`, wenn geladen / entladen wird (Rolle `indicator`) | |
| `BtLast` | Restlaufzeit bis voll / leer | min |
| `PcsPw` / `AbsPcsPw` | Wechselrichterleistung | W / kW |
| `PowerOutletPw` | Leistung der Steckdose (Rohwert, Einheit vom Hersteller nicht dokumentiert) | |
| `OperStusCd`, `EmsOpMode`, `RankPer`, `ErrorCnt` | Rohwerte des ESS | |
| `info.connection` | Verbindung zum ESS | |

## Energiezähler

Unter `counters.*` zählt der Adapter die Energie für **Tag, Woche, Monat, Quartal,
Halbjahr, Jahr und Gesamt**. Grundlage sind die abgerufenen Leistungswerte, integriert über die
tatsächlich vergangene Zeit. Lücken von mehr als drei Abfrageintervallen (mindestens 60 Sekunden), zum Beispiel weil
das ESS nicht erreichbar war, werden nicht hochgerechnet. Zeitraumwechsel finden auch statt, solange das ESS nicht
erreichbar ist. Liegt die Systemzeit vor dem gespeicherten Zeitraum (z. B. vor der Zeitsynchronisation), bleiben die
Zähler erhalten und im Log steht eine Warnung.

| Zeitraum | Kanal | Vorzeitraum |
|---|---|---|
| Tag | `counters.day` | `counters.day.previous` (gestern) |
| Woche (Mo–So, KW nach ISO 8601) | `counters.week` | `counters.week.previous` (Vorwoche) |
| Monat | `counters.month` | `counters.month.previous` (Vormonat) |
| Quartal | `counters.quarter` | `counters.quarter.previous` (Vorquartal) |
| Halbjahr | `counters.halfyear` | `counters.halfyear.previous` (Vorhalbjahr) |
| Jahr | `counters.year` | `counters.year.previous` (Vorjahr) |
| Gesamt | `counters.total` | – (wird nie zurückgesetzt) |

Jeder Kanal enthält:

| ID | Beschreibung | Einheit |
|---|---|---|
| `PvGen` | PV-Erzeugung (Q.HOME + zusätzliche Erzeuger) | kWh |
| `GridPurchase` | Netzbezug | kWh |
| `GridFeedIn` | Netzeinspeisung | kWh |
| `BtCharged` | Batterie geladen | kWh |
| `BtDischarged` | Batterie entladen | kWh |
| `Cons` | Verbrauch | kWh |
| `SelfSupply` | Eigenversorgung (Verbrauch − Netzbezug) | kWh |
| `Autarky` | Autarkie (Eigenversorgung / Verbrauch) | % |
| `SelfConsRate` | Eigenverbrauchsquote ((PV − Einspeisung) / PV) | % |
| `periodKey` | aktueller Zeitraum, z. B. `2026-11-10`, `2026-W46`, `2026-Q4`, `2026-H2` | |

Der Zeitraumwechsel wird bei jedem Abruf erkannt, nicht über einen Zeitplan. Der
bisherige Stand wandert dann nach `previous` und der Zähler beginnt bei 0. Das
funktioniert auch, wenn der Adapter zum Wechselzeitpunkt nicht lief. War der Adapter
länger als einen ganzen Zeitraum aus, wird `previous` auf 0 gesetzt, statt einen
älteren Zeitraum als Vorzeitraum anzuzeigen. Die Zählerstände werden alle 10 Sekunden
und beim Beenden gespeichert und nach einem Neustart wieder eingelesen.

### Verlauf aufzeichnen (z. B. SQL)

Für einen Langzeitverlauf aktiviert man für die `previous`-Datenpunkte einen
History-Adapter (SQL, InfluxDB, History). Beim Zeitraumwechsel schreibt der Adapter
jeden Vorzeitraum-Wert **genau einmal**, auch wenn er gleich dem vorherigen ist. Als
Zeitstempel verwendet er das **Ende des abgelaufenen Zeitraums**, zum Beispiel
gestern 23:59:59.999. Dadurch erscheint der Wert im Diagramm beim richtigen Tag,
Monat oder Jahr.

Einstellungen je Datenpunkt (Zahnrad in der Objektansicht):

| Einstellung | Wert |
|---|---|
| Aktiviert | ✔ |
| Nur Änderungen aufzeichnen | **aus**, sonst fehlen Tage mit gleichem Wert |
| Entprellzeit | 0 |
| Gleiche Werte trotzdem aufzeichnen | 0 (aus) |
| Speicherdauer | unbegrenzt |

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.6.3 (2026-12-28)

- (Exc3pt10n) Maintenance: dependencies updated (`@iobroker/adapter-core` 3.5.0, `axios` 1.23.0, ESLint 10,
  `@iobroker/testing` 6.3.6); no functional changes.

### 0.6.2 (2026-12-28)

- (Exc3pt10n) Maintenance: settings page translations migrated to the short i18n format
  (`admin/i18n/<lang>.json`); no functional changes.

### 0.6.1 (2026-12-16)

- (Exc3pt10n) Fix: no unhandled error ("DB closed") in the log when js-controller restarts the instance during start-up,
  e.g. right after the setting `uptIntervall` was migrated to `updateInterval`.

### 0.6.0 (2026-12-16)

- (Exc3pt10n) **Breaking:** `BtChargeIndicator` and `BtDisChargeIndicator` are now booleans (`true`/`false`, role
  `indicator`) instead of 1/0; adjust visualizations and scripts that compare with 1/0.
- (Exc3pt10n) Energy counters also work with polling intervals of 60 seconds or more (allowed gap is now three polling
  intervals, at least 60 seconds).
- (Exc3pt10n) Setting `uptIntervall` renamed to `updateInterval`; existing instances are migrated automatically.
- (Exc3pt10n) New setting: maximum age of the values of additional PV inverters (default 60 s, 0 = no limit), for
  states that are only written on changes.
- (Exc3pt10n) Period changes are applied even while the ESS is not reachable; a system time that lies before the
  stored period no longer resets the counters.
- (Exc3pt10n) Object names changed by the user are kept; missing or non-numeric fields in the ESS response are logged;
  the request timeout is limited to 30 s; the last counter values are written completely when the adapter stops.
- (Exc3pt10n) `PowerOutletPw` has the role `value.power`; new adapter icon; German documentation linked in
  `common.docs`.

### 0.5.3 (2026-12-16)

- (Exc3pt10n) Object names translated into all 11 ioBroker languages (previously only English and German); fixes the
  object check of the ioBroker repository (E6001)

### 0.5.2 (2026-12-07)

- (Exc3pt10n) Security update: `cross-spawn` (dependency of the ioBroker libraries) updated to 7.1.2, fixes a critical
  vulnerability. No functional changes

### 0.5.1 (2026-11-26)

- (Exc3pt10n) Maintenance release: first release that is published to npm by the release pipeline (trusted publishing
  with provenance). No functional changes

### 0.5.0 (2026-11-26)

- (Exc3pt10n) **Breaking:** distributed via npm from now on; installation from GitHub is no longer supported. Install
  the adapter from npm (see [Installation](#installation)); existing instances and their settings are kept.
- (Exc3pt10n) **Breaking:** requires js-controller ≥ 6.0.11 and Admin ≥ 7.6.20.
- (Exc3pt10n) **Breaking:** `ColecTm` is now a timestamp in milliseconds (type number, role `date`) instead of a
  locale-dependent text; visualizations can format it themselves.
- (Exc3pt10n) Object names, status texts and log messages in English (object names with German translation); the
  settings page is translated into all ioBroker languages.
- (Exc3pt10n) Power states use the role `value.power`, the stored battery energy `value.energy`.
- (Exc3pt10n) Fixes: the polling interval is checked for its maximum, additional PV inverters only use confirmed
  values (`ack`), possible unhandled error while polling, obsolete states with history settings are kept.

Older changes: CHANGELOG_OLD.md

## License

MIT License – see [LICENSE](LICENSE).

Copyright (c) 2025-2026 Exc3pt10n <kontakt@jansesoft.de>
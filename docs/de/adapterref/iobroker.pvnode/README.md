---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.pvnode/README.md
title: ioBroker.pvnode
hash: hUXaxM4FjHPGtq3koK/S6gZWUbcPKHSFLAxBWUXThpw=
---
![Logo](../../../en/adapterref/iobroker.pvnode/admin/pvnode.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.pvnode.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.pvnode.svg)
![Anzahl der Installationen](https://iobroker.live/badges/pvnode-installed.svg)
![Testen und Veröffentlichen](https://github.com/AlPi-BRV/ioBroker.pvnode/actions/workflows/test-and-release.yml/badge.svg)
![Lizenz](https://img.shields.io/github/license/AlPi-BRV/ioBroker.pvnode)
![Spendieren Sie mir einen Kaffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-%E2%98%95-yellow)
![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal)
![NPM](https://nodei.co/npm/iobroker.pvnode.png?downloads=true)

# ioBroker.pvnode

<a href="https://buymeacoffee.com/alpi_brv"><img src="admin/coffee-small.png" alt="Buy me a coffee" width="160" height="40"></a> <a href="https://paypal.me/AlPiBRV"><img src="admin/paypal-small.png" alt="Coffee via PayPal" width="160" height="40"></a>

**PV-Ertragsprognose von [pvnode.com](https://pvnode.com) (API v2) für ioBroker.**

🇩🇪 [Deutsche Anleitung](https://github.com/AlPi-BRV/ioBroker.pvnode/blob/main/docs/de/README.md)

## Merkmale

- pvnode **API v2** mit gespeicherten Standorten (Site-ID) - die v1-API wird von pvnode am 31.12.2026 abgeschaltet
- **Alle Tarife** (Free, Light, Plus): Funktionen werden automatisch aus der API-Antwort erkannt, eine Tarifeinstellung ist nicht nötig
- **Kontingentschonende Abfrage**: Der Adapter fragt nur dann Daten ab, wenn pvnode eine neue Prognose berechnet hat (`next_poll_at`), behält die letzte Prognose auch nach Neustarts bei und zeigt die verbleibenden Anfragen pro Monat an
- Werte **pro String** (Modulfläche), z. B. Ost- und West-Dächer
- Lokal alle 5 Minuten berechnet, ohne API-Anfragen: aktuelle Leistung, Energie der nächsten Stunde, **verbleibende Energie heute**, bisher erwartete Energie, Leistungsspitze und Zeitpunkt
- Tagesprognose für bis zu 7 Tage (je nach Tarif)
- Optional: Wetter, Einstrahlung, Leistung bei wolkenlosem Himmel und - bei kostenpflichtigen Tarifen - das **Schwankungsband** (Min/Max)
- JSON-Reihen für Diagramme in VIS

## Aufstellen

1. Legen Sie einen Standort mit Ihren Strings bei [pvnode.com](https://pvnode.com/sites/new) an und kopieren Sie Ihren API-Schlüssel.
2. Installieren Sie den Adapter und geben Sie den API-Schlüssel ein.
3. Wählen Sie den Standort aus (bei nur einem Standort können Sie das Feld leer lassen).

## Staaten

| Zustand                                | Beschreibung                                                                                            |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `now.power`                            | Prognostizierte Leistung des aktuellen 15-Minuten-Intervalls (W)                                        |
| `now.energy_next_hour`                 | Erwartete Energie in der nächsten Stunde (kWh)                                                          |
| `today.energy` / `tomorrow.energy`     | Tagesprognose (kWh)                                                                                     |
| `today.remaining`                      | Verbleibende Energie heute ab jetzt (kWh)                                                               |
| `today.expected_so_far`                | Bis jetzt erwartete Energie (kWh) - zum Vergleich mit Ihrer realen Erzeugung                            |
| `today.peak_power` / `today.peak_time` | Tagesspitze                                                                                             |
| `days.N.*`                             | Tagesprognose, N = 0 heute … 6                                                                          |
| `strings.N.*`                          | Pro String: aktuelle Leistung, heute / morgen / verbleibende Energie, Ausrichtung, Neigung, kWp         |
| `weather.*`                            | Wetter und Einstrahlung des aktuellen Intervalls (optional)                                             |
| `*_min` / `*_max`                      | Schwankungsband (nur kostenpflichtige Tarife)                                                           |
| `json.today` / `json.forecast`         | Reihe `[{t, pv, s0, s1, …}]`, t = Epoch-ms, Leistung in W                                               |
| `json.daily`                           | Tageswerte, wie von pvnode zurückgegeben                                                                |
| `html.today` / `html.tomorrow`         | Fertige SVG-Leistungskurve (dunkles Design) - anzeigen in VIS mit dem Basis-Widget "String (unescaped)" |
| `html.days`                            | Fertiges SVG-Balkendiagramm der Tagesenergie                                                            |
| `info.requestsRemaining`               | Verbleibende Anfragen in diesem Monat (`-1` = unbegrenzter Tarif)                                       |
| `info.nextPoll`                        | Zeitpunkt der nächsten API-Anfrage                                                                      |
| `control.refresh`                      | Jetzt eine neue Prognose anfordern (kostet eine Anfrage)                                                |

## Tarife und Anfragen

| Tarif | Prognose                | Neue Prognose       | Anfragen / Monat |
| ----- | ----------------------- | ------------------- | ---------------- |
| Free  | heute + morgen          | 1× pro Tag          | 250              |
| Licht | 7 Tage                  | 24× pro Tag         | 3,000            |
| Plus  | 7 Tage, Schwankungsband | bis zu 144× pro Tag | 3,000            |

Der Adapter folgt `next_poll_at`, daher benötigt er im kostenlosen Tarif etwa eine Anfrage pro Tag. Wenn die Antwort morgen noch nicht enthält, fragt er nach 45 Minuten erneut nach (höchstens viermal am Tag und nur, wenn noch genügend Kontingent vorhanden ist).

## Warum dieser Adapter?

Wir hatten Schwierigkeiten, pvnode-Prognosen mit bestehenden Lösungen zuverlässig in ioBroker zu übernehmen - bei uns kamen nur leere Werte an. Deshalb haben wir uns entschieden, einen einfachen, unkomplizierten Adapter zu entwickeln, der genau eine Aufgabe erfüllt: die pvnode-Prognose in ioBroker bereitzustellen, und zwar mit möglichst wenigen Einstellungen und Anfragen.

## Haftungsausschluss und Dank

Dieser Adapter ist ein unabhängiges Community-Projekt. Wir sind **in keiner Weise mit pvnode verbunden**, und pvnode bietet keinen Support für diesen Adapter. pvnode ist eine Marke ihres Inhabers.

Vielen Dank an das pvnode-Team für den Dienst und die öffentliche API, die diesen Adapter möglich machen.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.6 (2026-12-18)

- If the forecast for tomorrow is missing (seen on the Free plan shortly after midnight, when pvnode has not yet published the new day), the adapter asks again after 45 minutes – at most 4 times per day and only if the monthly quota still covers the rest of the month
- PayPal donation button in README and settings page
- Settings page texts moved to `admin/i18n/<lang>.json` (repo checker W5015)

### 0.2.5 (2026-11-26)

- Numbers in the SVG charts use the decimal separator from the ioBroker system settings instead of a fixed German format (review by mcm1957)
- Local 5-minute computation uses a setTimeout chain instead of setInterval, so runs can never overlap

### 0.2.4 (2026-11-22)

- States with custom settings (e.g. history, InfluxDB, SQL) are no longer deleted when they are not needed anymore; a warning is logged instead
- Random delay of up to 90 seconds per installation before each forecast request, so not all installations ask pvnode at the same second
- Chart texts fall back to English if the system language cannot be read
- Small code cleanups (English compass abbreviations, handled promise for `info.nextPoll`)

### 0.2.3 (2026-11-22)

- All object names (states and channels) translated into the 11 ioBroker languages (repository checker E6001)
- `info.requestsLimit` and `info.requestsRemaining` are now numbers; `-1` means unlimited ("unmetered") plan (E3005/E1009)
- Units and roles refined: wind speed in m/s, snow water equivalent in mm, irradiance with role `value.radiation`, `now.slot_start` with role `date`
- String channel names no longer fixed in German
- Existing objects are updated on adapter start
- Dependabot: open pull request limit raised to 15

### 0.2.2 (2026-11-17)

- Settings page: layout for extra-wide screens added (repository checker)

### 0.2.1 (2026-11-15)

- Settings translated into all ioBroker languages
- Publishing via npm trusted publishing (with provenance)
- Tested with Node.js 22, 24 and 26

### 0.2.0 (2026-11-15)

- First public release
- Requires Node.js 22 or newer

### 0.1.4 (2026-11-12)

- Ready-made SVG charts for VIS (`html.today`, `html.tomorrow`, `html.days`)

### 0.1.3 (2026-11-12)

- Much lower memory and CPU usage (date formatters are cached)

### 0.1.2 (2026-11-12)

- Coffee cup button in the settings

### 0.1.1 (2026-11-12)

- Smaller donation link in the settings
- Buy me a coffee link added

### 0.1.0 (2026-11-12)

- Initial release

## License

MIT License

Copyright (c) 2026 AlPi-BRV <alex@1-5worlds.de>

See [LICENSE](https://github.com/AlPi-BRV/ioBroker.pvnode/blob/main/LICENSE).
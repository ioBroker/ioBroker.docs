---
chapters: {"pages":{"en/adapterref/iobroker.bluetti/README.md":{"title":{"en":"ioBroker.bluetti"},"content":"en/adapterref/iobroker.bluetti/README.md"},"en/adapterref/iobroker.bluetti/docs/research/bluetti-ha-api-notes.md":{"title":{"en":"BLUETTI Home Assistant API Notes"},"content":"en/adapterref/iobroker.bluetti/docs/research/bluetti-ha-api-notes.md"},"en/adapterref/iobroker.bluetti/docs/auth-flow.md":{"title":{"en":"BLUETTI Auth, Token and Device Selection Flow"},"content":"en/adapterref/iobroker.bluetti/docs/auth-flow.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.bluetti/README.md
title: ioBroker.bluetti
hash: h1fNemJzPg5+gFmEPHprqw5FG0xpY5Xd3oQ3RUVGKOM=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.bluetti.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.bluetti.svg)
![Anzahl der Installationen](https://iobroker.live/badges/bluetti-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/bluetti-stable.svg)
![Testen und Veröffentlichen](https://github.com/Percy2Live/ioBroker.bluetti/workflows/Test%20and%20Release/badge.svg)

<div align="center">

<img src="admin/bluetti.png" alt="BLUETTI" width="120" />

# ioBroker.bluetti

**ioBroker-Adapter mit Lesezugriff für [BLUETTI-](https://www.bluettipower.com) Kraftwerke – Telemetrie von Batterie, Solarstrom, Netz und Last aus der BLUETTI-Cloud.**

<!-- Badges removed until adapter is in ioBroker repository (#81) -->

</div>

---

Integrieren Sie die Live-Daten Ihrer BLUETTI-Powerstation in ioBroker: Ladezustand, PV-/Netzeingang und AC/DC-Ausgangsleistung sowie Verbindungs- und Statusanzeigen für USV-ähnliche Automatisierungen. Die Authentifizierung erfolgt über denselben BLUETTI-Cloud-Login wie bei der offiziellen Home Assistant-Integration – keine App-Passwörter, kein Scraping.

> **Status:** funktioniert und wurde End-to-End mit einem realen BLUETTI-Konto (Elite 30 V2) auf js-controller 7.0.7 verifiziert. Verfügbar im ioBroker-**Beta**-Repository (früher **Latest** genannt). Die Kern-Telemetriedaten sind stabil; detailliertere modellspezifische Telemetriedaten werden noch anhand realer Payloads validiert.

## ✨ Funktionen

- 🔋 **Batterie- und Leistungstelemetrie** – Ladezustand, PV-Eingang, Netzeingang, AC/DC-Ausgangsleistung
- 🔐 **Sichere Cloud-Anmeldung** – BLUETTI OAuth mit integrierten Anmeldeinformationen; das Token wird verschlüsselt gespeichert und automatisch aktualisiert
- 🔎 **Geräteerkennung** – Wählen Sie Ihr Gerät nach dem Anmelden aus einer Liste aus.
- 🩺 **Gesundheits- und Verbindungsstatus** – Erreichbarkeit, aufeinanderfolgende Ausfälle und ein konservatives Ausfallverdachtssignal für USV-Automatisierungen
- 👀 **Nur lesend & sicher** – der Adapter schreibt niemals auf Ihr Gerät (keine Modus-/AC/DC-/Firmware-Änderungen).

## 🔌 Unterstützte Geräte

| Modell              | Produktcodes       | Status        |
| ------------------- | ------------------ | ------------- |
| BLUETTI Elite 30 V2 | `EL30V2`, `PR30V2` | ✅ Verifiziert |

Andere BLUETTI-Modelle, die dieselbe Cloud-API bereitstellen, funktionieren wahrscheinlich, sind aber noch nicht validiert. Bereinigtere, reale Nutzdaten sind willkommen, um die Unterstützung zu erweitern.

## 📦 Anforderungen

- ioBroker mit **js-controller ≥ 6.0.11** und **admin ≥ 7.8.23**
- Ein BLUETTI-Konto, dessen Gerät in der BLUETTI-App verknüpft ist.
- Das Gerät ist mit der BLUETTI-Cloud verbunden (online in der App).

## 🚀 Installation & Einrichtung

> Der Adapter ist im ioBroker-**Beta**-Repository verfügbar (früher **Latest** genannt). Falls der Reiter **Adapter** in Admin "bluetti" nicht auflistet, öffnen Sie die Systemeinstellungen, aktivieren Sie **Beta** auf dem Reiter **Repositories** und laden Sie die Adapterliste neu. Diese Einstellung gilt für alle Adapter.

1. Installieren Sie den Adapter und erstellen Sie eine `bluetti.0` Beispiel.
2. Öffnen Sie die Instanzkonfiguration in ioBroker Admin.
3. Klicken Sie auf **„Mit BLUETTI authentifizieren“** und schließen Sie die Anmeldung im sich öffnenden Browserfenster ab. Der Adapter verwendet seine integrierten BLUETTI-Client-Anmeldeinformationen, daher werden in der Administratoroberfläche keine Felder für Client-ID/Client-Geheimnis angezeigt.
4. Wählen Sie Ihr Gerät im **Geräteauswahlmenü** aus.
5. **Speichern.** Die Umfrage startet automatisch; `info.connection` Wendungen `true` sobald die erste Abstimmung erfolgreich war.

Sie authentifizieren sich nur einmal – das Token wird verschlüsselt gespeichert. `auth.tokenJson` Status und Aktualisierung im Hintergrund.

> **Sicherheitshinweis:** Das OAuth-Token wird in einem verschlüsselten ioBroker-Status gespeichert (`auth.tokenJson`) mit `read: false, write: false` Die Verschlüsselung schützt vor versehentlichem Zugriff und dem Zugriff auf Backups/Dateisysteme. Jeder ioBroker-Administrator kann den Status weiterhin per Skript oder über die REST-API lesen und entschlüsseln, da der Verschlüsselungsschlüssel instanzweit gilt. Dies ist ein akzeptabler Kompromiss: ioBroker-Administratoren haben bereits vollen Systemzugriff, daher schwächt der verschlüsselte Status die allgemeine Sicherheitslage nicht.

Wenn Sie die integrierten Client-Anmeldeinformationen für die Verwendung im Experten-/Debug-Modus überschreiben müssen, bearbeiten Sie das native Objekt der Instanz direkt in ioBroker. Der Adapter greift weiterhin auf seine Standardeinstellungen zurück, wenn diese nativen Werte leer sind.

## 📊 Objekte & Zustände

Alle Zustände sind **schreibgeschützt** .

### `info`

| Zustand           | Typ       | Beschreibung                                                                                               |
| ----------------- | --------- | ---------------------------------------------------------------------------------------------------------- |
| `info.connection` | `boolean` | Trifft zu, wenn die Authentifizierung erfolgreich war und das ausgewählte Gerät verwendbare Daten liefert. |

### `device`

| Zustand              | Typ       | Beschreibung                                                                                                                 |
| -------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `device.serial`      | `string`  | Geräteseriennummer                                                                                                           |
| `device.model`       | `string`  | Gerätemodell                                                                                                                 |
| `device.name`        | `string`  | Gerätename                                                                                                                   |
| `device.online`      | `boolean` | Ob das Gerät in der BLUETTI-Cloud online ist                                                                                 |
| `device.unreachable` | `boolean` | Wahr, wenn das Gerät in der BLUETTI-Cloud offline ist (Umkehrung von `device.online`, Rolle `indicator.maintenance.unreach`) |
| `device.workMode`    | `string`  | Aktueller Betriebsmodus, wie vom Gerät gemeldet (Roh-Enumeration, z. B. `workmode_3`)                                        |

### `battery`

| Zustand                      | Typ          | Beschreibung                                                       |
| ---------------------------- | ------------ | ------------------------------------------------------------------ |
| `battery.soc`                | `number %`   | Batterieladezustand                                                |
| `battery.dischargeRemaining` | `number min` | Geschätzte Restlaufzeit bei aktueller Beladung                     |
| `battery.chargeRemaining`    | `number min` | Geschätzte Ladezeit in Minuten; 0 Minuten, wenn nicht geladen wird |

### `power`

| Zustand                | Typ        | Beschreibung                                         |
| ---------------------- | ---------- | ---------------------------------------------------- |
| `power.pvInput`        | `number W` | Photovoltaische (solare) Eingangsleistung            |
| `power.gridInput`      | `number W` | Netzeingangsleistung                                 |
| `power.acOutput`       | `number W` | Wechselstromausgangsleistung (Last)                  |
| `power.dcOutput`       | `number W` | Gleichstromausgangsleistung (Last)                   |
| `power.acOutputActive` | `boolean`  | Ob der Wechselstromausgang aktuell eingeschaltet ist |
| `power.dcOutputActive` | `boolean`  | Ob der Gleichstromausgang aktuell eingeschaltet ist  |
| `power.acEco`          | `boolean`  | Ob der AC ECO-Energiesparmodus aktiviert ist         |
| `power.dcEco`          | `boolean`  | Ob der DC ECO-Energiesparmodus aktiviert ist         |

### `health`

| Zustand                      | Typ       | Beschreibung                                                                                                                  |
| ---------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `health.outageSuspected`     | `boolean` | Auslöser für konservativen Stromausfallverdacht                                                                               |
| `health.consecutiveFailures` | `number`  | Aufeinanderfolgende Fehlschläge bei Umfragen                                                                                  |
| `health.authFailed`          | `boolean` | BLUETTI lehnt die Anmeldung dauerhaft ab, und Sie müssen sich erneut anmelden; nicht gesetzt bei einer kurzzeitigen Ablehnung |

### `status`

| Zustand             | Typ      | Beschreibung                                                                                                                                          |
| ------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `status.lastUpdate` | `string` | Zeitstempel der letzten erfolgreichen Umfrage                                                                                                         |
| `status.lastError`  | `string` | Letzte bereinigte Fehlermeldung; solange `health.authFailed` gesetzt ist, werden Sie in den Adaptereinstellungen aufgefordert, sich erneut anzumelden |

## ⚙️ Konfiguration

| Option                       | Standard  | Beschreibung                                                                                                             |
| ---------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------ |
| Umfrageintervall             | `300 s`   | Wie oft die BLUETTI-Cloud nach aktuellen Telemetriedaten abgefragt wird                                                  |
| OAuth-Client-ID / -Geheimnis | eingebaut | Im Adminbereich nicht sichtbar; Expertenüberschreibungen bleiben über die direkte Bearbeitung nativer Objekte verfügbar. |

## ⚠️ Cloud-Abhängigkeit & USV-Hinweis

Dieser Adapter liest Daten aus der **BLUETTI-Cloud** , daher ist er davon abhängig, dass Ihre Internetverbindung besteht und die Server von BLUETTI erreichbar sind.

Ein reiner Cloud-Adapter **kann einen Stromausfall nicht allein nachweisen** . Er kann lediglich Indizien liefern – veraltete Telemetriedaten, Erreichbarkeit von Cloud und Gerät sowie wiederholte Abfragefehler. Für zuverlässige Automatisierungen bei Stromausfällen sollten diese Zustände mit mindestens einem **lokalen** Signal kombiniert werden, beispielsweise einem Router-/Ping-Test, einem Smart Meter, einem Shelly-/Energiezähler oder einem dedizierten USV-Signal.

## 🛠️ Entwicklung

Der Adapter ist ein TypeScript-basierter, klassenbasierter ioBroker-Adapter mit einer JSON-Admin-Konfiguration, der mit folgendem Code erstellt wurde: `@iobroker/create-adapter` Die

| Skript                     | Zweck                                                 |
| -------------------------- | ----------------------------------------------------- |
| `npm run build`            | TypeScript-Quellen kompilieren                        |
| `npm run check`            | Typüberprüfung ohne Ausgabe                           |
| `npm run lint`             | ESLint ausführen                                      |
| `npm test`                 | Führen Sie Unit- und Pakettests durch                 |
| `npm run test:integration` | Führen Sie den ioBroker-Startintegrationstest aus     |
| `npm run test:repo`        | Führen Sie den ioBroker-Repository-Checker lokal aus. |

Architektur- und Forschungsnotizen:

- [BLUETTI Home Assistant API-Notizen](/#/docs/adapterref/iobroker.bluetti/docs/research/bluetti-ha-api-notes.md) – Quellcodebasierte Upstream-OAuth-, Token-, Geräte- und Telemetrie-Ergebnisse.
- [Ablauf von Authentifizierung, Token und Geräteauswahl](/#/docs/adapterref/iobroker.bluetti/docs/auth-flow.md) – die OAuth/Token/Gerätearchitektur, wobei der aktuelle Implementierungsstatus oben angegeben ist.

Wenn Sie diesen Adapter nützlich finden, können Sie seine Entwicklung über [GitHub Sponsors](https://github.com/sponsors/Percy2Live) unterstützen.

## Changelog

<!-- markdownlint-disable-next-line MD024 -->
### 1.1.2 (2026-12-24)
- Fixed false authentication failures: BLUETTI sometimes rejects a valid login for a short time. After refreshing the token, the adapter now waits 5 and then 15 seconds and asks again with the same token.
- `health.authFailed` is now only set when the login is really invalid: BLUETTI rejects the token refresh, or at least three polls in a row are rejected over 30 minutes or more. `status.lastError` then asks you to log in again in the adapter settings. An unreachable cloud is still reported as an outage.
- Rejected requests are now logged at info level, without any login data.

<!-- markdownlint-disable-next-line MD024 -->
### 1.1.1 (2026-12-23)
- Added `device.unreachable` (role `indicator.maintenance.unreach`), always the inverse of `device.online`, so typedetector-based visualisations and iot detect an unreachable station. `device.online` is unchanged (#202).
- Fixed a single glitched poll writing 0 across all telemetry (soc, gridInput, acOutput, dischargeRemaining): BLUETTI occasionally answers an otherwise successful poll with the device marked offline and/or an empty stateList, which the adapter wrote through as zeros, so the history showed a phantom empty battery and any soc/gridInput alarm would fire. Such a non-authoritative snapshot now holds the last-known values and flags `health.socStale`/`health.telemetryFresh` instead of overwriting them, and the held poll is logged as a warning (#185).
- Version 1.1.0 was tagged but never published to npm; its changes are part of 1.1.1.

<!-- markdownlint-disable-next-line MD024 -->
### 1.0.2 (2026-09-29)
- Fixed re-authentication having no effect until a manual instance restart: after completing the admin OAuth login the running poll loop kept using the previous (often expired) token, leaving `info.connection` false with no telemetry. The poll loop is now rebuilt with the new token immediately after re-auth (#175).
- Fixed a single transient token refresh failure (network error, timeout, 5xx) blocking telemetry for up to 75 minutes: the refresh retry backoff is now classified per error. Rejected credentials (invalid_grant / other 4xx) still back off for an hour, but a transient failure only skips roughly the next poll (#178).
- The underlying reason of a failed token refresh is now logged once as a warning, so it is visible even though `status.lastError` is later overwritten by the throttle message (#178).
- Fixed the token being refreshed on every poll: BLUETTI delivers the numeric OAuth fields (notably `expires_in`) as strings, which the token normalizer dropped, so no expiry could be derived and `isNearExpiry()` stayed true. Numeric strings are now coerced, restoring the #46 behaviour of refreshing only near real expiry (#178).

<!-- markdownlint-disable-next-line MD024 -->
### 1.0.1 (2026-09-25)
- Fixed polling stopping permanently after a single stuck poll: a hung request or state write could block the poll loop before it rescheduled, leaving the instance alive but silently not fetching. A per-cycle watchdog now abandons a stuck poll and reschedules with backoff (#171).
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.

### 1.0.0

- First stable release: full repochecker compliance, OIDC trusted publishing with provenance signing.
- All pre-release repochecker findings resolved (#103–#107, #123, #124).
- Object structure dump validated and attached to ioBroker repository submission (#108).
- Adapter submitted to ioBroker latest repository (#81).

### 0.0.2

- Trusted publishing setup: OIDC-based npm publish with provenance signing, registry-url and npm 11 in CI.
- Populate `device.model` and `device.name` from `getUserProducts` cache; resolve `workMode` labels via `supportModeValues`.
- Device selector always visible; empty list signals unauthenticated state.
- Degrade gracefully when persisted OAuth token is corrupt instead of crashing the adapter.
- Refresh device list after OAuth completes without reopening the config dialog.
- Redact device serial in info-level polling log line.
- Repo cleanup: remove non-adapter files, redundant `publishConfig`, and GitHub/npm install instructions from README.
- Remove `prepare` lifecycle script and set `common.nogit` to suppress repochecker warnings.
- Add local repochecker audit results and prepare `ioBroker.repositories` submission entry.

### 0.0.1

- Initial release: BLUETTI cloud OAuth login, device discovery/selection, and read-only telemetry polling for the Elite 30 V2.
- Added verified Elite 30 V2 telemetry from a real `deviceStates` payload: battery discharge/charge time remaining, AC/DC output and ECO status, and working mode.

Older entries are kept in CHANGELOG_OLD.md.

## License

MIT License — see the [LICENSE](https://github.com/Percy2Live/ioBroker.bluetti/blob/main/LICENSE) file for the full license text.

Copyright (c) 2026 Percy2Live <iobroker@own-automation.com>
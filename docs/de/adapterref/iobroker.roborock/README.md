---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.roborock/README.md
title: ioBroker.roborock
hash: 3JSABCc4t6u2V4QmLfg12+HZcGUqBtVrdcl6YtBcpMg=
---
![Logo](../../../en/adapterref/iobroker.roborock/admin/roborock.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.roborock.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.roborock.svg)
![Anzahl der Installationen](https://iobroker.live/badges/roborock-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/roborock-stable.svg)
![NPM](https://nodei.co/npm/iobroker.roborock.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/copystring/ioBroker.roborock/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/roborock/svg-badge.svg)

# ioBroker.roborock

## Roborock-Adapter für ioBroker

Mit diesem Adapter können Sie einen in der Roborock-App eingerichteten Roborock-Staubsauger steuern, seinen Status abrufen, die Reinigungshistorie einsehen und seine Karte anzeigen.

- [Anforderungen](#requirements)
- [Unterstützte Roboter](#supported-robots)
- [Zonenreinigung](#zone-cleaning)
- [Skriptverwendung](#script-usage)
- [Änderungsprotokoll](#changelog)
- [Lizenz](#license)

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Anforderungen

- Node.js >= 22.22.2
- ioBroker.admin >= 7.6.17
- ioBroker.js-controller >= 8.0.2

## Unterstützte Roboter

- **S-Serie:** S4, S4 Max, S5 Max, S6, S6 Pure, S6 MaxV, S7, S7 MaxV (Pro/Ultra), S7 Pro Ultra, S7 Max Ultra, S8, S8+, S8 Pro Ultra, S8 MaxV Ultra
- **Q-Serie:** Q5 Pro, Q7, Q7 Pro, Q7 Max, Q7 L5, Q8 Max
- **Q Revo:** Q Revo, Q Revo Pro
- **Qrevo:** Qrevo Slim, Qrevo S, Qrevo Curve, Qrevo Curv Series, Qrevo Edge, Qrevo Edge Series, Qrevo L, Qrevo Master, Qrevo MaxV
- **Saros:** Saros 10, Saros 10R, Saros 20 / Saros 20X, Saros Z70

## Einstellungen der Waschmaschine Zeo One

Für `roborock.wm.a102` sind beschreibbare Einstellungen unter `Devices.<DUID>.commands` verfügbar:

| Zustand                             | Werte                                                                                   |
| ----------------------------------- | --------------------------------------------------------------------------------------- |
| `sound`                             | `0` aus, `1` ein                                                                        |
| `child_lock`                        | `0` aus, `1` ein                                                                        |
| `cache_washing_preference`          | `0` aus, `1` ein                                                                        |
| `detergent_level`, `softener_level` | `0` aus, `1` niedrig, `2` mittel, `3` hoch                                              |
| `save_program`                      | JSON-Konfiguration für die App-Programmverknüpfung des Geräts; startet keinen Waschgang |

Schreiben Sie mit `ack: false`. Die numerischen Einstellungen spiegeln die Gerätemeldungen wider. Änderungen der Dosierung erfordern ein inaktives, ausgeschaltetes oder abgeschlossenes Gerät; das Speichern eines Programms erfordert den Standby-Modus. Gerätemeldungen bestätigen Schreibvorgänge innerhalb einer Frist von 10 Sekunden. Eine Bestätigung durch den Broker allein bestätigt eine Einstellung nicht.

Beispiel für `save_program` (Quick, Waschen und Trocknen, 40 °C, eine Spülung, 1400 U/min, mittlere Trocknung):

```json
{"mode":2,"program":2,"temperatureLevel":3,"rinse":1,"spinLevel":7,"dryingLevel":2}
```

Modi: `1` waschen, `2` waschen und trocknen, `3` trocknen. Temperaturstufen: `1` kalt, `2` 30 °C, `3` 40 °C, `4` 60 °C, `5` 90 °C, `6` 20 °C. Schleuderstufen: `1` aus, `2` 400, `3` 600, `4` 800, `5` 1000, `6` 1200, `7` 1400 U/min. Trocknungsstufen: `1` niedrig, `2` mittel, `3` hoch.

Es werden nur Kombinationen aus den ursprünglichen regionalen AppPlugin-Tabellen akzeptiert. Nicht angegebene Optionen verwenden die Standardwerte der Tabelle. `deviceStatus.program_options` listet die Optionen nach dem GeneralInfo-Bericht des Geräts auf. Bestehende numerische Status-IDs und benannte schreibgeschützte Aliase bleiben erhalten.

Rohe Datenpunkt-Zustände, benannte Aliase und dekodierte App-Programm-Felder enthalten nun die verfügbaren Anzeigenamen und Enum-Bezeichnungen aus dem AppPlugin. Die Namen übernehmen die Übersetzungen des Plugins; Enum-Bezeichnungen folgen der Systemsprache von ioBroker. Fehlende Übersetzungen verwenden dieselbe Englisch/Chinesisch-Ausweichlösung wie die App. Numerische IDs, Rohwerte und vorhandene Alias-Werte bleiben unverändert. Unbekannte Werte und Bitfelder erhalten keine erfundenen Enum-Bezeichnungen.

Diese Steuerelemente wurden aus dem ursprünglichen AppPlugin und der APK rekonstruiert; das Schreibverhalten muss noch an einer echten Zeo One bestätigt werden.

## Kartensicherungen

Unterstützte V1-Saugroboter stellen `manual`, `history` oder `cloud` unter `Devices.<duid>.mapBackups` bereit. Die Auswahl hängt von den Fähigkeiten des Geräts ab, nicht von der Anzahl der gespeicherten Etagen. **Eine Wiederherstellung überschreibt die aktive Karte und kann zugehörige Einstellungen entfernen.** Stellen Sie nur wieder her, wenn der Roboter im Leerlauf ist oder lädt.

### Cloud-Sicherung (nur Eigentümer)

Aktivieren Sie die Cloud-Sicherung und akzeptieren Sie die Datenschutzbestimmungen in der Roborock-App. Der Adapter unterstützt nur Geräte, die über die Firmware eine Einwilligung melden. Er ändert diese Einstellungen niemals. `mapBackups.cloud.maps.<mapId>` zeigt den Namen der letzten Sicherung und `backupTime` (Unix-Millisekunden; 0 bedeutet nicht verfügbar) an. Der Adapter lädt verschlüsselte Kartenmetadaten herunter, keine Kartenbilder.

Prüfen Sie die aktive Etage und drücken Sie dann die Schaltfläche im Objektbaum von ioBroker oder schreiben Sie `true` aus einem Skript. Eine separate Bestätigungsabfrage oder ein VIS-Dialog ist nicht erforderlich:

- `mapBackups.cloud.app_backup_file_to_server` sichert die aktive Karte und kann eine vorherige Sicherung ersetzen.
- `mapBackups.cloud.app_recover_server_backup_file` überschreibt die aktive Karte mit ihrer neuesten Cloud-Sicherung. Der RPC kann keinen Zeitstempel auswählen. Hat sich die Sicherung geändert, aktualisiert der Adapter lediglich die Liste und stellt nichts wieder her. Prüfen Sie den neuen Zeitstempel, bevor Sie dieselbe Schaltfläche erneut drücken.

`back_up_migration` und `recover_migration` unter `mapBackups.cloud` melden 0 für Leerlauf, 1 für in Verarbeitung, 2 für erfolgreich oder 3 für fehlgeschlagen. Ein Zurücksetzen der Schaltfläche bedeutet nicht, dass der Vorgang erfolgreich war. Lässt sich der Abschluss nicht bestätigen, prüfen Sie das Ergebnis in der App, bevor Sie den Adapter neu starten. Eine Wiederherstellung des gesamten Geräts, das Löschen und die Migration werden nicht bereitgestellt.

### Manuelle Sicherung (Geräte mit mehreren Etagen)

Schreiben Sie `true` auf eine Schaltfläche unter `mapBackups.manual`:

- `manual_bak_map` speichert die aktive Karte auf dem Roboter. Dabei kann eine vorherige Sicherung ersetzt werden.
- `recover_multi_map` **überschreibt die aktive Karte** mit ihrer manuellen Sicherung. Hat sich der Zeitstempel geändert, aktualisiert der Adapter nur die Anzeige und stellt nichts wieder her. Prüfen Sie die Etage und den aktualisierten Zeitstempel. Wenn Sie die Karte dann noch wiederherstellen möchten, drücken Sie dieselbe Schaltfläche erneut.

`mapBackups.manual.maps.<mapFlag>.add_time` zeigt den Zeitstempel der ersten Sicherung in Millisekunden seit dem Unix-Epoch an (0, wenn nicht verfügbar). Jeder nummerierte Ordner trägt den Namen der Etage. Zum Wechseln der Etage verwenden Sie das vorhandene `commands.load_multi_map` und warten Sie, bis der Wechsel abgeschlossen ist. Der Roboter akzeptiert eine Karten-ID, keine Sicherungs-ID. Beide Aktionen werden blockiert, wenn die gemeldete Kapazität abweicht oder die aktive Karte mehrere Sicherungseinträge hat.

### Kartenverlauf (Geräte mit einer Etage)

Aktivieren Sie das Speichern von Karten in der Roborock-App. Unter `mapBackups.history`:

1. Die Liste wird automatisch geladen. Drücken Sie `get_recover_maps` nur, um die Liste zu aktualisieren. Der Adapter zeigt bis zu zwei Einträge an und bevorzugt dabei manuelle Änderungen. `maps.<id>.name` und `time` beschreiben jeden Eintrag (Unix-Millisekunden; 0 bedeutet nicht mehr verfügbar).
2. Wählen Sie eine Version aus dem Dropdown-Menü `selectedId`. Skripte sollten auf `ack: true` warten. Diese lokale Auswahl sendet keinen Gerätebefehl. `-1` bedeutet keine Auswahl.
3. Prüfen Sie die Version und drücken Sie `recover_map`. Der Adapter gleicht sowohl ID als auch Zeitstempel mit der aktuellen Liste ab. Eine Aktualisierung, ein Neustart oder ein Wiederherstellungsversuch löscht die Auswahl. Automatisieren Sie die Bestätigung bei einer Änderung von `selectedId` niemals.

Ein Zurücksetzen der Schaltfläche ist kein Beleg für Erfolg. Prüfen Sie nach einem Timeout die Karte in der App, bevor Sie es erneut versuchen.

## Zonenreinigung

Diese Funktion funktioniert nur, wenn die Kartenerstellung in den Adapter-Optionen aktiviert ist. Öffnen Sie die Karte über den Tab „Roborock" in ioBroker Admin; für diesen Tab ist keine Web-Adapter-Instanz erforderlich. Die Karte ist über ioBroker Admin verfügbar.

### Die Kartenerstellung funktioniert nicht auf dem Raspberry Pi.

- Zeichnen Sie das Quadrat, das Sie reinigen möchten. Roborock unterstützt bis zu 4 Reinigungszonen gleichzeitig.

![](https://github.com/copystring/ioBroker.roborock/blob/main/images/Rockrock_zone_cleaning.gif)

## Skriptverwendung

### Gerätestatus aktualisieren

Basierend auf Gaspode69s Beitrag in #1472, `refresh_status` Anfrage zum aktuellen Status eines unterstützten Geräts:

```javascript
sendTo("roborock.0", "refresh_status", { duid: "DEVICE_DUID" }, response => {
    if (response.error) {
        log(response.error, "warn");
        return;
    }
    // Fresh status has been processed into the device's ioBroker states.
    log("Device status refreshed");
});
```

Der Rückruf kehrt zurück `{ result: "ok" }` erst nach der Statusverarbeitung, oder `{ error: "..." }` Im Fehlerfall teilen sich gleichzeitige Anfragen für dasselbe Gerät eine Aktualisierung. V1 und Q7/B01 verwenden ihren normalen Anfrage-/Antwortpfad mit einer Aktualisierungsfrist von 10 Sekunden und ohne automatische Wiederholungsversuche innerhalb dieser Frist. Die Stornierung entfernt Anfragen aus der Warteschlange und bricht ausstehende Veröffentlichungen ab; ein bereits an die Statusdatenbank übergebener ioBroker-Schreibvorgang kann nicht widerrufen werden. Q10 wartet nach der Anforderung von DP 102 bis zu 10 Sekunden auf einen neu verarbeiteten numerischen Status; da dieses Protokoll keine Anfragekorrelations-ID besitzt, kann auch ein neuer, unaufgeforderter Status die Anfrage erfüllen. Eine Broker-Bestätigung allein ist nicht ausreichend. A01 Waschmaschinen (Cloud-Kategorie) `roborock.wm`) Abfrage des Betriebszustands DP 203; A01 Nass-/Trockenreinigungen (`roborock.wetdryvac`) Abfrage DP 201 über ID\_QUERY 10000. A01 wartet außerdem bis zu 10 Sekunden, bis der neu empfangene Betriebszustandswert erfolgreich geschrieben wurde; es wird kein vollständiger Snapshot aller Geräteeigenschaften angefordert oder garantiert. Wie Q10 verfügt A01 über keine Anforderungskorrelations-ID, sodass ein neuer passender Push die Aktualisierung durchführen kann. Andere A01-Kategorien und generische Handler ohne bestätigte Aktualisierungsunterstützung geben einen expliziten Fehler zurück. Das Herunterfahren des Adapters bricht ausstehende Aktualisierungen ab. Das normale Polling bleibt unverändert. A01-Framing und DP-Auswahl folgen [der A01-Implementierung von python-roborock](https://github.com/Python-roborock/python-roborock/blob/109f433556e3c30c08eae34dbb2549f516509967/roborock/devices/rpc/a01_channel.py) ; diese Implementierung verfügt über automatisierte Tests, wurde aber nicht auf physischer A01-Hardware verifiziert.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

* (copystring) BREAKING: Requires js-controller 8.0.2 or newer. Fixed missing dock commands when loading TypeScript with tsx (#1543).
* (copystring) Added manual and cloud map backups and selectable single-floor map history for supported V1 vacuums (#1508).
* (ttoebbe) Added the `resolve_error` button to clear a latched dock error, like "Resolved" in the Roborock app (devices reporting `dock_error_status`).
* (ticaki) Vacuum robots using 1.0 or L01 apply pushed states immediately and reject delayed status updates. Devices advertising IOTBaseMsg can also report status changes between polls.

### 0.8.0 (2026-10-11)

* (copystring) Added Roborock Q7 Pro support for maps, status and consumables.
* (copystring) Improved multi-step scene execution and local connections for B01 devices.
* (copystring) Coordinated UDP discovery when multiple adapter instances run.
* (copystring) Corrected the Qrevo Edge 2 water mode mapping.
* (gemsli) Fixed segment cleaning for rooms with inactive map states.
* (copystring) Fixed cloud reauthentication after HomeData 401 responses and corrected S7 dock error handling.

### 0.7.4 (2026-06-07)

* (copystring) Documented tested Roborock S8+ support.
* (copystring) Fixed consumable percentage values for devices where Roborock reports maintenance data via HomeData.
* (copystring) Re-enabled macOS support and added macOS test coverage.
* (copystring) Improved dependency update automation so updates are checked weekly and merged only after successful checks.
* (copystring) Updated `p-queue` to 9.3.0 and `protobufjs` to 8.5.0.
* (copystring) Improved CI performance for Linux, macOS and Windows adapter tests without reducing test coverage.

### 0.7.3 (2026-05-22)

* (copystring) Fixed V1 auto-empty dust collection to use the AppPlugin-verified `app_start_collect_dust` command.

### 0.7.2 (2026-05-20)

* (copystring) Fixed missing auto-empty command for Roborock Qrevo MaxV (#1272).
* (copystring) Fixed local endpoint refresh after temporary MQTT outages so stale local IP recovery retries immediately again.
* (copystring) Require bug reports to upload a `.txt` debug log file.

### 0.7.1 (2026-05-19)

* (copystring) Fixed local TCP recovery when a Roborock device gets a new LAN IP address.
* (copystring) Updated dependencies: `@napi-rs/canvas` to 1.0.0, `protobufjs` to 8.2.0 and `zod` to 4.4.3.
* (copystring) Resolved npm audit security advisories in transitive dependencies and documented the temporary dependency overrides.

Older changelog entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 copystring <copystring@gmail.com>

See [LICENSE](https://github.com/copystring/ioBroker.roborock/blob/main/LICENSE) for the full license text.
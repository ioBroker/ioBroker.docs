---
chapters: {"pages":{"de/adapterref/iobroker.heiko/README.md":{"title":{"de":"ioBroker.heiko"},"content":"de/adapterref/iobroker.heiko/README.md"},"de/adapterref/iobroker.heiko/guide.md":{"title":{"de":"HEIKO · Einrichtung und Fehlerhilfe"},"content":"de/adapterref/iobroker.heiko/guide.md"},"de/adapterref/iobroker.heiko/controls.md":{"title":{"de":"Steuerungen und State-Semantik"},"content":"de/adapterref/iobroker.heiko/controls.md"},"de/adapterref/iobroker.heiko/operations.md":{"title":{"de":"Installation und Betrieb"},"content":"de/adapterref/iobroker.heiko/operations.md"},"de/adapterref/iobroker.heiko/validation.md":{"title":{"de":"Validierung und Belege"},"content":"de/adapterref/iobroker.heiko/validation.md"}}}
---
# HEIKO · Einrichtung und Fehlerhilfe

**Seit 0.16.0** · Standardmäßig ist eine W600-Verbindung erlaubt. Trage unter `allowedSourceIp` eine einzelne IPv4- oder IPv6-Adresse ein, um den Zugriff zu begrenzen. Ein leeres Feld erlaubt alle Adressen. Bei einer ungültigen Adresse startet der TCP-Server nicht. Aktiviere `allowSecondClient` nur zur Überwachung mit zwei Clients. Zwei aktive Verbindungen sperren lokale Schreibzugriffe. Lass `allowReservedCommands` ausgeschaltet. Die Wirkung von Befehl 08 und 09 ist unbekannt.

[Schnellstart](/#/adapters/heiko) · [English](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/guide.md) · [Deutsch](/#/docs/adapterref/iobroker.heiko/guide.md) · [Polski](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/pl/guide.md)

## Bilder

Die folgenden Bilder zeigen Version `0.13.2` auf Deutsch. Die Admin-Ansichten stammen aus einer Entwicklungsinstanz mit neutralen, simulierten W600-Daten, nicht aus einer privaten Wärmepumpe. Technische Datenpunkt-IDs bleiben in allen Sprachen identisch. `null` bedeutet, dass kein Wert verfügbar ist; die Verdichteranforderung ist ein abgeleiteter Kompatibilitätswert, kein bestätigtes unabhängiges Anforderungsbit.

### VIS-Gestaltungsbeispiel

![Deutsches VIS-Gestaltungsbeispiel mit simulierten Wärmepumpenwerten](../images/vis-example-de.png)

Dies ist eine Gestaltungsidee für eine eigene Visualisierung, **kein mitgeliefertes oder importierbares VIS-Dashboard**. Sie besitzt keine Live-Verbindung und keine Steuerfunktionen. Die [eigenständige HTML-Vorschau](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/examples/vis-preview.html) unterstützt beim lokalen Öffnen `?lang=de`, `?lang=en` und `?lang=pl`.

<details>
<summary>Adapterkonfiguration, Messwerte und Betriebszustände</summary>

**Adapterkonfiguration:** Sichere Offline-Entwicklungseinstellungen, keine empfohlenen Einstellungen für eine echte W600-Verbindung. Konten und Gerätekennungen sind leer; sämtliche Verbindungen und Steuerungen sind deaktiviert. Für deine Installation gelten die Anschlussanweisungen weiter unten.

![Deutsche Adapterkonfiguration](../images/config-de.png)

**Erzeugte Messwert-Datenpunkte:** Namen, Beschreibungen, Einheiten und simulierte Werte in ioBroker Admin.

![Deutsche Messwert-Datenpunkte](../images/data-de.png)

**Betriebszustände:** Abgeleitete und gemessene Anzeigen; fehlende Simulator-Eingaben bleiben `null`.

![Deutsche Betriebszustands-Datenpunkte](../images/status-de.png)

</details>

## Kompatibilität

Validiert wurde die gemeldete HEIKO-THERMAL-12-Installation mit W600. Die genaue Regler-/W600-Firmware ist unbekannt; Kompatibilität mit anderen Modellen, Firmwareständen oder optionalen Sensoren wird nicht behauptet.

Der Adapter wird an einer HEIKO THERMAL 12 dauerhaft produktiv eingesetzt, einschließlich Kommunikation und Wärmepumpensteuerung. Softwareprüfungen und Live-Update-Abnahme sind unter [Validierung](/#/docs/adapterref/iobroker.heiko/validation.md) dokumentiert.

## Schnellstart

### Voraussetzungen

- Deklarierte Paketuntergrenze: Node.js `>=22.22.2`; die ioBroker-Metadaten verlangen js-controller `>=6.0.11` und Admin `>=7.6.20`.
- ioBroker empfiehlt derzeit Node.js 24 und npm 11; der [Validierungsbericht](/#/docs/adapterref/iobroker.heiko/validation.md) beschreibt Prüfumfang und Grenzen dieses Releases.
- Ein Regler/W600 mit dem dokumentierten Frame-Format und ein Netzwerkpfad vom W600 zum ioBroker-Host. Sensornamen bezeichnen Protokollfelder und garantieren nicht, dass jeder Sensor eingebaut ist oder Werte liefert.
- Bei aktivierter transparenter Weiterleitung benötigt der ioBroker-Host ausgehenden TCP-Zugriff auf `www.myheatpump.com:18899`.

### Installation und Migration

- **Admin** – Sobald der Adapter im gewählten Repository gelistet ist, unter Adapter nach **heiko** suchen und installieren. Die Instanz prüfen, bevor das W600 umgestellt wird. Latest und Stable sind getrennte Kanäle.
- **Update** – Vor 0.15.0 mindestens Node.js 22.22.2 installieren. Der Adapter übernimmt die Listener-Einstellungen in `bind` und `port`. Nach dem Update Adresse, Port, Weiterleitung und Rohdatenspeicherung prüfen. Bei neuen Instanzen sind beide Optionen aus. Alte Konfiguration für eine Rückkehr sichern.
- **Entfernen** – Zuerst den ursprünglichen W600-Zielserver wiederherstellen. In Admin die gewünschte Instanz stoppen und löschen. Wenn keine Instanzen mehr benötigt werden, unter Adapter deinstallieren.

## Wärmepumpe verbinden

1. Öffne die HEIKO-Instanzkonfiguration in ioBroker Admin. Wähle einen freien TCP-Listen-Port (Vorgabe `8899`) und entscheide, ob an MyHeatPump weitergeleitet werden soll.
2. Sichere das bisherige Ziel des W600. Stelle dessen vorhandene TCP-Clientverbindung auf die erreichbare LAN-/VPN-Adresse deines ioBroker-Hosts und den eingestellten Listen-Port um.
3. Starte die Instanz und warte auf frische Messwerte und Einstellungen. Prüfe Verbindung und Datenzeitstempel, bevor du direkte Schreibzugriffe aktivierst.

Das W600 baut die Verbindung auf. `0.0.0.0` ist eine Listen-Bind-Adresse, niemals das Verbindungsziel des W600. Der Webport von ioBroker Admin ist ein anderer Dienst. Den W600-Listener nicht im Internet freigeben.

Paketvorgaben:

| Einstellung | Vorgabe | Bedeutung |
| --- | --- | --- |
| W600-Bridge | Aktiviert | Nimmt die eingehende TCP-Clientverbindung des W600 an |
| Listen-Adresse / Port | `0.0.0.0:8899` | Adapter-Listener auf dem ioBroker-Host |
| Upstream-Weiterleitung | Deaktiviert | Leitet an `www.myheatpump.com:18899` weiter |
| `autoAckWithoutUpstream` | `false` | Ohne ausdrückliche Freigabe keine lokalen ACKs |
| `retainRawFrames` | `false` | Bewahrt Frame-Payloads in States und Diagnosen auf |
| Direkte W600-Schreibzugriffe | Deaktiviert | Standardmäßig keine adapterseitigen W600-Steuerungen |
| MyHeatPump-Cloud-API / Cloud-Schreibzugriffe | Deaktiviert / deaktiviert | Separater API-Client und Schreibfreigabe sind optional |

Prüfe Bind-Adresse und Firewall vor dem ersten Start. Für einen lokalen Test verwende einen Loopback-Listener; bei einem echten W600 erlaube nur den benötigten lokalen Netzwerkpfad und veröffentliche den Listener nicht im Internet. Das W600 ist TCP-Client und initiiert die Verbindung zum Adapter. `192.0.2.20` als W600 und `192.0.2.10:8899` als Adapter sind nur Dokumentationsbeispiele; `192.0.2.0/24` ist für Beispiele reserviert.

Prüfe nach dem Start `info.bridgeListening`. Nach Verbindung des W600 prüfe `info.connection`, `bridge.activeClients`, `meta.last_seen` und bei aktivierter Weiterleitung `bridge.upstreamConnected`. Eine Socket-Verbindung allein beweist keine aktuelle Telemetrie. Siehe [Betrieb und Fehlersuche](/#/docs/adapterref/iobroker.heiko/operations.md).

## Herstellerweiterleitung

```text
W600-TCP-Client -> ioBroker.heiko-Listener -> MyHeatPump-Geräteserver
                         |                    www.myheatpump.com:18899
                         +-> passive Frame-Dekodierung in ioBroker-States
```

Die Weiterleitung wird in den Instanzeinstellungen konfiguriert:

- **Ein (`upstreamEnabled=true`):** Den vollständigen W600-TCP-Datenstrom an MyHeatPump und Antworten zurück weiterleiten. Dazu gehören Gerätekennungen, Messwerte, Betriebszustände und Einstellungen. Herstellerseitige Befehle können die Wärmepumpe verändern. Die TCP-Weiterleitung wird vom Adapter nicht verschlüsselt.
- **Aus (`upstreamEnabled=false`):** Keine Herstellerverbindung aufbauen. Lokale Dekodierung und freigegebene Direktsteuerungen bleiben verfügbar. Für lokale Bestätigungen gültiger CMD01-/CMD02-Frames `autoAckWithoutUpstream` ausdrücklich aktivieren. Lokale ACKs ersetzen keinen Cloud-/App-Zugriff und löschen keine bereits beim Hersteller gespeicherten Daten.

Der Adapter leitet Bytes unverändert weiter und dekodiert eine passive Kopie. `directWritesEnabled` und `cloudWritesEnabled` betreffen nur adapterseitige Schreibzugriffe; sie filtern keine weitergeleiteten Herstellerbefehle und sind keine Firewall-Regeln. Der separate Cloud-API-Client ist optional und wird weder für die TCP-Weiterleitung noch für lokale W600-Steuerungen benötigt.

Verwende eine Bridge-Instanz pro Wärmepumpe. Jede Bridge-Instanz benötigt einen eindeutigen Listen-Port. Telemetrie mehrerer W600-Clients teilt sich den ioBroker-Objektnamensraum der Instanz; direkte Schreibzugriffe benötigen genau eine aktive W600-Sitzung und werden bei Mehrdeutigkeit abgewiesen. Nach einer Wiederverbindung aktualisiert der erste erkannte CMD01- oder CMD02-Frame die Direkt-Schreibbereitschaft für die neue Sitzung.

## Alltagsbedienung und Datenpunkte

Bei Verbindungsabbruch gelten Messwerte als nicht verfügbar. CMD01-Messwerte verfallen nach fünf Minuten, CMD02-Einstellungen nach einer Stunde. In Automationen Qualität und Zeitstempel prüfen. Direkte Steuerung erfordert in der aktuellen Sitzung einen bekannten CMD01- oder CMD02-Datensatz mit 182 bzw. 554 Byte Nutzdaten. Selbst bei Freigabe akzeptiert `command.rawHex` nur eine einzelne CRC-gültige CMD06- oder CMD07-Leseanfrage.

Die Alltagssteuerungen sind `control.power`, `control.mode`, `control.heatingSetpoint`, `control.coolingSetpoint` und `control.hotWaterSetpoint`. Aktiviere direkte W600-Schreibzugriffe bewusst in den Instanzeinstellungen und prüfe vor der Bedienung `control.directWriteReady`. Schreibzugriffe werden nacheinander abgearbeitet und erst nach frischer, passender Einstellungs-Rückmeldung als erfolgreich gemeldet. Nach einem Timeout vor einem erneuten Versuch den aktuellen Wert prüfen.

Bei aktiver Heizkurve zeigt `status.effectiveFlowSetpoint` den wirksamen Vorlauf-Sollwert. `control.heatingSetpoint` ist der feste Heiz-Sollwert ohne Heizkurve.

- `status.*`: Betriebsart/Aktivität, gemeldete Verdichter-/Lüfter-/Pumpenstates, Durchflusswächter, Abtauung und effektiver Vorlauf-Sollwert.
- `realtime.*`: zugeordnete Messwerte und `realtime.rawJson` für CMD01-Werte.
- `settings.*`: kompakte bestätigte CMD02-Werte; `settings.rawJson` enthält Wire-Werte.
- `confirmedSettings.*`: 128 benannte Formularfelder des Einstellungsbereichs, die CMD02 zugeordnet sind; 125 sind gemäß Kataloggrenzen schreibbar, wenn Schreibzugriffe ausdrücklich aktiviert wurden.
- `bridge.*`, `meta.*`, `frames.*`, `diagnostics.*`: Verbindung, Aktualität, Frames und Protokolldiagnose.
- `control.*`, `writes.*`, `command.*`: Steuerbereitschaft/-ergebnisse, Schreibprotokolle und Protokollbefehle.

`status.compressorDemand` wird aus einem von null verschiedenen Regler-Funktionscode abgeleitet. Es ist eine Aktivitätsanzeige, keine Inverter-Startfreigabe oder Relaisrückmeldung. `status.compressorRunning` bildet separat `realtime.Frequency > 0` gemäß gemeldetem Wert ab; keiner der States beweist einen elektrischen Ausgang oder physische Motordrehung. Nicht verfügbare Werte wie `-99`, NaN oder nicht endliche Zahlen sind keine Nullmessungen.

Direkte Schreibzugriffe sind standardmäßig deaktiviert. Der vollständige Einstellungskatalog enthält auch Service- und Schutzparameter für Pumpen, Ventile, Frostschutz, Zusatzheizungen und Anti-Legionellen-Funktionen. Diese nur mit gerätespezifischer Kenntnis oder fachlicher Unterstützung verändern. Betriebsartenwerte, Bereiche und Bestätigungsregeln stehen unter [Steuerungen](/#/docs/adapterref/iobroker.heiko/controls.md).

## Updates, Sicherung und Entfernung

Nutze in Skripten und Visualisierungen State-IDs statt Anzeigebezeichnungen. Die IDs sind im dokumentierten Katalogvergleich stabil; seit `0.12.0` ersetzen beschreibende deutsche Parameter-IDs die älteren `parNN`-Objekt-IDs. Prüfe bei einem Upgrade älterer Versionen Skripte, Aliase, Historien und Dashboards. Siehe [MAPPING.md](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/MAPPING.md).

### Anzeigesprache

Namen, Beschreibungen und Parametergruppen sind auf Deutsch, Englisch und Polnisch hinterlegt. Die ioBroker-Admin-Sprache bestimmt die Anzeigenamen. Auf Polnisch erscheinen beispielsweise **Zadana temperatura chłodzenia**, **Częstotliwość sprężarki** und **Zadana temperatura zasilania bez krzywej grzewczej**. Auswahltexte und Adaptermeldungen sind auf Englisch. Externe Fehlertexte bleiben in ihrer Originalsprache.

Beim ersten Start verschiebt HEIKO bekannte `Einstellungen.*`-Objekte nach `confirmedSettings.*` und übernimmt ihre benutzerdefinierten Einstellungen. Bestätigte Parameterwerte gelten bis zur nächsten Rückmeldung als veraltet (Qualität `0x40`). Offene Schreibbefehle werden verworfen. Alte Messreihen bleiben unter der bisherigen ID. Sichere vor dem Update Objekte, Zustände und Konfiguration. Pausiere Automationen und passe Skripte, Aliase und Visualisierungen anhand der [ID-Tabelle](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/migration.md) an. Prüfe vor dem Wiedereinschalten die Protokolle auf Konflikte. Stelle bei einer Rückkehr zur alten Version die zugehörige Sicherung wieder her. Beide lokalen Schreibwege für die Kühltemperatur erlauben 16–24 °C in ganzen Grad.

Vor Update oder Entfernung ioBroker sichern und die Instanzkonfiguration dokumentieren. Für einen Rollback das vorherige Adapterpaket aufbewahren und nach der Wiederherstellung Verbindung und Telemetrieaktualität prüfen. Das Update von `0.12.3` auf `0.13.1` und die passive Abnahme stehen unter [Validierung](/#/docs/adapterref/iobroker.heiko/validation.md); Steuerungen wurden nicht ausgelöst und ein Rollback wurde nicht getestet. Vor Entfernung einer aktiven Bridge den früheren W600-Netzwerkpfad wiederherstellen, falls das Gerät von diesem Adapter abhing.

## Fehlerhilfe und Support

| Symptom | Prüfen |
| --- | --- |
| Keine W600-Verbindung | TCP-Clientziel, erreichbarer LAN-/VPN-Pfad, Listen-Port und Firewall. |
| Listener startet nicht | Port bereits belegt oder Bind-Adresse am ioBroker-Host nicht vorhanden. |
| Verbindung, aber keine aktuellen Daten | `meta.last_seen`, `meta.last_setparams` und Empfangs-/Update-Zähler; eine TCP-Verbindung allein belegt keine frische Telemetrie. |
| Cloud-Weiterleitung nicht verfügbar | Weiterleitungseinstellung, DNS und ausgehender Zugriff auf `www.myheatpump.com:18899`. |
| Schreibzugriff abgewiesen oder unbestätigt | Schreibfreigabe, `control.directWriteReady`, zulässiger Bereich und frische Rückmeldung; nicht blind wiederholen. |

Weitere Prüf- und Wiederherstellungsschritte: [Betrieb](/#/docs/adapterref/iobroker.heiko/operations.md). Reproduzierbare Fehler mit anonymisierten Diagnosen über [GitHub Issues](https://github.com/Zorax24/ioBroker.heiko/issues) melden.

## Datenschutz und Diagnosen

Neue Instanzen speichern standardmäßig keine Rohframes. `retainRawFrames=false` unterdrückt rohe Frame-/Diagnose-Payloads und Rohfelder in Schreibprotokollen und leert gespeicherte Frame-/CMD05-Historie. Strukturierte Telemetrie sowie vom Bediener eingegebenes `command.rawHex` und dessen Ergebnis werden dadurch nicht gelöscht. States und Logs vertraulich behandeln; Gerätekennungen, Hostdetails, Rohdaten und haushaltsbezogene Telemetrie vor dem Teilen anonymisieren.

## Dokumentation

- [Installation, Betrieb, Sicherung und Rollback](/#/docs/adapterref/iobroker.heiko/operations.md)
- [Steuerungen und State-Semantik](/#/docs/adapterref/iobroker.heiko/controls.md)
- [Protokoll- und State-Zuordnung](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/MAPPING.md)
- [Validierungsumfang und Belege](/#/docs/adapterref/iobroker.heiko/validation.md)
- [Drittanbieterhinweise](https://github.com/Zorax24/ioBroker.heiko/blob/main/THIRD_PARTY_NOTICES.md)
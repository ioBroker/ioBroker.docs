---
chapters: {"pages":{"en/adapterref/iobroker.mihome-vacuum/README.md":{"title":{"en":"ioBroker mihome-vacuum adapter"},"content":"en/adapterref/iobroker.mihome-vacuum/README.md"},"en/adapterref/iobroker.mihome-vacuum/README_de.md":{"title":{"en":"ioBroker mihome-vacuum Adapter"},"content":"en/adapterref/iobroker.mihome-vacuum/README_de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mihome-vacuum/README.md
title: ioBroker miHome-Staubsauger-Adapter
hash: j3hodAn3kx8rf4dWseo8d+3JoHMTNiIG8lW1Yprpsyo=
---
![Logo](../../../en/adapterref/iobroker.mihome-vacuum/admin/mihome-vacuum.png)

![PayPal-Spende](https://img.shields.io/badge/paypal-donate%20%7C%20spenden-blue.svg)
![Anzahl der Installationen](https://iobroker.live/badges/mihome-vacuum-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.mihome-vacuum.svg)
![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/ioBroker.mihome-vacuum/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/mihome-vacuum/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.mihome-vacuum.svg)

# ioBroker miHome-Staubsauger-Adapter

> \[!WICHTIG] Dieser Adapter kann nicht von GitHub installiert werden.

[Deutsche Dokumentation](/#/docs/adapterref/iobroker.mihome-vacuum/README_de.md)

Der mihome-vacuum-Adapter verbindet ioBroker mit kompatiblen Saugrobotern des Xiaomi-Ökosystems. Er unterstützt die lokale Steuerung über die IP-Adresse und das Token des Roboters, optional die Geräteerkennung und Kartendarstellung in der Xiaomi Cloud, die Raumreinigung, Timer, Reinigungsverlauf, Informationen zu Verbrauchsmaterialien sowie die dedizierten Widgets VIS 1 und VIS 2.

Unterstützte Gerätefamilien sind Roborock/rockrobo, Viomi und Dreame. Die genauen Befehle, Kartenfunktionen, Räume, Wischsteuerung, Docksteuerung und Verbrauchsmaterialstatus hängen vom Modell und der Firmware ab.

## Installation

Installieren und aktualisieren Sie den Adapter über ioBroker Admin mithilfe einer veröffentlichten npm-Version. Die direkte Installation von GitHub wird nicht unterstützt und ist in Admin deaktiviert. Das Quellcode-Repository enthält weder die generierte Laufzeitumgebung noch die Admin-Benutzeroberfläche oder die VIS 2-Bundles; diese sind in den veröffentlichten Paketen enthalten.

## Unterstützte Geräte und Funktionen

Die folgenden Modelle sind explizit als unterstützt dokumentiert. Andere Modelle derselben Gerätefamilien funktionieren möglicherweise mit dem entsprechenden Manager, die Kompatibilität kann jedoch erst nach Tests garantiert werden. Der Funktionsumfang kann je nach installierter Firmware variieren.

| Gerät                  | Grundlegende Steuerung | Reinigungshistorie | Zimmerreinigung | Karte |
| :--------------------- | :--------------------: | :----------------: | :-------------: | :---: |
| `viomi.vacuum.v6`      |            ✅           |          —         |        —        |   —   |
| `viomi.vacuum.v7`      |            ✅           |          —         |        —        |   —   |
| `viomi.vacuum.v8`      |            ✅           |          —         |        —        |   —   |
| `viomi.vacuum.v19`     |            ✅           |          —         |        —        |   —   |
| `rockrobo.vacuum.v1`   |            ✅           |          ✅         |        —        |   ✅   |
| `roborock.vacuum.s4`   |            ✅           |          ✅         |        ✅        |   ✅   |
| `roborock.vacuum.s5`   |            ✅           |          ✅         |        ✅        |   ✅   |
| `roborock.vacuum.s5e`  |            ✅           |          ✅         |        ✅        |   ✅   |
| `roborock.vacuum.m1s`  |            ✅           |          ✅         |        ✅        |   ✅   |
| `roborock.vacuum.a10`  |            ✅           |          ✅         |        ✅        |   ✅   |
| `roborock.vacuum.a15`  |            ✅           |          ✅         |        ✅        |   ✅   |
| `dreame.vacuum.r2205`  |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.r2216o` |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.r2228o` |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2008`  |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2009`  |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2027`  |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2028`  |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2029`  |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2036`  |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2041o` |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2114a` |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2148o` |            ✅           |          ✅         |        —        |   —   |
| `dreame.vacuum.p2156o` |            ✅           |          ✅         |        —        |   —   |
| `xiaomi.vacuum.d109gl` |            ✅           |          —         |        —        |   —   |

`✅` bedeutet, dass die Funktion für das dokumentierte Modell unterstützt wird. `—` Das bedeutet, dass der Adapter diese Funktion für das Modell derzeit nicht bereitstellt.

### Unterstützung für ein neues Modell anfordern

Der Adapter wählt seine Gerätebibliothek aus dem ersten Teil der Modell-ID aus, dem Teil vor dem ersten Punkt: `roborock` Und `rockrobo` Verwenden Sie die Roborock-Bibliothek, `viomi` die Viomi-Bibliothek `dreame` Und `xiaomi` Die Dreame/MIOT-Bibliothek. Modelle dieser Familien, die oben nicht aufgeführt sind, funktionieren in der Regel mit derselben Bibliothek: Grundlegende Steuerung, Status, Akku, Verbrauchsmaterialien und Reinigungsverlauf sind verfügbar, wenn der Roboter die Standardeigenschaften verwendet. Eigenschaften, die der Roboter nicht bereitstellt, bleiben leer. Falls ein solches Modell bei Ihnen funktioniert, erstellen Sie bitte ein Ticket mit der Modell-ID und der Firmware-Version, damit es der Tabelle hinzugefügt werden kann.

`xiaomi.vacuum.d109gl` (X20 Max), `xiaomi.vacuum.d102gl` und `xiaomi.vacuum.b106eu` folgen nicht dem Dreame-Layout, sondern der eigenen MIOT-Spezifikation von Xiaomi. Sie verwenden eine eigene Zuordnung von Eigenschaften und Aktionen (Status, Fehler, Reinigungsfläche und -zeit, Batterie, Lautstärke, Nicht-stören-Modus sowie die Verbrauchsteile Wischpad, Hauptbürste, Seitenbürste und Filter; beim b106eu zusätzlich Saugleistung und Wasserstand). Kartenaktionen werden an diese Modelle nicht gesendet. Der b106eu besitzt keine Ortungsaktion und daher auch keinen `control.find`, und `control.pause` beendet die Reinigung. Beim Start löscht der Adapter die Datenpunkte, die ältere Versionen für diese Modelle mit der Dreame-Zuordnung angelegt haben, etwa `info.dock_state` oder `history.*`. Andere `xiaomi.vacuum.*`-Modelle verwenden weiterhin die Dreame-Zuordnung ([#1011](https://github.com/iobroker-community-adapters/ioBroker.mihome-vacuum/issues/1011), [#1281](https://github.com/iobroker-community-adapters/ioBroker.mihome-vacuum/issues/1281)).

Wenn das Protokoll anzeigt `Model <id> not supported! You can try to setup manually a library in settings.` Die Modell-ID beginnt mit einem Präfix, das der Adapter nicht kennt (zum Beispiel `ijai` oder `xtl` Der Adapter erzeugt dann keine Zustände, obwohl die Instanz ausgeführt wird. Sie können eine der Bibliotheken mit der Option **„Manager“** in den Instanzeinstellungen erzwingen; Geräte, die das MIOT-Protokoll verwenden, funktionieren manchmal mit der Dreame-Bibliothek. Eine eigene Bibliothek für einen neuen Hersteller benötigt die MIOT-Spezifikation des Modells (`https://home.miot-spec.com/spec/<model id>`) und jemand, dem das Gerät gehört und der es testen kann.

Jede Anfrage oder jeder Fehlerbericht sollte die Modell-ID und die Firmware enthalten (`deviceInfo.model`, `deviceInfo.fw_ver`), die Versionen des Adapters, des JS-Controllers und von Node.js, welche Zustände funktionieren und welche nicht, sowie das Debug-Protokoll rund um das Problem, insbesondere die Zeilen mit `Device model detected`, `MIIO request` Und `Status update:` Bei Kartenproblemen addieren Sie den Wert von `auth.status` und die Ausgabe von `npm ls canvas` Aus dem ioBroker-Verzeichnis. Tokens, Anmeldelinks, Cloud-Sitzungen und IP-Adressen vor dem Posten entfernen.

## Haftungsausschluss

Alle in diesem Projekt erwähnten Produkt- und Firmennamen, Logos und Marken gehören ihren jeweiligen Eigentümern. Xiaomi, Mi Home, Roborock, Viomi, Dreame und die zugehörigen Namen, Logos und Marken sind Eigentum ihrer jeweiligen Inhaber. Ihre Verwendung dient ausschließlich der Identifizierung und impliziert keinerlei Zugehörigkeit, Sponsoring oder Unterstützung. Dies ist ein privates, nicht-kommerzielles Open-Source-Projekt, das zu Freizeitzwecken entwickelt wurde.

## Sentry

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Informationen und Anweisungen zum Deaktivieren der Fehlerberichterstattung finden Sie in der [Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry) . Die Sentry-Berichterstattung ist ab js-controller Version 3.0 verfügbar.

## Anforderungen

- Node.js 22.13 oder neuer
- js-controller 7.2.2 oder neuer
- Admin 7.8.23 oder neuer
- Der ioBroker-Host und der Roboter sollten über dasselbe lokale Netzwerk erreichbar sein.
- Für die lokale UDP-Steuerung ist ein gültiges lokales Gerätetoken erforderlich.

Xiaomi Cloud ist für die normale lokale Steuerung optional. Es dient der komfortablen Geräteerkennung und der Nutzung von Xiaomi Cloud-Karten.

## Schnellstart

1. Installieren Sie den Adapter und erstellen Sie eine Instanz.
2. Öffnen Sie die Instanzkonfiguration und wählen Sie die Registerkarte **„Verbindung“** .
3. Wählen Sie die Xiaomi-Region aus, in der der Staubsauger registriert ist.
4. Klicken Sie auf **„Xiaomi-Anmeldelink erstellen“** .
5. Öffnen Sie den angezeigten Link und bestätigen Sie die Xiaomi-Anmeldung im Browser.
6. Kehren Sie zu ioBroker zurück, nachdem sich der Cloud-Status auf **„Authentifiziert“** geändert hat.
7. Klicken Sie auf **„Geräte abrufen“** und wählen Sie den Staubsauger aus der Geräteliste aus.
8. Überprüfen Sie das automatisch ausgefüllte Token, die IP-Adresse und das Modell; lassen Sie den Manager auf **Auto** eingestellt.
9. Speichern Sie die Konfiguration und überprüfen Sie, ob `info.connection` wird `true` Die

![Verbindung und Anmeldung bei Xiaomi Cloud](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/Login%20VacuumControl-redacted.png)

Die Anmeldung erfolgt über einen Xiaomi-Anmeldelink. Der Adapter generiert kein QR-Code-Bild. Der Link ist nur kurze Zeit gültig; erstellen Sie einen neuen Link, wenn sich der Status ändert. `expired` oder `error` Die

Das ausgewählte Gerät liefert normalerweise automatisch das lokale Token, die IP-Adresse und das Modell. Das Token ist in der ioBroker-Instanzkonfiguration verschlüsselt und wird in der Benutzeroberfläche ausgeblendet. Verwenden Sie die Augenschaltfläche nur, wenn Sie das Token absichtlich anzeigen oder kopieren müssen.

Veröffentlichen Sie niemals ein Gerätetoken, einen Xiaomi-Anmeldelink, ein Cookie, eine Cloud-Sitzung oder eine ungeschwärzte Debug-Antwort in einem Problem- oder Forenbeitrag.

## Lokale Einrichtung ohne Xiaomi Cloud

Die lokale Steuerung ist nicht von einer aktiven Xiaomi Cloud-Sitzung abhängig. Wenn das lokale Token, die IP-Adresse und das Modell bereits bekannt sind, geben Sie diese in **den manuellen Einstellungen** ein:

- **Token:** Lokales hexadezimales Gerätetoken
- **IP-Adresse:** Aktuelle lokale Adresse des Roboters
- **Modell:** Modellkennung wie z. B. `roborock.vacuum.s5`
- **Manager:** **Automatisch** einstellen; der Manager wird anhand des Modells erkannt. Roborock, Viomi, Dreame oder Xiaomi MIoT nur dann manuell auswählen, wenn das Modell nicht erkannt wird. Roborock-Geräte unterstützen MIoT nicht und können nicht mit dem Dreame- oder Xiaomi MIoT-Manager gesteuert werden; der Adapter verwendet dann den Roborock-Manager und protokolliert eine Warnung.
- **Vakuumanschluss:** normalerweise `54321`
- **Eigener Port:** Lokaler UDP-Port, der von dieser Adapterinstanz verwendet wird, normalerweise `53421`

Weisen Sie dem Roboter eine feste DHCP-Lease zu, damit sich seine IP-Adresse nicht ändert.

### Manuelle Beschaffung des Tokens

Das manuelle Abrufen des lokalen Gerätetokens kann ohne die Erkennung durch die Xiaomi Cloud der schwierigste Teil der Einrichtung sein. Die folgende externe Anleitung beschreibt ein mögliches Vorgehen für verschiedene Xiaomi- und Roborock-Modelle:

[Anleitung zur Token-Extraktion (Deutsch)](https://www.smarthomeassistent.de/token-auslesen-roborock-s6-roborock-s5-xiaomi-mi-robot-xiaowa/)

Diese Anleitung stammt von einem Drittanbieter und funktioniert möglicherweise nicht mit jedem Modell, jeder Firmware oder jeder aktuellen Version der Mi Home App. Behandeln Sie das Token wie ein Passwort: Bewahren Sie es sicher auf und veröffentlichen Sie es niemals in Protokollen, Screenshots, Problembeschreibungen oder Forenbeiträgen.

## Konfiguration

### Verbindung

Der Reiter „Verbindung“ enthält die Xiaomi Cloud-Authentifizierung, die Geräteerkennung und die lokalen Einstellungen, die für die direkte Kommunikation mit dem Staubsauger verwendet werden.

- Eine erfolgreiche Cloud-Anmeldung wird als geschützte, verschlüsselte Sitzung gespeichert.
- **Die Geräteabfrage** ist erst nach der Authentifizierung möglich.
- Durch die Auswahl eines erkannten Staubsaugers werden fehlende lokale Einstellungen ergänzt und gegebenenfalls ein veraltetes Token ersetzt.
- Der Anmeldelink wird nach erfolgreicher Anmeldung oder nach Ablauf der Gültigkeitsdauer gelöscht.
- Das Löschen des gespeicherten Tokens wird beim Speichern der Konfiguration wirksam.

### Allgemeine Einstellungen

![Allgemeine Einstellungen](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/Settings%20VacuumControl.png)

- **Statusabfrageintervall:** Wie oft der aktuelle Roboterstatus abgefragt wird. Sehr kurze Intervalle erhöhen die Netzwerk- und Roboterlast.
- **Abfrageintervall für den WLAN-Status:** Wie oft werden die Signalinformationen aktualisiert?
- **Karten aus der Xiaomi Cloud aktivieren:** Ermöglicht das Herunterladen von Karten aus der Xiaomi Cloud. Erfordert eine authentifizierte Cloud-Sitzung.
- **Valetudo aktivieren:** Verwendet eine kompatible lokale Valetudo-Kartenquelle.
- **Sende eigene Befehle:** Erzeugt die Expertenzustände `control.X_send_command` Und `control.X_get_response` Die
- **Alexa/IoT-Zustände hinzufügen:** erstellt zusätzlich `control.pauseResume` für Sprachassistenten und IoT-Integrationen. `control.clean_home` existiert immer.
- **Send pause before home:** Sendet eine Pause vor dem Befehl "Return-to-Dock" für Modelle, die dies erfordern.
- **Mit der Starttaste eine pausierte Zonenreinigung fortsetzen:** Setzt eine unterbrochene Zonenreinigung fort, anstatt eine vollständige Reinigung zu starten.
- **Erweiterte Diagnoseprotokollierung:** Fügt detaillierte, anonymisierte Debug-Informationen hinzu. Aktivieren Sie diese Funktion nur vorübergehend während der Fehlerbehebung.

### Karteneinstellungen

![Karteneinstellungen](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/Karteeinstellung%20VacuumControl.png)

Die Kartenunterstützung hängt vom Vakuummodell und der gewählten Quelle ab.

- **Anforderungsintervall:** Steuert, wie oft die Kartenquelle angefordert wird.
- **Speicherintervall der Karte:** Steuert, wie oft die generierte PNG-Datei geschrieben wird.
- **Neues Kartenformat mit Raumfarben:** ermöglicht segmentierte Raumdarstellung, sofern unterstützt.
- **Boden-, Wand- und Wegfarben:** Passen Sie die generierte Karte an.
- **Robotersymbol:** Wählt das Symbol aus, das an der Roboterposition angezeigt wird.

| Kartenstatus         | Beschreibung                                          |
| -------------------- | ----------------------------------------------------- |
| `cleanmap.map64`     | Base64/Daten-URL-Zuordnung, empfohlen für VIS-Widgets |
| `cleanmap.mapURL`    | Pfad zur generierten PNG-Datei                        |
| `cleanmap.actualMap` | Aktive Kartenkennung                                  |
| `cleanmap.mapStatus` | Aktueller Status der Kartenverarbeitung               |
| `cleanmap.loadMap`   | Fordert eine Kartenaktualisierung an                  |

Für die Karten von Xiaomi Cloud müssen sowohl **die Kartenaktivierung in der Xiaomi Cloud als auch ein gültiger Cloud-Login aktiviert sein** . Lokale Roboterbefehle funktionieren weiterhin, wenn keine Cloud-Sitzung verfügbar ist.

### Timer

![Timer-Konfiguration](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/Timer%20VacuumControl.png)

Adapter-Timer können ausgewählte Raumkanäle an einem gewählten Wochentag und zu einer gewählten Uhrzeit starten.

1. Laden oder erstellen Sie zuerst die Raumkanäle.
2. Öffne **den Timer** und klicke auf **Hinzufügen** .
3. Wählen Sie Wochentag, Stunde, Minute, Räume und/oder Raumkanäle.
4. Aktivieren Sie den Timer und klicken Sie auf **„Timer speichern“** .

Adaptertimer werden in ioBroker gespeichert und können daher auch über VIS angezeigt oder gesteuert werden. Sie sind unabhängig von den in der Xiaomi-App konfigurierten Timern.

## Funktionen

### Grundlegende Steuerung

| Zustand              | Funktion                                                         |
| -------------------- | ---------------------------------------------------------------- |
| `control.start`      | Beginnen Sie mit einer gründlichen Reinigung.                    |
| `control.pause`      | Den aktuellen Auftrag pausieren                                  |
| `control.home`       | Zur Ladestation zurückkehren                                     |
| `control.find`       | Spiele den Standortton des Roboters ab.                          |
| `control.spotclean`  | Beginnen Sie mit der Fleckenreinigung.                           |
| `control.fan_power`  | Saugkraft ablesen oder einstellen                                |
| `control.zoneClean`  | Bereinigen Sie eine oder mehrere koordinatenbasierte Zonen       |
| `control.goTo`       | Zu den Kartenkoordinaten wechseln                                |
| `control.clearQueue` | Leere die ausstehende Reinigungswarteschlange.                   |
| `control.clean_home` | `true` beginnt mit der Reinigung `false` kehrt nach Hause zurück |

Zusätzliche Bedienelemente für Wischen, Waschen, Trocknen, Staubabsaugung, Teppichmodus und Dockingstationen werden nur dann erstellt, wenn sie vom ausgewählten Modell unterstützt werden.

### Zimmer

Der Adapter erzeugt Kanäle darunter `rooms` wenn der Roboter Raum- oder Segmentinformationen preisgibt.

- Verwenden `rooms.loadRooms` Räume vom Roboter neu laden.
- Ein Raumkanal enthält seinen Kartenindex oder seine Zonenkoordinaten und einen Startbefehl.
- Weisen Sie ioBroker Raumkanäle zu. `enum.rooms` Einträge mit lesbaren Zimmerzuweisungen.
- Stellen Sie vor Beginn der Arbeiten in diesem Raum die gewünschte Saugleistung ein.
- `rooms.multiRoomClean` Sie können mehrere zugewiesene Räume gleichzeitig starten.
- `rooms.addRoom` Ein Raum kann manuell anhand eines Kartenindex oder von Zonenkoordinaten erstellt werden.

Die Raumnamen und -funktionen stammen vom Roboter und können je nach Modell und Firmware-Version variieren.

### Reinigungshistorie

Der `history` Der Kanal enthält die gesamte Reinigungszeit, die Gesamtfläche, die Anzahl der Reinigungsvorgänge und die letzten Reinigungsdatensätze im JSON- und HTML-Format. Der Verlauf wird ebenfalls in beiden bereitgestellten Widgets angezeigt.

### Verbrauchsmaterialien und Wartung

Unterstützte Wartungswerte werden unten erstellt. `consumable` zum Beispiel Filter, Hauptbürste, Seitenbürste, Sensoren, Wasserfilter, Wischmopp-Pad, Sieb, Reinigungsbürste und Staubsammelbehälter.

Die Lebensdauer wird erst zurückgesetzt, nachdem die entsprechende Komponente gereinigt oder ausgetauscht wurde. Nicht unterstützte Verbrauchsmaterialien werden von den Widgets nicht angezeigt.

### Erweiterte benutzerdefinierte Befehle

Wenn **„Eigene Befehle senden“** aktiviert ist, können Befehle geschrieben werden an `control.X_send_command`; Antworten erscheinen in `control.X_get_response` Dies richtet sich an erfahrene Benutzer. Ungültige oder modellinkompatible Befehle können zu unerwartetem Roboterverhalten führen.

### Nachrichten für Skripte und KI-Agenten

`sendTo('mihome-vacuum.0', 'help', {})` beantwortet eine Beschreibung aller Nachrichten des Adapters für KI-Agenten (z. B. pi-agent) und Skriptentwickler: `{ help, commands }`, wobei `commands` jede Nachricht mit `write: true` auflistet, sofern sie etwas ändert.

## Wichtige Staaten

| Kanal               | Zweck                                                                 |
| ------------------- | --------------------------------------------------------------------- |
| `info.connection`   | Lokaler Verbindungsstatus                                             |
| `info.state`        | Numerischer Roboterzustand mit lesbaren Zustandsbezeichnungen         |
| `info.is_cleaning`  | `true` während der Roboter reinigt                                    |
| `info.error`        | Numerischer Fehlercode mit lesbaren Fehlerbezeichnungen               |
| `info.battery`      | Akkustand in Prozent                                                  |
| `info.cleanedarea`  | Im Rahmen des aktuellen/letzten Auftrags wurde der Bereich gereinigt. |
| `info.cleanedtime`  | Reinigungsdauer                                                       |
| `info.wifi_signal`  | WLAN-Signalstärke des Roboters                                        |
| `deviceInfo.model`  | Erkanntes Modell                                                      |
| `deviceInfo.fw_ver` | Firmware-Version                                                      |
| `auth.status`       | Xiaomi Cloud-Authentifizierungsstatus                                 |
| `auth.loginUrl`     | Temporärer Anmeldelink; wird nach Abschluss/Ablauf gelöscht           |
| `auth.lastError`    | Letzte Fehlermeldung zur sicheren Authentifizierung                   |
| `auth.expiresAt`    | Ablaufzeit des Anmeldelinks                                           |

`info.state` Und `info.error` Geben Sie in der ioBroker-Objektdefinition nummerierten Text an. Unbekannte Codes bleiben sichtbar, sodass sie gemeldet werden können, ohne den ursprünglichen Wert zu verlieren.

`info.is_cleaning` wird von `info.state` abgeleitet (von `control.run_state` für Viomi): Reinigen, Spot-, Zonen- und Raumreinigung, Wischen, manueller Modus und Fernsteuerung zählen als Reinigung; Leerlauf, Pausiert, Zurückkehren, Laden, Andocken, Entleeren des Staubbehälters sowie Waschen oder Trocknen des Wischmoduls zählen nicht dazu.

## VIS 1- und VIS 2-Widgets

Beide enthaltenen Widgets bieten ein responsives Dashboard mit Karte, Verbindungs- und Roboterstatus, Akku, Bereich, Dauer, Fehlerinformationen, Saugstufenauswahl, Schnellsteuerung, bis zu sechs Räumen, Wartungsaktionen und einer separaten Verlaufsansicht.

### VIS 1

Wählen Sie das Widget-Set **„mihome-vacuum“** aus und fügen Sie **ein Staubsauger-Dashboard mit Karte, Wartung und Verlauf hinzu** . Wählen Sie den **Status** aus (`info.state` Zuerst füllt das Widget alle anderen leeren Statusattribute Ihrer Instanz aus, einschließlich der Viomi- und Dreame-Varianten der Zustände Wasserstand, Wischmodus und Dock.

Das VIS-1-Widget bietet dieselben Bereiche wie das VIS-2-Widget: Wasserstand, Wischmodus und Teppichmodus, die Ladestation mit ihren Aktionen, eine Kartenauswahl mit Aktualisierungsfunktion für Roboter mit mehreren Karten, den „Bitte nicht stören“-Modus mit dem nächsten Timer und eine konfigurierbare Anzahl von Verlaufseinträgen. Jeder Bereich wird nur angezeigt, wenn sein Status zugewiesen ist. Lassen Sie daher die Statusfelder für Funktionen, die Ihr Roboter nicht unterstützt, leer. Timer können nur in VIS 2 umgeschaltet werden; VIS 1 zeigt den nächsten geplanten Lauf an.

![VIS 1 Vakuum-Widget](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/Vis%201%20VacuumControlWidget.png)

### VIS 2

Wählen Sie das Widget-Set **„Mi Home Vacuum“** aus und fügen Sie **die Staubsaugersteuerung mit Karte** hinzu. Die Einstellungen sind in allgemeine Optionen, Status und Steuerung, Wartung, Räume und Verlauf unterteilt.

- **Instanzauswahl:** Wählen Sie den **Statuszustand** (`info.state`) der Adapterinstanz, die Sie anzeigen möchten. Alle leeren Statusattribute werden automatisch von dieser Instanz befüllt, sodass der Wechsel von `mihome-vacuum.0` Für den Wechsel zu einer anderen Instanz ist ein Klick erforderlich.
- **Design:** Das Widget passt sich dem hellen oder dunklen Design und der Primärfarbe Ihres VIS 2-Projekts an. Eine optionale **Akzentfarbe** überschreibt die Primärfarbe.
- **Saugstufen:** Die wählbaren Stufen stammen aus der `control.fan_power` Der Zustand Ihres Roboters wird angezeigt, sodass jedes Modell seine eigenen Stufen hat. Die drei numerischen Ausweichwerte werden nur verwendet, wenn für den Zustand kein Stufenkatalog existiert.
- **Status- und Fehlertexte:** aus den Zustandsdefinitionen des Adapters übernommen und, sofern eine Übersetzung vorhanden ist, übersetzt.
- **Verlauf:** Die Anzahl der angezeigten Reinigungsläufe ist konfigurierbar.
- **Reinigungseinstellungen:** Wasserstand, Wischmodus und Teppichmodus werden als Bedienelemente angezeigt, sobald Ihr Roboter die entsprechenden Zustände unterstützt. Die Instanzauswahl findet auch die Viomi- und Dreame-Varianten dieser Zustände.
- **Dockingstation:** Zeigt den Dockingstatus an und bietet die Möglichkeit, den Staubbehälter zu leeren sowie den Wischmopp für Roboter mit einer solchen Station zu waschen und zu trocknen.
- **Karten:** Roboter mit mehreren Karten erhalten eine Kartenauswahl auf dem Kartenbild, und **die Option „Karte neu laden“** ruft die aktuelle Karte vom Roboter ab.
- **Zeitplan:** Zeigt den „Nicht stören“-Status, den nächsten Timer und alle in der Adapterkonfiguration erstellten Timer an. Ein Timer kann über das Widget ein- oder ausgeschaltet, einmal übersprungen oder sofort gestartet werden. Der Abschnitt kann mit **„Zeitplan anzeigen“** ausgeblendet werden.

Jedes Steuerelement wird nur dann angezeigt, wenn der Adapter den entsprechenden Zustand für Ihren Roboter erstellt hat. Das Widget passt sich also den Funktionen des Modells an. Widgets, die mit einer älteren Adapterversion erstellt wurden, übernehmen die neuen Zustände ihrer Instanz automatisch. Die Attribute in den Widget-Einstellungen müssen nur dann geändert werden, wenn ein Zustand auf einen anderen Wert verweisen soll.

![VIS 2 Vakuum-Widget](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/Vis%202%20VacuumControlWidget.png)

Das gleiche Widget in dunkler Vis-2-Ansicht, Übersicht mit Karte, Akkuanzeige, gereinigter Fläche und Zeit, Saugkraft und Schnellsteuerung:

![Vis-2 Staubsauger-Widget, dunkles Design](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/vis2-vacuum-control-dark.png)

### Räume, Saugstärken und Layout

Bei **der automatischen Raumerkennung** (Standardeinstellung) zeigt das VIS 2-Widget alle vom Adapter erstellten Räume an (siehe unten). `rooms.*` einschließlich der eigenen Saugkraft, sofern der Roboter dies unterstützt. Deaktivieren Sie die Option, bis zu sechs Räume manuell mit angezeigtem Namen, Startstatus und Lüfterleistungsstatus zu konfigurieren. Das VIS 1-Widget verwendet immer die manuelle Raumkonfiguration.

Die Widgets behalten das vollständige Seitenverhältnis der Karte bei und passen ihr Layout an ihre eigene Breite an, nicht an die des Browserfensters. Ist ein Widget zu klein, scrollt sein Inhalt, anstatt dass die Karte Steuerelemente oder Wartungskarten überlappt. Das Zurücksetzen eines Verbrauchszählers erfordert eine vorherige Bestätigung.

### Widget-Verlauf

Auf der Registerkarte „Verlauf“ werden die Gesamtzahl der Reinigungen, die Gesamtfläche, die Gesamtzeit und die letzten Reinigungsergebnisse angezeigt.

![Reinigungshistorie von VIS 1 und VIS 2](../../../en/adapterref/iobroker.mihome-vacuum/admin/media/History%20vis%201%20und%202%20VacuumControlWidget.png)

## Fehlerbehebung

### Der Roboter verbindet sich nicht.

- Verifizieren `info.connection`, die Roboter-IP-Adresse, das Token und das ausgewählte Modell.
- Stellen Sie sicher, dass der Roboter und der ioBroker-Host über das lokale Netzwerk kommunizieren können. Einige Modelle benötigen dasselbe Subnetz.
- Reservieren Sie die IP-Adresse des Roboters auf dem DHCP-Server.
- Halten Sie den Vakuumanschluss bei `54321` es sei denn, das Gerät verwendet explizit einen anderen Port.
- Stellen Sie sicher, dass keine andere Adapterinstanz denselben UDP-Port verwendet.

### Cloud-Anmeldung oder Geräteerkennung schlägt fehl

- Wählen Sie dieselbe Xiaomi-Region, die auch der Roboter verwendet.
- Erstellen Sie einen neuen Anmeldelink, falls der vorherige abgelaufen ist.
- Schließen Sie die Browseranmeldung ab, bevor Sie **auf „Geräte abrufen“** klicken.
- Ein Xiaomi `401` oder `403` Die Antwort führt zur Ungültigkeit der gespeicherten Sitzung und erfordert eine erneute, explizite Anmeldung.

### Es wird keine Karte angezeigt

- Prüfen Sie, ob das verbundene Modell den Kartenabruf unterstützt.
- Aktivieren Sie entweder Xiaomi Cloud Maps oder Valetudo.
- Überprüfen Sie bei Xiaomi-Karten Folgendes: `auth.status` Ist `authenticated` Die
- Überprüfen `cleanmap.mapStatus`, `cleanmap.map64` und das Adapter-Debug-Protokoll.

### Die Installation schlägt beim Erstellen der Leinwand fehl.

Der Kartenrenderer verwendet die optionale native `canvas` Paket. Falls unter Linux keine vorkompilierte Binärdatei verfügbar ist, installieren Sie die erforderlichen Systempakete vor der Neuinstallation:

```sh
sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev
```

Installieren Sie keine alte Version manuell. `canvas` Version 2.x in das Adapterverzeichnis.

### Mehrere Roboter

Erstellen Sie für jeden Roboter eine Adapterinstanz. Jede Instanz muss einen anderen **eigenen Port** verwenden, zum Beispiel `53421`, `53422`, und so weiter.

## Support- und Fehlerberichte

Wenn Sie ein Problem melden, geben Sie bitte die Adapterversion, die Node.js-Version, die Version des JS-Controllers, die Modellkennung, relevante Protokollzeilen und die Aktion an, die das Problem ausgelöst hat. Entfernen Sie Tokens, Anmelde-Links, Cookies, Cloud-Sitzungen, IP-Adressen und andere private Daten, bevor Sie Protokolle veröffentlichen.

Nutzen Sie den [GitHub-Issue-Tracker](https://github.com/iobroker-community-adapters/ioBroker.mihome-vacuum/issues) für reproduzierbare Fehler und Funktionsanfragen.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
    * ()
-->
### **WORK IN PROGRESS**

* (GermanBluefox) The status values GoWash, Mopping and Sweeping and Mopping of xiaomi.vacuum.d109gl and xiaomi.vacuum.d102gl are mapped to `info.state` and `info.is_cleaning` (#1011)

### 6.5.0 (2026-12-25)

* (@GermanBluefox) xiaomi.vacuum.d109gl and xiaomi.vacuum.d102gl use their own MIoT mapping instead of the Dreame mapping; the consumable resets no longer send foreign actions such as clear-map (#1011)
* (@GermanBluefox) xiaomi.vacuum.b106eu uses its own MIoT mapping: correct status, charging, volume, cleaning time and area, suction and water level and consumables; status notices such as 2105 are no longer reported as error, and the find button no longer sends reset-consumable (#1281)
* (@GermanBluefox) The cleaning area of d109gl and d102gl is converted to m²; states of the Dreame mapping that these models do not support are deleted on start, and the state, error and volume states no longer warn about values out of range (#1011, #1281)
* (@GermanBluefox) The vis widgets hide the find button when the robot has no find state

### 6.4.0 (2026-12-17)

* (@GermanBluefox) Added the state `info.is_cleaning`: `true` while the robot cleans, `false` while it is idle, paused, returning, charging or busy at the dock (#1347)

### 6.3.0 (2026-12-05)

* (@GermanBluefox) The used UDP port is reported to js-controller 8, which warns when a port is used twice
* (bluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help
* (bluefox) Fixed: the message "cleanRooms" now cleans the room channels of the given ioBroker rooms instead of throwing a TypeError

### 6.2.1 (2026-10-29)

* (bluefox) Fixed the release checks that stopped the publication of 6.2.0; this version contains all changes of 6.2.0

### 6.2.0 (2026-10-29)

* (xXBJXx) Documented how new models are supported and rewrote the GitHub issue templates as English forms
* (bluefox) Roborock devices are no longer controlled by a manually selected Dreame/Xiaomi MIoT manager; the adapter warns and uses the Roborock manager instead (#1250)
* (bluefox) The Dreame/Xiaomi MIoT manager reports devices that answer `unknown_method` instead of logging the command as successful (#1250)
* (bluefox) Clarified the manager selection in the instance settings (#1250)
* (bluefox) Admin and widget dependencies moved into `src-admin` and `src-widgets`; replaced `chai` with `node:assert` and `qs` with `URLSearchParams`
* (bluefox) Node.js 22.19 or newer is required

## License

MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2023 bluefox <dogafox@gmail.com>

See [LICENSE](https://github.com/iobroker-community-adapters/ioBroker.mihome-vacuum/blob/master/LICENSE) for the complete license text.
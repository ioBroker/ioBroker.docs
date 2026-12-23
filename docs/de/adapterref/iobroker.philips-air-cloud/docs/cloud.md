---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air-cloud/docs/cloud.md
title: Philips Cloud-Verbindung
hash: bxOUYiM9ts91/wgoeO9MUBHI2oYLEjamvohEr4fGEsA=
---
# Philips-Cloud-Verbindung

Philips Cloud ist eine zusätzliche Verbindung für Geräte, die bereits mit der Philips Air+ app gekoppelt sind. Sie benötigt eine Internetverbindung und die Dienste des Herstellers. HTTP und CoAP bleiben lokale Verbindungen mit ihren bestehenden Einstellungen. Die Cloud-Unterstützung ist experimentell. Sie richtet sich derzeit an die DA/NCP-Plattform, nicht an alle Philips-Produkte oder alle Konto-Plattformen, die im Protokollinventar beschrieben sind.

## Anmelden und Konto-Geräte verbinden

Melden Sie sich als ioBroker-Benutzer in der `administrator`-Gruppe an (einschließlich des integrierten `admin`-Benutzers). Die Cloud-Anmeldung erfordert **js-controller >= 7.2.5** und **Admin >= 8.1.0**. Die Einstellungen prüfen den Controller auf dem Adapter-Host und die Admin-Instanz, die zum Öffnen der Einstellungen verwendet wurde, und zeigen deren Versionen an, falls ein Update nötig ist. Diese Anforderungen gelten nur für die Cloud-Anmeldung; lokale HTTP/CoAP-Aktualisierungen bleiben verfügbar.

1. Wählen Sie **Philips Cloud** aus, geben Sie den zweistelligen Ländercode des Kontos ein (standardmäßig leer), speichern Sie die Einstellungen und starten Sie die Instanz. Das Land wird für das Cloud-Routing verwendet, zum Beispiel `DE`, `AT`, `CH`, `GB` oder `US`.
2. Öffnen Sie die Einstellungen als Administrator, geben Sie Ihre E-Mail-Adresse für das Cloud-Konto ein und wählen Sie **Bestätigungscode senden**. Dadurch wird eine E-Mail über Philips/Home.ID versendet.
3. Geben Sie den sechsstelligen Code aus dieser E-Mail ein und wählen Sie **Bestätigungscode bestätigen**. Ein Kontopasswort ist nicht erforderlich. Ein abgelehnter Code kann korrigiert werden; nach zehn Minuten oder einem Neustart der Instanz muss ein neuer Code angefordert werden.
4. Nach erfolgreicher Anmeldung startet der Controller die Instanz neu, und die Einstellungen werden automatisch neu geladen. Falls der Neustart die Antwort unterbricht, warten Sie, bis die Instanz läuft, und laden Sie den Browser neu, bevor Sie die Einstellungen erneut speichern.
5. Alle Konto-Geräte werden automatisch erkannt. Es ist keine Geräteauswahl, keine lokale Geräteadresse und keine Geräte-ID erforderlich.

Schließen Sie zuerst in der Philips App eine ausstehende Kontoregistrierung oder Zustimmung ab. Konten, die sich nur über einen Social-Login-Anbieter anmelden können, werden nicht unterstützt. Das Anfordern eines neuen Codes ersetzt den vorherigen Versuch.

Die Einstellungen zeigen den gespeicherten Anmeldestatus und das Ablaufdatum des Zugriffstokens an. Tokens werden automatisch erneuert, ohne dass der Adapter neu gestartet wird. Wird die Erneuerung abgelehnt, melden Sie sich erneut an. Aktualisieren Sie die Einstellungen, um den angezeigten Status zu aktualisieren.

`info.cloudTokenExpiresAt` stellt das Ablaufdatum des Zugriffstokens als Unix-Zeitstempel in Millisekunden für Skripte und Visualisierungen bereit. Null bedeutet, dass beim Start kein gespeichertes Token verfügbar ist. Dies bedeutet nicht das Ende der Konto-Sitzung: Das Zugriffstoken wird bei Bedarf automatisch erneuert.

Bevor das Zugriffstoken der MQTT-Sitzung abläuft, holt sich der Adapter aktuelle Zugangsdaten und stellt die Geräteverbindung neu her. Dies führt zu einer kurzen Unterbrechung der Verbindung, ohne dass der Adapter neu gestartet werden muss. Geplante Erneuerungen werden auf Debug-Ebene protokolliert. Der Verbindungsindikator ändert sich bei einer Trennung weiterhin sofort.

## Mehrere Geräte und lokale Verbindungen

Eine Cloud-Instanz erkennt beim Start alle Geräte im angemeldeten Konto. Jedes Gerät besitzt einen eigenen `devices.<deviceId>`-Objektbaum mit eigenen Kanälen `control`, `status`, `device`, `filter`, `unknownStates` und `info`. Nicht unterstützte Zeichen in Geräte-IDs werden für sichere und stabile Objekt-IDs kodiert. Steuerelemente wirken immer auf das zugehörige Gerät. `devices.<deviceId>.info.connection` zeigt die Verbindung dieses Geräts an. Sein Gegenstück `info.unreachable` ist der Kehrwert. Der `info.connection`-Datenpunkt der Instanz ist true, solange mindestens ein Gerät verbunden ist. Um einen Ausfall einzelner Geräte zu erkennen, überwachen Sie den Verbindungsstatus jedes Geräts. Starten Sie die Instanz neu, um neu gekoppelte Geräte zu erkennen. Zuvor erstellte Objekte bleiben erhalten.

HTTP und CoAP verbinden pro Instanz jeweils ein konfiguriertes lokales Gerät. Verwenden Sie für jedes weitere lokale Gerät eine eigene Instanz. Ein Wechsel des Protokolls behält vorhandene Objekte und Benutzeranpassungen bei.

## Verfügbare Messwerte und Steuerungen

Cloud-Profile werden automatisch ausgewählt. Die verfügbaren Profile und die Hardware-Kompatibilität finden Sie in der [Liste unterstützter Geräte](/#/adapters/philips-air-cloud#philips-cloud-air-account).

Messwerte und Steuerungen erscheinen, sobald das Gerät seine Fähigkeiten meldet. Welche Steuerungen verfügbar sind, hängt von Modell und Firmware ab. Unbekannte Eigenschaften werden schreibgeschützt unter `unknownStates` bereitgestellt.

`control.power` schaltet das Gerät ein oder aus. `device.platform` identifiziert seine Plattform; `status.statusBits` stellt dessen numerisches Statusfeld zur Diagnose bereit. `control.standbyMonitor` behält seinen bestehenden Pfad bei, ist aber schreibgeschützt, bis ein Schreibzugriff auf die Hardware verifiziert wurde. Ein Wert von 0/1 belegt keine Schreibunterstützung. Steuerwerte werden aus den Meldungen des Geräts aktualisiert. Ein gesendeter Befehl bestätigt für sich genommen nicht, dass das Gerät ihn angewendet hat.

## Nachweis der Zuordnung

Cloud-Zuordnungen folgen den Lese- und Schreibfunktionen der untersuchten HomeCare-App für die jeweiligen Modelle. Sie werden nicht aus identischen Registernamen in lokalen CoAP-Profilen abgeleitet. `status.statusBits` ist ein aus der App abgeleitetes Diagnosefeld; einzelne Bits werden nicht dekodiert. Der App-Code belegt die Filter-Paare aus Gesamt- und Restwert, nicht aber deren Einheiten. Automatisierte Tests verwenden synthetische Meldungen und belegen keine Auswirkungen physischer Befehle. Insbesondere wurde kein Schreibzugriff auf `D03134` an der Hardware verifiziert.

## Filter und Wartung

Reinigungs- und Austauschzähler sowie Prozentwerte verwenden den beobachteten Filteranschluss. Die Zuordnungen folgen den Filter-Lesefunktionen der untersuchten App, nicht den lokalen Transportprofilen. Die Einheiten der Zähler sind nicht belegt, daher kennzeichnet die Cloud-Zuordnung sie nicht als Stunden. Gesamtwerte von null, Nicht-verfügbar-Platzhalter und ungültige Paare erzeugen keinen Prozentwert.

Reset-Schaltflächen erscheinen erst, nachdem ein gültiges zugehöriges Filterzähler-Paar beobachtet wurde. Schreiben Sie einen nicht bestätigten booleschen Wert `true` auf `devices.<deviceId>.control.resetPreFilter` oder `devices.<deviceId>.control.resetHepaFilter` erst, nachdem die entsprechende Wartung durchgeführt wurde. Der Adapter liest die aktuellen Zähler vor dem Zurücksetzen und fordert sie danach erneut an. Prüfen Sie die gemeldeten Zähler, um das Ergebnis zu bestätigen. Das Zurücksetzen verändert die Wartungszähler des Geräts; ein Konfigurations-Backup von ioBroker kann dies nicht rückgängig machen.

## Verbindungsprobleme

Fehlgeschlagene Geräteverbindungen und fehlgeschlagene Geräteerkennungen beim Start werden automatisch mit zunehmenden Verzögerungen wiederholt, wobei die Verzögerung auf maximal fünf Minuten begrenzt ist. Jedes Gerät protokolliert kurze MQTT-Ausfälle auf Debug-Ebene. Nach 60 Sekunden Offline-Zeit erscheint einmalig eine Warnung, und die Wiederherstellung wird auf Info-Ebene protokolliert, sobald das MQTT-Abonnement erfolgreich ist. Bei der Geräteerkennung beim Start werden die ersten fünf Fehlversuche weiterhin als Warnung gemeldet.

Nach dem Verbinden wiederholt der Adapter fehlgeschlagene initiale Lesevorgänge einmal nach fünf Sekunden und fasst verbleibende Fehler pro Gerät in einer einzigen Warnung zusammen. Ungültige Zugangsdaten können weiterhin erfordern, dass Sie sich erneut anmelden. Ein Befehl mit unbekanntem Ergebnis wird nicht automatisch wiederholt.

Wenn gespeicherte Anmeldedaten nicht geladen werden können, melden Sie sich in den Instanzeinstellungen erneut an. Bewahren Sie ioBroker-Backups auf, damit Anmeldedaten und Konfiguration gemeinsam wiederhergestellt werden können.

Details für Entwickler: [Authentifizierung und Token-Speicherung](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md#adapter-credential-persistence), [MQTT](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md) und [Geräteprofile](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md).
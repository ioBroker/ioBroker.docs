## Wie ziehe ich auf neue Hardware um?

Ein Umzug ist keine Neuinstallation. Die komplette Installation kommt über ein
Backup mit, mit allen Adaptern, Einstellungen, Skripten und Visualisierungen.

1. **Auf dem alten System ein Backup erstellen**, mit dem Adapter BackItUp oder
   auf der Konsole mit `iobroker backup`.
2. **Messwerte und Zigbee getrennt sichern.** Das ioBroker-Backup enthält die
   Daten von History, InfluxDB oder SQL nicht, ebenso wenig die
   Zigbee-Datenbank. BackItUp sichert sie als eigene Sicherungen, wenn sie dort
   eingeschaltet sind.
3. **Auf dem neuen Gerät** Betriebssystem und ioBroker frisch installieren.
4. **Das Backup zurückspielen**, wie unter
   [Wiederherstellen](/docs/tutorial/restore.md) beschrieben.
5. **Warten.** ioBroker installiert danach alle Adapter neu. Das dauert je nach
   Umfang bis zu zwei oder drei Stunden, in dieser Zeit nichts anfassen.

!> Beim Zurückspielen auf ein **anderes** Gerät die Option „Start aller Adapter
nach dem Restore“ in BackItUp ausgeschaltet lassen. Oft müssen vorher noch
Adressen angepasst werden, etwa die eines Zigbee-Sticks oder eines anderen
Servers.

Hat das neue Gerät eine andere Adresse, ist auch der Admin dort zu finden:
`http://<neue Adresse>:8081`.

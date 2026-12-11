## Raspberry Pi 4 oder 5? Wie viel Arbeitsspeicher?

Beide eignen sich. Wer neu kauft, nimmt den **Raspberry Pi 5**: Er hat deutlich
mehr Leistung. Für beide gibt es ein fertiges ioBroker-Image auf der Seite
[Installation](/installation). Ein vorhandener **Raspberry Pi 4** mit mindestens
4 GB bleibt für ein normales Haus völlig ausreichend.

| Installation | Empfehlung |
| --- | --- |
| Einstieg, eine Handvoll Adapter | Raspberry Pi 4 oder 5 mit 4 GB |
| Viele Adapter, mehrere Visualisierungen | Raspberry Pi 5 mit 8 GB |
| Datenbank wie InfluxDB, Grafana, Kameras | Mini-PC mit 8 GB oder mehr |

Wichtiger als das Modell sind zwei andere Dinge:

* **Eine SSD statt der SD-Karte.** ioBroker schreibt ständig, und SD-Karten
  halten das nicht auf Dauer aus. Pi 4 und Pi 5 starten von einer SSD.
* **Das Originalnetzteil.** Ein schwaches Netzteil erzeugt Fehler, die wie
  Softwarefehler aussehen.

?> Ein späterer Umzug auf stärkere Hardware ist einfach: Backup erstellen, auf
dem neuen Gerät zurückspielen. Es lohnt sich also nicht, aus Vorsicht zu groß
zu kaufen. Mehr dazu unter [Hardware](/docs/install/hardware.md).

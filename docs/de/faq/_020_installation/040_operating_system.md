## Welches Betriebssystem für ioBroker?

**Debian oder ein System, das darauf aufbaut**, also Ubuntu oder Raspberry Pi
OS. Die Installationsskripte, die Anleitungen und die Antworten im Forum sind
darauf abgestimmt.

Drei Punkte dazu:

* **64 Bit**, auch auf dem Raspberry Pi. Node.js unterstützt 32-Bit-Systeme
  immer schlechter.
* **Die Variante ohne Desktop.** Beim Raspberry Pi heißt sie „Lite“, bei Debian
  und Ubuntu „Server“. Eine grafische Oberfläche kostet Leistung und wird nie
  gebraucht, denn ioBroker bedient man im Browser.
* **Für den Raspberry Pi gibt es ein fertiges Image** mit Betriebssystem und
  ioBroker, siehe [Installation](/installation).

Windows und macOS funktionieren ebenfalls. Für einen Rechner, der jahrelang rund
um die Uhr läuft, ist Linux aber die bessere Wahl. Windows eignet sich gut zum
Ausprobieren auf einem vorhandenen PC.

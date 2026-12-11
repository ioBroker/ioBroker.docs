## Ich finde ioBroker im Netzwerk nicht

Der Admin ist im Browser unter `http://<Adresse>:8081` erreichbar. Klappt das
nicht, hilft diese Reihenfolge.

**1. Die Adresse herausfinden.** Am einfachsten im Router: Er listet alle
Geräte im Heimnetz mit ihrer Adresse, bei einer Fritz!Box unter *Heimnetz* →
*Netzwerk*. Wer am Gerät selbst angemeldet ist, bekommt sie mit

```bash
hostname -I
```

Bei einer Fritz!Box geht statt der Adresse oft auch der Gerätename, etwa
`http://<Gerätename>.fritz.box:8081`.

**2. Die Adresse genau so eingeben.** Mit `http://`, nicht `https://`, und mit
`:8081` am Ende. Manche Browser ergänzen von sich aus `https`.

**3. Prüfen, ob ioBroker läuft.** Auf dem Gerät:

```bash
iobroker status
```

Läuft er nicht, startet ihn `iobroker start`. Startet er auch dann nicht, hilft
der [Installation Fixer](/docs/trouble/install_fixer.md).

**4. Die Firewall.** Ist auf dem Gerät eine Firewall aktiv, muss Port 8081
freigegeben sein. Unter Windows richtet das der ioBroker-Installer ein.

?> Damit sich die Adresse nicht ändert, im Router für das Gerät eine feste
Adresse einstellen. Bei der Fritz!Box heißt die Option „Diesem
Netzwerkgerät immer die gleiche IPv4-Adresse zuweisen“.

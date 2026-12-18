---
title:       "Docker"
lastChanged: "18.12.2026"
---

# ioBroker unter Docker

Docker steckt ioBroker in einen Container: ein abgeschlossenes Paket mit allem,
was er braucht. Das Wirtssystem bleibt sauber, und der Container lässt sich
austauschen, ohne dass die Konfiguration verloren geht.

Das Abbild wird von **buanet** gepflegt, nicht vom ioBroker-Projekt selbst. Es
ist das einzige, das im Forum unterstützt wird, und seine
[offizielle Dokumentation](https://docs.buanet.de/de/iobroker-docker-image/) ist
ausführlicher als diese Seite - dort steht alles zu Umgebungsvariablen,
Zeitzone, Rechten und den Feinheiten der einzelnen Adapter.

?> Docker lohnt sich, wenn schon ein Docker-Host oder ein NAS vorhanden ist.
   Für den ersten eigenen ioBroker auf einem eigenen Gerät ist die
   [Installation unter Linux](/docs/install/linux.md)
   der kürzere Weg - eine Ebene weniger, die im Fehlerfall dazwischensteht.

## Voraussetzungen

Vor der Installation prüfen, ob das System die
[Anforderungen](/docs/install/requirements.md)
erfüllt. Für den Container gelten dieselben Werte wie für eine normale
Installation, zuzüglich dessen, was das Wirtssystem selbst braucht.

## Der schnellste Weg

```bash
docker run -p 8081:8081 --name iobroker \
  -v iobrokerdata:/opt/iobroker \
  buanet/iobroker:latest
```

Danach ist die Oberfläche unter `http://<adresse-des-hosts>:8081` erreichbar.

## Mit docker compose

Für den Dauerbetrieb ist eine Compose-Datei die bessere Wahl, weil die
Einstellungen damit nachlesbar an einer Stelle stehen:

```yaml
services:
  iobroker:
    image: buanet/iobroker:latest-v11
    container_name: iobroker
    restart: always
    ports:
      - "8081:8081"
    volumes:
      - iobrokerdata:/opt/iobroker

volumes:
  iobrokerdata:
```

## Die drei Punkte, an denen es hakt

### Das Volume ist die Installation

Alles, was ioBroker ausmacht - Konfiguration, Adapter, Datenbank, Skripte -
liegt unter `/opt/iobroker`. Ohne ein Volume an dieser Stelle ist beim nächsten
Austausch des Containers alles weg.

!> Ein Container ist kein Speicherort. Der Container wird ersetzt, das Volume
   bleibt - das ist der ganze Sinn der Sache. Wer das Volume vergisst, merkt es
   beim ersten Update.

### Ein fester Tag statt `latest`

`latest` zeigt immer auf die neueste Fassung, auch über einen Versionssprung
hinweg. Beim nächsten `docker pull` kann also eine Hauptversion weitergeschaltet
werden, ohne dass jemand das entschieden hat. Für eine Anlage, die laufen soll,
ist ein Tag mit Hauptversion oder eine feste Version die richtige Wahl. Die
buanet-Dokumentation empfiehlt das ausdrücklich. Die Hauptversion des Abbilds
war im September 2026 die 11, der Tag heißt entsprechend `latest-v11`.

### Das Netz

Im normalen Brückenmodus sieht der Container das Heimnetz nur über
weitergereichte Ports. Für die meisten Adapter genügt das. **Nicht** genügt es
dort, wo Geräte im Netz gesucht werden - alles, was mit Rundrufen oder
Multicast arbeitet: Philips Hue, Sonos, Chromecast, die Gerätesuche im Admin.
Solche Adapter brauchen den Host-Modus oder ein MACVLAN-Netz.

Ebenso muss angesteckte Hardware - ein Zigbee-Stick, ein CUL - dem Container
ausdrücklich durchgereicht werden.

<a id="docker-update-from-admin"></a>
## Container aus dem Admin aktualisieren

!> Erst ab js-controller 8.1, zusammen mit dem Admin, der mit 8.1 erscheint.
   Bis dahin wird ein neues Abbild von Hand gezogen, wie unter
   [Updaten](/docs/install/update.md) beschrieben.

Ein Container kann sein eigenes Abbild nicht austauschen. Dazu muss er
angehalten und neu angelegt werden, und das geht nur von außen. Das übernimmt
der [iob-docker-agent](https://github.com/ioBroker/iob-docker-agent): Er läuft
als eigener Container neben ioBroker auf demselben Docker-Host und aktualisiert
den ioBroker-Container auf das neueste Abbild seines Tags, wenn man es im Admin
anstößt.

Der Agent kommt mit in die Compose-Datei:

```yaml
services:
  iobroker:
    # ... wie bisher

  iob-docker-agent:
    image: ghcr.io/iobroker/docker-agent:latest
    container_name: iob-docker-agent
    restart: unless-stopped
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    read_only: true
    cap_drop: [ALL]
    security_opt: [no-new-privileges:true]
```

Er braucht keinen Port und kein Netz und arbeitet im Brückenmodus, im
Host-Modus und mit MACVLAN gleichermaßen. ioBroker und Agent verständigen sich
über kleine Dateien in `iobroker-data/docker-agent`, die der Agent über die
Docker-API liest und schreibt. Voraussetzung sind das Abbild von buanet
(`buanet/iobroker` oder `iobroker/iobroker`), js-controller 8.1 oder neuer im
Container und Docker 20.10 oder neuer auf dem Host. Ob der Agent den Container
gefunden hat, zeigt `docker logs iob-docker-agent`.

Alle sechs Stunden fragt der Agent, ob es zum Tag des Containers ein neueres
Abbild gibt. Dann zeigt der Admin beim Host ein Container-Symbol. Ein Klick auf
**Container aktualisieren** bietet zuerst eine Sicherung an. Danach:

1. Der Agent zieht das neue Abbild und hält den Container an. ioBroker fährt
   dabei wie gewohnt herunter.
2. Er benennt den alten Container um und legt einen neuen mit denselben
   Einstellungen an: Name, Volumes, Ports, durchgereichte Geräte, Netze,
   selbst gesetzte Umgebungsvariablen und die Labels von Docker Compose.
3. Er wartet, bis js-controller im neuen Container läuft, höchstens
   20 Minuten. Dann entfernt er den alten Container und das alte Abbild.

Startet ioBroker im neuen Container nicht, nimmt der Agent den alten wieder in
Betrieb, und der Admin meldet den Fehler. Währenddessen ist ioBroker einige
Minuten nicht erreichbar, auch der Admin nicht.

Das Update bleibt beim Tag, mit dem der Container angelegt wurde: Mit
`latest-v11` kommt die neueste Fassung der Hauptversion 11, aber keine neue
Hauptversion. Container, die mit `--rm` oder über eine Prüfsumme
(`@sha256:...`) statt eines Tags gestartet wurden, aktualisiert der Agent nicht.

!> Zugriff auf den Docker-Socket bedeutet Root-Rechte auf dem Host. Deshalb
   bekommt nur der Agent den Socket, nie der ioBroker-Container. Der Agent kann
   nichts anderes, als nach einem neueren Abbild zu schauen und den
   ioBroker-Container darauf zu aktualisieren. Seine Einstellungen und die
   Absicherung über einen Socket-Proxy stehen in seiner
   [Beschreibung](https://github.com/ioBroker/iob-docker-agent).

## Sichern

Die Sicherung läuft wie sonst auch: `iob backup` im Container, und die
entstehende Datei liegt im Volume. Wer das Volume sichert, hat alles. Zusätzlich
lohnt sich der Adapter *backitup*, der die Sicherung planen und aus dem Haus
schaffen kann.

## Weiterlesen

* [Offizielle Dokumentation des Abbilds](https://docs.buanet.de/de/iobroker-docker-image/)
* [Anforderungen](/docs/install/requirements.md)
* [Updaten](/docs/install/update.md)
* [iob-docker-agent](https://github.com/ioBroker/iob-docker-agent)

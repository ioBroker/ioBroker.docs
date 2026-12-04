---
title: Node.js und npm  
lastChanged: 04.12.2026
---


# Node.js und npm

!> Mit dem iobroker-Installationsskript ist eine getrennte Installation von Node.js und npm auf den empfohlenen Linux-Systemen nicht mehr erforderlich! Siehe [Installation unter Linux](/docs/install/linux.md)

ioBroker und Adapter sind vorwiegend in der Programmiersprache JavaScript geschrieben. Da ein Computer JavaScript nicht direkt ausführen kann, wird eine Laufzeitumgebung benötigt. Dafür sorgt Node.js.

?> Empfohlen werden Debian- und Ubuntu-basierte Distributionen.

!> Aktuell empfiehlt ioBroker die LTS-Version **Node.js 24** (seit Ende September 2026). Node.js 22 ist weiterhin erlaubt, muss aber mindestens **22.19** sein: Die aktuellen Versionen von admin, javascript, devices, iot, cloud und socketio setzen das voraus. Ungerade Versionen dürfen nicht verwendet werden.

## Standardmäßiges Update von Node.js

Ab js-controller 5.5.x steht der neue Konsolen-Befehl zur Aktualisierung von Node.js zur Verfügung:

```
iobroker nodejs-update
```

Dieser Befehl lädt und installiert automatisch die empfohlene LTS-Version **Node.js 24** sowie das passende npm.

Möchte man gezielt auf eine andere Version (z. B. Node.js 22) wechseln, gebe die gewünschte Version als Parameter an. Erlaubt sind 22, 24 und 26:

```
iobroker nodejs-update 22
```

## Alternative manuelle Installation

Falls eine manuelle Installation oder spezielle Version gewünscht ist, verwende das Nodesource-Repository:

```
curl -sL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Für eine andere Version passe `setup_24.x` entsprechend an (z. B. `setup_22.x`).

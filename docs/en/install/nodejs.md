---
title: Node.js and npm
lastChanged: 04.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/install/nodejs.md
hash: bE3J393FzJfbmNJ3WDzc2uV05fAGkyfYSp7hcfoV7z4=
---
# Node.js and npm

With the iobroker installation script, a separate installation of Node.js and npm is no longer necessary on the recommended Linux systems! See [Installation on Linux](/docs/install/linux.md)

ioBroker and its adapters are primarily written in the JavaScript programming language. Since a computer cannot execute JavaScript directly, a runtime environment is required. Node.js provides this functionality.

Debian- and Ubuntu-based distributions are recommended.

!> ioBroker currently recommends the LTS version **Node.js 24** (since the end of September 2026). Node.js 22 is still permitted, but it must be at least **22.19**: the current versions of admin, javascript, devices, iot, cloud and socketio require this. Odd-numbered versions must not be used.

## Standard Node.js update

Starting with js-controller 5.5.x, a new console command for updating Node.js is available:

```
iobroker nodejs-update
```

This command automatically downloads and installs the recommended LTS version **Node.js 24** as well as the matching npm.

If you want to switch to a different version on purpose (e.g. Node.js 22), pass the desired version as a parameter. The permitted values are 22, 24 and 26:

```
iobroker nodejs-update 22
```

## Alternative manual installation

If manual installation or a specific version is desired, use the Nodesource repository:

```
curl -sL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
```

For a different version `setup_24.x` accordingly (e.g. `setup_22.x`).
---
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/faq/_020_installation/010_nodejs.md
title: no title
hash: MbUfY2KeGSkej3RC+kcY4rVsNnhMgV45+/4NVIqE6sw=
---
## Which Node.js version do I need?

ioBroker runs on Node.js. The recommended version is the LTS release **Node.js 24**. Node.js 22 still works, but it must be at least **22.19**, otherwise current versions of admin, javascript and other adapters cannot be installed.

**Odd version numbers must not be used** (21, 23, 25…). These are development branches without long-term support.

On Debian, Ubuntu, and Raspberry Pi OS, the ioBroker installation script automatically installs Node.js. For manual installation:

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

The installed version can be checked with:

```bash
node -v
npm -v
```

They both need to be compatible. `nodeCurrent`, `nodeNewest` and `nodeNewestNext` If the Hosts tab shows discrepancies, an update is needed.

Details: [Install Node.js](/docs/install/nodejs.md)
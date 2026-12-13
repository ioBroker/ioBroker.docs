---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/01-requirements.md
title: Prerequisites
hash: sbGT1s2Z1LFENKL470Jw3gQULIU5g1+0o+2T/bzTgYU=
---
# Requirements

[Back to overview](/#/adapters/openepaperlink) | Next: [Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)

## ioBroker

| Part          | Minimum |
| ------------- | ------- |
| js-controller | 6.0.11  |
| Admin         | 7.6.20  |
| Node.js       | 22      |

The adapter's settings are located in the admin's instance settings. There is no separate tab in the menu.

## Access Point

- One or more [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) access points (AP) with firmware
  from 2.85. The adapter has been tested with 2.85 and 3.01.
- The AP must be reachable from the ioBroker host over the network (HTTP and WebSocket, normally port 80). To
  search for access points, the adapter sends a UDP request (port 16033, broadcast and multicast) into the local network. If the AP is on a
  different network, or ioBroker runs in a container without host networking, enter its address manually.
- Pixel fonts in the JSON route require firmware from 3.01, text rendering with TinyTTF requires firmware from 2.95. With older
  firmware, such layouts are rendered as an image (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).

## Tags

All tags that an AP knows appear in the adapter. They are paired as usual on the AP; the adapter does not pair
tags.

## What the adapter does not do

- It does not flash firmware, neither on APs nor on tags. On request, it only reports that a newer version is available
  (see [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)).
- It does not replace the AP's web interface. Settings that the adapter does not know, you change there.

## Optional

- **AI image:** an API key from Google Gemini (project with billing) or OpenAI (experimental, not
  tested). See [AI image](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md).
- **Curves from history:** an instance of `history`, `sql` or `influxdb` that records the state.
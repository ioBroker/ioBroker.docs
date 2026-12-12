---
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/faq/_050_advanced/080_zigbee_or_zigbee2mqtt.md
title: no title
hash: QUqF9cfbioHogiFjFYQsWX8Zjj6oVhYw6k0z3IqjxOE=
---
## Zigbee adapter or Zigbee2MQTT?

Both integrate Zigbee devices into ioBroker. The difference lies in where the Zigbee network runs.

|                                    | [zigbee](/adapters/zigbee)                                                | [zigbee2mqtt](/adapters/zigbee2mqtt)                               |
| ---------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Where does the Zigbee network run? | In the adapter itself, the Zigbee stick is plugged into the ioBroker host | In a separate Zigbee2MQTT installation, the adapter connects to it |
| Additional software                | none                                                                      | Zigbee2MQTT, often in Docker or on a dedicated device              |
| Pairing devices                    | in the ioBroker admin                                                     | in the Zigbee2MQTT interface, it can also be started from ioBroker |

**The zigbee adapter** is the simpler route: install it, select the stick, pair devices. Everything stays within ioBroker.

**zigbee2mqtt** is worthwhile if Zigbee2MQTT is already running or if the Zigbee network should run independently of ioBroker, for example on a dedicated device closer to the devices.

\> Before buying a device, it is worth checking the list of supported devices for the respective adapter.
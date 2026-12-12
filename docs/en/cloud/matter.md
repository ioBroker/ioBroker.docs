---
title: Matter
lastChanged: 04.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/cloud/matter.md
hash: S9nk0hShJKEfx8o6kDxxfj80xjbt4S5yIzuRsu1Xq+k=
---
# Matter

Matter is a cross-manufacturer smart home standard from the Connectivity Standards Alliance, backed by companies including Apple, Google, Amazon and Samsung. Devices communicate locally and without a cloud, and a single device can be part of several systems at once, such as Apple Home and ioBroker.

The [matter](/adapters/matter) adapter integrates Matter in both directions. It is based on its own implementation of the standard in JavaScript (matter.js) and therefore does not need a compiled C++ SDK. This makes installation simple, including on a Raspberry Pi. The adapter supports Matter specification 1.4.2.

## What the adapter can do

**Controller: Matter devices in ioBroker.** Matter-capable devices are paired directly with ioBroker and can be read and controlled there, locally and without a cloud. Devices connected via Wi-Fi, Ethernet and Thread are supported. Pairing is done through the admin or the [Visu App](/docs/cloud/app.md), which can also use Bluetooth for this. A device that is already part of Apple Home or Google Home can additionally be paired with ioBroker.

**Bridge: ioBroker devices in other systems.** Devices from ioBroker, such as Zigbee lamps, Shelly switches or even virtual states, are made available by the adapter as Matter devices. Apple Home, Google Home or Alexa then see them like any other Matter device, likewise locally and without a cloud. A bridge can contain many devices and is the simplest way into another system.

**Firmware updates.** For devices on the controller, the adapter checks once a day whether a certified new firmware is available and, if desired, installs it. When an update is available, a symbol appears next to the device.

**Network overview.** The adapter records the Thread and Wi-Fi network of the devices, including border routers, device roles and connection quality. This makes it possible to see why a device is hard to reach.

## Requirements

- **IPv6** must be enabled on the local network. Matter runs over IPv6, and it will not work without it. For Thread devices, settings of the Linux kernel may also need to be adjusted, depending on the system.
- **Docker:** The container requires host networking or a MacVLAN so that the devices can find it on the network.
- **Thread devices** need a Thread border router on the network, such as an Apple TV 4K, a HomePod mini or a Google Nest Hub.
- The adapter is installed from the ioBroker repository, not from GitHub.

## Costs

The adapter itself is free. Matter devices can be integrated and controlled in any number, without registration or sign-in.

Only the bridge is limited, that is, the path from ioBroker devices to Apple Home, Google Home or Alexa: **5 devices** are free. Anyone who wants to share more can extend this with the [Assistant license](/docs/licenses/cloud.md).

## More information

The detailed guide to setup, pairing and troubleshooting is in the [adapter wiki](https://github.com/ioBroker/ioBroker.matter/wiki). Before first use, the [important notes](https://github.com/ioBroker/ioBroker.matter/wiki/Einleitung-und-wichtige-Hinweise#wichtige-hinweise-bitte-dringend-beachten) are worth reading. Questions are answered in the [forum](https://forum.iobroker.net/topic/79498/matter-beta-allgemeine-fragen-und-diskussionen).
---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/cloud/app.md
title: ioBroker visualization app for iPhone and Android
lastChanged: 12.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
hash: TpConJh1wTWfXR7/Z2MErYf2GYoATzCC8z3GxLRhyMc=
---
# ioBroker Visu: the app for iPhone and Android

**ioBroker Visu** is the official ioBroker app for iPhone, iPad and Android. It shows your visualization from vis-2, Aura or the Devices adapter full screen on your phone. At home it connects directly to your ioBroker server, and when you are away it connects securely via the cloud.

<img src="media/iobroker-visu-app-iphone.webp" width="900" alt="ioBroker Visu App auf drei iPhones: Startseite des Devices-Adapters, Wohnzimmer mit Lichtern und Rollläden und die Auswahl der Visualisierung mit vis-2, Devices, Aura und weiteren" />

The app is free and available in both stores:

- [ioBroker Visu in the App Store (iPhone and iPad)](https://apps.apple.com/de/app/iobroker-visu/id1673095774)
- [ioBroker Visu on Google Play (Android)](https://play.google.com/store/apps/details?id=com.iobroker.visu)

?> **New app for Android:** The older Android app is being removed from the Play Store. If you still have it on your phone, please install the new **ioBroker Visu** using the link above. The settings are set up again in the process, fastest via QR code.

## What the app can do

- **Several visualizations in one app:** vis-2, Aura, the interface of the Devices adapter, 3D Home or any address, each full screen, without an address bar and without a browser around it. You switch using a selection in the settings.
- **Setup via QR code:** address, project and access data get into the app with a scan, instead of you typing them into the phone.
- **At home and on the go:** on your own Wi-Fi the app connects directly, outside it connects automatically via the cloud.
- **Push notifications** from your ioBroker to the phone, optionally with reply buttons, see [Push notifications](#push-benachrichtigungen).
- **Multiple projects:** for example your own house, the holiday apartment and the boat, each with its own connection data. The settings can be exported and imported again on another phone.
- **Reporting values to ioBroker:** battery level, location, brightness and device name can optionally be sent to ioBroker and are then available there for scripts.
- **Adding Matter devices:** add devices with a Matter code directly from the app to the Matter adapter of ioBroker.
- **Protection with Face ID or code** when the app starts.
- **Controlling the phone from ioBroker:** the device can be addressed specifically via the instance ID with `vis.0.control`, for example to open a particular view.

## Setting up in three steps

<img src="media/iobroker-visu-app-einrichten.webp" width="900" alt="Einrichtung der ioBroker Visu App: lokale Verbindung mit QR-Code-Scan, Auswahl der Visualisierung, vis-2 mit Projekt und Instanz-ID sowie das Menü für mehrere Projekte" />

1. **Open the app.** On first start the app shows the welcome page. Tap **Open settings**.
2. **Connect to ioBroker.** On the **Local** page, tap **Scan QR code** and hold the phone over the code shown by the Devices adapter, vis-2 or Aura in ioBroker. Alternatively, enter the address and port of your visualization under **Host**, for example `192.168.1.10:8082`. If nothing is entered, the app adds `http://` and the default port. If the visualization is protected with a password, the user name and password go below it.
3. **Choose the visualization.** On the **Application** page you decide which visualization the app opens: vis-2, Devices, Aura, 3D Home or a custom address. The list only shows the visualizations installed in your ioBroker. For vis-2 you also choose the project. Tap **Save** to start the interface.

You create further houses or apartments via the menu next to **Project**. There the settings can also be exported and imported, for example to set up a second phone in a few seconds.

The video [Automatic visualization with the Devices adapter](https://youtu.be/C-e8j8NHdi0) shows what pairing with the Devices adapter looks like.

## What it looks like

### Devices adapter

The [Devices adapter](/docs/viz/devices.md) creates a ready-made interface from your devices and rooms: a start page with weather and the status of the house, an overview of all rooms, and for each room its lights, roller shutters, windows and thermostats. A tap on a tile switches, a long tap opens the setting, for example the target temperature of the heating.

<img src="media/iobroker-visu-app-devices.webp" width="900" alt="Devices-Adapter in der ioBroker Visu App: Startseite, Raumübersicht, Wohnzimmer mit Geräten und Dialog zur Einstellung der Heizung" />

### vis-2

With [vis-2](/docs/viz/README.md) you design your interface freely, page by page and widget by widget. In the app it appears exactly as you designed it: here with pages for energy, climate and devices.

<img src="media/iobroker-visu-app-vis-2.webp" width="900" alt="vis-2 in der ioBroker Visu App: Energieansicht mit Photovoltaik und Speicher, Klimaansicht und Geräteübersicht" />

Ready-made projects to try out and download can be found at [iobroker.click](https://iobroker.click).

## Push notifications

ioBroker can send messages directly to the phone, for example "Washing machine finished" or "Bathroom window still open". The messages are sent via the **iot** adapter. They are triggered in two ways:

- **Via a state:** write the text into the state `iot.0.app.message`, for example from Blockly, a scenario or by hand in the object view. It is important that the value is written without acknowledgement (`ack=false`), as scripts do by default.
- **From a script** in the JavaScript adapter:

```js
setState('iot.0.app.title', 'Waschküche'); // optional, Standard ist "ioBroker"
setState('iot.0.app.message', 'Die Waschmaschine ist fertig.');
```

Besides the text there are further states: `iot.0.app.title` for the heading, `iot.0.app.priority` (`normal` or `high`) and `iot.0.app.expire` for the time in seconds after which an undelivered message expires.

Everything at once works with a JSON text in `iot.0.app.message`. This also allows addressing individual phones, opening a link and showing reply buttons:

```js
setState('iot.0.app.message', JSON.stringify({
    title: 'Haustür',
    message: 'Es hat geklingelt. Tür öffnen?',
    priority: 'high',
    payload: {
        // nur an diese Telefone, ohne Angabe an alle
        devices: JSON.stringify(['iPhone von Max']),
        actions: JSON.stringify([
            { buttonTitle: 'Öffnen', identifier: 'tuer:auf' },
            { buttonTitle: 'Nein', identifier: 'tuer:nein' },
        ]),
    },
}));
```

The names of the phones are the **device names** from the app settings (section **Other**). When someone taps a button, ioBroker writes its `identifier` into the state `iot.0.app.devices.<Gerätename>.actionResponse`. A script that reacts to this state can then, for example, open the door. All options are described in the [documentation of the iot adapter](/adapters/iot).

## Controlling the app from ioBroker

If the app displays a vis-2 interface, it can be remotely controlled from ioBroker, for example to open the camera page when the doorbell rings. Each phone has its own **instance ID** for this; it can be found in the settings under **Application**.
It is controlled via three states from vis-2:

- `vis.0.control.instance`: the instance ID of the phone, or `FFFFFFFF` for all devices,
- `vis.0.control.data`: the value for the command, such as the name of a page,
- `vis.0.control.command`: the command itself. Only when this state is written does the app execute the command.

Example for the JavaScript adapter that opens the page `Kamera` of the project `main` on a phone:

```js
setState('vis.0.control.instance', '5f.e5718');
setState('vis.0.control.data', 'main/Kamera');
setState('vis.0.control.command', 'changeView');
```

Other commands include `refresh` (reload the interface), `alert` (notification window), `dialog`, `popup` and `playSound`. The [vis-2 documentation](/adapters/vis-2) describes all commands.

If the app reports battery level, location, brightness or device name under **Other** → **Telemetry**, ioBroker creates its own states for them under `vis.0.<Gerätename>`. With them you can, for example, detect presence or monitor a wall tablet at its charging station.

## The settings at a glance

The settings are divided into five sections. At the top, you select the **project** they apply to. The menu next to it lets you create new projects and export or import settings; the pencil lets you rename a project.

<img src="media/iobroker-visu-app-einstellungen.webp" width="900" alt="Einstellungen der ioBroker Visu App: Fernzugriff über ioBroker Pro, Design und Gerätename, Verhalten der Ansicht, Telemetrie an ioBroker und Hinzufügen eines Matter-Geräts" />

| Area            | What is configured there                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Local**       | Direct connection on your own network: QR code, address with port, user name and password.                                                                                                                                                                                                                                                                                                                       |
| **Remote**      | Connection from outside your home via the cloud, for example ioBroker Pro with e-mail and password; **Check connection** tests the access data immediately. Under **WLAN SSIDs** you enter the names of your home Wi-Fi networks: there the app uses the local connection, everywhere else the cloud.                                                                                                            |
| **Application** | Which visualization the app opens (vis-2, Devices, Aura, 3D Home, a custom address and others), for vis-2 the project, the instance ID for `vis.0.control` and an optional URL addition, for example for a start view. Below that, the app shows the address it builds from these.                                                                                                                               |
| **Other**       | Design (light, dark or system default), language, device name, protection of app start via Face ID or code, and the behavior of the view: zooming, scrolling, reloading by pulling down, orientation and hiding the home indicator. Under **Telemetry** the app reports battery level, location, brightness and device name to ioBroker; under **Network** there are VPN detection and self-signed certificates. |
| **Matter**      | Adding Matter devices to ioBroker: select the instance of the Matter adapter, then scan the device's code or enter the pairing code by hand.                                                                                                                                                                                                                                                                     |

## Access from home and on the go

Within your own network, the app connects directly to the ioBroker server. This is free and requires no registration.

When you are away from home, the connection runs via the cloud. For this, neither a port has to be opened on the router nor a fixed address set up. You need the **cloud** adapter and the Pro version of the [remote access license](/docs/licenses/cloud.md) on ioBroker.pro. How to set up remote access is described under [Visualizations via the cloud](/docs/cloud/viz.md).

## Frequently asked questions

**Does the app cost anything?**
No, the app itself is free, and there are no costs on your own network. For access from outside your home, the app requires the Pro version of the [remote access license](/docs/licenses/cloud.md). Free remote access via [ioBroker.net](https://iobroker.net) works in the browser on your phone.

**Which visualizations does the app show?**
vis-2, Aura, the interface of the Devices adapter, 3D Home and any other interface with its own address. The app only offers what is installed in your ioBroker, and you can switch at any time. Which one suits you is described in the FAQ [Which visualization should I choose?](/docs/faq/_020_usage.md)

**The app can't find my ioBroker. What should I do?**
Check whether the phone is on the same Wi-Fi network and whether the address with port is correct, and open the same address in the browser on your phone as a test. Further information can be found in the FAQ [I can't find ioBroker on the network](/docs/faq/_020_installation.md).

**I still have the old Android app. Do I have to switch?**
Yes. The older app is being removed from the Play Store and is no longer being developed. Install the new **ioBroker Visu** and set it up using the QR code.

## Report a bug

Bugs and feature requests for the app belong as an issue in the repository [ioBroker/Android-And-iPhone-Apps](https://github.com/ioBroker/Android-And-iPhone-Apps). Experiences with the iPhone app are collected in the [test thread in the forum](https://forum.iobroker.net/topic/84963/iobroker-visu-iphone-native-app).

## Further information

- [Devices adapter](/docs/viz/devices.md)
- [Visualizations via the cloud](/docs/cloud/viz.md)
- [Access licenses](/docs/licenses/cloud.md)
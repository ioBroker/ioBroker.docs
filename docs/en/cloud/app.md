---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/cloud/app.md
title: ioBroker visualization app for iPhone and Android
lastChanged: 13.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
hash: QhBAiX9RGtbE5eav6Xv+jU5PWN+zwISFzEfjcYK/21w=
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
- **Protection with Face ID, fingerprint or code** when the app starts.
- **Controlling the phone from ioBroker:** the device can be addressed specifically via the instance ID with `vis.0.control`, for example to open a particular view.
- **Wall tablet and kiosk:** keep the display awake or dim it, return to the start page after a pause, microphone and camera for door intercoms.
- **Android only:** widgets on the home screen, and the device itself as a service for ioBroker: controllable like the Fully Kiosk Browser, as an AirPlay and Sendspin speaker and as a Bluetooth receiver for ioBroker.ble. More on this under [Only in the Android app](#nur-in-der-android-app).

Android 8.0 or later is required for the Android app. The app is available in German, English and Russian.

## Setting up in three steps

<img src="media/iobroker-visu-app-einrichten.webp" width="900" alt="Einrichtung der ioBroker Visu App: lokale Verbindung mit QR-Code-Scan, Auswahl der Visualisierung, vis-2 mit Projekt und Instanz-ID sowie das Menü für mehrere Projekte" />

1. **Open the app.** On first start the app shows the welcome page. Tap **Open settings**.
2. **Connect to ioBroker.** On the **Local** page, tap **Scan QR code** and hold the phone over the code shown by the Devices adapter, vis-2 or Aura in ioBroker. Alternatively, enter the address and port of your visualization under **Host**, for example `192.168.1.10:8082`. If nothing is entered, the app adds `http://` and the default port. If the visualization is protected with a password, the user name and password go below it.
3. **Choose the visualization.** On the **Application** page you decide which visualization the app opens: vis-2, Devices, Aura, 3D Home or a custom address. The list only shows the visualizations installed in your ioBroker. For vis-2 you also choose the project. Tap **Save** to start the interface.

You create further houses or apartments via the menu next to **Project**. There the settings can also be exported and imported, for example to set up a second phone in a few seconds.

The video [Automatic visualization with the Devices adapter](https://youtu.be/C-e8j8NHdi0) shows what pairing with the Devices adapter looks like.

## Which visualizations the app shows

The app shows the common ioBroker user interfaces. The selection only includes the adapters that also have an instance in your installation.

| Application                  | Note                                                                                                                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vis-2**                    | Project selectable, the list comes from your installation                                                                                                                   |
| **vis**                      | the classic vis, project selectable                                                                                                                                         |
| **Devices**                  | the ready-made user interface of the [Devices adapter](/docs/viz/devices.md)                                                                                                |
| **Aura**                     |                                                                                                                                                                             |
| **3D Home**                  | the [home3d](/adapters/home3d) adapter, project selectable                                                                                                                  |
| **Lovelace**                 | also your own dashboards via a path, for example `/energy/overview`                                                                                                         |
| **SmartVis**                 | the web app of the [smartvis](/adapters/smartvis) adapter; in the Android app additionally its own version drawn by the app, with rooms, favorites, energy and an edit mode |
| **HomeApp**                  | locally, via VPN or your own cloud, with live values                                                                                                                        |
| **satellite-display tablet** | the device becomes the tablet of the [satellite-display](/adapters/satellite-display) adapter, paired via QR code, with tiles for map, camera, history and energy flow      |
| **URL**                      | any web page, for example a camera, the router or Grafana                                                                                                                   |
| others                       | HABPanel, iQontrol, Jarvis, Material                                                                                                                                        |

Each application has a **URL suffix**, for example `?main#Küche` for a specific view. If you select **multiple applications** in one project, the app shows them as tabs. Each tab keeps its page, its scroll position and its connection, so switching between vis-2 and Devices works without reloading.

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

The names of the phones are the **device names** from the app's settings (section **Other**). A message can have up to three buttons. When someone taps a button, ioBroker writes its `identifier` into the state `iot.0.app.devices.<Gerätename>.actionResponse`. This also works when the app is not running, and a response is only sent once: a command such as "Open door" is never executed twice. A script that reacts to this state can then, for example, open the door. All options are described in the [documentation of the iot adapter](/adapters/iot).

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

The page itself can also talk to the app: a visualization can set the screen brightness, cancel "Keep display awake" and open the app's settings with the command `openSettings`, for example via a button in vis-2.

## Device data to ioBroker

Under **Other** → **Telemetry** the app reports device states to ioBroker. This can be used, for example, to detect presence, to monitor a wall tablet on its charging station, or to dim the display in the evening.

| Value                            | Meaning                                                                            |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| Battery level and charging state | percentage and whether the device is connected to the power adapter                |
| Location                         | every 5 minutes or every 50 meters                                                 |
| Brightness                       | is reported and can also be set from ioBroker, via `vis.0.<Gerätename>.brightness` |
| `alive`                          | the device is still reporting; the device's online indicator depends on this       |
| `onScreen`                       | the visualization is currently in the foreground                                   |

The values go either to the **cloud** adapter under `cloud.X.devices.<Gerätename>` or to vis under `vis.0.<Gerätename>`. The web or cloud adapter creates the states itself.

The Android app also reports in the background: every 15 minutes, including in power-saving mode, and after a device restart. For manufacturers that terminate background apps, there is the option to run as a permanent service, and a shortcut to the battery optimization settings.

## Wall tablet and kiosk

Many people use the app on a tablet mounted on the wall. For this there are a number of settings under **Other**:

- **Display:** keep awake, dim to a specific brightness after an adjustable time, return to the start page after a pause without touch input.
- **Display options:** show, hide or make the status bar (and on Android the navigation bar) transparent, color of the status bar, fixed orientation, zoom set separately for portrait and landscape, allow or block zooming and scrolling.
- **Reload** on rotation, when returning to the app, or with a two-finger double tap. The web cache is also cleared in the process.
- **Door intercom:** if a page asks for microphone or camera, such as an intercom or doorbell widget, the app grants access. A doorbell tone also plays on a display that nobody has touched.
- **Camera images:** an HTTPS page may show images and frames delivered over HTTP, as many cameras do.
- **Protection:** Face ID, fingerprint or code for starting the app, or only for the settings, so that nobody can change the connection at the wall tablet.

## The settings at a glance

You open the settings with a **three-finger tap** on the interface, on first start via the welcome page, or from the visualization with the command `openSettings`. They are divided into five sections. At the top you select the **project** they apply to. Via the menu next to it you create new projects and export or import the settings; via the pencil you rename a project.

<img src="media/iobroker-visu-app-einstellungen.webp" width="900" alt="Einstellungen der ioBroker Visu App: Fernzugriff über ioBroker Pro, Design und Gerätename, Verhalten der Ansicht, Telemetrie an ioBroker und Hinzufügen eines Matter-Geräts" />

| Area            | What is configured there                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Local**       | Direct connection on your own network: QR code, address with port, user name and password.                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Remote**      | Connection from outside via ioBroker.pro (subscription or trial account) or your own cloud; **Check connection** tests the access data immediately. Under **WLAN SSIDs**, enter the names of your home WLANs: there the app uses the local connection, everywhere else the cloud. Without a WLAN list, the app checks whether the local address responds. An active VPN is detected by the app, which can then switch to the local connection.                                                      |
| **Application** | Which visualization the app opens (vis-2, Devices, Aura, 3D Home, a custom address and others), for vis-2 the project, the instance ID for `vis.0.control` and an optional URL addition, for example for a start view. Below that, the app shows the address it builds from these.                                                                                                                                                                                                                  |
| **Other**       | Design (light, dark or system default), language, device name, protection of app start via Face ID or code, and the behavior of the view: zooming, scrolling, reloading by pulling down, orientation and hiding the home indicator. Under **Telemetry** the app reports battery level, location, brightness and device name to ioBroker; under **Network** there are VPN detection and self-signed certificates.                                                                                    |
| **Matter**      | Adding Matter devices to ioBroker: select the instance of the Matter adapter, then scan the device's code or enter the pairing code by hand. An iPhone uses Apple's Matter pairing for this, Android uses that of Google Play services. A new or reset device is added via its QR code or pairing code. If it is already connected to Google Home or Apple Home, enter the setup code from their sharing mode (multi-admin). The connection to the installation runs via your ioBroker.pro account. |

## Access from home and on the go

Within your own network, the app connects directly to the ioBroker server. This is free and requires no registration.

From outside, the connection runs via the cloud. For this, neither a port needs to be opened on the router nor a fixed address set up. The app switches between local and cloud by itself, and it renews the sign-in in the background: even after waking from standby, the interface is back without signing in again. Required are the **cloud** adapter and the Pro version of the [remote access license](/docs/licenses/cloud.md) on ioBroker.pro. How to set up remote access is described under [Visualisations via the cloud](/docs/cloud/viz.md).

## Android app only

### Widgets on the home screen

Individual states can be operated directly from the home screen without opening the app:

- **Switch widget:** switches a state on and off or sends a fixed value, with its own colours and icons for on and off.
- **Value widget:** shows a number with a unit, as a half circle or as a bar. If the state has limits, there is a slider, otherwise an input field, including for decimal places.
- **Value lists** such as fan levels or the mode of a thermostat open a selection with the plain-text labels of your installation, for example "Level 2".

The widgets update via push or at adjustable intervals.

Each project can also be placed on the home screen as its own **app shortcut** and started directly.

### The device as a service for ioBroker

An Android device can not only display, but also offer services to ioBroker itself. All of the following functions can be switched off individually (**Settings** → **Other**) and apply to the device, not to a project.

**Controllable like Fully Kiosk Browser.** The device answers the REST interface of Fully Kiosk Browser (default port 2323, with password). The adapter [fullybrowser](/adapters/fullybrowser) therefore controls it without changes, and Music Assistant can use it as a "Fully Kiosk Browser" player. Supported are, among others:

- screen on and off, screensaver, brightness,
- load a page, load the start page, reload, clear cache and cookies, display text,
- play sounds, text-to-speech, volume, vibration,
- bring the app to the front, restart, quit, or start another app,
- a photo from the front camera and motion detection,
- `deviceInfo` with the fields of Fully, supplemented by ambient light, proximity sensor and volume.

Unsupported commands such as the kiosk lock reply with "Not supported". Via the proximity sensor, the device wakes the screen as soon as someone stands in front of it.

**Motion detection and MQTT.** The front camera detects motion and, if desired, wakes the display. The sensitivity is adjustable, light switched on or off in the room does not count as motion, and a room getting darker is reported. As an MQTT client on the broker of the fullybrowser adapter, the device sends its `deviceInfo` every 45 seconds, along with events: screen on and off, screensaver, foreground and background, power supply plugged in or unplugged, battery level, `onMotion` and `onDarkness`.

**AirPlay speaker.** The device appears as an AirPlay receiver for iPhone, iPad, Mac and Music Assistant. The sound comes from the built-in speaker, via cable, or via a paired Bluetooth speaker. This turns a wall tablet into a bridge from AirPlay to Bluetooth. Several players of Music Assistant play in sync.

**Sendspin player.** For Sendspin, Music Assistant's own protocol, the device works as an encrypted, synchronous player. Pairing is done via a token from the settings; if desired, only paired servers are allowed.

**Bluetooth receiver for ioBroker.ble.** The device searches for Bluetooth LE sensors in its vicinity, such as thermometers with pvvx or ATC firmware, BTHome devices such as the Shelly BLU, or Xiaomi sensors, and passes the data on to the [ble](/adapters/ble) adapter. In this way, a phone or wall tablet supplements the sensors that the ioBroker server itself does not receive. This only works with a local connection via the web adapter, never via the cloud, and no port is opened on the device for it. In "sensors only" mode, Android keeps searching even with the screen switched off. ioBroker.ble in a version after 1.0.0 is required.

### diagnosis

- **Diagnostic log:** When switched on, it records connection decisions, loading errors, rejected certificates, REST commands and the console of the visualisation. Share it via the share menu, for example for an issue; passwords, tokens and keys are redacted in it.
- **Clear web cache:** This happens automatically once after every app update, so that no outdated files of a visualisation remain stuck.
- **Clear error messages** instead of a blank page, for example for an expired or untrusted certificate, with a hint on the solution.

## Frequently asked questions

**How do I open the settings once the user interface is running?**
Tap the screen with three fingers at the same time. In vis-2 you can also create a button for this, which sends the command `openSettings` to the app.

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
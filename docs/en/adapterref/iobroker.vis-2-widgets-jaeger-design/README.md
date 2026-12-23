---
chapters: {"pages":{"en/adapterref/iobroker.vis-2-widgets-jaeger-design/README.md":{"title":{"en":"Special Jaeger Design widgets for ioBroker.vis 2.0"},"content":"en/adapterref/iobroker.vis-2-widgets-jaeger-design/README.md"},"en/adapterref/iobroker.vis-2-widgets-jaeger-design/docs/README_de.md":{"title":{"en":"Special Jaeger Design widgets for ioBroker.vis 2.0"},"content":"en/adapterref/iobroker.vis-2-widgets-jaeger-design/docs/README_de.md"}}}
---
![Logo](admin/vis-2-widgets-jaeger-design.png)
# Special Jaeger Design widgets for ioBroker.vis 2.0

![Number of Installations](http://iobroker.live/badges/vis-2-widgets-jaeger-design-installed.svg) ![Number of Installations](http://iobroker.live/badges/vis-2-widgets-jaeger-design-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.vis-2-widgets-jaeger-design.svg)](https://www.npmjs.com/package/iobroker.vis-2-widgets-jaeger-design)
[![Downloads](https://img.shields.io/npm/dm/iobroker.vis-2-widgets-jaeger-design.svg)](https://www.npmjs.com/package/iobroker.vis-2-widgets-jaeger-design)

![youtube](img/youtube.jpg)

You can find videos how to use the widgets [here](https://www.youtube.com/playlist?list=PLddhldeLVrtl5Bhj6AAbkLabuIuyV0bVe) (in german).

Videos wie die Widgets benutzt werden können, kann man [hier](https://www.youtube.com/playlist?list=PLddhldeLVrtl5Bhj6AAbkLabuIuyV0bVe) finden.

Für deutsche Version sehe [hier](/#/docs/adapterref/iobroker.vis-2-widgets-jaeger-design/docs/README_de.md)

## License required
Please note that there is no free version of this adapter. A license must be purchased to use these widgets (current price: €50 incl. VAT).  
However, you can install them and try them out in the editor for free.

## Overview of Creating a Smart Home Interface with the "VIS-2 JAEGER Design Adapter"

### Requirements
- An ioBroker system
- The JAEGER Design Adapter (approx. €50)
- Basic knowledge of using ioBroker

### Introduction
The JAEGER Design Adapter is based on the vis-2 adapter and allows you to create an interface using click and drop. Various widgets can be added and customized to control smart home devices.

### Basic Structure of the Interface
The interface consists of several areas:
- **Main Menu**: On the left, there is a column with main menu items, which can be easily created.
- **Status Bar**: At the top, you can add various important status indicators.
- **Middle Area**: Here, scenes, actions, and notifications can be displayed. The right side is freely configurable and can show information such as security, weather, home appliances, and energy consumption.
  ![iobroker Schnittstellen1](https://github.com/user-attachments/assets/d0323e58-ba6e-455c-8a06-81f9acda9ef9)

### Lighting
In the main menu, different floors can be selected. The floor plan of the ground floor shows all lights represented by icons. Some icons can only be switched on or off, while others are dimmable. By pressing and holding an icon, a pop-up window opens with a slider for adjusting brightness.
![iobroker-jaeger-design-beleuchtung](https://github.com/user-attachments/assets/7e4a4ee9-b1b4-4ab1-88cb-eddf0a1fc707)
Lighting scenes on the right side can be easily accessed, and lighting settings can also be saved:
![iobroker-jaeger-design-beleuchtung_szenen_speichern](https://github.com/user-attachments/assets/d9099048-0d26-4cfb-9b74-04a36b07131b)

### Blinds
In the "Blinds" menu, you can see the shading status. Icons indicate the position of the blinds, and clicking on an icon opens a pop-up window for adjusting the height and slat angle.
![Beschattung-iobroker-smarthome](https://github.com/user-attachments/assets/a808b0c2-0e84-4586-b482-3d63b49e4706)

### Energy
In the "Energy" menu, you can see the room temperatures in each room. Icons display the actual and target temperatures as well as the status of the heating and windows. By clicking on an icon, a pop-up window opens to change the target temperatures and control other actions such as air conditioning or warm air systems.
![iobroker-jaeger-design-raumtemperatur_ueberblick](https://github.com/user-attachments/assets/b34ab5bb-e05a-438f-b0d6-649a34d1dfde)

![iobroker-jaeger-design-raumtemperatur](https://github.com/user-attachments/assets/282f5f01-827c-4976-8cbc-78084f076ac1)

### Security
In the "Security" menu, the status of the windows can be viewed. Open windows are shown in red.
![iobroker-jaeger-design-sicherheit](https://github.com/user-attachments/assets/9e0234ac-aa0a-4811-b971-ac33237502f5)

### Additional Features
You can also create freely defined interfaces, such as the consumption display of the "consumption" adapter or the display of Nightscout for diabetes. In the "Settings" menu, various settings can be made.
![iobroker-jaeger-design-energieueberwachung](https://github.com/user-attachments/assets/92e09c5f-88d9-48b3-b97f-0401a8839946)

![iobroker-jaeger-design-diabetes](https://github.com/user-attachments/assets/39d0a043-6025-4f9d-96f4-e8c9bd2245bd)

![iobroker-jaeger-design-einstellungen](https://github.com/user-attachments/assets/bff91b52-c04e-4482-9dd8-e17a9a7c762c)

### YouTube Tutorials
For detailed instructions and more information, it is recommended to watch the linked YouTube tutorials.

## The widgets

The adapter adds nine widgets to the vis-2 palette, in the set **Jaeger design**. Hovering over a widget in the palette shows a short description under its preview.

All widgets share one color theme. Only the layout widget carries the complete theme; every other widget either picks its colors up from it (*Palette → From widget*) or defines its own. Five themes are built in: `green`, `blue`, `green-dark`, `blue-dark` and `aurora` (night blue with mint).

### Layout

![Layout widget](src-widgets/public/img/prev_layout.png)

The frame around everything else. It renders the complete interface: the main menu on the left, the status bar at the top, the floor selector, the home page with its scenes and actions, the freely configurable right column and — on a phone or a tablet — a swipeable drawer instead of the menu column.

It has a single attribute, **Settings**, which opens the editor in which the whole interface is described: menu entries, floors and their views, scenes, actions, info groups and the colors. Use exactly one layout widget per view; by default it fills the view completely.

### State

![State widget](src-widgets/public/img/prev_state.png)

A square icon button for one object — the building block of the floor plans. A click toggles the value; with *Write specific value* a fixed value is written instead, and *Indicate if value is set* highlights the button while that value is active.

- **Number of values** — several values, each with its own icon, color, background color and tooltip.
- **Show control dialog** — instead of toggling, a dialog with all values opens.
- **No control** — display only, the button cannot be pressed.
- **Ask for confirmation**, with a text of your own, before anything is written.
- An optional caption above or below the icon.

### Dimmer

![Dimmer widget](src-widgets/public/img/prev_dimmer.png)

Brightness control for a dimmable light. The widget itself shows the current level as a vertical bar; pressing and holding it (*Press duration*) opens the popup with the slider, split into the configured number of **sections**.

- **Memory buttons** — buttons for fixed brightness values below the slider, each with its own icon and text. The value either comes from an object or is written directly.
- **Object ID for ON/OFF** and **Value by ON** for lights whose on/off switch is a separate object.
- Optionally show the value in the widget, rotate the icon, and close the popup after setting.

### Shutter

![Shutter widget](src-widgets/public/img/prev_shutter.png)

The same idea for roller shutters and blinds. The icon shows the current position, with a shutter, blinds or shadow icon set. **Shadow shutter ID** adds a second object for the slat angle, so height and slats are set in the same popup.

Since actuators disagree about what 0 % means, the value and the display can be inverted independently of each other — separately for the height and for the slats. Memory buttons store height and slat angle together.

### Thermostat

![Thermostat widget](src-widgets/public/img/prev_thermostat.png)

The target temperature as a dial. The dialog puts the actual temperature, the humidity and the valve position next to the target value and offers minus/plus buttons and a slider. Minimum, maximum, step and unit are configurable, and a comma can be used as the decimal separator.

Below that there is room for additional **Buttons** — boost, away, air conditioning, whatever the heating offers. Each one has its own object, value, icon, label and style.

### Scene

![Scene widget](src-widgets/public/img/prev_scene.png)

A wide button with a title and a subtitle that starts a scene of the `scenes` adapter or simply writes a value. **Save** adds a second button on the right (the gear in the picture): it stores the current states of all members back into the scene.

Further options: no active state, write `false` instead of `true`, ask for confirmation with a text of your own, and show the time of the last change.

### Cameras

![Cameras widget](src-widgets/public/img/prev_cameras.png)

A card with a grid of camera images. Each camera comes either from the `cameras` adapter or from a free URL, which can be read from an object as well, and has its own refresh interval.

*Allow full screen* opens a single camera large, with a separate URL and refresh interval for the full-screen picture — so the thumbnails can stay small. "Show more" links to another widget or another page.

### Actual news

![News widget](src-widgets/public/img/prev_news.png)

A card with an RSS feed: image, headline and teaser per entry, scrollable. The feed URL is entered directly or read from an object, so it can be switched at runtime. The update interval is configurable, and "More" links to a widget or a page.

### Player

![Player widget](src-widgets/public/img/prev_player.png)

A media player card: title, artist, cover, play/pause, previous/next, shuffle, mute, a volume slider and the elapsed/total time bar. Every element is bound to its own object, so the widget works with any player adapter — Sonos, Squeezebox, Alexa and so on. Elements whose object is left empty are not shown.

## About the JAEGER design
The JAEGER design was developed by Dr.-Ing. Marc Jäger, [JAEGER Wohn- & Gebäudeintelligenz](https://www.jwgi.de/), an engineering office for electrical planning and smart home system integration. Examples from real projects and the latest changes (in German):

- [Smart home visualisation in JAEGER design](https://www.jwgi.de/systemintegration/visualisierung/)
- [What's new in the vis-2 widgets](https://www.jwgi.de/wissen/jaeger-design-iobroker-vis-2-widgets-neuerungen/)

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
## Changelog
### **WORK IN PROGRESS**
* (bluefox) Corrected the license type in io-package.json to "paid": the widgets always require a license (https://github.com/ioBroker/ioBroker.vis-2-widgets-jaeger-design/issues/154)

### 1.5.11 (2026-12-19)
* (bluefox) A menu item can hide the title of its page ("Hide title"): https://github.com/ioBroker/ioBroker.vis-2-widgets-jaeger-design/issues/149
* (bluefox) Added the font sizes of the page title and subtitle to the layout settings. The labels of the other sizes now say what they change: the title and subtitle of scenes and actions, and the values of thermostat and dimmer
* (bluefox) The icon ratio of the layout settings works with the built-in themes too

### 1.5.10 (2026-12-01)
* (bluefox) "Show info" of floors and pages works again when the info is switched off on the home page: https://github.com/ioBroker/ioBroker.vis-2-widgets-jaeger-design/issues/150

### 1.5.9 (2026-11-11)
* (bluefox) Info entries can show a symbol in front of the name or instead of it

### 1.5.8 (2026-11-10)
* (bluefox) The background of a floor or page view now reaches to the end when the view is scrolled
* (bluefox) Scenes and actions with "No active state" are shown pressed for a moment after a click
* (bluefox) Redesigned the layout editor: grouped navigation, lists with search, drag & drop, duplicate and delete, fields in cards, theme previews, undo/redo (Ctrl+Z/Ctrl+Y) and animated icons
* (bluefox) Added the dark theme "Aurora" (night blue with mint)
* (bluefox) Dark themes: popovers of dimmer and shutter, the thermostat mode menu and the player sliders take the theme colors; a custom theme with a dark background is detected as dark

### 1.5.7 (2026-11-04)
* (bluefox) Copying a submenu gives its items new IDs, so the copied pages no longer take the settings (e.g., included or excluded scenes) of the original pages
* (bluefox) Menu items with the same ID are repaired when the layout settings are opened or imported from JSON

Older changes can be found in CHANGELOG_OLD.md

## License
Copyright (c) 2022-2026 bluefox <dogafox@gmail.com>
All rights reserved.

This is a commercial adapter. Use requires a license, see https://www.iobroker.com/productoverview.
The full license text can be found in the [LICENSE](https://github.com/ioBroker/ioBroker.vis-2-widgets-jaeger-design/blob/master/LICENSE) file.
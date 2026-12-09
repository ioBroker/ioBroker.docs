---
title: vis-2
lastChanged: 05.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/viz/vis-2.md
hash: Ke9jEI/WOi1PDnpQOdL6X4PFA4X6+NbP9eOlXL6o0pA=
---
# vis-2

**vis-2** is the visualization for ioBroker: an interface you assemble yourself from building blocks, without programming. It is the successor to [vis](/docs/viz/vis.md) and the right choice for every new project.

<img src="media/vis2_cockpit.webp" width="900" alt="Ein Energie-Cockpit in vis-2 mit Energiefluss, Hausspeicher, Autarkie, Wärmepumpe, dynamischem Strompreis und PV-Leistung" />

What sets it apart from the other interfaces: vis-2 builds nothing on its own. The [Devices adapter](/docs/viz/devices.md) and [Lovelace](/docs/viz/lovelace.md) generate their pages from the devices and categories; here you determine every tile yourself. That takes some time and is the only way if the interface is to look exactly as you imagine it. A wall tablet in the hallway, a floor plan with live values, a camera overview or a page for the phone: with the same building blocks, each time something entirely different emerges.

<img src="media/vis2_beispiele.webp" width="900" alt="Vier Beispielseiten: Startseite in Glasoptik, Familienseite mit Karte und Uhr, Kameraübersicht und Grundriss mit Live-Werten" />

Ready-made examples to try out are available at <https://iobroker.click>. How to bring such an example into your own system is described under [Import demo project](/docs/viz/vis-2-demo-import.md).

?> All images on this page come from vis-2 2.20.5 in the theme **Modern Dark**, with the widget sets that vis-2 itself ships with, and some of the common widget adapters.

## License

vis-2 is the only part of ioBroker that requires a license. The source code is under CC BY-NC, which must be confirmed during installation, and in addition the adapter requires a license. There are three versions:

| License        | For whom                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------ |
| **Community**  | Private, free of charge. An account at [iobroker.net](https://iobroker.net) is sufficient. |
| **Offline**    | Private, for a small fee.                                                                  |
| **Commercial** | Commercial use and passing on to customers.                                                |

!> The **Community license is checked online when the adapter starts**. At exactly that moment the system must be connected to the internet. If you do not want or cannot do that, use the offline license; it does without the check. Details and prices under [Adapter licenses](/docs/licenses/adapter.md) and in the [product overview](/productoverview).

## installation

The adapter is called [`vis-2`](/adapters/vis-2). It requires the [web adapter](/adapters/web) and runs as a **singleton**: only one instance can exist.

After that there are two addresses:

|                   | address                                 |
| ----------------- | --------------------------------------- |
| Display (runtime) | `http://<server>:8082/vis-2/index.html` |
| editor            | `http://<server>:8082/vis-2/edit.html`  |

A specific project and a specific page are reached via `index.html?Projekt#Seitenname`. Both addresses are also listed as a link in the **Instances** tab.

?> On the phone or tablet, the display can be placed on the home screen as a shortcut via the browser's menu. It then opens exactly the project and the page from which it was created, and looks almost like a dedicated app.

### Update to 2.20

Since the end of November 2026, vis-2 2.20 is also available in the `stable`. Before updating, three things are important:

- **Update widget sets as well.** vis-2 2.20 runs on React 19. Widget sets that are still built for an older React are not loaded by vis-2. It skips them and names them in a dialog. Therefore update the widget sets **together with vis-2**. The current versions of the common sets, such as material, energy, inventwo, gauges, collection and jsontemplate, in turn require vis-2 from 2.20 onward. More on this under [Widget sets](/docs/viz/widgetsets.md).
- **vis-inventwo.** The old vis-1 widgets from vis-inventwo ("i-vis-...") no longer run in vis-2. Anyone still using them should switch to [vis-2-widgets-inventwo](/docs/viz/widgets-inventwo.md).
- **At least 2.20.13.** With 2.20.9 the editor stayed black for some users. If you have this, simply keep updating.

If you have your own scripts in the HTML of the widgets "HTML", "HTML navigation" or "Link": they run again on every value change, as in vis 1. If you start a timer in them, you must stop the previous one yourself.

## The editor

<img src="media/vis2_editor.webp" width="900" alt="Der Editor von vis-2 mit Werkzeugleiste, Palette, Arbeitsfläche, Attributen und Assistent, die Bereiche sind mit 1 bis 5 nummeriert" />

The editor is divided into five areas:

|       | Area           | Contents                                                                                                                                                                  |
| ----- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | **Toolbar**    | New page, **Devices**, page list, cut and paste, undo and redo, aligning several widgets, preview, and on the right **Settings**, **Projects**, **Objects** and **Files** |
| **2** | **Palette**    | all available widgets, grouped by widget set, with a search field                                                                                                         |
| **3** | **Work area**  | the open pages as tabs                                                                                                                                                    |
| **4** | **Attributes** | the settings of the selected element, with the tabs **Page**, **Section**, **Widget**, **CSS** and **Scripts**                                                            |
| **5** | **assistant**  | the [AI assistant](#der-ki-assistent), which builds and changes pages on request                                                                                          |

The palette and attributes are opened via the two icons to the left and right of the page tabs. If the window is narrow, or the configured resolution of the page does not fit between the side bars, they open as a floating bar above the work area, and only one of the two at a time. On a wide screen or for a page without a fixed resolution, they stand side by side.

The **Change color theme** icon at the top right switches between the themes, including **Modern Dark** and **Modern Light**. The choice applies to this browser, and the widgets from the Relative and Absolute sets take their colors from it.

?> **In vis-2 a view is called a "page".** In vis 1 the same thing was called "View" or "Ansicht", and many instructions on the web still use that wording. What is meant is always the same thing: a screen page full of widgets.

## Pages

A project consists of several pages. Each page has its own settings under **Attributes → Page**, grouped by purpose:

- **CSS general**, **CSS background** and **CSS font and text** for the appearance,
- **Options** for the behavior,
- **Navigation** and **Application bar** for the menu,
- **Responsive settings** for the behavior on narrow screens.

### Navigation

Instead of linking each page by hand, you include them in the **Navigation**. vis-2 builds from this a side bar with title, icon and order, and optionally an application bar at the top edge. This is the quickest way to an interface that can be operated on the phone.

<img src="media/vis2_navigation.webp" width="900" alt="Links eine Seite mit Navigationsmenü und Anwendungsleiste, rechts die Einstellungen der Gruppe Navigation" />

Some settings worth knowing:

- **Entry only when state**: The menu entry appears only as long as a data point meets a condition, for example a "Guests" page only in guest mode.
- **Show way back**: The application bar gets a back arrow.
- **Height of the application bar**: between 24 and 120 pixels, per page or for the whole project.

The menu can carry its own logo. If not all entries fit into it, a **More** button collects the rest.

How the menu looks can be set for all pages at once under **Settings → Navigation menu**. A page may still say something different; anything it leaves empty comes from the project settings.

If you build your own buttons instead of the menu, you can highlight the entry of the page currently open: every widget that leads to a page carries the CSS class `vis-nav-active` as long as that page is displayed.

```css
.vis-nav-active button {
    border: 1px solid #0d72b8;
}
```

### Which page appears first

Each page can be assigned a **resolution** and a **Default** checkbox can be set. If `index.html` is called without a page name, vis-2 opens the page that best fits the screen. This way you can build two pages "Portrait" and "Landscape" and switch between them when the phone is rotated. If only one single page has the checkbox, that page is always opened.

The resolution is only an auxiliary line in the editor. In the running display it is invisible, and widgets outside of it are still shown.

?> The widget **basic → Screen Resolution** shows the actual screen size and the default page that matches it. It is very useful during setup; afterwards you remove it from the page again.

## Widgets

A widget is dragged from the palette onto the page and gets its data points assigned under **Attributes → Widget**. Which building blocks are available depends on which widget sets are installed. vis-2 ships five of them, all others are separate adapters, see [Widget sets](/docs/viz/widgetsets.md).

<img src="media/vis2_palette.webp" width="240" alt="Die Palette mit dem aufgeklappten Satz Relativ: Schalter, Dimmer, Thermostat, Rollladen, Kamera und weitere Geräte" />
<img src="media/vis2_attribute.webp" width="297" alt="Die Attribute eines Dimmers mit Objekt-ID, Rückmeldung, Minimum, Maximum und Name" />

For the devices of a house, vis-2 brings two of its own sets, **Relative** and **Absolute**. Both contain the same 27 devices, from switch, dimmer, thermostat, shutter and lock to camera, in the same style and with the colors of the theme:

- **Relative** is a tile that fills its field in a section. This is the set for pages that should adapt to any screen.
- **Absolute** is as large as you draw it. On a floor plan it becomes a small round marker with symbol and value that glows in the color of its state.

When you select the data point of a device, the widget takes over what the object already knows: name, unit, limits and the symbol of the channel. You don't have to type any of it.

Since November 2026, vis-2 also ships the widgets **Energy flow** and **Status counter**, plus the **Person** sensor for presence detection.

The classic sets from vis 1 can also be used. There, however, they look as they did in vis 1 and do not follow the theme of vis-2.

### Web components of other adapters

Some adapters bring **web components**: ready-made building blocks that work equally in vis-2, vis 1, in the [Devices adapter](/docs/viz/devices.md) and in Aura. vis-2 shows them in the palette like any other widget. Examples are the energy flow diagram of flow, livestream and snapshot of cameras, the chat and live view of the voice satellites of [assistant](/docs/cloud/voice.md), and the microphone of voice, which listens for the wake word. An overview with pictures is available in the forum thread [Web components in Aura](https://forum.iobroker.net/topic/85793).

?> Widgets from adapters installed on a host other than vis-2 are available from js-controller 8.

### Adding devices at once

On a page with sections, the **Devices** button in the toolbar opens a wizard: **Add devices to the page**. In four steps (scope, check devices, layout, summary) you select devices by room or trade, and vis-2 creates the matching tiles for them. This requires the devices to be known as such, most easily via the [Devices adapter](/docs/viz/devices.md).

### Position: fixed or flowing

By default a widget sits at fixed coordinates. This is right for a floor plan or a wall tablet whose screen never changes.

For an interface that should work on tablet and phone at the same time, instead structure the page into **sections**. The widgets within them arrange themselves automatically, and on a narrow screen the sections run one below the other. This is the simpler way than two pages with fixed coordinates. Setting the position of a single widget to **relative** has the same effect.

<img src="media/vis2_responsiv.webp" width="900" alt="Dieselbe Seite mit Abschnitten links am Bildschirm in drei Spalten und rechts auf dem Telefon untereinander" />

A section can also consist of just a heading, to structure a page. Sections can be copied and exported, and whole pages can be exported directly from the toolbar and read in again. Each theme may also have its own background, for example a light one for Modern Light and a dark one for Modern Dark.

## Bindings

Almost every widget has a field for the object ID. Beyond that, **every** attribute can be bound to a data point: simply write `{objekt.id}` into the field, for example `{hm-rpc.0.OEQ1880105.4.ACTUAL_TEMPERATURE}`. The small chain symbol in front of an attribute shows that it can be bound.

With several values and a formula, even more is possible:

```
{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;h*w}
```

The name comes before the colon and is the name under which the value appears in the formula. The last section is the formula itself, in which every JavaScript function of the browser is allowed.

!> **All values arrive as strings.** If you calculate, wrap them in `parseFloat()`, otherwise vis-2 joins the numbers together instead of adding them.

```
{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;Math.max(20, Math.sqrt(Math.pow(parseFloat(h), 2) + Math.pow(parseFloat(w), 2)))}
```

A value in quotation marks, such as JSON from iCal or MQTT like
`{"connected":true}`, arrives in the formula as the object it is.

Two subtleties: A colon **inside** a formula is written as `::`,
because the single character separates the names. And a CSS specification such as
`{style: value}` would be read as a binding; it therefore belongs in double
brackets, `{{style: value}}`.

Besides data points, there are built-in names:

| name           | Value                                                                                  |
| -------------- | -------------------------------------------------------------------------------------- |
| `username`     | the logged-in user                                                                     |
| `view`         | name of the current page                                                               |
| `wid`, `wname` | ID and name of the widget                                                              |
| `widget`       | all data of the widget, only in the formula part, for example `{a:a;widget.data.name}` |
| `widgetOid`    | the object ID of the widget, for example `{t:widgetOid.val;t}`                         |
| `language`     | the set language                                                                       |
| `instance`     | the ID of this browser                                                                 |
| `login`        | whether a login is required                                                            |
| `local_*`      | a variable that applies only in this browser and is not written back to ioBroker       |

## Filter

Every widget has a field **filter**. If you enter a term there, for example
`licht`, the page with the widget `filter - dropdown` can be limited to this group.
This way, many widgets fit on one page without all of them being visible at the same time.

<img src="media/vis2_filter.webp" width="800" alt="Ein Grundriss mit Filterleiste am unteren Rand: Alle, Licht, Fenster, Bewegung, Waschen und Heizung, aktiv ist Licht" />

The entries carry the CSS class `vis-filter-item`, the active one additionally
`vis-filter-item-active`:

```css
/* Knöpfe, waagerecht oder senkrecht */
.vis-filter-item-active {
    background-color: #ff0000;
}

/* Einträge des Klappfelds */
.vis-filter-item-active.Mui-selected {
    background-color: #ff0000;
}
```

Two things to be aware of: A color that is set in the widget itself
is applied as an inline style and cannot be overridden by the project CSS;
if you want to color via CSS, leave it empty. And the entries of a collapsible field
are drawn outside the widget, so they can only be addressed generally,
not via the ID of an individual widget. The buttons, on the other hand, belong to the
widget and can be addressed specifically.

## The AI assistant

Since version 2.20, the editor has an assistant to which you describe in your own words
what should be on the page. It looks at the data points, builds the page
and opens it. If it was not what you wanted, one keystroke undoes everything.

<img src="media/vis2_assistent.webp" width="382" alt="Der Assistent mit Modellauswahl und Vorschlägen wie Bau eine Seite für die Küche mit Licht, Rollladen und Temperatur" />

Typical requests:

- "Build a page for the kitchen with light, roller shutter and temperature."
- "Add the outside temperature to this page."
- "Which data points on this page are not being logged?"

For it to work, vis-2 needs access to a language model. It is configured
in the instance settings on the **AI assistant** tab: a key for OpenAI, Anthropic, Gemini or DeepSeek, or the address of
your own OpenAI-compatible service, such as a local model. The
**maximum response length** is also set there; for a whole page in one go, it may be generous.

!> What the assistant sees, that is, the page and the names and values of the
data points, is sent to the chosen provider. If you do not want that, enter a local model as your own service. Requests
cost money with the provider, depending on the model.

## Control from outside

vis-2 creates three data points with which a running display can be controlled remotely:

| State                      | Contents                                                      |
| -------------------------- | ------------------------------------------------------------- |
| `vis-2.0.control.instance` | the ID of the browser, or `FFFFFFFF` for all                  |
| `vis-2.0.control.data`     | the parameter of the command                                  |
| `vis-2.0.control.command`  | the command. **Write this one last**, it triggers the action. |

Commands: `changeView` (switch to another page, optionally
`projekt/seite`), `refresh` or `reload`, `alert`
(`Meldung;Titel;Symbol`), `dialog` and `dialogClose`, `popup` (opens an
address in a new window) and `playSound`.

More briefly, as JSON in a single write operation:

```js
setState('vis-2.0.control.command', JSON.stringify({ instance: '*', command: 'refresh', data: '' }));
```

!> The object must be written as a **string**, that is, with
`JSON.stringify()`. An object without `val` causes `setState()` in the
JavaScript adapter to treat it as the entire state instead of its value, and the command
never arrives.

Conversely, vis-2 reports a page change back: `control.command` then
shows `changedView` and `control.data` shows `projekt/seite`, each with `ack=true`.
You can react to this in a script.

?> `playSound` only works after the user has tapped the page at least
once. This is a browser rule, not a vis-2 bug. On a wall tablet that only displays, there is therefore no sound.

## right

For each ioBroker user, **read** and **write** permissions can be assigned separately, at three levels:

- **Project**: read means the user may open the display; write means they may use the editor.
- **Page**: the same for individual pages.
- **Widget**: without read permission the widget is not drawn in the display, without write permission not in the editor.

<img src="media/vis2_berechtigungen.webp" width="648" alt="Der Dialog Berechtigungen eines Projekts mit Lesen und Schreiben je Benutzer" />

These are assigned in the project dialog via the person icon next to the project. Only the user `admin` may change them. A newly created user has both rights. If a right is already missing at project level, setting it on a page does not help. Anyone who opens a page without permission ends up in the project selection.

## Settings for operation

<img src="media/vis2_einstellungen.webp" width="448" alt="Die Projekteinstellungen mit Neu laden nach Ruhezustand, dunklem Bildschirm und Zurück zu einer Ansicht ohne Bedienung" />

Under **Settings** are the project settings. For wall tablets, these are the most important:

- **Reload after idle longer than (seconds)**: When a tablet's screen turns off, the browser pauses the page. On waking, it would otherwise process every missed change and be sluggish for many seconds. With this setting, the display reloads instead and reads the values once. Minimum 30 seconds; empty or 0 means never, which is the default. vis-2 waits for the server to respond before reloading, so that a device without Wi-Fi does not end up on an error page.
- **Return to a view without operation**: A page and a number of seconds. If nobody has operated the display for that long, it opens this page again. A wall-mounted panel thus returns to the start page by itself. Every key press, click or touch restarts the timer, a mere mouse movement does not.
- **Dark screen for reconnecting**: so that a tablet in the bedroom does not suddenly light up at night. Applies only to reconnecting, not to the initial setup.
- **Reload all browsers on project change**: After saving in the editor, all displays fetch the new version.

All settings take effect only in the display. The editor never reloads by itself.

## Where the project is located

A project is a single file in the file storage of ioBroker: `vis-2.0/<Projekt>/vis-views.json`, alongside the uploaded images and the project's own stylesheet. Under **Projects** a project can be created, renamed, exported as a ZIP and imported again. Export is the simplest way to move an interface to another system.

<img src="media/vis2_projekte.webp" width="448" alt="Der Dialog Projekte mit Knöpfen zum Hinzufügen und Importieren sowie je Projekt Berechtigungen, Export, Bearbeiten und Löschen" />

?> The export belongs in the data backup. An ioBroker backup does include the file storage, but restoring a single project from it is more cumbersome than importing a ZIP file.

## Migrating from vis 1

Both adapters can be operated side by side, they do not interfere with each other. This is also the calmest way: leave the old project in vis, start afresh in vis-2 alongside it, and only switch over once the new interface is complete.

The classic widget sets are available in vis-2, so the familiar building blocks are not missing. An exported project can be imported in the project dialog; how much of it carries over depends on the widgets used. So try it on a copy first, not on the running project.
---
chapters: {"pages":{"en/adapterref/iobroker.vis-2/README.md":{"title":{"en":"Next generation visualization for ioBroker: vis-2"},"content":"en/adapterref/iobroker.vis-2/README.md"},"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md":{"title":{"en":"Standard widgets"},"content":"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md"},"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md":{"title":{"en":"jQui widgets - jQuery UI widgets"},"content":"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md"}}}
---
![Logo](packages/iobroker.vis-2/admin/vis-2.png)
# Next generation visualization for ioBroker: vis-2 

![Number of Installations](http://iobroker.live/badges/vis-2-installed.svg) ![Number of Installations](http://iobroker.live/badges/vis-2-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.vis-2.svg)](https://www.npmjs.com/package/iobroker.vis-2)
[![Downloads](https://img.shields.io/npm/dm/iobroker.vis-2.svg)](https://www.npmjs.com/package/iobroker.vis-2)

[![NPM](https://nodei.co/npm/iobroker.vis-2.png?downloads=true)](https://nodei.co/npm/iobroker.vis-2/)

WEB visualization for ioBroker platform.

## Overview
- [License requirements](#license-requirements)
- [Installation & Documentation](#installation--documentation)
- [Bindings of objects](#bindings-of-objects)
- [Filters](#filters)
- [Control interface](#control-interface)
- [Default view](#default-view)
- [Navigation](#navigation)
- [Permissions System](#permissions-system)
- [Settings](#settings)
- [SVG and curentColor](#svg-and-currentcolor)
- [SVG picture with states](#svg-picture-with-states)

## License requirements
To use this adapter in `ioBroker` you need to accept the source code license of the adapter. The source code of this adapter is available under the CC BY-NC license.

Additionally, you need a license to use the adapter. The following license editions are available on https://iobroker.net/www/pricing 
* **Community-License: Free for private use!**: Get a free license by registering an account on [https://iobroker.net](https://iobroker.net). The license if checked online against the ioBroker license server when the vis-2 adapter is started, so an online connection at this time point is required!
* **Private use Offline-License**: For paying a small support fee, you can get rid of the required online license check on adapter startup. **Only for Private use!**
* **Commercial License**: When using Vis in a commercial environment or selling Vis as a part of ioBroker packages to your customers, this license is for you. License check is also not requiring an online connection.

## Installation & Documentation

![Demo interface](packages/iobroker.vis-2/img/user0.png)
![Demo interface](packages/iobroker.vis-2/img/user7.png)

### Widgets

- [Standard widgets](/#/docs/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md) - the devices of a house, as cards for
  a page with sections (`relative`) and as markers for a floor plan (`absolute`), with a picture of every one
  of them
- [jQui widgets](/#/docs/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md) - the widgets that came over from vis-1

## Bindings of objects
Normally, most of the widgets have ObjectID attribute, and this attribute can be bound with some value of object ID.
But there is another option for how to bind *any* attribute of widget to some ObjectID. 

Just write into attribute `{object.id}` e.g. `{hm-rpc.0.OEQ1880105.4.ACTUAL_TEMPERATURE}` and it will be bound to this object's value. 
If you use the special format, you can even make some simple operations with it, e.g., multiplying or formatting.

The CSS attributes of a view can be bound the same way, e.g. the background color of a view
`{a:javascript.0.alarm;a ? 'red' : 'green'}`.

E.g., to calculate the hypotenuse of a triangle:

`{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;Math.max(20, Math.sqrt(h*h + w*w))}` will be interpreted as function:

```js
value = await (async function () {
    var h = (await getState('javascript.0.myCustom.height')).val;
    var w = (await getState('javascript.0.myCustom.width')).val;
    return Math.max(20, Math.sqrt(h * h + w * w));
})();
```

or 

`{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;h*w}` will simply multiply height with width.

You can use *any* JavaScript (browser) functions. Arguments must be defined with ':', if not, it will be interpreted as formula.

Take care about types. All of them are defined as strings. To be sure, that value will be treated as a number use parseFloat function.

So our Hypotenuse calculation will be:
```
{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;Math.max(20, Math.sqrt(Math.pow(parseFloat(h), 2) + Math.pow(parseFloat(w), 2)))}
```

### Deprecated format
Patten has the following format:

```
{objectID;operation1;operation2;...}
```

The following operations are supported:

- `*` - multiplying. Argument must be in brackets, like "*(4)". In this sample, we multiply the value with 4.
- `+` - add. Argument must be in brackets, like "+(4.5)". In this sample we add to value 4.5.
- `-` - subtract. Argument must be in brackets, like "-(-674.5)". In this sample we subtract from value -674.5.
- `/` - dividing. Argument must be in brackets, like "/(0.5)". In this sample, we divide the value by 0.5.
- `%` - modulo. Argument must be in brackets, like "%(5)". In this sample, we take modulo of 5.
- `round` - round the value.
- `round(N)` - round the value with N places after point, e.g., 34.678;round(1) => 34.7
- `hex` - convert value to hexadecimal value. All letters are lower cased.
- `hex2` - convert value to hexadecimal value. All letters are lower cased. If value less 16, so the leading zero will be added.
- `HEX` - same as hex, but upper-cased.
- `HEX2` - same as hex2, but upper-cased.
- `date` - format date according to given format. Format is the same as in [iobroker.javascript](https://github.com/iobroker/iobroker.javascript/blob/master/README.md#formatdate)
- `min(N)` - if value is less than N, take the N, else value
- `max(M)` - if value is greater than M, take the M, else value
- `sqrt` - square root
- `pow(n)` - power of N.
- `pow` - power of 2.
- `floor` - Math.floor
- `ceil` - Math.ceil
- `json` - operation for getting JSON or object property. E.g., `{id;json(common.name.en)}`
- `random(R)` - Math.random() * R, or just Math.random() if no argument
- `formatValue(decimals)` - format value according to system settings and use decimals
- `date(format)` - format value as date. The format is like: "YYYY-MM-DD hh:mm:ss.sss"
- `momentDate(format, useTodayOrYesterday)` - format value as date using Moment.js. [Approved formats must be entered according to the moment.js library](https://momentjs.com/docs/#/displaying/format/). With `useTodayOrYesterday=true` the `moment.js` format `ddd`/`dddd` are overwritten with today / yesterday
- `array(element1,element2[,element3,element4])` - returns the element of index. e.g.: `{id.ack;array(ack is false,ack is true)}`. A boolean takes the second element when it is true and the first when it is false, so `{id;array(off,on)}` works on a switch
- `states` - the text of the value in `common.states` of the object, e.g. `{hm-rpc.0.ABC.STATE;states}` shows "Open" instead of `1`. A value that is not in the list stays as it is; `states(unknown)` shows the text in brackets instead. A text in several languages is shown in the language of vis. The object is read once when the binding is shown first, until then the binding shows the plain value. Only in this format: in the format with variables (`{v:id;...}`) the formula is JavaScript, which knows nothing of `common.states`

You can use this pattern in any text, like

```
My calculations with {objectID1;operation1;operation2;...} are {objectID2;operation3;operation4;...}
```

or color calculations:

```
#{objectRed;/(100);*(255);HEX2}{objectGreen;HEX2}{objectBlue;HEX2}
```

To show timestamp of an object write `.ts` or `.lc` (for last change) at the end of object id, e.g.:

```
Last change: {objectRed.lc;date(hh:mm)}
```

### Special bindings
There are a number of different internal bindings to provide additional information in views:
* `username` - shows logged-in user
* `view` - name of actual view
* `wname` - widget name
* `widget` - is an object with all data of widget. Can be used only in JS part, like `{a:a;widget.data.name}`
* `widgetOid` - use the OID of the widget to assign the widget's value in the assignment section, like `{t:widgetOid.val;t}`
* `wid` - name of actual widget
* `language` - can be `de`, `en` or `ru`.
* `instance` - browser instance
* `login` - if login required or not (e.g., to show/hide logout button)
* `local_*` - if state name is started from `local_` it will not be reported to ioBroker but will update all widgets, that depends on this state. (Local variable for current browser session)

Note: to use ":" in calculations (e.g., in string formula), use "::" instead.

**Remember** that style definitions will be interpreted as bindings, so use `{{style: value}}` or just

```
{
	style: value
}
```

for that.

## Filters
To visualize on the one view the whole number of widgets, you can use filters to reduce the count of widgets simultaneously shown on the view.
 
Every widget has a field `filter`. If you set it to some value, e.g. `light`, so you can use other widget `(bars - filters, filter - dropdown)` to control which filter is actually active.

The entries of the `filter - dropdown` widget (buttons as well as dropdown items) have the CSS class `vis-filter-item`, and the currently active entries additionally `vis-filter-item-active`, so they can be styled in the project CSS, e.g.:

```css
/* buttons (horizontal / vertical) */
.vis-filter-item-active {
    background-color: #ff0000;
}

/* entries of the dropdown */
.vis-filter-item-active.Mui-selected {
    background-color: #ff0000;
}
```

Two rules are required, because the active entry of the dropdown additionally has the class `Mui-selected`, and its own background color is more specific than `.vis-filter-item-active` alone.

Please note:
* If a color is configured for an entry in the widget itself, it is written as an inline style and cannot be overwritten with the `color` property from the project CSS. Leave the color of the entry empty if you want to set it via CSS.
* The entries of the dropdown are rendered outside the widget (in a popup on page level), so they can only be addressed globally and not with a selector for a single widget, like `#w00001 .vis-filter-item-active`. The buttons are a part of the widget and can be addressed this way.

## Control interface
Vis creates 3 variables:

- `control.instance` - Here the browser instance should be written or `FFFFFFFF` if every browser must be controlled.
- `control.data`     - Parameter for command. See a specific command description.
- `control.command`  - Command name. Write this variable triggering the command. That means before the command will be written, the "instance" and "data" must be prepared with data.

Commands:

* `alert` - show an alert window in the vis-2. "control.data" has the following format "message;title;jquery-icon". Title and jquery-icon are optional. Icon names can be found [here](http://jqueryui.com/themeroller/). To show icon "ui-icon-info" write `Message;;info`.
* `changeView` - switch to desired view. "control.data" must have the name of view. You can specify the project name too as `project/view`. The default project is `main`.
* `refresh` - reload the vis-2, for instance after the project is changed to reload on all browsers.
* `reload` - same as refresh.
* `dialog` - Show dialog window. Dialog must exist on view. One of:

    - `static    - HTML    - Dialog`,
    - `static    - Icon    - Dialog`,
    - `container - HTML    - view in jqui Dialog`,
    - `container - ext cmd - view in jqui Dialog`,
    - `container - Icon    - view in jqui Dialog`,
    - `container - Button  - view in jqui Dialog`.

    `control.data` must have id of dialog widget, e.g. `w00056`.
* `dialogClose`
* `popup` - opens a new browser window. Link must be specified in `control.data`, e.g., http://google.com
* `playSound` - play sound file. The link to file is specified in `control.data`, e.g., http://www.modular-planet.de/fx/marsians/Marsiansrev.mp3.
  You can upload your own file in vis-2 and let it play as for instance `/vis-2.0/main/img/myFile.mp3`.
  **Important** browser cannot play audio till the user has not clicked at least once on the page. It is a browser security policy. [Here](https://github.com/Hugo22O/chrome-autoplay) you can read more.

If the user changes the view or at the start, the variables will be filled by the vis-2 with

- `control.instance`: browser instance and `ack=true`
- `control.data`: project and view name in form `project/view`, e.g. `main/view` (and `ack=true`)
- `control.command`: `changedView` and `ack=true`

You can write the JSON string or Object into `control.command` as `{instance: 'AABBCCDD', command: 'cmd', data: 'ddd'}`. In this case, the instance and data will be taken from the JSON object.

Example for JavaScript adapter:

```js
setState('vis-2.0.control.command', JSON.stringify({ instance: '*', command: 'refresh', data: '' }));
```

Pass the object as a JSON string: `setState()` of the JavaScript adapter takes an object without `val` for the state itself, not for its value, and the command never arrives.

If you write the JSON as a string, ensure that it is parseable, e.g. `{"instance": "*", "command": "refresh", "data": ""}`, note the `"`. 

An AI agent (e.g. pi-agent, or the MCP server with `send_to`) learns all this from vis-2 itself: the message `help`
(`sendTo('vis-2.0', 'help', {}, answer => …)`) answers `{help, commands}` - this interface with the data of every
command, the projects with their views and dialogs, and the browsers that reported their view since the start of the
instance with their IDs.

## Default view
You can define for every view the desired resolution (Menu=>Tools=>Resolution).
This is only the visual border in edit mode to show you the screen size on some specific device. In the real-time mode, it will not be visible and all widgets outside the border will be visible.  

Additionally, you can define if this view must be used as default for this resolution. 

So every time the `index.html` (without `#viewName`) is called, the best suitable for this resolution view will be opened.
If only one view has *"Default"* flag, so this view will be opened independently of screen resolution or orientation.      

E.g., you can create two views "Landscape-Mobile" and "Portrait-Mobile" and these two views will be switched automatically when you change the orientation or screen size.

There is a helper widget "basic - Screen Resolution" that shows actual screen resolution and the best suitable default view for this resolution. 

## Navigation
Every widget that leads to a view - the `Go to view` option of the jQui widgets, `basic - HTML navigation`, … - gets
the CSS class `vis-nav-active` as long as the view it points to is the view that is shown. So the entry of the current
view can be highlighted in the CSS of the project:

```css
.vis-nav-active button {
    border: 1px solid #0d72b8;
}
```

## Permissions System
### Project
In the project management dialog, you can configure `read` and `write` permissions for each ioBroker user.

The `read` flag means that the project is accessible for this user in the Runtime. 
The `write` flag means that the project is accessible for this user in the Edit Mode.

When a new user is created via ioBroker Admin adapter, it will have both permissions by default.

### View
You can also specify which views the user is allowed to access for runtime and edit mode. 
When one of the access rights is not granted on the project level, it does not have any effect to specify them on view level, as the project as a whole will not be accessible.

Note that whenever you try to access a view where the current user has no permission for, the user will see the project selection panel instead.

### Widget
If the user has no `read` permissions, the widget will not be rendered in the runtime. If user has no `write` permissions, the widget
will not be rendered in edit mode.

## Settings
### Reload if sleep longer than
When the screen of a tablet turns off, the browser stops the page. When it wakes up, the page works off every state change it missed and is slow for many seconds. With "Reload if sleep longer than (seconds)" in the project settings, the runtime reloads instead after a sleep that long, and reads the states once. A page in the background counts as asleep too, from when it is shown again.

The time is at least 30 seconds; empty or 0 means never, which is the default. The runtime waits for the server to answer before it reloads, so that a device whose Wi-Fi is not back yet does not end on an error page. The editor never reloads by itself.

### Back to a view without input
In the project settings, under "Back to a view without input", you can choose a view and a number of seconds. When nobody has used the runtime for that long, it opens this view again - e.g. a panel on the wall goes back to its start page by itself. Every key press, click, touch or turn of the mouse wheel starts the time anew; moving the mouse alone does not.

This happens only in the runtime, not in the editor.

### Dark reconnect screen
Sometimes (in the night) it is required to have the dark loading screen. With this option, you can set it.

Notice that these settings are valid only for reconnection and not for the first connecting.

![Dark](packages/iobroker.vis-2/img/dark_screen.png)

## SVG and currentColor
The currentColor keyword in CSS allows elements to inherit the current text color from their parent element.
It can be particularly useful in SVGs (Scalable Vector Graphics) because it allows for more dynamic styling and easier integration with HTML content.

You can use the currentColor keyword in place of a specific color value for any property inside the SVG that accepts a color value.
Here's a simple example with a circle in an SVG:
```xml
<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" fill="currentColor" />
</svg>
```
In this case, if the SVG takes the color of the parent element.
E.g., if it was used in a menu and the menu is red, the circle would be red.

## SVG picture with states
The widget `SVG with states` (set `basic`) shows an SVG picture of your own whose elements follow the values of states,
e.g. the plan of a heating system, a tank or a wind arrow. A new widget starts with an example picture.

Choose the picture and press `Edit` at `Bindings`. In the dialog, click an element in the picture or in the list and add
a binding. A click in the picture finds the smallest part; its groups stand above the bindings. A binding can change:

| Changes      | How                                                                                                                                                                  |
|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Text         | The value with unit and decimal places                                                                                                                               |
| Fill color   | From the color at the minimum of the value to the color at its maximum. If minimum and maximum are the same, the color changes at this limit. The state can also be a color itself (`#ff0000`) |
| Line color   | As the fill color, for the line of the element                                                                                                                       |
| Visibility   | Visible while the state is on, off, or fulfils a condition                                                                                                           |
| Opacity      | The range of the value becomes 0 to 100 %, or the results you enter                                                                                                  |
| Rotation     | The range of the value (0 to 360) becomes an angle (0 to 360°). The element turns around its middle, or around the pivot given in % of its size                      |
| Fill level   | Only the part of the element up to the value is shown, from the bottom or from another side                                                                          |

While a state has no value, the element is pale, hidden or as drawn, and a text shows `–` or your own text. A color is
that of the element itself: if a group is bound, its elements with their own color keep it.

An element is found by its `id`, else by its `title`. One that has neither gets a name made of what it looks like, so it
is found again when a new version of the picture has more elements, but not after it was redrawn. The dialog lists the
bindings whose element is no longer in the picture, to give them another one. Name the elements in the drawing program to
avoid that (Inkscape: Object Properties; Illustrator, Figma: name of the layer).

The picture is only drawn: scripts, links, animations, HTML in it and everything it would load from elsewhere are removed.
Fonts have to be installed on the device that shows the page.

## Background services of widget sets
The runtime renders only the open view and the views with "Render always", so a widget lives only while its view is
shown. A widget set may bring **background services** for what must not stop with its view - e.g. a phone that has to
stay registered to ring, and that shows the dialog of an incoming call over whichever view is open.

A service is a React component, exposed by the module federation of the set like a widget (default export), and named
in `io-package.json`:

```json
"visWidgets": {
    "vis2IntercomWidgets": {
        "url": "intercom/customWidgets.js",
        "components": ["Phone"],
        "services": ["PhoneService"]
    }
}
```

The runtime renders every service once, next to the views, as long as the project is open - not in the editor. It gets
the props `VisServiceProps` of `@iobroker/types-vis-2`:

- `widgets` - the widgets of the set (their `widgetSet` is one of the names of the set, see below) in all views of the project that the user may
  see: with read permission for the project, the view and the widget, and not excluded by `visibility-groups`. Each is
  `{ view, id, tpl, data }`, with `data` as stored in the project - the bindings are not resolved.
- `adapter`, `socket`, `user` (without `system.user.`), `lang` and `changeView(view)`.

The `visSet` that the widgets of a set return in `getWidgetInfo()` names the set; the runtime loads only the sets the
project uses. A set may be named after the adapter, or after the key or the `name` of its collection in `visWidgets` -
so one adapter can bring several sets, each with its own `visSet`.

A service is only loaded with its set, i.e. if the project uses a widget of the set. A crashing service is left out,
the views and the other services go on.

An older vis-2 ignores `services`, so the widgets have to work without them, e.g. hold the phone themselves. Whether the
running vis-2 renders services, a widget asks with `window.visRxWidget.FEATURES?.includes('services')` - e.g. to tell
the user in the editor that the view needs "Render always" only if it does not.

## Installed widget sets and their problems
The tab "Widgets" in the settings of the instance lists every widget set vis-2 found, with its type, adapter, version and
widgets, and what is wrong with it. The types:

- `vis-1`: older widgets in HTML, drawn through can.js (the folder `widgets/` of an adapter)
- `vis-2`: the widgets vis-2 brings itself
- `react`: React widgets of adapters, loaded by module federation (`common.visWidgets`)
- `web components`: custom elements of adapters, described by a manifest (`common.webComponents`)

The table shows the icon of the adapter and the previews of the widgets; a click on the number of widgets opens all of
them with their names. A widget without a picture is one whose set brings none, or gives it only while it runs.

Only what can be seen without a browser is checked. A set that fails while it is loaded is named by the editor when it
opens. The errors and warnings also go to the system health of admin, see below.

AI agents get the whole list with the message `widgetSets` and `{"format": "json"}`.

## System health
vis-2 reports to the page "System health" of admin 8.4 (message `getHealth`, `common.supportedMessages.health`) what
only it knows: its license, the upload of the widgets, and the errors and warnings of the widget sets that the tab
"Widgets" shows (those lead to that tab). The kinds of findings, by which they can be switched off there:

| Kind                   | Severity | Meaning and what to do                                                                                                       |
|------------------------|----------|------------------------------------------------------------------------------------------------------------------------------|
| `licenseInvalid`       | error    | The license of vis-2 is not valid; the message says why. Enter a valid license in the settings of the instance.              |
| `licenseExpiring`      | warning  | The license of vis-2 ends within 14 days.                                                                                    |
| `widgetLicenseInvalid` | warning  | A widget set that needs a license has none that is valid. Enter it in the settings of its adapter.                           |
| `widgetFilesMissing`   | error    | Widget files could not be uploaded into the file storage, or the widgets of an adapter on another host could not be fetched. |
| `fileMissing`          | error    | A file of the set is missing in the folder of vis-2. Install the adapter again.                                              |
| `jsxRuntime`           | error    | The React set was built for React 18 and does not run in vis-2 with React 19. Update the adapter.                            |
| `reactNotShared`       | error    | The React set does not share React with vis-2 and would load a second copy. It has to be built again.                        |
| `duplicateName`        | error    | Two adapters bring a React set of the same name; only one of them is loaded.                                                 |
| `nameMismatch`         | error    | A vis-1 file is not named after its adapter, so vis-2 leaves it out.                                                         |
| `noUrl`                | error    | `common.visWidgets` gives no address of the set.                                                                             |
| `manifestMissing`      | error    | The manifest of a web component is missing in the file storage (`<adapter>.admin`).                                          |
| `manifestInvalid`      | error    | The manifest of a web component cannot be used; the message says why.                                                        |
| `moduleMissing`        | error    | The module that a web component manifest names is missing.                                                                   |
| `noWidgets`            | warning  | The set brings no widgets.                                                                                                   |
| `i18nMissing`          | warning  | The translations of a React set are missing; its widgets show the keys instead of words.                                     |
| `developerMode`        | warning  | The React set is loaded from a development server (`http://...`), not from ioBroker.                                         |
| `duplicateTag`         | warning  | Two adapters bring the same custom element; only one of them is used.                                                        |
| `remoteOld`            | warning  | The adapter is installed on another host only, and the newer version of its widgets could not be fetched from there.         |
| `remoteTooOld`         | warning  | The adapter is installed on another host only, and the js-controller of vis-2 is too old to fetch its widgets (8.0 needed).  |

Where the user can only update the adapter, the message says so; a problem of the adapter is for its developer to fix.

## Development and Debugging

In order to make adjustments to the vis-2 editor itself, to search for errors and to debug, the following steps must be carried out.

1. fork the iobroker/iobroker.vis-2 repository into your own account via the user interface of GitHub

2. clone the repository into a directory. copy the url from your GitHub repository. the command looks like

```shell
git clone https://github.com/<your profile name>/ioBroker.vis-2.git
```

3. open the downloaded repository with your IDE

4. to install and download all necessary libraries, run the following command in a terminal in the root directory of the repository

```shell
npm run install-monorepo
```

5. to start the editor in the browser, please execute the following command.
An already separately running iobroker server instance must be available on port 8082.

```shell
npm run start
```

The development server listens on port 3000 and asks `http://localhost:8082` for everything it does not
serve itself. Both can be changed where that does not fit:

```shell
VIS_PORT=3005 npm run start                       # another port, if 3000 is taken
IOB_URL=http://192.168.178.45:8082 npm run start  # an ioBroker on another machine
```

- Debugging is available in the browser e.g. chrome F12
- if you change a file, automatic reload of the editor is supported

## Todo
- AI Assistant
- Navigation verbessern
- Backup konzept (Project-History)

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
## Changelog
### **WORK IN PROGRESS**
* (@GermanBluefox) New widget `SVG with states` (set `basic`): the elements of your own SVG picture show states as text, color, visibility, opacity, rotation or fill level. They are bound in a dialog, by a click in the picture (#785)

### 2.20.21 (2026-12-23)
* (@GermanBluefox) The set `google-fonts`, which brings only fonts, is no longer reported as "No widgets found"
* (@GermanBluefox) Fixed dimmer widget switch state not updating after slider interaction (#778)

### 2.20.20 (2026-12-21)
* (@GermanBluefox) The dialog to select an ID offers the views "Rooms" (room, then function) and "Functions" (function, then room) with the devices of type-detector, their types, the names and roles of their states and which of them are required; when only devices or channels can be selected, it shows their connection and error icons (gui-components 10.8.0)
* (@GermanBluefox) The devices and states in the dialog to select an ID show their icons instead of the first letter of their type
* (@GermanBluefox) The tab "Widgets" of the instance settings shows the icons of the adapters and the previews of the widgets
* (@GermanBluefox) A failed build of the widget pages no longer blocks every later build and the stop of the adapter; a stop during the build no longer logs "Unhandled promise rejection: DB closed"
* (@GermanBluefox) Fixed pasting of widgets/groups with Ctrl+V into another view (#775)
* (GermanBluefox) Player: optional stop, shuffle, repeat (off, one track, all) and album; adjustable sizes of title, artist, album and buttons; icons centred in their buttons (#757)
* (@GermanBluefox) Fixed visibility of toolbar icons in light/dark editor theme (#771)
* (@GermanBluefox) The widgets of the sets `relative` and `absolute` look calmer and more alike, in all four themes. The name is 14 px instead of 12 px and the value 22 px in medium instead of 20 px in bold; the icon of a card sits on a small plate tinted in the colour of the state, the card has a hairline instead of the divider around it, 14 px of radius and 12 px of air. The icons of the cards are outlined instead of filled. Toggles, sliders and buttons share one face: a slimmer toggle, a slider of 6 px with a white knob, and the buttons of a blind, the modes of a thermostat, the buttons of an alarm system and the jump links filled faintly instead of outlined, the modes in 13 px instead of 11 px
* (@GermanBluefox) Colour says the state and nothing else: green no longer means "all is well". A switch that is on is blue, a closed window, a locked door and a disarmed alarm system stay quiet, an unlocked door and a finished washing machine are yellow like an open window, somebody at home is blue. The thermostat keeps its colours
* (@GermanBluefox) Blind: the card is reduced to the window and its buttons. The value stands on the window, the blind is pulled with the finger to any position, the buttons send it to the ends; the slider under it and the word beside the number are gone. A new blind and a new window take three rows of a section instead of four; the ones already placed keep their size. The new setting "Draw the window" (on by default) can leave the window out; the card then shows the value under the name and one row with the slider between the down and the up button, stop beside the value where the device has one; on a card too narrow for that, half a phone, the two buttons move beside the value and the slider gets the whole width - for small cards and phones. A blind with a position but no buttons of its own gets the slider alone, one with buttons but no position the two buttons alone. The slats are drawn finer
* (@GermanBluefox) A switch on a card higher than it needs shows its icon large between the name and the value instead of leaving a hole there; on a card of normal height nothing changes
* (@GermanBluefox) Thermostat: the temperature of the room on the left, what it is set to on a small plate on the right instead of as quiet text
* (@GermanBluefox) Window: the drawing leaves some air around itself and shows the panes of a closed window with a little light on the glass; the knob comes with the leaf when it opens. In German a closed window says "Zu" instead of "Geschlossen", which fits a card of half a phone
* (@GermanBluefox) The header of a section: the name in 19 px, the second line in 13 px and not in italics, the values beside it a little quieter
* (@GermanBluefox) Washing machine, dryer, dishwasher: the word under the ring is gone - the ring already says `off`, `done` or the time left. When it will be done stands under the ring where the ring shows the programme. A machine whose status says `done` or `finished` is no longer drawn as running
* (@GermanBluefox) The temperatures of a thermostat as buttons are as round as the plate under the icon and stay in one row on a narrow card, as `18°` instead of `18°C`; on a card a third of a phone wide the set temperature beside the room's says `14,5°` instead of `Soll 14,5°C`, which stood on top of it
* (@GermanBluefox) A value with its history: the number stands under the name and the curve in the lower half of the card, fading towards the floor, instead of running behind the number
* (@GermanBluefox) Fill level: the number in the font and weight of the other cards, the scale readable at 10 px at least and on a short tank only with its two ends
* (@GermanBluefox) Weather: fog no longer puts four grey bars behind the temperature, which looked like a card still loading. The days of the forecast have air around their name and temperatures, which stood on the border of the day; the picture takes the room left between them, and on a short card the name and the temperatures are a little smaller
* (GermanBluefox) The CSS tab shows the saved CSS right away and can no longer overwrite it with an empty text before it is loaded (#766)
* (@GermanBluefox) Reports to the system health of admin 8.4: a license that is not valid or ends soon, widgets that cannot be loaded and widget sets without a valid license
* (@GermanBluefox) The instance settings have a tab "Widgets": which widget sets vis-2 found, of which type (vis-1, vis-2, react, web components), from which adapter and version, with their widgets, and what is wrong with them - a file missing on disk or in the file storage, a React set built for React 18, a set in developer mode, two sets of the same name, a web component whose manifest or module is missing or invalid, a set that could not be copied from another host. AI agents get the same list with the message `widgetSets` (`{"format": "json"}`)
* (@GermanBluefox) The system health of admin also shows the errors and warnings of the widget sets, each with a link to the tab "Widgets"

### 2.20.19 (2026-12-13)
* (@GermanBluefox) Renaming a view no longer makes the editor load everything again. Its open tab kept the old name, and for a moment the editor showed a view that was no longer there: it dropped all its panels for that and loaded every object and widget set anew - on a large installation long enough to look as if the editor never finished loading. The view keeps its place in the list of views and its tab keeps its place among the open ones; undo and redo of the rename go back to the view under the other name instead of an empty editor, and a redo right after an undo no longer fails
* (@GermanBluefox) A widget no longer stands still on a state that changes more often than every 50 ms (#762). Each change started the short wait before the widget is drawn anew, so the widget stood still as long as the changes kept coming and jumped on only in a pause - for a fast PLC value every few seconds, on all clients at the same time. Now it is drawn at least every 50 ms with the latest value
* (@GermanBluefox) The fill level widget can also warn from above (#764): besides "Warn below" it has "Warn above", for a septic tank or a waste water tank that must not run over
* (@GermanBluefox) Media player widget: the icons of the previous and next buttons stand in the middle of their buttons, and the knob of the volume slider no longer covers the mute button when it is all the way to the left (#757)

### 2.20.18 (2026-12-11)
* (@GermanBluefox) admin shows where the views use states (message `getStateUsages`); its links open the editor at the widget

### 2.20.17 (2026-12-06)
* (@GermanBluefox) The meter gauge (`tplJqplotGauge`) is laid out as the jqPlot widget did it again. Since it is drawn as SVG, it scaled a drawing of 460x280 into the widget: radii set in px, such as those of the colored bands, shrank with a smaller widget, so it looked like a small gauge inside a big one, and the title was written into the ring with `<br>` shown as text. The gauge is drawn in px of the real size now, with the title as HTML above it; the ticks run from min to max with small ticks between them, and the faint shadow of jqPlot is back (a shadow transparency of 0 turns it off)
* (@GermanBluefox) The label of an input field (`tplValueInput`) with the look `outlined` - the one of every field that has no look set - is no longer cut off at the top, whatever the height of the widget. The look `filled` can be selected; the list offered `standard` twice

## License
 Copyright (c) 2021-2026 Denis Haev, https://github.com/GermanBluefox <dogafox@gmail.com>,
  
 Creative Common Attribution-NonCommercial (CC BY-NC)

 http://creativecommons.org/licenses/by-nc/4.0/

![CC BY-NC License](https://github.com/GermanBluefox/DashUI/raw/master/images/cc-nc-by.png)

Short content:
Licensees may copy, distribute, display and perform the work and make derivative works based on it only if they give the author or licensor the credits in the manner specified by these.
Licensees may copy, distribute, display, and perform the work and make derivative works based on it only for noncommercial purposes.
(Free for non-commercial use).
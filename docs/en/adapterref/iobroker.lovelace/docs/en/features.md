---
chapters: {"pages":{"en/adapterref/iobroker.lovelace/README.md":{"title":{"en":"ioBroker.lovelace"},"content":"en/adapterref/iobroker.lovelace/README.md"},"en/adapterref/iobroker.lovelace/docs/en/README.md":{"title":{"en":"ioBroker.lovelace — Documentation"},"content":"en/adapterref/iobroker.lovelace/docs/en/README.md"},"en/adapterref/iobroker.lovelace/docs/en/entities.md":{"title":{"en":"Entities"},"content":"en/adapterref/iobroker.lovelace/docs/en/entities.md"},"en/adapterref/iobroker.lovelace/docs/en/cards_and_ui.md":{"title":{"en":"Custom cards, themes & UI tips"},"content":"en/adapterref/iobroker.lovelace/docs/en/cards_and_ui.md"},"en/adapterref/iobroker.lovelace/docs/en/features.md":{"title":{"en":"Features"},"content":"en/adapterref/iobroker.lovelace/docs/en/features.md"},"en/adapterref/iobroker.lovelace/docs/en/theme_migration.md":{"title":{"en":"Migrating themes (2026 frontend update)"},"content":"en/adapterref/iobroker.lovelace/docs/en/theme_migration.md"}}}
---
![Logo](../../admin/lovelace.png)
# Features

* [Notifications](#notifications)
* [Assist: chat and voice control](#assist-chat-and-voice-control)
* [Video / live streams](#video--live-streams)
* [Televisions](#televisions)
* [Where a datapoint is used](#where-a-datapoint-is-used)
* [For AI agents and scripts](#for-ai-agents-and-scripts)
* [Trouble shooting](#trouble-shooting)

## Notifications
You can add notifications via the `sendTo` functionality or by writing the state into `lovelace.X.notifications.add`:

```js
sendTo('lovelace.0', 'send', {message: 'Message text', title: 'Title'}); // full version
sendTo('lovelace.0', 'send', 'Message text'); // short version
```

or

```js
setState('lovelace.0.notifications.add', '{"message": "Message text", "title": "Title"}'); // full version
setState('lovelace.0.notifications.add', 'Message text'); // short version
```

## Assist: chat and voice control
The speech bubble at the top of a dashboard (on a narrow screen: "Assist" in the menu with the three dots) opens a dialog for questions and commands in plain language. Who answers is up to you.

### ioBroker.assistant
Choose an instance of [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant) as **Assistant instance** in the settings of the adapter. The dialog then talks to the assistant: it knows your devices, answers questions and switches things.

* Every user of the frontend has a conversation of their own, so a follow-up like "and in the kitchen?" works. The assistant sees the question as coming from `lovelace.0:<user>`.
* **Voice:** switch on the voice part of ioBroker.assistant (speech recognition, and a voice if answers shall be spoken). The dialog then has a microphone. The recording ends by itself when you stop talking; the assistant recognises it, and its answer is shown and, if it has a voice, spoken. After an answer that is a question, the dialog listens again.
* Browsers only hand out the microphone on pages loaded by `https` (or from `localhost`). Without, the dialog has no microphone, whatever the assistant can do.
* Behind a reverse proxy, a spoken answer has to arrive before the proxy gives up waiting (nginx: `proxy_read_timeout`, 60 seconds by default): the browser asks for it when you start to talk.

### Your own script
Without an assistant instance, every question is written into the `lovelace.X.conversation` state with `ack=false`. You can write a script that reacts on the request and answers:

```js
on({id: 'lovelace.0.conversation', ack: false, change: 'any'}, obj => {
   console.log('Question: ' + obj.state.val);
   if (obj.state.val.includes('time')) {
      setState('lovelace.0.conversation', new Date().toString(), true); // true marks this as the answer
   } else {
      setState('lovelace.0.conversation', 'Sorry I don\'t know, what do you want', true);
   }
});
```

## Video / live streams
You can display a video or live stream (e.g. a doorbell / Ring camera) with an `iframe` card pointed at the stream URL. For a fixed URL a plain `iframe` card with `url:` is enough. If the URL changes (a new clip / live session each time), read it dynamically from a state with the [config-template-card](https://github.com/iantrich/config-template-card) (install via HACS).

Map the ioBroker state that holds the URL (e.g. `ring.0.doorbell_625818110.Livestream.url`) to an `input_text` entity, then:

```yaml
type: custom:config-template-card
variables:
  URL: states['input_text.doorbell_625818110_Livestream_url'].state
entities:
  - input_text.doorbell_625818110_Livestream_url
card:
  type: iframe
  url: ${URL}
  aspect_ratio: 100%
  title: Letztes Live Video
```

(Thanks to @Vippis2000 in [#575](https://github.com/ioBroker/ioBroker.lovelace/issues/575).)

## Televisions
A device with a power state and a remote-control state (`switch.power` + `media.key`) is detected as a TV and becomes
a `media_player` with `device_class: tv`: power, volume, mute and the transport buttons work as on any other player,
the input of the TV is its `source` (so the media card shows a dropdown with HDMI 1, TV, ...), and the running app is
shown as `app_name`. A TV that has no play/pause state of its own gets those services from the keys of its remote.

Home Assistant has no media-player service for everything else, so those states become entities of their own, each one
named after the TV:

* the keys of the remote as `button` entities, e.g. `button.living_room_tv_channel_up`
* the app as a `select`, e.g. `select.living_room_tv_app`, so an app can be started
* the art mode of a picture frame TV as a `switch`

A remote control has up to 32 keys, which would bury the rest of the entity list, so the instance setting
**TV remote keys as buttons** decides what is created:

* *Navigation keys only* (default): arrows, select, back, exit, home, menu, info, guide and channel up/down
* *Every key of the device*: also the digits, the colour keys and the transport keys
* *No key buttons*: none at all

Only the keys the device lists in `common.states` of its key state are created - most adapters list the subset their
device really has, with its own labels, and those labels are used for the names.

## Where a datapoint is used
The admin object browser can show where a datapoint is used (tab "Usage" of an object, markers in the tree, and the
warning before an object is deleted). The adapter answers that question for every entity it serves right now:

* the main state of an entity (read, and written when a card switches it)
* the state behind an attribute, e.g. `brightness` of a light
* the states a service call writes, e.g. `climate.set_temperature`

The place is named as `Entity "light.lamp"` plus `State`, `Attribute "..."` or `Service "..."`. An entity you
configured yourself says `Manual entity "..."` and points at the custom settings of its object, an automatically
detected one points at the instance.

On top of that, every card that shows the entity is reported, as `Dashboard "Home"` / `View "Living room"` /
`Card "Lamp"` - so you also see which card would break. Cards inside a stack or a section belong to the card they
are in, and the entities of a `custom:auto-entities` card are resolved by its filter.

Only running instances answer, so start the instance before you rely on the list.

## For AI agents and scripts
An AI agent in your ioBroker system (ioBroker.assistant, pi-agent, an MCP server) can ask the adapter what it can
do, and build a dashboard for you. It cannot write a card from the ioBroker object IDs alone: a card needs the
`entity_id` the adapter made for a device (`light.living_room_lamp`), and only the adapter knows those.

Send `help` to the instance to get a description of everything below, in a form written for an agent:

```js
sendTo('lovelace.0', 'help', {}, answer => console.log(answer.help));
```

The commands:

| Command | What it answers |
| --- | --- |
| `getEntities {search?, domain?, room?, function?, id?, attributes?, limit?, offset?}` | the entities with their `entity_id`, name, room, function, device class, unit and the ioBroker state behind each. `id` takes an ioBroker state ID and answers the entities built from it, so you can go from a datapoint to its card |
| `getDashboards {}` | every dashboard with its views and how many cards each has |
| `getDashboardConfig {dashboard?}` | the stored configuration of a dashboard, the main one without a name |
| `setDashboardConfig {dashboard?, config}` | stores a configuration and shows it in every open browser. It answers `unknownEntities`: the `entity_id`s of the configuration the adapter does not serve, so an agent that invented one notices |
| `getCardTypes {}` | the custom cards installed in this instance, with the `custom:...` type a card has to use |

`setDashboardConfig` replaces the whole configuration of a dashboard, so an agent should read it with
`getDashboardConfig` first and keep it - that is the only way back. The adapter tells the agent as much in its
`help` text, but the dashboard is yours: ask for the old configuration before you let an agent change it.

### Every open browser is a screen
An agent can also show something on an open browser and ask a question there, through browser_mod - the same thing
the `instances.<browser>.toast` / `.popup` / `.path` states do, but as a command with an answer:

| Command | What it does |
| --- | --- |
| `getScreens {}` | the open browsers with their name (the one of their ioBroker object), their room, what they can show and the views they can be sent to |
| `show {screen?, room?, kind, ..., seconds?, title?}` | `text` a notification, `view` goes to a view, `image` / `url` / `camera` a popup with a picture, a web page or the live picture of a camera entity of this instance. Without `screen` and `room` every open browser |
| `hide {screen?}` | closes the popup again |
| `ask {text, answers, screen?, timeoutSec?}` | a question with a button per answer, and waits for the tap: `{answer, index}` or `{timeout: true}` |

These are the commands `screen.getScreens`, `screen.show`, `screen.hide` and `screen.ask` of the shared catalog of
sendTo commands, so ioBroker.assistant can do "show the front door camera on the kitchen tablet" with this adapter
without knowing it. A browser is a screen only while it is open.

## Trouble shooting
If you messed up the YAML code and see a blank page but still have the top menu, enable edit mode (if not already enabled) from the menu and then open the menu again to access the "RAW Yaml Editor", where you see the complete YAML code and can clean it up.

If that does not help, open the object `lovelace.*.configuration` in the raw editor in ioBroker and have a look there. You can also restore that object from a backup — it contains the complete configuration of your visualization.
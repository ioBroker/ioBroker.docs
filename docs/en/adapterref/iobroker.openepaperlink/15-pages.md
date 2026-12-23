---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/15-pages.md
title: Pages
hash: ycvpfsBAO1r33LE4HqheSfUKsVQMM/ephjebTjvvc2s=
---
# Pages

[Back to overview](/#/adapters/openepaperlink) | Back: [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md) | Next:
[Note, Blockly and label image](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md)

A label can show several layouts one after another: in the morning the weather, at noon the waste calendar, in the evening the solar yield.
Each of these is a page. The label switches pages by button, by schedule, or when a condition is met. Pages
are available from version 0.10.0.

**Every page change is a transmission.** The label receives a new image by radio, and that costs battery. A label that changes
the page every 10 minutes all day needs many times the battery of a label that is redrawn once an hour. The dialog shows how many
transmissions per day your schedule needs.

## Setting up pages

![Label dialog, Pages section](../../../de/docs/images/de/tag-pages.png)

Open the [label dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog). Below the layout there is the **Pages** section; click
**Set up pages**.

- **Page 1** is the layout assigned above with its parameters and its trigger. Here you only give it a name.
- **Add page** creates pages 2 to 8. Each has a layout, its parameters, a trigger and a name
  (empty = name of the layout).
- **Show only if a condition is met:** The page is skipped as long as the condition is not met, for example the
  waste page only on the day before collection. The condition works like the [conditions in the layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md).
- The arrows move a page, the trash can deletes it. Schedule entries of a deleted page are removed with it.
- **Save pages** stores everything in `tags.<MAC>.content.pages`.
- If the displayed page is deleted or all pages are removed, the label gets the page of the schedule (without pages, page 1)
  as with a change by schedule: after the quiet time and the minimum interval. Until then `content.page` is 0.

The trigger of a page only applies while the page is shown. Quiet time and daily limit are set once on page 1,
they apply to all pages.

## Schedule

The schedule determines which page is shown as long as nobody presses a button.

| Schedule                 | Effect                                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| **No schedule (page 1)** | Page 1 is shown; other pages only by button or command.                                                             |
| **Times**                | From a given time a page is shown until the next entry. Each entry can be restricted to weekdays. Up to 48 entries. |
| **Cycle**                | Minutes per page, taking turns from midnight. A page with 0 minutes is skipped.                                     |

- A page whose condition is not met is skipped; the schedule takes the entry before it. If no page fits, page 1
  is shown.
- A change by schedule is an automatic transmission: it waits for the end of the quiet time and the minimum interval and is dropped at the daily limit.
- If a state of a condition changes, the adapter waits 10 seconds and then rechecks the schedule.

### How many transmissions per day

Below the schedule the dialog shows a line like this: "The schedule needs about 14 transmissions per day (3 page changes,
11 transmissions from triggers); daily limit 48." The adapter calculates the weekday with the most transmissions. The trigger "On
change" and conditions cannot be counted in advance, the line names them. Above 80 percent of the daily limit the line turns yellow,
above the daily limit it turns red.

Example: Three pages in a 10-minute cycle with a quiet time from 22:00 to 5:00 need 102 page changes per day, more than
twice the default daily limit of 48. With 30 minutes per page it is 33.

## Buttons

For a label with buttons, each button can turn the pages instead of running its [actions](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#tasten):
**Next page**, **Previous page**, **Page of the schedule** or a fixed page. Next and previous cycle through the pages
and skip pages whose condition is not met. The actions of such a button do not run, but its LED rule does. When
setting up the pages, button 1 goes forward and button 2 goes back.

After a press the label shows the new page after about 10 seconds (measured with a 2.9-inch label of the M3 series).
After that the following applies:

- **Back to the schedule page after** (default 10 minutes) returns to the page of the schedule. 0 = the page stays until the
  page of the schedule changes.
- A change by schedule during this time only changes the page to which the label returns.
- The return also happens above the daily limit, at most as often per day as the
  [images after a press](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#das-bild-nach-dem-druck) (default 20). After that it waits for the next
  change by schedule.
- If the limit of images after a press is reached, the buttons no longer turn the pages on that day.

## From scripts

| State                                                     | Effect                                                                                                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `tags.<MAC>.content.pages`                                | The pages as JSON (see below). An invalid value is rejected, the old one remains.                                                          |
| `tags.<MAC>.content.page`                                 | Page currently shown (0 = not known, the schedule page follows); a written number switches to that page, even if its condition is not met. |
| `tags.<MAC>.content.pageCount`                            | Number of pages.                                                                                                                           |
| `tags.<MAC>.content.pageName`                             | Name of the page currently shown.                                                                                                          |
| `tags.<MAC>.cmd.pageNext`, `cmd.pagePrev`, `cmd.pageHome` | Next page, previous page, page of the schedule.                                                                                            |

A page command counts like `cmd.send`: it also goes beyond the daily limit. Afterwards the label returns to the schedule page as after a press.

```js
sendTo('openepaperlink.0', 'page', { mac: '<MAC>', page: 2 }, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'getPagePlan', { mac: '<MAC>' }, answer => log(JSON.stringify(answer.budget)));
```

`page` takes a number, `"next"`, `"prev"` or `"home"`. `setPages` saves `pages` like the dialog does. `getPagePlan` checks a draft (`pages`) or the saved pages and answers with the number of transmissions (`budget`), the schedule page now, and the next change.

### Structure of `content.pages`

```json
{
    "pages": [
        { "name": "Solar", "layout": "solar", "trigger": { "mode": "interval", "intervalMin": 30 } },
        {
            "layout": "abfall",
            "trigger": { "mode": "change" },
            "when": { "source": { "state": "0_userdata.0.abfall.morgen" }, "op": "==", "value": true }
        }
    ],
    "startName": "Wetter",
    "plan": {
        "mode": "times",
        "times": [
            { "page": 1, "at": "05:00" },
            { "page": 2, "at": "11:00", "days": [1, 2, 3, 4, 5] },
            { "page": 3, "at": "17:00" }
        ]
    },
    "buttons": { "1": "next", "2": "prev" },
    "homeAfterMin": 10
}
```

- `pages` contains pages 2 to 8; page 1 stays in `content.layout`, `content.params` and `content.trigger`.
- `trigger` of one page has the keys of `content.trigger` without `quiet` and `maxPerDay`.
- `plan` is `{ "mode": "times", "times": [...] }` (weekdays 1 = Monday to 7 = Sunday, without `days` every day) or
  `{ "mode": "cycle", "minutes": [...] }` with one number per page starting at page 1.
- `buttons`: button number for `"next"`, `"prev"`, `"home"` or a page number.

## Reverting to an older version

Before switching to 0.9.0 or 0.8.0, set `content.page` to 1 so that the label shows page 1. The older version leaves `content.layout`, `content.params` and `content.trigger` unchanged and only knows page 1. The page data points remain without function.
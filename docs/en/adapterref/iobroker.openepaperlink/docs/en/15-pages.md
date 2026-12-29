---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Pages

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md) | Next:
[Notice, Blockly and tag image](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)

A tag can show several layouts, one after the other: the weather in the morning, the waste calendar at noon, the solar
yield in the evening. Each of them is a page. The tag changes the page by button, by plan or when a condition holds. Pages are
available from version 0.10.0.

**Every page change is a send.** The tag gets a new image over the air, and that costs battery. A tag that changes its page
every 10 minutes the whole day needs several times the battery of a tag that is drawn once an hour. The dialog shows how many
sends a day your plan needs.

## Set up pages

![Tag dialog, section Pages](../../docs/images/en/tag-pages.png)

Open the [tag dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog). Below the layout there is the section **Pages**; click **Set up pages**.

- **Page 1** is the layout assigned above, with its parameters and its trigger. Here you only give it a name.
- **Add page** adds pages 2 to 8. Each has a layout, its parameters, a trigger and a name (empty = name of the layout).
- **Show only when a condition holds:** the page is left out while the condition is false, for example the waste page only on
  the day before collection. The condition works like the [conditions of the layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md).
- The arrows move a page, the bin deletes it. Plan entries of a deleted page go with it.
- **Save pages** stores everything in `tags.<MAC>.content.pages`.
- If the page shown is deleted, or all pages are removed, the tag gets the page of the plan (without pages page 1) like a plan
  change: after the quiet time and the minimum interval. Until then `content.page` is 0.

The trigger of a page counts only while the page is shown. Quiet time and daily limit are set once on page 1 and hold for
every page.

## Plan

The plan says which page is shown when no one has pressed a button.

| Plan | Effect |
|---|---|
| **No plan (page 1)** | Page 1 is shown; other pages only by button or command. |
| **Times of day** | From a time on a page is shown, until the next entry. Each entry can be limited to weekdays. Up to 48 entries. |
| **Cycle** | Minutes per page, round and round from midnight. A page with 0 minutes is left out. |

- A page whose condition does not hold is skipped; the plan takes the entry before it. If no page fits, page 1 is shown.
- A change of the plan is an automatic send: it waits for the end of the quiet time and for the minimum interval, and at the daily
  limit it is left out.
- After a change of a data point in a condition the adapter waits 10 seconds and then checks the plan again.

### How many sends a day

Below the plan the dialog shows a line like this: "The plan needs about 14 sends a day (3 page changes, 11 trigger sends); daily
limit 48." The adapter counts the weekday with the most sends. The trigger "On change" and conditions cannot be counted in advance,
the line names them. The line turns yellow above 80 percent of the daily limit and red above the daily limit.

Example: three pages in a cycle of 10 minutes with a quiet time from 22:00 to 5:00 need 102 page changes a day, more than twice the
default daily limit of 48. With 30 minutes per page there are 33.

## Buttons

On a tag with buttons, each button can turn the pages instead of running its [actions](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#buttons):
**Next page**, **Previous page**, **Page of the plan** or a fixed page. Next and previous go round and skip pages whose
condition does not hold. The actions of such a button do not run, its LED rule does. When you set up pages, button 1 turns to
the next page and button 2 to the previous one.

After a press the tag shows the new page within about 10 seconds (measured with a 2.9 inch tag of the M3 series). Then:

- **Back to the plan page after** (default 10 minutes) returns to the page of the plan. 0 = the page stays until the page of
  the plan changes.
- A plan change during this time only changes the page the tag returns to.
- The return also comes above the daily limit, at most as often a day as the
  [images after a press](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#the-image-after-a-press) (20 by default). After that it waits for the next plan
  change.
- Once the limit of images after a press is reached, the buttons no longer turn the page that day.

## From scripts

| State | Effect |
|---|---|
| `tags.<MAC>.content.pages` | The pages as JSON (see below). An invalid value is refused, the old one stays. |
| `tags.<MAC>.content.page` | Page shown (0 = not known, the plan page follows); writing a number goes to that page, also when its condition does not hold. |
| `tags.<MAC>.content.pageCount` | Number of pages. |
| `tags.<MAC>.content.pageName` | Name of the page shown. |
| `tags.<MAC>.cmd.pageNext`, `cmd.pagePrev`, `cmd.pageHome` | Next page, previous page, page of the plan. |

A page command counts like `cmd.send`: it goes out also above the daily limit. After it the tag returns to the plan page like
after a press.

```js
sendTo('openepaperlink.0', 'page', { mac: '<MAC>', page: 2 }, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'getPagePlan', { mac: '<MAC>' }, answer => log(JSON.stringify(answer.budget)));
```

`page` takes a number, `"next"`, `"prev"` or `"home"`. `setPages` stores `pages` like the dialog. `getPagePlan` checks a draft
(`pages`) or the stored pages and answers with the count of sends (`budget`), the plan page now and the next change.

### Format of `content.pages`

```json
{
    "pages": [
        { "name": "Solar", "layout": "solar", "trigger": { "mode": "interval", "intervalMin": 30 } },
        {
            "layout": "waste",
            "trigger": { "mode": "change" },
            "when": { "source": { "state": "0_userdata.0.waste.tomorrow" }, "op": "==", "value": true }
        }
    ],
    "startName": "Weather",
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

- `pages` holds pages 2 to 8; page 1 stays in `content.layout`, `content.params` and `content.trigger`.
- `trigger` of a page has the keys of `content.trigger` without `quiet` and `maxPerDay`.
- `plan` is `{ "mode": "times", "times": [...] }` (weekdays 1 = Monday to 7 = Sunday, without `days` every day) or
  `{ "mode": "cycle", "minutes": [...] }` with one number per page from page 1.
- `buttons`: button number to `"next"`, `"prev"`, `"home"` or a page number.

## Back to an older version

Before going back to 0.9.0 or 0.8.0, set `content.page` to 1, so that the tag shows page 1. The older version keeps `content.layout`,
`content.params` and `content.trigger` unchanged and only knows page 1. The page states stay without function.
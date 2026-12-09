---
title: Categories
lastChanged: 05.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/admin/enums.md
hash: 7hRDe6ZFiyT7oN1iry7qDR0rlKaMKY5tTOVaJDtWBnA=
---
# Tab Categories

Categories organize data points by **room** and **function** . A data point can belong to both: the ceiling light in the living room belongs to the room _"living room"_ and the function _"light"_ .

This tab was formerly called **"Enumerations** ". Internally, the objects are still called... `enum.rooms.*` and `enum.functions.*`.

The benefit lies in everything that builds upon it: visualizations, voice control via Alexa or Google Home, and scripts accessing groups of devices through it. "Turn off the living room lights" only works if the room and its function are properly defined.

At the top of the tab are three sections:

| Area           | For what                                                          |
| -------------- | ----------------------------------------------------------------- |
| **Categories** | Create and rename spaces and functions, and manage their members. |
| **Assignment** | a table of all detected devices to fill in gaps                   |
| **assistant**  | Initial setup in five steps                                       |

## Categories

### functions

<img src="media/admin_kategorien_funktionen.webp" alt="Der Bereich Kategorien mit den Funktionen" width="900" />

On the left is the list of categories; the number next to each category indicates the number of members. On the right are the members of the selected category: at the top is the device or channel, and below it, indented, are the data points. Small icons on the right edge of each row indicate which other categories the entry belongs to; an **X** removes it from the current category.

Above the list are a **filter** and a **"+"** button, which creates a new category. Above the members is the category's internal name, for example: `enum.functions.Aktor`, and the buttons:

| button          | Effect                                                         |
| --------------- | -------------------------------------------------------------- |
| **Add objects** | opens the selection and captures multiple data points at once. |
| **+**           | creates a subordinate category                                 |
| Pen             | changes name, symbol, and color                                |
| leaves          | duplicates the category                                        |
| Wastebasket     | They delete them, but the data points themselves remain.       |

### Rooms

<img src="media/admin_kategorien_raeume.webp" alt="Der Bereich Kategorien mit den Raeumen" width="900" />

The rooms work the same way. The colored bar on the left of the entry is the category color; it makes long lists easier to read.

Rooms can be nested: _the ground floor_ can contain _a living room_ and _a kitchen_ . The indented entries in the list indicate these levels.

### The object list

<img src="media/admin_kategorien_objektliste.webp" alt="Die ausgeklappte Objektliste neben den Kategorien" width="900" />

The **object list** is located on the right-hand side, displayed as a drawer. Clicking the vertical text expands it to show the object tree. From there, an entry can be dragged and dropped into a category. For those who want to assign many data points at once, the **"Add Objects"** function is faster.

## Assignment

<img src="media/admin_kategorien_zuordnung.webp" alt="Der Bereich Zuordnung mit der Tabelle aller Geraete" width="900" />

This section reverses the approach: Instead of starting with the category, it lists all devices and channels and shows in two columns which room and function are associated with each. An assignment is added via the **+ button** , and removed via the **X** on a label.

The tools to find the gaps are listed above:

- a **filter** for the name
- a selection of the **instance** , for example only `alias.0`
- The switches: **All** , **Without Room** and **Without Function** , each with quantity
- **Only recognized devices** , which limits the list to what ioBroker has recognized as a device.

The fastest way to a fully maintained system is via **"No space"** and **"No function"** : the list is processed until the number reaches zero.

## assistant

<img src="media/admin_kategorien_assistent.webp" alt="Der Assistent, Schritt Raeume" width="900" />

The assistant sets up rooms and functions in five steps: **Floors** , **Rooms** , **Functions** , **Assign Devices** , **Overview** . In the Rooms and Functions steps, pre-made suggestions are available as tiles; those that already exist are checked and labeled _"Already Existing_ ." Missing items can be selected, and custom names can be added via **"Custom** ."

Floors are optional. For an apartment you leave them out. In a house, each floor is itself a room that contains the rooms on that floor. The button at the bottom right is labeled **Create and continue** as long as something new is selected, otherwise just **Continue**. That tells you whether a step changes anything.

Existing rooms and functions remain unchanged; the assistant simply creates and assigns them. Therefore, it is also suitable for systems that are already running.

### Step 4: Assign devices

This is where the real work happens. The step shows the devices and channels as a table. Above it are a search field for names, a selection of the instance, and the three tabs **All**, **Without room** and **Without function**, each with a count. A switch on the right hides objects that have nothing to assign anyway.

<img src="media/admin_kategorien_assistent_geraete.webp" alt="Schritt 4 des Assistenten: Tabelle der Geräte mit Raum, Funktion und erkanntem Typ" width="900" />

The **Detected type** column shows what type detection read from the object, for example dimmer, motion detector or blind. The assistant also suggests the matching function, shown in blue. A click applies it. If the parent device already has a room, the same room is suggested for its channels.

As soon as rows are checked, a bar appears above the table with **Set room**, **Set function** and **Apply suggestions**. This is the fastest way:

1. Type the room into the search field if it appears in the IDs, for example "Kitchen", check everything in the header row, and click **Set room**.
2. Then clear the filter, check everything and click **Apply suggestions**. Before that, take a quick look at the _Detected type_ column, because the detection is good but not infallible.

<img src="media/admin_kategorien_assistent_auswahl.webp" alt="Mehrfachauswahl im Assistenten mit den Aktionen Raum setzen, Funktion setzen und Vorschläge übernehmen" width="900" />

Alternatively, work through the **Without room** and **Without function** tabs until they are empty, or take one instance at a time.

!> **The assistant saves immediately.** Each assignment is written as soon as it is set. There is no Save button at the end, and **Cancel** only closes the window without undoing anything. An accidentally set room can be corrected at any time, either in the assistant or under [Assignment](#zuordnung) at the top.

The fifth step, **Overview**, summarizes what was created and how many objects now have a room and a function.

A data point can also be assigned directly in the [Objects](/docs/admin/objects.md) tab via the _Space_ and _Function_ columns. All methods modify the same objects.

?> It is recommended to assign the room and function to the **channel** or the **device**. The assistant works this way too, and the states below them automatically belong to it. Assigning directly to the individual **state** also works, for example when only one value of a device belongs in a room.
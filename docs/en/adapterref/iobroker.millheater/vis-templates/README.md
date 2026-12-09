---
chapters: {"pages":{"en/adapterref/iobroker.millheater/README.md":{"title":{"en":"ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/README.md"},"en/adapterref/iobroker.millheater/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/vis-templates/README.md"}}}
---
# vis templates for ioBroker.millheater

Ready-made views for **vis 1** (`iobroker.vis` 1.x). They use only data points of `millheater.0` and the adapter's own
vis widgets (set *millheater*), so they work on any installation of this adapter: no scripts, no chart adapter. Dark
and light design (each widget follows the browser setting by default, attribute *Colour scheme*), 1280 × 800 px for
tablets and desktops plus a 390 px wide view for phones. Texts come from the widgets and are shown in the vis language
(eleven languages).

| File | Content |
|---|---|
| `view_Mill_Overview.json` | Start page: one card per device (room temperature, operation mode with target, − / +, on/off, current power, heating), total power, and today's operation of all devices. Tapping a card opens its detail page. |
| `view_Mill_Device1.json` … `view_Mill_Device4.json` | Detail page per device: room temperature with the operation mode, target with − / +, values, operation mode and the history chart. |
| `view_Mill_Phone.json` | Phone: one compact card per device with − / +. |

## Import

1. Replace the placeholders in **all** files before importing (any text editor, "replace all"):
   `millheater.0.DEVICE_1` … `millheater.0.DEVICE_4` → your devices, e.g. `millheater.0.94e686001234`
   (the device object is the folder directly under `millheater.0`, its name is the MAC address). Fewer devices:
   delete the widgets of the missing ones; more: copy a card and set its device attribute.
2. Open the vis editor (`http://<iobroker>:8082/vis/edit.html`). For each view: tab **Views** → **Import view**,
   paste the content of `view_<Name>.json` and enter the name **exactly** as in the file name (`Mill_Overview`,
   `Mill_Device1` …, `Mill_Phone`). The cards and the back link navigate to these names.
3. Save. Open `…/vis/index.html#Mill_Overview` (tablet) or `…#Mill_Phone` (phone).

After installing or updating the adapter, vis rebuilds its widget list when it restarts (the adapter asks for that
restart itself; if the widgets are missing, restart the `vis` instance once).

## History chart

The chart shows the room temperature, the target the device regulates to (step line) and the current power (area,
right axis) for the last 24 hours (raw values) or 7 days (mean per hour). It reads the values that a history adapter
has recorded:

- **Data source:** attribute *History instance* of the widget – e.g. `history.0`, `influxdb.0` or `sql.0`; empty =
  the default history instance of the system (*System settings → Default history*).
- **Recording is up to you; the adapter switches none on.** Switch it on per data point in the object tree (gear
  icon of the data point → your history adapter → enabled; "only changes" is enough):

  | Data point | Shown as |
  |---|---|
  | `<device>.control-status.ambient_temperature` | room temperature |
  | `<device>.control-status.set_temperature` | target (values below 5 °C – the device reports 0 °C while off – are left out) |
  | `<device>.control-status.current_power` | current power |

  Without a recording the chart says which data point is missing.

## What writes, what only displays

- **Target − / +** writes `control-status.set_temperature` (0.5 °C steps, 5 … 35 °C). This is the *Normal* temperature,
  which is the active target only in the operation mode `Control individually`; in the other modes the buttons are
  disabled and the widgets show the target the device reports.
- **On/off** writes `control-status.operation_mode`: off = `Off`, on = the last thermostat mode this browser has seen
  for the device (default `Control individually`) – never permanent heating.
- **Operation mode** writes `control-status.operation_mode`.
- **Heating** is derived from `control-status.control_signal` (> 0 % = heating).

---

## Deutsch

Fertige Ansichten für **vis 1**, nur mit Datenpunkten aus `millheater.0` und den Widgets des Adapters (Satz
*millheater*). Hell und dunkel (Attribut *Farbschema*, automatisch = Browsereinstellung), 1280 × 800 px für Tablet und
PC sowie 390 px breit fürs Handy. Die Texte erscheinen in der vis-Sprache.

**Import:** In **allen** Dateien `millheater.0.DEVICE_1` … `DEVICE_4` durch die eigenen Geräte ersetzen (z. B.
`millheater.0.94e686001234`, der Ordner direkt unter `millheater.0`). Im vis-Editor je Ansicht **Ansichten → Ansicht
importieren**, Inhalt einfügen und den Namen **genau** wie im Dateinamen vergeben (`Mill_Overview`, `Mill_Device1` …,
`Mill_Phone`). Speichern und `…/vis/index.html#Mill_Overview` bzw. `#Mill_Phone` öffnen.

**Verlauf:** Aufzeichnung mit einem History-Adapter für `control-status.ambient_temperature`,
`control-status.set_temperature` und `control-status.current_power` selbst einschalten; das Widget liest aus der
Instanz im Attribut *History-Instanz* (leer = Standard-History des Systems).

**Schreiben:** − / + schreibt `control-status.set_temperature` (Normal-Temperatur, nur in `Control individually`
aktiv, sonst gesperrt), Ein/Aus und Betriebsart schreiben `control-status.operation_mode` (Ein = letzte
Thermostat-Betriebsart, nie Dauerheizen). „Heizt“ kommt aus `control-status.control_signal` (> 0 %).
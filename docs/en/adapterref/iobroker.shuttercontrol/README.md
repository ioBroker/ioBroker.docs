---
BADGE-Number of Installations: https://iobroker.live/badges/shuttercontrol-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.shuttercontrol.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.shuttercontrol.svg
BADGE-Known Vulnerabilities: https://snyk.io/test/github/simatec/ioBroker.shuttercontrol/badge.svg
BADGE-Test and Release: https://github.com/simatec/ioBroker.shuttercontrol/workflows/Test%20and%20Release/badge.svg
BADGE-License: https://img.shields.io/github/license/simatec/ioBroker.shuttercontrol?style=flat
BADGE-Donate: https://img.shields.io/badge/paypal-donate%20|%20spenden-blue.svg
BADGE-: https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86
---
![Logo](img/shuttercontrol.png)

# Documentation and instructions for Shuttercontrol

![Number of Installations](http://iobroker.live/badges/shuttercontrol-installed.svg) 
![Number of Installations](http://iobroker.live/badges/shuttercontrol-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.shuttercontrol.svg)](https://www.npmjs.com/package/iobroker.shuttercontrol)
[![Downloads](https://img.shields.io/npm/dm/iobroker.shuttercontrol.svg)](https://www.npmjs.com/package/iobroker.shuttercontrol)
[![Known Vulnerabilities](https://snyk.io/test/github/simatec/ioBroker.shuttercontrol/badge.svg)](https://snyk.io/test/github/simatec/ioBroker.shuttercontrol)

![Test and Release](https://github.com/simatec/ioBroker.shuttercontrol/workflows/Test%20and%20Release/badge.svg)
[![License](https://img.shields.io/github/license/simatec/ioBroker.shuttercontrol?style=flat)](https://github.com/simatec/ioBroker.shuttercontrol/blob/master/LICENSE)
[![Donate](https://img.shields.io/badge/donate-paypal-blue?style=flat)](https://paypal.me/mk1676)
[![](https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86)](https://github.com/sponsors/simatec)

---

## Support adapter development
**If you like the adapter, please consider making a donation:**
  
[![paypal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://paypal.me/mk1676)


---


## Basics

>:grey_exclamation: The manual is valid from version 3.0.1 :grey_exclamation:

Shuttercontrol is an adapter for a very comprehensive control of roller shutters,
blinds or awnings and includes both the automatic shading and the nightly
the night-time darkening.

>:point_right: For the sake of simplicity, only roller shutters are mentioned here.

A large number of adjustable parameters are available for the control, for example:
* three different global timers for e.g. living room, bedroom and children's area,
* various sun position-dependent parameters that can be set individually for each roller shutter.
can be set individually for each roller shutter,
* Triggers for door/window sensors that serve as lock-out protection or automatic opening at an individual level.
opening at an individual level when the door or window is opened,
* Various adjustable parameters for shading depending on e.g.
inside temperature, outside temperature, brightness, heat sensor or similar,
* Inclusion of the position of the sun in order to only darken rooms that are actually shaded.
are illuminated.

All configuration data points are already preset with examples so that
the adapter is quickly ready for use after installing and entering the IDs of the shutter
ready for operation.

The further configuration is then used to adapt to personal wishes.

> Shuttercontrol can only control actuators via the position, e.g. LEVEL, with values of
from 0 to 100 or 0-255 respectively. The respective shutter or blind timing must be taken over by the actuator.
be taken over by the actuator. Blind actuators that offer one object each for "height" and "slat angle" can be controlled using two blinds.
can be used with two shutter objects with the same parameterisation. 
be used.


---


## Quick start

Four steps to the first automatic shutter:

1. **Install:** install shuttercontrol in the admin under "Adapters" and create an instance (see [Installation](#installation)).
2. **Times:** in the tab [TIME SETTINGS](#time-settings), set when the shutters go up and down, e.g. at fixed times or at sunrise and sunset. The living, sleeping and children area are only groups with their own times and can be used for any rooms.
3. **Add your shutters:** in the MAIN SETTINGS, delete the *shutter example*, click **Add shutter** and select the position data point (e.g. LEVEL) of the shutter (see [Shutter settings](#shutter-settings)).
4. **Set up each shutter:** click the pencil next to the shutter and choose the area for up and down. A window contact and sun protection are optional. Save.

That's it, the shutters now move by themselves. In the Admin tab Shutters you see the status of all shutters and can switch the automatic on or off for each shutter.

Everything else (sun protection, brightness sensor, holidays, alarms, Christmas mode, ...) is described in the following chapters.




---


## Installation
The adapter is located in the "stable" repository of ioBroker. In the "Adapter" tab 
"shuttercontrol" is selected and an instance of the shuttercontrol adapter is created via (+).

## Configuration
After the creation of the instance, the configuration window opens automatically with the 
tabs MAIN SETTINGS, TIME SETTINGS and EXTRA SETTINGS.

>:point_right: The [Time Settings](#time-settings) and [Extra Settings](#extra-settings) tabs should be edited first, 
i.e. before shutters are added via the pencil in the MAIN SETTINGS.


---


### MAIN SETTINGS


![main](img/main.png)
---
>:point_right: The documentation on github can be accessed via the question mark at the top right (7).

#### Save or upload adapter configuration

Click on the arrow pointing downwards (9) in the top right-hand corner to save the adapter configuration as a .json file.  
Click on the up arrow (8) to upload an existing adapter configuration in .json format.




---


### TIME SETTINGS
Basic time or Astro settings are made here, which are later used in the [Shutter settings](#shutter-settings) for each shutter.
the [Shutter settings](#shutter-settings) for each shutter.

>:heavy_exclamation_mark: Shuttercontrol always closes shutters **Friday** at the set time of the **weekend**.  
and **Sundays** always at the set time of the **working week** :heavy_exclamation_mark:


![timeSettings](img/timeSettings.png)

#### Settings for the living area, sleeping area and children's area
The individual settings are opened via dropdown. The description is given as an example for the living area and applies analogously to all areas.
for all areas.

>:point_right: Of course, this categorisation does not necessarily have to be used for a living, sleeping or children's area.
children's area, but makes it possible to define three areas in the building with different movement times of the roller shutters.

**Type of automatic control for the living area**

Pulldown is used to select between:

* **Living area time only:**  
*The roller shutters are only operated time-controlled.  

* Time living area with sunrise & sunset.  
*The roller shutters are controlled according to sunrise and sunset, but do not go up  
up before the earliest time and not down after the latest time.  

* **Time living area with Golden Hour:**  
*Analogous to the sunrise and sunset, but with the beginning and end of the "Golden Hour" as a reference.  

**Closing the shutters during the working week:** *Customary time for darkening during the week*.

**Earliest time for raising during the week:** *This is the earliest time for raising the shutters during the week.

**Latest time for raising during the week:** *This is the latest time at which the roller shutters will be raised during the week*.

**Time delay for the staggered raising of the roller shutters (seconds):** *Distance between the individual raising of the roller shutters  
of this range, e.g. to avoid radio interference or to give the impression that they are being moved manually.

**Closing of roller shutters at weekends:** *Customary time for darkening at weekends **and** on public holidays.

**Earliest time for raising at weekends:** *This is the earliest time at which the shutters are raised at weekends **and** on public holidays.

**Latest time for raising at the weekend:** *At this time the roller shutters are raised at the weekend **and** at the latest on public holidays*.  
  
>:point_right: If roller shutters are never to be raised if the sun has not yet exceeded a certain 
has not yet passed a certain position, this time must be set to the latest
time of this sun position (on 21.12.).




---

### EXTRA SETTINGS

![ConfigExtra](img/KonfigExtra.png)

#### Astro settings

![extraSettingsAstro](img/ExtraSettingsAstro.png)

**Latitude and longitude:** *Shuttercontrol takes the latitude and longitude from the ioBroker system settings.  
Shuttercontrol uses these values to calculate the position of the sun.

**Exiting the sun protection function with sun height (elevation):** *As soon as the sun falls below the height set here, the shading ends.  
the shading by Shuttercontrol ends.

>:point_right: Possibly existing premature shading due to buildings or high trees,
can be taken into account here and end the automatic shading earlier.

**Time delay for raising or lowering (minutes):** *A +/- offset can be entered here,  
by which the shutter movements should be delayed from the type of automatic control selected in [Time settings](#time-settings).

**Time delay for staggered shutter movement (seconds):** *To prevent all shutters from moving at the same time,  
a global time delay in seconds can be set here.



---

#### Summer settings

![extraSettingsSummer](img/ExtraSettingsSummer.png)

**Start of summer** and **End of summer:** *Here the start or end of summer can be set according to your own wishes.

Under [Shutter settings](#shutter-settings) of the respective shutter, setting the checkbox at ``Do not close shutter in summer`` prevents this shutter from closing in summer.




---

#### Christmas settings

![extraSettingsChristmas](img/ExtraSettingsChristmas.png)

**Start of the Christmas period** and **End of the Christmas period:** *Here, the start or end of the Christmas period can be set according to your own wishes.

Under Extra settings for roller shutters Christmas settings
the function desired at this time is switched on and
the desired roller shutter position.

> :point_right: The data point ```shuttercontrol.x.info.Xmas``` shows whether the period is currently active.
The Christmas mode itself is controlled by the switch ```shuttercontrol.x.control.Xmas```.
It follows the configured period, but can also be switched manually or by a script
(see shuttercontrol0control).




---

#### Holiday and public holiday settings

![extraSettingsHolidays](img/ExtraSettingsHolidays.png)

**Using public holidays:** *By activating this checkbox and selecting the corresponding instance of the holiday adapter, the shutters will move on public holidays at the set times from the weekend.

>:point_right: If necessary, two instances of the public holiday adapter can be created:  
> one to display all possible public holidays and one with public holidays relevant to working time, which is then accessed by shuttercontrol.

**Object ID for setting the holiday:** *This object ID sets the internal state "Holiday".*  
Here, for example, a data point from the iCal adapter can be used that returns the value ```true``` in the case of a holiday and thus allows the shutters to move at the weekend times.

>:point_right: The complete object ID of the data point must be entered (e.g. ```0_userdata.0.holiday```). An incomplete ID is not recognised.




---

#### Brightness Sensor Settings

![extraSettingsBrightnesssensor](img/ExtraSettingsBrightnesssensor.png)

If the shutters are to be moved automatically using a brightness sensor, this is configured here.

Activation is then carried out individually for each shutter under [Main shutter settings](#main-shutter-settings). 
under **Type of control for closing (or opening) the roller shutter** by selecting the entry "Brightness sensor".

**Brightness value for closing with brightness sensor** *Brightness value from which the shutters are to be closed. Default for new shutters and for shutters without own value.*

**Brightness value for opening with brightness sensor** *Brightness value from which the shutters are to be opened. Default for new shutters and for shutters without own value.*

**Apply global values to all shutters** *Sets the brightness values for closing and opening of all shutters to the two values above. Own values of the shutters are overwritten. The change is applied when the configuration is saved.*

**Object ID of brightness sensor** *The reference to the brightness sensor, e.g. from a weather station or from an outdoor motion sensor or separate brightness sensor.

> :point_right: The brightness sensor only opens a shutter that is closed for the night (closed by the automation, or still closed in the morning).
> During the day it does not move the shutter again, so sun protection, heat protection and positions set by hand stay as they are.




---

#### School Holidays Settings

![extraSettingsSchoolholidays](img/ExtraSettingsSchoolholidays.png)

Here, the holiday period can be activated either via a separate data point with **Object ID for activating/deactivating school holidays** or by setting the tick the instance of the installed Schoolfree Adapter.  
The shutters then open during the holiday period at the set times for weekend driving.  
Holiday mode can be activated individually for each area.




---

#### Special times

![extraSettingsSonder](img/ExtraSettingsSonder.png)


**Close certain shutters later** *This option allows all shutters to be lowered again late in the evening.  
This covers the scenario when at the normal time for shutting down the window or door was still open.
window or door was still open at the normal time for closing, or if, for example, the patio door is
is opened again after shutting down.  
When the check mark is set, the setting **Time at which the configured roller shutters should close late** appears.

> This function must be activated for each shutter in the [Shutter settings](#shutter-settings) with the check mark
at **Close roller shutter late** for each roller shutter separately or deactivated if not desired.

>:point_right: The window / door contact is also respected when closing late: if the window or door is still open, the roller shutter only moves if the [lockout protection](#main-shutter-settings) allows moving down. With **Drive to position after window has been closed** the drive is made up for as soon as the window is closed.

**Close all shutters completely in the intermediate position** *Time when all shutters are completely closed in the evening (e.g. 10:00 p.m.)*.

**Open roller shutter only if last movement x minutes ago:** *The roller shutter is only opened by the adapter if the time set here has elapsed.
set here has elapsed.



---

#### Extra settings

![extraSettingsExtra](img/ExtraSettingsExtra.png)

**Checking the current shutter status:**  
Some users (among others shelly users) have the problem that the
level changes a little bit. For this reason there is a checkbox here.
If the checkbox is activated, shuttercontrol will check the current level after the waiting time for the 
check of the shutter status, shuttercontrol checks the current level and saves it temporarily.

**Blocking the manu mode for known shutter heights** *Rounding up or down the current shutter heights*.  
Here the position of the roller shutters can be rounded in steps of 5 or 10.


**Object ID of the trigger for the sleeping area (Auto):** *This trigger activates the auto mode of the sleeping area.

**Object ID of the living area trigger (Auto):** *This trigger activates the living area's Auto mode.

**Object ID of the trigger for the children's area (Auto):** *This trigger activates the children's area's Auto mode.

---
#### Alarm settings

![extraSettingsAlarm](img/ExtraSettingsAlarm.png)

>:point_right: For each alarm, a logical data point (true/false) is required for activation, 
> which activates the **alarm** = status **true** or deactivates the **alarm** = status **false**.  
>:point_right: Furthermore, the height (0-100%) to which the roller shutter moves in the event of an alarm must be defined for each alarm.  
>point_right: In the Alarm setting of the respective shutter, it is then defined to which alarms the shutter should react. 
shutter should react.  


Priorities of the individual alarms:  

Prio 1 (highest priority) --> Fire:  

If this alarm is triggered, the roller shutters configured for it will move to the set height in **any** case. 
>:exclamation: The shutters are then blocked and will **NOT** close automatically, even if the fire alarm is reset (false).

>:point_right:After the fire alarm has been reset, the blinds must be reinitialised using the "openAll" / "closeAll" buttons.  
This prevents the roller shutters from being closed again automatically for any reason in the event of a fire.  
It also ensures that escape routes remain open and access for the fire brigade is guaranteed.
			
Prio 2 - 5 (same priority) --> Rain, Wind2, Wind1, Frost:  

When these alarms are activated, Shuttercontrol moves the configured roller shutter to the last active alarm level.  

When deactivating the individual alarms, however, the following priority is observed:  
			Prio 1 = Fire  
			Prio 2 = Rain  
			Prio 3 = Wind 2  
			Prio 4 = Wind 1  
			Prio 5 = Frost  

The frost alarm only has a direct effect if the activated roller blinds are already closed (danger of the roller blind freezing). If the frost alarm is triggered when the roller shutter is still open, the roller shutter automatically only moves to the height set for frost alarm when it is closed. 

>:point_right: **Return after the alarm:**  
> When an alarm is triggered, Shuttercontrol remembers the position the roller shutter would have without the alarm. When the alarm ends and no other alarm is active, the roller shutter returns to this position.  
> * An alarm is only evaluated when the value of the alarm data point **really changes**. If the data point is only refreshed with the same value (e.g. ```false``` is written again), nothing happens.  
> * If no position was saved before the alarm (e.g. because the roller shutter was added while an alarm was active), the roller shutter stays where it is when the alarm ends.  
> * The position of the evening drive is only saved when the roller shutter is really driven down or is only held back by an active alarm. If the drive is skipped (e.g. by ```Do not close roller shutters in summer``` or automatic closing switched off), no new position is saved. The roller shutter then does not close after the alarm.




---

### Shutter settings


![main1](img/main1.png)

>:point_right: The example actuator *shutter example* is automatically created, please delete it via the waste bin (6).

Now add your own shutter actuators with the button **Add shutter** (1). The ID selection opens; 
select the data point LEVEL that represents the position of the desired roller shutter. 

![ID_Selector_DP_Levelg](img/ID_Selector_DP_Level.png)


Structure of the table:

* **No.:** *consecutive number of the listed shutters*

* **active:** *Checkbox for activating/deactivating the control of the corresponding roller shutter*

* **Name:** *Name of the actuator is automatically read in from the objects when the ID is selected
and can then be changed according to your own wishes.*

* **Object ID shutter:** *Unique ID of the data point to be controlled in the objects. The list icon (2) opens the ID selection to choose another data point.*

* **Type of control for opening / closing the shutter:** *Shows the control selected in the [Main shutter settings](#main-shutter-settings).*

* **Pencil (3):** *Open the individual configuration of the respective roller shutter*

* **Double sheet (4):** *Copy roller shutter* 

* **Arrows (5):** *Determine the order in which the roller shutters move with the same settings.*

* **Trash can (6):** *Delete the shutter actuator with all configured data (after a confirmation)*  



After the roller shutters have been created, pressing the pencil (3) on the corresponding roller shutter with the tabs
[MAIN SETTINGS for roller shutters](#main-shutter-settings), SUN PROTECTION SETTINGS and [EXTRA SETTINGS](#extra-settings)  
each shutter is further configured individually.

---

#### Main shutter settings

![mainShutter.png](img/mainShutter.png)

In the upper area, the times for opening or closing the shutter are selected
are selected separately via a pull-down menu.
> :point_right: These times have already been configured in [Time settings](#time-settings).

Selection options:

* **Off:** *Do not use timers.*

* **Living area:** *The roller shutter moves at the times configured in *Settings for the living area*.*

* **Living area (automatic):** *The roller shutter moves at the times configured in *Settings for the living area*
**and** in addition, the trigger defined under Extra settings
```Object ID for activating/deactivating the auto living area``` is taken into account. If
this is set to false, the roller shutter is **not** moved automatically.*

* **Sleeping area:** *The roller shutter moves at the times configured in *Settings for the sleeping area*.*

* **Sleeping area (automatic):** *The roller shutter moves at the times configured in *Settings for the sleeping area*
**and** in addition, the trigger defined under Extra settings
```Object ID for activating/deactivating the auto sleeping area``` is taken into account.
If this is set to false, the roller shutter is **not** moved automatically.*

* **Children's area:** *The roller shutter moves at the times configured in *Settings for the children's area*.*

* **Children's area (automatic):** *The roller shutter moves at the times configured in *Settings for the children's area*
**and** in addition, the trigger defined under Extra settings
```Object ID for activating/deactivating the auto children's area``` is taken into account.
If this is set to false, the roller shutter is **not** moved automatically.*

* **Sunset/Sunrise:** *The roller shutter moves at sunset or sunrise.*

* **Sun elevation:** *If the elevation falls below the value set here, the roller shutter is closed.*

* **Golden Hour:** *The roller shutter moves at Golden Hour, which, depending on latitude and time of year, is approx. 1 hour
before sunset or after sunrise.*

* **Brightness sensor:** *The roller shutter only moves according to the brightness sensor, which is set under [Brightness sensor settings](#brightness-sensor-settings).
The brightness values for closing and opening can be set for each shutter; the fields appear right below the type of control as soon as "Brightness sensor" is selected there.
This way a shutter facing the street can close earlier than one facing the garden. An empty field uses the value of the brightness sensor settings.
On the update to this version the previous global values are taken over into all existing shutters, so they drive as before.*

* **Manual operation only:** *The roller shutter can only be moved manually in the selected direction.
:point_right: No movement is possible via the buttons under ```shuttercontrol.0.control```.  
:point_right: This can be useful for awnings, for example, which should not be opened together with other roller shutters.*

**Value of the window/door sensor in the closed state:** *Here, the value is defined that the trigger under **Object ID of the window/door contact** (e.g. window or door contact) can have.
(e.g. window or turn handle contact) at which the automatic roller shutter system is allowed to move indefinitely.
:point_right: Values such as true, false, 0, 1 or 2 can be selected.

> point_right: If the roller shutter is not in the uppermost position and the sensor status specified here changes, the roller shutter moves to the uppermost position.
sensor status changes, the roller shutter moves to the **roller shutter height when the window or door is opened**.

**Value of the window/door sensor in the tilted state:** *This sets the value that the trigger under **Object ID of the window/door contact** (e.g. window or door contact) is set to.
(e.g. window or turn handle contact) at which the automatic roller shutter system is allowed to move indefinitely.  
:point_right: Values such as true, false, 0, 1 or 2 can be selected.

> point_right: If the roller shutter is not in the uppermost position and the sensor status specified here changes, the roller shutter moves to the uppermost position.
sensor status changes, the roller shutter moves to the **roller shutter height when the window or door is opened**.

> :exclamation: If no window contact with tilt function is present, this value should be set to "not present".

**Move roller shutter when window/door status changes:** *Pulldown to select the function that is to be carried out when the window/door sensor moves
should be carried out:*

**Off**: no movement
* **Open**:  When opening the window/door, the shutter moves up and remains there, when closing the shutter does not move.
* **Close**:  After closing the window/door, the roller shutter moves to the blackout position, when opening, the roller shutter does not move.
**Opening and closing:** The roller shutter moves up when the window/door is opened and moves down again when it is closed.


**Roller shutter height when opening the window or door:** *Wanted roller shutter position from 0-100, e.g. for windows 25% for ventilation, or 100% for doors to be able to pass through. 
for doors to be able to pass through.

**Roller shutter height when window or door is tilted:** *Wanted roller shutter position from 0-100, e.g. for windows 25% for ventilation.

**Use automatic roller shutter even when window/door is open (lock-out protection)** * *If, at the time of automatic closing, the window/door sensor __does not__ correspond to the value entered there (window/door closed), the following will be carried out according to the selected setting:* *.

* **Off**: Lock-out protection is active in both directions, the shutters do not move when the window is open.
* **Open**: Only raising is allowed. At the end of darkening / shading, the roller shutter moves up even though the window is open. The roller shutter is not closed automatically when the window is open.
* **Close**: Only closing is permitted. At the start of darkening / shading, the roller shutter moves down despite the window being open. The roller shutter is not opened when the window is open.
* **Opening and closing**: The roller shutter may move in both directions when the window is open.

**Also use these heights when an automatic closes with an open or tilted window:** *If this option is active and the window is open
or tilted when the automatic mode drives down, the roller shutter afterwards moves to **Shutter height
when opening the window or door** respectively **Shutter height when the window or door is tilted**. So far those heights are only
used when the window / door sensor changes — with this option they also apply when an automatic closes.
If **Value of the window / door sensor when tilted** is set to "unavailable", the height for the open window is always used.*

> :point_right: The roller shutter **first closes completely** to the darkening position and only then moves to the ventilation
height. This is intentional: shutter motors are usually faster downwards than upwards, so the same percentage reached from above is
a different position than reached from below. Starting from the closed end position, the configured value always matches the
position that is also used when the window is opened.

> :point_right: Between the two drives the adapter waits the **Waiting time for checking the shutter status** configured under
**Extra Settings** (60 seconds by default). That time has to be at least as long as the run time of the roller shutter. The
acknowledgement of the device is not a sufficient criterion: some devices — those connected through zigbee2mqtt for example —
report the target position a few milliseconds after the command instead of at the end of the drive. A second command sent while
the motor is still running is lost on those devices — the roller shutter then reports the ventilation height but stays closed.

> :point_right: The option only changes the **target height**, not the drive permission. Whether the roller shutter may move at all
while the window is open is still decided by the lock-out protection. If that is set to "Off" or "Open", the roller shutter still
does not move when the window is open.

> :point_right: An active frost alarm takes precedence — the frost protection position is still used in that case.

> :point_right: If the window is closed while the roller shutter is still moving to the darkening position, it stays there and the
ventilation height is no longer used.

> :point_right: The full darkening position is stored and driven to as soon as the window is closed. This requires
**Shutters move when the window / door status changes** to be set to "Close" or "Opening and closing", or
**Drive to position after window has been closed** to be enabled.

> :point_right: The option applies to all down automatics (time automatic, sunrise/sunset, golden hour, sun elevation,
brightness sensor and late down). Sun protection and the manual "all down" button are not affected.

**Roller shutter height when moving down:** *Position value when the roller shutter is closed.

**Roller shutter height when raised:** *Position value when roller shutter is open*.

> :point_right: The roller shutter height must be entered according to the actuators used (0-100 or 0-255):
> 0 = closed and 100 = open or 0 = open and 100 = closed.

**Object ID of the window/door contact:**
Use the (+) to select the sensor (state) that is to prevent a roller shutter movement (e.g. door contact).  



_[Back to top](#documentation-and-instructions-for-shuttercontrol)_


---

#### Sun protection settings
![sunProtect](img/mainSunprotect.png)

**Type of sun protection control:**
The sun protection can be controlled using various triggers for the shading and its end,
The following combinations can be selected via pulldown:

* Out of
* Indoor & outdoor temperature/light sensor
* Compass direction (sun position)
* Indoor/outdoor temperature/light sensor & cardinal direction
* Outside temperature/light sensor & direction
* Outdoor temperature/light sensor
* Indoor temperature
 
> :point_right: The sun protection only triggers when ALL triggers of the selected combination are selected
are active (logical AND connection) and ends when ONE of the triggers becomes inactive.

> :point_right: An object ID must also be stored for ALL selected triggers.

> :point_right: The light sensor is always optional and may remain empty. If the light sensor is configured,
it is linked with the other parameters AND.

**Roller shutter height when moving down:** *The value of how far the roller shutter should be closed when shading.*

**Direction (sun position):** *Alignment of the window on the compass rose (0° = north; 180° = south)*

**+/- Sun position range for active sun protection:** *Area in which the sun (around the center point) would interfere with the window. There is no shading outside this area.*

**Setpoint outside temperature:** *The shading starts at this value (or higher).*

**Hysteresis outside temperature (percent):** *Here you can set a hysteresis in percent so that the roller shutter at
Fluctuations do not constantly go up and down.*
The hysteresis is the difference between the upper temperature value at which shading should begin and the lower temperature value at which shading ends again.

**Outdoor temperature object ID:**
The sensor selected here via the (+) does not necessarily have to measure the outside temperature. He can
provide any value that can be used to trigger the shading.
This can also be a heat sensor (temperature difference sensor).
If no outdoor sensor is selected as a trigger, leave this field blank.

**Setpoint of the sun protection light sensor:** *Threshold value for starting the shading.*
This value depends on the sensor selected in the **Object ID for the sun protection light sensor** field.

**Hysteresis light sensor (percent):**
Here you can set a downward hysteresis in percent so that the
Roller shutters do not constantly move up and down when there are fluctuations caused by changing clouds.
The hysteresis is the difference between the set setpoint at which the
Shading should begin, and the lower brightness value at which shading should begin
ends again.

> :point_right: Example:
Setpoint of the sun protection light sensor is set to 30,000, hysteresis to 40%:
The sun protection is active from 30,000 and remains active until the value falls below 18,000.

**Object ID of the sun protection light sensor:** *Analogue to the outside temperature sensor*
If not selected as trigger, leave blank

**Setpoint indoor temperature:**
Here you can enter a temperature of an internal temperature sensor assigned to the roller shutter
must be entered under which no shading should take place, for example in order to reduce the heat
to use radiation in winter to support heating.

**Hysteresis internal temperature (percent):** *Here you can set a hysteresis in percent so that the roller shutter at
Internal temperature fluctuations do not constantly go up and down.*
The hysteresis is the difference between the upper temperature value at which shading should begin and the lower temperature value at which shading ends again.

**Indoor temperature sensor object ID:**
Use the (+) to select the temperature sensor.
If no indoor sensor is selected as a trigger, leave this field blank.


_[Back to top](#documentation-and-instructions-for-shuttercontrol)_


---

#### Extra settings roller shutter

![mainExtra](img/mainExtra.png)

#### Roller shutter settings

![mainExtraShutterSettings](img/mainExtraShutterSettings.png)

**Close roller shutters late**
With this option the roller shutter is activated at a defined time (adjustable in the
[Special times](#special-times)) is also shut down.
> :point_right: The window / door contact and the lockout protection are respected like in the other drives: with an open window the roller shutter only moves if the lockout protection allows moving down, and with **Drive to position after window has been closed** the drive is made up for after the window was closed.

**Do not close roller shutters in summer**
Some roller shutters should not be closed in summer. The period will be summer
in the [Summer Settings](#summer-settings).

**Driving after closing window**
The roller shutter will be set to the last requested setting after the window/door is closed
Position driven.

> :point_right: This only works if the lockout protection is not set to "Off"!


#### Christmas Settings

![mainExtraChristmas](img/mainExtraChristmas.png)

If the roller shutter should only be partially closed at Christmas time, because
If a candle arch or similar should remain visible, this option can be used. The
The roller shutter will then not be completely closed at the normal closing time, but will only be closed
driven to a level that can be set.
> :point_right: **The roller shutter level at Christmas time** is only visible and adjustable if
if the check mark for **The roller shutter level at Christmas time is used** is set.

The period when this function should be activated is set under [Christmas Settings](#christmas-settings)
set.
> :point_right: If the roller shutters are to be completely closed later in the evening, this option can be used
> **Close roller shutter late** or **Move to intermediate position and close completely later**
> can be used.
> :point_right: These two options can also be used independently of the Christmas settings.


#### Sun protection settings

![mainExtraSun](img/mainExtraSun.png)

**Keep roller shutters in sun protection**
If this option is switched on, the roller shutter remains in the sun protection, even if
There is no longer any sun protection requirement and remains in the sun protection as long as
until the “close” signal comes in the evening.
This prevents the roller shutter from going up and down several times a day.
Very practical in blind operation when the height is kept down (option checked),
and just open and close the slats.

**Delay for falling below the brightness until shading is ended (minutes)**  
The time is set here at which a delay should take place if the shade is darkened and the brightness falls below the set level.
The default value is 0 and can be adjusted if required. This option only works in conjunction with a brightness sensor.

The delay starts as soon as the value of the light sensor falls below the lower threshold (setpoint minus hysteresis). 
If it gets brighter again (value above the setpoint) before the sun protection has ended, the delay is cancelled - even if it had already expired. 
The next time it gets darker, the delay starts anew.

>:point_right: After the delay has expired, the roller shutter moves up at the next sun protection check. This check is triggered by a changed value of one of the shutter's sensors or by the calculation of the sun position (every 5 minutes). The shutter may therefore move up up to approx. 5 minutes later than the configured delay.

**Heat protection**
This option allows the roller shutter to be completely closed in hot weather.
After activating this option, the field for entering the temperature in °C appears.

> :point_right: If a roller shutter is adjusted manually and the position does not correspond to that
automatically, the automatic system stops!

> :point_right: If the roller shutter is manually moved to the configured height for opening, closing or sun protection, the automatic function remains.


#### Extra settings
![mainExtraExtra](img/mainExtraExtra.png)

**Roller shutter delay when opening window (s)** *Parameter to delay opening of the roller shutter after the window/door has been opened (in seconds)*

**Roller shutter delay when closing window (s)** *Parameter to delay the closing of the roller shutter after the window/door has been closed (in seconds)*

**Move to intermediate position and later close completely** *When activated, **roller shutter height in the intermediate position** becomes visible. The roller shutter then moves to the set intermediate position when closing and later closes completely*

#### Alarm setting
![mainExtraAlarm](img/mainExtraAlarm.png)

Here the alarms predefined for the current roller shutter via [Alarm Settings](#alarm-setting) are activated or deactivated.



_[Back to top](#documentation-and-instructions-for-shuttercontrol)_


---

## Admin tab Shutters

In addition to the configuration, the adapter provides the tab **Shutters** in the admin interface. 
It is used to operate and monitor Shuttercontrol during operation. The tab has two pages:

**Control and information**
* **Information and journey times:** Tiles with azimuth and elevation, sunrise and sunset, start and end of the golden hour and the opening and closing times of the living, sleeping and children's area.
* **Shutter mode control:** Buttons to open, close or move into sun protection all roller shutters or one area, and to switch on the automatic mode for all roller shutters. If the instance is not running, this is shown here.
* **Control unit settings:** Switches for the automatic mode of the living, sleeping and children's area and for holiday and school holidays.

![tabControl](img/tabControl.png)

**Shutter control**  
List of all roller shutters with the current status (translated and colour-coded, e.g. open, closed, sun protection, rain alarm), 
the switches for automatic opening, automatic closing and automatic sun protection and a slider for the shutter level. 
On narrow screens (e.g. smartphone) one card per roller shutter is shown instead of a table.

![tabShutters](img/tabShutters.png)

<img src="img/tabMobile.png" alt="tabMobile" width="390">

The help button and the menu in the top right corner open this documentation and the adapter configuration.

>:point_right: The buttons and switches set the data points under [shuttercontrol.0.control](#shuttercontrol0control) and [shuttercontrol.0.shutters](#shuttercontrol0shutters).

_[Back to top](#documentation-and-instructions-for-shuttercontrol)_

---

## Data points
Shuttercontrol creates various data points under the following folders:

* shuttercontrol.x.control
* shuttercontrol.x.info
* shuttercontrol.x.shutters

> :point_right: x stands for the respective installed instance

---

### Status of the roller shutters

A roller shutter can have the following status

* up: Roller shutter open
* down: Roller shutter closed
* sunProtect: Roller shutter in sun protection mode
* none: no status available
* OpenInSunProtect: Window or door open in sun protection mode
* Manu_Mode: manual mode (roller shutter was moved manually)
* manu_sunProtect: manually moved into sun protection mode
* Wind1: Wind level 1 alarm
* wind2: Wind level 2 alarm
* triggered: Window opened and roller shutter moved to the open position
* frost: Frost alarm
* rain: Rain alarm
* fire: Fire alarm

---


### shuttercontrol0control

![datapointscontrol](img/datapointscontrol.png)

Data points to control various functions such as:
*Holiday
*If ```true```, the roller shutters move at the set times on weekends and at
```false``` during weekday hours.*
> :point_right: Can use your own scripts that calculate or display vacation, days off, etc.
set to true to enable weekend settings.

* autoAll
*Button to set **all** shutters to auto mode*

* autoChildren
*If the roller shutters are controlled with **children's area (automatic)**, the automatic function is activated here
switched on with ```true``` and switched off with ```false```.*

* auto living
*If the roller shutters are controlled with **Living area (automatic)**, the automatic mode is used here
switched on with ```true``` and switched off with ```false```.*

* auto sleep
*If the roller shutters are controlled with **sleeping area (automatic)**, the automatic mode is used here
switched on with ```true``` and switched off with ```false```.*

* closeAll
*Button to close **all** roller shutters in **all areas***

* closeChildren
*Button to close **all** roller shutters in the children's area*

* closeLiving
*Button to close **all** roller shutters in the living area*

* closeSleep
*Button to close **all** shutters in the sleeping area*

* openAll
*Button to open **all** roller shutters in **all areas***

* openChildren
*Button to open **all** roller shutters in the children's area*

* openLiving
*Button to open **all** roller shutters in the living area*

* openSleep
*Button to open **all** shutters in the sleeping area*

* school free
*Button to manually activate the holiday season and have the roller shutters open at the set time on the weekend*

* Xmas
*Switch for the Christmas mode. If ```true```, the roller shutters that use the Christmas level
move to this level when closing.*
> :point_right: The switch is set to ```true``` automatically at the start of the configured Christmas period
and to ```false``` at its end. A manual change (e.g. by a script or VIS) is kept until the period starts
or ends the next time - also over a restart of the adapter.

* sunProtect
*Button to move the roller shutters into the sun protection position*

* sunProtectChildren
*Button to move the roller shutters in the children's area to the sun protection position*

* sunProtectLiving
*Button to move the roller shutters in the living area to the sun protection position*

* sunProtectSleep
*Button to move the roller shutters in the sleeping area to the sun protection position*

> :point_right: The area buttons select the roller shutters by their [Main shutter settings](#main-shutter-settings): 
```close...``` and ```sunProtect...``` use the area for **closing**, ```open...``` uses the area for **opening**. 
Roller shutters with an "(automatic)" area, e.g. **Living area (automatic)**, are included as well.


_[Back to top](#documentation-and-instructions-for-shuttercontrol)_


---


### shuttercontrol0info
Data points for displaying calculated values and checking configured ones
Times:

![datapointsinfo](img/datapointsinfo.png)

* Xmas
*Is ```true``` while the period configured under [Christmas settings](#christmas-settings) is active
(read only). Can be used e.g. to control the Christmas lights.*


_[Back to top](#documentation-and-instructions-for-shuttercontrol)_


---


### shuttercontrol0shutters
![datapointsshutters](img/datapointsshutters.png)

* autoDown
*For each roller shutter, automatic closing can be deactivated here with ```false```
or activated with ```true```.*

* autoLevel
*Shows the current position for each roller shutter (roller shutter cannot be controlled via this).*

* autoState
*Shows the current status (up, down, Manu_Mode, sunProtect) for each roller shutter (roller shutter cannot be controlled via this).*

* autoSun
*The sun protection function can be deactivated for each roller shutter with ```false```
or activated with ```true```.*

* autoUp
*For each roller shutter, automatic opening can be deactivated here with ```false```
or activated with ```true```.*


_[Back to top](#documentation-and-instructions-for-shuttercontrol)_

## Changelog
<!-- ### __WORK IN PROGRESS__ -->
### 3.0.3 (2026-12-25)
* (simatec) Commands written with ack=false to the switches (`shutters.autoUp`, `autoDown`, `autoSun` and `control.*`) and to the buttons below `control` are now acknowledged with ack=true, also those written while the adapter was stopped (such a button press does not start a drive)
* (simatec) The brightness values for closing and opening with the brightness sensor can be set per shutter in the shutter settings; on the update the global values are taken over into all existing shutters, so they drive as before. A button in the brightness sensor settings applies the global values to all shutters
* (simatec) Update dependabot

### 3.0.2 (2026-12-03)
* (Schimi1983) The sun position is calculated right at the start, so temperature and light changes are handled immediately instead of only after the first 5-minute calculation (#970)
* (Schimi1983) Object names in all adapter languages, `shutters` is a folder now and gets the missing `autoState` / `autoLevel` channels (existing objects are updated on the next start, IDs stay the same) (#972)
* (simatec) Removed the unused message handler of the old admin tab (`sendTo` command `tab`); the React tab reads the shutters directly from the instance object
* (Schimi1983) Sun protection reads a temperature or light sensor that several shutters use only once per run (and again after each drive) instead of once per shutter
* (Schimi1983) Fix the delays between the areas: the sleep and children areas (and the complete down drive) get the delays calculated for the times of the current day (before they got the values of the previous calculation, after a start always 0); the living area recognises a shutter that is already up when the window is open; removed a position check that only ran until the first drive after the start
* (Schimi1983) Documentation: quick start for beginners (4 steps to the first automatic shutter)
* (Schimi1983) State roles according to the ioBroker role list: switches for auto up/down/sun use `switch.enable`, the auto level uses `value.blind`, the auto state uses `text` (some old installations still had `indicator`), the time states in `info` use `text`, elevation and azimuth show the unit °, `shutters.currentStates` is read-only (only the adapter writes it). IDs stay the same, existing objects are updated on start
* (Schimi1983) The runtime states of the shutters are also saved when the adapter stops (a restart right after a drive no longer loses the last automatic action), written once on start instead of every 2 s per shutter and at most once per second while shutters are moving
* (simatec) Fix late down: an open window / door contact is now respected like in the other down drives - the shutter is not closed (or only after the window was closed), unless the lockout protection allows the drive (#796)
* (Schimi1983) The brightness sensor only opens shutters that are closed for the night; during the day it no longer overwrites sun protection, heat protection or manual positions (#794)
* (Schimi1983) Sun protection is faster and lighter: a changed temperature or light sensor only checks the shutters that use it, and the drive delay is only waited after a shutter was really driven. After the end delay, the shutter can move up to about 5 minutes later (next sensor change or sun position check) (#959)
* (Schimi1983) The position to return to after an alarm is only stored when the shutter is really driven down (or held by an alarm), no longer when "in summer not down" or autoDown off skip the drive, and no longer every 5 minutes for shutters of type elevation (#851)
* (simatec) Fix heat protection: when the heat limit was exceeded while the shutter was not driven (e.g. cloudy), the sun protection was lost and the shutter stayed at the sun protection height until the evening (#794)
* (Schimi1983) Errors in background tasks (alarms, sun protection, buttons, astro drives) are logged instead of terminating the adapter (#955)
* (Schimi1983) The object ID for the holiday state (HolidayDP) must match the state ID exactly, a partial ID is no longer recognised (#955)
* (Schimi1983) Fix the close and sun protect buttons of an area: shutters with the "-auto" area are selected by their down area (#954)
* (Schimi1983) Fix the sun protection end delay: an expired delay is reset when it gets bright again, so the next darker phase starts a new delay instead of ending the sun protection at once (#953)
* (simatec) New state info.Xmas: true while the configured christmas period is active (#827)
* (simatec) New switch control.Xmas: christmas mode follows the configured period and can be switched manually (#827)
* (simatec) Fix christmas/summer period check: an end day 31 was shifted in shorter months (e.g. 24.12.-31.12. was active in February)

### 3.0.1 (2026-11-24)
* (Schimi1983) Alarms are only handled when the value of the alarm state really changes; a refresh with the same value no longer drives the shutters back (#939)
* (Schimi1983) If no position was saved before an alarm, the shutter stays where it is when the alarm ends; invalid target levels are never sent to a shutter (#939)
* (simatec) Responsive design of the configuration according to the ioBroker responsive design initiative (cards instead of the table on narrow screens)
* (simatec) New admin tab in React (replaces jsonTab)
* (simatec) Fix reading of latitude/longitude from the system settings (js-controller 7)
* (simatec) Fix crash when no coordinates are configured
* (simatec) Skip the astro calculation when latitude/longitude are missing or invalid
* (simatec) Admin configuration migrated from materialize to jsonConfig (custom React components for the shutter table and the shutter dialog)
* (simatec) Accept latitude/longitude with a decimal comma
* (simatec) Fix the delay of the complete down drive after the intermediate position
* (simatec) Fix the check of the public holiday instance
* (simatec) Backend migrated to TypeScript (src/ → build/)
* (simatec) Use adapter.delay() and adapter.setTimeout() instead of custom sleep functions and plain timers
* (simatec) Fix overlapping runs (e.g. sun protection, alarms, buttons) cancelling each other's wait, which skipped shutters
* (simatec) Fix start-up checks of the control states and the initial brightness state
* (simatec) Cancel the brightness down job on unload
* (simatec) Unused translation helper (axios) removed
* (simatec) i18n files migrated to the short format ({lang}.json)
* (simatec) tsconfig.json added

### 3.0.0 (2026-11-24)
* (simatec) Responsive design of the configuration according to the ioBroker responsive design initiative (cards instead of the table on narrow screens)
* (simatec) New admin tab in React (replaces jsonTab)
* (simatec) Fix reading of latitude/longitude from the system settings (js-controller 7)
* (simatec) Fix crash when no coordinates are configured
* (simatec) Skip the astro calculation when latitude/longitude are missing or invalid
* (simatec) Admin configuration migrated from materialize to jsonConfig (custom React components for the shutter table and the shutter dialog)
* (simatec) Accept latitude/longitude with a decimal comma
* (simatec) Fix the delay of the complete down drive after the intermediate position
* (simatec) Fix the check of the public holiday instance
* (simatec) Backend migrated to TypeScript (src/ → build/)
* (simatec) Use adapter.delay() and adapter.setTimeout() instead of custom sleep functions and plain timers
* (simatec) Fix overlapping runs (e.g. sun protection, alarms, buttons) cancelling each other's wait, which skipped shutters
* (simatec) Fix start-up checks of the control states and the initial brightness state
* (simatec) Cancel the brightness down job on unload
* (simatec) Unused translation helper (axios) removed
* (simatec) i18n files migrated to the short format ({lang}.json)
* (simatec) tsconfig.json added

### 2.1.2 (2026-08-29)
* (simatec) Update dependabot
* (simatec) Fix jsonTab

[Older changelogs can be found there](CHANGELOG_OLD.md)

## License
MIT License

Copyright (c) 2019 - 2026 simatec <shuttercontrol@simateccloud.de>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
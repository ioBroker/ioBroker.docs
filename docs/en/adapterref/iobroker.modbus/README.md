![Logo](admin/modbus.png)
# iobroker.modbus

![Number of Installations](http://iobroker.live/badges/modbus-installed.svg)
![Number of Installations](http://iobroker.live/badges/modbus-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.modbus.svg)](https://www.npmjs.com/package/iobroker.modbus)

![Test and Release](https://github.com/ioBroker/iobroker.modbus/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/modbus/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.modbus.svg)](https://www.npmjs.com/package/iobroker.modbus)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

Connects ioBroker with devices that speak Modbus, e.g. inverters, wallboxes, heat pumps, energy meters and
ventilation units. The adapter reads the values of the device into ioBroker states and writes changed states back
to the device. The following types are supported:
- Modbus TCP (slave, master)
- Modbus RTU over serial (slave, master)
- Modbus RTU over TCP (master)
- Modbus TCP with SSL/TLS (master)
- Modbus UDP (master)

## Quick start
In most cases the adapter is the **master** and asks the device for its values.
1. Find the Modbus settings of your device: IP address and port (usually `502`), or for a serial connection the
   serial settings, and the **device ID** (also called unit ID or slave ID, usually `1`). Enable Modbus TCP on the
   device, if it is switched off there.
2. Add an instance of the adapter. On the tab "Connection" select the type (e.g. "TCP"), the mode "Master", the
   address and port of the device and the device ID.
3. Add the registers that you want to read:
   - "Load from template library" in the register tabs offers ready-made register lists of many devices.
     "Detect device" in the library tries to find the right one automatically.
   - Without a template, take the register list (Modbus table) from the manual of the device and enter the
     registers in the tabs "Input registers" or "Holding registers" (or "Coils" / "Discrete inputs" for on/off values).
4. Save. The states appear under `modbus.<instance>`, and `info.connection` is `true` when the device answers.
5. If something does not work, see [Common problems](#common-problems).

Only registers of the type "holding register" or "coil" can be written. Write a state with `ack = false`
(e.g. in the object view or in a script), and the adapter sends the value to the device.

## Common problems
- **No connection / timeouts:** check address, port and that Modbus TCP is enabled on the device. Many devices
  accept only one Modbus connection at a time: close other programs that are connected to it.
- **Wrong device ID:** a gateway (e.g. an RS485-to-TCP converter) forwards the requests to the device with the device
  ID set in the adapter. If the device does not answer, check the ID in the settings of the device.
- **"Illegal data address" (exception 2):** the device does not have one of the requested registers. The adapter
  reads neighbouring registers in one request, also the addresses in between: set
  "Max address gap to combine" to `0`. If that does not help, check the addresses (offset by one? see
  [Use aliases as address](#use-aliases-as-address)) or set "Max read request length" lower.
- **"Illegal function" (exception 1) when writing:** the device does not take the function code that was used for
  this register. Set the column "FC" of the register (expert mode) or enable
  [Try the other function code if a write fails](#try-the-other-function-code-if-a-write-fails).
- **Strange values (very large, negative or random):** the data type or byte order does not fit, see
  [Data types](#data-types). Values that are too large by 10, 100 or 1000: set the factor, e.g. `0.1`.
- **Values are not updated:** "Poll" must be enabled for holding registers that should be read.
- **Exception 0x0A or 0x0B (gateway path unavailable / target device failed to respond):** the gateway answers, but
  the device behind it does not: it is off, has another device ID or the RS485 wiring is wrong. `info.connection`
  (or with multiple device IDs `info.devices.<id>.connected`) is `false` then, although the connection to the
  gateway works.
- **What is sent and received:** set the log level of the instance to `silly`. Then every Modbus frame is logged with
  what it means and the raw bytes, e.g.
  `[modbus REQ] FC3 read holding registers, address 0, quantity 2 (txn 0x0001 unit 1) :: 00 01 00 00 00 06 01 03 00 00 00 02`.
  Set the level back afterwards, the log grows fast.

## SSL/TLS Support
For secure connections to devices that require SSL/TLS encryption (such as the Kostal KSEM Smart Energy Meter on
port 802), select "TCP with SSL/TLS" as the connection type. If the device asks for a client certificate, select it
in the connection settings. The certificates are managed in the ioBroker system settings (tab "Certificates").
A self-signed certificate of the device is accepted.

## Settings
### Partner IP Address
IP address of modbus partner.

### Port
TCP Port of modbus partner if configured as master (client) or own port if configured as slave(server).

### Device ID
Modbus Device ID (also called unit ID or slave ID). Important if a TCP/Modbus bridge is used. 0 to 255.

### Multiple device IDs
Only for a master. For a gateway or an RS485 bus with several devices: each register line gets its own "Slave ID".
Under "Per-device timeouts" a device that answers slowly can get its own read timeout. A device ID appears there
after it is used in the register tables; an empty field uses the global "Read timeout".

Every device gets the state `info.devices.<id>.connected`: `true` if it answered in the last poll cycle. A device
counts as answering for any answer, also an exception like "Illegal data address", but not for a timeout or the
exceptions 0x0A/0x0B with which a gateway reports that the device behind it does not answer. `info.connection` is
`false` only if no device answered.

### Serve polled data as TCP slave
Only for a master. The polled values are offered additionally as a Modbus TCP slave on "Proxy bind address" and
"Proxy port", e.g. for a second system that needs the same values but the device allows only one connection.
A write of another master to this slave is sent to the device. The connection of the other masters is shown in
`info.connectionSlave`.

### Bind address
Only for a slave: the IP address of the ioBroker host on which the slave listens. `0.0.0.0` = all addresses.

### Type
Slave (Server) or Master (Client).

### Select device by (serial)
For serial connections you can choose how the device is addressed:
- **Serial port**: pick a fixed port path (e.g. `COM3` or `/dev/ttyUSB0`).
- **USB device ID**: pick the device by its stable USB identifier (vendor ID / product ID / serial number). The actual port is resolved at start, so the connection keeps working even if the operating system assigns a different port name (e.g. after a reboot or replugging).

### Use aliases as address
Normally, all registers can have address from 0 to 65535. By using of aliases, you can define virtual address fields for every type of registers. Normally:
- discrete inputs are from 10001 to 20000
- coils are from 1 to 1000
- input registers are from 30001 to 40000
- holding registers are from 40001 to 60000

Every alias will be mapped internally to address, e.g., 30011 will be mapped to input register 10. and so on.

### Direct addresses
Used for binary inputs and coils.
Without this flag the bits will be addressed from like: `0 => 15, 1 => 14, 2 => 13, ..., 15 => 0`.
With this flag activated the bits will be addressed as: `0 => 0, 1 => 1, 2 => 2, ..., 15 => 15`.

### Do not align addresses to 16 bits (word)
Normally, the coils and the discrete inputs addresses are aligned to 16 bits.
Like addresses from 3 to 20 will be aligned to 0 up 32.
If this option is active, the addresses will not be aligned.

### Do not use multiple registers
If a slave does not support the "write multiple registers" command (FC16), activate this option: a value longer than
one register is written register by register with FC6.

### Use only multiple write registers
If a slave only supports the "write multiple registers" command, you can activate so the registers will be written always with FC15/FC16 command.

### Try the other function code if a write fails
Only for a master. Some devices take only FC6 or only FC16, and that per register: e.g. one holding register can be
written only with FC16 and another one only with FC6 (issue #811). A holding register without its own function code
(column "FC", see below) whose write times out or is answered with `ILLEGAL FUNCTION` is sent once more with the
other function code. If that works, the register is written with it until the adapter restarts, and the log names
the function code to set in the column "FC" to skip the first attempt. If it fails too, nothing is learned.

The first write of such a register takes longer, because it waits for the timeout. If only the answer to the first
attempt got lost, the device gets the value twice: do not enable this option for registers that trigger an action.

### Max address gap to combine
Only for a master. To need fewer requests, registers with small gaps between their addresses are read in one
request, and the addresses in between are read too. Some devices reject such a request ("Illegal data address"),
because they do not have the registers in the gap: set the gap to `0` then. Default 10.

### Round Real to
How many digits after comma for float and doubles.

### Data polling interval
Cyclic poll interval (Only relevant for master)

### Reconnect delay
Reconnection interval (Only relevant for master)

### Read timeout
Timeout for read requests in milliseconds. If no response is received from a slave at this time, the connection will be terminated.

### Pulse time
If pulse is used for coils, this defines the interval in milliseconds how long is the pulse.

### Wait time
Wait time between polling of two different device IDs in milliseconds.

### Max read request length
Maximal length of command READ_MULTIPLE_REGISTERS as the number of registers to read.

Some systems require first "write request" to deliver the data on "read request".
You can force this mode by setting of the "Max read request length" to 1.

"Max read request length (booleans)" is the same for coils and discrete inputs, as the number of bits.

**Notice:**
Some USB Modbus solutions (e.g. based on `socat`) can have trouble to work with `serialport` npm module.

There is a software [**Modbus RTU <-> Modbus RTU over TCP**](http://mbus.sourceforge.net/index.html) gateway to enable using of serial RTU over TCP protocol.

Both solutions **RTU over TCP** and **TCP** work well.

### Read interval
Delay between two read requests in milliseconds. Default 0.

### Write interval
Delay between two write requests in milliseconds. Default 0.

### Read retries, write retries, retry interval
Only for a master. A block read or a write that fails with a timeout or a lost connection is sent again up to this
number of times (0 = never, at most 3) before it fails. Each retry is logged at the info level as `[retry/k/N] ...`,
the warning comes only after the last attempt. A Modbus exception or an invalid response is not repeated.

With "Keep the connection on a timeout" a retry is sent on the open connection, otherwise the connection is
re-established first. The polling cycle waits during the retries, so keep the number low if several devices share
one RS485 bus. The retry interval is the delay before each retry in milliseconds (default 100).

### Keep the connection on a timeout
Only for a master over TCP, UDP or TCP with SSL. For gateways with several devices behind them: if one device does
not answer, only its request fails and the connection stays open for the other devices. The connection is still
re-established, when no device answers anymore.

### Disable connection error logging
Connection errors are not written to the log, e.g. for a device that is switched off at night.

### Update unchanged states
Normally, if the value has not changed, it will not be written into ioBroker.
This flag allows updating the value's timestamp by every cycle.

### Ignore transaction ID of responses
Only for a master over TCP, UDP or TCP with SSL. Normally a response is taken only if its transaction ID is the one of the request,
otherwise it is dropped with the warning `Dropped a response with transaction ID ...`. A stale or duplicated answer could otherwise be
taken for the next request, and the registers of another block would be stored (issue #829).
Enable this option only if the device does not echo the transaction ID, i.e. every response is dropped.

### Value Sanitization
Enable automatic sanitization of invalid register values (NaN, Infinity, extreme float values like ±3.4e38).
This feature helps prevent corrupted Modbus float values from propagating into ioBroker states, which is especially useful for devices like SolarEdge inverters that occasionally return invalid values due to timeouts or internal scaling errors.

When enabled, you can configure per-register sanitization options:
- **Sanitize**: Enable sanitization for this specific register
- **Sanitize Action**: Choose how to handle invalid values
  - *Keep Last Valid*: Keeps the last known valid value when an invalid value is detected
  - *Replace with 0*: Replaces invalid values with 0
- **Min Valid Value**: Optional minimum valid value threshold
- **Max Valid Value**: Optional maximum valid value threshold

Invalid values detected:
- `NaN` (Not a Number)
- `Infinity` or `-Infinity`
- Extreme float values (≥3.4e38 or ≤-3.4e38) - typical Modbus error values
- Values outside the configured min/max range

### Do not include addresses in ID
Do not add address in the generated ioBroker iD. `10_Input10` vs `_Input10`.

### Preserve dots in ID
With this flag the Name will be `Inputs.Input10`. Without => `Inputs_Input10`.

### Pad address in ID with zeros
The address in the ID gets leading zeros to 5 digits, so the states are sorted by address: `00011_Input` instead of
`11_Input`. Changing this option changes the IDs: the old states are deleted, so check scripts, aliases and history
settings that use them.

### Remove leading "_" in ID if address is not included
With "Do not include addresses in ID": `Input10` instead of `_Input10`.

### Read notification
Only for a slave. When an external master reads a register, a counter under `readNotify.<register id>` counts up
(selectable per register type). With "Counter expire time" the counter state expires after this time without reads
(0 = never), e.g. to notice that the master stopped reading.

## Parameters for a single address line in config
### Address
Modbus address to read.

### Slave ID
In case there are multiple slaves, then this is the ID if not the default one that is given in global config.

### Name
This is the name for the Parameter.

### Description
Parameter description.

### Unit
Unit of the Parameter.

### Type
Datatype to read from Bus. For details about the possible data types, see the section Data types.

### Length
Length of parameter. For most parameters, this is determined based on the data type, but for Strings this defines the length in Bytes / characters.

### Factor
This factor is used to multiply the read value from Bus for static scaling. So the calculation looks like following `val = x * Factor + Offset`.

### Offset
This offset is added to the read value after the above multiplication. So the calculation looks like following `val = x * Factor + Offset`.

### Formula
This field can be used for advanced calculations if Factor and Offset are not enough. **If this field is set, then the Factor and Offset fields are ignored.**
The Formula is executed by the eval() function. Therefore, all common functions are supported. Especially the Math functions. The formula must comply with JavaScript syntax, therefore, also take care about upper and lower cases.

In the formula, "x" has to be used for the read value from Modbus. E.g. `x * Math.pow(10, sf['40065'])`

Using the "sf" array (see above example), you can access other read modbus values if they are flagged as "Scale Factor" in the config (see below info on "SF" flag).

If the formula cannot be evaluated during runtime, then the Adapter writes a warning message to the log.

Another use case for formulas could also be to prevent implausible data with a formula like `x > 2000000 ? null : x`

A single bit of a register (e.g. a status word) can be read with a formula too: `(x >> 3) & 1` gives bit 3 as `0` or
`1`. Add the register once per bit, each line with its own name and formula.

### Role
ioBroker role to assign.

### Room
ioBroker room to assign.

### Poll
If activated, the values are polled in a predefined interval from a slave.

### WP
Write pulse

### CW
Cyclically write

### FC (Expert Mode, holding registers)
Function code for writes of this register: "FC6" (write single register, one request per register) or "FC16" (write
multiple registers). "Default" = as the settings say: FC16 with "Use only multiple write registers" and for registers
longer than one word, FC6 otherwise. For devices that take only one of them for some registers (issue #811).

### SF
Use value as a scaling factor.
This is necessary to be used by dynamic scaling factors which are on some systems provided through values on interface.
If a value is marked with this flag, then the value will be stored into a variable with the following naming convention: `sf['Modbus_address']`.
This variable can be then later used in any formula for other parameters. E.g., the following formula can set: `(x * sf['40065']) + 50;`

### Sanitize (Expert Mode)
Enable value sanitization for this register. Only available when "Value Sanitization" is enabled globally in the adapter settings.

### Sanitize Action (Expert Mode)
Choose the action to take when an invalid value is detected:
- **Keep Last Valid**: Retains the last known valid value
- **Replace with 0**: Replaces the invalid value with 0

### Min Valid / Max Valid (Expert Mode)
Optional minimum and maximum value thresholds for range validation. Values outside this range will be treated as invalid and sanitized according to the Sanitize Action.

## Data types
- `uint16be`  - `Unsigned 16 bit (Big Endian): AABB => AABB`
- `uint16le`  - `Unsigned 16 bit (Little Endian): AABB => BBAA`
- `int16be`   - `Signed 16 bit (Big Endian): AABB => AABB`
- `int16le`   - `Signed 16 bit (Little Endian): AABB => BBAA`
- `uint32be`  - `Unsigned 32 bit (Big Endian): AABBCCDD => AABBCCDD`
- `uint32le`  - `Unsigned 32 bit (Little Endian): AABBCCDD => DDCCBBAA`
- `uint32sw`  - `Unsigned 32 bit (Big Endian Word Swap): AABBCCDD => CCDDAABB`
- `uint32sb`  - `Unsigned 32 bit (Big Endian Byte Swap): AABBCCDD => BBAADDCC`
- `int32be`   - `Signed 32 bit (Big Endian): AABBCCDD => AABBCCDD`
- `int32le`   - `Signed 32 bit (Little Endian): AABBCCDD => DDCCBBAA`
- `int32sw`   - `Signed 32 bit (Big Endian Word Swap): AABBCCDD => CCDDAABB`
- `int32sb`   - `Signed 32 bit (Big Endian Byte Swap): AABBCCDD => BBAADDCC`
- `uint64be`  - `Unsigned 64 bit (Big Endian): AABBCCDDEEFFGGHH => AABBCCDDEEFFGGHH`
- `uint64le`  - `Unsigned 64 bit (Little Endian): AABBCCDDEEFFGGHH => HHGGFFEEDDCCBBAA`
- `uint8be`   - `Unsigned 8 bit (Big Endian): AABB => BB`
- `uint8le`   - `Unsigned 8 bit (Little Endian): AABB => AA`
- `int8be`    - `Signed 8 bit (Big Endian): AABB => BB`
- `int8le`    - `Signed 8 bit (Little Endian): AABB => AA`
- `floatbe`   - `Float (Big Endian): AABBCCDD => AABBCCDD`
- `floatle`   - `Float (Little Endian): AABBCCDD => DDCCBBAA`
- `floatsw`   - `Float (Big Endian Word Swap): AABBCCDD => CCDDAABB`
- `floatsb`   - `Float (Big Endian Byte Swap): AABBCCDD => BBAADDCC`
- `doublebe`  - `Double (Big Endian): AABBCCDDEEFFGGHH => AABBCCDDEEFFGGHH`
- `doublele`  - `Double (Little Endian): AABBCCDDEEFFGGHH => HHGGFFEEDDCCBBAA`
- `doublesw`  - `Double (Big Endian Word Swap): AABBCCDDEEFFGGHH => GGHHEEFFCCDDAABB`
- `doublesb`  - `Double (Big Endian Byte Swap): AABBCCDDEEFFGGHH => BBAADDCCFFEEHHGG`
- `string`    - `String 8 bit (Zero-end): ABCDEF\0 => ABCDEF\0`
- `stringle`  - `String 8 bit (Little Endian, Zero-end): ABCDEF\0 => BADCFE\0`
- `string16`  - `String 16 bit (Zero-end): \0A\0B\0C\0D\0E\0F\0\0 => ABCDEF\0`
- `string16le`- `String 16 bit (Little Endian, Zero-end): A\0B\0C\0D\0E\0F\0\0\0 => ABCDEF\0`
- `rawhex`    - `String with value in hex representation AABBCCDD.... => AABBCCDD....`

The following description was copied from [here](http://www.chipkin.com/how-real-floating-point-and-32-bit-data-is-encoded-in-modbus-rtu-messages/)

The point-to-point Modbus protocol is a popular choice for RTU communications if for no other reason than its basic convenience. The protocol itself controls the interactions of each device on a Modbus network, how the device establishes a known address, how each device recognizes its messages and how basic information is extracted from the data. In essence, the protocol is the foundation of the entire Modbus network.

Such a convenience does not come without any complications, however, and Modbus RTU Message protocol is no exception.
The protocol itself was designed based on devices with a 16-bit register length.
Consequently, special considerations were required when implementing 32-bit data elements.
This implementation settled on using two consecutive 16-bit registers to represent 32 bits of data or essentially 4 bytes of data.
It is within these four bytes of data that single-precision floating point data can be encoded into a Modbus RTU message.

### The Importance of Byte Order
Modbus itself does not define a floating point data type, but it is widely accepted that it implements 32-bit floating point data using the IEEE-754 standard.
However, the IEEE standard has no clear definition of the byte order of the data payload.
Therefore, the most important consideration when dealing with 32-bit data is that data is addressed in the proper order.

For example, the number 123/456.00 as defined in the IEEE 754 standard for single-precision 32-bit floating point numbers appears as follows:

![Image1](img/img1.png)

The effects of various byte orderings are significant. For example, ordering the 4 bytes of data that represent 123456.00 in a `B A D C` sequence in known as a “byte swap”. When interpreted as an IEEE 744 floating point data type, the result is quite different:

![Image2](img/img2.png)

Ordering the same bytes in a “C D A B” sequence is known as a “word swap”. Again, the results differ drastically from the original value of 123456.00:

![Image3](img/img3.png)

Furthermore, both a `byte swap` and a `word swap` would essentially reverse the sequence of the bytes altogether to produce yet another result:

![Image4](img/img4.png)

Clearly, when using network protocols such as Modbus, strict attention must be paid to how bytes of memory are ordered when they are transmitted, also known as the ‘byte order’.

### Determining Byte Order
The Modbus protocol itself is declared as a ‘big-Endian’ protocol, as per the Modbus Application Protocol Specification, V1.1.b:

**Modbus uses a “big-Endian” representation for addresses and data items. 
This means that when a numerical quantity larger than a single byte is transmitted, the most significant byte is sent first.**

Big-Endian is the most commonly used format for network protocols – so common, in fact, that it is also referred to as ‘network order’.

Given that the Modbus RTU message protocol is big-Endian, in order to successfully exchange a 32-bit datatype via a Modbus RTU message, the endianness of both the master and the slave must be considered. Many RTU master and slave devices allow specific selection of byte order, particularly in the case of software-simulated units. It only has to be ensured that both units are set to the same byte order.

As a rule of thumb, the family of a device’s microprocessor determines its endianness. Typically, the big-Endian style (the high-order byte is stored first, followed by the low-order byte) is generally found in CPUs designed with a Motorola processor. The little-Endian style (the low-order byte is stored first, followed by the high-order byte) is generally found in CPUs using the Intel architecture. It is a matter of personal perspective as to which style is considered ‘backwards’.

If, however, byte order and endianness are not a configurable option, you will have to determine how to interpret the byte. This can be done by requesting a known floating-point value from the slave. If an impossible value is returned, i.e., a number with a double-digit exponent or such, the byte ordering will most likely need modification.

### Practical Help
The FieldServer Modbus RTU drivers offer several function moves that handle 32-bit integers and 32-bit float values. More importantly, these function moves consider all different forms of byte sequencing. The following table shows the FieldServer function moves that copy two adjacent 16-bit registers to a 32-bit integer value.

| Function Keyword  | Swap Mode          | Source Bytes    | Target Bytes |
|-------------------|--------------------|-----------------|--------------|
| 2.i16-1.i32       | N/A                | [ a b ] [ c d ] | [ a b c d ]  |
| 2.i16-1.i32-s     | byte and word swap | [ a b ] [ c d ] | [ d c b a ]  |
| 2.i16-1.i32-sb    | byte swap          | [ a b ] [ c d ] | [ b a d c ]  |
| 2.i16-1.i32-sw    | word swap          | [ a b ] [ c d ] | [ c d a b ]  |

The following table shows the FieldServer function moves that copy two adjacent 16-bit registers to a 32-bit floating point value:

| Function Keyword  | Swap Mode          | Source Bytes    | Target Bytes |
|-------------------|--------------------|-----------------|--------------|
| 2.i16-1.ifloat    | N/A                | [ a b ] [ c d ] | [ a b c d ]  |
| 2.i16-1.ifloat-s  | byte and word swap | [ a b ] [ c d ] | [ d c b a ]  |
| 2.i16-1.ifloat-sb | byte swap          | [ a b ] [ c d ] | [ b a d c ]  |
| 2.i16-1.ifloat-sw | word swap          | [ a b ] [ c d ] | [ c d a b ]  |

The following table shows the FieldServer function moves that copy a single 32-bit floating point value to two adjacent 16-bit registers:

| Function Keyword | Swap Mode          | Source Bytes    | Target Bytes   |
|------------------|--------------------|-----------------|----------------|
| 1.float-2.i16    | N/A                | [ a b ] [ c d ] | [ a b ][ c d ] |
| 1.float-2.i16-s  | byte and word swap | [ a b ] [ c d ] | [ d c ][ b a ] |
| 1.float-2.i16-sb | byte swap          | [ a b ] [ c d ] | [ b a ][ d c ] |
| 1.float-2.i16-sw | word swap          | [ a b ] [ c d ] | [ c d ][ a b ] |

Given the various FieldServer function moves, the correct handling of 32-bit data is dependent on choosing the proper one. Observe the following behavior of these FieldServer function moves on the known single-precision decimal float value of 123456.00:

| 16-bit Values | Function Move    | Result    | Function Move    | Result        |
|---------------|------------------|-----------|------------------|---------------|
| 0x2000 0x47F1 | 2.i16-1.float    | 123456.00 | 1.float-2.i16    | 0x2000 0x47F1 |
| 0xF147 0x0020 | 2.i16-1.float-s  | 123456.00 | 1.float-2.i16-s  | 0xF147 0X0020 |
| 0x0020 0xF147 | 2.i16-1.float-sb | 123456.00 | 1.float-2.i16-sb | 0x0020 0xF147 |
| 0x47F1 0x2000 | 2.i16-1.float-sw | 123456.00 | 1.float-2.i16-sw | 0x47F1 0x2000 |

Notice that different byte and word orderings require the use of the appropriate FieldServer function move. Once the proper function move is selected, the data can be converted in both directions.

Of the many hex-to-floating point converters and calculators that are available on the Internet,
very few actually allow manipulation of the byte and word orders.
One such utility is located at www.61131.com/download.htm where both Linux and Windows versions of the utilities can be downloaded.
Once installed, the utility is run as an executable with a single dialog interface.
The utility presents the decimal float value of 123456.00 as follows:

![Image5](img/img5.png)

One can then swap bytes and/or words to analyze what potential endianness issues may exist between Modbus RTU master and slave devices.

## Export / Import of registers
With export / import functionality, you can convert all register data (only of one type) to a TSV (Tab-separated values) file and back to easily copy data from one device to another or to edit register in Excel.

You can share your schemas with other users in [modbus-templates,](https://github.com/ioBroker/modbus-templates) or you can find some register schemas there.

## Test
There are some programs in folder `test` to test the TCP communication:
- Ananas32/64 is a slave simulator (only holding registers and inputs, no coils and digital inputs)
- RMMS is a master simulator
- mod_RSsim.exe is a slave simulator. It can be that you need [Microsoft Visual C++ 2008 SP1 Redistributable Package](https://www.microsoft.com/en-us/download/details.aspx?id=5582) to start it (because of a Side-By-Side error).

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 9.8.0 (2026-12-19)
* (@GermanBluefox) The selected tab in the settings is visible again with the modern light theme of admin
* (@GermanBluefox, @Schimi1983) A device that does not answer is shown (@iobroker/modbus issue #45): any answer counts, also an exception, but not a timeout or the exceptions 0x0A/0x0B of a gateway whose device is off. With multiple device IDs every device gets the state `info.devices.<id>.connected`. `info.connection` is `false` only if no device answered in the poll cycle, also for a single device behind a gateway that is off. One warning when a device stops answering, one info when it answers again
* (@GermanBluefox) RTU (serial and RTU over TCP): an exception of the device (e.g. "Illegal data address") is reported at once and not after the read timeout
* (@LoPromise, @GermanBluefox) With the log level `silly` every Modbus frame is logged with what it means and the raw bytes, for all connection types, master and slave
* (@GermanBluefox) Updated `@iobroker/modbus` to 7.15.0

### 9.7.0 (2026-12-06)
* (@Schimi1983) README: quick start, common problems, the settings that were missing (e.g. multiple device IDs, max address gap, serving the data as TCP slave) and how to read single bits. The SSL section describes the certificate selection of the settings
* (@Schimi1983) Configuration: the role list of each register tab offers the roles that fit (on/off roles for coils and discrete inputs; number and text roles for registers, followed by the on/off roles for single bits). A new first row gets a fitting role instead of "level". A role that is set but not in the list stays visible and can still be imported in the TSV/CSV/JSON dialog
* (@Schimi1983) A formula of a register is prepared once and not again on every poll, which takes less time per poll. A formula with an error is reported once in the log and not on every poll
* (@Schimi1983) The states of the adapter itself get official roles: `info.pollTime`, `info.adapterStarts` and the read counters under `readNotify` get the role `value`. `info.adapterStarts` is read-only
* (@GermanBluefox) New data types "Double (Big Endian Word Swap)" (`doublesw`, the four registers in reverse order) and "Double (Big Endian Byte Swap)" (`doublesb`, the bytes of each register swapped) (issue #351)
* (@GermanBluefox) Data types in the README: the byte swap types (`uint32sb`, `int32sb`, `floatsb`) swap the bytes inside each register (`BBAADDCC`)
* (@GermanBluefox) Updated `@iobroker/modbus` to 7.14.0

### 9.6.0 (2026-12-05)
* (@GermanBluefox) Function code for writes per holding register: column "FC" (expert mode) with "FC6" or "FC16", for devices that take only one of them for some registers (issue #811)
* (@GermanBluefox) New option "Try the other function code if a write fails": a write that times out or is answered with ILLEGAL FUNCTION is sent once more with the other function code, which is then kept for the register until the restart (issue #811)
* (@GermanBluefox) "Do not use multiple registers": a value longer than one register is written completely. Only its first register was written
* (@Schimi1983) "Write interval" is kept between all writes. A write that came after the others were done was sent at once, and one that came while another write was on the way was sent at the same time
* (@GermanBluefox) Updated `@iobroker/modbus` to 7.13.0

### 9.5.2 (2026-12-05)
* (@Schimi1983) Device ID 0 is kept: it was changed to 1 when the configuration was saved, and the instance setting allows 0 to 255 now (issue #326)
* (@Schimi1983, @GermanBluefox) Updated `@iobroker/modbus` to 7.12.2: "Max address gap to combine" splits the read blocks also before a long register (e.g. a string). The gap was bridged, the block read registers that are not configured, and a device that does not have them rejected the whole block ("Illegal data address", issues #502, #581)
* (@GermanBluefox) Updated dependencies

### 9.5.1 (2026-11-28)
* (@Schimi1983, @GermanBluefox) Updated `@iobroker/modbus` to 7.12.1: a coil or holding register that is not polled keeps the written value after a write. The state was acknowledged with `null`, and a cyclic write of such a register stopped after the first write

## License
The MIT License (MIT)

Copyright (c) 2015-2026 Bluefox <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
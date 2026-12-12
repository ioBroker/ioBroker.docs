---
BADGE-Number of Installations: https://iobroker.live/badges/mqtt-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.mqtt.svg
BADGE-Test and Release: https://github.com/ioBroker/ioBroker.mqtt/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/mqtt/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.mqtt.svg
---
![](MQTT)
# MQTT Server and Client

## Description

[MQTT](http://mqtt.org/) (Message Queue Telemetry Transport) is a lightweight protocol 
used for communication between devices (M2M - machine-to-machine). 
It uses a model publisher-subscriber to send messages over TCP / IP protocol. 
The central part of the protocol is MQTT server or broker who has access to the 
publisher and the subscriber. This protocol is very primitive: a short title, without 
integrity (that is why the transmission is implemented on top of TCP), does not impose any restrictions 
on the structure, coding or database schema. The only requirement for the data in each packet - they 
must be accompanied by the identifier information channel. This identifier specification called Topic Name.

The MQTT Protocol requires a data broker. This is the Central idea of the technology. All devices send 
data only to the broker and receive data also from him only. After receiving the packet, the broker 
sends it to all devices on the network according to their subscription. For the device to get 
something from the broker, it must subscribe to a topic. Topics arise dynamically upon subscription 
or upon the arrival of the package with this topic. By subscribing to a topic, you can give up. Thus, 
topics are a convenient mechanism for organizing different kinds of relationships: one-to-many, 
many-to-one and many-to-many.

**Important points:**

*   the devices themselves establish communication with the broker, they may is behind a NAT and does not have static IP addresses,
*   you can use SSL to encrypt the traffic,
*   MQTT brokers allow you to connect to them through the WebSocket protocol on port 80,
*   different brokers may be interconnected by subscribing to messages from each other.

## Installation

Installation is on the **Driver** tab page of the [administration system](http://www.iobroker.net/?page_id=4179&lang=en). 
In the driver group **Network** find a line called **MQTT Adapter**, and press the 
button with the plus icon on the right side of the line.   

![](img/mqtt_1.png)

You will see a pop-up window driver installation, after installation, it will automatically close. 

![](img/mqtt_2.png)

If all goes well, on the **Settings driver** tab appears **mqtt.0** installed instance of the driver. 

![](img/mqtt_3.png)

## Setting

As stated above, MQTT protocol implies a broker and clients. ioBroker server can act as a broker and a client. 
Setting to specify the operating mode - the type (server / broker or the customer / subscriber) 
Consider every option.

### IoBroker working as MQTT broker

Basic settings if you intend to use the server/broker are shown in the picture: 

![](img/mqtt_4.png)

*   **Use WebSockets** - if there is a need to use WEB sockets for connection, you must install this option, with TCP server will run in parallel with the WebSocket server,
*   **Port** - the port to connect on TCP (default is 1883), a WebSocket server (see option above) runs on port +1 (default: 1884),
*   **SSL** - this option is used if you want to encrypt all traffic (TCP or the WebSocket), thus it is necessary to specify certificates - simply select from a list of pre-set (specified in the system settings, see the [systems management driver description](http://www.iobroker.net/?page_id=4179&lang=en)),
*   **authentication settings** (username and password) - indicate, if necessary a specific user authentication, this setting is always used in conjunction with an SSL-encryption option (not to transmit passwords in clear text over an insecure connection),
*   **Mask private values** - the template (or several comma-separated) to filter variables ioBroker, which will be sent to the client, you can use special characters to specify a group of messages (for example, `memRSS, mqtt.0` - can be transmitted all the variables memory status of all drivers and all **mqtt.0 driver** instance variables),
*   **To send only changes** - sending data to the client will be made only in case of change of a variable (if the state simply updates - the value is not changed, the customer message will not be sent) from the client will be accepted any message, even if the value has not changed,
*   **To give private values at startup** - for each successful client connection will be transferred to all known states (defined by the mask state) – in order to tell the client about the current state of the ioBroker,
*   **Post status subscribes** - immediately after the subscription will be sent to the customer value of the variable on which it is signed (at the first start or restart the client will receive the values of variables on which it is signed, can be used to initialize variables),
*   **The prefix for all values** - if the specified value, it will be added as a prefix to every sent topic, for example, if you specify iobroker/, then all topics sent along the following lines: `iobroker/mqtt/0/connected`,
*   **Output log for each change** - in the log file will display debugging information for each change,
*   **To send not only commands, but also the state (ack=true)** - if this option is not active, the client will only send variables/commands with ack=false, if the flag is set, then variables will be transferred regardless of the state of ack (false / true),
*   **The maximum length of the name of a topic** - the maximum number of characters for the description of the topic, including service.

As an example, consider the exchange of data between the client based on the [arduino board](https://www.arduino.cc/) and the broker is an instance of mqtt.0 driver system ioBroker.

*   - the client – the fee for developing [arduino UNO](https://www.arduino.cc/en/Main/ArduinoBoardUno) + [ethernet shield](https://store.arduino.cc/product/A000072) based on W5100 chip,
*   - to work with the ethernet board, use the standard [library](https://www.arduino.cc/en/Reference/Ethernet) for working with MQTT library [Pubsubclient](https://github.com/knolleary/pubsubclient),
*   - the AM2302 sensor (temperature and humidity) connected to pin_8 for the survey used a library with [DHTlib](https://github.com/RobTillaart/Arduino/tree/master/libraries/DHTlib) resource GitHub.com,
*   - LED **led_green** is connected to pin_9, control in discrete mode on/off
*   - broker – ioBroker system driver mqtt.

Format topics of data exchange:

*   `example1/send_interval` - client signed to change the transmission interval of the temperature readings and humidity (int value in seconds),
*   `example1/temp` - client publishes a specified temperature interval with DHT22 sensor (float type),
*   `example1/hum` - client publishes a specified humidity value intervals with DHT22 sensor (float type),
*   `example1/led` - the client is subscribed to the state change of the led (the text on/off or 0/1 or true/false).

Driver settings will be as follows: 

![](img/mqtt_5.png) 

Connecting via TCP (WebSocket is not necessary), default port 1883\. The client within the local network, so to encrypt traffic and authenticate the user is not necessary. We will send only the changes since the client signed on the send interval indications and led state to obtain information about the update (without changing the value) to a variable makes no sense. To publish the subscription - note this option, as when you first connect (or connected after disconnection) of the client, he must know the state of the variables on which it is signed (a current interval of sending and whether the LED is to be turned on). Setting to send variables ack = true or false is also worth noting, as a variable (which signed the client) can change any driver / script / VIS and any changes should be sent to the client. The complete code for the arduino board will look like this:

<pre>// Connecting libraries
#include
#include
#include //https://github.com/knolleary/pubsubclient
#include //https://github.com/RobTillaart/Arduino/tree/master/libraries/DHTlib
//Settings of a network
byte mac[] = {
  0xAB,
  0xBC,
  0xCD,
  0xDE,
  0xEF,
  0x31
};
byte ip[] = {
  192,
  168,
  69,
  31
}; //arduino board IP address
byte mqttserver[] = {
  192,
  168,
  69,
  51
}; // ioBroker server IP address

EthernetClient ethClient;
void callback(char * topic, byte * payload, unsigned int length);
PubSubClient client(mqttserver, 1883, callback, ethClient);

//Global variables
#define LED_pin 9
unsigned int send_interval = 10; // the sending interval of indications to the server, by default 10 seconds
unsigned long last_time = 0; // the current time for the timer
dht DHT;
#define DHT22_PIN 8
char buff[20];

// The processing function for incoming connections - reception of data on a subscription
void callback(char * topic, byte * payload, unsigned int length) {
  Serial.println("");
  Serial.println("-------");
  Serial.println("New callback of MQTT-broker");
  // let's transform a subject (topic) and value (payload) to a line
  payload[length] = '\0';
  String strTopic = String(topic);
  String strPayload = String((char * ) payload);
  // research that "arrived" from the server on a subscription::
  // Change of an interval of inquiry
  if (strTopic == "example1/send_interval") {
    int tmp = strPayload.toInt();
    if (tmp == 0) {
      send_interval = 10;
    } else {
      send_interval = strPayload.toInt();
    }
  }
  // Control of a LED
  if (strTopic == "example1/led") {
    if (strPayload == "off" || strPayload == "0" || strPayload == "false") digitalWrite(LED_pin, LOW);
    if (strPayload == "on" || strPayload == "1" || strPayload == "true") digitalWrite(LED_pin, HIGH);
  }
  Serial.print(strTopic);
  Serial.print(" ");
  Serial.println(strPayload);
  Serial.println("-------");
  Serial.println("");
}

void setup() {
  Serial.begin(9600);
  Serial.println("Start...");
  // start network connection
  Ethernet.begin(mac, ip);
  Serial.print("IP: ");
  Serial.println(Ethernet.localIP());
  // initialize input/output ports, register starting values
  pinMode(LED_pin, OUTPUT);
  digitalWrite(LED_pin, LOW); // when the LED is off
}

void loop() {
  // If the MQTT connection inactively, then we try to set it and to publish/subscribe
  if (!client.connected()) {
    Serial.print("Connect to MQTT-boker... ");
    // Connect and publish / subscribe
    if (client.connect("example1")) {
      Serial.println("success");
      // Value from sensors
      if (DHT.read22(DHT22_PIN) == DHTLIB_OK) {
        dtostrf(DHT.humidity, 5, 2, buff);
        client.publish("example1/hum", buff);
        dtostrf(DHT.temperature, 5, 2, buff);
        client.publish("example1/temp", buff);
      }
      // subscribe for an inquiry interval
      client.subscribe("example1/send_interval");
      // subscribe to the LED control variable
      client.subscribe("example1/led");
    } else {
      // If weren't connected, we wait for 10 seconds and try again
      Serial.print("Failed, rc=");
      Serial.print(client.state());
      Serial.println(" try again in 10 seconds");
      delay(10000);
    }
    // If connection is active, then sends the data to the server with the specified time interval
  } else {
    if (millis() & gt;
      (last_time + send_interval * 1000)) {
      last_time = millis();
      if (DHT.read22(DHT22_PIN) == DHTLIB_OK) {
        dtostrf(DHT.humidity, 5, 2, buff);
        client.publish("example1/hum", buff);
        dtostrf(DHT.temperature, 5, 2, buff);
        client.publish("example1/temp", buff);
      }
    }
  }
  // Check of incoming connections on a subscription
  client.loop();
}
</pre>

The result of the part of the broker (temperature and humidity data is updated with the preset time period): 

![](img/mqtt_6.png)

The result of the client-side (incoming data subscription output to the console for debugging): 

![](img/mqtt_server4.jpg)

### IoBroker working as MQTT-client

For instance, MQTT driver earned as a client / subscriber - you need to choose the appropriate type of configuration. 
In this set of options will change slightly: 

![](img/mqtt_4.png)

*   **Connection settings** - specify the URL and port of the broker (if you want to encrypt traffic, indicate SSL) - settings to connect to the broker,
*   **Authentication settings** - user name and password, if the broker requires authentication (it is appropriate to use SSL to avoid transmitting the password in clear text),
*   **Patterns** - a mask for variables for which the customer subscribes (variables broker), the values are listed separated by commas, the # (pound) is used to indicate the set,
*   **Mask private values** - filter variables that should be published (client variables) whose values are listed separated by commas, for indicating a set use the symbol * (asterisk),
*   **To send only changes** - the client will publish only the variables that changed value (according to mask),
*   **To give private values at startup** - if this option is checked, the will be <span id="result_box" lang="en"><span title="Publish all states at start - Publish all states (defined by state mask) every time by connection establishment to announce own available states and their values. ">published all the States (according to mask) every time a connection is established, to declare the available variables and their values,</span></span>
*   **The prefix for all values** - if the specified value, it will be added as a prefix to each published topic, for example, if you specify client1 /, then all topics will be published the following lines: `client1/javascript/0/cubietruck`,
*   **Output log for each change** - in the log file will display debugging information for each change,
*   **To send not only the team, but also the state (ack = true)** - if this option is not checked, the broker only sent variables / commands with ack = false, if the option to note that will be sent to all data, regardless of ack = true or ack = false,
*   **The maximum length of a topic** - the maximum number of characters for the description of the topic, including service.

Examples for setting the subscription mask variables (patterns). Consider topics:

*   "Sport"
*   "Sport/Tennis"
*   "Sport/Basketball"
*   "Sport/Swimming"
*   "Sport/Tennis/Finals"
*   "Sport/Basketball/Finals"
*   "Sport/Swimming/Finals"

If you want to subscribe to a certain set of topics, you can use the characters # (pound sign) or + (plus sign).

*   "Sport/Tennis/#" (subscription only "Sport/Tennis" and "Sport/Tennis/Finals")
*   "Sport/Tennis/+" (subscription only "Sport/Tennis/Finals", but not "Sport/Tennis")

For JMS topics, if you want to subscribe to all topics "Finals", you can use the characters # (pound sign) or + (plus sign)

*   "Sport/#/Finals"
*   "Sport/+/Finals"

For MQTT topics if you want to subscribe to all topics "Finals", you can use the + (plus sign)

*   "Sport/+/Finals"

As an example, consider the exchange of data between the two systems ioBroker. There is a working system ioBroker for 
BananaPi-Board (IP address 192.168.69.51), it launched MQTT driver in the server/broker mode from the example above. 
To the server connects a client that publishes data from the sensor DHT22 – temperature and humidity, 
as well as signed variables of interval measurement transmission and the status led (enable/disable) – in the example above. 
The second operating system ioBroker on the Board Cubietruck, it will run the MQTT driver in a client/subscriber mode. 
He signs up for the variables temperature and humidity of the broker (which, in turn, receives from another client) 
and will publish all the script variables - [the state of the battery](http://www.iobroker.net/?page_id=4268&lang=ru#_Li-polLi-ion) 
board (only the changes). Client configuration will be similar to the following: 

![](img/mqtt_7.png)

Connection type – the customer/subscriber indicates the IP address of the broker and the port (default 1883). 
Traffic encryption and authentication is not needed. 

Mask for the subscriptions (Patterns) - `mqtt/0/example1/hum,mqtt/0/example1/temp` - client is subscribed only 
on temperature and humidity (values separated by comma without spaces). 

Mask the data for publication - `javascript.0.cubietruck.battery.*` - publish all the script 
variables `cubietruck` in the group `battery` driver `javascript.0`. 

To send only the changes - send 
state variables batteries (makes no sense to send if the value has not changed). To give private values 
at startup – when starting the driver, the client immediately will release all variables according to the 
mask – even if they are null or empty to create variables in the broker. 

To send data with ack=false, 
variables work battery updated driver javascript, so they are always ack=false. The result of the work 
on the client side (temperature and humidity data of another customer - see the example above): 

![](img/mqtt_9.png)

The result of the broker (status data of the battery client): 

![](img/mqtt_11.png)

## Application - MQTT gateway protocols - ModBus RTU

Driver MQTT can be used as a gateway for various protocols to connect new devices to the 
system ioBroker or any other. A universal basis for the development of such solutions are 
arduino boards. In a network many examples, libraries and best practices. A huge community 
is working with these controllers, and the system integrated a variety of devices/equipment/devices. 

For example, consider the common industrial protocol ModBus. In ioBroker system has a driver to work with it - version 
ModBus TCP (over ethernet). A set of sensors, controllers and actuators work physically on the RS-485 Network / 232 and ModBus RTU protocol. 
In order to integrate them can be applied MQTT Gateway - ModBus RTU based on arduino platform. Consider an example. 

<span style="text-decoration: underline;">**There is a temperature and humidity sensor**</span> (for the test on the basis of arduino pro mini board DHT22 Sensor), 
that outputs data via ModBUS RTU:

*   Port UART (you can use MAX485 chip to convert RS-485 interface) running at 9600 with options 8E1 (1 start bit, 8 data bits, 1 Even parity bit, 1 stop bit),
*   the address of the ModBus – 10,
*   temperature address 0 the value multiplied by 10 (the reader function 3),
*   humidity – address 1 value multiplied by 10 (read function 3),
*   PWM LED address 2 value 0...1023 to check the recording function (write function 6).

Connection scheme: 

![](img/mqtt_example-modbus1.jpg) 
by Fritzing

Code for arduino pro mini controller produces the following:

<pre>
#include  //https://github.com/RobTillaart/Arduino/tree/master/libraries/DHTlib
#include  //https://code.google.com/archive/p/simple-modbus/
#include  //https://github.com/PaulStoffregen/MsTimer2
// modbus registers
enum {
    TEMP,
    HUM,
    PWM,
    TEST,
    HOLDING_REGS_SIZE
};
#define ID_MODBUS 10 // modbus address of the slave device
unsigned int holdingRegs[HOLDING_REGS_SIZE]; // modbus register array
// temperature and humidity sensor DHT22
dht DHT;
#define DHT22_PIN 2
#define LED 9 // LED is connected to the PWM pin-9
void setup()
{
    // configure the modbus
    modbus_configure(& Serial, 9600, SERIAL_8E1, ID_MODBUS, 0, HOLDING_REGS_SIZE, holdingRegs);
    holdingRegs[TEST] = -157; // for the test of the negative values
    // initialize a timer for 2 seconds update data in temperature and humidity registers
    MsTimer2::set(2000, read_sensors);
    MsTimer2::start(); // run timer
    pinMode(LED, OUTPUT); // LED port initialization
}
// the function launched by timer each 2 seconds
void read_sensors()
{
    if (DHT.read22(DHT22_PIN) == DHTLIB_OK) {
        if
            data from the sensor DHT22 managed to be read
                // we write integer value in the register of humidity
                holdingRegs[HUM]
                = 10 * DHT.humidity;
        // we write integer value in the register of temperature
        holdingRegs[TEMP] = 10 * DHT.temperature;
    }
    else {
        // if it wasn't succeeded to read data from the sensor DHT22, we write zero in registers
        holdingRegs[HUM] = 0;
        holdingRegs[TEMP] = 0;
    }
}
void loop()
{
    modbus_update(); // modbus data update
    // data from the LED control register transmit to the PWM (bit shift by 2 bits)
    analogWrite(LED, holdingRegs[PWM] >> 2);
}
</pre>

To test the operation code and schema, you can connect to port serial board (for example, using a USB-UART Converter) 
and a special program to interview just made the temperature sensor and humidity with ModBus RTU interface. 
For the survey can be used, for example, [qmodbus](http://qmodbus.sourceforge.net/) or any other program. 

Settings:

- port (choose from the list which port is connected to the serial Arduino boards);
- speed and other parameters – 9600 8E1;
- slave id: 10, read: function No. 3 read holding registers, starting address: 0, number of registers: 3,
- slave id: 10, record: function No. 6 write single register start address: 2,

The answer in the program when reading should be approximately the following: 

![](img/mqtt_example-modbus2.jpg)

The answer in the program when recording: 

![](img/mqtt_example-modbus3.jpg)

<span style="text-decoration: underline;">**Now configure the gateway itself and connect it to the iobroker**</span> 

The gateway will be based on the 
platform arduino MEGA 2560 with ethernet shield - client MQTT, broker - an instance mqtt.0 ioBroker system driver. 
Choosing the MEGA 2560 due to the fact that on this Board more than one UART port, respectively, is 
zero Serial0 (pin_0 (RX) and pin_1 (TX)) or simply Serial – use to output debug messages, and Serial1 (pin_19 (RX) and pin_18 (TX)) – for slave via ModBus.

* the client – the fee for developing arduino MEGA 2560 + ethernet shield based on W5100 chip;
* to work with the ethernet board uses the [standard library](https://www.arduino.cc/en/Reference/Ethernet) 
  for working with MQTT library [Pubsubclient](https://github.com/knolleary/pubsubclient);
* for the survey on the modbus use library [SimpleModbus](https://code.google.com/archive/p/simple-modbus/) version master;
* survey on UART port (just connect the RX port master, TX port slave and respectively TX port master, RX port slave), transmission control port is not used (it is for RS-485);
* port settings: speed 9600, 8Е1;
* the address of the slave device 10, a function of reading number 3 (read holding registers), recording function no. 6 (write single register);
* broker – ioBroker system driver mqtt.

Format topics of data exchange:

* `modbusgateway/send_interval` - client signed to change the transmission interval of the temperature readings and humidity (int value in seconds),
* `modbusgateway/temp` - client publishes with a a given interval the value of the temperature sensor DHT22 (type float),
* `modbusgateway/hum` - the client publishes with a given interval the value of the humidity sensor DHT22 (type float),
* `modbusgateway/led` - the client is subscribed to the state change of the led (PWM control value 0...1024).

СThe connection diagram will look something like this: 

![](img/mqtt_example-modbus6.jpg)

For the test slave device energized from the master device. The Master in turn will work from the USB port, which is being debug (Serial0). 
Driver settings will be as follows: 

![](img/mqtt_14.png)

Connecting via TCP (WebSocket is not necessary), default port 1883\. The client within the local network, so to encrypt traffic and authenticate the user is not necessary. We will send only the changes since the client signed on the send interval indications and led state to obtain information about the update (without changing the value) to a variable makes no sense. To publish the subscription - note this option, as when you first connect (or connected after disconnection) of the client, he must know the state of the variables on which it is signed (a current interval of sending and whether the LED is to be turned on). Setting to send variables ack = true or false is also worth noting, as a variable (which signed the client) can change any driver / script / VIS and any changes should be sent to the client. The complete code for the arduino board will look like this:

<pre class="">// Connecting libraries
#include 
#include 
#include  //https://github.com/knolleary/pubsubclient
#include  //https://github.com/RobTillaart/Arduino/tree/master/libraries/DHTlib

// Settings of a network
byte mac[] = { 0xAB, 0xBC, 0xCD, 0xDE, 0xEF, 0x31 };
byte ip[] = { 192, 168, 69, 31 }; // arduino board IP address
byte mqttserver[] = { 192, 168, 69, 51 }; // ioBroker server IP address
EthernetClient ethClient;
void callback(char* topic, byte* payload, unsigned int length);
PubSubClient client(mqttserver, 1884, callback, ethClient);
// Global variables
unsigned int send_interval = 10; // the sending interval of indications to the server, by default 10 seconds
unsigned long last_time = 0; // the current time for the timer
dht DHT;
#define DHT22_PIN 8
char buff[20];

//The processing function for incoming connections - reception of data on a subscription
void callback(char* topic, byte* payload, unsigned int length)
{
    Serial.println("");
    Serial.println("-------");
    Serial.println("New callback of MQTT-broker");
    // let's transform a subject (topic) and value (payload) to a line
    payload[length] = '\0';
    String strTopic = String(topic);
    String strPayload = String((char*)payload);
    // Research that "arrived" from the server on a subscription:
    // Change of an interval of inquiry
    if (strTopic == "example2/send_interval") {
        int tmp = strPayload.toInt();
        if (tmp == 0) {
            send_interval = 10;
        }
        else {
            send_interval = strPayload.toInt();
        }
    }
    Serial.print(strTopic);
    Serial.print(" ");
    Serial.println(strPayload);
    Serial.println("-------");
    Serial.println("");
}

void setup()
{
    Serial.begin(9600);
    Serial.println("Start...");
    // start network connection
    Ethernet.begin(mac, ip);
    Serial.print("IP: ");
    Serial.println(Ethernet.localIP());
    // initialize input/output ports, register starting values
}

void loop()
{
    // If the MQTT connection inactively, then we try to set it and to publish/subscribe
    if (!client.connected()) {
        Serial.print("Connect to MQTT-boker... ");
        // Connect and publish / subscribe
        if (client.connect("example2")) {
            Serial.println("success");
            // Value from sensors
            if (DHT.read22(DHT22_PIN) == DHTLIB_OK) {
                dtostrf(DHT.humidity, 5, 2, buff);
                client.publish("example2/hum", buff);
                dtostrf(DHT.temperature, 5, 2, buff);
                client.publish("example2/temp", buff);
            }
            // Subscribe for an inquiry interval
            client.subscribe("example2/send_interval");
        }
        else {
            // If weren't connected, we wait for 10 seconds and try again
            Serial.print("Failed, rc=");
            Serial.print(client.state());
            Serial.println(" try again in 10 seconds");
            delay(10000);
        }
        // If connection is active, then sends the data to the server with the specified time interval
    }
    else {
        if (millis() & gt; (last_time + send_interval * 1000)) {
            last_time = millis();
            if (DHT.read22(DHT22_PIN) == DHTLIB_OK) {
                dtostrf(DHT.humidity, 5, 2, buff);
                client.publish("example2/hum", buff);
                dtostrf(DHT.temperature, 5, 2, buff);
                client.publish("example2/temp", buff);
            }
        }
    }
    // Check of incoming connections on a subscription
    client.loop();
}
</pre>

This solution can be used as a prototype (example) ModBus network in your automation system. The data from the slave is 
transmitted with the desired spacing in the ioBroker. 

![](img/mqtt_10.png)

MQTT client signed variables and redirects needed in slave-device on the ModBus network. 

![](img/mqtt_example-modbus5.jpg)

## Application - connecting mobile clients

Recently MQTT protocol became very common due to the simplicity, economy of the traffic and the elaboration of good libraries for different platforms. 
There are many programs to work with MQTT on mobile devices, for example [IoT MQTT Dashboard](https://play.google.com/store/apps/details?id=com.thn.iotmqttdashboard&hl=en). 
With this program you can connect to the MQTT broker in a local network or the Internet. 

Consider an example, in the role of the broker will be the ioBroker system, to which using MQTT to connect the client – application 
IoT MQTT Dashboard. 

In this example, we control the light controller [MegaD-328](http://www.ab-log.ru/smart-house/ethernet/megad-328), 
which is connected to the ioBroker with the driver [MegaD](http://www.iobroker.net/?page_id=4052&lang=en). 
Controls relay (MegaD port **P7**) light in the lobby, a special script, which is signed by the state 
of the port - button **P0** and MQTT-variable state **mqtt.0.remotectrl.light.hall**, which will publish the mobile client. 
This script toggles the state of the port that is bound to the switch (port P7), ie inverts it. 

It turns out that each time you press the button, electrically connected to port **P0** (caught the **true** state) and every 
time you publish variable **mqtt.0.remotectrl.light.hall** value as **true**, the port **P7** to turn on or off the light. 
The text of the script will be like this:

<pre>
// Control of lighting in the hall by means of the button p0 port of the MegaD controller the driver instance megad.0
on({ id : 'megad.0.p0_P0', change : 'any' }, function(obj) {
    if (obj.newState.val != = '' || typeof obj.newState.val != = "undefined") {
        if (obj.newState.val == = true) {
            if (getState('megad.0.p7_P7').val == = true) {
                setState('megad.0.p7_P7', false);
            }
            else {
                setState('megad.0.p7_P7', true);
            }
        }
    }
});
// Control of lighting in the hall is remote on MQTT a topic "mqtt.0.remotectrl.light.hall"
on({ id : 'mqtt.0.remotectrl.light.hall', change : 'any' }, function(obj) {
    if (obj.newState.val != = '' || typeof obj.newState.val != = "undefined") {
        if (obj.newState.val == = true) {
            if (getState('megad.0.p7_P7').val == = true) {
                setState('megad.0.p7_P7', false);
            }
            else {
                setState('megad.0.p7_P7', true);
            }
        }
    }
});
</pre>

Connect button and light bulbs to MegaD controller: 

![](img/mqtt_mobile1.jpg)

MQTT driver settings: 

![](img/mqtt_14.png)

The mobile client can publish data to variable mqtt.0.remotectrl.light.hall and signs up for a real port status MegaD – megad.0.p7_P7. 

The configure publishing and subscriptions: 

![](img/mqtt_example-mobile3.png)

![](img/mqtt_example-mobile4.png)

In total for one channel light control turn the control window (publish) and subscription window is a real condition light 
relay (for feedback): 

![](img/mqtt_example-mobile5.png) 

![](img/mqtt_example-mobile6.png)

## Application - working with cloud servers

The example described above has several disadvantages. First, it is not always the mobile client may be on the same local network as the server ioBroker, and secondly, even if you implement port forwarding in the Internet and to protect the connection, not always the server itself ioBroker can accept incoming connection (located behind a NAT which has no access to settings). In the global network many different services that support MQTT - paid and free, for example sending weather data, geolocation, etc. Some services may act as MQTT protocol broker and can be used as a gateway (bridge) to output data from ioBroker the global network, or to obtain data in ioBroker. As an example, consider the work of the bundles:

*   server / broker - service [cloudmqtt.com](https://www.cloudmqtt.com/) (there is a free tariff),
*   customer/subscriber – the ioBroker system with access to the Internet, publishes data of temperature and humidity (see [example above](http://www.iobroker.net/?page_id=6435&lang=en#ioBroker_working_as_MQTT-broker)), publishes the real status of ports **P7-P13** (relay driver MegaD **megad.0** – light control), subscribing to properties of the remote light control (an instance of the driver mqtt **mqtt.0**),
*   customer/subscriber – the application of [IoT MQTT Dashboard](https://play.google.com/store/apps/details?id=com.thn.iotmqttdashboard&hl=en) to work remotely – subscribe to sensor data of temperature and humidity, subscription to the real status of ports **P7-P13** (relay driver MegaD **megad.0**), publication of variables of a remote control light (driver instance **mqtt.0**).

The result is the following structure: 

![](img/mqtt_cloud1.jpg)

Bundle driver **mqtt.1** (broker) – Arduino UNO + Ethernet + DHT22 (client) 
as in [the example above](http://www.iobroker.net/?page_id=6435&lang=en#ioBroker_working_as_MQTT-broker) with a few modifications. 
Configuring an instance of the mqtt **driver.1**: 

![](img/mqtt_14.png)

Code for the arduino platform:

<pre class="">// Connecting libraries
#include 
#include 
#include  //https://github.com/knolleary/pubsubclient
#include  //https://github.com/RobTillaart/Arduino/tree/master/libraries/DHTlib

// Settings of a network
byte mac[] = { 0xAB, 0xBC, 0xCD, 0xDE, 0xEF, 0x31 };
byte ip[] = { 192, 168, 69, 31 }; // arduino board IP address
byte mqttserver[] = { 192, 168, 69, 51 }; // ioBroker server IP address
EthernetClient ethClient;
void callback(char* topic, byte* payload, unsigned int length);
PubSubClient client(mqttserver, 1884, callback, ethClient);
// Global variables
unsigned int send_interval = 10; // the sending interval of indications to the server, by default 10 seconds
unsigned long last_time = 0; // the current time for the timer
dht DHT;
#define DHT22_PIN 8
char buff[20];
//The processing function for incoming connections - reception of data on a subscription
void callback(char* topic, byte* payload, unsigned int length)
{
    Serial.println("");
    Serial.println("-------");
    Serial.println("New callback of MQTT-broker");
    // let's transform a subject (topic) and value (payload) to a line
    payload[length] = '\0';
    String strTopic = String(topic);
    String strPayload = String((char*)payload);
    // Research that "arrived" from the server on a subscription:
    // Change of an interval of inquiry
    if (strTopic == "example2/send_interval") {
        int tmp = strPayload.toInt();
        if (tmp == 0) {
            send_interval = 10;
        }
        else {
            send_interval = strPayload.toInt();
        }
    }
    Serial.print(strTopic);
    Serial.print(" ");
    Serial.println(strPayload);
    Serial.println("-------");
    Serial.println("");
}

void setup()
{
    Serial.begin(9600);
    Serial.println("Start...");
    // start network connection
    Ethernet.begin(mac, ip);
    Serial.print("IP: ");
    Serial.println(Ethernet.localIP());
    // initialize input/output ports, register starting values
}

void loop()
{
    // If the MQTT connection inactively, then we try to set it and to publish/subscribe
    if (!client.connected()) {
        Serial.print("Connect to MQTT-boker... ");
        // Connect and publish / subscribe
        if (client.connect("example2")) {
            Serial.println("success");
            // Value from sensors
            if (DHT.read22(DHT22_PIN) == DHTLIB_OK) {
                dtostrf(DHT.humidity, 5, 2, buff);
                client.publish("example2/hum", buff);
                dtostrf(DHT.temperature, 5, 2, buff);
                client.publish("example2/temp", buff);
            }
            // Subscribe for an inquiry interval
            client.subscribe("example2/send_interval");
        }
        else {
            // If weren't connected, we wait for 10 seconds and try again
            Serial.print("Failed, rc=");
            Serial.print(client.state());
            Serial.println(" try again in 10 seconds");
            delay(10000);
        }
        // If connection is active, then sends the data to the server with the specified time interval
    }
    else {
        if (millis() & gt; (last_time + send_interval * 1000)) {
            last_time = millis();
            if (DHT.read22(DHT22_PIN) == DHTLIB_OK) {
                dtostrf(DHT.humidity, 5, 2, buff);
                client.publish("example2/hum", buff);
                dtostrf(DHT.temperature, 5, 2, buff);
                client.publish("example2/temp", buff);
            }
        }
    }
    // Check of incoming connections on a subscription
    client.loop();
}</pre>

The result of the work - **mqtt.1** driver objects: 

![](img/mqtt_12.png)

Now let's set up publish/subscribe data to the cloud. For a start, register on the site [cloudmqtt.com](https://www.cloudmqtt.com/), select 
the desired rate, create instance, get settings: 

![](img/mqtt_example-cloud4.jpg)

For greater security it is better to create a separate user, assume that it will be user **iobroker**with the password **1234**. 
Give user permission to read and write in any topic: 

![](img/mqtt_example-cloud5.jpg)

Next set the instance of the mqtt **driver.0** to connect as a client/subscriber cloud broker and a list of publications/subscriptions: 

![](img/mqtt_8.png)

*   connection type – the customer/subscriber,
*   connection settings – specify the URL issued in the control panel [cloudmqtt.com](https://www.cloudmqtt.com/) the port will use **22809**that works with **SSL**,
*   in the authentication options specify the user name and password,
*   patterns – our client ioBroker will be signed on all the topics that are in the cloud, so you specify here the number sign (**#**), you can use a mask to selectively subscribe,
*   mask of the eigenvalues client will publish to the server **temperature/humidity** and the status of all ports megaD (ports with relay P7-P13),this field separated by a comma specify the required variables: **mqtt.1.example2.hum,mqtt.1.example2.temp,megad.0.p7_P7,megad.0.p8_P8,megad.0.p9_P9,megad.0.p10_P10,megad.0.p11_P11,megad.0.p12_P12,megad.0.p13_P13**,
*   to send only changes – put a tick, will publish only the changes,
*   to give your own values at the start – just specify to create topics,
*   to send not only commands, but also the state (ack=true) – it should be noted that setting both the temperature/humidity updated driver mqtt (ack=true).

Settings saved, make sure that the connection is established (on the control panel [cloudmqtt.com](https://www.cloudmqtt.com/) watch the log server). 
After some time, data will appear (in the panel link **WebsocketUI**): 

![](img/mqtt_example-cloud7.jpg)

In the end, it remains only to configure a mobile client, for example [IoT MQTT Dashboard](https://play.google.com/store/apps/details?id=com.thn.iotmqttdashboard&hl=en). 
Create a new connection: 

![](img/mqtt_example-cloud8.png)

Create topics for publication (for example, lighting of the hall - port **P7** MegaD): 

![](img/mqtt_example-cloud9.png)

then create subscription for the topics (temperature, humidity, hall light on port **P7** MegaD): 

![](img/mqtt_example-cloud10.png)

![](img/mqtt_example-cloud11.png)

![](img/mqtt_example-cloud12.png)

In the end, your dashboard might look something like this: 

![](img/mqtt_example-cloud13.png)

![](img/mqtt_example-cloud14.png)

After the creation of the publications on a mobile device, in the driver instance **mqtt.0** system ioBroker should appear variable 
light control that should be used in the script for lighting 
control (see [example above](http://www.iobroker.net/?page_id=6435&lang=en#Application_8211_connecting_mobile_clients)): 

![](img/mqtt_13.png)

Congratulations! Now you can control the system ioBroker and receive data via a cloud service!

## Changelog
### **WORK IN PROGRESS**
- (@Schimi1983) Server mode: no more warnings "setTimeout called, but adapter is shutting down" when the instance stops while devices are connected
- (@Schimi1983) New instances start with *Only retained values* for "On subscribe send" (like other MQTT brokers, so a command is not repeated on every reconnect) and, in client mode, with MQTT 5.0 (falls back to 3.1.1 if the broker does not support it). Existing instances keep their settings (#735)

### 9.4.0 (2026-12-10)
- (@Schimi1983) Server mode: less CPU load with many states. Sending many values to an MQTT 5 client that is slow to confirm them no longer counts its whole queue for every message (20000 values took about 2 s before). A state without object is looked up in the database at most once a minute, no longer for every client and every change; a state of this instance is sent right away when its object is created
- (@GermanBluefox, @Schimi1983) Server mode: a message that changes the type of its state (e.g. `x` after `1`) no longer gets overtaken by the next message of the topic. Before, `1`, `x`, `2` sent quickly one after the other were written and forwarded as `1`, `2`, `x`, so the state ended with the older value, and a burst on a new topic could make the type flip instead of becoming "mixed"
- (@GermanBluefox) Client: loop protection (#414) also works when the state change arrives before setState resolved (js-controller 8) and with several values in flight (#732)
- (@GermanBluefox) New setting "Send all states again every (s)" (0 = off, the default). Client mode publishes all states of the state mask again in this interval, even if they did not change. Server mode sends every client the values of its subscriptions again, as on connect; "Do not replay topics" and *Only retained values* apply. A round that the broker never confirms does not stop the following ones (#371)
- (@GermanBluefox) "Mask to publish own states": an entry with `!` in front excludes states from publishing, e.g. `*, !system.*, !javascript.0.private.*`. Excluded states are not sent on a change, and in client mode also not with "Publish all states at start". Entries without `!` work as before (#157)
- (@GermanBluefox) Client mode: a broker that requires a client certificate (e.g. mosquitto with `require_certificate true`) can be used. The fields "Public certificate", "Private certificate" and "Chained certificate" are now also shown in client mode with "Secure" on. "Test connection" uses the TLS settings of the instance (client certificate, root certificate, "Reject unauthorized servers"); before it ignored them. If the broker refuses the client because of its certificate, the log says which setting helps (#202)
- (@GermanBluefox) Server mode, QoS 1/2: MQTT 3.1.1 clients no longer get an unconfirmed message again every 2 seconds while the connection stands, only after a reconnect with a kept session, as MQTT 5 clients and as with mosquitto. Over TCP a message is not lost while the connection stands; the repetition mostly hit slow clients, which then confirmed it twice. A client that switched off keep alive (0) is disconnected when a message stays unconfirmed for 20 seconds, now also with MQTT 5, so its session sends the message after the reconnect (#715)
- (@GermanBluefox) Server mode: a forwarded message no longer gets a higher QoS than it was published with, e.g. a QoS 0 message reaches a QoS 2 subscription with QoS 0 (before it was always sent with the QoS of the subscription). Values from ioBroker and the values sent on subscribe or connect keep the QoS of the subscription. If several subscriptions of a client match a topic, the client gets one message with the highest QoS of them, with MQTT 5 it carries the identifiers of all of them, and "No Local" / "Retain As Published" take all of them into account. A QoS 0 message kept for an offline client is sent once after the reconnect instead of at every reconnect (#715)
- (@Schimi1983) Client mode: messages that arrive quickly one after the other on a new topic are all written, in the order they came; before, only the first one was written and the others were lost. If the object of a topic cannot be created, the next message tries again instead of the topic staying blocked until a restart
- (@Schimi1983) Server mode: messages that a client sends quickly one after the other to a new topic are written in the order they came; before, the first one could overwrite the later ones. Topics of instance 10 and higher (e.g. `mqtt/10/a`) are no longer taken for topics of instance 1. A "publish" mask in MQTT notation like `mqtt/0/#` now works (`mqtt.0.*`), and a `sendTo` without topic or ID is answered with an error instead of breaking the message handling
- (@NurPech) Server mode: new setting "Do not replay topics". The stored value of the listed topics is not sent to a client on subscribe or on connect, so a command published once (e.g. `restart`) is not executed again every time the device reconnects. Messages published later are still forwarded. The list is empty by default and nothing changes then (#709)
- (@Schimi1983) Client mode: the topics are subscribed with the "Default QoS" (before always QoS 0), and a refused subscription is logged. "Publish all states at start" no longer stops at the first state without object. "Persistent session" now also works with MQTT 5. The adapter no longer installs a process-wide handler for uncaught errors, which in compact mode swallowed the errors of all adapters in the same process
- (@Schimi1983) Server mode: the checkbox "Publish states on subscribe" becomes the select "On subscribe send" with *All known values* (as before with the checkbox on, stays the default), *Only retained values* (MQTT standard: a value that a client published without "retain", e.g. a command, is no longer sent again on subscribe or with "Publish own states on connect") and *Nothing*. The existing setting is taken over. MQTT 5 "Retain Handling 1" is supported, and a second wildcard subscription no longer sends the values of the other subscriptions of the client again. The instance creates its own folder for files, which they need to be stored (#314, #709)
- (@Schimi1983) Server mode, QoS 1/2: MQTT 5 clients no longer get a message again while the connection stands, only after a reconnect with a kept session. After the client confirmed a QoS 2 message with PUBREC, only the PUBREL is repeated instead of the whole message. A message is marked as a duplicate only when it is really sent again. A QoS 2 message that a client sends twice, and a repeated PUBREL, are confirmed again instead of being ignored, so the client does not repeat them forever. Two QoS 2 messages completed at the same moment could deliver one twice and keep the other one in the queue
- (@Schimi1983) Server mode: a client that sends nothing for 1.5 times its keep alive is now disconnected even if the broker keeps sending to it, and WebSocket clients are checked too (before they had no timeout at all). A connection that does not log in within 30 seconds is closed. When the instance stops, open connections are closed at once instead of after a 2 second wait

### 9.3.0 (2026-11-17)
- (@GermanBluefox) Client mode reconnects after the broker refused the login (CONNACK error), e.g. while the broker is still starting (#703)
- (@Schimi1983) Client mode: new setting "Do not subscribe" to only send ioBroker states to the broker; an empty pattern field still subscribes to all topics (#319)
- (@Schimi1983) Server mode: a client that refuses the certificate (e.g. mosquitto without the CA certificate) is logged with a readable reason instead of the raw OpenSSL message. Timers use the adapter's own timer functions, which are cleared automatically when the instance stops (repository checker)
- (@Schimi1983) The default publish mask `mqtt.0.*` of a new instance is changed to the own instance only on the first start. A mask `mqtt.0.*` entered later on purpose (e.g. on `mqtt.2`) is kept. After the update every instance except `mqtt.0` restarts once (#702)
- (@GermanBluefox) Objects of the adapter (`info.connection`, `info.lastSession`, client objects) are created with `extendObject` instead of `setObject`, so settings on them (e.g. History) are kept. `@iobroker/testing` updated, the Blockly build script moved to `scripts/` (repository checker, #665)

### 9.2.0 (2026-11-08)
- (@Schimi1983) Server mode: objects of clients that have not been connected for 7 days are removed (setting "Remove client objects after", 0 = never), so devices with a new client ID per connection no longer leave one object behind each time. A connect or disconnect only writes the client states that change instead of all of them (#518)
- (@Schimi1983) Server mode: client objects with logging switched on (e.g. History or InfluxDB) are no longer removed by the cleanup, and the cleanup reads all client objects in one query
- (@Schimi1983) Server mode: MQTT over secure WebSocket (SSL + WebSocket) accepts clients again (broken since 6.1.3), and a failed TLS connection is logged with the likely reason (e.g. the client does not trust the certificate or does not use TLS). Client mode: the same connection error is logged only once instead of on every reconnect, certificate errors get a hint which setting helps (#341)
- (@Schimi1983) Server mode: subscriptions are checked and matched as the MQTT specification says. A topic filter with a character like `(` or `[` no longer stops the adapter, `+` matches exactly one level (`temp/+` no longer delivers `sensors/0/temp/x`), invalid filters such as `a/#/b` or `sport+` are refused, and after unsubscribing from a filter with wildcards its topics are no longer delivered. A packet that cannot be processed closes only the connection of that client
- (@GermanBluefox) Client mode: the keep alive can be set in the admin, the default is 60 seconds instead of 1000 (existing instances with 1000 are changed to 60). A lost broker was noticed only after about 25 minutes (#339, #508)
- (@GermanBluefox) Client mode: an empty payload is no longer stored as `NaN`, and a deleted state or a value of null is sent as an empty payload instead of the string "null", like in server mode since 8.1.5 (#499)
- (@GermanBluefox) Client mode: the debug log of sent messages no longer shows the prefix, which is not added (and never was) to topics of `sendMessage2Client` (#448)
- (@GermanBluefox) Server mode with "different topic names for set and get": a command reaches clients that subscribed to its `/set` topic, e.g. Z-Wave JS UI (#494), and a client no longer gets back the value it reported itself (ack=true) (#349)
- (@GermanBluefox) Server mode: a topic that changes its type (e.g. number and text) becomes "mixed" and stays so, instead of changing the type of its object with every message (#340)

### 9.1.0 (2026-11-03)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (@Schimi1983) Server mode: a client with many unacknowledged messages no longer slows the broker down. Since 8.1.5, every new message to such a client searched the whole queue again for each packet ID still in use, which took up to half a second per message and could drive the CPU load to 100 %
- (@Schimi1983) Server mode: connections are handled as the MQTT specifications require (#687). A new connection with the client ID of a connected client closes the old one (MQTT 5: "session taken over"); a rejected login no longer ends the session of the connected client. Clients without client ID get a unique ID (`auto-…`) instead of sharing one; this is refused for MQTT 3.1 and for MQTT 3.1.1 with "clean session" off. An unsupported protocol version is answered with "unacceptable protocol version". A second CONNECT or any packet before CONNECT closes the connection
- (@GermanBluefox) Server mode: a client without client ID keeps one object `info.clients.<IP address>` instead of leaving a new `info.clients.auto-…` object behind on every connection. A takeover of a client ID from another IP address is logged as a warning (two devices with the same client ID). If the instance forces clean sessions, an empty client ID with "clean session" off is accepted

### 9.0.2 (2026-10-30)
* (@Schimi1983) Server mode: a client ID with characters that are not allowed in an object ID (e.g. binary data or `*`) no longer fails with "Cannot update client objects: Error: Invalid ID"; such characters become `_` in `info.clients.<clientId>` (#493)
* (@Schimi1983) Log level of messages that come for every subscription or published state is debug instead of info: `subscribes on`, `unsubscribes on`, `publishOnSubscribe` (server) and `send2Server`, `Publishing state` (client) (#481)
* (@Schimi1983) State roles as defined by ioBroker: new states created from topics get `state` instead of the undefined role `variable`, binary topics `text.url` instead of `url`, `info.lastSession` `json`, and `info.connection` in io-package `indicator.connected`. Existing objects keep their role

## License

The MIT License (MIT)

Copyright (c) 2014-2026, bluefox <dogafox@gmail.com>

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
---
BADGE-Number of Installations: https://iobroker.live/badges/mqtt-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.mqtt.svg
BADGE-Test and Release: https://github.com/ioBroker/ioBroker.mqtt/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/mqtt/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.mqtt.svg
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mqtt/README.md
title: MQTT-Server und -Client
hash: mEKzo19TBrzvCGatojzzTYMWq3CqxZQjPnj4wvRoZuI=
---
# MQTT-Server und -Client

## Beschreibung

[MQTT](http://mqtt.org/) (Message Queue Telemetry Transport) ist ein leichtgewichtiges Protokoll
zur Kommunikation zwischen Geräten (M2M - Machine-to-Machine).
Es verwendet ein Publisher-Subscriber-Modell, um Nachrichten über das TCP/IP-Protokoll zu versenden.
Der zentrale Bestandteil des Protokolls ist der MQTT-Server bzw. Broker, der Zugriff auf
Publisher und Subscriber hat. Dieses Protokoll ist sehr schlicht: Es hat einen kurzen Titel, keine Integritätsprüfung (deshalb wird die Übertragung auf Basis von TCP realisiert) und legt keinerlei Einschränkungen für Struktur, Kodierung oder Datenbankschema fest. Die einzige Anforderung an die Daten in jedem Paket ist, dass sie von einer Kanalkennung begleitet werden. Diese Kennung heißt Topic Name.

Das MQTT-Protokoll erfordert einen Datenbroker. Das ist die zentrale Idee dieser Technologie. Alle Geräte senden Daten nur an den Broker und empfangen Daten auch nur von ihm. Nach Empfang eines Pakets sendet der Broker es gemäß den Abonnements an alle Geräte im Netzwerk. Damit ein Gerät etwas vom Broker erhalten kann, muss es ein Topic abonnieren. Topics entstehen dynamisch beim Abonnieren oder beim Eintreffen eines Pakets mit diesem Topic. Ein Abonnement eines Topics lässt sich wieder beenden. Topics sind somit ein praktischer Mechanismus, um verschiedene Arten von Beziehungen zu organisieren: Eins-zu-viele, Viele-zu-eins und Viele-zu-viele.

**Wichtige Punkte:**

- Die Geräte stellen selbst die Verbindung zum Broker her; sie können hinter einem NAT liegen und haben keine statischen IP-Adressen,
- Sie können SSL verwenden, um den Datenverkehr zu verschlüsseln,
- MQTT-Broker erlauben die Verbindung über das WebSocket-Protokoll auf Port 80,
- Verschiedene Broker können miteinander verbunden werden, indem sie gegenseitig Nachrichten abonnieren.

## Installation

Die Installation erfolgt auf der Registerkarte **Driver** der [Administrationsoberfläche](http://www.iobroker.net/?page_id=4179\&lang=en).
Suchen Sie in der Treibergruppe **Network** nach dem Eintrag **MQTT Adapter** und klicken Sie auf die Schaltfläche mit dem Pluszeichen rechts neben dem Eintrag.

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_1.png)

Es erscheint ein Popup-Fenster zur Treiberinstallation, das sich nach der Installation automatisch schließt.

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_2.png)

Wenn alles gut gegangen ist, erscheint auf der Registerkarte **Settings driver** die installierte Instanz **mqtt.0** des Treibers.

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_3.png)

## Einstellung

Wie oben beschrieben, setzt das MQTT-Protokoll einen Broker und Clients voraus. Der ioBroker-Server kann sowohl als Broker als auch als Client fungieren.
Über die Einstellung legen Sie den Betriebsmodus fest - den Typ (Server/Broker oder Client/Subscriber).
Im Folgenden werden die einzelnen Optionen betrachtet.

### ioBroker als MQTT-Broker

Die Grundeinstellungen für den Einsatz als Server/Broker sind in der Abbildung dargestellt:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_4.png)

- **Use WebSockets** - Wenn für die Verbindung WebSockets benötigt werden, muss diese Option aktiviert werden. Dann läuft der TCP-Server parallel zu einem WebSocket-Server,
- **Port** - Der Port für die TCP-Verbindung (Standard: 1883). Der WebSocket-Server (siehe Option oben) läuft auf Port +1 (Standard: 1884),
- **SSL** - Diese Option verwenden Sie, wenn der gesamte Datenverkehr (TCP oder WebSocket) verschlüsselt werden soll. Dazu müssen Zertifikate angegeben werden - wählen Sie sie einfach aus einer Liste vorab festgelegter Zertifikate aus (definiert in den Systemeinstellungen, siehe die [Beschreibung des Treibers in der Systemverwaltung](http://www.iobroker.net/?page_id=4179\&lang=en)),
- **Authentifizierungseinstellungen** (Benutzername und Passwort) - Geben Sie bei Bedarf einen bestimmten Benutzer zur Authentifizierung an. Diese Einstellung wird immer zusammen mit der SSL-Verschlüsselungsoption verwendet, damit Passwörter nicht im Klartext über eine unsichere Verbindung übertragen werden,
- **Mask private values** - Die Vorlage (oder mehrere, durch Kommas getrennt), mit der die ioBroker-Variablen gefiltert werden, die an den Client gesendet werden. Mit Platzhaltern können Sie eine Gruppe von Nachrichten angeben (zum Beispiel `memRSS, mqtt.0` - so können alle Speicherstatus-Variablen aller Treiber sowie alle Variablen der Instanz **mqtt.0** übertragen werden),
- **To send only changes** - Daten werden an den Client nur bei einer Änderung einer Variable gesendet. Ändert sich der Datenpunkt lediglich in der Aktualisierung, aber nicht im Wert, wird keine Nachricht an den Client gesendet. Vom Client werden hingegen alle Nachrichten angenommen, auch wenn sich der Wert nicht geändert hat,
- **To give private values at startup** - Bei jeder erfolgreichen Verbindung eines Clients werden alle bekannten Datenpunkte übertragen, die der Maske entsprechen. So wird der Client über den aktuellen Zustand des ioBroker informiert,
- **Post status subscribes** - Unmittelbar nach dem Abonnement wird dem Client der Wert der Variable gesendet, die abonniert wurde. Beim ersten Start oder Neustart erhält der Client so die Werte der Variablen, die er abonniert hat. Dies lässt sich zum Initialisieren von Variablen nutzen,
- **The prefix for all values** - Wenn hier ein Wert angegeben ist, wird er jedem gesendeten Topic als Präfix vorangestellt. Wenn Sie zum Beispiel iobroker/ angeben, werden alle Topics nach dem Schema `iobroker/mqtt/0/connected` gesendet,
- **Output log for each change** - Im Logfile werden bei jeder Änderung Debugging-Informationen ausgegeben,
- **To send not only commands, but also the state (ack=true)** - Ist diese Option nicht aktiv, sendet der Client nur Variablen bzw. Befehle mit ack=false. Ist das Flag gesetzt, werden Variablen unabhängig vom ack-Status (false/true) übertragen,
- **The maximum length of the name of a topic** - Die maximale Anzahl an Zeichen für die Beschreibung eines Topics, einschließlich des Dienstteils.

Als Beispiel betrachten wir den Datenaustausch zwischen einem Client auf Basis eines [Arduino-Boards](https://www.arduino.cc/) und dem Broker, also einer Instanz des Treibers mqtt.0 im ioBroker-System.

- - Der Client ist ein [Arduino UNO](https://www.arduino.cc/en/Main/ArduinoBoardUno) mit einem [Ethernet-Shield](https://store.arduino.cc/product/A000072) auf Basis des W5100-Chips.
- - Um mit dem Ethernet-Board zu arbeiten, verwenden Sie die Standard-[Bibliothek](https://www.arduino.cc/en/Reference/Ethernet) für die Arbeit mit MQTT, die Bibliothek [Pubsubclient](https://github.com/knolleary/pubsubclient),
- - Der AM2302-Sensor (Temperatur und Luftfeuchtigkeit) ist an Pin 8 angeschlossen. Zur Abfrage wird eine Bibliothek aus dem GitHub-Repository [DHTlib](https://github.com/RobTillaart/Arduino/tree/master/libraries/DHTlib) verwendet.
- - Die LED **led\_green** ist an Pin 9 angeschlossen und wird im diskreten Modus ein- und ausgeschaltet.
- - Broker - ioBroker-System mit dem Treiber mqtt.

Format der Topics für den Datenaustausch:

- `example1/send_interval` - Der Client meldet sich an, um das Sendeintervall der Temperatur- und Feuchtigkeitswerte zu ändern (Ganzzahl in Sekunden),
- `example1/temp` - Der Client veröffentlicht ein festgelegtes Temperaturintervall mit dem DHT22-Sensor (Typ Float),
- `example1/hum` - Der Client veröffentlicht festgelegte Intervalle der Luftfeuchtigkeit mit dem DHT22-Sensor (Typ Float),
- `example1/led` - Der Client ist auf die Zustandsänderung der LED abonniert (Text on/off oder 0/1 oder true/false).

Die Treibereinstellungen sehen wie folgt aus:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_5.png)

Verbindung über TCP (WebSocket ist nicht erforderlich), Standardport 1883. Der Client befindet sich im lokalen Netzwerk, daher sind Verschlüsselung des Datenverkehrs und Authentifizierung des Benutzers nicht erforderlich. Wir senden nur die Änderungen seit der Anmeldung des Clients beim Sendeintervall der Anzeigen und dem LED-Zustand, um Informationen über die Aktualisierung zu erhalten (ohne den Wert zu ändern). Eine Variable zu veröffentlichen, die abonniert wird, ergibt keinen Sinn. Beim Abonnieren ist diese Option zu beachten: Wenn sich der Client erstmals verbindet (oder nach einer Trennung erneut verbindet), muss er den Zustand der Variablen kennen, die er abonniert hat (das aktuelle Sendeintervall und ob die LED eingeschaltet sein soll). Ebenso wichtig ist die Einstellung zum Senden von Variablen mit ack = true oder ack = false, da eine Variable, die der Client abonniert hat, von jedem Treiber, Skript oder VIS geändert werden kann und jede Änderung an den Client gesendet werden sollte. Der vollständige Code für das Arduino-Board sieht so aus:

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

Ergebnis des Broker-Teils (Temperatur- und Feuchtigkeitsdaten werden im voreingestellten Zeitraum aktualisiert):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_6.png)

Ergebnis der Client-Seite (Ausgabe der eingehenden Abonnementdaten auf der Konsole zum Debuggen):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_server4.jpg)

### ioBroker als MQTT-Client

Für den MQTT-Treiber als Client/Subscriber ist der passende Konfigurationstyp auszuwählen.
In diesem Satz von Optionen ändert sich etwas:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_4.png)

- **Verbindungseinstellungen** - Geben Sie die URL und den Port des Brokers an (wenn Sie den Datenverkehr verschlüsseln möchten, geben Sie SSL an) - Einstellungen zur Verbindung mit dem Broker,
- **Authentifizierungseinstellungen** - Benutzername und Passwort, falls der Broker eine Authentifizierung verlangt (es empfiehlt sich, SSL zu verwenden, um die Übertragung des Passworts im Klartext zu vermeiden),
- **Muster** - eine Maske für Variablen, die der Client abonniert (Variablen des Brokers); die Werte werden durch Kommas getrennt aufgelistet, das #-Zeichen (Raute) dient zur Angabe einer Menge,
- **Maske für private Werte** - filtert Variablen, die veröffentlicht werden sollen (Client-Variablen), deren Werte durch Kommas getrennt aufgelistet werden; zur Angabe einer Menge wird das Zeichen \* (Stern) verwendet,
- **Nur Änderungen senden** - der Client veröffentlicht nur Variablen, deren Wert sich geändert hat (gemäß Maske),
- **Private Werte beim Start übergeben** - ist diese Option aktiviert, werden bei jedem Verbindungsaufbau <span id="result_box" lang="en"><span title="Publish all states at start - Publish all states (defined by state mask) every time by connection establishment to announce own available states and their values. ">alle Zustände (gemäß Maske) veröffentlicht, um die verfügbaren Variablen und ihre Werte bekannt zu geben,</span></span>
- **Präfix für alle Werte** - wenn ein Wert angegeben ist, wird er jedem veröffentlichten Topic als Präfix vorangestellt; wenn Sie zum Beispiel client1/ angeben, werden alle Topics wie folgt veröffentlicht: `client1/javascript/0/cubietruck`,
- **Protokollausgabe für jede Änderung** - im Protokolldatei werden Debugging-Informationen für jede Änderung angezeigt,
- **Nicht nur Befehle, sondern auch Zustand senden (ack = true)** - ist diese Option nicht aktiviert, sendet der Broker nur Variablen/Befehle mit ack = false; ist die Option aktiviert, werden alle Daten unabhängig von ack = true oder ack = false gesendet,
- **Maximale Länge eines Topics** - die maximale Anzahl von Zeichen für die Beschreibung des Topics, einschließlich des Dienstteils.

Beispiele für die Maske zum Abonnieren von Variablen (Muster). Betrachten wir die Topics:

- "Sport"
- "Sport/Tennis"
- "Sport/Basketball"
- "Sport/Swimming"
- "Sport/Tennis/Finals"
- "Sport/Basketball/Finals"
- "Sport/Swimming/Finals"

Wenn Sie eine bestimmte Menge von Topics abonnieren möchten, können Sie die Zeichen # (Raute) oder + (Plus) verwenden.

- "Sport/Tennis/#" (abonniert nur "Sport/Tennis" und "Sport/Tennis/Finals")
- "Sport/Tennis/+" (abonniert nur "Sport/Tennis/Finals", aber nicht "Sport/Tennis")

Für JMS-Topics können Sie, wenn Sie alle Topics "Finals" abonnieren möchten, die Zeichen # (Raute) oder + (Plus) verwenden

- "Sport/#/Finals"
- "Sport/+/Finals"

Für MQTT-Topics können Sie, wenn Sie alle Topics "Finals" abonnieren möchten, das Zeichen + (Plus) verwenden

- "Sport/+/Finals"

Als Beispiel betrachten wir den Datenaustausch zwischen zwei ioBroker-Systemen. Es gibt ein laufendes ioBroker-System auf dem BananaPi-Board (IP-Adresse 192.168.69.51), auf dem der MQTT-Treiber im Server/Broker-Modus aus dem obigen Beispiel gestartet wurde.
Mit dem Server verbindet sich ein Client, der die Daten des DHT22-Sensors veröffentlicht – Temperatur und Luftfeuchtigkeit –, sowie abonnierte Variablen für das Messintervall und den Status der LED (aktiviert/deaktiviert) – im obigen Beispiel.
Das zweite ioBroker-System auf dem Cubietruck-Board führt den MQTT-Treiber im Client/Subscriber-Modus aus.
Es abonniert die Variablen Temperatur und Luftfeuchtigkeit vom Broker (der sie seinerseits von einem anderen Client erhält)
und veröffentlicht alle Skriptvariablen – [den Batteriezustand](http://www.iobroker.net/?page_id=4268\&lang=ru#_Li-polLi-ion)
des Boards (nur die Änderungen). Die Client-Konfiguration sieht ungefähr wie folgt aus:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_7.png)

Verbindungstyp – der Client/Subscriber gibt die IP-Adresse des Brokers und den Port (Standard 1883) an.
Verschlüsselung des Datenverkehrs und Authentifizierung sind nicht erforderlich.

Maske für die Abonnements (Muster) - `mqtt/0/example1/hum,mqtt/0/example1/temp` - Der Client abonniert nur
Temperatur und Luftfeuchtigkeit (durch Kommas ohne Leerzeichen getrennt).

Maske der Daten für die Veröffentlichung - `javascript.0.cubietruck.battery.*` - alle Skriptvariablen
`cubietruck` in der Gruppe `battery` des Treibers `javascript.0` veröffentlichen.

Um nur die Änderungen zu senden, sollten die Zustandsvariablen batteries gesendet werden (es ergibt keinen Sinn, einen Wert zu senden, der sich nicht geändert hat). Um private Werte beim Start bereitzustellen, veröffentlicht der Client beim Starten des Treibers sofort alle Variablen gemäß der Maske – auch wenn sie null oder leer sind, um die Variablen im Broker anzulegen.

Um Daten mit ack=false zu senden, werden Variablen, die vom Treiber battery updated über JavaScript verarbeitet werden, immer mit ack=false gesendet. Das Ergebnis der Arbeit auf der Client-Seite (Temperatur- und Luftfeuchtigkeitsdaten eines anderen Kunden – siehe das obige Beispiel):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_9.png)

Das Ergebnis des Brokers (Statusdaten des Batterie-Clients):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_11.png)

## Anwendung - MQTT-Gateway-Protokolle - ModBus RTU

Der MQTT-Treiber kann als Gateway für verschiedene Protokolle genutzt werden, um neue Geräte an das System ioBroker oder ein anderes System anzubinden. Eine universelle Grundlage für die Entwicklung solcher Lösungen bieten Arduino-Boards. Im Netz finden sich zahlreiche Beispiele, Bibliotheken und Best Practices. Eine große Community arbeitet mit diesen Controllern, und das System bindet eine Vielzahl von Geräten, Anlagen und Apparaten ein.

Als Beispiel betrachten wir das verbreitete industrielle Protokoll ModBus. Im System ioBroker gibt es einen Treiber dafür – die Version ModBus TCP (über Ethernet). Eine Reihe von Sensoren, Steuerungen und Aktoren arbeitet physisch im RS-485-Netzwerk / 232 und mit dem Protokoll ModBus RTU. Um diese einzubinden, lässt sich ein MQTT-Gateway - ModBus RTU auf Basis der Arduino-Plattform einsetzen. Wir betrachten ein Beispiel.

<span style="text-decoration: underline;">**Es gibt einen Temperatur- und Luftfeuchtigkeitssensor**</span> (zum Test auf Basis eines Arduino Pro Mini mit DHT22-Sensor), der Daten über ModBUS RTU ausgibt:

- UART-Port (Sie können den Chip MAX485 zur Umsetzung der RS-485-Schnittstelle verwenden) mit 9600 Baud und den Optionen 8E1 (1 Startbit, 8 Datenbits, 1 Paritätsbit gerade, 1 Stoppbit),
- die Adresse des ModBus – 10,
- Temperatur an Adresse 0, Wert mit 10 multipliziert (Lesefunktion 3),
- Luftfeuchtigkeit – Adresse 1, Wert mit 10 multipliziert (Lesefunktion 3),
- PWM-LED an Adresse 2, Wert 0...1023 zur Prüfung der Schreibfunktion (Schreibfunktion 6).

Anschlussschema:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-modbus1.jpg) erstellt mit Fritzing

Der Code für den Arduino-Pro-Mini-Controller lautet wie folgt:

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

Um die Funktion von Code und Schaltung zu testen, können Sie den seriellen Port des Boards (zum Beispiel über einen USB-UART-Wandler) verbinden und ein spezielles Programm verwenden, das den Temperatur- und Luftfeuchtigkeitssensor mit ModBus-RTU-Schnittstelle abfragt. Für die Abfrage können beispielsweise [qmodbus](http://qmodbus.sourceforge.net/) oder ein anderes Programm verwendet werden.

Einstellungen:

- Port (wählen Sie aus der Liste den Port, an dem der serielle Arduino angeschlossen ist);
- Geschwindigkeit und weitere Parameter – 9600 8E1;
- Slave-ID: 10, Lesen: Funktion Nr. 3 Read Holding Registers, Startadresse: 0, Anzahl der Register: 3,
- Slave-ID: 10, Schreiben: Funktion Nr. 6 Write Single Register, Startadresse: 2,

Die Antwort des Programms beim Lesen sollte ungefähr wie folgt aussehen:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-modbus2.jpg)

Die Antwort des Programms beim Schreiben:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-modbus3.jpg)

<span style="text-decoration: underline;">**Nun konfigurieren Sie das Gateway selbst und verbinden es mit ioBroker**</span>

Das Gateway basiert auf der Plattform Arduino MEGA 2560 mit Ethernet-Shield – MQTT-Client; Broker ist eine Instanz des Treibers mqtt.0 im System ioBroker. Das MEGA 2560 wurde gewählt, weil dieses Board mehr als einen UART-Port besitzt: Serial0 (Pin\_0 (RX) und Pin\_1 (TX)) bzw. einfach Serial dient zur Ausgabe von Debug-Meldungen, und Serial1 (Pin\_19 (RX) und Pin\_18 (TX)) für den Slave über ModBus.

- der Client – die Kosten für die Entwicklung: Arduino MEGA 2560 + Ethernet-Shield auf Basis des Chips W5100;
- für die Arbeit mit dem Ethernet-Board wird die [Standardbibliothek](https://www.arduino.cc/en/Reference/Ethernet) verwendet, für MQTT die Bibliothek [PubSubClient](https://github.com/knolleary/pubsubclient);
- für die Abfrage über ModBus wird die Bibliothek [SimpleModbus](https://code.google.com/archive/p/simple-modbus/) in der Version master verwendet;
- Abfrage über den UART-Port (verbinden Sie einfach den RX-Port des Masters mit dem TX-Port des Slaves und entsprechend den TX-Port des Masters mit dem RX-Port des Slaves); die Übertragungssteuerung des Ports wird nicht genutzt (sie ist für RS-485 vorgesehen);
- Porteinstellungen: Geschwindigkeit 9600, 8E1;
- die Adresse des Slave-Geräts 10, Lesefunktion Nr. 3 (Read Holding Registers), Schreibfunktion Nr. 6 (Write Single Register);
- Broker – ioBroker-System, Treiber mqtt.

Format der Themen für den Datenaustausch:

- `modbusgateway/send_interval` – der Client abonniert die Änderung des Sendeintervalls für Temperatur- und Luftfeuchtigkeitswerte (int-Wert in Sekunden),
- `modbusgateway/temp` – der Client veröffentlicht in einem festgelegten Intervall den Wert des Temperatursensors DHT22 (Typ float),
- `modbusgateway/hum` – der Client veröffentlicht in einem festgelegten Intervall den Wert des Luftfeuchtigkeitssensors DHT22 (Typ float),
- `modbusgateway/led` – der Client abonniert die Zustandsänderung der LED (PWM-Steuerwert 0...1024).

Das Verbindungsschema sieht etwa so aus:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-modbus6.jpg)

Das Test-Slave-Gerät wird vom Master-Gerät mit Strom versorgt. Der Master wiederum wird über den USB-Port betrieben, über den die Debug-Ausgabe erfolgt (Serial0). Die Treibereinstellungen lauten wie folgt:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_14.png)

Verbindung über TCP (WebSocket ist nicht notwendig), Standardport 1883. Der Client befindet sich im lokalen Netzwerk, daher sind Verschlüsselung des Datenverkehrs und Benutzerauthentifizierung nicht erforderlich. Wir senden nur die Änderungen, da der Client das Sendeintervall der Messwerte und den LED-Status abonniert hat; eine Variable ohne Wertänderung zu senden, ergibt keinen Sinn. Beim Veröffentlichen des Abonnements ist diese Option zu beachten, denn beim ersten Verbinden (oder nach einer Trennung) muss der Client den Zustand der Variablen kennen, die er abonniert hat (das aktuelle Sendeintervall und ob die LED eingeschaltet sein soll). Ebenfalls zu beachten ist die Einstellung, ob Variablen mit ack = true oder false gesendet werden, da eine Variable, die der Client abonniert hat, durch einen Treiber, ein Skript oder VIS geändert werden kann und jede Änderung an den Client übermittelt werden sollte. Der vollständige Code für das Arduino-Board sieht wie folgt aus:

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

Diese Lösung kann als Prototyp (Beispiel) eines Modbus-Netzwerks in Ihrem Automatisierungssystem verwendet werden. Die Daten vom Slave werden in ioBroker mit dem gewünschten Abstand übertragen.

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_10.png)

Die MQTT-Client-signierten Variablen und Weiterleitungen werden im Slave-Gerät im Modbus-Netzwerk benötigt.

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-modbus5.jpg)

## Anwendung - Anbindung mobiler Clients

Das MQTT-Protokoll ist in letzter Zeit aufgrund seiner Einfachheit, seines geringen Datenverkehrs und der Verfügbarkeit guter Bibliotheken für verschiedene Plattformen sehr verbreitet. Es gibt viele Programme zur Arbeit mit MQTT auf mobilen Geräten, zum Beispiel [IoT MQTT Dashboard](https://play.google.com/store/apps/details?id=com.thn.iotmqttdashboard\&hl=en). Mit diesem Programm können Sie sich mit dem MQTT-Broker in einem lokalen Netzwerk oder im Internet verbinden.

Betrachten wir ein Beispiel: Die Rolle des Brokers übernimmt das ioBroker-System, mit dem sich der Client - die Anwendung IoT MQTT Dashboard - über MQTT verbindet.

In diesem Beispiel steuern wir den Lichtcontroller [MegaD-328](http://www.ab-log.ru/smart-house/ethernet/megad-328), der über den Treiber [MegaD](http://www.iobroker.net/?page_id=4052\&lang=en) mit ioBroker verbunden ist. Gesteuert wird das Relais (MegaD-Port **P7**) des Lichts im Flur. Ein spezielles Skript verknüpft den Zustand des Ports - des Tasters **P0** - und die MQTT-Variable **mqtt.0.remotectrl.light.hall**, die vom mobilen Client veröffentlicht wird. Dieses Skript schaltet den Zustand des Ports um, der mit dem Schalter verbunden ist (Port P7), das heißt, er invertiert ihn.

Das Ergebnis: Jedes Mal, wenn Sie die Taste drücken, die elektrisch mit Port **P0** verbunden ist (der Zustand **true** wird erfasst), und jedes Mal, wenn Sie den Wert der Variablen **mqtt.0.remotectrl.light.hall** als **true** veröffentlichen, schaltet Port **P7** das Licht ein oder aus. Der Text des Skripts lautet wie folgt:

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

Verbinden Sie Taster und Lampen mit dem MegaD-Controller:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_mobile1.jpg)

MQTT-Treibereinstellungen:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_14.png)

Der mobile Client kann Daten an die Variable mqtt.0.remotectrl.light.hall veröffentlichen und abonniert den tatsächlichen Portstatus des MegaD - megad.0.p7\_P7.

Konfigurieren Sie die Veröffentlichungen und Abonnements:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-mobile3.png)

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-mobile4.png)

Insgesamt benötigt die Lichtsteuerung für einen Kanal ein Steuerfenster (Veröffentlichung) und ein Abonnementfenster für den tatsächlichen Zustand des Lichtrelais (zur Rückmeldung):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-mobile5.png)

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-mobile6.png)

## Anwendung - Arbeit mit Cloud-Servern

Das oben beschriebene Beispiel hat einige Nachteile. Erstens befindet sich der mobile Client nicht immer im selben lokalen Netzwerk wie der ioBroker-Server, und zweitens kann der ioBroker-Server selbst, selbst wenn Sie eine Portweiterleitung im Internet einrichten und die Verbindung absichern, nicht immer eingehende Verbindungen annehmen (weil er sich hinter einem NAT befindet, zu dessen Einstellungen er keinen Zugriff hat). Im globalen Netz gibt es viele Dienste, die MQTT unterstützen - kostenpflichtige und kostenlose, zum Beispiel für die Übermittlung von Wetterdaten, Geolokalisierung usw. Einige Dienste können als MQTT-Broker fungieren und als Gateway (Bridge) genutzt werden, um Daten aus ioBroker in das globale Netz auszugeben oder Daten in ioBroker zu empfangen. Als Beispiel betrachten wir das Zusammenspiel folgender Komponenten:

- Server / Broker - Dienst [cloudmqtt.com](https://www.cloudmqtt.com/) (es gibt einen kostenlosen Tarif),
- Client/Abonnent - das ioBroker-System mit Internetzugang, veröffentlicht Temperatur- und Luftfeuchtigkeitsdaten (siehe [Beispiel oben](http://www.iobroker.net/?page_id=6435\&lang=en#ioBroker_working_as_MQTT-broker)), veröffentlicht den tatsächlichen Status der Ports **P7-P13** (Relaistreiber MegaD **megad.0** - Lichtsteuerung), abonniert die Eigenschaften der Fernsteuerung des Lichts (eine Instanz des MQTT-Treibers **mqtt.0**),
- Client/Abonnent - die Anwendung [IoT MQTT Dashboard](https://play.google.com/store/apps/details?id=com.thn.iotmqttdashboard\&hl=en) für die Fernbedienung - abonniert die Sensordaten zu Temperatur und Luftfeuchtigkeit, abonniert den tatsächlichen Status der Ports **P7-P13** (Relaistreiber MegaD **megad.0**), veröffentlicht die Variablen der Fernsteuerung des Lichts (Treiberinstanz **mqtt.0**).

Das Ergebnis ist folgende Struktur:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_cloud1.jpg)

Brücke: MQTT-Treiber **mqtt.1** (Broker) - Arduino UNO + Ethernet + DHT22 (Client), wie im [Beispiel oben](http://www.iobroker.net/?page_id=6435\&lang=en#ioBroker_working_as_MQTT-broker), mit einigen Änderungen. Konfiguration einer Instanz des MQTT-Treibers **driver.1**:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_14.png)

Code für die Arduino-Plattform:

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

Ergebnis der Arbeit - Objekte des Treibers **mqtt.1**:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_12.png)

Nun richten wir die Veröffentlichung und das Abonnement von Daten in der Cloud ein. Zunächst registrieren Sie sich auf der Website [cloudmqtt.com](https://www.cloudmqtt.com/), wählen den gewünschten Tarif, erstellen eine Instanz und rufen die Einstellungen ab:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud4.jpg)

Aus Sicherheitsgründen ist es besser, einen eigenen Benutzer anzulegen, nehmen wir an, dass dies der Benutzer **iobroker** mit dem Passwort **1234** ist. Erteilen Sie dem Benutzer die Berechtigung zum Lesen und Schreiben in allen Topics:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud5.jpg)

Richten Sie als Nächstes die Instanz des MQTT-Treibers **driver.0** so ein, dass sie sich als Client/Abonnent beim Cloud-Broker anmeldet, und legen Sie die Liste der Veröffentlichungen/Abonnements fest:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_8.png)

- Verbindungstyp - Client/Abonnent,
- Verbindungseinstellungen - geben Sie die URL aus dem Bedienfeld von [cloudmqtt.com](https://www.cloudmqtt.com/) an, verwenden Sie den Port **22809**, der mit **SSL** arbeitet,
- geben Sie in den Authentifizierungsoptionen den Benutzernamen und das Passwort an,
- Muster - unser ioBroker-Client wird für alle Topics in der Cloud abonniert, daher geben Sie hier das Rautezeichen (**#**) an. Sie können eine Maske verwenden, um gezielt zu abonnieren,
- Maske der Eigenwerte - der Client veröffentlicht **temperature/humidity** und den Status aller megaD-Ports (Ports mit Relais P7-P13) auf dem Server. In diesem Feld geben Sie die gewünschten Variablen durch Kommas getrennt an: **mqtt.1.example2.hum,mqtt.1.example2.temp,megad.0.p7\_P7,megad.0.p8\_P8,megad.0.p9\_P9,megad.0.p10\_P10,megad.0.p11\_P11,megad.0.p12\_P12,megad.0.p13\_P13**,
- Um nur Änderungen zu senden, setzen Sie ein Häkchen - es werden nur die Änderungen veröffentlicht,
- um eigene Werte beim Start vorzugeben, geben Sie einfach an, dass Topics erstellt werden sollen,
- um nicht nur Befehle, sondern auch den Zustand zu senden (ack=true) - beachten Sie, dass beim Setzen von Temperatur/Luftfeuchtigkeit beide vom MQTT-Treiber aktualisiert werden (ack=true).

Nach dem Speichern der Einstellungen stellen Sie sicher, dass die Verbindung hergestellt ist (im Bedienfeld von [cloudmqtt.com](https://www.cloudmqtt.com/) das Serverprotokoll beobachten). Nach einiger Zeit erscheinen die Daten (im Panel-Link **WebsocketUI**):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud7.jpg)

Zum Schluss müssen Sie nur noch einen mobilen Client konfigurieren, zum Beispiel [IoT MQTT Dashboard](https://play.google.com/store/apps/details?id=com.thn.iotmqttdashboard\&hl=en). Erstellen Sie eine neue Verbindung:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud8.png)

Erstellen Sie Topics für die Veröffentlichung (zum Beispiel Beleuchtung des Flurs - Port **P7** des MegaD):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud9.png)

Erstellen Sie dann Abonnements für die Topics (Temperatur, Luftfeuchtigkeit, Flurlicht an Port **P7** des MegaD):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud10.png)

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud11.png)

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud12.png)

Am Ende könnte Ihr Dashboard etwa so aussehen:

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud13.png)

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_example-cloud14.png)

Nach dem Erstellen der Veröffentlichungen auf einem mobilen Gerät sollte in der Treiber-Instanz **mqtt.0** des Systems ioBroker eine Variable für die Lichtsteuerung erscheinen, die im Skript zur Lichtsteuerung verwendet werden soll (siehe [Beispiel oben](http://www.iobroker.net/?page_id=6435\&lang=en#Application_8211_connecting_mobile_clients)):

![](../../../en/adapterref/iobroker.mqtt/img/mqtt_13.png)

Herzlichen Glückwunsch! Jetzt können Sie das System ioBroker steuern und Daten über einen Cloud-Dienst empfangen!

## Changelog
### **WORK IN PROGRESS**
- (@Schimi1983) The page of the adapter on iobroker.net shows the current documentation
- (@Schimi1983) Completed the translations of the settings in Spanish, French, Italian, Dutch, Polish and Portuguese
- (@Schimi1983) The port in the settings can no longer be higher than 65535
- (@Schimi1983) `sendTo` with an unknown command, or with `test` without a message, is answered with an error instead of not at all

### 9.6.0 (2026-12-18)
- (@GermanBluefox) Reports to the system health of admin 8.4: a broker that refuses the login or a certificate (client mode) and clients with a wrong login (server mode)
- (@GermanBluefox) Server mode: a message sent with `sendMessage2Client` (e.g. the Blockly block "MQTT message") now reaches only the clients subscribed to its topic, not every connected client. Before, e.g. Tasmota devices answered "unknown command" to topics of other devices, and several LED stripes reacted to a message for one of them

### 9.5.2 (2026-12-15)
- (@Schimi1983) Server mode: "Secure" without selected certificates no longer crashes the adapter again and again; it logs a clear error and does not start the server

### 9.5.1 (2026-12-14)
- (@Schimi1983) Client mode: fixed an endless loop since 9.4.0 when a "publish" pattern lies inside the own instance (e.g. `mqtt.0.devices.*`) and own states are subscribed: received values were sent back to the broker again and again, until the adapter ran out of memory (#746)

### 9.5.0 (2026-12-12)
- (@Schimi1983) Server mode: MQTT over WebSocket now uses the WebSocket support of `ws` directly instead of the outdated package `websocket-stream`, which pulled in an old `ws` with known security issues. Nothing changes for users

### 9.5.0-alpha.0 (2026-12-12)
- (@Schimi1983) Server mode: no more warnings "setTimeout called, but adapter is shutting down" when the instance stops while devices are connected
- (@Schimi1983) New setting "Value from JSON attribute": for devices that send e.g. `{"value": 21.5}`, only the value of this attribute is stored (empty = off, the default) (#458)
- (@Schimi1983) New table "Create topics at start": the states of these topics are created when the instance starts, so a command topic can be written to before anything was received on it (#402)
- (@Schimi1983) New instances start with *Only retained values* for "On subscribe send" (like other MQTT brokers, so a command is not repeated on every reconnect) and, in client mode, with MQTT 5.0 (falls back to 3.1.1 if the broker does not support it). Existing instances keep their settings (#735)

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
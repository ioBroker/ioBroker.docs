---
chapters: {"pages":{"en/adapterref/iobroker.vis-2/README.md":{"title":{"en":"Next generation visualization for ioBroker: vis-2"},"content":"en/adapterref/iobroker.vis-2/README.md"},"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md":{"title":{"en":"Standard widgets"},"content":"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md"},"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md":{"title":{"en":"jQui widgets - jQuery UI widgets"},"content":"en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vis-2/README.md
title: Visualisierung der nächsten Generation für ioBroker: vis-2
hash: TaVL1Ok+Jn+/auEIyX0ygQEoVaje4qChysh4DqAJI5I=
---
![Logo](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/admin/vis-2.png)

![Anzahl der Installationen](https://iobroker.live/badges/vis-2-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.vis-2.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.vis-2.svg)
![NPM](https://nodei.co/npm/iobroker.vis-2.png?downloads=true)

# Visualisierung der nächsten Generation für ioBroker: vis-2

Webvisualisierung für die ioBroker-Plattform.

## Überblick

- [Lizenzanforderungen](#license-requirements)
- [Installation & Dokumentation](#installation--documentation)
- [Bindungen von Objekten](#bindings-of-objects)
- [Filter](#filters)
- [Steuerungsschnittstelle](#control-interface)
- [Standardansicht](#default-view)
- [Navigation](#navigation)
- [Berechtigungssystem](#permissions-system)
- [Einstellungen](#settings)
- [SVG und aktuelle Farbe](#svg-and-currentcolor)
- [SVG-Bild mit Zuständen](#svg-picture-with-states)

## Lizenzanforderungen

Um diesen Adapter zu verwenden in `ioBroker` Sie müssen die Quellcodelizenz des Adapters akzeptieren. Der Quellcode dieses Adapters ist unter der CC BY-NC-Lizenz verfügbar.

Zusätzlich benötigen Sie eine Lizenz zur Nutzung des Adapters. Die folgenden Lizenzversionen sind auf <https://iobroker.net/www/pricing> verfügbar.

- **Community-Lizenz: Kostenlos für den privaten Gebrauch!** Registrieren Sie sich auf <https://iobroker.net> , um eine kostenlose Lizenz zu erhalten. Die Lizenz wird beim Start des vis-2-Adapters online auf dem ioBroker-Lizenzserver überprüft. Daher ist zu diesem Zeitpunkt eine Internetverbindung erforderlich!
- **Offline-Lizenz für den privaten Gebrauch** : Gegen eine geringe Supportgebühr können Sie die obligatorische Online-Lizenzprüfung beim Start des Adapters umgehen. **Nur für den privaten Gebrauch!**
- **Kommerzielle Lizenz** : Diese Lizenz ist für Sie geeignet, wenn Sie Vis in einer kommerziellen Umgebung einsetzen oder Vis als Bestandteil von ioBroker-Paketen an Ihre Kunden verkaufen. Die Lizenzprüfung erfordert keine Internetverbindung.

## Installation & Dokumentation

![Demo-Oberfläche](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/img/user0.png)
![Demo-Oberfläche](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/img/user7.png)

### Widgets

- [Standard-Widgets](/#/docs/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-standard.md) – die Geräte eines Hauses, wie Karten für eine Seite mit Abschnitten (`relative`) und als Markierungen für einen Grundriss (`absolute`), mit einem Bild von jedem einzelnen von ihnen
- [jQui-Widgets](/#/docs/adapterref/iobroker.vis-2/packages/iobroker.vis-2/docs/widgets-jQui.md) – die Widgets, die von vis-1 übernommen wurden.

## Bindungen von Objekten

Normalerweise verfügen die meisten Widgets über ein ObjectID-Attribut, das mit einer Objekt-ID verknüpft werden kann. Es gibt jedoch noch eine weitere Möglichkeit, _ein beliebiges_ Widget-Attribut an eine ObjectID zu binden.

Schreiben Sie einfach in das Attribut. `{object.id}` z.B `{hm-rpc.0.OEQ1880105.4.ACTUAL_TEMPERATURE}` und es wird an den Wert dieses Objekts gebunden. Wenn Sie das spezielle Format verwenden, können Sie damit sogar einfache Operationen durchführen, z. B. Multiplikation oder Formatierung.

Die CSS-Attribute einer Ansicht können auf die gleiche Weise gebunden werden, z. B. die Hintergrundfarbe einer Ansicht. `{a:javascript.0.alarm;a ? 'red' : 'green'}` Die

Beispiel: Berechnung der Hypotenuse eines Dreiecks:

`{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;Math.max(20, Math.sqrt(h*h + w*w))}` wird als Funktion interpretiert:

```js
value = await (async function () {
    var h = (await getState('javascript.0.myCustom.height')).val;
    var w = (await getState('javascript.0.myCustom.width')).val;
    return Math.max(20, Math.sqrt(h * h + w * w));
})();
```

oder

`{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;h*w}` multipliziert einfach Höhe mit Breite.

Sie können _beliebige_ JavaScript-Funktionen (Browserfunktionen) verwenden. Argumente müssen mit ':' definiert werden, andernfalls werden sie als Formel interpretiert.

Achten Sie auf die Datentypen. Alle sind als Zeichenketten definiert. Um sicherzustellen, dass der Wert als Zahl behandelt wird, verwenden Sie die Funktion \`parseFloat\`.

Unsere Hypotenusenberechnung lautet also:

```
{h:javascript.0.myCustom.height;w:javascript.0.myCustom.width;Math.max(20, Math.sqrt(Math.pow(parseFloat(h), 2) + Math.pow(parseFloat(w), 2)))}
```

### Veraltetes Format

Patten hat folgendes Format:

```
{objectID;operation1;operation2;...}
```

Folgende Operationen werden unterstützt:

- `*` Multiplikation. Das Argument muss in Klammern stehen, z. B. "\*(4)". In diesem Beispiel multiplizieren wir den Wert mit 4.
- `+` - addieren. Das Argument muss in Klammern stehen, z. B. "+(4,5)". In diesem Beispiel addieren wir den Wert 4,5.
- `-` - Subtrahieren. Das Argument muss in Klammern stehen, z. B. "-(-674,5)". In diesem Beispiel subtrahieren wir vom Wert -674,5.
- `/` - Division. Das Argument muss in Klammern stehen, z. B. "/(0,5)". In diesem Beispiel teilen wir den Wert durch 0,5.
- `%` Modulo. Das Argument muss in eckigen Klammern stehen, z. B. "%(5)". In diesem Beispiel berechnen wir den Modulo von 5.
- `round` - Runden Sie den Wert.
- `round(N)` - Runde den Wert auf N Nachkommastellen, z. B. 34,678;round(1) => 34,7
- `hex` - Wert in Hexadezimalwert umwandeln. Alle Buchstaben sind kleingeschrieben.
- `hex2` - Wert in Hexadezimalwert umwandeln. Alle Buchstaben werden kleingeschrieben. Ist der Wert kleiner als 16, wird eine führende Null hinzugefügt.
- `HEX` - Dasselbe wie Hexadezimal, nur in Großbuchstaben.
- `HEX2` - das Gleiche wie hex2, aber in Großbuchstaben.
- `date` - Datum gemäß dem angegebenen Format formatieren. Das Format ist dasselbe wie in [iobroker.javascript.](https://github.com/iobroker/iobroker.javascript/blob/master/README.md#formatdate)
- `min(N)` - Wenn der Wert kleiner als N ist, nimm N, sonst den Wert
- `max(M)` - Wenn der Wert größer als M ist, nimm M, ansonsten den Wert
- `sqrt` - Quadratwurzel
- `pow(n)` - Potenz von N.
- `pow` - Zweierpotenz.
- `floor` - Math.floor
- `ceil` - Math.ceil
- `json` - Operation zum Abrufen von JSON- oder Objekteigenschaften. Z. B. `{id;json(common.name.en)}`
- `random(R)` - Math.random() \* R, oder einfach Math.random(), wenn kein Argument angegeben wird
- `formatValue(decimals)` - Wert gemäß Systemeinstellungen formatieren und Dezimalstellen verwenden
- `date(format)` - Wert als Datum formatieren. Das Format ist etwa so: "YYYY-MM-DD hh:mm:ss.sss"
- `momentDate(format, useTodayOrYesterday)` - Wert mithilfe von Moment.js als Datum formatieren. [Zulässige Formate müssen gemäß der Moment.js-Bibliothek eingegeben werden](https://momentjs.com/docs/#/displaying/format/) . `useTodayOrYesterday=true` Die `moment.js` Format `ddd` /`dddd` werden mit heute / gestern überschrieben
- `array(element1,element2[,element3,element4])`- Gibt das Element mit dem angegebenen Index zurück. Beispiel: `{id.ack;array(ack is false,ack is true)}` Ein boolescher Wert nimmt das zweite Element an, wenn er wahr ist, und das erste, wenn er falsch ist. `{id;array(off,on)}` funktioniert an einem Schalter
- `states` - der Text des Wertes in `common.states` des Objekts, z.B. `{hm-rpc.0.ABC.STATE;states}` zeigt „Offen“ anstelle von `1` Ein Wert, der nicht in der Liste enthalten ist, bleibt unverändert; `states(unknown)` zeigt stattdessen den Text in Klammern an. Ein Text in mehreren Sprachen wird in der Sprache von vis angezeigt. Das Objekt wird einmal gelesen, wenn die Bindung zum ersten Mal angezeigt wird; bis dahin zeigt die Bindung den Klartextwert an. Nur in diesem Format: im Format mit Variablen (`{v:id;...}` Die Formel ist JavaScript, das nichts von … weiß. `common.states`

Sie können dieses Muster in jedem beliebigen Text verwenden, zum Beispiel

```
My calculations with {objectID1;operation1;operation2;...} are {objectID2;operation3;operation4;...}
```

oder Farbberechnungen:

```
#{objectRed;/(100);*(255);HEX2}{objectGreen;HEX2}{objectBlue;HEX2}
```

Um den Zeitstempel eines Objekts anzuzeigen, schreiben Sie `.ts` oder `.lc` (für die letzte Änderung) am Ende der Objekt-ID, z. B.:

```
Last change: {objectRed.lc;date(hh:mm)}
```

### Spezielle Bindungen

Es gibt eine Reihe unterschiedlicher interner Bindungen, um zusätzliche Informationen in Ansichten bereitzustellen:

- `username` - zeigt den angemeldeten Benutzer an
- `view` - Name der aktuellen Ansicht
- `wname` - Widget-Name
- `widget` - ist ein Objekt mit allen Daten des Widgets. Kann nur im JS-Teil verwendet werden, wie z. B. `{a:a;widget.data.name}`
- `widgetOid` - Verwenden Sie die OID des Widgets, um dem Widget im Zuweisungsabschnitt einen Wert zuzuweisen, wie zum Beispiel `{t:widgetOid.val;t}`
- `wid` - Name des eigentlichen Widgets
- `language` - kann sein `de`, `en` oder `ru` Die
- `instance` - Browserinstanz
- `login` - ob eine Anmeldung erforderlich ist oder nicht (z. B. zum Ein-/Ausblenden des Abmeldebuttons)
- `local_*` - wenn der Staatsname mit folgendem beginnt `local_` Es wird nicht an ioBroker gemeldet, aktualisiert aber alle Widgets, die von diesem Zustand abhängen. (Lokale Variable der aktuellen Browsersitzung)

Hinweis: Um ":" in Berechnungen (z. B. in einer Zeichenkettenformel) zu verwenden, verwenden Sie stattdessen "::" .

**Denken Sie daran** , dass Stildefinitionen als Bindungen interpretiert werden, also verwenden Sie `{{style: value}}` oder einfach

```
{
	style: value
}
```

dafür.

## Filter

Um die Gesamtzahl der Widgets in einer einzigen Ansicht zu visualisieren, können Sie Filter verwenden, um die Anzahl der gleichzeitig in der Ansicht angezeigten Widgets zu reduzieren.

Jedes Widget hat ein Feld `filter` Wenn Sie es auf einen bestimmten Wert setzen, z.B. `light` Sie können also auch andere Widgets verwenden. `(bars - filters, filter - dropdown)` um zu steuern, welcher Filter tatsächlich aktiv ist.

Die Einträge der `filter - dropdown` Widgets (Schaltflächen und Dropdown-Elemente) haben die CSS-Klasse `vis-filter-item` und zusätzlich die aktuell aktiven Einträge `vis-filter-item-active` sodass sie im Projekt-CSS formatiert werden können, z. B.:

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

Es sind zwei Regeln erforderlich, da der aktive Eintrag des Dropdown-Menüs zusätzlich die Klasse besitzt. `Mui-selected` und seine eigene Hintergrundfarbe ist spezifischer als `.vis-filter-item-active` allein.

Bitte beachten Sie:

- Wenn für einen Eintrag im Widget selbst eine Farbe konfiguriert ist, wird diese als Inline-Stil geschrieben und kann nicht überschrieben werden. `color` Diese Eigenschaft stammt aus dem Projekt-CSS. Lassen Sie das Feld für die Farbe des Eingabefelds leer, wenn Sie die Farbe über CSS festlegen möchten.
- Die Einträge des Dropdown-Menüs werden außerhalb des Widgets (in einem Popup auf Seitenebene) gerendert, daher können sie nur global und nicht mit einem Selektor für ein einzelnes Widget angesprochen werden, wie z. B. `#w00001 .vis-filter-item-active` Die Schaltflächen sind Teil des Widgets und können auf diese Weise angesprochen werden.

## Steuerungsschnittstelle

Vis erstellt 3 Variablen:

- `control.instance` - Hier sollte die Browserinstanz angegeben werden oder `FFFFFFFF` wenn jeder Browser kontrolliert werden muss.
- `control.data` - Parameter für den Befehl. Siehe die spezifische Befehlsbeschreibung.
- `control.command` - Befehlsname. Schreiben Sie diese Variable, um den Befehl auszulösen. Das bedeutet, dass die Variablen „instance“ und „data“ vor dem Ausführen des Befehls mit Daten vorbereitet werden müssen.

Befehle:

- `alert` - Zeigt ein Warnfenster in vis-2 an. "control.data" hat das Format "message;title;jquery-icon". Titel und jquery-icon sind optional. Die Namen der Icons finden Sie [hier](http://jqueryui.com/themeroller/) . Um das Icon "ui-icon-info" anzuzeigen, schreiben Sie `Message;;info` Die
- `changeView` - Wechseln Sie zur gewünschten Ansicht. "control.data" muss den Namen der Ansicht enthalten. Sie können auch den Projektnamen angeben. `project/view` Das Standardprojekt ist `main` Die
- `refresh` - Laden Sie beispielsweise vis-2 neu, nachdem das Projekt so geändert wurde, dass es in allen Browsern neu geladen wird.
- `reload` - Dasselbe wie beim Aktualisieren.
- `dialog` - Dialogfenster anzeigen. Der Dialog muss in der Ansicht vorhanden sein. Eine der folgenden Optionen:

  - `static    - HTML    - Dialog`,
  - `static    - Icon    - Dialog`,
  - `container - HTML    - view in jqui Dialog`,
  - `container - ext cmd - view in jqui Dialog`,
  - `container - Icon    - view in jqui Dialog`,
  - `container - Button  - view in jqui Dialog`.

  `control.data` muss die ID des Dialog-Widgets haben, z. B. `w00056` Die
- `dialogClose`
- `popup`- öffnet ein neues Browserfenster. Der Link muss angegeben werden in `control.data` z. B. <http://google.com>
- `playSound` - Audiodatei abspielen. Der Link zur Datei ist angegeben in `control.data` z. B. <http://www.modular-planet.de/fx/marsians/Marsiansrev.mp3> . Sie können Ihre eigene Datei in vis-2 hochladen und sie beispielsweise abspielen lassen. `/vis-2.0/main/img/myFile.mp3` **Wichtig** : Ihr Browser kann erst dann Audio abspielen, wenn Sie mindestens einmal auf die Seite geklickt haben. Dies ist eine Sicherheitsrichtlinie Ihres Browsers. [Hier](https://github.com/Hugo22O/chrome-autoplay) erfahren Sie mehr.

Wenn der Benutzer die Ansicht ändert oder beim Start, werden die Variablen von vis-2 mit

- `control.instance`: Browserinstanz und `ack=true`
- `control.data`: Projekt- und Ansichtsname im Formular `project/view` z.B. `main/view` (Und `ack=true`)
- `control.command`: `changedView` Und `ack=true`

Sie können die JSON-Zeichenfolge oder das Objekt in Folgendes schreiben: `control.command` als `{instance: 'AABBCCDD', command: 'cmd', data: 'ddd'}` In diesem Fall werden die Instanz und die Daten aus dem JSON-Objekt übernommen.

Beispiel für einen JavaScript-Adapter:

```js
setState('vis-2.0.control.command', JSON.stringify({ instance: '*', command: 'refresh', data: '' }));
```

Übergeben Sie das Objekt als JSON-Zeichenfolge: `setState()` Der JavaScript-Adapter nimmt ein Objekt ohne `val` Es geht um den Staat selbst, nicht um seinen Wert, und der Befehl kommt nie an.

Wenn Sie das JSON als Zeichenkette schreiben, stellen Sie sicher, dass es parsbar ist, z. B. `{"instance": "*", "command": "refresh", "data": ""}` Beachten Sie die `"` Die

Ein KI-Agent (z. B. pi-agent oder der MCP-Server mit `send_to`) lernt all dies von vis-2 selbst: die Nachricht `help` (`sendTo('vis-2.0', 'help', {}, answer => …)`) Antworten `{help, commands}` - diese Schnittstelle mit den Daten jedes Befehls, den Projekten mit ihren Ansichten und Dialogen sowie den Browsern, die seit dem Start der Instanz ihre Ansicht gemeldet haben, mit ihren IDs.

## Standardansicht

Sie können für jede Ansicht die gewünschte Auflösung festlegen (Menü => Werkzeuge => Auflösung). Dies ist lediglich der visuelle Rahmen im Bearbeitungsmodus, der Ihnen die Bildschirmgröße auf einem bestimmten Gerät anzeigt. Im Echtzeitmodus ist dieser Rahmen nicht sichtbar, und alle Widgets außerhalb des Rahmens sind sichtbar.

Zusätzlich können Sie festlegen, ob diese Ansicht für diese Auflösung als Standard verwendet werden soll.

Also jedes Mal, wenn `index.html` (ohne `#viewName` Wird die entsprechende Option aufgerufen, wird die für diese Bildschirmauflösung am besten geeignete Ansicht geöffnet. Ist nur eine Ansicht als _„Standard“_ gekennzeichnet, wird diese unabhängig von Bildschirmauflösung und -ausrichtung geöffnet.

Sie können beispielsweise zwei Ansichten erstellen, „Querformat-Mobil“ und „Hochformat-Mobil“, und zwischen diesen beiden Ansichten wird automatisch umgeschaltet, wenn Sie die Ausrichtung oder die Bildschirmgröße ändern.

Es gibt ein Hilfs-Widget namens „basic - Screen Resolution“, das die aktuelle Bildschirmauflösung und die für diese Auflösung am besten geeignete Standardansicht anzeigt.

## Navigation

Jedes Widget, das zu einer Ansicht führt – das `Go to view` Option der jQui-Widgets, `basic - HTML navigation`, … - erhält die CSS-Klasse `vis-nav-active` Solange die Ansicht, auf die verwiesen wird, auch die angezeigte Ansicht ist. Daher kann der Eintrag der aktuellen Ansicht im CSS des Projekts hervorgehoben werden:

```css
.vis-nav-active button {
    border: 1px solid #0d72b8;
}
```

## Berechtigungssystem

### Projekt

Im Projektmanagement-Dialog können Sie konfigurieren `read` Und `write` Berechtigungen für jeden ioBroker-Benutzer.

Der `read` Das Flag bedeutet, dass das Projekt für diesen Benutzer in der Laufzeitumgebung zugänglich ist. `write` Dieses Flag bedeutet, dass das Projekt für diesen Benutzer im Bearbeitungsmodus zugänglich ist.

Wenn ein neuer Benutzer über den ioBroker Admin-Adapter erstellt wird, verfügt er standardmäßig über beide Berechtigungen.

### Sicht

Sie können außerdem festlegen, auf welche Ansichten der Benutzer im Laufzeit- und Bearbeitungsmodus zugreifen darf. Wenn eine der Zugriffsrechte auf Projektebene nicht gewährt wird, hat die Angabe auf Ansichtsebene keine Auswirkung, da das gesamte Projekt dann nicht zugänglich ist.

Beachten Sie, dass dem Benutzer immer dann das Projektauswahlfeld angezeigt wird, wenn er versucht, auf eine Ansicht zuzugreifen, für die er keine Berechtigung hat.

### Widget

Wenn der Benutzer keine `read` Fehlende Berechtigungen führen dazu, dass das Widget zur Laufzeit nicht gerendert wird. Wenn der Benutzer keine Berechtigungen hat, wird das Widget nicht gerendert. `write` Ohne Berechtigungen wird das Widget im Bearbeitungsmodus nicht angezeigt.

## Einstellungen

### Neu laden, wenn die Wartezeit länger als

Wenn sich der Bildschirm eines Tablets ausschaltet, stoppt der Browser die Seite. Beim Aufwachen verarbeitet die Seite alle verpassten Zustandsänderungen und ist daher für einige Sekunden sehr langsam. Mit der Option „Neu laden, wenn länger als (Sekunden) pausiert“ in den Projekteinstellungen lädt die Laufzeitumgebung die Seite stattdessen nach einer entsprechenden Pause neu und liest die Zustände einmalig ein. Auch eine im Hintergrund laufende Seite gilt ab dem Zeitpunkt ihrer Wiederanzeige als pausiert.

Die Wartezeit beträgt mindestens 30 Sekunden; ein leerer Wert oder 0 bedeutet „nie“, was der Standardeinstellung entspricht. Die Laufzeitumgebung wartet auf die Antwort des Servers, bevor sie neu geladen wird, damit Geräte, deren WLAN-Verbindung noch nicht wiederhergestellt ist, nicht auf einer Fehlerseite landen. Der Editor lädt sich niemals selbstständig neu.

### Zurück zur Ansicht ohne Eingabe

In den Projekteinstellungen können Sie unter „Zurück zur Ansicht ohne Eingabe“ eine Ansicht und eine Anzahl von Sekunden auswählen. Wenn die Laufzeitumgebung so lange nicht genutzt wurde, wird diese Ansicht automatisch wieder geöffnet – beispielsweise kehrt ein Bedienfeld an der Wand selbstständig zur Startseite zurück. Jeder Tastendruck, Klick, jede Berührung oder Drehung des Mausrads startet die Zeit neu; die Bewegung der Maus allein hingegen nicht.

Dies geschieht nur zur Laufzeit, nicht im Editor.

### Dunkler Wiederverbindungsbildschirm

Manchmal (nachts) ist ein dunkler Ladebildschirm erforderlich. Mit dieser Option können Sie dies einstellen.

Beachten Sie, dass diese Einstellungen nur für die Wiederverbindung und nicht für die erste Verbindung gelten.

![Dunkel](../../../en/adapterref/iobroker.vis-2/packages/iobroker.vis-2/img/dark_screen.png)

## SVG und currentColor

Das CSS-Schlüsselwort \`currentColor\` ermöglicht es Elementen, die aktuelle Textfarbe ihres Elternelements zu übernehmen. Dies ist besonders nützlich bei SVGs (Scalable Vector Graphics), da es dynamischere Formatierungen und eine einfachere Integration in HTML-Inhalte ermöglicht.

Sie können das Schlüsselwort \`currentColor\` anstelle eines spezifischen Farbwerts für jede Eigenschaft innerhalb eines SVG-Elements verwenden, die einen Farbwert akzeptiert. Hier ist ein einfaches Beispiel mit einem Kreis in einem SVG-Element:

```xml
<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" fill="currentColor" />
</svg>
```

In diesem Fall übernimmt das SVG die Farbe des übergeordneten Elements. Wenn es beispielsweise in einem Menü verwendet wird und das Menü rot ist, wäre der Kreis ebenfalls rot.

## SVG-Bild mit Zuständen

Das Widget `SVG with states` (Satz `basic`) zeigt ein eigenes SVG-Bild, dessen Elemente den Werten von Datenpunkten folgen, z. B. der Plan einer Heizungsanlage, ein Tank oder ein Windpfeil. Ein neues Widget beginnt mit einem Beispielbild.

Wählen Sie das Bild und drücken Sie `Edit` bei `Bindings`. Klicken Sie im Dialog auf ein Element im Bild oder in der Liste und fügen Sie eine Verknüpfung hinzu. Ein Klick im Bild findet den kleinsten Teil; dessen Gruppen stehen über den Verknüpfungen. Eine Verknüpfung kann Folgendes ändern:

| Änderungen   | Wie                                                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Text         | Den Wert mit Einheit und Nachkommastellen                                                                                                                                                        |
| Füllfarbe    | Von der Farbe am Minimum des Wertes bis zur Farbe am Maximum. Sind Minimum und Maximum gleich, wechselt die Farbe bei diesem Grenzwert. Der Zustand kann auch selbst eine Farbe sein (`#ff0000`) |
| Linienfarbe  | Wie die Füllfarbe, für die Linie des Elements                                                                                                                                                    |
| Sichtbarkeit | Sichtbar, während der Datenpunkt an, aus ist oder eine Bedingung erfüllt                                                                                                                         |
| Opazität     | Der Wertebereich wird 0 bis 100 %, oder die von Ihnen eingegebenen Ergebnisse                                                                                                                    |
| Drehung      | Der Wertebereich (0 bis 360) wird ein Winkel (0 bis 360°). Das Element dreht sich um seine Mitte oder um den Drehpunkt, der in % seiner Größe angegeben ist                                      |
| Füllstand    | Nur der Teil des Elements bis zum Wert wird angezeigt, von unten oder von einer anderen Seite                                                                                                    |

Solange ein Datenpunkt keinen Wert hat, ist das Element blass, ausgeblendet oder wie gezeichnet, und ein Text zeigt `–` oder Ihren eigenen Text. Eine Farbe ist die des Elements selbst: Ist eine Gruppe verknüpft, behalten deren Elemente mit eigener Farbe diese bei.

Ein Element wird über seine `id` gefunden, sonst über seinen `title`. Hat es keines von beidem, erhält es einen Namen aus seinem Aussehen, sodass es wiedergefunden wird, wenn eine neue Version des Bildes mehr Elemente hat, aber nicht, nachdem es neu gezeichnet wurde. Der Dialog listet die Verknüpfungen auf, deren Element nicht mehr im Bild vorkommt, damit Sie ihnen ein anderes zuweisen können. Benennen Sie die Elemente im Zeichenprogramm, um das zu vermeiden (Inkscape: Objekteigenschaften; Illustrator, Figma: Name der Ebene).

Das Bild wird nur gezeichnet: Skripte, Links, Animationen, HTML darin und alles, was es von anderswo laden würde, werden entfernt. Schriftarten müssen auf dem Gerät installiert sein, das die Seite anzeigt.

## Hintergrunddienste von Widget-Sets

Die Laufzeitumgebung rendert nur die geöffnete Ansicht und Ansichten mit der Option „Immer rendern“. Ein Widget ist also nur so lange aktiv, wie seine Ansicht angezeigt wird. Ein Widget-Set kann **Hintergrunddienste** aufrufen, die unabhängig von der Ansicht ausgeführt werden müssen – beispielsweise ein Telefon, das angemeldet bleiben muss, um Anrufe entgegenzunehmen, und das den Dialog eines eingehenden Anrufs über der jeweils geöffneten Ansicht anzeigt.

Ein Service ist eine React-Komponente, die von der Modulföderation des Sets wie ein Widget (Standardexport) bereitgestellt und benannt wird. `io-package.json`:

```json
"visWidgets": {
    "vis2IntercomWidgets": {
        "url": "intercom/customWidgets.js",
        "components": ["Phone"],
        "services": ["PhoneService"]
    }
}
```

Die Laufzeitumgebung rendert jeden Dienst einmalig neben den Ansichten, solange das Projekt geöffnet ist – nicht im Editor. Sie ruft die Eigenschaften ab. `VisServiceProps` von `@iobroker/types-vis-2`:

- `widgets` - die Widgets des Sets (ihre `widgetSet` ist einer der Namen des Sets (siehe unten) in allen Ansichten des Projekts, die der Benutzer sehen kann: mit Leseberechtigung für das Projekt, die Ansicht und das Widget und nicht ausgeschlossen durch `visibility-groups` Jeder ist `{ view, id, tpl, data }`, mit `data` Wie im Projekt gespeichert, sind die Bindungen nicht aufgelöst.
- `adapter`, `socket`, `user` (ohne `system.user.`), `lang` Und `changeView(view)` Die

Der `visSet` dass die Widgets einer Menge in `getWidgetInfo()` Benennt das Set; die Laufzeitumgebung lädt nur die vom Projekt verwendeten Sets. Ein Set kann nach dem Adapter, dem Schlüssel oder dem benannt werden. `name` seiner Sammlung in `visWidgets` - sodass ein Adapter mehrere Sets mit jeweils eigenem Anschluss verbinden kann. `visSet` Die

Ein Dienst wird nur mit seinem zugehörigen Set geladen, d. h. wenn das Projekt ein Widget aus diesem Set verwendet. Ein abstürzender Dienst wird nicht geladen, die Ansichten und die anderen Dienste funktionieren weiterhin.

Ein älteres Vis-2 ignoriert `services` Die Widgets müssen also auch ohne sie funktionieren, z. B. das Telefon selbst halten. Ob der laufende vis-2-Prozess Dienste rendert, fragt ein Widget mit `window.visRxWidget.FEATURES?.includes('services')` - z. B. um dem Benutzer im Editor mitzuteilen, dass die Ansicht "Immer rendern" muss, nur wenn dies nicht der Fall ist.

## Installierte Widget-Sets und ihre Probleme

Der Reiter "Widgets" in den Einstellungen der Instanz listet jedes Widget-Set auf, das vis-2 gefunden hat, mit seinem Typ, Adapter, seiner Version und seinen Widgets sowie mit dem, was daran nicht stimmt. Die Typen:

- `vis-1`: ältere Widgets in HTML, die über can.js gezeichnet werden (der Ordner `widgets/` eines Adapters)
- `vis-2`: die Widgets, die vis-2 selbst mitbringt
- `react`: React-Widgets von Adaptern, die über Module Federation geladen werden (`common.visWidgets`)
- `web components`: Custom Elements von Adaptern, die durch ein Manifest beschrieben werden (`common.webComponents`)

Die Tabelle zeigt das Symbol des Adapters und die Vorschaubilder der Widgets. Ein Klick auf die Anzahl der Widgets öffnet alle mit ihren Namen. Ein Widget ohne Bild ist eines, dessen Set keines mitbringt oder es nur während der Ausführung liefert.

Geprüft wird nur, was sich ohne Browser feststellen lässt. Ein Set, das beim Laden fehlschlägt, nennt der Editor beim Öffnen. Die Fehler und Warnungen gehen außerdem an den Systemzustand im Admin, siehe unten.

KI-Agenten erhalten die vollständige Liste mit der Meldung `widgetSets` und `{"format": "json"}`.

## Systemzustand

vis-2 meldet an die Seite "Systemzustand" des Admin 8.4 (Meldung `getHealth`, `common.supportedMessages.health`), was nur vis-2 bekannt ist: seine Lizenz, das Hochladen der Widgets sowie die Fehler und Warnungen der Widget-Sets, die der Reiter "Widgets" anzeigt (diese führen zu diesem Reiter). Die Arten von Befunden, über die sie dort abgeschaltet werden können:

| Art                    | Schwere | Bedeutung und was zu tun ist                                                                                                                                |
| ---------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `licenseInvalid`       | Fehler  | Die Lizenz von vis-2 ist nicht gültig; die Meldung nennt den Grund. Geben Sie in den Einstellungen der Instanz eine gültige Lizenz ein.                     |
| `licenseExpiring`      | Warnung | Die Lizenz von vis-2 läuft innerhalb von 14 Tagen ab.                                                                                                       |
| `widgetLicenseInvalid` | Warnung | Ein Widget-Set, das eine Lizenz benötigt, hat keine gültige. Geben Sie sie in den Einstellungen seines Adapters ein.                                        |
| `widgetFilesMissing`   | Fehler  | Widget-Dateien konnten nicht in den Dateispeicher hochgeladen werden oder die Widgets eines Adapters auf einem anderen Host konnten nicht abgerufen werden. |
| `fileMissing`          | Fehler  | Eine Datei des Sets fehlt im Ordner von vis-2. Installieren Sie den Adapter neu.                                                                            |
| `jsxRuntime`           | Fehler  | Das React-Set wurde für React 18 gebaut und läuft in vis-2 mit React 19 nicht. Aktualisieren Sie den Adapter.                                               |
| `reactNotShared`       | Fehler  | Das React-Set teilt sich React nicht mit vis-2 und würde eine zweite Kopie laden. Es muss neu gebaut werden.                                                |
| `duplicateName`        | Fehler  | Zwei Adapter bringen ein React-Set mit demselben Namen mit; nur einer davon wird geladen.                                                                   |
| `nameMismatch`         | Fehler  | Eine vis-1-Datei ist nicht nach ihrem Adapter benannt, daher lässt vis-2 sie aus.                                                                           |
| `noUrl`                | Fehler  | `common.visWidgets` gibt keine Adresse des Sets an.                                                                                                         |
| `manifestMissing`      | Fehler  | Das Manifest eines Web Components fehlt im Dateispeicher (`<adapter>.admin`).                                                                               |
| `manifestInvalid`      | Fehler  | Das Manifest eines Web Components kann nicht verwendet werden; die Meldung nennt den Grund.                                                                 |
| `moduleMissing`        | Fehler  | Das Modul, das im Manifest des Web Components genannt wird, fehlt.                                                                                          |
| `noWidgets`            | Warnung | Das Set bringt keine Widgets mit.                                                                                                                           |
| `i18nMissing`          | Warnung | Die Übersetzungen eines React-Sets fehlen; seine Widgets zeigen statt Wörtern die Schlüssel an.                                                             |
| `developerMode`        | Warnung | Das React-Set wird von einem Entwicklungsserver (`http://...`) geladen, nicht von ioBroker.                                                                 |
| `duplicateTag`         | Warnung | Zwei Adapter bringen dasselbe Custom Element mit; nur einer davon wird verwendet.                                                                           |
| `remoteOld`            | Warnung | Der Adapter ist nur auf einem anderen Host installiert, und die neuere Version seiner Widgets konnte von dort nicht abgerufen werden.                       |
| `remoteTooOld`         | Warnung | Der Adapter ist nur auf einem anderen Host installiert, und der js-controller von vis-2 ist zu alt, um dessen Widgets abzurufen (8.0 erforderlich).         |

Wenn der Benutzer den Adapter nur aktualisieren kann, nennt die Meldung dies; ein Problem des Adapters muss sein Entwickler beheben.

## Entwicklung und Fehlersuche

Um Anpassungen am vis-2-Editor selbst vorzunehmen, nach Fehlern zu suchen und diese zu beheben, müssen die folgenden Schritte durchgeführt werden.

1. Forken Sie das Repository iobroker/iobroker.vis-2 über die Benutzeroberfläche von GitHub in Ihr eigenes Konto.

2. Klonen Sie das Repository in ein Verzeichnis. Kopieren Sie die URL aus Ihrem GitHub-Repository. Der Befehl sieht folgendermaßen aus:

```shell
git clone https://github.com/<your profile name>/ioBroker.vis-2.git
```

3. Öffnen Sie das heruntergeladene Repository mit Ihrer IDE.

4. Um alle notwendigen Bibliotheken zu installieren und herunterzuladen, führen Sie den folgenden Befehl in einem Terminal im Stammverzeichnis des Repositorys aus.

```shell
npm run install-monorepo
```

5. Um den Editor im Browser zu starten, führen Sie bitte folgenden Befehl aus. Eine separat laufende iobroker-Serverinstanz muss auf Port 8082 verfügbar sein.

```shell
npm run start
```

Der Entwicklungsserver lauscht auf Port 3000 und fragt: `http://localhost:8082` für alles, was es nicht selbst dient. Beides kann geändert werden, wo das nicht passt:

```shell
VIS_PORT=3005 npm run start                       # another port, if 3000 is taken
IOB_URL=http://192.168.178.45:8082 npm run start  # an ioBroker on another machine
```

- Debugging-Funktionen sind im Browser verfügbar, z. B. in Chrome (F12).
- Wenn Sie eine Datei ändern, wird das automatische Neuladen des Editors unterstützt.

## Todo

- KI-Assistent
- Navigation verbessern
- Backup-Konzept (Projektverlauf)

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
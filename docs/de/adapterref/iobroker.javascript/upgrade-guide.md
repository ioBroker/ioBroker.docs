---
chapters: {"pages":{"en/adapterref/iobroker.javascript/README.md":{"title":{"en":"ioBroker.javascript"},"content":"en/adapterref/iobroker.javascript/README.md"},"en/adapterref/iobroker.javascript/blockly.md":{"title":{"en":"Contents"},"content":"en/adapterref/iobroker.javascript/blockly.md"},"en/adapterref/iobroker.javascript/javascript.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.javascript/javascript.md"},"en/adapterref/iobroker.javascript/upgrade-guide.md":{"title":{"en":"Upgrade guide"},"content":"en/adapterref/iobroker.javascript/upgrade-guide.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.javascript/upgrade-guide.md
title: Upgrade-Anleitung
hash: mwEpOllBzBmvRURQnqVqtBdQhTRcc+EtlRL8MxCRqmA=
---
# Upgrade-Anleitung

## Verbotene Verzeichnisse für die Script-Dateispiegelung

**Seit v5.5.0 des JavaScript-Adapters** dürfen die folgenden Speicherorte (relativ zum ioBroker-Basisverzeichnis, meist `/opt/iobroker`) nicht verwendet werden:

- Das ioBroker-Basisverzeichnis selbst sowie jeder Pfad darüber!
- `./iobroker-data` selbst, ein benutzerdefiniertes Unterverzeichnis (wählen Sie einen Namen, der sich mit keinem Adapter überschneidet!)
- `./iobroker-data/backup-objects` oder alles darunter
- `./iobroker-data/files` oder alles darunter
- `./iobroker-data/backitup` oder alles darunter
- `./backups` oder alles darunter
- `./node_modules` oder alles darunter
- `./log` oder alles darunter

Die Script-Dateispiegelung speichert alle Quelldateien der Scripts in Ihrem Dateisystem und ermöglicht es Ihnen, die Dateien neben dem Web-Editor in Ihrem bevorzugten Script-Editor zu bearbeiten. Alle Änderungen werden in beide Richtungen synchronisiert.

Wenn Sie die Script-Dateispiegelung aktivieren, achten Sie bitte darauf, ein **eigenes, neues Verzeichnis** anzulegen und **kein** bestehendes Verzeichnis mit anderen Inhalten zu verwenden.
Stellen Sie außerdem sicher, dass kein anderes Script oder kein anderer Prozess Dateien im angegebenen Verzeichnis verändert, um Zugriffsprobleme zu vermeiden.
Jeder Speicherort muss vom Benutzer "iobroker" beschreibbar sein!

Eine Instanz spiegelt, wenn in ihren eigenen Einstellungen ein Spiegelverzeichnis hinterlegt ist und unter "Instanz, die die Spiegelung durchführt" diese Instanz ausgewählt ist. Alle Instanzen teilen sich dieselben Scripts, daher sollte nur eine Instanz spiegeln; bei mehreren Hosts entscheidet dies, auf welchem Host sich die Dateien befinden. Bis v10.7.0 hat nur `javascript.0` gespiegelt, unabhängig davon, was dort ausgewählt war.

Die Synchronisation funktioniert in beide Richtungen, und dazu gehören auch Löschvorgänge: **Wenn ein Ordner aus dem Spiegelverzeichnis verschwindet, werden die darin enthaltenen Scripts aus der ioBroker-Datenbank gelöscht.**
Alles andere, was dort schreibt - ein Backup-Job, eine Bereinigungsaufgabe, ein Deployment - kann daher Ihre Scripts entfernen. Nur wenn das Spiegelverzeichnis insgesamt nicht erreichbar ist, z. B. weil eine Freigabe nicht eingebunden ist, bleiben die Scripts erhalten und das Verzeichnis wird beim nächsten Start erneut geschrieben.

## Anfrage an httpGet

**Seit v8.0.0 des JavaScript-Adapters** ist das Paket `request` veraltet, und seine Verwendung in Ihren Scripts löst eine Warnung aus.
Der JavaScript-Adapter wird das Paket irgendwann entfernen müssen.
Um die Migration so einfach wie möglich zu gestalten, stellt die Sandbox eine neue Funktion zum Abrufen von HTTP-Ressourcen bereit.

### JavaScript

Beispielcode:

```js
const request = require('request');

schedule('*/30 * * * *', () => {
    const options = ;

    request({ url: 'https://api.forecast.solar/estimate/', method: 'GET' }, (error, response, body) => {
        if (!error && response.statusCode == 200) {
            const resObj = JSON.parse(body);

            // ...
        }
    });
});
```

Migration:

1. Entfernen Sie den Import des Pakets `request`
2. Verwenden Sie die native Methode `httpGet` (Details siehe Dokumentation)
3. Passen Sie die Parameter der Callback-Funktion an
4. Ersetzen Sie `body` durch `response.data`

```js
schedule('*/30 * * * *', () => {
    httpGet('https://api.forecast.solar/estimate/', (err, response) => {
        if (err) {
            console.error(err);
        } else if (response.statusCode == 200) {
            const resObj = JSON.parse(response.data);
 
            // ...
        }
    });
});
```

### Blockly

- Der `request`-Block unterstützte nur HTTP GET (andere Methoden wurden nicht unterstützt) - ersetzen Sie den Block durch `http (GET)`
- Früher musste eine benutzerdefinierte Variable namens `result` angelegt werden, um die Antwort zu verwenden. Das ist nicht mehr erforderlich. Löschen Sie die Variable und verwenden Sie stattdessen den dafür vorgesehenen Block, um mit den Ergebnisparametern zu arbeiten (wie bei Trigger-Blöcken).

![Blockly-Anfrage an httpGet](../../../en/adapterref/iobroker.javascript/img/upgrade-guide/request-httpGet.png)
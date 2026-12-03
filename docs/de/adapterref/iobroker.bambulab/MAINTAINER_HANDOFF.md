---
chapters: {"pages":{"en/adapterref/iobroker.bambulab/README.md":{"title":{"en":"ioBroker.bambulab"},"content":"en/adapterref/iobroker.bambulab/README.md"},"en/adapterref/iobroker.bambulab/docs/CLOUD.md":{"title":{"en":"Cloud-Verbindung (Fork / geplanter Upstream)"},"content":"en/adapterref/iobroker.bambulab/docs/CLOUD.md"},"en/adapterref/iobroker.bambulab/DEV.md":{"title":{"en":"Entwicklung (Fork Cloud)"},"content":"en/adapterref/iobroker.bambulab/DEV.md"},"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md":{"title":{"en":"Nachricht an Maintainer (Issue #186) – zum Kopieren"},"content":"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md
title: Nachricht an Maintainer (Issue #186) - zum Kopieren
hash: N4Z6R6sBqX4OoLQv8l76Ah8NDXtcg6lRiReJnzv5YQ4=
---
# Nachricht an Maintainer (Issue #186) - zum Kopieren

> Noch **kein PR** - nur kurz Bescheid geben, dass du dran bist und wie weit es ist.

---

## Deutsch (Forum oder GitHub-Kommentar)

Hallo,

ich arbeite an einer optionalen **Cloud-Anbindung** für den Adapter (Thema #186), weil ich selbst einen **Bambu H2D** habe und ihn ohne dauerhaft offenen LAN-Modus in ioBroker einbinden möchte.

**Stand (Fork, H2D getestet):**

- Admin: **LAN** (Standard) oder **Cloud** (Bambu-Konto, E-Mail-Code-Login, Token wird unter der Instanz gespeichert)
- Verbindung zum Bambu-Cloud-MQTT funktioniert; Status/Temperaturen/AMS etc. per `pushall` wie erwartet
- Über Cloud am H2D getestet: **Kammer-LED** steuerbar
- **Lüfter / G-Code / Soll-Temperaturen** lehnt die **Firmware** über Cloud oft ab (ähnlich wie bei Home Assistant besprochen) - im Adapter als `info.cloudPrintControlBlocked` sichtbar, volle Steuerung bleibt **LAN** (IP + Access Code)

**Fork zum Reinschauen (experimentell):**\
<https://github.com/crunchip77/ioBroker.bambulab/tree/feature/cloud-mqtt>\
Test-Install: `iobroker url https://github.com/crunchip77/ioBroker.bambulab/tarball/feature/cloud-mqtt`

**Bevor ich einen offiziellen PR stelle, fehlt mir noch:**

- Pause / Stop / Resume über Cloud am H2D praktisch testen
- Kurzer **LAN-Regressionstest** (damit der bestehende Modus unverändert bleibt)
- Abgleich mit eurem aktuellen `main` / euer Feedback, ob die Richtung für upstream passt

Ich melde mich wieder, wenn ich merge-ready bin - vorher wollte ich nur transparent machen, dass ich daran arbeite.

Viele Grüße

---

## Englisch (optional, gleicher Inhalt für GitHub)

Hallo,

ich arbeite an einer optionalen **Cloud-Anbindung** für den Adapter (zu #186). Ich besitze einen **Bambu H2D** und möchte ihn ohne dauerhafte Abhängigkeit vom reinen LAN-Modus in ioBroker einbinden.

**Aktueller Stand (Fork, auf H2D getestet):**

- Admin: **LAN** (Standard) oder **Cloud** (Bambu-Konto, Anmeldung per E-Mail-Code, Token wird pro Instanz des Adapters gespeichert)
- Cloud-MQTT funktioniert; Überwachung (Status, Temperaturen, AMS, …) über `pushall`
- Steuerung der **Kammer-LED** funktioniert über Cloud auf meinem H2D
- **Lüfter / G-Code / Soll-Temperaturen** werden über Cloud häufig von der **Firmware des Druckers abgelehnt** (dieselbe Art von Einschränkung, wie sie bei der HA-Integration besprochen wurde) - angezeigt als `info.cloudPrintControlBlocked`; volle Steuerung bleibt **LAN** (IP + Access Code)

**Fork (experimentell):**\
<https://github.com/crunchip77/ioBroker.bambulab/tree/feature/cloud-mqtt>

**Noch vor einem offiziellen PR:**

- Pause / Stop / Resume über Cloud am H2D testen
- Kurzer **LAN-Regressionstest**
- Abgleich mit dem aktuellen Upstream `main` und Ihr Feedback, ob diese Richtung zu upstream passt

Ich wollte nur frühzeitig über den Fortschritt informieren - ich melde mich, sobald es PR-reif ist.

Danke!
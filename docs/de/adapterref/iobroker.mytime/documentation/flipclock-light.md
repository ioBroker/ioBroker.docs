---
chapters: {"pages":{"en/adapterref/iobroker.mytime/README.md":{"title":{"en":"ioBroker.mytime"},"content":"en/adapterref/iobroker.mytime/README.md"},"en/adapterref/iobroker.mytime/documentation\\flipclock-light.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.mytime/documentation\\flipclock-light.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mytime/documentation/flipclock-light.md
title: kein Titel
hash: v9PFABZExoxw5FJ+v48356PkSb9LlPJW6avsC9BA9E8=
---
Anzeige des „Flipclock-Countdown“- und „Flipclock-Zeit“-Widgets im hellen Design:

Geben Sie das folgende CSS in den CSS-Reiter in vis1/vis2 ein. Die Feinabstimmung der Farben kann durch Anpassen der Variablen am Anfang des CSS-Codes vorgenommen werden.

Geben Sie anschließend in der Widget-Konfiguration unter Common/Class die CSS-Klasse ein.

```text
flip-light
```

CSS

```css
/* =========================================
   Flip Clock - Light Theme
   Widget CSS-Klasse: flip-light
   ========================================= */

.flip-light {
    /* Kartenfarben */
    --flip-bg-upper: #eeeeee;
    --flip-bg-lower: #eeeeee;
    --flip-base-color: #b0b0b0;

    /* Schrift */
    --flip-text-color: #303030;
    --flip-text-shadow: none;

    /* Horizontale Trennlinie */
    --flip-divider-color: #b5b5b5;

    /* Doppelpunkte und Beschriftungen */
    --flip-dot-color: #606060;
    --flip-label-color: #404040;

    /* Schatten */
    --flip-card-shadow: 0 0.025em 0.0625em rgba(0, 0, 0, 0.25);

    --flip-dot-shadow: none;

    /* Schatten während der Flip-Animation */
    --flip-animation-shadow-light: rgba(0, 0, 0, 0.02);
    --flip-animation-shadow-dark: rgba(0, 0, 0, 0.22);
}

/* Kartenuntergrund */

.flip-light .flip-clock-wrapper ul {
    background: var(--flip-base-color) !important;
}

/* Ziffernfarbe und Textschatten */

.flip-light .flip-clock-wrapper ul li a div div.inn {
    color: var(--flip-text-color) !important;
    text-shadow: var(--flip-text-shadow) !important;
}

/* Obere Kartenhälfte */

.flip-light .flip-clock-wrapper ul li a div.up div.inn {
    background: var(--flip-bg-upper) !important;
}

/* Untere Kartenhälfte */

.flip-light .flip-clock-wrapper ul li a div.down div.inn {
    background: var(--flip-bg-lower) !important;
}

/* Horizontale Trennlinie */

.flip-light .flip-clock-wrapper ul li a div.up::after {
    background: var(--flip-divider-color) !important;
}

/* Äußerer Kartenschatten */

.flip-light .flip-clock-wrapper .flip {
    box-shadow: var(--flip-card-shadow) !important;
}

/* Doppelpunkte zwischen den Karten */

.flip-light .flip-clock-wrapper .flip-clock-dot {
    background: var(--flip-dot-color) !important;
    box-shadow: var(--flip-dot-shadow) !important;
}

/* Beschriftungen und AM/PM */

.flip-light .flip-clock-divider .flip-clock-label,
.flip-light .flip-clock-meridium a {
    color: var(--flip-label-color) !important;
    text-shadow: none !important;
}

/* Animationsschatten der oberen Kartenhälfte */

.flip-light .flip-clock-wrapper ul.play li.flip-clock-before .up .shadow,
.flip-light .flip-clock-wrapper ul.play li.flip-clock-active .up .shadow {
    background: linear-gradient(
        to bottom,
        var(--flip-animation-shadow-light),
        var(--flip-animation-shadow-dark)
    ) !important;
}

/* Animationsschatten der unteren Kartenhälfte */

.flip-light .flip-clock-wrapper ul.play li.flip-clock-before .down .shadow,
.flip-light .flip-clock-wrapper ul.play li.flip-clock-active .down .shadow {
    background: linear-gradient(
        to bottom,
        var(--flip-animation-shadow-dark),
        var(--flip-animation-shadow-light)
    ) !important;
}
```
---
chapters: {"pages":{"en/adapterref/iobroker.bambulab/README.md":{"title":{"en":"ioBroker.bambulab"},"content":"en/adapterref/iobroker.bambulab/README.md"},"en/adapterref/iobroker.bambulab/docs/CLOUD.md":{"title":{"en":"Cloud-Verbindung (Fork / geplanter Upstream)"},"content":"en/adapterref/iobroker.bambulab/docs/CLOUD.md"},"en/adapterref/iobroker.bambulab/DEV.md":{"title":{"en":"Entwicklung (Fork Cloud)"},"content":"en/adapterref/iobroker.bambulab/DEV.md"},"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md":{"title":{"en":"Nachricht an Maintainer (Issue #186) – zum Kopieren"},"content":"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md
title: Сообщение мейнтейнеру (Issue #186) - для копирования
hash: N4Z6R6sBqX4OoLQv8l76Ah8NDXtcg6lRiReJnzv5YQ4=
---
# Сообщение мейнтейнеру (issue #186) - для копирования

> Пока **без PR** - просто сообщите, что вы занимаетесь этим и насколько продвинулись.

---

## Немецкий (форум или комментарий на GitHub)

Здравствуйте,

я работаю над необязательным **облачным подключением** для адаптера (тема #186), потому что у меня самого есть **Bambu H2D**, и я хочу подключить его к ioBroker без постоянно открытого режима LAN.

**Текущее состояние (форк, протестировано на H2D):**

- Admin: **LAN** (по умолчанию) или **Cloud** (учётная запись Bambu, вход по коду из e-mail, токен сохраняется в экземпляре)
- Подключение к облачному MQTT Bambu работает; статус, температуры, AMS и т. д. отображаются через `pushall`, как и ожидалось.
- Проверено через облако на H2D: **светодиод камеры** управляется
- **Вентиляторы / G-code / целевые температуры** через облако часто отклоняются **прошивкой** (похожая ситуация обсуждалась для интеграции Home Assistant) - в адаптере отображаются как `info.cloudPrintControlBlocked`, полное управление остаётся за **LAN** (IP + код доступа)

**Форк для ознакомления (экспериментальный):**\
<https://github.com/crunchip77/ioBroker.bambulab/tree/feature/cloud-mqtt>\
Тестовая установка: `iobroker url https://github.com/crunchip77/ioBroker.bambulab/tarball/feature/cloud-mqtt`

**Прежде чем я открою официальный PR, мне ещё нужно:**

- на практике протестировать Pause / Stop / Resume через облако на H2D
- Короткий **регрессионный тест LAN** (чтобы существующий режим остался без изменений)
- Сверка с вашим актуальным `main` и ваш отзыв о том, подходит ли это направление для upstream

Я напишу снова, когда будет готово к слиянию; а пока хотел лишь открыто сообщить, что работаю над этим.

С уважением

---

## Английский (необязательно, то же содержание для GitHub)

Здравствуйте,

я работаю над необязательным **облачным подключением** для адаптера (в связи с #186). У меня есть **Bambu H2D**, и я хочу интегрировать его в ioBroker, не завися постоянно от режима только LAN.

**Текущее состояние (форк, протестировано на H2D):**

- Admin: **LAN** (по умолчанию) или **Cloud** (учётная запись Bambu, вход по коду из e-mail, токен сохраняется для каждого экземпляра адаптера)
- Облачный MQTT работает; мониторинг (статус, температуры, AMS и т. д.) через `pushall`
- Управление **светодиодом камеры** через облако на моём H2D работает
- **Вентиляторы / G-code / целевые температуры** через облако часто **отклоняются прошивкой принтера** (то же ограничение, что обсуждалось для интеграции с HA) - отображаются как `info.cloudPrintControlBlocked`; полное управление остаётся за **LAN** (IP + код доступа)

**Форк (экспериментальный):**\
<https://github.com/crunchip77/ioBroker.bambulab/tree/feature/cloud-mqtt>

**Что ещё нужно сделать, прежде чем я открою формальный PR:**

- Протестировать pause / stop / resume через облако на H2D
- Короткий **регрессионный тест LAN**
- Синхронизация с upstream `main` и ваш отзыв о том, подходит ли это для upstream

Просто хотел заранее поделиться прогрессом - напишу снова, когда будет готово для PR.

Спасибо!
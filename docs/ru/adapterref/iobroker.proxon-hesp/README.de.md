---
chapters: {"pages":{"en/adapterref/iobroker.proxon-hesp/README.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.md"},"en/adapterref/iobroker.proxon-hesp/README.de.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.de.md"},"en/adapterref/iobroker.proxon-hesp/NOTICE.md":{"title":{"en":"Sources and acknowledgements"},"content":"en/adapterref/iobroker.proxon-hesp/NOTICE.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.proxon-hesp/README.de.md
title: ioBroker.proxon-hesp
hash: qDTLVuLZyq3Xn0+A58RjZJmTmzHrO0joeT5FQnRbVFc=
---
# ioBroker.proxon-hesp

_[Английская версия](/#/adapters/proxon-hesp)_

Читает внутреннюю шину HESP вентиляционных установок и тепловых насосов Proxon (например, FWT 2-R, производитель: [Zimmermann Lüftungs- und Wärmesysteme](https://www.zimmermann-lueftung.de/)) **пассивно** и записывает все значения в ioBroker. Шина подключается через RS485-TCP-шлюз или напрямую через последовательный интерфейс RS485 (например, USB-RS485-адаптер). По умолчанию адаптер ничего не отправляет на шину. Опционально (вкладка **Управление**) можно записывать заданные значения температуры помещений.

## Voraussetzungen

- Доступ к шине HESP (19200 бод, 8N1), на выбор:
  - **TCP-клиент** (по умолчанию): RS485-TCP-шлюз в прозрачном режиме TCP-сервера (например, порт 502); адаптер подключается к нему. Несколько TCP-клиентов одновременно не критичны, пока выполняется только чтение.
  - **TCP-сервер:** шлюз работает как TCP-клиент и подключается к адаптеру (порт настраивается).
  - **Последовательный интерфейс:** один интерфейс RS485 на компьютере с ioBroker, например USB-RS485-адаптер (`/dev/ttyUSB0`, лучше постоянное имя в `/dev/serial/by-id/`, в Windows, например, `COM3`). Без буфера шлюза отправка, вероятно, надежнее попадает в короткие паузы на шине (на реальной шине пока не проверялось).
- Для «Чтения параметров» и записи по возможности подключайте к шлюзу только адаптер: окно для отправки на шине длится всего около 70-80 мс, а каждое дополнительное соединение задерживает шлюз.
- js-controller ≥ 6, Admin ≥ 7.6.20, Node.js ≥ 22.

## Установка

> **Примечание:** неофициальный проект сообщества, не от производителя. Все сопоставления основаны на наблюдениях за шиной. Использование на ваш риск, особенно опциональных функций записи: операции записи на шину могут затронуть гарантию производителя на устройство.

### 1. Подключение шлюза

- Подключите RS485-TCP-шлюз (проверено: серия USR-TCP232) к линии шины HESP (A/B) вентиляционной установки.
- Интерфейс: **19200 бод, 8 бит данных, без четности, 1 стоп-бит**.
- Режим работы **TCP-сервер**, прозрачный (без преобразования Modbus), например порт 502.
- Проверьте с помощью программы, например `nc <gateway> 502 | xxd`, поступают ли байты непрерывно.

### 2. Установка адаптера

- Установите адаптер в админке в разделе **Адаптеры** и создайте экземпляр.

### 3. Настройка экземпляра

- **Подключение:** источник данных (TCP-клиент, TCP-сервер или последовательный интерфейс) и его настройки.
- **Модули:** адрес на шине → имя папки. Типичное назначение:
  - `2` = вентиляционная установка (`unit`)
  - `10`-`15` = комнатные модули (`room10` … `room15`, имена можно менять по своему усмотрению), предположительно дополнительные блоки управления (NBE; они передают имя «Nbe»)
  - На исследованной установке номера 10-15 соответствовали порядку в центральном блоке управления (BDE): Прихожая, Спальня, Ребенок 1-4.
  - Неизвестные участники отображаются как `module<Adresse>`.
- **Сопоставления:** стандартные строки подходят для FWT 2-R с BDE Comfort. Их можно дополнять по своему усмотрению.
- **Управление** (опционально): разрешение записи заданных значений помещений, регулярный опрос параметров.

После запуска значения появляются в течение нескольких секунд. `info.connection` показывает, поступают ли корректные телеграммы.

## Точки данных

| Пфад                                             | Инхальт                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `info.connection`                                | Подключено и корректные телеграммы                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `info.events`, `info.lastEvent`                  | Редкие события: новые регистры, изменённые тексты, мета-ответы                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `info.capture`                                   | Переключатель: записывает все телеграммы в течение _n_ минут в файл в папке данных экземпляра (`iobroker-data/proxon-hesp.0/`)                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `info.framesPerHour`, `info.skippedBytesPerHour` | Статистика                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `<Modul>.<Name>`                                 | Именованные значения согласно таблице **Сопоставления** (имя с ведущим `/` = от корня экземпляра, например `/controlPanelRoom.temperature`)                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `<Modul>.registers.<R/W>_<DP>`                   | Каждый прочитанный регистр: `value` (автоматически интерпретированный: число, текст или список), `raw` (hex), `lastSeen`, `count`                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `<Raum>.heaterEnable`                            | только при «Разрешить включение/блокировку нагревательного элемента»: доступно для записи (true/false); однократно отправляется как SET `0x0196` и подтверждается, как только модуль сообщает состояние в бите 3 `0x0194`. Центральный блок управления (BDE) об этом не узнает. Блокировка клавиш (`0x0199`) таким способом не переключается: центральный блок управления перезаписывает её каждые \~11 с                                                                                                                                                                |
| `unit.device.setClock`                           | только при «Разрешить установку часов»: кнопка; устанавливает часы вентиляционной установки (SET `1>2 0x032E`) на системное время + смещение (настройки). То же можно сделать кнопкой «Установить время сейчас» в настройках. Устанавливаются только дата, часы и минуты, секунды устройство отсчитывает само; минута выбирается так, чтобы отклонение составляло не более 30 с. Центральный блок управления запрашивает время у устройства и затем показывает новое время                                                                                               |
| `<Raum>.setpoint`                                | только при «Разрешить запись»: записываемое заданное значение; однократно отправляется в комнатный модуль как SET `0x01FB` и подтверждается после ответа модуля. Отправка происходит лишь через 2 с после последнего изменения (ползунки при перетаскивании дают промежуточные значения). Отправка выполняется в паузах шины после `2>1 0x02D9` и после `40>1 0x0194` (каждая только \~70 мс); так как телеграммы там часто сталкиваются с трафиком шины, делается до 10 попыток. По имеющимся наблюдениям, активная блокировка клавиш не препятствует принятию значения |
| `<Modul>.meta.*`                                 | Самоописание модулей (имя, список DP, коды типов, доступ, единицы измерения, текст ошибки), получаемое при «Чтении параметров» или когда мастер его запрашивает                                                                                                                                                                                                                                                                                                                                                                                                          |
| `<Modul>.parameters.*`                           | Значения всех регистров модуля, запрошенные через «Чтение параметров»                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `paramRead.*`                                    | Кнопка `start` и статусы (`running`, `progress`, `status`, `lastRun`) чтения параметров                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

`R` = ответ модуля на запрос чтения, `W` = значение, которое мастер записывает в модуль. Номера регистров десятичные (например, `R_951` = DP `0x03B7`).

Доступные для записи точки данных (`setpoint`, `heaterEnable`, `setClock`) существуют только при включённой соответствующей опции.

## Переход с версии 0.5.x

До версии 0.5.x идентификаторы объектов были немецкими (например, `Zentrale.Temperaturen.T1_Zuluft`). Начиная с 0.6.0 они английские (например, `unit.temperatures.t1SupplyAir`). При первом запуске адаптер однократно выполняет перенос:

- названия модулей и назначений в конфигурации экземпляра, если они всё ещё имеют прежние стандартные названия (собственные названия, например названия помещений, сохраняются),
- все объекты вместе с текущим значением и настройками (например, записью истории),
- назначения в перечислениях (помещения, функции) и целевые объекты алиасов,
- папку протокола обучения (`lernen` → `learn`).

Список старых и новых идентификаторов затем находится в `iobroker-data/proxon-hesp.N/migration-0.6.0.json`. **Уже записанные значения остаются в базе данных истории под старыми идентификаторами**; скрипты, визуализации и диаграммы необходимо перевести на новые идентификаторы.

## Назначения

В настройках экземпляра регистры можно называть произвольно: модуль, вид, регистр, индекс элемента, тип (`float32`, `int16`, …, `Text`, календарь, время, ступень вентилятора), коэффициент, единица измерения, бит, сырое значение, которое нужно игнорировать, диапазон действия, текстовые значения и история. Стандартные строки охватывают датчики температуры T1-T13, частоты вращения, управление и характеристики вентиляторов, режим работы, байпас, фильтры, моточасы, частоту вращения компрессора, время устройства и модули помещений.

## Протокол обучения

Опция _Протокол обучения_ (вкладка _Расширенные_, по умолчанию выключена) записывает ежедневные файлы в `iobroker-data/proxon-hesp.N/learn/`:

- `changes_JJJJ-MM-TT.log`: каждое изменение значения регистра, по одной строке на `ms-Zeitstempel R|W<Modul>:<DP hex>:<Sub> <Nutzdaten hex>`. Каждый файл начинается с полного состояния.
- `unknown_JJJJ-MM-TT.log`: байты, которые не были распознаны как телеграмма (ошибки CRC, помехи), а также телеграммы неизвестного типа.

Файлы старше заданного количества дней (по умолчанию 90, 0 = без ограничения) удаляются. Ежедневный файл обычно занимает несколько МБ.

## Чтение параметров

Кнопка `paramRead.start` непосредственно под экземпляром последовательно опрашивает каждый настроенный модуль, сначала вентиляционную установку:

- **Название** (Meta `0x0001`)
- **Каталог** (Meta `0x0033` список DP, `0x0034` тип, `0x0038` доступ, `0x0039` единица измерения), сохраняется в `<Modul>.meta`
- **каждый параметр** один раз, сохраняется в `<Modul>.parameters.DP_xxxx`. Право доступа и сырые данные указаны в описании точки данных.

Отправляются **только запросы чтения**, по одному в каждый промежуток на шине (примерно каждые 12 с). Поэтому один проход по всем модулям занимает более часа. Состояние отображают следующие точки данных:

- `paramRead.running`
- `paramRead.progress` (%)
- `paramRead.status`
- `paramRead.lastRun`

Мета-списки возвращают по 64 записи на запрос, начиная со смещения в под-селекторе. Устройство отвечает только при условии, что смещение + 64 ≤ длина списка. Из этого определяется длина.

В разделе „Управление“ можно включить регулярный опрос вентиляционной установки (по умолчанию **выключен**).

## Протокол (кратко)

```
h0 h1 h2 | id (uint32 LE) | len (Nibbles) | Nutzdaten | CRC16 LE
```

- Заголовок: 24 бита LE, биты 0-3 тип (0 запрос, 1 запись, 2 ответ, 3 подтверждение, 4 отказ, например страница мета-данных вне списка), биты 4-13 источник, биты 14-23 назначение (предполагаемая интерпретация, согласуется с записями трафика)
- CRC: начальное значение `0xFFFF`, полином `0x8048` отражённый, 16 сдвигов на каждый байт
- Поле длины, вероятно, переполняется при ответах по 128 байт (`0x00`)

Источники и благодарности: см. [NOTICE.md](/#/docs/adapterref/iobroker.proxon-hesp/NOTICE.md).

## Лицензия

Лицензия MIT, см. [LICENSE](https://github.com/mkneppe/ioBroker.proxon-hesp/blob/main/LICENSE).

Copyright (c) 2026 Martin <mkspam@kneppe.org>

## Changelog

### 0.6.2 (2026-11-23)

- Objekte mit eigenen Einstellungen (z. B. History-Aufzeichnung) werden beim Abschalten einer Option nicht mehr gelöscht, sondern schreibgeschützt behalten; im Log erscheint eine Warnung
- Bereits verwendete (ohne Beachtung der Groß-/Kleinschreibung) oder reservierte Modulnamen (`info`, `paramRead`) werden mit einer Warnung durch `module<Adresse>` ersetzt
- Name des Modulordners der Busadresse 1 übersetzt (war aus älteren Versionen noch deutsch)
- Fehler von Hintergrundaufgaben werden protokolliert, statt den Adapter neu zu starten
- Namen für die Wärmepumpen-Parameter 0x0115 (Einschaltschwelle) und 0x011C (Dauerlauf-Temperatur)

### 0.6.1 (2026-11-19)

- Namen der Datenpunkte und Kanäle in allen 11 ioBroker-Sprachen (bisher nur Englisch und Deutsch); bestehende Objekte werden beim ersten Start aktualisiert
- Datenpunkte der Stundenstatistik werden beim Start angelegt

### 0.6.0 (2026-11-18)

- (Bruch) Englische Objekt-IDs; bestehende Installationen werden beim ersten Start automatisch umgestellt (siehe „Umstieg von 0.5.x“)
- Namen der Datenpunkte auf Englisch und Deutsch; Log-Meldungen, Ereignis- und Wertetexte auf Englisch
- Lernprotokoll-Dateien umbenannt (`learn/changes_*`, `learn/unknown_*`)
- Zeiteinstellungen werden im Code auf gültige Bereiche begrenzt
- Schreibbare Datenpunkte abgeschalteter Optionen werden entfernt; fehlende Elternkanäle werden angelegt
- README: Installation nur noch über das ioBroker-Repository; NOTICE.md auf Englisch

### 0.5.1 (2026-11-17)

- Erstes Release, das automatisch per npm Trusted Publishing (mit Herkunftsnachweis) veröffentlicht wird
- README: Link zum Hersteller; Paket-Metadaten bereinigt

### 0.5.0 (2026-11-17)

- Datenquelle wählbar: TCP-Client (wie bisher), TCP-Server (das Gateway verbindet sich mit dem Adapter) oder serielle Schnittstelle (z. B. USB-RS485)
- Admin-Oberfläche übersetzt (Englisch, Deutsch und weitere Sprachen); Neuigkeiten und Beschreibung in allen Sprachen
- Node.js ≥ 22 und Admin ≥ 7.6.20 erforderlich; Standard-Test- und Release-Ablauf von ioBroker

- Adresse 30 als PTC-Modul erkannt (Name „PTC-Modul“); neue Datenpunkte Wärmepumpe angefordert/aktiv, Fühlerkorrektur je Raum
- Optionales Lernprotokoll: jede Wertänderung und alle nicht erkannten Bytes in Tagesdateien
- Parameter lesen: bis zu 8 Versuche je Anfrage (die Buslücke ist nur ~70–80 ms lang, nur gut 40 % der Anfragen kommen durch), Ablehnungen (Typ 4) werden sofort erkannt; nach 12 unbeantworteten Anfragen in Folge wird die Verbindung zum Gateway neu aufgebaut
- Optional: Heizelement je Raum freigeben/sperren (SET `0x0196`, Bestätigung über `0x0194` Bit 3)
- Optional: Uhr des Lüftungsgeräts stellen (SET `0x032E`, Systemzeit + Versatz in Minuten)
- Sollwerte: Senden in zwei Buslücken je Zyklus, bis zu 10 Versuche

### 0.4.0 (2026-11-09)

- Parameter lesen für alle Module; Knopf und Status direkt unter der Instanz; Meta-Listen zusammengeführt

### 0.3.2 (2026-11-09)

- Parameter lesen: robuster gegen ausbleibende Antworten, Abbruch wird gemeldet

### 0.3.1 (2026-11-09)

- Sollwert-Schrittweite einstellbar, Standard 1 °C: Raummodule übernehmen 20,5 °C nicht (getestet)

### 0.3.0 (2026-11-09)

- Knopf „Parameter lesen“ (nur Lese-Anfragen), optional regelmäßige Abfrage (Standard: aus)

### 0.2.1 (2026-11-09)

- Adresse 40 als Luftqualitätssensor erkannt (Luftfeuchte, CO2), Meta-Texte mit Längenbyte

### 0.2.0 (2026-11-08)

- Optional: Raum-Sollwerte schreiben (SET `0x01FB`), gesendet in einer ruhigen Buslücke, Bestätigung über die Rückmeldung des Raummoduls

### 0.1.2 (2026-11-08)

- Raummodule: Heizanforderung (`0x019A`), Heizelement freigegeben und Tastensperre (`0x0194` Bit 3/11)
- „Wohnen“ (Raum des zentralen Bedienelements) als eigener Ordner, Referenzraum-Werte `0x0229`/`0x022A`
- Zuordnungsnamen mit führendem `/` werden ab der Instanzwurzel angelegt

### 0.1.1 (2026-11-08)

- Fehlerbehebung: Gleitkommawerte (z. B. Lüfterdrehzahlen) wurden teils fälschlich als Text erkannt

### 0.1.0 (2026-11-08)

- Erste Version: passives Mitlesen, CRC-Prüfung mit Neusynchronisation,
  konfigurierbare Zuordnungen, Registerablage, Meta-Datenpunkte, Ereignisse, Mitschnitt
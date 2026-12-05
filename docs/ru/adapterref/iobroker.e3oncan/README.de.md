---
chapters: {"pages":{"en/adapterref/iobroker.e3oncan/README.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.md"},"en/adapterref/iobroker.e3oncan/lib/data-points.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/lib/data-points.md"},"en/adapterref/iobroker.e3oncan/README.de.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.de.md"},"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md":{"title":{"en":"Raw-Gateway-API (open3e-esp32 ↔ ioBroker.e3oncan)"},"content":"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.e3oncan/README.de.md
title: ioBroker.e3oncan
hash: guK+VHuSFFWlp3jNeJUl7CNNFycWFxX5nCygHelrFTA=
---
![Логотип](../../../en/adapterref/iobroker.e3oncan/admin/e3oncan_small.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.e3oncan.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.e3oncan.svg)
![Количество установок](https://iobroker.live/badges/e3oncan-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/e3oncan-stable.svg)
![NPM](https://nodei.co/npm/iobroker.e3oncan.png?downloads=true)
![Тестирование и выпуск](https://github.com/MyHomeMyData/ioBroker.e3oncan/workflows/Test%20and%20Release/badge.svg)

# ioBroker.e3oncan

## e3oncan Adapter für ioBroker

> **Примечание:** Навигационные ссылки в этом документе лучше всего функционируют в [GitHub-Ansicht](/#/docs/adapterref/iobroker.e3oncan/README.de.md) . Относительные ссылки на другие документы (zB [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md) ) доступны на GitHub.

> Этот документ является немецкой версией документации. [Английская версия: README.md](/#/adapters/e3oncan)

## Inhaltsverzeichnis

- [Übersicht](#übersicht)
- [Что нового в v1.5.0](#was-ist-neu-in-v150)
- [Что нового в v1.4.0](#was-ist-neu-in-v140)
- [Что нового в версии 1.3.0](#was-ist-neu-in-v130)
- [Что нового в версии 1.2.0?](#was-ist-neu-in-v120)
- [Schnellstart](#schnellstart)
- [Konfigurationsanleitung](#konfigurationsanleitung)
  - [Schritt 1 – CAN-адаптер](#schritt-1--can-adapter)
  - [Альтернативный вариант: open3e-esp32-Gateway](#alternative-open3e-esp32-gateway)
  - [Schritt 2 – Gerätescan und Energiezähler-Erkennung](#schritt-2--gerätescan-und-energiezähler-erkennung)
  - [Schritt 3 – Datenpunktscan](#schritt-3--datenpunktscan)
  - [Шритт 4 – Zuweisungen und Zeitpläne](#schritt-4--zuweisungen-und-zeitpläne)
- [Bus-Guard](#bus-guard)
- [Анализ топологии шины и профиль установки](#bus-topologie-analyse-und-anlagenprofil)
- [e3oncan Страница с точками данных](#e3oncan-datenpunkte-seite)
- [Читать пункты данных](#datenpunkte-lesen)
- [Datenpunkte schreiben](#datenpunkte-schreiben)
- [Rohschnittstelle des Gateways](#rohschnittstelle-des-gateways)
- [Точки данных и метаданные](#datenpunkte-und-metadaten)
- [Энергетические элементы](#energiezähler)
  - [E380 – Daten und Einheiten](#e380--daten-und-einheiten)
  - [E3100CB – Дата и время](#e3100cb--daten-und-einheiten)
- [FAQ und Einschränkungen](#faq-und-einschränkungen)
- [Спенден](#spenden)
- [Список изменений](#changelog)

---

## Übersicht

Viessmann-Geräte der E3-Serie (One Base Ökosystem) tauschen über den CAN-Bus eine große Datenmenge aus. Этот адаптер включается в эту коммуникацию и может быть установлен в ioBroker для подключения.

Ниже перечислены возможные варианты выбора и комбинации комбинаций:

| Модус        | Бесшрайбунг                                                                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Собирать** | Пассивное использование CAN-шины и дополнительные данные в Echtzeit, когда Geräte sie austauschen. Es werden keine Anfragen gesendet. Идеально подходит для использования Energiefluss.            |
| **UDSonCAN** | Liest und schreibt Datenpunkte aktiv über das UDS-Protokoll (универсальные диагностические службы по CAN). Erforderlich für Sollwerte, Zeitprogramme und Daten, die nicht spontan gesendet werden. |

Welche Modi verfügbar sind, hängt von der Geräteconfiguration ab. Подробнее читайте в [обсуждениях по теме топологии](https://github.com/MyHomeMyData/ioBroker.e3oncan/discussions/34) . Anwendungsbeispiele sind in der [Diskussion zu Anwendungsfällen](https://github.com/MyHomeMyData/ioBroker.e3oncan/discussions/35) zu finden.

> Wichtige Teile dieses Adapters basieren auf dem [open3e](https://github.com/open3e) -Projekt. Базовая реализация Python только для сбора с MQTT находится на панели [E3onCAN](https://github.com/MyHomeMyData/E3onCAN) .

---

## Что нового в v1.5.0

- **Bus-Guard:** Адаптер не отправляет запросы, пока другое устройство программирует блок управления (ввод в эксплуатацию, обновление ПО), например, на внутренней шине CAN Vitocal 200-A ie. Функция работает так же, как в open3e и open3e-esp32. По умолчанию она включена; состояние отображается в `info.busguard`, настройки находятся на вкладке **CAN Adapter**. При использовании шлюза отображается и используется собственный Bus-Guard шлюза. См. [Bus-Guard](#bus-guard).
- **Названия отопительных контуров** (DID 627–634) декодируются в любой длине до 40 байт, в том числе после переименования в ViCare, и могут быть записаны. На некоторых устройствах (например, Vitodens) эти названия ранее сохранялись как необработанные точки данных `06xx_DeviceSpecific`. При запуске адаптера они переводятся в `06xx_CentralHeating…CircuitName` - **пожалуйста, проверьте скрипты, которые используют старые названия**. Подробности см. в [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md#work-in-progress).
- Другие изменения см. в [Changelog](#changelog).

---

## Что нового в v1.4.0

- **Профиль установки:** После сканирования точек данных представление топологии (кнопка **Topology** на странице точек данных) начинается с профиля установки: генераторы тепла, контроллеры, холодильный контур или котел, датчики, горячая вода, буфер, нагревательный стержень, аккумулятор электроэнергии, отопительные контуры, а также исполнительные механизмы и датчики, которые сообщает само устройство. Профиль также доступен в формате JSON в `info.plantProfile`. См. [Анализ топологии шины и профиль установки](#bus-topologie-analyse-und-anlagenprofil).
- **Точки данных** приведены в соответствие с текущим состоянием open3e; DID 1238 теперь перечисляет установленные исполнительные механизмы и датчики устройства.

---

## Что нового в версии 1.3.0

- **Статус сканирования:** Geräte- und Datenpunktscan laufen im Hintergrund. Eine Statuszeile unter den Scan-Schaltflächen zeigt den Fortschritt und das Endergebnis, grün bei Erfolg und rot bei einem Fehler. Der Gerätescan speichert die Geräteliste selbst; um sie zu sehen, die Seite neu laden (F5). Это также более подробная информация о проверке шлюза с помощью администратора 7.8.25 или новой работы.
- **Конфигурация шлюза:** Настройка MQTT-Broker heißt jetzt _Vom Gateway genutzter MQTT-Broker_ , die Voreinstellung ist `mqtt://localhost`.
- **Datenpunkte und Aufzählungen** auf den aktuellen Stand von open3e gebracht; текст текста `OpStates` wurden korrigiert.
- **Tab Datenpunkte** : Beschreibungstexte der Abrufintervalle werden beim Speichern nicht mehr gelöscht.

---

## Что нового в версии 1.2.0?

### Если есть ESP32 с CAN-шиной, все через TCP/IP

С [open3e-esp32](https://github.com/boonkerz/open3e-esp32) -Gateway используется Viessmann-CAN-Bus в ESP32 с CAN-трансивером. Для ioBroker-Rechner используется CAN-адаптер: он обеспечивает коммуникацию TCP/IP со шлюзом, с использованием REST-API (UDS-Lesen und -Schreiben) и MQTT-Broker (пассивное использование фреймов). Функциональные возможности адаптеров для дизельного двигателя: Geräte- und Datenpunktscan, Collect, Energiezähler, Zeitpläne und Schreibzugriffe. Schreibzugriffe setzen zusätzlich voraus, dass _Rohes Schreiben freigeben_ im Gateway aktiviert ist. Местный CAN-адаптер работает без сбоев. Die Einrichtung — это [альтернатива: open3e-esp32-Gateway](#alternative-open3e-esp32-gateway) beschrieben.

### Rohschnittstelle для собственного декодера

Шлюз должен содержать UDS-данные и CAN-фреймы для программного обеспечения, которые необходимо декодировать. Im Gateway-Betrieb nutzt der Adapter diesen Weg; die Bedeutung der Bytes bleibt beim eigenen Codec von ioBroker. Siehe [Rohschnittstelle des Gateways](#rohschnittstelle-des-gateways) .

### Gateway-Zustand und Selbstheilung

Der Verbindungszustand folgt dem eigenen Zustand des Gateways. Шлюз неработоспособен, журнал не работает, брокер или CAN-шина не работают, а Verbindung становится немаркированным. Чтобы получить доступ к шлюзу, начните с нового адаптера, а затем выберите Verbindung wiederherzustellen.

---

## Schnellstart

**Voraussetzungen**

- USB-to-CAN- или CAN-адаптер, который используется для внешней или внутренней CAN-шины Viessmann-E3-Geräts verbunden ist.
- Базовая хост-система Linux (Nur Linux wird unterstützt).
- CAN-адаптер активен и находится на системной панели, z. Б. как `can0` (prüfen mit `ifconfig`).
- Zur Einrichtung des CAN-Adapters siehe das [open3e-Projekt-Wiki](https://github.com/open3e/open3e/wiki/020-Inbetriebnahme-CAN-Adapter-am-Raspberry) .

> **Важная информация:** Если вы хотите использовать другой клиент UDsonCAN (z. B. open3e), используйте адаптер для быстрого подключения. Parallele UDS-Kommunikation verursacht Fehler в beiden Anwendungen.

**Эрштайнрихтунг – Курцюберзихт**

1. Установите адаптер и откройте диалоговое окно конфигурации.
2. CAN-адаптер на вкладке **CAN-адаптер** , настроенный и настроенный.
3. Создайте E3 в **списке вкладок сканирования UDS** .
4. Datenpunkte auf dem Tab **Liste der Datenpunkte** Scannen (до 5 минут).
5. Используйте интервалы между вкладками **для чтения** и чтения.

Подробные описания указаны в [настройках конфигурации](#konfigurationsanleitung) .

> **После обновления Node.js:** встроенные адаптеры модулей должны быть снова компилированы, если вы хотите установить версию Node.js. Переход к адаптеру после Node.js-Upgrade больше не начинается, адаптер останавливается, `iob rebuild` auf der Kommandozeile ausführen и адаптер не запускается.

---

## Konfigurationsanleitung

### Schritt 1 – CAN-адаптер

Откройте диалоговое окно конфигурации адаптера и перейдите на вкладку **CAN-адаптер** .

- Namen der CAN-Schnittstelle eingeben (Стандарт: `can0`).
- **С помощью адаптера** можно активировать автоматические выключатели.
- **ШПЕЙХЕРН** дрюкен. Адаптер не будет установлен и будет отключен от CAN-шины.

Falls ein zweiter CAN-Bus vorhanden ist (z. B. inner Bus), может быть использован также как zweiter Adaptor configuriert werden. Ein zweiter **Zuweisungen** -Tab erscheint, sobald der zweite Адаптер конфигурируется.

### Альтернативный вариант: open3e-esp32-Gateway

Установленные локальные CAN-адаптеры могут быть подключены к шине [open3e-esp32](https://github.com/boonkerz/open3e-esp32) -Gateway gelesen werden. Сведения о том, что автобус **Verbindungsart** auf _open3e-esp32-Gateway_ und tragen Sie ein:

- **Gateway-REST-URL** , например. `http://open3e-esp32.local`
- **Vom Gateway genutzter MQTT-Broker** , z. Б. `mqtt://localhost` и **MQTT-Basis-Topic** . Более плотный встроенный брокер, в разделе Einstellungen des Gateways, имеет MQTT-адаптер от ioBroker. Das Basis-Topic muss mit der Einstellung `mqtt.baseTopic` des Gateways übereinstimmen (Стандартный `open3e`).

  > **Примечание:** `localhost` Функционирует среди адаптеров, когда брокер находится на сайте ioBroker-Rechner. В Einstellungen des Gateways нужно обязательно указать Netzwerkadresse dieses Rechners Stehen. Мит `localhost` какой шлюз у брокера будет таким же.
- **MQTT-Benutzername und -Passwort** относится к брокеру, который является верлангтом.

Когда вы начнете работу с адаптером шлюза с CAN-ID, они будут повреждены. Список действует как источник энергии и идентификаторы сбора данных для вашего устройства, поэтому он не может быть включен в конфигурацию шлюза.

Шлюз работает с open3e-esp32 в версии 0.2.0 или новой. Эта версия будет работать с Raw-API версии 1, но адаптер будет отключен. Протокол адаптера должен быть начальным значением версии встроенного ПО.

Правила в системе Gateway:

- **Собственные данные шлюзов (Datenpunkte-Seite) недоступны в ioBroker.** Конфигурация оконных дат и их запланированного времени, которые можно использовать в ioBroker; open3e-esp32 фрагмент параллельного кода, который содержит собственные декодертены MQTT-темы, и которые вы можете найти в этом разделе. Для некоторых вариантов установки адаптера на шлюзе есть список наиболее важных CAN-ID (здесь есть):
- **Schreibzugriffe auf Datenpunkte erfordern _Rohes Schreiben freigeben_ im Gateway.** Im Gateway-Betrieb laufen alle Schreibzugriffe über den rohen Schreibpfad des Gateways. Aktivieren Sie **Rohes Schreiben Freigeben** im Gateway unter **Einstellungen → Автобус** , neben _Schreiben freeigeben_ . Адаптер не установлен, если это не дата установки open3e umgeht.
- **Auf einem Bus darf nur ein Master senden.** Betreiben Sie keine weitere open3e-Instanz, etwa auf einem Raspberry Pi, на собственном автобусе.

### Schritt 2 – Gerätescan und Energiezähler-Erkennung

Zum Tab **Liste der UDS-Geräte** wechseln und **Scan** Drücken.

- Der Scan läuft im Hintergrund und dauert von einigen Sekunden (localer CAN-Bus) до этих двух минут (шлюза). Fortschritt und Ergebnis zeigt die Zeile **Scan-Status** unter der Schaltfläche.
- Конец указания адаптера, который указан в списке настроек, и момент, когда он будет установлен, не будет установлен. Если вы хотите просмотреть список настроек в диалоговом окне «Конфигурации», перейдите на новый сайт (F5). Hat sich nichts geändert, wird nichts gespeichert. Das Endergebnis im Scan-Status erscheint grün, order rot, wenn der Scan fehlgeschlagen ist oder kein Gerät gefunden Hat.
- Все автобусы E3-Geräte werden aufgelistet. Die Geräte können in der zweiten Spalte umbenannt werden — эти имена указаны как Bezeichner im ioBroker-Objektbaum verwendet. Nach dem Umbenennen **SPEICHERN** drücken.

> В зависимости от конфигурации адаптера (Datenpunkt 382) можно найти различные значения температуры (°C или °F) и датум-/Zeitformaten. Diese werden Gespeichert und Beim Nachfolgenden Datenpunktscan verwendet.

**Energiezähler-Erkennung**

Отключите сканирование, запустите пассивный адаптер на шине CAN на широковещательных устройствах E380- и E3100CB-Energiezählern. Es ist keine zusätzliche Scanzeit erforderlich — die Erkennung läuft Parallel. Das Ergebnis wird Gespeichert und Angezeigt:

- В диалоговом окне «Конфигурации адаптера» ( **Список вкладок для создания UDS** ) также используется Textzusammenfassung.
- In der **e3oncan Datenpunkte** -Seite als einzelne Karten für jeden erkannten Zählertyp (siehe [unten](#e3oncan-datenpunkte-seite) ).

### Schritt 3 – Datenpunktscan

Откройте Tab **Liste der Datenpunkte** , **Scan starten…** drücken und mit **OK** bestätigen.

> **Geduld** – der Scan kann bis zu 5 Minuten dauern. Er läuft im Hintergrund; Fortschritt und Ergebnis zeigt die Zeile **Scan-Status** unter der Schaltfläche.

Was der Scan tut:

- Ermittelt alle verfügbaren Datenpunkte für jes Gerät.
- Fügt Metadaten (Beschreibung, Einheit, Lese-/Schreibzugriff) zu jedem Datenpunkt-Objekthinzu.
- Setzt phykalische Einheiten gemäß der in Schritt 2 gefundenen Datenformatconfiguration.
- Erstellt den vollständigen Objektbaum für jedes Gerät в ioBroker.
- При сборе данных необходимо отключить пассивное сканирование при использовании CAN-шины (keine zusätzliche Scanzeit — параллельное сканирование). Ein Pin-Symbol erscheint im Gerätekarten-Header der **e3oncan Datenpunkte** — Seite für jedes erkannte Gerät.

Dieser Schritt ist für die reine Lesenutzung nicht zwingend erforderlich, wird aber **dringend empfohlen** — und ist **notwendig** , wenn Datenpunkte geschrieben werden sollen.

**Datenpunktwerte während des Scans im Objektbaum speichern**

Standardmäßig schreibt der Scan auch den aktuellen Wert jedes Datenpunkts in den Objektbaum (`json` -, `raw` - унд `tree` -Штаты). Если вы хотите использовать опцию **Datenpunktwerte im Objektbaum während des Scans speichern** oberhalb der Scan-Schaltfläche angepasst werden. Если эта опция деактивирована, активируется переход и метаданные для изменения объекта ввода данных, а затем снова автоматически включается, когда на дем-сканере используются старые данные.

Этот вариант - это лучший вариант, когда вы получаете большую прибыль от State-Schreibvorgängen während des Scans vermieden werden soll (z. B. auf Systemen mit vielen Geräten). Wenn zuvor ein Scan mit gespeicherten Werten durchgeführt wurde und jetzt ein sauberer Neuanfang gewünscht wird, können die `json` -, `raw` - одер `tree` -Unterobjekte eines Geräts aus dem ioBroker-Objektbaum gelöscht werden — адаптер легт sie autotisch neu an, wenn er das nachste Mal Daten empfängt. **Примечание: Если** вы хотите, чтобы ваш брокер ioBroker имел привлекательный внешний вид, вы могли бы получить доступ к RAM-Verbrauch erhöhen kann. Auf Systemen mit knappem Arbeitsspeicher besser in kleinen Batches loschen.

> **Совет по адаптеру истории:** если объект не работает с историческими данными, адаптер истории (History, InfluxDB, SQL) **не** используется. Если вы хотите использовать Backend-ы адаптеров для просмотра диаграмм, то State-ID будет неожиданным. История-Подключение-Конфигурация (das „enabled“-Flag am Objekt) будет доступна для просмотра и должна быть активирована вручную.

> **Предупреждение:** Den `info` -Kanal niemals löschen (z.B. `e3oncan.0.info`). Er enthält Scan-Ergebnisse, Energiezähler-Erkennung, Verzögerungen, Aktiv-Flags, Bus-Topologie-Zusammenfassungen и CAN-Verbindungsstatus. Если устройство не настроено, оно не должно автоматически выполняться.

**Анализ топологии автобусной сети**

После сканирования адаптер автоматически создает сводку топологии шины и профиль установки и сохраняет их в канале `info`: `info.topology` (JSON), `info.plantProfile` (JSON) и `info.topologyHtml` (HTML). Подробности см. в разделе [Анализ топологии шины и профиль установки](#bus-topologie-analyse-und-anlagenprofil) ниже.

Nach dem Scan können die gefundenen Datenpunkte über die **e3oncan Datenpunkte** -Seite durchsucht und verwaltet werden (siehe [unten](#e3oncan-datenpunkte-seite) ).

### Шритт 4 – Zuweisungen und Zeitpläne

Die empfohlene Vorgehensweise zum Konfigurieren von Leseintervallen und geräteindividuellem Collect-Modus ist die **e3oncan Datenpunkte** -Seite (siehe [unten](#e3oncan-datenpunkte-seite) ).

**Энергетические**

Если вы используете Gerätescan E380 или E3100CB-Energiezähler, вы можете использовать эту карту для **e3oncan Datenpunkte** - Seite. Das Sammeln mit dem **Collect** -Schalter auf der Karte aktivieren. Im Feld **Verzögerung (s)** das Mindestintervall zwischen Wertaktualisierungen в ioBroker einstellen. Der Standardwert von 5 Sekunden ist empfohlen — Energiezähler übertragen mehr als 20 Werte pro Sekunde, und ein Wert von 0 würde ioBroker stark belasten.

**Speichern & Schließen** Drücken, Wenn Fertig. Den Objektbaum prüfen, ob Daten gesammelt werden.

---

## Bus-Guard

Идентификатор UDS-запроса в шине CAN указывает, какое устройство адресуется, но не то, кто отправляет запрос. На внутренней шине CAN некоторых устройств (например, Vitocal 200-A ie) регулятор установки сам обменивается сообщениями UDS с другими блоками. При вводе в эксплуатацию и обновлении ПО он открывает сеансы, запускает процедуры, сбрасывает блоки и загружает на них данные. Запрос адаптера в середине такой передачи попадает к тому же получателю и может нарушить её.

Bus-Guard отслеживает все диагностические сообщения на шине UDS (CAN ID `0x680`–`0x6FF`) и удерживает адаптер в покое:

- **Программирование блока управления** (смена сеанса, сброс, процедура, загрузка другим устройством): ничего не отправляется, пока шина не будет свободна от таких сообщений в течение **времени блокировки** (по умолчанию 10 минут). Каждое новое сообщение такого рода продлевает блокировку. Циклические опросы пропускаются, а не наверстываются. Операции записи отклоняются с предупреждением в журнале. Сканирование устройств или точек данных прерывается; список устройств и точки данных последнего полного сканирования остаются без изменений.
- **Обычные запросы другого устройства**: прежде чем адаптер отправит запрос тому же устройству, он ждёт паузу в 150 мс, но не более 1,5 с.

Bus-Guard по умолчанию включён, в том числе на внешней шине, где он обычно никогда не срабатывает. Его можно отключить и изменить время блокировки на вкладке **CAN Adapter**. После запуска адаптера он прослушивает шину 2 с, прежде чем отправить первый запрос; перед сканированием он должен прослушивать шину не менее 10 с. Блокировка сохраняется при перезапуске адаптера.

Состояние отображается в `info.busguard`: `state` (`free`/`hold`), сервис и CAN ID, которые вызвали блокировку (`sid`, `id`), `since`, `until`, `remaining` и счётчики. С помощью `info.busguard.release` можно досрочно снять блокировку, если известно, что ввод в эксплуатацию завершён. Следующее сообщение программирования запускает новую блокировку.

При использовании **шлюза open3e-esp32** шину защищает собственный Bus-Guard шлюза. Адаптер показывает его состояние в `info.busguard` и передаёт `release` шлюзу. Запросы, отклонённые шлюзом, обрабатываются так же, как описано выше.

Bus-Guard такой же, как в open3e и open3e-esp32 (та же классификация и параметры). Одно отличие: адаптер ждёт паузы только после обмена с тем устройством, к которому он обращается следующим, поскольку опрашивает несколько устройств параллельно. Даже при наличии Bus-Guard рекомендуется останавливать адаптер во время ввода в эксплуатацию или обновления ПО: Bus-Guard не может предвидеть первое сообщение такого процесса.

---

## Анализ топологии шины и профиль установки

После сканирования точек данных адаптер анализирует все данные топологии, собранные во время сканирования, выводит профиль установки и сохраняет результат в трех состояниях в канале `info`:

| Состояние           | Ролле  | Инхальт                                                                                                                                                                                 |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.topology`     | `json` | Структурированные JSON: список всех UDS-изображений, созданных и всех топологических элементов, дедупликация всех топологических матриц.                                                |
| `info.plantProfile` | `json` | Структурированный JSON: профиль установки (см. ниже)                                                                                                                                    |
| `info.topologyHtml` | `html` | Готовый отрендеренный HTML: профиль установки, затем таблицы устройств и элементов топологии, окрашенные по типу шины, с меткой **UDS** для устройств, которые также доступны через UDS |

Кнопка **Topology** на [странице точек данных e3oncan](#e3oncan-datenpunkte-seite) отображает `info.topologyHtml`.

**Профиль установки**

Профиль установки описывает конфигурацию установки: генераторы тепла (тепловой насос или газовый конденсационный котел с номинальной мощностью), роль каждого контроллера, холодильный контур или котел, датчик расхода и давления, переключающий клапан, горячая вода, циркуляционный насос, буфер, солнечная энергия, нагревательный стержень, аккумулятор электроэнергии (например, Vitocharge VX3: инвертор и батарея), отопительные контуры, а также исполнительные механизмы и датчики, которые устройство сообщает в DID 1238. Также профиль создается для аккумулятора электроэнергии на собственной шине CAN.

Из этого выводится, какие точки данных нашло сканирование и какие значения они имели при сканировании; например, датчик, который отвечает статусом `not_available`, не установлен. Это работает как с сохранением значений точек данных при сканировании, так и без него. Сканирование только выбранных точек данных сохраняет прежний профиль. Правила распознавания соответствуют представлению установки из [open3e-esp32](https://github.com/boonkerz/open3e-esp32) от boonkerz.

**Anzeige der HTML-Tabelle**

Если вам нужна топология в ioBroker с помощью Dashboard-Tool, то HTML-состояния могут отображаться следующим образом:

- **jarvis** : **stateHTML** -Подсказка виджета →`e3oncan.x.info.topologyHtml` auswählen.
- **vis / vis2** : Widget **basic – Строка (без экранирования)** или **HTML** →`e3oncan.x.info.topologyHtml` auswählen.

> **Hinweis:** Die States `info.topology` унд `info.topologyHtml` können für den Standard-ioBroker-Admin-State-Editor-Dialog zu Groß Sein. Dies ist eine bekannte Einschränkung des Admin-UI для больших строковых состояний. Состояния были исправлены, а стандартные настройки скриптов и виджетов были изменены.

---

## e3oncan Страница с точками данных

Die **e3oncan Datenpunkte** -Seite ist die zentrale Stelle zum Durchuchen von Datenpunkten und zum Konfigurieren von UDSonCAN-Leseintervallen und geräteindividuellem Collect-Modus. Если вы перейдете на новую вкладку «Браузер», перейдите в раздел «ioBroker-Admin-Instanzansicht» и выберите «Schaltfläche **Datenpunkte»** в режиме «Мгновенный переход адаптеров».

**Datenpunkte durchsuchen**

Все устройства и устройства для энергоснабжения должны быть включены в стандартную защитную крышку для использования в стандартной системе. Ein Klick auf den Karten-Header klappt die Karte auf. Если вы отфильтровали имя или идентификатор, введите карту, которая автоматически включается.

Если вы хотите, чтобы ваши данные были в безопасности, вы можете просмотреть их на странице с предупреждающим баннером в качестве уведомления. Когда сканирование выполняется, в версии 1.x необходимо выполнить сбор автоматического сканирования, а затем ничего не сделать, включить информационный баннер и выполнить сканирование. Dieser Hinweis kann per Instanz dauerhaft ausgeblendet werden (Schaltfläche **Nicht mehr anzeigen** ).

**Gerätekarten**

Необходимо получить список дат с идентификатором, именем, кодеком и параметрами плана полета. Der Collect-Schalter и минимальное Aktualisierungszeit erscheinen im Karten-Header. Когда вы получаете данные по сканированию данных о сборе трафика, вы можете указать, что в заголовке карты есть графический пин-символ, как лучший вариант. Если у вас нет даты, нажмите на значок **N по расписанию** — и нажмите кнопку, чтобы нажать на карту и получить нужную дату. Нажмите на значок, чтобы установить фильтр; Нажмите на кнопку «Заголовок карты», чтобы выбрать «Фильтр» и «Клапнуть карту», или нажмите на значок, чтобы получить значок, который вы хотите видеть.

**Energiezähler-Karten**

Когда вы используете энергетические сканеры (siehe [Schritt 2](#schritt-2--gerätescan-und-energiezähler-erkennung) ), вы можете найти их на странице для использования вашей карты. Den **Collect** -Schalter zum Aktivieren der Datenerfassung verwenden und im Feld **Verzögerung (s)** das Mindestintervall zwischen Wertaktualisierungen в ioBroker einstellen.

**Zeitpläne**

Для того, чтобы получить данные, можно использовать следующие сведения:

- **Включите функцию «Пуск»** – пункт «Данные» должен быть активен для запуска адаптеров.
- **Интервал (ы)** eingeben – der Datenpunkt wird in diesem Abstand wiederholt gelesen.

Beide Optionen können kombiniert werden. В режиме Zeitplan-Filter (Alle / Beim Start / Intervall) вы можете выбрать один из следующих вариантов фокусировки.

**Топология**

Кнопка **Topology** на панели инструментов открывает профиль установки и топологию шины в модальном диалоге. Оба создаются автоматически после каждого сканирования точек данных (см. [Анализ топологии шины и профиль установки](#bus-topologie-analyse-und-anlagenprofil)). Кнопка неактивна, пока нет данных топологии.

**Шпайхерн**

**Speichern** drückt die Änderungen an, ohne den Tab zu schließen. **Speichern & Schließen** speichert und schließt den Tab und kehrt zur Instantansicht zurück. **Проверьте и** замените вкладку без использования Speichern — kein Adaptor-Neustart wird ausgelöst. Ein **Nicht gespeicherte Änderungen** - Значок erscheint, sobald ausstehende Änderungen vorhanden sind.

> **Примечание:** Beim Speichern werden die Zeitpläne aller in diesem Tab angezeigten Geräte aus dem aktuellen UI-Zustand neu aufgebaut. Когда устройство не будет отключено (напрямую в диалоговом окне конфигурации адаптера), оно не будет отключено. Existieren für dasselbe Gerät Zeitpläne and beiden Stellen, überschreibt der Datenpunkte-Tab beim Speichern. Двойные повторные включения выполняются автоматически.

---

## Читать пункты данных

Даты автоматически включаются в конфигурацию Zeitplanen gelesen. Die Werte erscheinen im ioBroker-Objektbaum unter dem Gerätenamen, aufgeteilt in `json` -, `raw` - унд `tree` -Unterobjekte mit lesbaren Namen und Metadaten.

**Einzelnen Datenpunkt auf Abruf lesen**

Jeder Datenpunkt kann jederzeit abgefragt werden, indem der State `e3oncan.0.<GERÄT>.cmnd.udsReadByDid` Bearbeitet und eine Liste von Datenpunkt-IDs eingegeben wird, z. Б. `[3350, 3351, 3352]`. Wenn der Datenpunkt auf dem Gerät verfügbar ist, erscheint der Wert im Objektbaum und kann in Leseintervallen verwendet werden.

Der numerische Scanbereich ist derzeit begrenzt (z. B. 256–3338 в версии 0.11.0). Мит `udsReadByDid` können Datenpunkte außerhalb dieses Bereichs abgerufen werden.

---

## Datenpunkte schreiben

Das Schreiben ist bewusst einfach gehalten: Den Wert des entsprechenden States in ioBroker ändern und speichern, **ohne** das Kontrollkästchen `Bestätigt` (ack) zu activieren. Адаптер предназначен для наилучшего подключения и отправки в устройство.

Через 2,5 секунды после установки адаптера на место выпадет напряжение и будет указан лучший момент. Если состояние не является лучшим, необходимо прочитать журнал адаптера или получить подробную информацию о нем.

**Белый список шрайббареров Datenpunkte**

Если вы хотите получить доступ к белому списку, нажмите здесь:

```
e3oncan.0.<GERÄT>.info.udsDidsWritable
```

Die Liste kann durch Bearbeiten dieses States erweitert werden. Шпайхерн **без** `Bestätigt` zu aktivieren.

Einige Datenpunkte können auch nach der Aufnahme in die Whitelist nicht geändert werden — das Gerät Liefert dann eine отрицательный ответ. Вариант адаптера может быть альтернативным (внутренняя CAN-шина). Schreibvorgänge immer durch Prüfen des bestätigten Werts verifizieren.

---

## Rohschnittstelle des Gateways

Для open3e-esp32-Gateway необходимо следующее программное обеспечение, для которого необходимо декодировать данные CAN:

- **ОТДЫХ:** `GET /api/rawread` Вы можете получить UDS-Antwortbytes для 10 дат-идентификаторов для Anfrage. `POST /api/rawwrite` sendet rohe Wertbytes mit Dienst `0x2E`, и теперь _Rohes Schreiben будет_ активен в шлюзе.
- **MQTT:** CAN-ID в Einstellung `rawCanIds` des Gateways были открыты `<Basis-Topic>/raw/<ID-hex>` veröffentlicht, z. B. als `{"dlc": 8, "data": "21fa01b3...", "ts": 1725455669123}`.

Когда вы используете open3e-кодек или Datenpunkt-Datenbank, на шлюзе также нет декодирования или использования. Im Gateway-Betrieb nutzt ioBroker.e3oncan diese Schnittstelle и der eigene Codec entscheidet, были байтами beeuten. Подробности протокола и окончание сканирования можно найти в [docs/raw-gateway-api.md](/#/docs/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md) .

## Точки данных и метаданные

Ausführliche Informationen zur Struktur der Datenpunkte, zur Funktionsweise von Varianten-Datenpunkten und Metadaten sowie zur Handhabung von Temperatur-, Datums- und Zeitformaten ind [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md) (english) zu finden.

---

## Энергетические элементы

Энергетика работает автоматически. Eine manuelle Konfiguration ist nicht erforderlich. Если адаптер имеет имя состояния в ioBroker-Objektbaum, вам нужно будет выполнить следующие действия:

| Канал    | CAN-адрес | Название штата |
| -------- | --------- | -------------- |
| UDS CAN  | 98        | `e380`         |
| UDS CAN  | 97        | `e380_97`      |
| 2. МОЖЕТ | 98        | `e380_98`      |
| 2. МОЖЕТ | 97        | `e380_97`      |

`e380` (без суффикса) укажите CAN-адрес 98 на UDS-CAN-канале, чтобы обеспечить совместимость с наилучшей установкой. `e3100cb` Вы можете погрузить его в E3100CB.

Die Collect-Verzögerung (Standard 5 s) может быть использован для Zählertyp in der **e3oncan Datenpunkte** -Seite angepasst werden. Не используйте адаптер-Neustart.

### E380 – Daten und Einheiten

Es werden bis zu zwei E380-Energiezähler unterstützt. Идентификаторы даты указаны на CAN-адресе устройства:

- **CAN-адрес 97:** Datenpunkte mit geraden ID
- **CAN-адрес 98:** Даты с незарегистрированными идентификаторами

| ИДЕНТИФИКАТОР | Датен                                   | Einheit |
| ------------- | --------------------------------------- | ------- |
| 592, 593      | Wirkleistung L1, L2, L3, Gesamt         | В       |
| 594, 595      | Слепой лист L1, L2, L3, Gesamt          | вар     |
| 596, 597      | Betragsstrom L1, L2, L3; cosPhi         | А, —    |
| 598, 599      | Spannung L1, L2, L3; Frequenz           | В, Гц   |
| 600, 601      | Kumulierter Bezug, Einspeisung          | кВтч    |
| 602, 603      | Gesamtwirkleistung, Gesamtblindleistung | В, вар  |
| 604, 605      | Kumulierter Bezug                       | кВтч    |

### E3100CB – Дата и время

| ИДЕНТИФИКАТОР | Датен                                 | Einheit |
| ------------- | ------------------------------------- | ------- |
| 1385\_01      | Kumulierter Bezug                     | кВтч    |
| 1385\_02      | Kumulierte Einspeisung                | кВтч    |
| 1385\_03      | Статус: −1 = Einspeisung / +1 = Безуг | —       |
| 1385\_04      | Wirkleistung Gesamt                   | В       |
| 1385\_08      | Wirkleistung L1                       | В       |
| 1385\_12      | Wirkleistung L2                       | В       |
| 1385\_16      | Wirkleistung L3                       | В       |
| 1385\_05      | Blindleistung Gesamt                  | вар     |
| 1385\_09      | Blindleistung L1                      | вар     |
| 1385\_13      | Blindleistung L2                      | вар     |
| 1385\_17      | Blindleistung L3                      | вар     |
| 1385\_06      | Бетрагсстром Л1                       | А       |
| 1385\_10      | Бетрагстром Л2                        | А       |
| 1385\_14      | Бетрагстром Л3                        | А       |
| 1385\_07      | Spannung L1                           | В       |
| 1385\_11      | Spannung L2                           | В       |
| 1385\_15      | Spannung L3                           | В       |

---

## FAQ und Einschränkungen

**Комбинировать сбор и UDsonCAN?**

Сбор Lifert Echtzeitdaten für alles, был die Geräte untereinander austauschen — schnell wechselnde Werte wie Energiefluss und langsam wechselnde wie Temperna, драгоценности, актуальные в данный момент, в dem sie sich ändern. UDSonCAN позволяет использовать функцию Zugriff auf Daten, которая не может быть спонтанно использована, типизирована и настроена. Комбинация модификаций позволяет использовать и активировать Bild des Systems.

**Welche Geräte unterstützen den Collect-Modus?**

Derzeit ist das Collect-Protokoll bekannt für:

- Витокал / HPMUMASTER (Collect-ID) `0x693` (интернет CAN-шина)
- Vitocharge VX3 и Vitoair / EMCUMASTER (Collect-ID `0x451`, внешняя и внутренняя CAN-шина)

CAN-ID можно автоматически сканировать и автоматически сканировать по UDS-Gerätennames. Когда вы ничего не делаете в списке, вы можете автоматически собирать идентификаторы; Вы можете вручную изменить конфигурацию адаптера.

**Можно ли использовать open3e gleichzeitig genutzt werden?**

Да, с Einschränkungen. Если в этом адаптере нет режима сбора, вы можете открыть 3e без параллельного подключения. Если UDSonCAN не работает, open3e nicht gleichzeitig für Dieselben Geräte betreiben — это спорадические способы связи в Beiden Anwendungen.

**Функция адаптера для Node.js-Upgrade больше не используется. Был Тун?**

Этот адаптер является родным модулем, но его версия Node.js не компилируется автоматически. Адаптер стопор, `iob rebuild` При включении командной строки адаптер не запускается. Если проблема будет лучше всего, проблема будет решена.

**Был ли это Unterschied zum open3e-Projekt?**

- Прямая интеграция в ioBroker: конфигурация в диалоговом окне, данные непосредственно на панели объектов.
- Echtzeit-Collect-Modus zusätzlich zu UDSonCAN.
- Schreiben von Daten ist einfacher: einfach einen State-Wert ändern und ohne Bestätigung speichern.
- Используйте MQTT erforderlich (MQTT — это естественная функция нормальной настройки ioBroker-Konfiguration).
- 64-битное целочисленное кодирование в исходном коде не соответствует 2^52 (4.503.599.627.370.496). Функциональное декодирование корректируется при использовании 64-битной версии.

**Können Datenpunkte außerhalb des Scanbereichs abgefragt werden?**

Дж. Ден Стейт `e3oncan.0.<GERÄT>.cmnd.udsReadByDid` Bearbeiten und eine Liste von Datenpunkt-IDs eingeben, z. Б. `[3350, 3351, 3352, 3353]`. Verfügbare Datenpunkte erscheinen im Objektbaum und können in Leseintervallen verwendet werden. Nicht verfügbare Datenpunkte erzeugen eine «Отрицательный ответ»-Meldung im Log.

---

## Спенден

<a href="https://www.paypal.com/donate/?hosted_button_id=WKY6JPYJNCCCQ"><img src="https://raw.githubusercontent.com/MyHomeMyData/ioBroker.e3oncan/main/admin/bluePayPal.svg" height="40"></a>\
&#x20;Когда я начну работать над проектом — или Sie einfach großzügig sind — würde ich mich über ein Bier freuen. Прост! :пиво:

## Лицензия

Лицензия MIT

Авторские права (c) 2024-2026 MyHomeMyData <juergen.bonfert@gmail.com>

Настоящим предоставляется разрешение любому лицу, получившему копию данного программного обеспечения и сопутствующих файлов документации («Программное обеспечение»), бесплатно распоряжаться Программным обеспечением без ограничений, включая, помимо прочего, право использовать, копировать, изменять, объединять, публиковать, распространять, сублицензировать и/или продавать копии Программного обеспечения, а также разрешать лицам, которым предоставляется Программное обеспечение, делать это при соблюдении следующих условий:

Указанное выше уведомление об авторских правах и данное разрешение должны быть включены во все копии или существенные части программного обеспечения.

Программное обеспечение предоставляется «как есть», без каких-либо гарантий, явных или подразумеваемых, включая, помимо прочего, гарантии товарной пригодности, пригодности для определенной цели и отсутствия нарушений прав интеллектуальной собственности. Ни при каких обстоятельствах авторы или правообладатели не несут ответственности за какие-либо претензии, убытки или иную ответственность, независимо от того, возникли ли они в результате нарушения договора, деликта или иным образом, в связи с использованием программного обеспечения или другими действиями с ним.

## Changelog

### Historie der Änderungen

Die Changelog-Einträge sind in der englischen Verison der (README.MD)[README.MD#changelog] verfügbar.

### Ältere Versionen

Ältere Changelog-Einträge sind in CHANGELOG_OLD.md zu finden.
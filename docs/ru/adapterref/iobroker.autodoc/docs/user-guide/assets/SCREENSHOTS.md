---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md
title: Добавьте скриншоты для руководства пользователя (необязательно)
hash: BhWAbVR0TS+2vjKrLra5qULxkRnbfoE7X5YiWAYUUhw=
---
# Добавьте скриншоты для руководства пользователя (необязательно)

## Хотите новых успехов? (Пфлеге)

**Не** ожидайте автоматически новых PNG при каждом патч-релизе: пока вкладки и **видимый** порядок полей соответствуют существующему скриншоту, часто достаточно **обновленной подписи к изображению** (версия AutoDoc из ** `package.json` **, дата).

**2026-11-30:** вкладки экземпляра называются **Erzeugen / Hauswissen / Gäste / Darstellung / Extra**. Существующие PNG пока показывают старые названия, поэтому действительны подписи к изображениям и список в вики. **Сделайте новые снимки**, как только скриншоты начнут вводить в заблуждение.

**Neu aufnehmen oder gezielt ersetzen**, если:

- Если вы нажмете **Имя вкладки**, вы можете больше **Заблокировать** или **Значения по умолчанию** в администраторе, а также другие варианты отображения **недействительных**;
- **neue** Einstellungsbereiche dokumentiert werden, die auf den alten Shots **nicht vorkommen**;
- Текст auf den Bildern (Überschriften, Hinweise) **hart veraltet** wirkt.
- **Kapitel-JSON / Feld-Hilfe (`?`):** Ergänzungen zu den Tooltips (z.B. Hinweis auf **Adapter-Log** bei unbekannten ord doppelten Ids) erfordern **kein** neues PNG, solange der sichtbare Admin-Bereich gleibt - nur bei ifreführendem **Текст скриншота** nachziehen. Log-Warnungen selbst müssen **nicht** abgelichtet werden.

**Клык:** Vollständige Scroll-Serien wie bisher sind **необязательно**. Für kleine Änderungen reichen oft **Ausschnitte** des betroffenen Bereichs - последовательное руководство по сбору урожая (nicht jedes Bild Crop, jedes Volltab). **Nachziehen bei Bedarf** durch сопровождающий:in ist ausdrücklich ok.

---

Файлы ** `fig-*.svg` ** в папке ** `assets/` ** - это **схемы** («каркасные модели»): они **не** заменяют реальную пиксельную разметку Admin-UI, но загружаются без личных данных и корректно отображаются на GitHub.

Если вы хотите сделать **скриншоты**, вы можете использовать **нейтральный Platzhaltern** или **Демо-установку**:

## Записи

| Датанаме (Empfehlung)                                                               | Курц бесшрайббарер Инхальт                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `screen-grundeinstellungen-admin.png`                                               | Вкладка **Grundeinstellungen**, nur nicht-kritische Felder sichtbar (Projektname z.B. «Demo …»).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `screen-meine-dokumentation-admin.png` … `screen-meine-dokumentation-admin-4.png`   | Вкладка **Meine Dokumentation** как **четыре** связанных скриншота (длинная прокрутка): проект/тексты для гостей; Playbook/Mermaid/авто-топология/аварийный режим; заметки об адаптерах/помещениях; видимость по профилям.                                                                                                                                                                                                                                                                                                                                                                   |
| `screen-erweitert-basisurl-admin.png` … `screen-erweitert-basisurl-admin-2.png`     | Вкладка **Erweitert**, **две** части (прокрутка): ограничения & **подсказка о хранении/состояниях** (заглушка) & базовый URL; **Setup-Score**, экспорт в файловую систему, **PDF**. Базовый URL и пути всегда **вымышленные** или закрашены.                                                                                                                                                                                                                                                                                                                                                 |
| `screen-html-export-pdf-hint-admin.png` … `screen-html-export-pdf-hint-admin-3.png` | Вкладка **HTML-Export & Zusatzkapitel**, **три** части (прокрутка): подсказка по отображению/PDF; раздел „Sichtbare Kapitel“ с **не более чем двумя** кликабельными строками GitHub (JSON-поваренная книга EN · вики DE, шаг 6 для скрытия/порядка), а также блоками JSON для Admin/User; главы онбординга/собственные главы (JSON), подсказка о шрифтах/CSS. Если снимки устарели и нет второй строки документации, часто достаточно подписи к изображению/`package.json`. Делайте новые снимки, если UI вводит в заблуждение. В логотипе и демо-JSON не должно быть чувствительных данных. |
| `screen-benachrichtigungen-admin.png`                                               | Вкладка **Benachrichtigungen** - экземпляр адаптера, получатели, шаблон: **никаких** реальных токенов и Chat-ID в публичных коммитах (заглушки или пустые поля).                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `screen-ki-dokumentation-admin.png` … `screen-ki-dokumentation-admin-2.png`         | Вкладка **KI**: выкл./системный ИИ, таймаут; подсказки по контексту; опция „Skripte erklären“ (opt-in). Модель и ключ - только в Admin → System → KI. **Никаких** API-ключей или боевых полей облачных сервисов.                                                                                                                                                                                                                                                                                                                                                                             |

**Включено в репозиторий:** см. строки таблицы выше - **все шесть** вкладок со скриншотами в ** `README.md` ** и ** `README.de.md` **.

- **PNG** или **WebP**; для **лесного описания** в администраторе (например, тема dunkles) размером **≥ 1280 пикселей** Размер **oder** vor der Aufnahme **Браузер-Масштаб 125-150%** и в этом случае он не будет отображаться. Die frühere **920-1280px**-Spanne war knapp - bei Bedarf **bis \~1680px** gehen, solange die Repo-Größe noch vertretbar ist (PNG komprimieren statt harte Qualitätsverluste).
- **Dateigröße:** **< 350 КБ** требуется, а также **Lesbarkeit** шляпа Vorrang; lieber etwas größere Datei als unleserlich kleine Schrift.
- **Подпись к изображению (Markdown):** под каждым подключенным **PNG** в ** `README.md` ** / ** `README.de.md` ** используйте одну и ту же краткую форму и адаптируйте её при **новых снимках**:
  - **EN:** `*Capture: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (May **2026**).*` - `0.9.43` на ** `package.json` `version` **, месяц/год по ReShoot, версия Admin в ** `io-package.json` → `common.globalDependencies` ** (Admin).
  - **DE:** `*Aufnahme: AutoDoc **0.9.43**, ioBroker Admin **≥ 7.6.20** (Stand **2026-05**).*`

## Lesbarkeit (GitHub, eingebettete Vorschau)

- Eingebettete Markdown-Bilder werden auf der Readme-Seite часто **skaliert**; Kleingedrucktes im Screenshot bleibt **im Vollbild** (Rechtsklick → Bild в новой вкладке) Gut lesbar.
- **Новые возможности:** используйте Fenster, **Zoom im Admin**, или **Höhe**, чтобы получить доступ к Kleintext pro Bild (mehr Teile bei langen Tabs).

## Защита дат

- **Keine** echt-WLANs, **keine** echten Routen-IPs, QR-Ziele nur mit **erfundener** Basis-URL или geschwärzte Bereiche.
- **Benachrichtigungen:** Instanzkennung, Empfänger, Vorlage mit **Platzhaltern** или **Tab leer** останавливается, когда Aufnahme öffentlich wird.
- **KI:** **Keine** Cloud-API-Schlüssel или продуктивный поставщик-контент доступен; Уведомление о тексте и согласие на использование сценария с **вредным демо-текстом**.

## Длинные вкладки (прокрутка)

Viele Tabs sind höher als ein Bildschirm - **ein Screenshot pro Aussage** reicht (z.B. nur derрелевантне Bereich). Необязательно **mehrere Dateien** pro Tab (`…-admin.png`, `…-admin-2.png`, …) и im Markdown nacheinander einbinden (im Repo z.B. **Meine Dokumentation** vier Teile, **Erweitert** zwei, **HTML-Export & Zusatzkapitel** drei, **KI-Dokumentation** zwei). Технический нижний колонтитул мгновенного действия (RAM, Node…) в руководстве часто **wegschneiden**.

## SVG-схемы (`fig-*.svg`)

Диаграммы, которые **ведутся вручную**, - это **допустимый XML**: в тексте ** `&` ** только как ** `&amp;` **; никаких **управляющих символов** из Word или буфера обмена, иначе GitHub, например, выдаст „Invalid image source“ при встроенном предпросмотре.

## Markdown einbinden

В ** `README.md` ** или ** `README.de.md` **, например:

```md
![Grundeinstellungen (Demo)](../../../../../../en/adapterref/iobroker.autodoc/docs/user-guide/assets/assets/screen-grundeinstellungen-admin.png)
```

Лучшее изображение **SVG-версии** может быть использовано или добавлено несколько скриншотов.
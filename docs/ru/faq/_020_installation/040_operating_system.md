---
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/faq/_020_installation/040_operating_system.md
title: без названия
hash: RrFvbJctKn1E6g1FeyKDcJzsXFFea6F1bIK9o735KSA=
---
## Какая операционная система подходит для ioBroker?

**Debian или система на её основе**, то есть Ubuntu или Raspberry Pi OS. Установочные скрипты, инструкции и ответы на форуме рассчитаны именно на них.

Три момента:

- **64 бита**, в том числе на Raspberry Pi. Node.js всё хуже поддерживает 32-битные системы.
- **Вариант без рабочего стола.** На Raspberry Pi он называется „Lite", на Debian и Ubuntu - „Server". Графическая оболочка отнимает производительность и никогда не нужна, так как ioBroker управляется через браузер.
- **Для Raspberry Pi есть готовый образ** с операционной системой и ioBroker, см. [Установка](/installation).

Windows и macOS тоже работают. Однако для компьютера, который годами работает круглосуточно, лучше подходит Linux. Windows хорошо подходит для пробного запуска на имеющемся ПК.
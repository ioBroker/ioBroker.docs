---
title: Node.js и npm
lastChanged: 04.12.2026
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/install/nodejs.md
hash: bE3J393FzJfbmNJ3WDzc2uV05fAGkyfYSp7hcfoV7z4=
---
# Node.js и npm

С помощью скрипта установки iobroker на рекомендуемых системах Linux больше не требуется отдельная установка Node.js и npm! См. [раздел «Установка на Linux».](/docs/install/linux.md)

ioBroker и его адаптеры написаны преимущественно на языке программирования JavaScript. Поскольку компьютер не может напрямую выполнять JavaScript, необходима среда выполнения. Node.js предоставляет эту функциональность.

Рекомендуются дистрибутивы на основе Debian и Ubuntu.

!> В настоящее время ioBroker рекомендует LTS-версию **Node.js 24** (с конца сентября 2026 года). Node.js 22 по-прежнему разрешён, но должен быть версии не ниже **22.19**: текущие версии admin, javascript, devices, iot, cloud и socketio требуют именно её. Нечётные версии использовать нельзя.

## Стандартное обновление Node.js

Начиная с версии js-controller 5.5.x, доступна новая консольная команда для обновления Node.js:

```
iobroker nodejs-update
```

Эта команда автоматически загружает и устанавливает рекомендуемую LTS-версию **Node.js 24**, а также подходящий npm.

Если вы хотите перейти на другую версию (например, Node.js 22), укажите нужную версию в качестве параметра. Допустимые значения: 22, 24 и 26:

```
iobroker nodejs-update 22
```

## Альтернативный способ ручной установки

Если требуется ручная установка или определенная версия, используйте репозиторий Nodesource:

```
curl -sL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Для другой версии, `setup_24.x` соответственно (например, `setup_22.x`).
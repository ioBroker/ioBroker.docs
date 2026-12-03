---
chapters: {"pages":{"en/adapterref/iobroker.voice/README.md":{"title":{"en":"ioBroker.voice"},"content":"en/adapterref/iobroker.voice/README.md"},"en/adapterref/iobroker.voice/admin/webcomponents/models/SOURCES.md":{"title":{"en":"Bundled model provenance"},"content":"en/adapterref/iobroker.voice/admin/webcomponents/models/SOURCES.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.voice/admin/webcomponents/models/SOURCES.md
title: Herkunft des mitgelieferten Modells
hash: G9VzOYfs7G8U2Pxw97KHm5HndbSiMgqUDzRdWWsvtkE=
---
# Herkunft der mitgelieferten Modelle

| Datei                                                                                       | Quelle                                                                                               | Lizenz                           |
| ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------- |
| `io_broker.onnx`                                                                            | -                                                                                                    | bereitgestellt von GermanBluefox |
| `melspectrogram.onnx`, `embedding_model.onnx`                                               | [openWakeWord-v0.5.1-Veröffentlichung](https://github.com/dscripka/openWakeWord/releases/tag/v0.5.1) | Modelllizenz CC BY-NC-SA 4.0     |
| `hey_jarvis_v0.1.onnx`, `alexa_v0.1.onnx`, `hey_mycroft_v0.1.onnx`, `hey_rhasspy_v0.1.onnx` | [openWakeWord-v0.5.1-Veröffentlichung](https://github.com/dscripka/openWakeWord/releases/tag/v0.5.1) | Modelllizenz CC BY-NC-SA 4.0     |

Der Code von OpenWakeWord steht unter der Apache-2.0-Lizenz. Laut dessen [README](https://github.com/dscripka/openWakeWord#license) werden den enthaltenen vortrainierten Modellen die [Creative-Commons-Lizenz Namensnennung-Nicht kommerziell-Weitergabe unter gleichen Bedingungen 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) zugewiesen. Die Modelldateien sind vom MIT-lizenzierten Quellcode dieses Adapters getrennt. Die Nutzung setzt die Einhaltung der Modelllizenzen voraus, einschließlich der Namensnennung und der Beschränkungen zur nicht kommerziellen Nutzung.

SHA-256-Prüfsummen der heruntergeladenen Dateien:

```text
alexa_v0.1.onnx       6ff566a01d12670e8d9e3c59da32651db1575d17272a601b7f8a39283dfbae3e
embedding_model.onnx 70d164290c1d095d1d4ee149bc5e00543250a7316b59f31d056cff7bd3075c1f
hey_jarvis_v0.1.onnx 94a13cfe60075b132f6a472e7e462e8123ee70861bc3fb58434a73712ee0d2cb
hey_mycroft_v0.1.onnx c2a311e8fa1338de89c31b3b46dc4dffd4af2f9a8d6ddead48893c2d301b1f18
hey_rhasspy_v0.1.onnx 5a9b3ed3be2910e35780e097905aa9f35a9c10038df47914cf2b3ec4d670f6ea
io_broker.onnx        e119d3f1351d3c13b8f1cd1db0decea96194a6d3cf54006885882f56d8296117
melspectrogram.onnx  ba2b0e0f8b7b875369a2c89cb13360ff53bac436f2895cced9f479fa65eb176f
```
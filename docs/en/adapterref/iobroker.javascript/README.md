---
BADGE-Number of Installations: https://iobroker.live/badges/javascript-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.javascript.svg
BADGE-Test and Release: https://github.com/ioBroker/ioBroker.javascript/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/javascript/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.javascript.svg
chapters: {"pages":{"en/adapterref/iobroker.javascript/README.md":{"title":{"en":"ioBroker.javascript"},"content":"en/adapterref/iobroker.javascript/README.md"},"en/adapterref/iobroker.javascript/blockly.md":{"title":{"en":"Contents"},"content":"en/adapterref/iobroker.javascript/blockly.md"},"en/adapterref/iobroker.javascript/javascript.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.javascript/javascript.md"},"en/adapterref/iobroker.javascript/upgrade-guide.md":{"title":{"en":"Upgrade guide"},"content":"en/adapterref/iobroker.javascript/upgrade-guide.md"}}}
---
<img src="../../admin/javascript.svg" alt="ioBroker.javascript" width="100" />

# ioBroker.javascript

## Table of contents

- [Blockly](/#/docs/adapterref/iobroker.javascript/blockly.md)
- [JavaScript reference](/#/docs/adapterref/iobroker.javascript/javascript.md)
- [Upgrade guide](/#/docs/adapterref/iobroker.javascript/upgrade-guide.md)

## AI Code Generator - Custom API Support

The built-in AI code generator supports not only the OpenAI API but also any OpenAI-compatible API endpoint. This allows you to use alternative providers such as:

- **Google Gemini** (free tier available, recommended)
- **DeepSeek** (very affordable)
- **OpenRouter** (multi-provider gateway)
- **Ollama** (local LLMs)
- **LM Studio** (local LLMs)
- **Anthropic** (via OpenAI-compatible proxy)
- Any other provider with an OpenAI-compatible `/v1/chat/completions` endpoint

### Recommended Providers

#### Google Gemini (free, recommended)

Google offers a generous free tier with an OpenAI-compatible endpoint — ideal for ioBroker script generation:

| Model | Requests/min | Requests/day | Quality |
|-------|-------------|-------------|---------|
| Gemini 2.5 Flash | 10 | 500 | Very good for code |
| Gemini 2.5 Pro | 5 | 25 | Excellent |
| Gemini 2.0 Flash | 15 | 1500 | Good |

Setup:
1. Get a free API key at https://aistudio.google.com/apikey
2. Set **Base URL** to `https://generativelanguage.googleapis.com/v1beta/openai`
3. Select a Gemini model (e.g. `gemini-2.5-flash`)

#### DeepSeek (very affordable)

DeepSeek offers excellent code generation at very low cost (~$0.001 per request):
- Get an API key at https://platform.deepseek.com/
- Set **Base URL** to `https://api.deepseek.com/v1`
- Recommended model: `deepseek-chat`

#### Local models (Ollama / LM Studio)

Local models run on your own hardware without internet.

**Minimum requirement: 14B parameter models** (e.g. `qwen2.5-coder:14b`). Smaller models (7B/9B) produce unreliable code with incorrect API calls. A GPU with at least 12GB VRAM (e.g. RTX 3060) is recommended for 14B models.

Tested and recommended models:
- `qwen2.5-coder:14b` - Good code quality, runs on 12GB VRAM
- `qwen2.5-coder:32b` - Better quality, requires 24GB+ VRAM

Setup:
- **Ollama**: Set **Base URL** to `http://localhost:11434/v1`, leave API key empty
- **LM Studio**: Set **Base URL** to `http://localhost:1234/v1`, leave API key empty

**Note:** The free tier of the OpenAI API (ChatGPT) no longer provides API access for code generation. Consider using Google Gemini (free) or DeepSeek (very affordable) as alternatives.

### Configuration

In the adapter settings under "AI settings", you will find API key fields for each provider:

| Setting | Description |
|---------|-------------|
| **ChatGPT API key** | API key for OpenAI (platform.openai.com) |
| **Anthropic API key** | API key for Claude (console.anthropic.com) |
| **Gemini API key** | API key for Google Gemini (aistudio.google.com) |
| **DeepSeek API key** | API key for DeepSeek (platform.deepseek.com) |
| **Custom API Base URL** | Base URL for custom providers (e.g. `http://localhost:11434/v1` for Ollama) |
| **Custom API key** | Optional API key for custom providers (Ollama doesn't need one) |

All API key fields are rendered as password inputs (masked), and only the keys of providers you actually want to use need to be entered. Each provider has its own **Test** button.

### API Key Security

API keys are handled with two layers of protection provided by the ioBroker platform:

1. **`encryptedNative`** — Keys are automatically encrypted using the system secret before being written to the object database. Database dumps or object backups no longer expose the raw keys.
2. **`protectedNative`** — Keys are never transmitted to admin web UIs or foreign adapters. Only the `javascript` adapter instance itself can read them via `this.config` (where the ioBroker runtime delivers them transparently decrypted).

Because of this, the AI Chat Panel, the inline completion provider, and any other frontend component **no longer access the keys directly**. Instead, they request AI services via a `sendTo` call and let the backend resolve the correct key:

```
Frontend                      Backend (this.config, decrypted)
────────                      ───────────────────────────────
sendTo('chatCompletion', {    →   looks up provider → picks gptKey/claudeKey/…
    provider: 'openai',           → performs HTTP request to provider
    model: 'gpt-4o',              → streams response back
    messages: [...]               
})
```

A dedicated `sendTo` command is available for discovery:

| Command | Payload | Response |
|---------|---------|----------|
| `getAvailableAiProviders` | `{}` | `{ providers: [{ provider: 'openai' }, { provider: 'custom', baseUrl: '…' }, …] }` |

The response lists only which providers have credentials configured — it never includes the keys themselves. This allows the UI to show the correct provider icons and populate the model dropdown without pulling secrets into the browser.

**Upgrade note:** After upgrading from an earlier version, the existing (unencrypted) keys will remain working until the first time you save the adapter settings. When you save, the runtime re-encrypts them. If a key appears blank after the upgrade, re-enter it once in the settings dialog and save.

### Test API Connection

Each provider has a dedicated **Test** button next to its API key field. Two cases are handled:

1. **Form-value test** — Immediately after entering or editing a key in the settings dialog, the `Test` button uses the current form value (which is still in the browser before saving). This lets you verify a new key before persisting it.
2. **Stored-key test** — When the button is invoked from contexts where no form value is available (e.g. the script editor during model discovery), the backend resolves the key from `this.config` based on the selected provider.

The test will:
- Connect to the provider's API endpoint
- Validate the API key
- Return the number of available chat models

The test-button icons are embedded as inline SVG data URIs with `fill="currentColor"`, so their color automatically follows the active theme (light/dark mode).

### Dynamic Model Loading

When opening the AI code generator dialog in the script editor, the available models are automatically fetched from each configured provider. The model dropdown is populated dynamically — no hardcoded model list is used.

#### Non-chat model filter

The provider model lists returned by OpenAI, Anthropic, Gemini, DeepSeek, and custom (Ollama/LM Studio/OpenRouter) endpoints contain many models that cannot be used for chat completion. The adapter filters these automatically so that the dropdown only shows models suitable for ioBroker script generation.

The following categories are excluded:

| Category | Keyword examples |
|----------|------------------|
| Embeddings | `embedding`, `text-embedding`, `embeddinggemma`, `bge-`, `nomic-embed`, `mxbai-embed`, `arctic-embed`, `all-minilm`, `voyage-`, `gecko`, `paraphrase-multilingual` |
| Image generation / editing | `dall-e`, `gpt-image`, `image-edit`, `-image-preview`, `-image-latest`, `flash-image`, `nano-banana`, `stable-diffusion`, `sdxl`, `midjourney`, `flux-`, `imagen` |
| Video generation | `sora`, `veo-`, `cogvideo`, `runway-`, `lumiere` |
| Music generation | `lyria` |
| Audio / speech / transcribe / realtime | `whisper`, `tts-`, `-tts`, `speech-`, `audio-preview`, `-transcribe`, `native-audio`, `flash-live`, `gpt-audio`, `realtime`, `bark-`, `xtts`, `voicebox` |
| Moderation / safety | `moderation`, `omni-moderation`, `llama-guard`, `shieldgemma`, `prompt-guard`, `-guardian`, `safeguard` |
| Rerankers | `rerank`, `reranker` |
| Legacy completion (OpenAI GPT-3 era) | `babbage-`, `davinci-`, `curie-`, `text-davinci`, `instructgpt`, `code-davinci`, `code-cushman`, `-turbo-instruct` |
| Web search / browsing endpoints | `-search-preview`, `-search-api` |
| Legacy search / similarity | `code-search`, `text-search`, `similarity-` |
| Specialty / single-task | `computer-use-preview`, `deep-research`, `robotics`, `aqa`, `reader-lm` (HTML→Markdown), `-nsql` (text-to-SQL), `minicheck` (fact-check), `claude-1`, `claude-instant` |

The filter uses case-insensitive substring matching. If a provider adds a new non-chat model family in the future, the list can be extended in `src-editor/src/AiChat/AiChatService.ts` (see `NON_CHAT_KEYWORDS`).

### Error Handling

If the API endpoint is unreachable or returns an error, user-friendly messages are displayed:
- Connection failures (endpoint not reachable)
- Invalid API key (401)
- Access denied (403)
- Model not found (404)

A **Retry** button is shown when model loading fails, allowing you to retry without closing the dialog.

## Changelog
### 10.10.0 (2026-12-29)
* (@GermanBluefox) Node.js 22.22.2 or newer is required
* (@Voodoo2man) Added: a Blockly context-menu action to convert existing comments to statement comments
* (@GermanBluefox) Fixed: the Blockly block "replace" for texts inserts a replacement text with `$&` or `$1` unchanged (Blockly 13.5.1)
* (@GermanBluefox) Fixed: the icons in the menu of the script list have the same size and distance to the text
* (@GermanBluefox) Fixed: "Apply" in the dialog of the start condition is active only after a change

### 10.9.1 (2026-12-27)
* (@GermanBluefox) Contains the changes of 10.9.0, which was not published

### 10.9.0 (2026-12-27)
* (GermanBluefox) Fixed: a script that was started while the instance was still loading its scripts was loaded twice (#2561)
* (@Voodoo2man) Added: Blockly comment wrappers for value blocks and statement sequences
* (@GermanBluefox) Added: recipes and the AI chat know the new device types and states of the type-detector 6.4, e.g. presence sensors
* (@Voodoo2man) Added: a Blockly comment wrapper for statements can be resized with a handle at its bottom or with the arrow keys
* (@Voodoo2man) Fixed: the system health of admin reports missing states that Blockly triggers use
* (@GermanBluefox) Added: a script can have a start condition: it starts only when the given instances are connected and the given states have a fresh value. The script list shows what a waiting script waits for (#2568)
* (@GermanBluefox) Added: the function `waitForReady()` and the Blockly block "Wait until ready" wait for the same conditions within a script (#2568)
* (@GermanBluefox) Added: a script can be paused for a time or until states have the wanted values: in the editor, with `pauseScript()`/`resumeScript()` or with Blockly. The pause survives a restart of the instance, and the script stays enabled (#2569)
* (@GermanBluefox) Added: the function `waitUntil()` lets a single flow of a script wait for a condition (#2569)
* (@GermanBluefox) Added: a heatmap in the menu of the script editor shows by weekday and hour how often the scripts run and fail (#2570)
* (@GermanBluefox) Fixed: after a script with `onObject('*')` was stopped, the instance did not notice changes of objects any more until its restart: `getObject()` returned old objects

### 10.8.0 (2026-12-21)
* (@GermanBluefox) Fixed: the states `scriptEnabled.*` and `scriptProblem.*` get folder objects above them, empty ones are deleted
* (@GermanBluefox) FBD: PID can start with a given value Y0 (START_Y0) after the script restarts (#2548)
* (@GermanBluefox) Added: the usages of states and objects that admin shows also contain the states that a script reads or writes with an ID it computes at runtime, marked as seen at runtime. They are known since the start of the instance
* (@GermanBluefox) Docs: mentioned that the `global` folder is only visible in the expert mode of the script editor (#2539)
* (@GermanBluefox) Fixed: imported Blockly blocks come to the place that their `x` and `y` name and are shown, instead of somewhere below all other blocks (#1933)
* (@GermanBluefox) Fixed: "Create call" in the context menu of a Blockly "JS function" created a call block without a name (#1635)
* (@GermanBluefox) Fixed: the Blockly block "convert to date/time" can be used in math blocks, as it gives a number (#1957)
* (@GermanBluefox) Fixed: the script mirror watched the folder `.git` as soon as something changed in it (#1685)
* (@GermanBluefox) Fixed: `messageTo` takes the instance also as a number without a type error, and as `"0"` (#1760)
* (@GermanBluefox) Fixed: the line numbers of errors and warnings in the log were one too high for JavaScript, Blockly, Rules and FBD scripts
* (@GermanBluefox) Reports to the system health of admin 8.4: scripts that do not run (and why), global scripts with errors, npm modules that failed, mirror problems
* (@GermanBluefox) Docs: warned that `setObject` on an adapter instance can delete its passwords and tokens

### 10.7.5 (2026-12-18)
* (@GermanBluefox) Added: message `checkScript` checks a JavaScript or TypeScript without running it (syntax, errors of the TypeScript compiler with the declarations of the global scripts) and names the line and column of each problem in the source as written

## License
The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>  
Copyright (c) 2014 hobbyquaker

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
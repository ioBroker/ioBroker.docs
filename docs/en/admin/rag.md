---
title: Documentation search for AI (RAG)
lastChanged: 26.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/admin/rag.md
hash: 76NKEQXVdJKUjlkLKI3CqAn1RLfmOwjc/d2VbrMnwNE=
---
# AI documentation search: the RAG server

Language models only know ioBroker from their training data, and that data is often outdated. The AI then names functions that do not exist, or settings that have long since moved. The **RAG server** of ioBroker helps against this: before answering, the AI searches the current documentation and receives the matching sections together with their source.

RAG stands for _Retrieval Augmented Generation_: look it up first, then answer.

```text
https://rag.iobroker.net/mcp
```

This is the address for every AI client that supports remote MCP servers. The server is public. Searching requires neither an account nor a key, and nothing needs to be installed in ioBroker.

?> The address is only meant for AI clients. Opened in a browser, it shows an empty page or the error 405. That is normal and not a fault. Whether the server is running is shown at [rag.iobroker.net/health](https://rag.iobroker.net/health).

## Difference from the AI access

Both servers speak MCP, but they have different tasks:

|                       | RAG server                    | [AI access (MCP)](/docs/admin/mcp.md) |
| --------------------- | ----------------------------- | ------------------------------------- |
| Knows                 | Documentation and source code | your own installation                 |
| Answers               | "How do I create an alias?"   | "Which windows are open?"             |
| Can switch and change | no                            | yes, as far as released               |
| Runs                  | on the internet, for everyone | on your own ioBroker                  |
| Sign-in               | none                          | ioBroker user or ioBroker.pro account |

Both together are most useful: through the AI access the model sees the real objects, and through the RAG server it looks up how to handle them correctly.

?> The RAG server does not see your own installation. Its results are background knowledge, not the state of your system.

## What is searched

- the documentation of ioBroker, including these pages,
- the documentation of the adapters, as far as their license allows,
- source code and documentation of important building blocks such as js-controller and adapter-core,
- templates and examples for adapter developers,
- the curated knowledge collection [ioBroker/ai-knowledge](https://github.com/ioBroker/ai-knowledge) with pitfalls and solutions that are not yet in the documentation.

The index is renewed daily. A change to the documentation can therefore usually be found the next day.

## Connecting

**Claude Code**

```bash
claude mcp add --transport http --scope user iobroker-docs https://rag.iobroker.net/mcp
```

**Codex**

```bash
codex mcp add iobroker-docs --url https://rag.iobroker.net/mcp
```

**Gemini CLI**

```bash
gemini mcp add --transport http --scope user iobroker-docs https://rag.iobroker.net/mcp
```

In Claude Code and Gemini CLI, the command `/mcp` then shows whether the connection is established.

**Claude in the browser and Claude Desktop:** in the settings for Connectors, add a custom connector with the address above and choose the variant without sign-in. On the free plan only one custom connector is possible. If you already use it for the AI access, you have to choose.

**ChatGPT:** add your own MCP server with the address above and without authentication. Whether this is possible depends on the plan and the workspace.

The individual steps for each client, including the programming interfaces of the providers, are in the [guide to the RAG server](https://iobroker.github.io/ai-knowledge/de/).

## The tools

The model itself decides which tool fits.

| Tool                         | Task                                                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `search_iobroker_docs`       | Searches all sources: scripts, adapters, objects, Blockly, visualization, admin, installation, error messages             |
| `search_adapter_development` | Searches only what adapter developers need: developer documentation, templates, examples, rules of the repository checker |
| `propose_knowledge`          | Proposes an entry for the knowledge collection. This requires a write token from the maintainers                          |

## Asking well

You ask in your own words, for example:

- "How do I back up and restore my ioBroker installation?"
- "How do I update the js-controller?"
- "Does the build folder of a TypeScript adapter belong in the Git repository?"

A few hints help with this:

- If the model answers from memory, one sentence is enough: "Search the ioBroker documentation first."
- Ask for the source: "Name the file you got that from." This way the answer can be checked.
- Take error messages word for word from the log.
- State the version where it matters, for example "Admin 8".

A search can take a few seconds.

!> The search queries are sent to `rag.iobroker.net`. Passwords, tokens, IP addresses and personal data do not belong in them. When copying from the log, they should be removed beforehand.

## For adapter developers

For an AI agent to look things up before it writes code, an instruction goes into the file `AGENTS.md` or `CLAUDE.md` of the adapter:

```text
Before you write or change ioBroker adapter code, search with
search_adapter_development (MCP server https://rag.iobroker.net/mcp) for the
API, the templates and the rules of the repository checker.
```

## Without MCP: the REST interface

Your own programs and scripts query the server directly via HTTP:

```bash
curl https://rag.iobroker.net/query \
  -H "Content-Type: application/json" \
  -d '{"question": "How do I create an alias for a state?", "top_k": 3}'
```

| Field      | Meaning                                                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------------------------------- |
| `question` | the question, 2 to 2000 characters                                                                                          |
| `top_k`    | number of results, 1 to 20, default 5                                                                                       |
| `topic`    | narrows the search: `docs` for usage, `dev` for adapter development, `adapter` for the documentation of individual adapters |

In the answer, `sources` contains the results with file, section and license, and `context` contains all text passages in one piece, ready for a prompt. The interface can be tried out at [rag.iobroker.net/docs](https://rag.iobroker.net/docs).

## Running your own

If you do not want to send search queries outside, run the server in your own network. The source code is under the MIT license in the project [ioBrokerRAG](https://github.com/bloop16/ioBrokerRAG), where the installation is also described. You need Python 3.12 or 3.13, about 6 GB of main memory and 16 GB of storage.

!> The first complete build of the index takes many hours without a graphics card, according to the project about 17. For trying it out there is a small index, which is built with the option `--quick`.

Your own server is then reachable at `http://<host>:8321/mcp` if it was started with this port and for your own network. The questions to the language model itself still go to its provider, unless the model also runs in your own network.

The [pi-agent](/adapters/pi-agent) adapter can also use such a server. The address is entered in its settings in the documentation search block, without `/mcp` at the end.

## Contributing knowledge

If something is missing or wrong, there are two ways to help:

- **Improve the documentation**, see [Writing an article](/docs/community/doc.md).
- **Suggest an entry for the knowledge collection**, via the [form on GitHub](https://github.com/ioBroker/ai-knowledge/issues/new?template=knowledge.yml) or as a pull request. The entries are in English, need a source, and are checked before they are added.

## Further

- [AI access (MCP)](/docs/admin/mcp.md)
- [AI assistant](/docs/admin/assistant.md)
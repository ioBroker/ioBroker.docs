---
chapters: {"pages":{"en/adapterref/iobroker.coffeelink/README.md":{"title":{"en":"ioBroker.coffeelink"},"content":"en/adapterref/iobroker.coffeelink/README.md"},"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md"}}}
---
# Development

Node.js 22.19 or later is required.

```sh
npm ci
npm run lint
npm run check
npm run test:package
npm run test:integration
```

This adapter runs plain JavaScript and JSON configuration directly; no compilation
or frontend build is required.

For future releases, add a `### **WORK IN PROGRESS**` changelog section with the
actual changes, commit them, and use `npm run release patch`. The release tooling updates
package versions and release notes together. Version tags trigger the test matrix
and, after it passes, the official ioBroker deploy action. npm Trusted Publishing
requires a publisher configured for GitHub user `chrvidal`, repository
`ioBroker.coffeelink`, workflow `test-and-release.yml` (no environment). The first
npm version must be published interactively before configuring that publisher.

The LAN implementation uses the
[PrimaDonna Soul protocol notes](https://github.com/Styx85/cremaevolution-ha/blob/main/docs/ecam-lan-protocol.md)
and [aioecam's statistics references](https://github.com/Styx85/aioecam/blob/60c980f4584ec4085c185977d74f986ea7f08c41/src/aioecam/ecam/statistics.py).
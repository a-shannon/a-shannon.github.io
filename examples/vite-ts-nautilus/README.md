# Vite + TypeScript + Nautilus 30-Second Starter

Zero-config TypeScript starter consuming [`@a-shannon/ergo-testnet-kit`](../../lib/) (`v1.3.0`) with full strict `.d.ts` IntelliSense, multi-endpoint Testnet failover, stale-indexer detection, pure-JS Sigma v6 codecs, and strict Testnet-only Nautilus EIP-12 guards.

## Run in 30 Seconds

```bash
cd examples/vite-ts-nautilus
npm install
npm run typecheck   # strict tsc --noEmit against ergo-testnet-kit.d.ts
npm run dev         # opens http://localhost:5173
```

## Install from GitHub Packages (in any external project)

Add `@a-shannon:registry=https://npm.pkg.github.com` to `.npmrc`, then:

```bash
npm install @a-shannon/ergo-testnet-kit
```

Or import directly from the zero-build GitHub Pages ES Module CDN:

```ts
import { Sigma, fetchBestNetworkState, connectNautilus } from "https://a-shannon.github.io/lib/ergo-testnet-kit.mjs";
```

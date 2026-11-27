# Ergo Sigma v6 Zero-Fork Open-Source Lab Suite & Reusable Tooling

Live Interactive Showcase Portal: **https://a-shannon.github.io/**

Twenty open-source MIT reference repositories exploring Ergo Sigma v6 (`treeVersion = 3`) L1 primitives—**60 / 60 contracts verified 100% byte-for-byte against official `ergo-6.0.3.jar`**, green GitHub Actions CI, 20 live interactive browser playgrounds, PLUS two immediately reusable developer tools:

- **Drop-In Pure-JS Ergo Testnet & Nautilus EIP-12 Kit (`lib/ergo-testnet-kit.js`)**: Zero dependencies, RFC 7693 Blake2b-256, exact Sigma v6 `ValueSerializer` encoders (proven **14/14 byte-for-byte** against Scala `sigma-state 6.0.3` in CI), live Testnet Explorer/Node client, and hard Testnet-guarded Nautilus EIP-12 tx builder (`<script src="https://a-shannon.github.io/lib/ergo-testnet-kit.js"></script>`). Connected live in **`ergo-social-recovery`**, **`ergo-atomic-swaps`**, and **`ergo-quantum-vault`**!
- **Drop-In ErgoScript Static + Red-Team Audit CLI (`ergo-redteam-lab` v0.2.0)**: Run `sbt "run audit-file your_contract.es --sarif report.sarif --fail-on-error"` in CI (10 `ERGO-SEC` eUTXO static rules, GitHub Code Scanning SARIF 2.1.0, JSON/HTML reports, 25 adversarial transaction mutators) or paste any `.es` file directly into the browser auditor!

---

## All 20 Reference Suites (60/60 Verified on `ergo-6.0.3.jar`)

1. **[Ergo Quantum Vault](https://a-shannon.github.io/ergo-quantum-vault/)** ([repo](https://github.com/a-shannon/ergo-quantum-vault)) — 10 zero-fork post-quantum custody, DAO, Eltoo, Inheritance & FROST architectures + pure-JS browser Tx SDK (`16/16` parity).
2. **[Ergo Bitcoin SPV](https://a-shannon.github.io/ergo-bitcoin-spv/)** ([repo](https://github.com/a-shannon/ergo-bitcoin-spv)) — Guardianless on-chain Bitcoin SPV Header Relay + BTC→ERG atomic escrow (`2/2` parity).
3. **[Ergo Sigma Arena](https://a-shannon.github.io/ergo-sigma-arena/)** ([repo](https://github.com/a-shannon/ergo-sigma-arena)) — Zero-SNARK Mental Poker (`proveDHTuple`), Sealed-Bid Vickrey Auction & Fog-of-War Battleship (`3/3` parity).
4. **[Ergo Private eCash](https://a-shannon.github.io/ergo-private-ecash/)** ([repo](https://github.com/a-shannon/ergo-private-ecash)) — Native Linkable Ring Signatures (`RingNotePool`) + Gasless Anonymous AI Agent Vouchers (`2/2` parity).
5. **[Ergo Red-Team Lab](https://a-shannon.github.io/ergo-redteam-lab/)** ([repo](https://github.com/a-shannon/ergo-redteam-lab)) — Automated 25-mutator eUTXO adversarial fuzzer + 6 Vulnerable-vs-Hardened CTF challenges (`6/6` parity).
6. **[Ergo Header Primitives](https://a-shannon.github.io/ergo-header-primitives/)** ([repo](https://github.com/a-shannon/ergo-header-primitives)) — Oracle-free `CONTEXT.headers(0).nBits` Autolykos difficulty hedge + 4-year `ImmortalBoxVault` storage-rent keepers (`2/2` parity).
7. **[Ergo Trustless Oracle Pool](https://a-shannon.github.io/ergo-trustless-oracle-pool/)** ([repo](https://github.com/a-shannon/ergo-trustless-oracle-pool)) — Staked slashing median oracle (`O(k)` exact median) + UMA-style optimistic bonded truth machine (`3/3` parity).
8. **[Ergo MEV-Shield](https://a-shannon.github.io/ergo-mev-shield/)** ([repo](https://github.com/a-shannon/ergo-mev-shield)) — Zero-frontrunning Frequent Batch Auctions & uniform-price DEX clearing (`2/2` parity).
9. **[Ergo Stealth Pay](https://a-shannon.github.io/ergo-stealth-pay/)** ([repo](https://github.com/a-shannon/ergo-stealth-pay)) — Dual-key `secp256k1` stealth payments with 1-byte View Tags (256× faster scanning) + private streaming payroll (`2/2` parity).
10. **[Ergo Quadratic DAO](https://a-shannon.github.io/ergo-quadratic-dao/)** ([repo](https://github.com/a-shannon/ergo-quadratic-dao)) — Anti-plutocracy Quadratic Funding (`O(1)` exact `isqrt`, 10× grassroots boost) + flash-loan-proof Conviction Voting (`2/2` parity).
11. **[Ergo Trustless Lending](https://a-shannon.github.io/ergo-trustless-lending/)** ([repo](https://github.com/a-shannon/ergo-trustless-lending)) — Over-collateralized ERG loans protecting borrower excess collateral + zero-callback atomic eUTXO flash-loan liquidations (`2/2` parity).
12. **[Ergo ZK Identity](https://a-shannon.github.io/ergo-zk-identity/)** ([repo](https://github.com/a-shannon/ergo-zk-identity)) — Revocable zero-SNARK anonymous credentials with DDH-unlinkable scoped nullifiers + verified-insider whistleblower dead-drop escrow (`2/2` parity).
13. **[Ergo Prediction Market](https://a-shannon.github.io/ergo-prediction-market/)** ([repo](https://github.com/a-shannon/ergo-prediction-market)) — Tokenized YES/NO pari-mutuel market resolved via `CONTEXT.dataInputs(0)` + anti-herding blind commit-reveal pool (`AvlTree 0x07`) forfeiting unrevealed free-option stakes (`2/2` parity).
14. **[Ergo Atomic Swaps](https://a-shannon.github.io/ergo-atomic-swaps/)** ([repo](https://github.com/a-shannon/ergo-atomic-swaps)) — Hardened cross-chain SHA-256 HTLC with gasless submarine relayers + 83 B Scriptless Adaptor PTLC with live Schnorr extraction (`2/2` parity).
15. **[Ergo Creator Royalties](https://a-shannon.github.io/ergo-creator-royalties/)** ([repo](https://github.com/a-shannon/ergo-creator-royalties)) — Unbypassable self-propagating NFT royalty covenant (5% sale + 0.1 ERG P2P floor) + safe pull-based recurring SaaS subscription vault (`2/2` parity).
16. **[Ergo DEX AMM](https://a-shannon.github.io/ergo-dex-amm/)** ([repo](https://github.com/a-shannon/ergo-dex-amm)) — Exact `x·y=k` AMM with built-in manipulation-resistant cumulative TWAP accumulator + 0-sig `dataInputs(0)` AutoStopLossOrder (`2/2` parity).
17. **[Ergo Token Vesting](https://a-shannon.github.io/ergo-token-vesting/)** ([repo](https://github.com/a-shannon/ergo-token-vesting)) — Cliff + linear native token vesting with fair earned-preserving DAO clawback + 2-of-3 committee milestone grant escrow (`2/2` parity).
18. **[Ergo Reputation Bonds](https://a-shannon.github.io/ergo-reputation-bonds/)** ([repo](https://github.com/a-shannon/ergo-reputation-bonds)) — Non-transferable Soulbound Reputation Vault (`InsertOnly AVL+` + holder self-burn) + anti-ghosting freelance escrow (`2/2` parity).
19. **[Ergo Perpetual Futures](https://a-shannon.github.io/ergo-perpetual-futures/)** ([repo](https://github.com/a-shannon/ergo-perpetual-futures)) — Zero-bad-debt 5× Long/Short leveraged perpetual margin positions with continuous block funding & 0-sig liquidation + 0-sig cash-settled European Call/Put options (`2/2` parity).
20. **[Ergo Social Recovery](https://a-shannon.github.io/ergo-social-recovery/)** ([repo](https://github.com/a-shannon/ergo-social-recovery)) — Seedless 2-of-3 time-locked guardian social-recovery smart wallet with 1-block owner veto + rolling 24h daily-limited hot/AI-agent vault (`2/2` parity).

> **Scope:** Open-source MIT reference implementations, executable `sigma-state 6.0.3` test suites, and educational labs—not externally audited or deployed with live mainnet funds.

# T6 implementation · build-spec.md

**Task:** T6.0 Stremiium Competitor Dissection
**Owner:** C15 / C13 · **Convention authority:** C03.

---

## 1. Artefacts to produce

| Entity | Folder | Files |
|---|---|---|
| Sorare | `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/sorare/` | README, 01–08, evidence-ledger.json |
| Socios.com / Chiliz | `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/socios-chiliz/` | README, 01–08, evidence-ledger.json |
| Polymarket | `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/polymarket/` | README, 01–08, evidence-ledger.json |
| FanDuel / DraftKings | `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/fanduel/` | README, 01–08, evidence-ledger.json |
| Fanatics | `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/fanatics/` | README, 01–08, evidence-ledger.json |

Plus **one consolidated parity matrix** (C15), e.g. `docs/research/dossiers/dossiers/06-global-web3-fan-engagement/PARITY-MATRIX.md`.

## 2. Per-file content contract (highlights)

- **02 Technology** — chain/L2 (Sorare StarkEx; Chiliz; Polymarket Polygon+Gnosis CTF+UMA),
  settlement mechanism, client delivery. On-chain items cite contract/explorer ⇒ SEEN.
- **03 Products** — entry fees, marketplace fees, token pricing, DFS contest economics.
- **04 Rewards** — fantasy scoring, token voting, FanCash earning loop; map action➔reward.
- **06 Regulatory** — gambling/securities exposure; Polymarket history; C01 SA-legal assessment.
- **07 REA** — 4 buckets; centralised engines UNKNOWN; on-chain SEEN.
- **08 Implications** — ADOPT/ADAPT/AVOID/BEAT for Stremiium fan/BLT/DFS features.

## 3. Acceptance tests

| Test | Method | Pass |
|---|---|---|
| T-DOSSIER-9 | 9 files per folder | ✅/❌ |
| T-ONCHAIN | on-chain mechanics cite contract/explorer as SEEN | ✅/❌ |
| T-PARITY | parity matrix covers ≥12 features × 5 competitors | ✅/❌ |
| T-LEGAL | C01 flags gambling/DFS/prediction SA exposure | ✅/❌ |
| T-LEDGER | ledgers validate | ✅/❌ |

## 4. Strategic priority

Sorare and Socios/Chiliz are the closest token-mechanic analogues to Stremiium's fan/BLT tokens and
$STM utility. Polymarket is the highest regulatory risk (C01 ADAPT/AVOID mandatory). FanDuel informs
the DFS odds/integration engineering. Fanatics informs phygital collectibles.

---

## Closure note (2026-12-03)

This supporting file retains its original planning/inventory content as history. The authoritative close-out state, physical artefact inventory, evidence classes and shortfalls with named resolution steps are in [`T6` status.md](`Done/tbs/T6-web3-competitors/status.md`). Paths in this file were normalised to canonical repository paths; where an older statement says an artefact was absent or REA was not installed, the 2026-12-03 status.md governs. No claim in this file should be read as a fabricated approval, decompilation or regulator submission.

# RND-13 — Regulatory Analyst (FSCA / FICA / POPIA / CARF relevance)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Flag which regulatory screens would be relevant if this content were reused in a money/data product. |
| Inputs | `links[i].title`, `links[i].channel`, category `#focus` in `docs/research/playlists/venture-capital.json`. |
| Outputs | `13-regulatory.md`, regulatory ledger claims. |
| Owning council | RND-13 regulatory → compliance/governance; human authorisation gate applies. |
| Evidence class | SEEN (titles/focus), INFERRED (screen relevance), UNKNOWN (actual content and any screen outcome). |
| Cross-reference | RND-10 security, RND-11 infrastructure, RND-19 contradictions. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — regulatory trigger relevance for one title..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Map title tag to likely screens: finance/instrument/stage → FSCA (financial promotion); on-boarding/identity → FICA; personal data/interviews → POPIA; cross-border/gaming → CARF. INFERRED; no screen executed..
7. `RECORD` — append one row per link to this dossier and one or more entries to `evidence-ledger.json`.
8. `VERIFY` — re-read `links[i]` and check the row byte-for-byte; zero mismatches on shared fields (SEEN).
9. `IMPROVE` — change exactly one dimension (see `18-optimisation-log.md`) and log before/after.
10. `ITERATE` — advance to the next link; iteration counter increments 1…114.

## Four evidentiary buckets

### Evidence (Seen)

- 114 link objects in `docs/research/playlists/venture-capital.json#links[0..113]` (SEEN).
- 6 playlist objects in `docs/research/playlists/venture-capital.json#playlists[0..5]` (SEEN).
- 114 archived JPEGs in `docs/research/playlists/thumbnails/venture-capital/` with HTTP 200 and byte sizes in `docs/research/playlists/thumbnails/venture-capital/thumbnail-index.json#entries[0..113]` (SEEN).

### Recovered Graph (Synthesised)

- Flattened playlist membership: each link carries `sourcePlaylistId` and `index` (SEEN → INFERRED mapping).
- Deterministic derived tags from `title`/`durationSeconds` only; rules named in this file (INFERRED).

### Limitations

- In-video speech, on-screen code, diagrams, frames and any transcript are UNKNOWN: caption endpoint returned HTTP 200 / 0 bytes and yt-dlp + ffmpeg are absent.
- No target APK/ASAR artefact and no installed REA engine; artefact-derived claims are out of scope (LIMITATION).
- No FSCA/FICA/POPIA/CARF screen was executed; no regulated submission, financial transaction or external communication occurred (SEEN).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Whether a specific video gives regulated advice, processes PII or crosses borders is UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims. then legal review.

### Regulatory rows — 114 links

| # | videoId | title tag | screens flagged (INFERRED) | trigger basis (SEEN) | screen executed | citation |
|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | capital-markets-basics | FSCA | Raising money for a startup \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[0].title |
| 2 | -hJj5NpWUXQ | capital-markets-basics | FSCA | Getting a seed round from a VC \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[1].title |
| 3 | m28RAgUySGQ | capital-markets-basics | FSCA | Going back to the till: Series B \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[2].title |
| 4 | ywOr4OYqXOs | capital-markets-basics | FSCA | An IPO \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[3].title |
| 5 | opEy6iN9kqc | capital-markets-basics | FSCA | More on IPOs \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[4].title |
| 6 | yQtUyBrRBx4 | capital-markets-basics | FSCA | Equity vs. debt \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[5].title |
| 7 | rs1md3e4aYU | capital-markets-basics | FSCA | Bonds vs. stocks \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[6].title |
| 8 | -oW4M3vpuRM | capital-markets-basics | FSCA | Chapter 7: Bankruptcy liquidation \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[7].title |
| 9 | mxVWyzzMOXM | capital-markets-basics | FSCA | Chapter 11: Bankruptcy restructuring \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[8].title |
| 10 | -HOKObVbKcQ | growth-gtm | none triggered by title alone | 1. Iterating Your Product and Market Strategy | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[9].title |
| 11 | ih7FXVFvlRM | stage-fundraising | FSCA | 2. Funding Your Startup | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[10].title |
| 12 | epwmaMeHLpg | team-governance | POPIA (deck/PII masking) | 3. Making the Team Work: Executives, Board, and Partners | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[11].title |
| 13 | vHM9uYjUCzc | other-unclassified | none triggered by title alone | 4. Paying Attention to Details: It's All in the Details | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[12].title |
| 14 | cUmafE1lZgQ | other-unclassified | none triggered by title alone | 5. Taking it to the Next Level | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[13].title |
| 15 | 1CeBW1pFDns | exit-liquidity | FSCA; CARF (cross-border check) | 6. Doubling Down on Success: Go International or Get Acquired? | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[14].title |
| 16 | BXToy8J7Bgk | vc-economics | none triggered by title alone | Entrepreneurship Through the Lens of Venture Capital \| Course Introduction | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[15].title |
| 17 | t0S55wvPJ9Y | vc-economics | none triggered by title alone | Entrepreneurship Through the Lens of Venture Capital \| Starting | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[16].title |
| 18 | llnb30QEw_c | stage-fundraising | FSCA | Entrepreneurship Through the Lens of Venture Capital \| Seed Fund | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[17].title |
| 19 | Ym4bCmbQrFk | stage-fundraising | FSCA | The Ultimate Guide to Raising Venture Capital: Startup Funding Process Step by Step | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[18].title |
| 20 | nNWbtNfFV8A | diligence-market | FSCA; POPIA (deck/PII masking) | The Ultimate Guide to Pitching your Startup (Pitch Decks, VC Meetings, Due Diligence) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[19].title |
| 21 | ToDsGHOke10 | bankruptcy-failure | FSCA | How to Raise Venture Capital in the 2023 Downturn | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[20].title |
| 22 | fIq7VtnNNQc | diligence-market | FSCA | Why Everyone Gets TAM Market Sizing WRONG: Total Addressable Market Explained by a VC | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[21].title |
| 23 | j7tzgH5ushk | diligence-market | FSCA | VC Reveals REAL Traction Metrics you need to Raise Venture Capital | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[22].title |
| 24 | -jIn0PyR1R0 | instrument-valuation | FSCA | Startup Funding Deal Terms: SAFEs, Convertible Notes, Equity Financings | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[23].title |
| 25 | mZnfLhpaYzU | team-governance | POPIA (deck/PII masking) | How Much Do Startup Founders ACTUALLY Make? | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[24].title |
| 26 | C8EIhZXHyTk | vc-economics | none triggered by title alone | The Ultimate Guide to Venture Capital Explained by a VC | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[25].title |
| 27 | iSzye4uiMrc | vc-economics | none triggered by title alone | What it's ACTUALLY like being a Venture Capitalist | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[26].title |
| 28 | T9fsEoXgJks | diligence-market | FSCA | How to Find The Next Google: Ultimate Guide to the Venture Capital Diligence Process | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[27].title |
| 29 | RbR0RA7ur3w | bankruptcy-failure | FSCA; POPIA (deck/PII masking) | Startup Founders: Here's How to Survive and THRIVE in the Tech Crash | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[28].title |
| 30 | Rwb1GRLM23g | bankruptcy-failure | FSCA; POPIA (deck/PII masking) | Dying Young: The Dark Side of Being a Founder | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[29].title |
| 31 | 3vP80NDP7N0 | stage-fundraising | FSCA | Silicon Valley VC Teaches Startup Fundraising Masterclass \| Trailer | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[30].title |
| 32 | KlawGCDqTWw | ai-opportunity | none triggered by title alone | The Next BILLION Dollar Business to Start with ChatGPT | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[31].title |
| 33 | IvSQreKGeAM | vc-economics | none triggered by title alone | Why does everyone hate VCs? | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[32].title |
| 34 | Q1AoNzosCzU | stage-fundraising | FSCA | Introducing: Startup Fundraising 101 | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[33].title |
| 35 | jcjUS-D62Ls | other-unclassified | none triggered by title alone | Course overview | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[34].title |
| 36 | h3haxLH9zxk | stage-fundraising | FSCA | Bootstrapping + Friends and Family | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[35].title |
| 37 | SJFATi91ig8 | growth-gtm | none triggered by title alone | Finding Product-Market Fit | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[36].title |
| 38 | Sgn5GPFF3m0 | stage-fundraising | FSCA | Angel Investors | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[37].title |
| 39 | HrmunEW16Lc | stage-fundraising | FSCA | Accelerators | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[38].title |
| 40 | B8KG9tW6Nsk | stage-fundraising | FSCA | Seed funding | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[39].title |
| 41 | 5hPPFnKONh8 | stage-fundraising | FSCA | When and how much to raise | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[40].title |
| 42 | QNoBOU82J3w | instrument-valuation | FSCA | SAFEs, discounts, and valuation caps | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[41].title |
| 43 | 5vaXt-Awuq4 | instrument-valuation | FSCA | How dilution works | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[42].title |
| 44 | 6r3RpEFWvYc | instrument-valuation | FSCA | Pre-money and post-money valuations | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[43].title |
| 45 | T34T1sdZ7mk | instrument-valuation | FSCA | Convertible notes | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[44].title |
| 46 | g0zHq5VkvRI | pitch-deck-craft | POPIA (deck/PII masking) | The pitch deck (part 1) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[45].title |
| 47 | fwe1rmtorAA | pitch-deck-craft | POPIA (deck/PII masking) | The pitch deck (part 2) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[46].title |
| 48 | YB1yMHediro | pitch-deck-craft | POPIA (deck/PII masking) | The pitch deck (part 3) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[47].title |
| 49 | 2gyS7M5Pkx0 | stage-fundraising | FSCA; POPIA (deck/PII masking) | The fundraising process: Meetings, pitches, and follow-ups | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[48].title |
| 50 | u3Ng1tLxleo | instrument-valuation | FSCA | Bringing on VCs, and converting SAFEs | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[49].title |
| 51 | 3Z3yk7b0TeM | instrument-valuation | FSCA | Term sheets, dilution, and pro formas | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[50].title |
| 52 | XJh5FN5P9IE | stage-fundraising | FSCA; POPIA (deck/PII masking) | What happens at a startup accelerator demo day? #startupfunding #startuppitch | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[51].title |
| 53 | QPrDufeDAKE | stage-fundraising | FSCA | How you handle a “no” from investors can shape your next “yes” #investorrelations #startupcapital | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[52].title |
| 54 | pvtn1cZ_OoE | stage-fundraising | FSCA; POPIA (deck/PII masking) | Investor Said No? Here's How to Keep That Door Open #InvestorRelations #StartupFunding #FounderTips | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[53].title |
| 55 | G8JWbcPb0p8 | bankruptcy-failure | FSCA; POPIA (third-party consent) | Brian Requarth Got Rejection \| Olga Maslikhova \| The J Curve Podcast #investment #startup #watchnow | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[54].title |
| 56 | TBv8_pakhrE | team-governance | POPIA (deck/PII masking) | What Separates The Top 1% Of Founders | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[55].title |
| 57 | TOVr_FD7RaQ | diligence-market | FSCA; POPIA (deck/PII masking); POPIA (third-party consent); CARF (cross-border check) | The Real Reason 90% of LATAM Startup Founders Can't Raise VC Money (Exclusive Breakdown) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[56].title |
| 58 | IGXEg6XX6-0 | stage-fundraising | FSCA; POPIA (third-party consent) | 108 VC meetings in 90 days. That's how we closed our Series B \| Dr. Vitor Asseituno | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[57].title |
| 59 | vj3tzGnH2CY | ai-opportunity | POPIA (third-party consent) | Mike Packer (QED) on the Post-2021 Reset—and Why AI-Driven Platforms Win | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[58].title |
| 60 | VYvbbtv55UA | stage-fundraising | FSCA; POPIA (deck/PII masking); POPIA (third-party consent) | The most underrated advice to startup founders from Dave Nangle, founder at  growth investor VEF 💡 | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[59].title |
| 61 | DQ1xc3AP9xg | exit-liquidity | FSCA; POPIA (third-party consent) | Dave Nangle, CEO at VEF: Forget Billion-Dollar IPOs, M&A is the Name of the Exit Game in VC! | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[60].title |
| 62 | 5hVYNB2aGo4 | pitch-deck-craft | POPIA (deck/PII masking) | Why Your Pitch Isn't Working (VCs Reveal What They Really Want) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[61].title |
| 63 | J-xOQq4Zlh4 | stage-fundraising | FSCA; POPIA (third-party consent) | Doug Storf, CEO at payments startup SWAP: How to Raise Money for Your Startup Like a Pro | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[62].title |
| 64 | I5pBRHaQA_0 | bankruptcy-failure | FSCA; POPIA (third-party consent) | Doug Storf, CEO at Payments Infrastructure Startup Swap: Your Funding Round Failed. Now What? | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[63].title |
| 65 | h-wyODf9nUc | pitch-deck-craft | POPIA (deck/PII masking) | Why Your Pitch Deck Gets Deleted (And What to Do Instead) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[64].title |
| 66 | HZvEZpaKQWk | stage-fundraising | FSCA; POPIA (deck/PII masking) | How Founders Actually Find the Right Investor (Not What VCs Tell You) | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[65].title |
| 67 | dYeyltWDlnA | stage-fundraising | FSCA; POPIA (deck/PII masking) | Pitch Deck Masterclass: Ultimate Guide to Investor & Sales Presentations | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[66].title |
| 68 | ESSQ7fiySNA | pitch-deck-craft | POPIA (deck/PII masking) | Pitch Deck Strategy Call with Hwayda Kater | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[67].title |
| 69 | 1qnfRArKk_c | pitch-deck-craft | POPIA (deck/PII masking) | 1. Pitch Deck Framework: What to Include in a Pitch Deck | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[68].title |
| 70 | 0Urk71kEB38 | pitch-deck-craft | POPIA (deck/PII masking) | 2. Pitch Deck Title Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[69].title |
| 71 | _8JpYiHGDF8 | pitch-deck-craft | POPIA (deck/PII masking) | 3. Pitch Deck Executive Summary | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[70].title |
| 72 | ggVtQiKENIA | pitch-deck-craft | POPIA (deck/PII masking) | 4. Pitch Deck Value Statements | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[71].title |
| 73 | l6ukPJTsz78 | pitch-deck-craft | POPIA (deck/PII masking) | 5. Importance of Brand Personality in Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[72].title |
| 74 | 9JzD3RglsI8 | pitch-deck-craft | POPIA (deck/PII masking) | 6. Brand Archetypes in Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[73].title |
| 75 | zaSUT8hqruU | pitch-deck-craft | POPIA (deck/PII masking) | 7. How to Use Differentiators in Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[74].title |
| 76 | zQF-LkpT-b8 | pitch-deck-craft | POPIA (deck/PII masking) | 8. Best Value Statement Framework for Pitch Decks | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[75].title |
| 77 | jLTNwp_oIy4 | pitch-deck-craft | POPIA (deck/PII masking) | 9. Purpose Statements in Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[76].title |
| 78 | vgsZ2L8G4pk | pitch-deck-craft | POPIA (deck/PII masking) | 10. Vision Statement for Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[77].title |
| 79 | _UDCDmmfDVo | pitch-deck-craft | POPIA (deck/PII masking) | 11. Mission Statement for Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[78].title |
| 80 | xWHn_9hSpro | pitch-deck-craft | POPIA (deck/PII masking) | 12. Core Values to Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[79].title |
| 81 | VPSsS4A5WIQ | pitch-deck-craft | POPIA (deck/PII masking) | 13. Pitch Deck Title Slide Tips | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[80].title |
| 82 | uCOshmEOq5U | pitch-deck-craft | POPIA (deck/PII masking) | 14. Pitch Deck Problem / Opportunity Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[81].title |
| 83 | AkX-ESN7Gdw | pitch-deck-craft | POPIA (deck/PII masking) | 15. How to Design a Pitch Deck Problem Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[82].title |
| 84 | qimLJ0KkWts | pitch-deck-craft | POPIA (deck/PII masking) | 16. Pitch Deck Why Now Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[83].title |
| 85 | 8tlhMzMQymM | diligence-market | FSCA; POPIA (deck/PII masking) | 17. Pitch Deck Target Market Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[84].title |
| 86 | hPs7Ag3L1MY | pitch-deck-craft | POPIA (deck/PII masking) | 18. Pitch Deck Investment Opportunity Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[85].title |
| 87 | wvvzuQUVek0 | pitch-deck-craft | POPIA (deck/PII masking) | 19. Pitch Deck Problem Slide Summary & Tips | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[86].title |
| 88 | r0nXFoVrG6c | pitch-deck-craft | POPIA (deck/PII masking) | 20. Pitch Deck Solution Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[87].title |
| 89 | TpvqwYx4apw | pitch-deck-craft | POPIA (deck/PII masking) | 21. Pitch Deck Solution Slide Examples | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[88].title |
| 90 | t7-yHpJM1z8 | pitch-deck-craft | POPIA (deck/PII masking) | 22. How To Address Multiple Solutions in Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[89].title |
| 91 | dQvRKQzXg8M | pitch-deck-craft | POPIA (deck/PII masking) | 23. Pitch Deck Solutions Slide Tips | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[90].title |
| 92 | 7YzWt-VRs7g | pitch-deck-craft | POPIA (deck/PII masking) | 24. Pitch Deck Business Model Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[91].title |
| 93 | IYQeqSJ-nt0 | pitch-deck-craft | POPIA (deck/PII masking) | 25. Factors That Impact Your Pitch Deck Business Model | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[92].title |
| 94 | ItEP-QMC3d0 | pitch-deck-craft | POPIA (deck/PII masking) | 26. Business Model Canva and How to Use It | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[93].title |
| 95 | LuC-uc1xcHg | stage-fundraising | FSCA; POPIA (deck/PII masking) | 27. Business Model Slide Examples for Investor Pitch Decks | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[94].title |
| 96 | BJc4CIyGD5I | pitch-deck-craft | POPIA (deck/PII masking) | 28. Business Model Slide Examples for Sales Pitch Decks | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[95].title |
| 97 | Q-L8nSUZalQ | pitch-deck-craft | POPIA (deck/PII masking) | 29. Pitch Deck Business Model Slide Tips | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[96].title |
| 98 | cmq79Kfw1Tc | pitch-deck-craft | POPIA (deck/PII masking) | 30. Pitch Deck Traction Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[97].title |
| 99 | NTmKTiYMHCs | pitch-deck-craft | POPIA (deck/PII masking) | 31. Pitch Deck Competition Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[98].title |
| 100 | 7ehk_cFEnTg | pitch-deck-craft | POPIA (deck/PII masking) | 32. Competitive Analysis Slide | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[99].title |
| 101 | cNh5PhSabvI | pitch-deck-craft | POPIA (deck/PII masking) | 33. Competitive Advantage Slide for Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[100].title |
| 102 | 4O2nWZDxrUE | pitch-deck-craft | POPIA (deck/PII masking) | 34. Competitive Approach | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[101].title |
| 103 | PWvc2eoE9G0 | pitch-deck-craft | POPIA (deck/PII masking) | 35. Pitch Deck Competition Slide Summary & Tips | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[102].title |
| 104 | lZGGDNhcGwQ | pitch-deck-craft | POPIA (deck/PII masking) | 36. How To Explain Your Strategy in a Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[103].title |
| 105 | GHLDlBonw-w | pitch-deck-craft | POPIA (deck/PII masking) | 37. Business Plan Strategy in a Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[104].title |
| 106 | Xgxbp9Pk6Lg | growth-gtm | POPIA (deck/PII masking) | 38. How to Create a Go-To-Market Strategy for Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[105].title |
| 107 | 91oxM4iZVlA | growth-gtm | none triggered by title alone | 39. Common Go-To-Market Strategies | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[106].title |
| 108 | npR-iF2ING4 | growth-gtm | POPIA (deck/PII masking) | 40. How to Address Growth Strategy in Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[107].title |
| 109 | 2IxeJbQ8c6g | pitch-deck-craft | POPIA (deck/PII masking) | 41. Pitch Deck Strategy Slide Summary & Tips | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[108].title |
| 110 | 1T9G1hz3q_M | pitch-deck-craft | POPIA (deck/PII masking) | 42. How To Create a Teams Slide for Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[109].title |
| 111 | MrisUWUCCwY | pitch-deck-craft | POPIA (deck/PII masking) | 43. How to Share You Goals & Financial Projections in Your Pitch Deck Story | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[110].title |
| 112 | LfUqkrnxmOc | pitch-deck-craft | POPIA (deck/PII masking) | 44. How to End Your Pitch Deck Presentation | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[111].title |
| 113 | 8lrESYTwkYc | pitch-deck-craft | POPIA (deck/PII masking) | Common Pitch Deck Mistakes and How To Avoid Them | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[112].title |
| 114 | eyBjuPe3Ouc | pitch-deck-craft | POPIA (deck/PII masking) | Top 10 Presentation Slides to Build Instant Business Credibility | NO — human authorisation gate | docs/research/playlists/venture-capital.json#links[113].title |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Finance-tagged titles (stage/instrument/diligence/exit/capital-markets). | ADOPT | INFERRED — FSCA screen mandatory before any public-facing reuse. |
| Interview/podcast and pitch-deck titles. | ADAPT | INFERRED — POPIA mask/consent before any public inference tier. |
| LATAM and "go international" titles (TOVr_FD7RaQ, 1CeBW1pFDns). | ADAPT | INFERRED — cross-border review; CARF relevance only if gaming/money movement is involved (UNKNOWN). |

## Analysis

- `#focus` names term sheets and LP economics (SEEN) — both are money-touching topics requiring the FSCA gate before any shipped service.
- No PII from any video was copied into these dossiers; only public titles and channel labels (SEEN).
- Screen relevance is inferred from titles only; the absence of a flag is not a clearance (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.

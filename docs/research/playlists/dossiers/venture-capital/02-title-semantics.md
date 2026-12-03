# RND-02 — Title Semantics (one title at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Extract title tokens, claims, named entities and framing; never infer video content from a title. |
| Inputs | `links[i].title` in `docs/research/playlists/venture-capital.json`. |
| Outputs | `02-title-semantics.md`, ledger claim `title-semantics` per link. |
| Owning council | RND-02 title semantics → research-ops. |
| Evidence class | SEEN (verbatim title), INFERRED (token counts, tags, framing). |
| Cross-reference | RND-06 taxonomy, RND-07 sequence, RND-09 artifact hunt. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — title tokens, claims, named entities and framing for one link..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Token count = whitespace split of verbatim title; named entities = capitalised sequences; tag = first matching named rule from RULES. All INFERRED..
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
- Title text is a publisher-controlled label, not evidence of delivered content (LIMITATION).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Speaker claims asserted by titles (e.g. "REAL Traction Metrics", "90% of LATAM founders") are UNKNOWN; resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.

### Title-level rows — 114 links

| # | videoId | title (verbatim) | tokens | capitalised sequences (INFERRED) | primary tag | all tags | framing | class | citation |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 8OCjwBkMJ_E | Raising money for a startup \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 17 | Raising Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics;stage-fundraising | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[0].title |
| 2 | -hJj5NpWUXQ | Getting a seed round from a VC \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 19 | Getting VC Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics;stage-fundraising;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[1].title |
| 3 | m28RAgUySGQ | Going back to the till: Series B \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 19 | Going Series Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics;stage-fundraising | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[2].title |
| 4 | ywOr4OYqXOs | An IPO \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 14 | An IPO Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics;exit-liquidity | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[3].title |
| 5 | opEy6iN9kqc | More on IPOs \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 15 | More IPOs Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics;exit-liquidity | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[4].title |
| 6 | yQtUyBrRBx4 | Equity vs. debt \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 15 | Equity Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[5].title |
| 7 | rs1md3e4aYU | Bonds vs. stocks \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 15 | Bonds Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[6].title |
| 8 | -oW4M3vpuRM | Chapter 7: Bankruptcy liquidation \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 16 | Chapter Bankruptcy Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics;bankruptcy-failure | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[7].title |
| 9 | mxVWyzzMOXM | Chapter 11: Bankruptcy restructuring \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | 16 | Chapter Bankruptcy Stocks Finance Capital Markets Khan Academy | capital-markets-basics | capital-markets-basics;bankruptcy-failure | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[8].title |
| 10 | -HOKObVbKcQ | 1. Iterating Your Product and Market Strategy | 7 | Iterating Your Product Market Strategy | growth-gtm | growth-gtm | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[9].title |
| 11 | ih7FXVFvlRM | 2. Funding Your Startup | 4 | Funding Your Startup | stage-fundraising | stage-fundraising;vc-economics | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[10].title |
| 12 | epwmaMeHLpg | 3. Making the Team Work: Executives, Board, and Partners | 9 | Making Team Work Executives Board Partners | team-governance | team-governance | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[11].title |
| 13 | vHM9uYjUCzc | 4. Paying Attention to Details: It's All in the Details | 10 | Paying Attention Details It All Details | other-unclassified |  | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[12].title |
| 14 | cUmafE1lZgQ | 5. Taking it to the Next Level | 7 | Taking Next Level | other-unclassified |  | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[13].title |
| 15 | 1CeBW1pFDns | 6. Doubling Down on Success: Go International or Get Acquired? | 10 | Doubling Down Success Go International Get Acquired | exit-liquidity | exit-liquidity;growth-gtm | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[14].title |
| 16 | BXToy8J7Bgk | Entrepreneurship Through the Lens of Venture Capital \| Course Introduction | 10 | Entrepreneurship Through Lens Venture Capital Course Introduction | vc-economics | vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[15].title |
| 17 | t0S55wvPJ9Y | Entrepreneurship Through the Lens of Venture Capital \| Starting | 9 | Entrepreneurship Through Lens Venture Capital Starting | vc-economics | vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[16].title |
| 18 | llnb30QEw_c | Entrepreneurship Through the Lens of Venture Capital \| Seed Fund | 10 | Entrepreneurship Through Lens Venture Capital Seed Fund | stage-fundraising | stage-fundraising;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[17].title |
| 19 | Ym4bCmbQrFk | The Ultimate Guide to Raising Venture Capital: Startup Funding Process Step by Step | 13 | The Ultimate Guide Raising Venture Capital Startup Funding Process Step Step | stage-fundraising | stage-fundraising;vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[18].title |
| 20 | nNWbtNfFV8A | The Ultimate Guide to Pitching your Startup (Pitch Decks, VC Meetings, Due Diligence) | 13 | The Ultimate Guide Pitching Startup Pitch Decks VC Meetings Due Diligence | diligence-market | diligence-market;pitch-deck-craft;vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[19].title |
| 21 | ToDsGHOke10 | How to Raise Venture Capital in the 2023 Downturn | 9 | How Raise Venture Capital Downturn | bankruptcy-failure | bankruptcy-failure;stage-fundraising;vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[20].title |
| 22 | fIq7VtnNNQc | Why Everyone Gets TAM Market Sizing WRONG: Total Addressable Market Explained by a VC | 14 | Why Everyone Gets TAM Market Sizing WRONG Total Addressable Market Explained VC | diligence-market | diligence-market;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[21].title |
| 23 | j7tzgH5ushk | VC Reveals REAL Traction Metrics you need to Raise Venture Capital | 11 | VC Reveals REAL Traction Metrics Raise Venture Capital | diligence-market | diligence-market;stage-fundraising;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[22].title |
| 24 | -jIn0PyR1R0 | Startup Funding Deal Terms: SAFEs, Convertible Notes, Equity Financings | 9 | Startup Funding Deal Terms SAFEs Convertible Notes Equity Financings | instrument-valuation | instrument-valuation;stage-fundraising;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[23].title |
| 25 | mZnfLhpaYzU | How Much Do Startup Founders ACTUALLY Make? | 7 | How Much Do Startup Founders ACTUALLY Make | team-governance | team-governance;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[24].title |
| 26 | C8EIhZXHyTk | The Ultimate Guide to Venture Capital Explained by a VC | 10 | The Ultimate Guide Venture Capital Explained VC | vc-economics | vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[25].title |
| 27 | iSzye4uiMrc | What it's ACTUALLY like being a Venture Capitalist | 8 | What ACTUALLY Venture Capitalist | vc-economics | vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[26].title |
| 28 | T9fsEoXgJks | How to Find The Next Google: Ultimate Guide to the Venture Capital Diligence Process | 14 | How Find The Next Google Ultimate Guide Venture Capital Diligence Process | diligence-market | diligence-market;vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[27].title |
| 29 | RbR0RA7ur3w | Startup Founders: Here's How to Survive and THRIVE in the Tech Crash | 12 | Startup Founders Here How Survive THRIVE Tech Crash | bankruptcy-failure | bankruptcy-failure;team-governance | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[28].title |
| 30 | Rwb1GRLM23g | Dying Young: The Dark Side of Being a Founder | 9 | Dying Young The Dark Side Being Founder | bankruptcy-failure | bankruptcy-failure;team-governance | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[29].title |
| 31 | 3vP80NDP7N0 | Silicon Valley VC Teaches Startup Fundraising Masterclass \| Trailer | 9 | Silicon Valley VC Teaches Startup Fundraising Masterclass Trailer | stage-fundraising | stage-fundraising;vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[30].title |
| 32 | KlawGCDqTWw | The Next BILLION Dollar Business to Start with ChatGPT | 9 | The Next BILLION Dollar Business Start ChatGPT | ai-opportunity | ai-opportunity | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[31].title |
| 33 | IvSQreKGeAM | Why does everyone hate VCs? | 5 | Why VCs | vc-economics | vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[32].title |
| 34 | Q1AoNzosCzU | Introducing: Startup Fundraising 101 | 4 | Introducing Startup Fundraising | stage-fundraising | stage-fundraising;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[33].title |
| 35 | jcjUS-D62Ls | Course overview | 2 | Course | other-unclassified |  | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[34].title |
| 36 | h3haxLH9zxk | Bootstrapping + Friends and Family | 5 | Bootstrapping Friends Family | stage-fundraising | stage-fundraising | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[35].title |
| 37 | SJFATi91ig8 | Finding Product-Market Fit | 3 | Finding Product-Market Fit | growth-gtm | growth-gtm | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[36].title |
| 38 | Sgn5GPFF3m0 | Angel Investors | 2 | Angel Investors | stage-fundraising | stage-fundraising;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[37].title |
| 39 | HrmunEW16Lc | Accelerators | 1 | Accelerators | stage-fundraising | stage-fundraising | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[38].title |
| 40 | B8KG9tW6Nsk | Seed funding | 2 | Seed | stage-fundraising | stage-fundraising;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[39].title |
| 41 | 5hPPFnKONh8 | When and how much to raise | 6 | When | stage-fundraising | stage-fundraising | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[40].title |
| 42 | QNoBOU82J3w | SAFEs, discounts, and valuation caps | 5 | SAFEs | instrument-valuation | instrument-valuation | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[41].title |
| 43 | 5vaXt-Awuq4 | How dilution works | 3 | How | instrument-valuation | instrument-valuation | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[42].title |
| 44 | 6r3RpEFWvYc | Pre-money and post-money valuations | 4 | Pre-money | instrument-valuation | instrument-valuation | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[43].title |
| 45 | T34T1sdZ7mk | Convertible notes | 2 | Convertible | instrument-valuation | instrument-valuation | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[44].title |
| 46 | g0zHq5VkvRI | The pitch deck (part 1) | 5 | The | pitch-deck-craft | pitch-deck-craft | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[45].title |
| 47 | fwe1rmtorAA | The pitch deck (part 2) | 5 | The | pitch-deck-craft | pitch-deck-craft | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[46].title |
| 48 | YB1yMHediro | The pitch deck (part 3) | 5 | The | pitch-deck-craft | pitch-deck-craft | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[47].title |
| 49 | 2gyS7M5Pkx0 | The fundraising process: Meetings, pitches, and follow-ups | 7 | The Meetings | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[48].title |
| 50 | u3Ng1tLxleo | Bringing on VCs, and converting SAFEs | 6 | Bringing VCs SAFEs | instrument-valuation | instrument-valuation;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[49].title |
| 51 | 3Z3yk7b0TeM | Term sheets, dilution, and pro formas | 6 | Term | instrument-valuation | instrument-valuation | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[50].title |
| 52 | XJh5FN5P9IE | What happens at a startup accelerator demo day? #startupfunding #startuppitch | 10 | What | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[51].title |
| 53 | QPrDufeDAKE | How you handle a “no” from investors can shape your next “yes” #investorrelations #startupcapital | 14 | How | stage-fundraising | stage-fundraising;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[52].title |
| 54 | pvtn1cZ_OoE | Investor Said No? Here's How to Keep That Door Open #InvestorRelations #StartupFunding #FounderTips | 13 | Investor Said No Here How Keep That Door Open InvestorRelations StartupFunding FounderTips | stage-fundraising | stage-fundraising;team-governance;vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[53].title |
| 55 | G8JWbcPb0p8 | Brian Requarth Got Rejection \| Olga Maslikhova \| The J Curve Podcast #investment #startup #watchnow | 15 | Brian Requarth Got Rejection Olga Maslikhova The Curve Podcast | bankruptcy-failure | bankruptcy-failure;podcast-interview | interview | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[54].title |
| 56 | TBv8_pakhrE | What Separates The Top 1% Of Founders | 7 | What Separates The Top Of Founders | team-governance | team-governance | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[55].title |
| 57 | TOVr_FD7RaQ | The Real Reason 90% of LATAM Startup Founders Can't Raise VC Money (Exclusive Breakdown) | 14 | The Real Reason LATAM Startup Founders Can Raise VC Money Exclusive Breakdown | diligence-market | diligence-market;stage-fundraising;team-governance;podcast-interview;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[56].title |
| 58 | IGXEg6XX6-0 | 108 VC meetings in 90 days. That's how we closed our Series B \| Dr. Vitor Asseituno | 17 | VC That Series Dr Vitor Asseituno | stage-fundraising | stage-fundraising;podcast-interview;vc-economics | interview | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[57].title |
| 59 | vj3tzGnH2CY | Mike Packer (QED) on the Post-2021 Reset—and Why AI-Driven Platforms Win | 11 | Mike Packer QED Post-2021 Reset Why AI-Driven Platforms Win | ai-opportunity | ai-opportunity;podcast-interview | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[58].title |
| 60 | VYvbbtv55UA | The most underrated advice to startup founders from Dave Nangle, founder at  growth investor VEF 💡 | 16 | The Dave Nangle VEF | stage-fundraising | stage-fundraising;team-governance;podcast-interview;vc-economics | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[59].title |
| 61 | DQ1xc3AP9xg | Dave Nangle, CEO at VEF: Forget Billion-Dollar IPOs, M&A is the Name of the Exit Game in VC! | 18 | Dave Nangle CEO VEF Forget Billion-Dollar IPOs Name Exit Game VC | exit-liquidity | exit-liquidity;podcast-interview;vc-economics | interview | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[60].title |
| 62 | 5hVYNB2aGo4 | Why Your Pitch Isn't Working (VCs Reveal What They Really Want) | 11 | Why Your Pitch Isn Working VCs Reveal What They Really Want | pitch-deck-craft | pitch-deck-craft;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[61].title |
| 63 | J-xOQq4Zlh4 | Doug Storf, CEO at payments startup SWAP: How to Raise Money for Your Startup Like a Pro | 17 | Doug Storf CEO SWAP How Raise Money Your Startup Like Pro | stage-fundraising | stage-fundraising;podcast-interview | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[62].title |
| 64 | I5pBRHaQA_0 | Doug Storf, CEO at Payments Infrastructure Startup Swap: Your Funding Round Failed. Now What? | 14 | Doug Storf CEO Payments Infrastructure Startup Swap Your Funding Round Failed Now | bankruptcy-failure | bankruptcy-failure;stage-fundraising;podcast-interview;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[63].title |
| 65 | h-wyODf9nUc | Why Your Pitch Deck Gets Deleted (And What to Do Instead) | 11 | Why Your Pitch Deck Gets Deleted And What Do Instead | pitch-deck-craft | pitch-deck-craft | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[64].title |
| 66 | HZvEZpaKQWk | How Founders Actually Find the Right Investor (Not What VCs Tell You) | 12 | How Founders Actually Find Right Investor Not What VCs Tell You | stage-fundraising | stage-fundraising;team-governance;vc-economics | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[65].title |
| 67 | dYeyltWDlnA | Pitch Deck Masterclass: Ultimate Guide to Investor & Sales Presentations | 10 | Pitch Deck Masterclass Ultimate Guide Investor Sales Presentations | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[66].title |
| 68 | ESSQ7fiySNA | Pitch Deck Strategy Call with Hwayda Kater | 7 | Pitch Deck Strategy Call Hwayda Kater | pitch-deck-craft | pitch-deck-craft | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[67].title |
| 69 | 1qnfRArKk_c | 1. Pitch Deck Framework: What to Include in a Pitch Deck | 11 | Pitch Deck Framework What Include Pitch Deck | pitch-deck-craft | pitch-deck-craft | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[68].title |
| 70 | 0Urk71kEB38 | 2. Pitch Deck Title Slide | 5 | Pitch Deck Title Slide | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[69].title |
| 71 | _8JpYiHGDF8 | 3. Pitch Deck Executive Summary | 5 | Pitch Deck Executive Summary | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[70].title |
| 72 | ggVtQiKENIA | 4. Pitch Deck Value Statements | 5 | Pitch Deck Value Statements | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[71].title |
| 73 | l6ukPJTsz78 | 5. Importance of Brand Personality in Your Pitch Deck Story | 10 | Importance Brand Personality Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[72].title |
| 74 | 9JzD3RglsI8 | 6. Brand Archetypes in Your Pitch Deck Story | 8 | Brand Archetypes Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[73].title |
| 75 | zaSUT8hqruU | 7. How to Use Differentiators in Your Pitch Deck Story | 10 | How Use Differentiators Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[74].title |
| 76 | zQF-LkpT-b8 | 8. Best Value Statement Framework for Pitch Decks | 8 | Best Value Statement Framework Pitch Decks | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[75].title |
| 77 | jLTNwp_oIy4 | 9. Purpose Statements in Your Pitch Deck Story | 8 | Purpose Statements Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[76].title |
| 78 | vgsZ2L8G4pk | 10. Vision Statement for Your Pitch Deck Story | 8 | Vision Statement Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[77].title |
| 79 | _UDCDmmfDVo | 11. Mission Statement for Your Pitch Deck Story | 8 | Mission Statement Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[78].title |
| 80 | xWHn_9hSpro | 12. Core Values to Your Pitch Deck Story | 8 | Core Values Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[79].title |
| 81 | VPSsS4A5WIQ | 13. Pitch Deck Title Slide Tips | 6 | Pitch Deck Title Slide Tips | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[80].title |
| 82 | uCOshmEOq5U | 14. Pitch Deck Problem / Opportunity Slide | 7 | Pitch Deck Problem Opportunity Slide | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[81].title |
| 83 | AkX-ESN7Gdw | 15. How to Design a Pitch Deck Problem Slide | 9 | How Design Pitch Deck Problem Slide | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[82].title |
| 84 | qimLJ0KkWts | 16. Pitch Deck Why Now Slide | 6 | Pitch Deck Why Now Slide | pitch-deck-craft | pitch-deck-craft | claim/contrarian | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[83].title |
| 85 | 8tlhMzMQymM | 17. Pitch Deck Target Market Slide | 6 | Pitch Deck Target Market Slide | diligence-market | diligence-market;pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[84].title |
| 86 | hPs7Ag3L1MY | 18. Pitch Deck Investment Opportunity Story | 6 | Pitch Deck Investment Opportunity Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[85].title |
| 87 | wvvzuQUVek0 | 19. Pitch Deck Problem Slide Summary & Tips | 8 | Pitch Deck Problem Slide Summary Tips | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[86].title |
| 88 | r0nXFoVrG6c | 20. Pitch Deck Solution Slide | 5 | Pitch Deck Solution Slide | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[87].title |
| 89 | TpvqwYx4apw | 21. Pitch Deck Solution Slide Examples | 6 | Pitch Deck Solution Slide Examples | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[88].title |
| 90 | t7-yHpJM1z8 | 22. How To Address Multiple Solutions in Your Pitch Deck Story | 11 | How To Address Multiple Solutions Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[89].title |
| 91 | dQvRKQzXg8M | 23. Pitch Deck Solutions Slide Tips | 6 | Pitch Deck Solutions Slide Tips | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[90].title |
| 92 | 7YzWt-VRs7g | 24. Pitch Deck Business Model Slide | 6 | Pitch Deck Business Model Slide | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[91].title |
| 93 | IYQeqSJ-nt0 | 25. Factors That Impact Your Pitch Deck Business Model | 9 | Factors That Impact Your Pitch Deck Business Model | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[92].title |
| 94 | ItEP-QMC3d0 | 26. Business Model Canva and How to Use It | 9 | Business Model Canva How Use It | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[93].title |
| 95 | LuC-uc1xcHg | 27. Business Model Slide Examples for Investor Pitch Decks | 9 | Business Model Slide Examples Investor Pitch Decks | stage-fundraising | stage-fundraising;pitch-deck-craft;vc-economics | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[94].title |
| 96 | BJc4CIyGD5I | 28. Business Model Slide Examples for Sales Pitch Decks | 9 | Business Model Slide Examples Sales Pitch Decks | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[95].title |
| 97 | Q-L8nSUZalQ | 29. Pitch Deck Business Model Slide Tips | 7 | Pitch Deck Business Model Slide Tips | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[96].title |
| 98 | cmq79Kfw1Tc | 30. Pitch Deck Traction Slide | 5 | Pitch Deck Traction Slide | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[97].title |
| 99 | NTmKTiYMHCs | 31. Pitch Deck Competition Slide | 5 | Pitch Deck Competition Slide | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[98].title |
| 100 | 7ehk_cFEnTg | 32. Competitive Analysis Slide | 4 | Competitive Analysis Slide | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[99].title |
| 101 | cNh5PhSabvI | 33. Competitive Advantage Slide for Your Pitch Deck Story | 9 | Competitive Advantage Slide Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[100].title |
| 102 | 4O2nWZDxrUE | 34. Competitive Approach | 3 | Competitive Approach | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[101].title |
| 103 | PWvc2eoE9G0 | 35. Pitch Deck Competition Slide Summary & Tips | 8 | Pitch Deck Competition Slide Summary Tips | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[102].title |
| 104 | lZGGDNhcGwQ | 36. How To Explain Your Strategy in a Pitch Deck Story | 11 | How To Explain Your Strategy Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[103].title |
| 105 | GHLDlBonw-w | 37. Business Plan Strategy in a Pitch Deck Story | 9 | Business Plan Strategy Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[104].title |
| 106 | Xgxbp9Pk6Lg | 38. How to Create a Go-To-Market Strategy for Your Pitch Deck Story | 12 | How Create Go-To-Market Strategy Your Pitch Deck Story | growth-gtm | growth-gtm;pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[105].title |
| 107 | 91oxM4iZVlA | 39. Common Go-To-Market Strategies | 4 | Common Go-To-Market Strategies | growth-gtm | growth-gtm | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[106].title |
| 108 | npR-iF2ING4 | 40. How to Address Growth Strategy in Your Pitch Deck Story | 11 | How Address Growth Strategy Your Pitch Deck Story | growth-gtm | growth-gtm;pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[107].title |
| 109 | 2IxeJbQ8c6g | 41. Pitch Deck Strategy Slide Summary & Tips | 8 | Pitch Deck Strategy Slide Summary Tips | pitch-deck-craft | pitch-deck-craft | numbered lecture | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[108].title |
| 110 | 1T9G1hz3q_M | 42. How To Create a Teams Slide for Your Pitch Deck Story | 12 | How To Create Teams Slide Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft;team-governance | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[109].title |
| 111 | MrisUWUCCwY | 43. How to Share You Goals & Financial Projections in Your Pitch Deck Story | 14 | How Share You Goals Financial Projections Your Pitch Deck Story | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[110].title |
| 112 | LfUqkrnxmOc | 44. How to End Your Pitch Deck Presentation | 8 | How End Your Pitch Deck Presentation | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[111].title |
| 113 | 8lrESYTwkYc | Common Pitch Deck Mistakes and How To Avoid Them | 9 | Common Pitch Deck Mistakes How To Avoid Them | pitch-deck-craft | pitch-deck-craft | instructional | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[112].title |
| 114 | eyBjuPe3Ouc | Top 10 Presentation Slides to Build Instant Business Credibility | 9 | Top Presentation Slides Build Instant Business Credibility | pitch-deck-craft | pitch-deck-craft | descriptive | SEEN title / INFERRED derivation | docs/research/playlists/venture-capital.json#links[113].title |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Titles with "Ultimate Guide"/"Masterclass" framing (e.g. Ym4bCmbQrFk, nNWbtNfFV8A, dYeyltWDlnA). | ADAPT | INFERRED — strong didactic promise; content UNKNOWN, verify before adopting. |
| Contrarian numeric claims ("90% of LATAM…", "REAL Traction Metrics"). | AVOID | INFERRED — unverifiable claim framing; see VC-C08. |
| Numbered Stanford/Magnas lecture sequences. | ADOPT | INFERRED from title numbering + SEEN channel; content UNKNOWN. |

## Analysis

- 27 pipe-separated title segments occur across the 9 Khan Academy titles (SEEN; `" | "` is a literal title delimiter, escaped in all tables).
- Numbered lecture titles span 1–6 (Stanford), 1–44 (Magnas Media, with unnumbered tail videos), and are absent on Carta/Wayne Hu/J Curve (SEEN + INFERRED).
- Named entities recovered from titles only: Khan Academy, Stanford, Carta, Wayne Hu, The J Curve Podcast, Magnas Media, ChatGPT, LATAM, Google, Series B, SAFE, QED, VEF, SWAP (INFERRED from capitalised sequences).
- No title alone establishes the truth of a claim (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.

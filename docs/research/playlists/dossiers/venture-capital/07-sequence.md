# RND-07 — Curriculum Sequencer (one prerequisite edge at a time)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** venture-capital · **Owner:** SpaceX-style RnD squad (RND-01…RND-20, captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim cites a source path and field.
**Canonical status:** Derived UnConsolidated dossier. Source of truth = `docs/research/playlists/venture-capital.json`; physical workspace evidence overrides stale claims.
**Scope guard:** Writes confined to `docs/research/playlists/dossiers/venture-capital/`. No commit, merge, push or branch change.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Recover lecture order, prerequisite chains and gaps from `index` and titles. |
| Inputs | `links[i].index`, `links[i].sourcePlaylistId`, `links[i].title` in `docs/research/playlists/venture-capital.json`. |
| Outputs | `07-sequence.md`, sequence ledger claims. |
| Owning council | RND-07 curriculum sequencing → research-ops / education council. |
| Evidence class | SEEN (order), INFERRED (role and prerequisite edges). |
| Cross-reference | RND-06 taxonomy, RND-12 cost, RND-18 optimisation. |

## Numbered process log

1. `LOAD` — `node -e "const d=require('./docs/research/playlists/venture-capital.json');console.log(d.links.length,d.playlists.length)"` → `114 6` (SEEN).
2. `VERIFY` — `command -v yt-dlp ffmpeg` → both MISSING (LIMITATION); `command -v node curl jq` → FOUND (SEEN).
3. `VERIFY` — `curl -s -o /tmp/kilo2/cap_check.txt -w "%{http_code} %{size_download}" "https://www.youtube.com/api/timedtext?v=8OCjwBkMJ_E&lang=en&kind=asr"` → `200 0` (SEEN/LIMITATION).
4. `DECLARE_FOCUS` — position and role of one link within its playlist..
5. `EXTRACT` — copy the focus field(s) verbatim from `links[i]`; no field is filled by guess (SEEN).
6. `CLASSIFY` — Role assigned by title cues (intro/overview/starting → framing; numbered → sequential lecture; how-to → craft). INFERRED..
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
- `index` restarts at 1 in each playlist; global `links` order is not the curriculum order (SEEN; VC-C04).

### Unknowns

- In-video content for all 114 links. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims.
- Visual motif of thumbnails not inspected unless individually cited as opened (UNKNOWN).
- Actual lecture dependency is UNKNOWN; resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp (and the required credentials or an official transcript), then re-grade in-video claims. then compare transcripts.

### Curriculum rows — 114 links in playlist order

| global # | playlistId | index | videoId | title | role (INFERRED) | primary tag | duration | prerequisite guess (INFERRED) | citation |
|---|---|---|---|---|---|---|---|---|---|
| 1 | PLCADCB4565CFACEBF | 1 | 8OCjwBkMJ_E | Raising money for a startup \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | playlist entry point (INFERRED) | docs/research/playlists/venture-capital.json#links[0].index |
| 2 | PLCADCB4565CFACEBF | 2 | -hJj5NpWUXQ | Getting a seed round from a VC \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[1].index |
| 3 | PLCADCB4565CFACEBF | 3 | m28RAgUySGQ | Going back to the till: Series B \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[2].index |
| 4 | PLCADCB4565CFACEBF | 4 | ywOr4OYqXOs | An IPO \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[3].index |
| 5 | PLCADCB4565CFACEBF | 5 | opEy6iN9kqc | More on IPOs \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[4].index |
| 6 | PLCADCB4565CFACEBF | 6 | yQtUyBrRBx4 | Equity vs. debt \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[5].index |
| 7 | PLCADCB4565CFACEBF | 7 | rs1md3e4aYU | Bonds vs. stocks \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[6].index |
| 8 | PLCADCB4565CFACEBF | 8 | -oW4M3vpuRM | Chapter 7: Bankruptcy liquidation \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[7].index |
| 9 | PLCADCB4565CFACEBF | 9 | mxVWyzzMOXM | Chapter 11: Bankruptcy restructuring \| Stocks and bonds \| Finance & Capital Markets \| Khan Academy | standalone | capital-markets-basics | — | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[8].index |
| 10 | PLD4B36B6CAFD3E907 | 1 | -HOKObVbKcQ | 1. Iterating Your Product and Market Strategy | numbered lecture | growth-gtm | 51:50 | playlist entry point (INFERRED) | docs/research/playlists/venture-capital.json#links[9].index |
| 11 | PLD4B36B6CAFD3E907 | 2 | ih7FXVFvlRM | 2. Funding Your Startup | numbered lecture | stage-fundraising | 57:20 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[10].index |
| 12 | PLD4B36B6CAFD3E907 | 3 | epwmaMeHLpg | 3. Making the Team Work: Executives, Board, and Partners | numbered lecture | team-governance | 1:02:01 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[11].index |
| 13 | PLD4B36B6CAFD3E907 | 4 | vHM9uYjUCzc | 4. Paying Attention to Details: It's All in the Details | numbered lecture | other-unclassified | 58:17 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[12].index |
| 14 | PLD4B36B6CAFD3E907 | 5 | cUmafE1lZgQ | 5. Taking it to the Next Level | numbered lecture | other-unclassified | 44:32 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[13].index |
| 15 | PLD4B36B6CAFD3E907 | 6 | 1CeBW1pFDns | 6. Doubling Down on Success: Go International or Get Acquired? | numbered lecture | exit-liquidity | 1:07:13 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[14].index |
| 16 | PLD4B36B6CAFD3E907 | 7 | BXToy8J7Bgk | Entrepreneurship Through the Lens of Venture Capital \| Course Introduction | framing | vc-economics | 1:17:08 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[15].index |
| 17 | PLD4B36B6CAFD3E907 | 8 | t0S55wvPJ9Y | Entrepreneurship Through the Lens of Venture Capital \| Starting | framing | vc-economics | 56:24 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[16].index |
| 18 | PLD4B36B6CAFD3E907 | 9 | llnb30QEw_c | Entrepreneurship Through the Lens of Venture Capital \| Seed Fund | standalone | stage-fundraising | 53:53 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[17].index |
| 19 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 1 | Ym4bCmbQrFk | The Ultimate Guide to Raising Venture Capital: Startup Funding Process Step by Step | craft/how-to | stage-fundraising | 12:17 | playlist entry point (INFERRED) | docs/research/playlists/venture-capital.json#links[18].index |
| 20 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 2 | nNWbtNfFV8A | The Ultimate Guide to Pitching your Startup (Pitch Decks, VC Meetings, Due Diligence) | craft/how-to | diligence-market | 14:10 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[19].index |
| 21 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 3 | ToDsGHOke10 | How to Raise Venture Capital in the 2023 Downturn | craft/how-to | bankruptcy-failure | 6:30 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[20].index |
| 22 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 4 | fIq7VtnNNQc | Why Everyone Gets TAM Market Sizing WRONG: Total Addressable Market Explained by a VC | standalone | diligence-market | 10:03 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[21].index |
| 23 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 5 | j7tzgH5ushk | VC Reveals REAL Traction Metrics you need to Raise Venture Capital | standalone | diligence-market | 12:13 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[22].index |
| 24 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 6 | -jIn0PyR1R0 | Startup Funding Deal Terms: SAFEs, Convertible Notes, Equity Financings | standalone | instrument-valuation | 12:58 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[23].index |
| 25 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 7 | mZnfLhpaYzU | How Much Do Startup Founders ACTUALLY Make? | standalone | team-governance | 6:03 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[24].index |
| 26 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 8 | C8EIhZXHyTk | The Ultimate Guide to Venture Capital Explained by a VC | craft/how-to | vc-economics | 13:35 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[25].index |
| 27 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 9 | iSzye4uiMrc | What it's ACTUALLY like being a Venture Capitalist | standalone | vc-economics | 9:30 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[26].index |
| 28 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 10 | T9fsEoXgJks | How to Find The Next Google: Ultimate Guide to the Venture Capital Diligence Process | craft/how-to | diligence-market | 19:24 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[27].index |
| 29 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 11 | RbR0RA7ur3w | Startup Founders: Here's How to Survive and THRIVE in the Tech Crash | craft/how-to | bankruptcy-failure | 12:05 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[28].index |
| 30 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 12 | Rwb1GRLM23g | Dying Young: The Dark Side of Being a Founder | standalone | bankruptcy-failure | 5:01 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[29].index |
| 31 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 13 | 3vP80NDP7N0 | Silicon Valley VC Teaches Startup Fundraising Masterclass \| Trailer | standalone | stage-fundraising | 1:12 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[30].index |
| 32 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 14 | KlawGCDqTWw | The Next BILLION Dollar Business to Start with ChatGPT | standalone | ai-opportunity | 13:15 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[31].index |
| 33 | PLK3-k-Wt4nyj1AJFtGRuAcjAhmWMALhLB | 15 | IvSQreKGeAM | Why does everyone hate VCs? | standalone | vc-economics | 7:47 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[32].index |
| 34 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 1 | Q1AoNzosCzU | Introducing: Startup Fundraising 101 | framing | stage-fundraising | 1:06 | playlist entry point (INFERRED) | docs/research/playlists/venture-capital.json#links[33].index |
| 35 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 2 | jcjUS-D62Ls | Course overview | framing | other-unclassified | 6:04 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[34].index |
| 36 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 3 | h3haxLH9zxk | Bootstrapping + Friends and Family | standalone | stage-fundraising | 9:52 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[35].index |
| 37 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 4 | SJFATi91ig8 | Finding Product-Market Fit | standalone | growth-gtm | 3:43 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[36].index |
| 38 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 5 | Sgn5GPFF3m0 | Angel Investors | standalone | stage-fundraising | 6:32 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[37].index |
| 39 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 6 | HrmunEW16Lc | Accelerators | standalone | stage-fundraising | 5:14 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[38].index |
| 40 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 7 | B8KG9tW6Nsk | Seed funding | standalone | stage-fundraising | 3:49 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[39].index |
| 41 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 8 | 5hPPFnKONh8 | When and how much to raise | standalone | stage-fundraising | 11:55 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[40].index |
| 42 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 9 | QNoBOU82J3w | SAFEs, discounts, and valuation caps | standalone | instrument-valuation | 11:38 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[41].index |
| 43 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 10 | 5vaXt-Awuq4 | How dilution works | standalone | instrument-valuation | 2:47 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[42].index |
| 44 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 11 | 6r3RpEFWvYc | Pre-money and post-money valuations | standalone | instrument-valuation | 12:56 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[43].index |
| 45 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 12 | T34T1sdZ7mk | Convertible notes | standalone | instrument-valuation | 3:48 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[44].index |
| 46 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 13 | g0zHq5VkvRI | The pitch deck (part 1) | standalone | pitch-deck-craft | 6:17 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[45].index |
| 47 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 14 | fwe1rmtorAA | The pitch deck (part 2) | standalone | pitch-deck-craft | 4:16 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[46].index |
| 48 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 15 | YB1yMHediro | The pitch deck (part 3) | standalone | pitch-deck-craft | 4:11 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[47].index |
| 49 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 16 | 2gyS7M5Pkx0 | The fundraising process: Meetings, pitches, and follow-ups | standalone | stage-fundraising | 13:45 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[48].index |
| 50 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 17 | u3Ng1tLxleo | Bringing on VCs, and converting SAFEs | standalone | instrument-valuation | 11:55 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[49].index |
| 51 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 18 | 3Z3yk7b0TeM | Term sheets, dilution, and pro formas | standalone | instrument-valuation | 9:55 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[50].index |
| 52 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 19 | XJh5FN5P9IE | What happens at a startup accelerator demo day? #startupfunding #startuppitch | standalone | stage-fundraising | 0:21 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[51].index |
| 53 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 20 | QPrDufeDAKE | How you handle a “no” from investors can shape your next “yes” #investorrelations #startupcapital | standalone | stage-fundraising | 0:59 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[52].index |
| 54 | PLQkiYvUCwsTFzZ6JTaqbCKyxyEkrNjgYQ | 21 | pvtn1cZ_OoE | Investor Said No? Here's How to Keep That Door Open #InvestorRelations #StartupFunding #FounderTips | craft/how-to | stage-fundraising | 0:59 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[53].index |
| 55 | PLGM8lvS6OQe0 | 1 | G8JWbcPb0p8 | Brian Requarth Got Rejection \| Olga Maslikhova \| The J Curve Podcast #investment #startup #watchnow | case/interview | bankruptcy-failure | 6:21 | playlist entry point (INFERRED) | docs/research/playlists/venture-capital.json#links[54].index |
| 56 | PLGM8lvS6OQe0 | 2 | TBv8_pakhrE | What Separates The Top 1% Of Founders | standalone | team-governance | 1:12:58 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[55].index |
| 57 | PLGM8lvS6OQe0 | 3 | TOVr_FD7RaQ | The Real Reason 90% of LATAM Startup Founders Can't Raise VC Money (Exclusive Breakdown) | standalone | diligence-market | 31:52 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[56].index |
| 58 | PLGM8lvS6OQe0 | 4 | IGXEg6XX6-0 | 108 VC meetings in 90 days. That's how we closed our Series B \| Dr. Vitor Asseituno | case/interview | stage-fundraising | 57:52 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[57].index |
| 59 | PLGM8lvS6OQe0 | 5 | vj3tzGnH2CY | Mike Packer (QED) on the Post-2021 Reset—and Why AI-Driven Platforms Win | standalone | ai-opportunity | 30:20 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[58].index |
| 60 | PLGM8lvS6OQe0 | 6 | VYvbbtv55UA | The most underrated advice to startup founders from Dave Nangle, founder at  growth investor VEF 💡 | standalone | stage-fundraising | 0:52 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[59].index |
| 61 | PLGM8lvS6OQe0 | 7 | DQ1xc3AP9xg | Dave Nangle, CEO at VEF: Forget Billion-Dollar IPOs, M&A is the Name of the Exit Game in VC! | case/interview | exit-liquidity | 1:05:19 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[60].index |
| 62 | PLGM8lvS6OQe0 | 8 | 5hVYNB2aGo4 | Why Your Pitch Isn't Working (VCs Reveal What They Really Want) | standalone | pitch-deck-craft | 2:33 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[61].index |
| 63 | PLGM8lvS6OQe0 | 9 | J-xOQq4Zlh4 | Doug Storf, CEO at payments startup SWAP: How to Raise Money for Your Startup Like a Pro | craft/how-to | stage-fundraising | 12:05 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[62].index |
| 64 | PLGM8lvS6OQe0 | 10 | I5pBRHaQA_0 | Doug Storf, CEO at Payments Infrastructure Startup Swap: Your Funding Round Failed. Now What? | case/interview | bankruptcy-failure | 1:06:16 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[63].index |
| 65 | PLGM8lvS6OQe0 | 11 | h-wyODf9nUc | Why Your Pitch Deck Gets Deleted (And What to Do Instead) | standalone | pitch-deck-craft | 3:13 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[64].index |
| 66 | PLGM8lvS6OQe0 | 12 | HZvEZpaKQWk | How Founders Actually Find the Right Investor (Not What VCs Tell You) | standalone | stage-fundraising | 2:57 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[65].index |
| 67 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 1 | dYeyltWDlnA | Pitch Deck Masterclass: Ultimate Guide to Investor & Sales Presentations | craft/how-to | stage-fundraising | 8:28:36 | playlist entry point (INFERRED) | docs/research/playlists/venture-capital.json#links[66].index |
| 68 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 2 | ESSQ7fiySNA | Pitch Deck Strategy Call with Hwayda Kater | standalone | pitch-deck-craft | 1:22 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[67].index |
| 69 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 3 | 1qnfRArKk_c | 1. Pitch Deck Framework: What to Include in a Pitch Deck | numbered lecture | pitch-deck-craft | 5:22 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[68].index |
| 70 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 4 | 0Urk71kEB38 | 2. Pitch Deck Title Slide | numbered lecture | pitch-deck-craft | 16:42 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[69].index |
| 71 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 5 | _8JpYiHGDF8 | 3. Pitch Deck Executive Summary | numbered lecture | pitch-deck-craft | 4:15 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[70].index |
| 72 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 6 | ggVtQiKENIA | 4. Pitch Deck Value Statements | numbered lecture | pitch-deck-craft | 12:57 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[71].index |
| 73 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 7 | l6ukPJTsz78 | 5. Importance of Brand Personality in Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 6:18 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[72].index |
| 74 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 8 | 9JzD3RglsI8 | 6. Brand Archetypes in Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 15:36 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[73].index |
| 75 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 9 | zaSUT8hqruU | 7. How to Use Differentiators in Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 5:08 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[74].index |
| 76 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 10 | zQF-LkpT-b8 | 8. Best Value Statement Framework for Pitch Decks | numbered lecture | pitch-deck-craft | 15:52 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[75].index |
| 77 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 11 | jLTNwp_oIy4 | 9. Purpose Statements in Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 9:12 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[76].index |
| 78 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 12 | vgsZ2L8G4pk | 10. Vision Statement for Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 5:23 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[77].index |
| 79 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 13 | _UDCDmmfDVo | 11. Mission Statement for Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 5:37 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[78].index |
| 80 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 14 | xWHn_9hSpro | 12. Core Values to Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 9:01 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[79].index |
| 81 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 15 | VPSsS4A5WIQ | 13. Pitch Deck Title Slide Tips | numbered lecture | pitch-deck-craft | 3:59 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[80].index |
| 82 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 16 | uCOshmEOq5U | 14. Pitch Deck Problem / Opportunity Slide | numbered lecture | pitch-deck-craft | 11:04 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[81].index |
| 83 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 17 | AkX-ESN7Gdw | 15. How to Design a Pitch Deck Problem Slide | numbered lecture | pitch-deck-craft | 15:55 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[82].index |
| 84 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 18 | qimLJ0KkWts | 16. Pitch Deck Why Now Slide | numbered lecture | pitch-deck-craft | 8:11 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[83].index |
| 85 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 19 | 8tlhMzMQymM | 17. Pitch Deck Target Market Slide | numbered lecture | diligence-market | 9:15 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[84].index |
| 86 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 20 | hPs7Ag3L1MY | 18. Pitch Deck Investment Opportunity Story | numbered lecture | pitch-deck-craft | 24:48 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[85].index |
| 87 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 21 | wvvzuQUVek0 | 19. Pitch Deck Problem Slide Summary & Tips | numbered lecture | pitch-deck-craft | 5:02 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[86].index |
| 88 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 22 | r0nXFoVrG6c | 20. Pitch Deck Solution Slide | numbered lecture | pitch-deck-craft | 10:44 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[87].index |
| 89 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 23 | TpvqwYx4apw | 21. Pitch Deck Solution Slide Examples | numbered lecture | pitch-deck-craft | 16:04 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[88].index |
| 90 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 24 | t7-yHpJM1z8 | 22. How To Address Multiple Solutions in Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 15:14 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[89].index |
| 91 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 25 | dQvRKQzXg8M | 23. Pitch Deck Solutions Slide Tips | numbered lecture | pitch-deck-craft | 3:33 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[90].index |
| 92 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 26 | 7YzWt-VRs7g | 24. Pitch Deck Business Model Slide | numbered lecture | pitch-deck-craft | 8:37 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[91].index |
| 93 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 27 | IYQeqSJ-nt0 | 25. Factors That Impact Your Pitch Deck Business Model | numbered lecture | pitch-deck-craft | 28:39 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[92].index |
| 94 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 28 | ItEP-QMC3d0 | 26. Business Model Canva and How to Use It | numbered lecture | pitch-deck-craft | 13:55 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[93].index |
| 95 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 29 | LuC-uc1xcHg | 27. Business Model Slide Examples for Investor Pitch Decks | numbered lecture | stage-fundraising | 15:30 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[94].index |
| 96 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 30 | BJc4CIyGD5I | 28. Business Model Slide Examples for Sales Pitch Decks | numbered lecture | pitch-deck-craft | 5:06 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[95].index |
| 97 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 31 | Q-L8nSUZalQ | 29. Pitch Deck Business Model Slide Tips | numbered lecture | pitch-deck-craft | 5:49 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[96].index |
| 98 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 32 | cmq79Kfw1Tc | 30. Pitch Deck Traction Slide | numbered lecture | pitch-deck-craft | 24:25 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[97].index |
| 99 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 33 | NTmKTiYMHCs | 31. Pitch Deck Competition Slide | numbered lecture | pitch-deck-craft | 15:39 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[98].index |
| 100 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 34 | 7ehk_cFEnTg | 32. Competitive Analysis Slide | numbered lecture | pitch-deck-craft | 13:41 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[99].index |
| 101 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 35 | cNh5PhSabvI | 33. Competitive Advantage Slide for Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 21:39 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[100].index |
| 102 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 36 | 4O2nWZDxrUE | 34. Competitive Approach | numbered lecture | pitch-deck-craft | 4:10 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[101].index |
| 103 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 37 | PWvc2eoE9G0 | 35. Pitch Deck Competition Slide Summary & Tips | numbered lecture | pitch-deck-craft | 4:21 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[102].index |
| 104 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 38 | lZGGDNhcGwQ | 36. How To Explain Your Strategy in a Pitch Deck Story | numbered lecture | pitch-deck-craft | 5:51 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[103].index |
| 105 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 39 | GHLDlBonw-w | 37. Business Plan Strategy in a Pitch Deck Story | numbered lecture | pitch-deck-craft | 10:42 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[104].index |
| 106 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 40 | Xgxbp9Pk6Lg | 38. How to Create a Go-To-Market Strategy for Your Pitch Deck Story | numbered lecture | growth-gtm | 16:04 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[105].index |
| 107 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 41 | 91oxM4iZVlA | 39. Common Go-To-Market Strategies | numbered lecture | growth-gtm | 17:17 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[106].index |
| 108 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 42 | npR-iF2ING4 | 40. How to Address Growth Strategy in Your Pitch Deck Story | numbered lecture | growth-gtm | 41:46 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[107].index |
| 109 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 43 | 2IxeJbQ8c6g | 41. Pitch Deck Strategy Slide Summary & Tips | numbered lecture | pitch-deck-craft | 4:55 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[108].index |
| 110 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 44 | 1T9G1hz3q_M | 42. How To Create a Teams Slide for Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 23:22 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[109].index |
| 111 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 45 | MrisUWUCCwY | 43. How to Share You Goals & Financial Projections in Your Pitch Deck Story | numbered lecture | pitch-deck-craft | 17:29 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[110].index |
| 112 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 46 | LfUqkrnxmOc | 44. How to End Your Pitch Deck Presentation | numbered lecture | pitch-deck-craft | 10:25 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[111].index |
| 113 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 47 | 8lrESYTwkYc | Common Pitch Deck Mistakes and How To Avoid Them | craft/how-to | pitch-deck-craft | 16:00 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[112].index |
| 114 | PLxHzWCElFqEGuXnjjI3accqESmr9kUVqF | 48 | eyBjuPe3Ouc | Top 10 Presentation Slides to Build Instant Business Credibility | standalone | pitch-deck-craft | 1:46:06 | precedes or follows earlier index in same playlist (UNKNOWN dependency) | docs/research/playlists/venture-capital.json#links[113].index |

## Strategic filter per finding

| Finding | Filter | Rationale (evidence class) |
|---|---|---|
| Stanford 1–6 numbered arc plus 3 unnumbered framing videos. | ADOPT | SEEN numbering + INFERRED role; build as one course spine. |
| Magnas Media 1–44 numbered slide-by-slide arc with unnumbered tail. | ADAPT | SEEN numbering; reorder tail after verification. |
| Carta shorts at the end of its playlist (indices 19–21). | AVOID | SEEN positioning; they are not prerequisites for the 18-lesson core. |
| No lecture states prerequisites in metadata. | AVOID | UNKNOWN — do not invent edges. |

## Analysis

- Playlist sizes in curriculum order: 9, 9, 15, 21, 12, 48 (SEEN).
- Gap: no dedicated "term sheet" lesson in the Carta 101 playlist despite `#focus` naming term sheets; adjacent coverage exists at Carta index 18 and Wayne Hu index 6 (SEEN titles / INFERRED gap).
- Gap: portfolio construction and LP economics named in `#focus` have no dedicated title match (SEEN focus + INFERRED absence).
- Dependencies are guesses from order only; never asserted as video facts (LIMITATION).

## Contradiction register pointer

Contradictions are recorded, never harmonised. See `19-contradictions.md` and queue IDs `VC-C01…VC-C12` to `crd-research-ops`.

## Closing report

- Done: item-level coverage of all 114 links, evidence grades, citations, buckets, strategic filters and contradiction pointer.
- Evidence classes used: SEEN (harvest fields, archived JPEGs, tool output), INFERRED (named derivation rules), LIMITATION (verified boundaries), UNKNOWN (in-video content).
- Files touched: only the dossier files under `docs/research/playlists/dossiers/venture-capital/`.
- Not done: transcript/caption/frame extraction — unavailable and verified; no fabricated content (LIMITATION).
- Open gates: FSCA/FICA/POPIA/CARF screens flagged where finance/data topics are touched; no regulated submission or external communication made.
- Next action: resolve UNKNOWNs with authenticated caption/frame extraction, then re-run `node docs/research/playlists/dossiers/venture-capital/_generate.js`.

# 02 — Title Semantics (RND-02)

**Programme:** SC-REA-NEOBANK-5.0 · **Owner:** SC-MASTER-001 via RND-01…RND-20 (marketing-growth category captain) · **Date:** 2026-12-03
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN; every claim carries a citation. No artefact, no SEEN.
**Canonical status:** derived UnConsolidated dossier (non-authoritative). Source of truth: docs/research/playlists/marketing-growth.json and the thumbnail archive.
**Gates:** C09 Marketing-Comms owns the topic; C01 Legal pre-clearance is required before any public-marketing claim is reused; publication_default = human_approval; external communications = NONE (this is an internal research artefact).

**Single focus:** title tokens, claim strings, named entities and framing

## Six-field record

| Field | Value |
|---|---|
| Purpose | Grade what titles actually say without treating a title as proof of its claim. |
| Inputs | links[].title |
| Outputs | 110 title rows with entity, claim and framing columns |
| Owning council | C09 (owner); C01 (public-claim gate) |
| Evidence class | SEEN strings; INFERRED semantics; claim truth UNKNOWN |
| Cross-reference | 01-link-inventory.md, 19-contradictions.md |

## Step log (rnd-single-focus-loop: declare, load, extract, grade, record, verify, improve, iterate)

1. DECLARE_FOCUS — title tokens, claim strings, named entities and framing.
2. LOAD_ITEM — read docs/research/playlists/marketing-growth.json and iterate links[0..109]; one link per iteration.
3. EXTRACT — copy only title tokens, claim strings, named entities and framing fields verbatim; cite docs/research/playlists/marketing-growth.json#links[i].<field>.
4. GRADE — assign SEEN / INFERRED / LIMITATION / UNKNOWN; absent fields get a named resolution step.
5. RECORD — one row in this dossier and one entry in evidence-ledger.json (MG-001…MG-110).
6. VERIFY — re-read source and confirm 110 rows, 110 unique videoIds, 110 thumbnail entries; mismatches go to 19-contradictions.md, never silently corrected.
7. IMPROVE — one dimension only: byte-level thumbnail container detection (99 WebP/VP8 under .jpg names; 11 true JPEG).
8. ITERATE — repeat for the next link; iteration counter increments per link (110 iterations per specialist).
9. VISUAL SAMPLE — read tool opened six thumbnails (TkbD0Jds5Pk, qqwPF5c6QPQ, XmAIS4I6q1Y, QSNU1_71nLo, qnBhOVH1QQ8, M3LDp1KjCto); motifs SEEN there, UNKNOWN elsewhere.
10. GATE — C09 owns the topic; C01 pre-clearance + human approval before any public claim; no external communications.

## Four evidentiary buckets

### Evidence (Seen)

- Titles are copied verbatim for all 110 links [SEEN: docs/research/playlists/marketing-growth.json#links[i].title].
- Named entities detected by literal match include StoryChief, Growforce, Fightclub Belgium, Elena Bezborodova, GrowthGrad, Simplilearn, Grammarly, Notion, Semrush, Hubspot, ChatGPT, Claude, Instagram, Meta, Google, LinkedIn, YouTube [SEEN strings].
- Six inspected thumbnails reproduce title text (e.g. "Growth Marketing Fundamentals", "What is Growth Marketing?", "STEAL COMPETITOR ADS LIKE THIS") [SEEN: cited files].

### Recovered Graph (Synthesised)

- Funnel framing is explicit in 12 titles (six stages taught twice) [INFERRED].
- Four rhetoric modes recur: definition ("What is…"), anti-pattern ("DO NOT BECOME", "STOP Wasting Money"), proof-by-number ("8,304", "97.8k", "$20+ Million") and automation ("Claude", "AI", "Nano Banana") [INFERRED].

### Limitations

- Title tokens cannot establish what is spoken or shown in the video.
- Numbers in titles are author claims, not measurements.
- Unicode/curly quotes and emoji in titles are preserved and not normalised.

### Unknowns

- Truth of every numeric claim: UNKNOWN. Resolution: independent verification + C01 pre-clearance.
- Whether the named AI model versions exist as stated: UNKNOWN. Resolution: official release notes.

## Item-level table — 110 rows, one row per link

| # | videoId | title (verbatim) | named entities | claim strings | funnel framing | theme | ledger |
|---|---|---|---|---|---|---|---|
| 1 | TkbD0Jds5Pk | Growth Marketing Fundamentals. StoryChief Academy: Growth Marketing. | StoryChief | none | no funnel stage | Growth fundamentals | MG-001 |
| 2 | _JcYeN0dgt0 | How to think like a growth marketer. StoryChief Academy: Growth Marketing | StoryChief | none | no funnel stage | Growth fundamentals | MG-002 |
| 3 | F-bexPxacnc | Pirate funnel and the Awareness stage explained. StoryChief Academy: Growth Marketing | StoryChief | none | Awareness | Funnel architecture | MG-003 |
| 4 | EgcMpCMYAcg | Acquisition Phase Explained. StoryChief Academy: Growth Marketing. | StoryChief | none | Acquisition | Funnel architecture | MG-004 |
| 5 | MQxsOUXrMm0 | Activation stage explained. StoryChief Academy: Growth Marketing. | StoryChief | none | Activation | Funnel architecture | MG-005 |
| 6 | _Sp_iRIK_Io | Retention stage explained. StoryChief Academy: Growth Marketing. | StoryChief | none | Retention | Funnel architecture | MG-006 |
| 7 | kaoAxf_ctTw | Revenue stage explained. StoryChief Academy: Growth Marketing. | StoryChief | none | Revenue | Funnel architecture | MG-007 |
| 8 | A9ol2cgke64 | Referral stage explained. StoryChief Academy: Growth Marketing. | StoryChief | none | Referral | Funnel architecture | MG-008 |
| 9 | e7GTK3oU3tI | How to create a scalable and repeatable marketing process within your company. StoryChief Academy. | StoryChief | none | no funnel stage | General marketing growth | MG-009 |
| 10 | 8Ea4j7PqW2s | Growth Marketing Experiments you can do today! StoryChief Academy: Growth Marketing. | StoryChief | none | no funnel stage | Experimentation | MG-010 |
| 11 | hq5-HV0vZ5M | StoryChief Academy: Growth Marketing with Growforce | StoryChief, Growforce | none | no funnel stage | Growth fundamentals | MG-011 |
| 12 | qqwPF5c6QPQ | What is Growth Marketing? | none named | none | no funnel stage | Growth fundamentals | MG-012 |
| 13 | y7wm7GaThpk | Prerequisites for Growth | none named | none | no funnel stage | Career & curriculum | MG-013 |
| 14 | 4hWKC0k7v2k | The pirate funnel & Awareness phase | none named | none | Awareness | Funnel architecture | MG-014 |
| 15 | CiOjmMKtDuA | The pirate funnel: the acquisition phase | none named | none | Acquisition | Funnel architecture | MG-015 |
| 16 | 2yJtm16KOF8 | The pirate funnel: The Activation Phase | none named | none | Activation | Funnel architecture | MG-016 |
| 17 | 6Zr08bDfdDE | The pirate funnel: The Retention phase | none named | none | Retention | Funnel architecture | MG-017 |
| 18 | bbN6_k8SJOE | Pirate funnel: The Revenue phase | none named | none | Revenue | Funnel architecture | MG-018 |
| 19 | -flpdJkQDe8 | Pirate funnel: The referral phase | none named | none | Referral | Funnel architecture | MG-019 |
| 20 | a7udH3zk2yc | How to generate B2B leads | none named | none | no funnel stage | Paid acquisition & creative | MG-020 |
| 21 | y-vZssVN6F8 | Competitor Analysis: Spy & Steal from your competitors | none named | Spy \| Steal | no funnel stage | Competitive intelligence | MG-021 |
| 22 | M3LDp1KjCto | Growth Marketing Career: Top 5 Reasons NOT to Become a Growth Marketer | none named | 5  \| Top | no funnel stage | Career & curriculum | MG-022 |
| 23 | -ge8FP8fgiU | GROWTH MARKETING EXPLAINED IN 2 MINUTES \| What is growth marketing? | none named | 2 MINUTES | no funnel stage | Growth fundamentals | MG-023 |
| 24 | KoAG0aHxiE0 | GROWTH HACKING EXPLAINED IN 2 MINUTES. What is growth hacking? | none named | 2 MINUTES | no funnel stage | Experimentation | MG-024 |
| 25 | kVC9ukHpa7A | Growth marketing courses — a waste of money? Where to learn growth marketing? | none named | none | no funnel stage | Career & curriculum | MG-025 |
| 26 | B277La5WTdI | What Does a Growth Marketer Actually Do? | none named | none | no funnel stage | General marketing growth | MG-026 |
| 27 | ziPtzH-5-vw | Growth Marketing VS Growth Hacking. Which is right for you? | none named | none | no funnel stage | Experimentation | MG-027 |
| 28 | jgJXyEy1RHQ | Growth marketing strategies (and tactics) // Examples from Grammarly, Notion, Semrush, Hubspot | Grammarly, Notion, Semrush, Hubspot | none | no funnel stage | Growth fundamentals | MG-028 |
| 29 | xnUrwCL_v3o | TOP 3 GROWTH MARKETING PODCASTS // Learn from the best growth marketing experts | none named | 3  \| TOP \| best | no funnel stage | Career & curriculum | MG-029 |
| 30 | NFvxRYOZaQI | I’ve run 8,304 growth marketing experiments. Here’s what I learned // How to run growth experiments | none named | 8,304  | no funnel stage | Experimentation | MG-030 |
| 31 | Ss640ZCVXNk | How to start a growth marketing career in 2023 - Your step-by-step guide | none named | 2023 | no funnel stage | Career & curriculum | MG-031 |
| 32 | YfkIQ40SMpQ | Growth marketing vs. digital marketing (explained in 2 minutes) | none named | 2 minutes | no funnel stage | Growth fundamentals | MG-032 |
| 33 | Zfnnu3pPgGY | How I would learn growth marketing (if I could start over) | none named | none | no funnel stage | Career & curriculum | MG-033 |
| 34 | 0UURl21dwAs | Become a growth marketer – Your step-by-step guide (template included) | none named | none | no funnel stage | Career & curriculum | MG-034 |
| 35 | XmAIS4I6q1Y | How to Analyze Competitor Ads Step-by-Step with AI (Live Demo + Tools) | none named | none | no funnel stage | Competitive intelligence | MG-035 |
| 36 | -qSQHU7pwSk | Marketing Funnels Explained \| TOFU-MOFU-BOFU Strategy for Ads | none named | none | Awareness | Funnel architecture | MG-036 |
| 37 | H1kXVVKw0Jc | What is performance marketing? Performance Marketing Explained (Step By Step For Beginners) | none named | none | no funnel stage | General marketing growth | MG-037 |
| 38 | xVjucfwS93s | How To Find Your Target Audience Using AI \| ChatGPT Tutorial (2025 Update) | ChatGPT | 2025  | no funnel stage | General marketing growth | MG-038 |
| 39 | bXEtQgNcZB0 | STOP Wasting Money on Performance Marketing Without this Framework! (Generated $20+ Million) | none named | 20+ Million | no funnel stage | General marketing growth | MG-039 |
| 40 | CfvL_Wrouj0 | Meta Ads Fundamentals \| 20% That Drives 80% Results | Meta | 20 \| 80 | no funnel stage | Paid acquisition & creative | MG-040 |
| 41 | Rd0e8XRQezE | Google Ads Campaign Types Explained \| Which One Should You Use? | Google | none | no funnel stage | Paid acquisition & creative | MG-041 |
| 42 | PUyIBwEXDZA | How to Write Ad Copies That Convert \| Copywriting for Ads & Facebook Ads | none named | none | no funnel stage | Paid acquisition & creative | MG-042 |
| 43 | DaOr3GYlFHs | Business Models Explained for Performance Marketers \| D2C, SaaS, Services | none named | none | no funnel stage | General marketing growth | MG-043 |
| 44 | YFYldYpwAPY | How to Build Sales Funnels That Convert \| Full Strategy + Examples | none named | none | no funnel stage | Funnel architecture | MG-044 |
| 45 | 4fPlIDEmQfE | Meta vs Google vs LinkedIn Which Ad Channel REALLY WORKS Best for Your Business | Meta, Google, LinkedIn | Best | no funnel stage | Paid acquisition & creative | MG-045 |
| 46 | XWaEkxyhU0w | Meta Ads Creative Strategy Explained \| How to Make Winning Meta Ads Like Clockwork | Meta | Winning | no funnel stage | Paid acquisition & creative | MG-046 |
| 47 | ONKvSSRYggo | How to Test & Scale Creatives for Facebook Ads (UPDATED 2025) | none named | 2025 | no funnel stage | Experimentation | MG-047 |
| 48 | T_xGal71aws | How to create winning offer for Meta Ads? \| The Value Equation Explained! | Meta | winning | no funnel stage | Paid acquisition & creative | MG-048 |
| 49 | KEimFcoRLeE | How to Write Ad Copies Using AI \| AI Copywriting for Paid Ads | none named | none | no funnel stage | Paid acquisition & creative | MG-049 |
| 50 | _2xtMmlaLW0 | High-Converting Landing Pages for Ads \| Build Pages That Actually Convert | none named | none | no funnel stage | Paid acquisition & creative | MG-050 |
| 51 | QSNU1_71nLo | Claude + Carousel Maxxing. Only 2% Post Like This on Instagram. | Claude, Instagram | 2 \| Only | no funnel stage | Social growth & content | MG-051 |
| 52 | 03BNd8ygnq8 | Learn 90% of Claude Video Editing in under 20 Minutes | Claude | 90 \| 20 Minutes | no funnel stage | Career & curriculum | MG-052 |
| 53 | vKPeVDiEkhQ | Claude Video Editing + Trial Reels. Instagram is Now on EASY MODE. | Claude, Instagram | none | no funnel stage | Social growth & content | MG-053 |
| 54 | N5dFu0wKqEs | ChatGPT Astra vs Claude Opus 5.5 for Social Media. 10 Tests. 1 Winner. | ChatGPT, Claude | 5.5  \| 10 Tests \| 1  | no funnel stage | Social growth & content | MG-054 |
| 55 | NBEQl-4euUo | Give me 14 minutes and I'll make your carousels impossible to skip | none named | 14 minutes | no funnel stage | Social growth & content | MG-055 |
| 56 | Ddn_xrtCxEE | How I Create Visual Hooks (97.8k Likes, 16 Minutes) | none named | 97.8k \| 16 Minutes | no funnel stage | General marketing growth | MG-056 |
| 57 | hoVC2W0p0Zg | Claude For Social Media: The FULL Course (2.5 Hours, Free) | Claude | 2.5 Hours \| Free | no funnel stage | Social growth & content | MG-057 |
| 58 | b9yqzV4YOoI | You Can Copy Anyone's Content. You Can't Copy This. | none named | Copy | no funnel stage | Competitive intelligence | MG-058 |
| 59 | Ebai7KoxndQ | Motion Graphics for Social Media in MINUTES (Seedance 2.5) | Seedance | 2.5 | no funnel stage | Social growth & content | MG-059 |
| 60 | Iyku0LS8m4w | If I Started From 0, Here's How I'd Get 10K on Instagram (4-Easy Steps) | Instagram | 0,  \| 10K \| 4 | no funnel stage | Social growth & content | MG-060 |
| 61 | xVe8t33lEjc | Your Instagram Isn't Broken. You're Just Posting Too Much. | Instagram | none | no funnel stage | Social growth & content | MG-061 |
| 62 | uhbeDrdmCoI | You're Making Carousels Wrong (Fix in 3 Easy Steps). | none named | 3  | no funnel stage | Social growth & content | MG-062 |
| 63 | -wXGAL67yL8 | 17 INSANE Claude Skills for Social Media | Claude | 17  \| INSANE | no funnel stage | Social growth & content | MG-063 |
| 64 | vuaxy1NLAQ8 | Claude Skills for Social Media. Build Once, Use Forever. | Claude | none | no funnel stage | Social growth & content | MG-064 |
| 65 | VwlrLFQwaNc | Pick a Niche. Stay Invisible. | none named | none | no funnel stage | General marketing growth | MG-065 |
| 66 | 1fexs1c2BcY | 1000+ Posts a Month. One Person. | none named | 1000+ Posts | no funnel stage | Social growth & content | MG-066 |
| 67 | DqouVa368SI | Copy Any Video. Do It Better. | none named | Copy | no funnel stage | Competitive intelligence | MG-067 |
| 68 | 82TZs0_ofGA | You Want More Views. Here's the Map. | none named | none | no funnel stage | Social growth & content | MG-068 |
| 69 | _usX3A8zFJE | How I turn Instagram into a Business with AI (KLING 3.0) | KLING, Instagram | 3.0 | no funnel stage | Social growth & content | MG-069 |
| 70 | WwSyTBjQos8 | The EASY way to start a personal brand in 2026 (Beginner-friendly) | none named | 2026 | no funnel stage | Social growth & content | MG-070 |
| 71 | 5SrHR3bZRIc | How I Create 30 Days of Content in 30 Minutes (With AI) | none named | 30  \| 30 Minutes | no funnel stage | General marketing growth | MG-071 |
| 72 | MaobG2FlARU | How to use AI to Grow on Instagram (The New Meta✅) | Instagram, Meta | none | no funnel stage | Paid acquisition & creative | MG-072 |
| 73 | MbHHTI0MDqk | How to use Nano Banana to GROW your social media (9 easy steps) | Nano Banana | 9  | no funnel stage | Social growth & content | MG-073 |
| 74 | g0ltgWeVQmE | How to go from 0 to 10k followers in 1 month (Step by step) | none named | 0  \| 10k \| 1  | no funnel stage | Social growth & content | MG-074 |
| 75 | Xz9K8itXDJU | Instagram Just Changed Forever (NEW Algorithm Update 2025) | Instagram | 2025 | no funnel stage | Social growth & content | MG-075 |
| 76 | lEXW6o8m21M | 7 ChatGPT Hacks to Boost Instagram Growth Fast | ChatGPT, Instagram | 7  | no funnel stage | Experimentation | MG-076 |
| 77 | DLezXjpQosA | How to Grow on Instagram in 2025 - Full 3hr+ Course | Instagram | 2025 \| 3hr | no funnel stage | Social growth & content | MG-077 |
| 78 | acvfHzIs8lM | I Studied 1000+ Viral Reels... Here's What Actually Works | none named | 1000+  \| Viral | no funnel stage | Competitive intelligence | MG-078 |
| 79 | qnBhOVH1QQ8 | Digital Marketing Full Course 2027 In 24 Hrs \| Digital Marketing Tutorial For Beginners \|Simplilearn | Simplilearn | 2027  \| 24 Hrs | no funnel stage | Career & curriculum | MG-079 |
| 80 | 5altc8xTzBg | Digital Marketing Full Course 2026 [FREE] \| Digital Marketing Tutorial for Beginners \| Simplilearn | Simplilearn | 2026 \| FREE | no funnel stage | Career & curriculum | MG-080 |
| 81 | HJIwjXf9YFs | SEO Full Course 2026 \| SEO Tutorial for Beginners \| SEO Training \| SEO Explained \| Simplilearn | Simplilearn | 2026 | no funnel stage | Organic search | MG-081 |
| 82 | Vrh-ZgbWdhc | How To become a Digital Marketing Freelancer In 2026 \| Freelancing Roadmap For Beginner \|Simplilearn | Simplilearn | 2026 | no funnel stage | Social growth & content | MG-082 |
| 83 | yPzHibZF1Yk | How To Start Career In Digital Marketing? \| Digital Marketing Roadmap For Beginners \| Simplilearn | Simplilearn | none | no funnel stage | Career & curriculum | MG-083 |
| 84 | 1p2XsiocYcM | Digital Marketing Roadmap For 2026 \| How To Become Digital Marketer In 2026 \| Simplilearn | Simplilearn | 2026 | no funnel stage | Career & curriculum | MG-084 |
| 85 | mHWL_Vt0tEo | Social Media Marketing Full Course \| Social Media Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | none | no funnel stage | Social growth & content | MG-085 |
| 86 | zswJO8jxyuw | Email Marketing Full Course 2026 \| Email Marketing Tutorial for Beginners \| Simplilearn | Simplilearn | 2026 | no funnel stage | Lifecycle & CRM | MG-086 |
| 87 | j7gXepN1nJI | Digital Marketing Full Course 2026 \| Digital Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | 2026 | no funnel stage | Career & curriculum | MG-087 |
| 88 | 6L3X-9RW3MM | Content Marketing Full Course 2026 \| Content Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | 2026 | no funnel stage | Career & curriculum | MG-088 |
| 89 | Ci_qMjf8JRg | What Is CRM? \| CRM Course For Beginners \| Customer Relationship Management \| Simplilearn | Simplilearn | none | no funnel stage | Lifecycle & CRM | MG-089 |
| 90 | bixR-KIJKYM | Digital Marketing In 5 Minutes \| What Is Digital Marketing? \| Learn Digital Marketing \| Simplilearn | Simplilearn | 5 Minutes | no funnel stage | Career & curriculum | MG-090 |
| 91 | gNBXwFsNm-8 | Digital Marketing Course Part - 3 🔥 \| Digital Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | 3 | no funnel stage | Career & curriculum | MG-091 |
| 92 | fsDwHJa_xcE | Digital Marketing Course Part - 2 🔥 \| Digital Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | 2 | no funnel stage | Career & curriculum | MG-092 |
| 93 | nU-IIXBWlS4 | Digital Marketing Course Part - 1 🔥\| Digital Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | 1 | no funnel stage | Career & curriculum | MG-093 |
| 94 | zieh2hr1toQ | Google Data Studio \| Google Data Studio Tutorial 2020 \| Google Data Studio Dashboard \| Simplilearn | Simplilearn, Google, Data Studio | 2020 | no funnel stage | Measurement & attribution | MG-094 |
| 95 | 44trTB16YV4 | Best Digital Marketing Tools \| Digital Marketing Tools 2026 \| Digital Marketing \| Simplilearn | Simplilearn | 2026 \| Best | no funnel stage | Career & curriculum | MG-095 |
| 96 | RkiX6zcjJBk | Email Marketing \| Email Marketing Tutorial \| What Is Email Marketing & How Does It Work \|Simplilearn | Simplilearn | none | no funnel stage | Lifecycle & CRM | MG-096 |
| 97 | mHnN_dhCVt4 | YouTube Ads \| YouTube Advertising \| How To Run YouTube Ads 2020 \| YouTube Ads Tutorial \| Simplilearn | Simplilearn, YouTube | 2020 | no funnel stage | Paid acquisition & creative | MG-097 |
| 98 | YkDXgJLpLVI | Google Ads \| Google Ads Tutorial 2020 \| Google AdWords Tutorial 2020 \| PPC Advertising \| Simplilearn | Simplilearn, Google | 2020 | no funnel stage | Paid acquisition & creative | MG-098 |
| 99 | 4PMlwLmSKNU | Google Tag Manager \| Google Tag Manager Tutorial 2020 \| Google Tag Manager Setup \| Simplilearn | Simplilearn, Google | 2020 | no funnel stage | Measurement & attribution | MG-099 |
| 100 | KEirK5QWgrA | How To Start Social Media Marketing \| Social Media Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | none | no funnel stage | Social growth & content | MG-100 |
| 101 | mMvoA1k_qHA | Facebook Ads Tutorial 2020 \| How To Run Facebook Ads \| Facebook Ads Manager 2020 \| Simplilearn | Simplilearn | 2020 | no funnel stage | Paid acquisition & creative | MG-101 |
| 102 | RRPuWPtT7YY | Keyword Research Tutorial \| Keyword Research For SEO 2026 \| SEO Tutorial For Beginners \| Simplilearn | Simplilearn | 2026 | no funnel stage | Organic search | MG-102 |
| 103 | Qs0_Qu22v4M | SEO Tutorial For Beginners \| Learn SEO Step By Step \| SEO Tutorial \| Advanced SEO 2020 \| Simplilearn | Simplilearn | 2020 | no funnel stage | Organic search | MG-103 |
| 104 | SGZr1da5tH8 | SEO Meta Tags Tutorial \| SEO Tutorial For Beginners \| Simplilearn | Simplilearn, Meta | none | no funnel stage | Organic search | MG-104 |
| 105 | 5qEbCaEWju0 | SEO Tutorial For Beginners \| What Is SEO & How Does It Work? \| Learn SEO Step By Step \| Simplilearn | Simplilearn | none | no funnel stage | Organic search | MG-105 |
| 106 | 6McePZz4XZM | SEO Backlinks Tutorial \| SEO Link Building Tutorial \| Simplilearn | Simplilearn | none | no funnel stage | Organic search | MG-106 |
| 107 | LRM2wZ3BLG0 | SEO Off-Page Optimization Tutorial \| Link Building Tutorial \| Simplilearn | Simplilearn | none | no funnel stage | Organic search | MG-107 |
| 108 | z3CEHPsxkwQ | Content Marketing Strategy \| Content Marketing Tutorial \| Content Marketing Examples \| Simplilearn | Simplilearn | none | no funnel stage | Career & curriculum | MG-108 |
| 109 | qbH8jH1gg-g | Social Media Marketing Strategy \| Social Media Marketing Tutorial For Beginners \| Simplilearn | Simplilearn | none | no funnel stage | Social growth & content | MG-109 |
| 110 | OJ7D66gUACU | Google Analytics Tutorial For Beginners \| Digital Marketing Tutorial For Beginners \| Simplilearn | Simplilearn, Google | none | no funnel stage | Measurement & attribution | MG-110 |

## Analysis

Semantics were extracted only from the title strings. The dominant frame is pedagogical: "what is", "explained", "explained in 2 minutes", "full course", "step-by-step". A second frame is oppositional and performs well as clickbait: "DO NOT BECOME A GROWTH MARKETER", "STOP Wasting Money", "You're Making Carousels Wrong". A third frame is proof-by-number: "$20+ Million", "97.8k Likes", "8,304 growth marketing experiments", "1000+ Posts a Month", "I Studied 1000+ Viral Reels". The fourth frame is tool-led automation: Claude, ChatGPT, Nano Banana, Seedance, KLING. All four frames are SEEN as strings; none is treated as verified fact. The strategic consequence is that marketing copy derived from this corpus inherits unverifiable claims unless each is gated.

## Strategic filter — ADOPT / ADAPT / AVOID / BEAT

ADOPT definitional and curriculum framing. ADAPT oppositional hooks into evidence-led versions. AVOID repeating numeric proof claims publicly. BEAT proof-by-number with cited, reproducible experiments.

## Closing report

Done: 110 rows with entities, claim strings and framing. Not done: transcript token analysis. Open gates: C01 on all numeric claims; human approval before publication. Next action: verify the six numeric claims enumerated in CRD-MG-008.

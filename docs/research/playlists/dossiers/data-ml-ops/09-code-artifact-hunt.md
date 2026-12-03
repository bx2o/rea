# 09 — Code / artifact hunt — data-ml-ops

**Program:** SC-REA-NEOBANK-5.0 · **Owner:** RND-09 (category captain RND-01…RND-20) · **Date:** 2026-12-03 · **Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with citation · **Canonical status:** UnConsolidated derived view; `docs/research/playlists/data-ml-ops.json` is source of truth · **Gate:** C06/C11 technical, C12 security where relevant

**Focus (one variable):** code, repos, books and diagrams named in titles.


## Six-field record

| Atom | Purpose | Inputs | Outputs | Owning council | Evidence class | Cross-reference |
|---|---|---|---|---|---|---|
| D-09 | code, repos, books and diagrams named in titles | docs/research/playlists/data-ml-ops.json (102 links) + docs/research/playlists/thumbnails/data-ml-ops/thumbnail-index.json (102 archived JPEGs) | 09-code-artifact-hunt.md + 30 ledger entries per link | C11 / C03 | INFERRED | RND-SPECIALIST-ROSTER.md#RND-09 |
| P | Harvested metadata as source of truth | scripts/extract-playlist.mjs output (README.md extraction chain) | 102 verbatim link rows | C03 (knowledge custody) | SEEN | docs/research/playlists/data-ml-ops.json header · harvestedAt 2026-12-03T13:35:21.339Z |
| T | Archived thumbnail evidence | scripts/archive-thumbnails.mjs output | 102 local JPEGs with HTTP/bytes | C03 / C11 | SEEN | docs/research/playlists/thumbnails/data-ml-ops/thumbnail-index.json |
| V | In-video speech, code, diagrams, frames | No transcript/frame extractor available | No artefact emitted | C06 / C11 | UNKNOWN | In-video speech, code, diagrams and frames are UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp, ffmpeg and valid credentials; re-run video-metadata-forensics against the resulting transcript/frames. |
| F-09 | artifact-mention precision | 102 focus rows from packet + thumbnails | one measured improvement in 18-optimisation-log.md | C11 / C03 | INFERRED | 09-code-artifact-hunt.md § Strategic filter |
| K-09 | Keep contradictions unresolved | source pairs in 19-contradictions.md | recorded register only | C01 / C03 | LIMITATION | crd-research-ops queue |

## Step log (rnd-single-focus-loop)

| Step | Exact command / tool | Output |
|---|---|---|
| 1 DECLARE_FOCUS | One variable: code, repos, books and diagrams named in titles. One improvement dimension: artifact-mention precision. | focus declared; no second variable admitted |
| 2 LOAD_ITEM | `node -e "const p=JSON.parse(require('fs').readFileSync('docs/research/playlists/data-ml-ops.json'));console.log(p.links.length)"` | 102 |
| 3 EXTRACT | `node docs/research/playlists/dossiers/data-ml-ops/generate.mjs` | 102 item rows emitted into 09-code-artifact-hunt.md |
| 4 GRADE | `node docs/research/playlists/dossiers/data-ml-ops/generate.mjs --verify` | classes: INFERRED 102 |
| 5 RECORD | append one row per link + one ledger entry per claim | 102 rows; 30 ledger entries per link |
| 6 VERIFY | re-read source packet and thumbnail index; assert SEEN fields present verbatim | 102/102 citations resolve; 0 fabricated fields |
| 7 IMPROVE | change exactly one dimension: artifact-mention precision | before/after recorded in 18-optimisation-log.md |
| 8 ITERATE | repeat LOAD_ITEM for the next of 102 links | iteration counter 102/102; focus unchanged |

## Four evidentiary buckets

### Evidence (Seen)
All 102 packet rows supply verbatim metadata for the focus field(s), cited as `docs/research/playlists/data-ml-ops.json#<videoId>`. All 102 archived JPEGs are present on disk with HTTP 200 and byte sizes in `docs/research/playlists/thumbnails/data-ml-ops/thumbnail-index.json`. Five sampled thumbnails were opened and their motifs recorded with file citations in `05-thumbnail-evidence.md`.

### Recovered Graph (Synthesised)
Derived by RND-09 from 102 packet rows: playlist cohort = "Designing Machine Learning Systems" book club: 11 links / 9.25 h; Stanford CS229 Machine Learning | Spring 2026: 17 links / 20.61 h; System Design Playlist: 26 links / 6.86 h; Stanford CS229: Machine Learning led by Andrew Ng | Autumn 2018: 21 links / 27.86 h; Machine Learning Hardware and Systems (Cornell Tech, Spring 2022): 20 links / 19.92 h; Machine Learning System Design: 7 links / 6.72 h. Focus graph: code, repos, books and diagrams named in titles. Every derived cell is INFERRED and traceable to a cited title, duration or URL; no cell is promoted to SEEN without a packet field.

### Limitations
Packet fields are metadata-only. 46 rows place subscriber-count strings in the channel field and 46 rows lack channelUrl, so provenance claims are limited to the literal field value (LIMITATION). 1 duplicate topic group(s) and 4 typo-bearing title(s) are preserved verbatim. Duration strings are internally consistent (0 mismatch(es)). This dossier cannot assert what any video says or shows.

### Unknowns
Per-link unknowns are enumerated in the item-level table and in ledger entries with field "in-video-content"; each names the same resolution step. No transcript, caption track, frame or repository artefact was obtained for this category. In-video speech, code, diagrams and frames are UNKNOWN. Resolution step: Run an authenticated caption/frame extraction on a machine with yt-dlp, ffmpeg and valid credentials; re-run video-metadata-forensics against the resulting transcript/frames.

## Item-level table — all 102 links (one row per link)

| videoId | Title (SEEN) | Artifact mentions (SEEN in title) | Code/repo status | Class | Citation |
|---|---|---|---|---|---|
| spFsPbDw7Lg | [Book club] Designing Machine Learning Systems: Chapter 1 (@Chip Huyen , O'Reilly 2022) | Designing Machine Learning Systems (book), Chip Huyen, O'Reilly | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#spFsPbDw7Lg |
| q7RhT39LV8E | [Book club] Designing Machine Learning Systems: Chapter 2 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#q7RhT39LV8E |
| 2ryjXysW6_c | [Book club] Designing Machine Learning Systems: Chapter 3 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#2ryjXysW6_c |
| 2xnYrib3tgI | [Book club] Designing Machine Learning Systems: Chapter 4 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#2xnYrib3tgI |
| hPicVDdMbYM | [Book club] Designing Machine Learning Systems: Chapter 5 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#hPicVDdMbYM |
| JrgqA3xL8AY | [Book club] Designing Machine Learning Systems: Chapter 6 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#JrgqA3xL8AY |
| C_140NJfNtE | [Book club] Designing Machine Learning Systems: Chapter 7 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#C_140NJfNtE |
| X8OOgKFhg4g | [Book club] Designing Machine Learning Systems: Chapter 8 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#X8OOgKFhg4g |
| pVUav52lnoY | [Book club] Designing Machine Learning Systems: Chapter 9 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#pVUav52lnoY |
| jci0GnWbD3c | [Book club] Designing Machine Learning Systems: Chapter 10 | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#jci0GnWbD3c |
| g_KzDo-IgZg | [Book club] Designing Machine Learning Systems: Chapter 11 (Final Chapter) | Designing Machine Learning Systems (book) | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#g_KzDo-IgZg |
| DATnpGoGhM8 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 1: Introduction | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#DATnpGoGhM8 |
| cmNIMjPYdgM | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 2: Supervised Learning Setup | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#cmNIMjPYdgM |
| uJF_gL3jhxI | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 3: Weighted Least Squares | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#uJF_gL3jhxI |
| 8gVi4Rk21Eg | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 4: Exponential Family, GLMs Classification | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#8gVi4Rk21Eg |
| zRdE8A4UZes | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 5: Gaussian Discriminant Analysis | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#zRdE8A4UZes |
| llnEgyyuYkQ | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 6: Dataset Split, ML Advice | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#llnEgyyuYkQ |
| fRM41w9jzQo | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 7: Neural Networks 1 (Architecture) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#fRM41w9jzQo |
| ne2ngVAoMG8 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 8: Neural Networks 2 (Backprop) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#ne2ngVAoMG8 |
| bSmIGBCoffA | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 9: K-Means and GMM (non-EM) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#bSmIGBCoffA |
| sUS-eTa0l6s | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 10: GMM (EM), PCA | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#sUS-eTa0l6s |
| dqUMCzWjZSI | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 11: Diffusion Models | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#dqUMCzWjZSI |
| _kREM2UAiJ8 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 12: Representation Learning | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#_kREM2UAiJ8 |
| lNTajqxxOn4 | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 13: LLMs, Next-Word Prediction Loss | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#lNTajqxxOn4 |
| pwQ0l4hFCVI | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 14: Transformers, In-Context Learning | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#pwQ0l4hFCVI |
| hHC-SF3utxg | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 16: Basic Concept in RL, Policy Gradient | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#hHC-SF3utxg |
| xveNBYVTrqw | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 18: GMM (EM), PCA | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#xveNBYVTrqw |
| J7CossjMvEg | Stanford CS229 Machine Learning \| Spring 2026 \| Lecture 20: GMM (EM), PCA | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#J7CossjMvEg |
| SqcXvc3ZmRU | System Design Primer ⭐️: How to start with distributed systems? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#SqcXvc3ZmRU |
| xpDnVSmNFX0 | System Design BASICS: Horizontal vs. Vertical Scaling | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#xpDnVSmNFX0 |
| K0Ta65OqQkY | What is LOAD BALANCING? ⚖️ | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#K0Ta65OqQkY |
| zaRkONvyGr8 | What is CONSISTENT HASHING and Where is it used? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#zaRkONvyGr8 |
| oUJbuFMyBDk | What is a MESSAGE QUEUE and Where is it used? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#oUJbuFMyBDk |
| qYhRvH9tJKw | What is a MICROSERVICE ARCHITECTURE and what are its advantages? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#qYhRvH9tJKw |
| 5faMjKuB9bc | What is DATABASE SHARDING? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#5faMjKuB9bc |
| zw7VwIlkPPc | Caching in distributed systems: A friendly introduction | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#zw7VwIlkPPc |
| -BOysyYErLY | How to avoid a single point of failure in distributed systems ✅ | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#-BOysyYErLY |
| b4_6thkYZXs | What is a CDN (Content Delivery Network)? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#b4_6thkYZXs |
| FMhbR_kQeHw | What is the Publisher Subscriber Model? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#FMhbR_kQeHw |
| rJHTK2TfZ1I | What's an Event Driven System? | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#rJHTK2TfZ1I |
| xQnIN9bW0og | Introduction to NoSQL databases | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#xQnIN9bW0og |
| _YlYuNMTCc8 | What is an API and how do you design it? 🗒️✅ | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#_YlYuNMTCc8 |
| tndzLznxq40 | System Design: TINDER as a microservice architecture | Tinder | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#tndzLznxq40 |
| QmX2NPkJTKg | Designing INSTAGRAM: System Design of News Feed | Instagram | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#QmX2NPkJTKg |
| vvhC64hQZMk | WHATSAPP System Design: Chat Messaging Systems for Interviews | WhatsApp | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#vvhC64hQZMk |
| x9Hrn0oNmJM | How NETFLIX onboards new content: Video Processing at scale 🎥 | Netflix | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#x9Hrn0oNmJM |
| 0myM0k1mjZw | Capacity Planning and Estimation: How much data does YouTube store daily? | YouTube | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#0myM0k1mjZw |
| _5vrfuwhvlQ | How databases scale writes: The power of the log ✍️🗒️ | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#_5vrfuwhvlQ |
| GeGxgmPTe4c | Distributed Consensus and Data Replication strategies on the server | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#GeGxgmPTe4c |
| OcUKFIjhKu0 | Designing a location database: QuadTrees and Hilbert Curves | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#OcUKFIjhKu0 |
| m4q7VkgDWrM | Data Consistency and Tradeoffs in Distributed Systems | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#m4q7VkgDWrM |
| 07BVxmVFDGY | System Design Interview: TikTok architecture with @sudoCODE | TikTok | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#07BVxmVFDGY |
| CtmBGH8MkX4 | 5 Tips for System Design Interviews | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#CtmBGH8MkX4 |
| CC-AxHIgBSM | System Design Walkthrough at InterviewReady - Designed for SDE 1 to SDE 3 Interview Preparation | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#CC-AxHIgBSM |
| jGwO_UgTS7I | Stanford CS229: Machine Learning Lecture 1 - Andrew Ng (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#jGwO_UgTS7I |
| 4b4MUYve_U8 | Stanford CS229: Machine Learning - Linear Regression and Gradient Descent \|  Lecture 2 (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#4b4MUYve_U8 |
| het9HFqo1TQ | Locally Weighted & Logistic Regression \| Stanford CS229: Machine Learning - Lecture 3 (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#het9HFqo1TQ |
| iZTeva0WSTQ | Lecture 4 - Perceptron & Generalized Linear Model \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#iZTeva0WSTQ |
| nt63k3bfXS0 | Lecture 5 - GDA & Naive Bayes \| Stanford CS229: Machine Learning Andrew Ng (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#nt63k3bfXS0 |
| lDwow4aOrtg | Lecture 6 - Support Vector Machines \| Stanford CS229: Machine Learning Andrew Ng (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#lDwow4aOrtg |
| 8NYoQiRANpg | Lecture 7 - Kernels \| Stanford CS229: Machine Learning Andrew Ng (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#8NYoQiRANpg |
| rjbkWSTjHzM | Lecture 8 - Data Splits, Models & Cross-Validation \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#rjbkWSTjHzM |
| iVOxMcumR4A | Discussion Section: Learning Theory \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#iVOxMcumR4A |
| wr9gUr-eWdA | Lecture 9 - Decision Trees and Ensemble Methods \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#wr9gUr-eWdA |
| MfIjxPh6Pys | Lecture 10 - Introduction to Neural Networks \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#MfIjxPh6Pys |
| zUazLXZZA2U | Lecture 11 - Backprop & Improving Neural Networks \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#zUazLXZZA2U |
| ORrStCArmP4 | Lecture 12 - Debugging ML Models and Error Analysis \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#ORrStCArmP4 |
| rVfZHWTwXSA | Lecture 13 - Expectation-Maximization Algorithms \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#rVfZHWTwXSA |
| tw6cmL5STuY | Lecture 14 - EM Algorithm & Factor Analysis \| Stanford CS229: Machine Learning Andrew Ng -Autumn2018 | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#tw6cmL5STuY |
| dyb_cFywuik | Lecture 15 - PCA and ICA \| Stanford CS229: Machine Learning Andrew Ng - Autumn 2018 | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#dyb_cFywuik |
| YQA9lLdLig8 | Lecture 16 - Independent Component Analysis & RL \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#YQA9lLdLig8 |
| d5gaWTo6kDM | Lecture 17 - MDPs & Value/Policy Iteration \| Stanford CS229: Machine Learning Andrew Ng (Autumn2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#d5gaWTo6kDM |
| QFu5nuc-S0s | Lecture 18 - Continous State MDP & Model Simulation \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#QFu5nuc-S0s |
| 0rt2CsEQv6U | Lecture 19 - Reward Model & Linear Dynamical System \| Stanford CS229: Machine Learning (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#0rt2CsEQv6U |
| pLhPQynL0tY | RL Debugging and Diagnostics \| Stanford CS229: Machine Learning Andrew Ng - Lecture 20 (Autumn 2018) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#pLhPQynL0tY |
| 66HCPAcimGY | Cornell ECE 5545: ML HW & Systems. Lecture 0: Introduction | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#66HCPAcimGY |
| ANg8jZ1qFRg | Cornell ECE 5545: ML HW & Systems. Lecture 1: DNN Computations | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#ANg8jZ1qFRg |
| A6R3YuoAsSg | Cornell ECE 5545: ML HW & Systems. Lecture 2: ML Hardware I (metrics and roofline) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#A6R3YuoAsSg |
| wAxGBkiPd5E | Cornell ECE 5545: ML HW & Systems. Lecture 3: ML Hardware II (efficiency) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#wAxGBkiPd5E |
| MtQnLip4ur0 | Cornell ECE 5545: ML HW & Systems. Lecture 4: ML Hardware III (case studies) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#MtQnLip4ur0 |
| Y-dFytEPSw8 | Cornell ECE 5545: ML HW & Systems. Lecture 5: Microarchitecture | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#Y-dFytEPSw8 |
| f6EvylheMmI | Cornell ECE 5545: ML HW & Systems. Lecture 6: TinyML | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#f6EvylheMmI |
| Nvox0Q0ohlw | Cornell ECE 5545: ML HW & Systems. Lecture 7: Quantization | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#Nvox0Q0ohlw |
| CDHdn44fF2Y | Cornell ECE 5545: ML HW & Systems. Lecture 8: Pruning | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#CDHdn44fF2Y |
| 5_qVob2Vwf8 | Cornell ECE 5545: Guest Lecture: Cerebras Sean Lie | Cerebras | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#5_qVob2Vwf8 |
| 62PFfavUcS0 | Cornell ECE 5545: ML HW & Systems. Lecture 9: Knowledge Distillation | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#62PFfavUcS0 |
| _nkPWfAQuA0 | Cornell ECE 5545: ML HW & Systems. Lecture 10: Neural Architecture Search | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#_nkPWfAQuA0 |
| vQY61UPRob8 | Cornell ECE 5545: ML HW & Systems. Lecture 11: Kernel Computation | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#vQY61UPRob8 |
| YxIAVDnD8oo | Cornell ECE 5545: ML HW & Systems. Lecture 12: Mapping | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#YxIAVDnD8oo |
| RMdQRSGKMaI | Cornell ECE 5545: Guest Lecture: TVM Thierry Moreau | TVM | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#RMdQRSGKMaI |
| Kny_wbi4VZs | Cornell ECE 5545: ML HW & Systems. Lecture 13: Pre-and-Post-Processing in ML Systems | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#Kny_wbi4VZs |
| RK-N0RunWMA | Cornell ECE 5545: ML HW & Systems. Lecture 14: Distributed Training | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#RK-N0RunWMA |
| G8YKB3TSA7I | Cornell ECE 5545: ML HW & Systems. Lecture 15: Federated Learning | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#G8YKB3TSA7I |
| -n1SFhIsdaM | Cornell ECE 5545: ML HW & Systems. Lecture 16: Environmental/Ethical System Issues | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#-n1SFhIsdaM |
| oabGy-_KLQc | Cornell ECE 5545: Guest Lecture: SemiAnalysis Kimbo Chen | SemiAnalysis | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#oabGy-_KLQc |
| 2hj9dwrtuOI | Personalized News Feed \| Machine Learning System Design ( End-to-End) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#2hj9dwrtuOI |
| j8ROg_umdUg | Similar Listings Recommendation System \| ML System Design ( Vacation Rental Platform) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#j8ROg_umdUg |
| 3ibHaevcJ3E | Ad Click Prediction on Social Platforms \| ML System Design | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#3ibHaevcJ3E |
| 8KdmND6TX8M | Video Recommendation System \| ML System Design Explained | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#8KdmND6TX8M |
| QtU1dv_NJf4 | Harmful Content Detection \| Machine Learning System Design ( End-to-End) | none named in title | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#QtU1dv_NJf4 |
| F6Irf8Ow06g | Designing Linkedln's People you may know \| End-to-End ML System Design | Linkedln | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#F6Irf8Ow06g |
| gQcaFmljdng | Designing YouTube Video Search l End-to-End ML System Design | YouTube | repo URL / code blocks / diagrams inside video: UNKNOWN | INFERRED(title)/UNKNOWN(video) | docs/research/playlists/data-ml-ops.json#gQcaFmljdng |

## Strategic filter

| Finding | Evidence class | Filter | Rationale |
|---|---|---|---|
| Packet inventory for data-ml-ops | SEEN | ADOPT | Use the 102 verbatim rows as the canonical inventory baseline. |
| code, repos, books and diagrams named in titles as a graded layer | INFERRED | ADAPT | Convert metadata into an evidence-classed dossier row; keep the packet unmodified. |
| Subscriber-count strings in channel | LIMITATION | AVOID | Never treat "2.1M"/"874K" as a channel identity or authority proof. |
| Local thumbnail + graded ledger | SEEN | BEAT | Beat URL-only metadata with archived file citations and per-claim class discipline. |

## Focus-specific notes

No additional structured annex for Code / artifact hunt; all 102 item rows, four buckets, step log and strategic filter are above.

## Closing report

- Done: 102/102 links recorded with an item-level row and 30 ledger entries per link; 102/102 thumbnails cited by local file.
- Evidence classes: INFERRED 102 for this dossier's focus rows; ledger-wide SEEN 1291, UNKNOWN 199, INFERRED 1293, LIMITATION 298.
- Not done: transcript/caption/frame extraction; no in-video claim is made (UNKNOWN with named resolution step).
- Open gates: C06/C11 technical review before any hypothesis is implemented; C12 security and C01 POPIA screens before any data service; human authorisation for deployment or external communications.
- Next action: re-run `node docs/research/playlists/dossiers/data-ml-ops/generate.mjs --verify` after any packet change; contradictions remain queued to crd-research-ops.

**End of dossier 09.**

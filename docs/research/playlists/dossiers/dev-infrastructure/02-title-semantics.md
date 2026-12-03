# 02-title-semantics — dev-infrastructure RnD dossier

| Field | Value |
|---|---|
| Program | SC-REA-NEOBANK-5.0 |
| Owner | RND-02 title semantics analyst (squad RND-01..RND-20, C06/C11 gate) |
| Date | 2026-12-03T13:56:27.587Z |
| Evidence convention | `SEEN` / `INFERRED` / `LIMITATION` / `UNKNOWN` with citation; no claim without a class |
| Canonical status | UnConsolidated derived view — `.stremiium/` and physical workspace evidence win |
| Focus (one variable) | title tokens, claims, named entities, framing |

## Six-field record

- **Purpose**: Grade title-level semantics for every link without assuming in-video content.
- **Inputs**: docs/research/playlists/dev-infrastructure.json (`links[*].title`)
- **Outputs**: `02-title-semantics.md` (178 rows)
- **Owning council**: SC-REA-NEOBANK-5.0 / RnD council, captain RND-01..RND-20, gate C06/C11 (RND-02 title semantics analyst).
- **Evidence class**: Title string SEEN; tokens/entities/framing INFERRED from the verbatim string
- **Cross-reference**: `06-taxonomy.md`, `09-artifact-hunt.md`

## Step log

1. **DECLARE_FOCUS** — tool: `.stremiium/skills/rnd-single-focus-loop/SKILL.md#Steps.1`; output: one variable, "title tokens, claims, named entities, framing", and one improvement dimension, "entity extraction restricted to a fixed list so no entity is invented".
2. **LOAD_ITEM** — tool: `read` on `docs/research/playlists/dev-infrastructure.json`; output: 178 links, 6 playlists, 178 unique videoIds.
3. **EXTRACT** — tool: `node _generate.js` reader; output: 178 item-level rows in `02-title-semantics.md`; fields copied verbatim from `links[*]`.
4. **GRADE** — tool: `.stremiium/skills/video-metadata-forensics/SKILL.md#GRADE`; output: packet fields SEEN with `#links[i].field` citations; in-video content UNKNOWN with resolution step "Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.".
5. **RECORD** — tool: `_generate.js`; output: one row per link in `02-title-semantics.md` and 1074 cited claims in `evidence-ledger.json`.
6. **VERIFY** — tool: `node _validate.js`; output: coverage and citation metrics recorded in `AAA-REVIEW.md`; mismatches queued to `19-contradictions.md`, never silently corrected.
7. **IMPROVE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.7`; output: one dimension changed — entity extraction restricted to a fixed list so no entity is invented.
8. **ITERATE** — tool: `rnd-single-focus-loop/SKILL.md#Steps.8`; output: 178 passes completed, one link per pass; no summary substituted for an item row.

## Item-level title semantics (178 rows)

Entity detection is a fixed allow-list; absence in this list is not absence in the video.

| # | videoId | Title (verbatim) | Tokens | Named entities | Framing | Class/citation | Filter |
|---|---|---|---|---|---|---|---|
| 1 | UEAMfLPZZhE | Distributed Systems 1.1: Introduction | (none) | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[0].title) | ADOPT |
| 2 | 1F3DEq8ML1U | Distributed Systems 1.2: Computer networking | computer · networking | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[1].title) | ADOPT |
| 3 | S2osKiqQG9s | Distributed Systems 1.3: RPC (Remote Procedure Call) | rpc · remote · procedure · call | RPC | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[2].title) | ADAPT |
| 4 | MDuWnzVnfpI | Distributed Systems 2.1: The two generals problem | two · generals · problem | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[3].title) | ADOPT |
| 5 | LoGx_ldRBU0 | Distributed Systems 2.2: The Byzantine generals problem | byzantine · generals · problem | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[4].title) | ADAPT |
| 6 | y8f7ZG_UnGI | Distributed Systems 2.3: System models | models | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[5].title) | ADOPT |
| 7 | 43TDfUNsM3E | Distributed Systems 2.4: Fault tolerance | fault · tolerance | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[6].title) | ADOPT |
| 8 | FQ_2N3AQu0M | Distributed Systems 3.1: Physical time | physical · time | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[7].title) | ADAPT |
| 9 | mAyW-4LeXZo | Distributed Systems 3.2: Clock synchronisation | clock · synchronisation | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[8].title) | ADAPT |
| 10 | OKHIdpOAxto | Distributed Systems 3.3: Causality and happens-before | causality · happens · before | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[9].title) | ADAPT |
| 11 | x-D8iFU1d-o | Distributed Systems 4.1: Logical time | logical · time | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[10].title) | ADAPT |
| 12 | A8oamrHf_cQ | Distributed Systems 4.2: Broadcast ordering | broadcast · ordering | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[11].title) | ADOPT |
| 13 | 77qpCahU3fo | Distributed Systems 4.3: Broadcast algorithms | broadcast · algorithms | (none) | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[12].title) | ADOPT |
| 14 | mBUCF1WGI_I | Distributed Systems 5.1: Replication | replication | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[13].title) | ADAPT |
| 15 | uNxl3BFcKSA | Distributed Systems 5.2: Quorums | quorums | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[14].title) | ADAPT |
| 16 | mlWOQuO55PE | Distributed Systems 5.3: State machine replication | state · machine · replication | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[15].title) | ADAPT |
| 17 | rN6ma561tak | Distributed Systems 6.1: Consensus | consensus | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[16].title) | ADAPT |
| 18 | uXEYuDwm7e4 | Distributed Systems 6.2: Raft | raft | Raft | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[17].title) | ADAPT |
| 19 | -_rdWB9hN1c | Distributed Systems 7.1: Two-phase commit | two · phase · commit | Two-phase commit | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[18].title) | ADAPT |
| 20 | noUNH3jDLC0 | Distributed Systems 7.2: Linearizability | linearizability | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[19].title) | ADAPT |
| 21 | 9uCP3qHNbWw | Distributed Systems 7.3: Eventual consistency | eventual · consistency | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[20].title) | ADAPT |
| 22 | OqqliwwG0SM | Distributed Systems 8.1: Collaboration software | collaboration · software | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[21].title) | ADOPT |
| 23 | oeycOVX70aE | Distributed Systems 8.2: Google's Spanner | google · spanner | Spanner | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[22].title) | ADAPT |
| 24 | cQP8WApzIQQ | Lecture 1: Introduction | (none) | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[23].title) | ADOPT |
| 25 | gA4YXUJX7t8 | Lecture 2: RPC and Threads | rpc · threads | RPC | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[24].title) | ADAPT |
| 26 | EpIgvowZr00 | Lecture 3: GFS | gfs | GFS | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[25].title) | ADAPT |
| 27 | M_teob23ZzY | Lecture 4: Primary-Backup Replication | primary · backup · replication | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[26].title) | ADAPT |
| 28 | UzzcUS2OHqo | Lecture 5: Go, Threads, and Raft | threads · raft | Raft | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[27].title) | ADAPT |
| 29 | 64Zp3tzNbpE | Lecture 6: Fault Tolerance: Raft (1) | fault · tolerance · raft | Raft | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[28].title) | ADAPT |
| 30 | 4r8Mz3MMivY | Lecture 7: Fault Tolerance: Raft (2) | fault · tolerance · raft | Raft | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[29].title) | ADAPT |
| 31 | pbmyrNjzdDk | Lecture 8: Zookeeper | zookeeper | Zookeeper | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[30].title) | ADOPT |
| 32 | IXHzbCuADt0 | Lecture 9: More Replication, CRAQ | more · replication · craq | CRAQ | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[31].title) | ADAPT |
| 33 | jJSh54J1s5o | Lecture 10: Cloud Replicated DB, Aurora | cloud · replicated · aurora | Aurora | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[32].title) | ADAPT |
| 34 | -pKNCjUhPjQ | Lecture 11: Cache Consistency: Frangipani | cache · consistency · frangipani | Frangipani | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[33].title) | ADAPT |
| 35 | aDp99WDIM_4 | Lecture 12: Distributed Transactions | transactions | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[34].title) | ADAPT |
| 36 | 4eW5SWBi7vs | Lecture 13: Spanner | spanner | Spanner | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[35].title) | ADAPT |
| 37 | Cw6Nj2evjSs | Lecture 14: Optimistic Concurrency Control | optimistic · concurrency · control | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[36].title) | ADAPT |
| 38 | mzIoSW-cInA | Lecture 15: Big Data: Spark | big · data · spark | Spark | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[37].title) | ADAPT |
| 39 | Myp8z0ybdzM | Lecture 16: Cache Consistency: Memcached at Facebook | cache · consistency · memcached · facebook | Memcached | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[38].title) | ADAPT |
| 40 | fR_NB714EAI | Lecture 17: COPS, Causal Consistency | cops · causal · consistency | COPS | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[39].title) | ADAPT |
| 41 | UKdLJ7-0iFM | Lecture 18: Fork Consistency, Certificate Transparency | fork · consistency · certificate · transparency | Certificate Transparency | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[40].title) | ADAPT |
| 42 | K_euhRou98Y | Lecture 19: Bitcoin | bitcoin | Bitcoin | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[41].title) | AVOID |
| 43 | XvXK_vZ0BNw | Lecture 20: Blockstack | blockstack | Blockstack | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[42].title) | AVOID |
| 44 | 7VbL89mKK3M | L1: What is a distributed system? | (none) | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[43].title) | ADOPT |
| 45 | pMQzLVK39Kk | L2: Why build a distributed system? | build | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[44].title) | ADOPT |
| 46 | BkSdD5VtyRM | L3: How to learn distributed systems | learn | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[45].title) | ADOPT |
| 47 | C8nLSLs0fNw | L4: What could go wrong? | could · wrong | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[46].title) | ADOPT |
| 48 | MnYlwjuGcg8 | L5: The many types of fail | many · types · fail | (none) | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[47].title) | ADOPT |
| 49 | _e4wNoTV3Gw | L6: Byzantine Fault Tolerance | byzantine · fault · tolerance | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[48].title) | ADAPT |
| 50 | LKpIirL8f-I | L7: SLIs SLOs and SLAs | slis · slos · slas | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[49].title) | ADOPT |
| 51 | QyKK8lcpzVQ | L8: Class Project | class · project | (none) | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[50].title) | BEAT |
| 52 | SRsK-ZXTeZ0 | L9: Paxos Simplified | paxos · simplified | Paxos | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[51].title) | ADAPT |
| 53 | GX4595KeZyc | L10: How Counterstrike Works (Time in Distributed Systems) | l10 · counterstrike · works · time | (none) | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[52].title) | ADAPT |
| 54 | LFZDpF_A-BE | L11: Introduction to Blockchain Consensus | l11 · blockchain · consensus | Blockchain | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[53].title) | AVOID |
| 55 | Jp7T9qtuRIE | L12: What is a Blockchain? | l12 · blockchain | Blockchain | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[54].title) | AVOID |
| 56 | f1ZJPEKeTEY | L13: Bitcoin Blockchain Consensus | l13 · bitcoin · blockchain · consensus | Bitcoin, Blockchain | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[55].title) | AVOID |
| 57 | MVPkHPEsC4Y | L14: Should you use Bitcoin consensus? | l14 · should · you · use · bitcoin · consensus | Bitcoin | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[56].title) | AVOID |
| 58 | W6qURtqrldc | L15: Distributed System Design Example (Unique ID) | l15 · design · example · unique | (none) | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[57].title) | ADOPT |
| 59 | k-Yaq8AHlFA | L16: The CAP Theorem | l16 · cap · theorem | CAP | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[58].title) | ADAPT |
| 60 | X0SAqsO1RxQ | Another Distributed Systems Course on YouTube! | another · course · youtube | (none) | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[59].title) | AVOID |
| 61 | Fm8iUFM2iWU | L17: Consistency Models in Distributed Systems | l17 · consistency · models | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[60].title) | ADAPT |
| 62 | 0JGDh2YzycI | UMass CS677 (Spring'24) -   Lecture 01 - Introduction to Distributed Systems | umass · cs677 | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[61].title) | ADOPT |
| 63 | vXUi06sBMTU | UMass CS677 (Spring'24) -   Lecture 02 -  Distributed Systems Architectures | umass · cs677 · architectures | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[62].title) | ADOPT |
| 64 | 57WmZRV_m6o | UMass CS677 (Spring'24) -   Lecture 03 -   Message oriented communication, remote procedure calls | umass · cs677 · message · oriented · communication · remote · procedure · calls | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[63].title) | ADAPT |
| 65 | cz5Oon-WQBw | UMass CS677 (Spring'24) -   Lecture 04 -   Remote Method Invocation | umass · cs677 · remote · method · invocation | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[64].title) | ADOPT |
| 66 | JmxuYJRz_dM | UMass CS677 (Spring'24) -   Lecture 05 -   Concurrency Models | umass · cs677 · concurrency · models | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[65].title) | ADAPT |
| 67 | IINPnOsDzg0 | UMass CS677 (Spring'24) -   Lecture 06 -   Distributed and Cluster Scheduling | umass · cs677 · cluster · scheduling | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[66].title) | ADAPT |
| 68 | Wq5nnU6GBzI | UMass CS677 (Spring'24) -   Lecture 07 -   Sustainable Computing | umass · cs677 · sustainable · computing | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[67].title) | ADOPT |
| 69 | VfErW42Tt_Q | UMass CS677 (Spring'24) - Lecture 08 - Virtualization | umass · cs677 · virtualization | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[68].title) | ADAPT |
| 70 | LTWZlOSAYzk | UMass CS677 (Spring'24) - Lecture 09 - OS Virtualization | umass · cs677 · virtualization | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[69].title) | ADAPT |
| 71 | IYj_9Kb0azw | UMass CS677 (Spring'24) -   Lecture 10 -   Process and VM Migration | umass · cs677 · process · migration | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[70].title) | ADAPT |
| 72 | eG0wE_M94JM | UMass CS677 (Spring'24) -   Lecture 11 -   Cloud Computing | umass · cs677 · cloud · computing | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[71].title) | ADAPT |
| 73 | u0yYjN0OBmA | UMass CS677 (Spring'24) -   Lecture 12 -  Clock Synchronization and Logical Clocks | umass · cs677 · clock · synchronization · logical · clocks | Logical Clocks | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[72].title) | ADAPT |
| 74 | U1vAEUHjCro | UMass CS677 (Spring'24) - Lecture 13 - Vector Clocks | umass · cs677 · vector · clocks | Vector Clocks | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[73].title) | ADAPT |
| 75 | HzynQENHG7Q | UMass CS677 (Spring'24) - Lecture 14 - Leader Election, Distributed Locks | umass · cs677 · leader · election · locks | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[74].title) | ADAPT |
| 76 | lKDsCGPaPx0 | UMass CS677 (Spring'24) - Lecture 15 - Distributed Transactions | umass · cs677 · transactions | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[75].title) | ADAPT |
| 77 | X5Ukd7DrblU | UMass CS677 (Spring'24) - Lecture 16 - Consistency Models | umass · cs677 · consistency · models | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[76].title) | ADAPT |
| 78 | S0lX1mf-fCk | UMass CS677 (Spring'24) - Lecture 17 - Replication in distributed systems | umass · cs677 · replication | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[77].title) | ADAPT |
| 79 | CgeW_YbriB8 | UMass CS677 (Spring'24) - Lecture 18 - Byzantine Fault Tolerance (BFT) | umass · cs677 · byzantine · fault · tolerance · bft | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[78].title) | ADAPT |
| 80 | Ht38U8V3RPA | UMass CS677 (Spring'24) - Lecture 19 - Distributed consensus, paxos, RAFT | umass · cs677 · consensus · paxos · raft | Raft, Paxos | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[79].title) | ADAPT |
| 81 | 76eHUzU13Fc | UMass CS677 (Spring'24) - Lecture 20 - Distributed Web Services | umass · cs677 · web · services | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[80].title) | ADOPT |
| 82 | wUhqLOYC0G0 | UMass CS677 (Spring'24) - Lecture 21 - Edge computing, web caching | umass · cs677 · edge · computing · web · caching | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[81].title) | ADAPT |
| 83 | NhAQU-7u-gg | UMass CS677 (Spring'24) - Lecture 22 - Distributed file systems | umass · cs677 · file | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[82].title) | ADAPT |
| 84 | V4jAaLjOGt0 | UMass CS677 (Spring'24) - Lecture 23 - xFS, Coda, HDFS, GFS | umass · cs677 · xfs · coda · hdfs · gfs | HDFS, GFS | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[83].title) | ADAPT |
| 85 | pRVE0ZM2nRk | UMass CS677 Spring'24 - Lecture 24 - Distributed Middleware | umass · cs677 · middleware | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[84].title) | ADAPT |
| 86 | NDkf2vzfxOA | UMass CS677 (Spring'24) - Lecture 25 - Distributed Systems Security | umass · cs677 · security | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[85].title) | ADAPT |
| 87 | rZPRjLMWOao | CSE138 (Distributed Systems) L1: logistics/administrivia; distributed systems: what and why? | cse138 · logistics · administrivia | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[86].title) | ADOPT |
| 88 | 3J9lqpMjA2I | CSE138 (Distributed Systems) L2: time and clocks, causality and happens-before, network models | cse138 · time · clocks · causality · happens · before · network · models | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[87].title) | ADAPT |
| 89 | UqY1tF3zxjc | CSE138 (Distributed Systems) L3: partial orders, total orders, Lamport clocks, vector clocks | cse138 · partial · orders · total · orders · lamport · clocks · vector | Vector Clocks, Lamport clocks, Lamport | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[88].title) | ADAPT |
| 90 | 5BHizc7BPyE | CSE138 (Distributed Systems) L4: vector clocks, FIFO/causal/totally-ordered delivery | cse138 · vector · clocks · fifo · causal · totally · ordered · delivery | Vector Clocks | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[89].title) | ADAPT |
| 91 | buBGyECx69c | CSE138 (Distributed Systems) L5: recap of FIFO/causal/TO delivery, implementing causal broadcast | cse138 · recap · fifo · causal · delivery · implementing · causal · broadcast | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[90].title) | ADAPT |
| 92 | WK3FuD7f9g8 | CSE138 (Distributed Systems) L6: Chandy-Lamport snapshot algorithm | cse138 · chandy · lamport · snapshot · algorithm | Chandy-Lamport, Lamport | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[91].title) | ADAPT |
| 93 | 2LiHI9hGa7c | CSE138 (Distributed Systems) L7: safety and liveness, fault models, two generals problem | cse138 · safety · liveness · fault · models · two · generals · problem | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[92].title) | ADOPT |
| 94 | 4hMkMpfKJkA | CSE138 (Distributed Systems) L8: forms of fault tolerance, reliable delivery, reliable broadcast | cse138 · forms · fault · tolerance · reliable · delivery · reliable · broadcast | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[93].title) | ADOPT |
| 95 | n5zwre0phXI | CSE138 (Distributed Systems) L9: primary-backup replication, chain replication, latency & throughput | cse138 · primary · backup · replication · chain · replication · latency · throughput | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[94].title) | ADAPT |
| 96 | OTJlPJiTqRo | CSE138 (Distributed Systems) L10: determinism, consistency models, intro to consensus | cse138 · l10 · determinism · consistency · models · intro · consensus | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[95].title) | ADAPT |
| 97 | fYfX9IGUiVw | CSE138 (Distributed Systems) L11: more on consensus, the FLP result, the Paxos protocol | cse138 · l11 · more · consensus · flp · result · paxos · protocol | Paxos | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[96].title) | ADAPT |
| 98 | wHpB44jtS4g | CSE138 (Distributed Systems) L12: Paxos and consensus wrap-up, passive/active replication | cse138 · l12 · paxos · consensus · wrap · passive · active · replication | Paxos | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[97].title) | ADAPT |
| 99 | InctqJZwCdo | CSE138 (Distributed Systems) L13: eventual consistency, availability, conflict resolution | cse138 · l13 · eventual · consistency · availability · conflict · resolution | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[98].title) | ADAPT |
| 100 | 9KX2wvAgVSo | CSE138 (Distributed Systems) L14: Dynamo: Merkle trees, quorum consistency, tail latency | cse138 · l14 · dynamo · merkle · trees · quorum · consistency · tail | Dynamo, Merkle trees | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[99].title) | ADAPT |
| 101 | uNQGP0yupn0 | CSE138 (Distributed Systems) L15: introduction to sharding; consistent hashing | cse138 · l15 · sharding · consistent · hashing | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[100].title) | ADAPT |
| 102 | WlYUt9wgi38 | CSE138 (Distributed Systems) guest lecture from Cyrus Hall: "Heterogeneous Distributed Systems" | cse138 · guest · cyrus · hall · heterogeneous | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[101].title) | ADOPT |
| 103 | sGuGBkH79iI | CSE138 (Distributed Systems) L16: MapReduce | cse138 · l16 · mapreduce | MapReduce | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[102].title) | ADAPT |
| 104 | M-do5QhglGU | CSE138 (Distributed Systems) L17: MapReduce wrap-up; the math behind replica conflict resolution | cse138 · l17 · mapreduce · wrap · math · behind · replica · conflict | MapReduce | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[103].title) | ADAPT |
| 105 | hXoKhQzmlko | CSE138 (Distributed Systems) L18: ask me anything | cse138 · l18 · ask · anything | (none) | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[104].title) | BEAT |
| 106 | Azyizl9w2xo | What is Distributed Systems \| Introduction \| Lec-01 \| Bhanu Priya | lec · bhanu · priya | (none) | concept | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[105].title) | ADOPT |
| 107 | wLzIhhLQlqk | Distributed Systems \| Characteristics \| Lec-02 \| Bhanu Priya | characteristics · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[106].title) | ADOPT |
| 108 | AmW7s7qd4mo | Distributed Systems \| Applications \| Lec-03 \| Bhanu Priya | applications · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[107].title) | ADOPT |
| 109 | p8exeStSUMs | distributed system with example \| Lec-04 \| Bhanu Priya | example · lec · bhanu · priya | (none) | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[108].title) | ADOPT |
| 110 | MOOSjYWdjYU | architecture of distributed system \| Lec-05 \| Bhanu Priya | architecture · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[109].title) | ADOPT |
| 111 | XwEUQp7iV8c | Distributed Systems \| Advantage \| Disadvantages \| Issues \| Lec-06 \| Bhanu Priya | advantage · disadvantages · issues · lec · bhanu · priya | (none) | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[110].title) | ADOPT |
| 112 | VNRmsACNSaY | distributed computing models \| Fundamental & Architectural \| Lec-07 \| Bhanu Priya | computing · models · fundamental · architectural · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[111].title) | ADOPT |
| 113 | SKtR7NVxYFA | Architectural Model \| Client Server \| Distributed Systems \| Lec-08 \| Bhanu Priya | architectural · model · client · server · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[112].title) | ADOPT |
| 114 | -raiKzCpAjI | Architectural Model \| Peer to Peer Model \| Distributed Systems \| Lec-09 \| Bhanu Priya | architectural · model · peer · peer · model · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[113].title) | ADOPT |
| 115 | dQ5OhyAwXVg | Fundamental Models \| Distributed Systems \| Lec-10 \| Bhanu Priya | fundamental · models · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[114].title) | ADOPT |
| 116 | MtrcTjJfWSY | Network Operating System \| Distributed Systems \| Lec-11 \| Bhanu Priya | network · operating · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[115].title) | ADAPT |
| 117 | -OTP2O-UHhI | Distributed Operating system \| Lec-12 \| Bhanu Priya | operating · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[116].title) | ADAPT |
| 118 | mnz22bmvR_k | Middleware Operating System \| Distributed Systems \| Lec-13 \| Bhanu Priya | middleware · operating · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[117].title) | ADAPT |
| 119 | X-e8UPA6Ps0 | Communication in Distributed Systems \| Lec-14 \| Bhanu Priya | communication · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[118].title) | ADAPT |
| 120 | QnEPCfwek98 | Communication Protocols \| Distributed Systems \| Lec-15 \| Bhanu Priya | communication · protocols · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[119].title) | ADAPT |
| 121 | ofGRixU8YrE | Layered Protocol \| Part-1/2 \| Distributed Systems \| Lec-16 \| Bhanu Priya | layered · protocol · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[120].title) | ADAPT |
| 122 | wn94ENxEsxk | Layered Protocol \| Part-2/2 \| Distributed Systems \| Lec-17 \| Bhanu Priya | layered · protocol · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[121].title) | ADAPT |
| 123 | 1LCmOHod1b4 | Remote Procedure call in Distributed System \| RPC \| Introduction \| Lec-18 \| Bhanu Priya | remote · procedure · call · rpc · lec · bhanu · priya | RPC | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[122].title) | ADAPT |
| 124 | DCdfHKY5p8I | Remote Procedure call in Distributed System \| RPC \| Steps \| Lec-19 \| Bhanu Priya | remote · procedure · call · rpc · steps · lec · bhanu · priya | RPC | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[123].title) | ADAPT |
| 125 | Ojouctb4uzw | Remote Procedure call in Distributed System with Example \| RPC \| Lec-20 \| Bhanu Priya | remote · procedure · call · example · rpc · lec · bhanu · priya | RPC | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[124].title) | ADAPT |
| 126 | _DisPAaBZqI | Remote procedure call  \| RPC \| Implementation issue \| Distributed Systems \| Lec-21 \| Bhanu Priya | remote · procedure · call · rpc · implementation · issue · lec · bhanu | RPC | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[125].title) | ADAPT |
| 127 | zwIOj2jWudk | Remote Procedure call \| RPC \| Advantages \| Disadvantages \| Distributed System \| Lec-22 \| Bhanu Priya | remote · procedure · call · rpc · advantages · disadvantages · lec · bhanu | RPC | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[126].title) | ADAPT |
| 128 | ZXnuMY-C1so | RMI architecture \| Distributed Systems \| Lec-23 \| Bhanu Priya | rmi · architecture · lec · bhanu · priya | RMI | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[127].title) | ADAPT |
| 129 | fmZRT5yC7Wc | RMI \| Remote Method Invocation \| Stub and Skeleton \| Distributed Systems \| Lec-24 \| Bhanu Priya | rmi · remote · method · invocation · stub · skeleton · lec · bhanu | RMI | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[128].title) | ADAPT |
| 130 | YVEFS_aJznk | RMI in distributed system \| Remote Method Invocation \| Working \| Lec-25 \| Bhanu Priya | rmi · remote · method · invocation · working · lec · bhanu · priya | RMI | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[129].title) | ADAPT |
| 131 | Ui87uiV2PTY | Message Passing Model \| Algorithm \| Distributed Systems \| Lec-26 \| Bhanu Priya | message · passing · model · algorithm · lec · bhanu · priya | (none) | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[130].title) | ADAPT |
| 132 | BNvmfIhgBoo | Message Passing \| Modeling Channel \| Processor  \| Distributed Systems \| Lec-27 \| Bhanu Priya | message · passing · modeling · channel · processor · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[131].title) | ADAPT |
| 133 | z6PQGVcKXrk | Bully Algorithm \| Introduction \| Distributed System \| Lec-28 \| Bhanu Priya | bully · algorithm · lec · bhanu · priya | Bully Algorithm | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[132].title) | ADAPT |
| 134 | R1FfoED7OGo | Bully Algorithm \| Example  \| Distributed System \| Lec-29 \| Bhanu Priya | bully · algorithm · example · lec · bhanu · priya | Bully Algorithm | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[133].title) | ADAPT |
| 135 | pOhEVBTBwm0 | Ring algorithm in distributed system \| Lec-30 \| Bhanu Priya | ring · algorithm · lec · bhanu · priya | (none) | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[134].title) | ADOPT |
| 136 | RSA7bQImkM8 | Ring algorithm \| Example \| Distributed System \| Lec-31 \| Bhanu Priya | ring · algorithm · example · lec · bhanu · priya | (none) | case-study/practice | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[135].title) | ADOPT |
| 137 | QkV_5lNF1Lw | Message Passing Interface \| MPI \| Distributed Systems \| Lec-32 \| Bhanu Priya | message · passing · interface · mpi · lec · bhanu · priya | MPI | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[136].title) | ADAPT |
| 138 | snrmXBH03LU | Parallel Virtual Machine \| MPI \| Differences \| Distributed System \| Lec-34 \| Bhanu Priya | parallel · virtual · machine · mpi · differences · lec · bhanu · priya | MPI | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[137].title) | ADAPT |
| 139 | wmMEbrGq_nU | Process and Threads \| Distributed System \| Lec-35 \| Bhanu Priya | process · threads · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[138].title) | ADOPT |
| 140 | iKJiRLu8FKA | Process and Threads difference \| Distributed System \| Lec-36 \| Bhanu Priya | process · threads · difference · lec · bhanu · priya | (none) | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[139].title) | ADOPT |
| 141 | klorWr04oQg | Threads in distributed system \| Distributed System \| Lec-37 \| Bhanu Priya | threads · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[140].title) | ADOPT |
| 142 | -L7FCspdGGY | Code migration in Distributed System \| Lec-38 \| Bhanu Priya | code · migration · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[141].title) | ADAPT |
| 143 | odAqkr-meG8 | Migration models in Distributed System \| Lec-39 \| Bhanu Priya | migration · models · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[142].title) | ADAPT |
| 144 | nEb0BCNbbCw | Resource migration in Distributed System \| Lec-40 \| Bhanu Priya | resource · migration · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[143].title) | ADAPT |
| 145 | yrdwsDxINps | Software agents in Distributed System \| Lec-41 \| Bhanu Priya | software · agents · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[144].title) | ADOPT |
| 146 | zbD12lQ4L-c | Distributed Objects \| Distributed System \| Lec-42 \| Bhanu Priya | objects · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[145].title) | ADAPT |
| 147 | 5dz1JGMqn0U | Distributed Objects \| Evolution \| Distributed Systems \| Lec-43 \| Bhanu Priya | objects · evolution · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[146].title) | ADAPT |
| 148 | aEOfsRKTlv0 | CORBA Architecture \| Part-1/2 \| Distributed Systems \| Lec-45 \| Bhanu Priya | corba · architecture · lec · bhanu · priya | CORBA | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[147].title) | ADAPT |
| 149 | eJqJFk7Gp8k | CORBA \| Service \| Advantages \|  Disadvantages \| Distributed System \| Lec-47 \| Bhanu Priya | corba · service · advantages · disadvantages · lec · bhanu · priya | CORBA | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[148].title) | ADAPT |
| 150 | LByuGEoGPzU | Synchronisation \| Distributed Systems \| Lec-48 \| Bhanu Priya | synchronisation · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[149].title) | ADOPT |
| 151 | aiJTAqu4gxs | Clock Synchronisation \| Distributed Systems \| Lec-49 \| Bhanu Priya | clock · synchronisation · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[150].title) | ADAPT |
| 152 | SYwYrHKbNG8 | Clock Synchronisation \| Different Types \| Distributed Systems \| Lec-50 \| Bhanu Priya | clock · synchronisation · different · types · lec · bhanu · priya | (none) | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[151].title) | ADAPT |
| 153 | Lr5WfwUyu0o | Physical Clock \| Distributed Systems \| Lec-51 \| Bhanu Priya | physical · clock · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[152].title) | ADAPT |
| 154 | ZDTJaYKHoLg | Physical Clock algorithm in Distributed system \| Christian's \| Lec-53 \| Bhanu Priya | physical · clock · algorithm · christian · lec · bhanu · priya | Christian | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[153].title) | ADAPT |
| 155 | dFfY8L75T0Q | Berkeley Physical Clock Algorithm \| Physical Clock \|  Distributed Systems \| Lec-54 \| Bhanu Priya | berkeley · physical · clock · algorithm · physical · clock · lec · bhanu | Berkeley | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[154].title) | ADAPT |
| 156 | MbiwvA_pvFE | Logical Clocks \| Distributed Systems \| Lec-55 \| Bhanu Priya | logical · clocks · lec · bhanu · priya | Logical Clocks | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[155].title) | ADAPT |
| 157 | mo8OPP5FCTg | Lamport's Logical Clock \| Algorithm \| Part-1/2 \| Distributed Systems \| Lec-56 \| Bhanu Priya | lamport · logical · clock · algorithm · lec · bhanu · priya | Lamport | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[156].title) | ADAPT |
| 158 | cc3vjDHWYx8 | Lamport's Logical Clock \| Algorithm \| Part-2/2 \| Distributed Systems \| Lec-57 \| Bhanu Priya | lamport · logical · clock · algorithm · lec · bhanu · priya | Lamport | procedure | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[157].title) | ADAPT |
| 159 | D_XLu653GOo | Distributes Mutual Exclusion \| Distributed Systems \| Lec-58 \| Bhanu Priya | distributes · mutual · exclusion · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[158].title) | ADAPT |
| 160 | U6nNfCMADTM | Transaction Execution \| Centralised \| Distributed Systems \| Lec-59 \| Bhanu Priya | transaction · execution · centralised · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[159].title) | ADAPT |
| 161 | Atn7NMgaRbw | Distributed Transaction \| Requirements\| Distributed Systems \| Lec-60 \| Bhanu Priya | transaction · requirements · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[160].title) | ADAPT |
| 162 | W-TadPbi--A | Two phase Commit Protocol \| Transaction \| Distributed Systems \| Lec-61 \| Bhanu Priya | two · phase · commit · protocol · transaction · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[161].title) | ADAPT |
| 163 | 45o1d_k76S0 | security in distributed system \| Threats \| Lec-62 \| Bhanu Priya | security · threats · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[162].title) | ADAPT |
| 164 | BUgTJ7IXNnY | Security Mechanisms \| Distributed Systems \| Lec-63 \| Bhanu Priya | security · mechanisms · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[163].title) | ADAPT |
| 165 | QyR4TIbEJjo | Distributed database \| Introduction \| Distributed Systems \| Lec-64 \| Bhanu Priya | database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[164].title) | ADAPT |
| 166 | E2W90VyhfMw | Distributed Database \| Types \| Distributed Systems \| Lec-65 \| Bhanu Priya | database · types · lec · bhanu · priya | (none) | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[165].title) | ADAPT |
| 167 | vuApQk27Jus | Distributed database  \| Architecture \| Distributed Systems \| Lec-66 \| Bhanu Priya | database · architecture · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[166].title) | ADAPT |
| 168 | GzDvynMxMFg | Fragmentation in Distributed database \| Distributed Systems \| Lec-67 \| Bhanu Priya | fragmentation · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[167].title) | ADAPT |
| 169 | 7FMTEmyyXHY | Data Replication in Distributed Database \| Distributed Systems \| Lec-68 \| Bhanu Priya | data · replication · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[168].title) | ADAPT |
| 170 | SI8GrBH47Oo | Query Processing \| Optimization \| Distributed database systems \| Lec-69 \| Bhanu Priya | query · processing · optimization · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[169].title) | ADAPT |
| 171 | D8OmES6dHJM | Distributed Transaction Model  \| Distributed Systems \| Lec-70 \| Bhanu Priya | transaction · model · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[170].title) | ADAPT |
| 172 | 5YxEBD2jRXI | Recovery in Distributed Database \| Distributed  Systems \| Lec-71\| Bhanu Priya | recovery · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[171].title) | ADAPT |
| 173 | 0FQUJiAg5R8 | Concurrency Problems in Distributed Database \| Distributed  Systems \| Lec-72 \| Bhanu Priya | concurrency · problems · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[172].title) | ADAPT |
| 174 | lhBo6uidRJQ | Concurrency control in Distributed Database \| Distributed  Systems \| Lec-73 \| Bhanu Priya | concurrency · control · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[173].title) | ADAPT |
| 175 | 8VajmNIHEI4 | Parallel Databases in Distributed database \| Distributed  Systems \| Lec-74 \| Bhanu Priya | parallel · databases · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[174].title) | ADAPT |
| 176 | 6BFrbitNQto | Parallel database \| Parameters \| Distributed Database \| Lec-75 \| Bhanu Priya | parallel · database · parameters · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[175].title) | ADAPT |
| 177 | tFS0qiimHPY | Parallel Database \| Types of Architecture \| Distributed Database \| Lec-76 \| Bhanu Priya | parallel · database · types · architecture · database · lec · bhanu · priya | (none) | comparison | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[176].title) | ADAPT |
| 178 | _4lNvHjBxlY | Parallel Query Evaluation \| Distributed Database \| Lec-77 \| Bhanu Priya | parallel · query · evaluation · database · lec · bhanu · priya | (none) | concept extension | INFERRED (title SEEN: docs/research/playlists/dev-infrastructure.json#links[177].title) | ADAPT |

## Four evidentiary buckets

### Evidence (Seen)

178 verbatim title strings at `docs/research/playlists/dev-infrastructure.json#links[i].title`.

### Recovered Graph (Synthesised)

Framing labels concept / case-study / procedure / comparison are INFERRED from title tokens only, with a fixed allow-list of named systems.

### Limitations

Titles may be marketing labels; semantic claims about spoken content are not permitted (LIMITATION, `video-metadata-forensics/SKILL.md#Boundaries`).

### Unknowns

What any title claim actually means inside the video — Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then re-grade in-video claims.

## Strategic filter

Applied across all 178 links on title/duration evidence only: **ADOPT 43 · ADAPT 126 · AVOID 7 · BEAT 2**.

| Filter | Meaning | Evidence basis |
|---|---|---|
| ADOPT | Reuse as canonical courseware or runbook source (RND-06/11/16 evidence basis). | docs/research/playlists/dev-infrastructure.json#links[*].title |
| ADAPT | Translate into the neobank context; do not copy implementation claims without transcript verification. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| AVOID | Out-of-scope direct adoption (separate category, gaming gate or non-lecture promo); record only as an inventory item. | docs/research/playlists/dev-infrastructure.json#links[*].title ; #links[*].durationSeconds |
| BEAT | Build a superior internal drill or artefact; the source title signals a practice gap, not a verified defect. | docs/research/playlists/dev-infrastructure.json#links[*].title |

No title-derived semantic claim is promoted to a verified curriculum fact.

## Contradiction register

Disagreements are recorded, not harmonised; see `19-contradictions.md` and `evidence-ledger.json` claims with class `LIMITATION`.

## Closing report

- **Done**: 178/178 title rows graded and cross-linked to ledger claims.
- **Evidence classes**: SEEN for verbatim packet fields and archived JPEG files; INFERRED for title/duration-derived classification and hypotheses; LIMITATION for verified capability boundaries; UNKNOWN for in-video content and absent `channelUrl`.
- **Files touched**: `02-title-semantics.md`, `evidence-ledger.json`, `15-evidence-ledger.json`, `_generate.js`, `_validate.js`, `AAA-REVIEW.md`.
- **Not done and why**: no transcript, code, diagram or frame claims — see `video-metadata-forensics/SKILL.md#Boundaries`; no visual-motif description without opening the cited JPEG.
- **Open gates**: C06/C11 squad gate; FSCA/FICA/POPIA screen before any finance/data service ships; human authorisation before any external communication, regulated submission or production deployment.
- **Next action**: Pass high-signal titles (SLO, Raft, Spanner) to RND-11 as INFERRED hypotheses.


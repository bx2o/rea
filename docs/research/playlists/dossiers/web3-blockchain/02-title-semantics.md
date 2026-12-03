# 02 — Title semantics analyst (RND-02)

**Programme:** SC-REA-NEOBANK-5.0 · **Category:** web3-blockchain · **Owner:** RND-02 / C13 Web3 · **Date:** 2026-12-03 · **Canonical status:** UnConsolidated research packet (derived view; `.stremiium/` wins on conflict)
**Evidence convention:** `SEEN` = copied from cited packet/index field or directly opened thumbnail · `INFERRED` = deterministic rule over cited fields · `LIMITATION` = boundary + workaround · `UNKNOWN` = absent capability + named resolution step. No in-video speech, code, contract or diagram content is claimed.

## Six-field record

| Field | Value |
|---|---|
| Purpose | Extract title tokens, asserted claims, named entities and framing per link without treating a title as evidence of video content. |
| Inputs | `title` field of 629 packet rows |
| Outputs | `02-title-semantics.md` |
| Owning council | RND-02 / C13 Web3 — C13 Web3 (accountable); C12 Security consulted on all security-tagged rows; C03 record custody |
| Evidence class | title SEEN; tokens/claims/entities/framing INFERRED by deterministic rules in `_build/generate.js` |
| Cross-reference | RND-06 taxonomy; RND-09 artifact hunt; RND-19 contradictions |

## Step log (single-focus loop)

1. `node -e 'JSON.parse(fs.readFileSync(...))'` → packet parsed: 629 link rows, 6 playlists, 361 unique videoIds (`SEEN`, `docs/research/playlists/web3-blockchain.json`).
2. `node _build/generate.js` → built 629 row objects and 629 link ledger entries; derived fields tagged `INFERRED` with rule source (see `_build/generate.js`).
3. `read` on 19 archived thumbnail files → visual motifs `SEEN` for 19 IDs covering 35 link rows; all other motifs `UNKNOWN` with `Open the archived thumbnail file at the cited path in an image viewer and record the visual motif verbatim (as done for the 19 sampled IDs).`.
4. `VERIFY` — ordinal set 1…629 checked against packet `totalLinks=629`; counts quoted by axis.
5. `IMPROVE` — one dimension per pass: row coverage → field-copy fidelity → duplicate detection → motif sampling → ledger conformance. See `18-optimisation-log.md`.

## Item-level title semantics — 629 link rows

Claims and entities are **title-level assertions only**; they are not verified facts about the video or the subject.

| # | videoId | title (SEEN) | claims (INFERRED) | named entities (INFERRED) | framing (INFERRED) | citation |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | vIJYy9jXQOs | THE BEST Path To Become a Smart Contract Auditor | BEST | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#vIJYy9jXQOs |
| 2 | H-131Tcj8DU | The ULTIMATE 3-Step Smart Contract Auditing Guide: How To Get Started | 3; ULTIMATE | none-detected-by-rule | superlative-claim+instructional+methodology | docs/research/playlists/web3-blockchain.json#H-131Tcj8DU |
| 3 | 5g-Hzw5ind8 | Complete Smart Contract Auditing System | Complete | none-detected-by-rule | superlative-claim+methodology | docs/research/playlists/web3-blockchain.json#5g-Hzw5ind8 |
| 4 | sbR2XkcvOiI | From Zero to $10K+ in Smart Contract Security – Here’s How They Did It | $10K | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#sbR2XkcvOiI |
| 5 | GgwUpSZRiiU | MiloTruck's Smart Contract Auditing Methodology | none-detected-by-rule | MiloTruck | methodology | docs/research/playlists/web3-blockchain.json#GgwUpSZRiiU |
| 6 | C_orWHTGTbo | Smart Contract Auditors vs AI: Who's Here to Stay | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#C_orWHTGTbo |
| 7 | 3J9zTHGgq1k | How To Make 6 Figures+ With Smart Contract Audits | 6 | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#3J9zTHGgq1k |
| 8 | Uv16B0V0WMA | Smart Contract Auditing Beginners' Roadmap: How To Audit in 2025 | 2025 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#Uv16B0V0WMA |
| 9 | mPMp75bphHA | Learn Smart Contract Auditing for Free: Best CTFs Compared | Best | none-detected-by-rule | superlative-claim+instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#mPMp75bphHA |
| 10 | TichhHxQ0zs | Learn Smart Contract Hacking: Ultimate Guide | Ultimate | none-detected-by-rule | superlative-claim+instructional+career-economics | docs/research/playlists/web3-blockchain.json#TichhHxQ0zs |
| 11 | etKUT_GUGJ0 | Best Courses to Learn Smart Contract Auditing in 2025 | 2025; Best | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#etKUT_GUGJ0 |
| 12 | 7pHBl-qmCDU | Top 3 Smart Contract Auditor Certifications to Boost Your Career in Web3 Security | 3; Top | Web3 | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#7pHBl-qmCDU |
| 13 | oujkHzAH4_Q | 3 Reasons Smart Contract Auditing Is the Smartest Career Move Right Now | 3 | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#oujkHzAH4_Q |
| 14 | pUWmJ86X_do | Smart Contract Audits, Security, and DeFi FULL Course \| Learn smart contract auditing | FULL | DeFi | instructional | docs/research/playlists/web3-blockchain.json#pUWmJ86X_do |
| 15 | LLJQOYMGYu4 | 4 Best Ways to Make Money in Smart Contract Security | 4; Best | none-detected-by-rule | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#LLJQOYMGYu4 |
| 16 | XatbwCQ_HDY | How to Hack Smart Contracts: Beginner's Guide | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#XatbwCQ_HDY |
| 17 | KU6bvciWgRE | Developing Ethereum Smart Contracts for Beginners (Trailer) | none-detected-by-rule | Ethereum | instructional | docs/research/playlists/web3-blockchain.json#KU6bvciWgRE |
| 18 | a9_HPYlhCug | 01. Smart Contracts and Decentralized Apps 101 | 01.; 101 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#a9_HPYlhCug |
| 19 | QdG9xsOolJ4 | 02. Solidity Variables and Types (Smart Contract Tutorial) | 02. | Solidity | instructional | docs/research/playlists/web3-blockchain.json#QdG9xsOolJ4 |
| 20 | hcTPjpPvas8 | 03. Web3.js Tutorial - Attach a GUI to your Ethereum Smart Contract | 03.; 3. | Ethereum; Web3.js; Web3 | instructional | docs/research/playlists/web3-blockchain.json#hcTPjpPvas8 |
| 21 | L5Au5DY8eL4 | 04. Capturing Smart Contract Events in our User Interface (Solidity) | 04. | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#L5Au5DY8eL4 |
| 22 | U-5FHKq7weo | 05. Solidity Function Modifiers - Controlling Smart Contract Functions | 05. | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#U-5FHKq7weo |
| 23 | gfXewa4xmYE | 06. Solidity Mappings & Structs Tutorial | 06. | Solidity | instructional | docs/research/playlists/web3-blockchain.json#gfXewa4xmYE |
| 24 | qdDcXLxbxK0 | 07. Solidity Inheritance Tutorial & Deploying the Contract | 07. | Solidity | instructional | docs/research/playlists/web3-blockchain.json#qdDcXLxbxK0 |
| 25 | d_0LYO7EByk | 08. Finishing the Smart Contract and Using it on Ropsten | 08. | Ropsten | descriptive-only | docs/research/playlists/web3-blockchain.json#d_0LYO7EByk |
| 26 | wq56EAYZqGg | Hello Rust \| Learn Rust part 1 | 1 | Rust | instructional | docs/research/playlists/web3-blockchain.json#wq56EAYZqGg |
| 27 | zlK4f7gjXhk | Print \| Learn Rust part 2 | 2 | Rust | instructional | docs/research/playlists/web3-blockchain.json#zlK4f7gjXhk |
| 28 | b4GbXzB7PYo | Variables \| Learn Rust part 3 | 3 | Rust | instructional | docs/research/playlists/web3-blockchain.json#b4GbXzB7PYo |
| 29 | hXUZt9Yj3EM | Scalar Types \| Learn Rust part 4 | 4 | Rust | instructional | docs/research/playlists/web3-blockchain.json#hXUZt9Yj3EM |
| 30 | WbZdyDN_SE4 | Tuples \| Learn Rust part 5 | 5 | Rust | instructional | docs/research/playlists/web3-blockchain.json#WbZdyDN_SE4 |
| 31 | 1Nn5ivjXocE | Arrays \| Learn Rust part 6 | 6 | Rust | instructional | docs/research/playlists/web3-blockchain.json#1Nn5ivjXocE |
| 32 | dFtPqMPnYVo | String and &str \| Learn Rust part 7 | 7 | Rust | instructional | docs/research/playlists/web3-blockchain.json#dFtPqMPnYVo |
| 33 | Jog-tS7o3XI | Enum \| Learn Rust part 8 | 8 | Rust | instructional | docs/research/playlists/web3-blockchain.json#Jog-tS7o3XI |
| 34 | eBtiBbxs3Ek | Struct \| Learn Rust part 9 | 9 | Rust | instructional | docs/research/playlists/web3-blockchain.json#eBtiBbxs3Ek |
| 35 | 5QxHV_LuBSY | Struct method \| Learn Rust part 10 | 10 | Rust | instructional | docs/research/playlists/web3-blockchain.json#5QxHV_LuBSY |
| 36 | 3wrUIVO9jyM | Operators \| Learn Rust part 11 | 11 | Rust | instructional | docs/research/playlists/web3-blockchain.json#3wrUIVO9jyM |
| 37 | go8MaJvWlkw | If Else Statement \| Learn Rust part 12 | 12 | Rust | instructional | docs/research/playlists/web3-blockchain.json#go8MaJvWlkw |
| 38 | xG4Y0LeG1Qc | Loop \| Learn Rust part 13 | 13 | Rust | instructional | docs/research/playlists/web3-blockchain.json#xG4Y0LeG1Qc |
| 39 | oR-nA3w9z_Q | Match statement \| Learn Rust part 14 | 14 | Rust | instructional | docs/research/playlists/web3-blockchain.json#oR-nA3w9z_Q |
| 40 | J-GGfq9itkY | If let statement \| Learn Rust part 15 | 15 | Rust | instructional | docs/research/playlists/web3-blockchain.json#J-GGfq9itkY |
| 41 | 4abbRARt4gY | Function \| Learn Rust part 16 | 16 | Rust | instructional | docs/research/playlists/web3-blockchain.json#4abbRARt4gY |
| 42 | wdBHAi7C-hg | Module \| Learn Rust part 17 | 17 | Rust | instructional | docs/research/playlists/web3-blockchain.json#wdBHAi7C-hg |
| 43 | cMK8jZ8RZjI | Handle Error \| Learn Rust part 18 | 18 | Rust | instructional | docs/research/playlists/web3-blockchain.json#cMK8jZ8RZjI |
| 44 | uCJSzzEXeNg | Unwrap \| Learn Rust part 19 | 19 | Rust | instructional | docs/research/playlists/web3-blockchain.json#uCJSzzEXeNg |
| 45 | DMNVHYyGuGU | Question operator \| Learn Rust part 20 | 20 | Rust | instructional | docs/research/playlists/web3-blockchain.json#DMNVHYyGuGU |
| 46 | 7vVfvq7NnMU | Return different error types from a Result \| Learn Rust part 21 | 21 | Rust | instructional | docs/research/playlists/web3-blockchain.json#7vVfvq7NnMU |
| 47 | O2-5gG_BfCk | Ownership rules \| Learn Rust part 22 | 22 | Rust | instructional | docs/research/playlists/web3-blockchain.json#O2-5gG_BfCk |
| 48 | UfI4ghTndf0 | Borrow rules \| Learn Rust part 23 | 23 | Rust | instructional | docs/research/playlists/web3-blockchain.json#UfI4ghTndf0 |
| 49 | rfJ6RWqzHHQ | How borrow rules apply to functions \| Learn Rust part 24 | 24 | Rust | instructional | docs/research/playlists/web3-blockchain.json#rfJ6RWqzHHQ |
| 50 | UsYi75l1efg | Examples of borrow rules with slices \| Learn Rust part 25 | 25 | Rust | instructional | docs/research/playlists/web3-blockchain.json#UsYi75l1efg |
| 51 | GrIudQW_i_U | When to use String and &str? \| Learn Rust part 26 | 26 | Rust | instructional | docs/research/playlists/web3-blockchain.json#GrIudQW_i_U |
| 52 | zmLYb6snSmY | Dereference \| Learn Rust part 27 | 27 | Rust | instructional | docs/research/playlists/web3-blockchain.json#zmLYb6snSmY |
| 53 | sVm6uq74O00 | Vector \| Learn Rust part 28 | 28 | Rust | instructional | docs/research/playlists/web3-blockchain.json#sVm6uq74O00 |
| 54 | UjN0TShhrNc | Hash map \| Learn Rust part 29 | 29 | Rust | instructional | docs/research/playlists/web3-blockchain.json#UjN0TShhrNc |
| 55 | a3gVBpCvRp4 | Hash set \| Learn Rust part 30 | 30 | Rust | instructional | docs/research/playlists/web3-blockchain.json#a3gVBpCvRp4 |
| 56 | B1qrV7lSlN8 | Trait \| Learn Rust part 31 | 31 | Rust | instructional | docs/research/playlists/web3-blockchain.json#B1qrV7lSlN8 |
| 57 | QZahsEBPt28 | Trait as function input and output \| Learn Rust part 32 | 32 | Rust | instructional | docs/research/playlists/web3-blockchain.json#QZahsEBPt28 |
| 58 | QPzBmqY3Zuk | Super trait \| Learn Rust part 33 | 33 | Rust | instructional | docs/research/playlists/web3-blockchain.json#QPzBmqY3Zuk |
| 59 | NQzgo88Vyuo | Fully qualified syntax \| Learn Rust part 34 | 34 | Rust | instructional | docs/research/playlists/web3-blockchain.json#NQzgo88Vyuo |
| 60 | JdRMpDvQ4_s | Generic data type \| Learn Rust part 35 | 35 | Rust | instructional | docs/research/playlists/web3-blockchain.json#JdRMpDvQ4_s |
| 61 | ujXcfjJfOB0 | Generic function \| Learn Rust part 36 | 36 | Rust | instructional | docs/research/playlists/web3-blockchain.json#ujXcfjJfOB0 |
| 62 | l1bhlqPe9x8 | How is generics compiled? Monomorphization \| Learn Rust part 37 | 37 | Rust | instructional | docs/research/playlists/web3-blockchain.json#l1bhlqPe9x8 |
| 63 | h_CH2vIa5UA | Generic methods \| Learn Rust part 38 | 38 | Rust | instructional | docs/research/playlists/web3-blockchain.json#h_CH2vIa5UA |
| 64 | 1UWFXoygS-o | Generic trait \| Learn Rust part 39 | 39 | Rust | instructional | docs/research/playlists/web3-blockchain.json#1UWFXoygS-o |
| 65 | 6OLaIMLqUF8 | From and Into traits \| Learn Rust part 40 | 40 | Rust | instructional | docs/research/playlists/web3-blockchain.json#6OLaIMLqUF8 |
| 66 | 4TjBJJb4sRg | Trait bounds \| Learn Rust part 41 | 41 | Rust | instructional | docs/research/playlists/web3-blockchain.json#4TjBJJb4sRg |
| 67 | NOri0y7L7-4 | Sized and ?Sized \| Learn Rust part 42 | 42 | Rust | instructional | docs/research/playlists/web3-blockchain.json#NOri0y7L7-4 |
| 68 | sNepnTIawZQ | Static and dynamic dispatch \| Learn Rust part 43 | 43 | Rust | instructional | docs/research/playlists/web3-blockchain.json#sNepnTIawZQ |
| 69 | Fo-6IHkVpME | Associated types \| Learn Rust part 44 | 44 | Rust | instructional | docs/research/playlists/web3-blockchain.json#Fo-6IHkVpME |
| 70 | R4_eVtElKtI | Operator overload \| Learn Rust part 45 | 45 | Rust | instructional | docs/research/playlists/web3-blockchain.json#R4_eVtElKtI |
| 71 | g2NOUos4ExE | Difference between iter, into_iter and iter_mut \| Learn Rust part 46 | 46 | Rust | instructional | docs/research/playlists/web3-blockchain.json#g2NOUos4ExE |
| 72 | yeHRSdy7zes | Iterator adaptors map, filter, collect, zip and fold \| Learn Rust part 47 | 47 | Rust | instructional | docs/research/playlists/web3-blockchain.json#yeHRSdy7zes |
| 73 | 0ggxtV8fLGI | Lifetimes \| Learn Rust part 48 | 48 | Rust | instructional | docs/research/playlists/web3-blockchain.json#0ggxtV8fLGI |
| 74 | BF7cPfBV06U | Function pointer \| Learn Rust part 49 | 49 | Rust | instructional | docs/research/playlists/web3-blockchain.json#BF7cPfBV06U |
| 75 | dJqTJhrZchs | Closure \| Learn Rust part 50 | 50 | Rust | instructional | docs/research/playlists/web3-blockchain.json#dJqTJhrZchs |
| 76 | wj-S781SpB4 | Closure, ownership and move \| Learn Rust part 51 | 51 | Rust | instructional | docs/research/playlists/web3-blockchain.json#wj-S781SpB4 |
| 77 | VsA6DXBP9qM | Fn, FnMut and FnOnce \| Learn Rust part 52 | 52 | Rust | instructional | docs/research/playlists/web3-blockchain.json#VsA6DXBP9qM |
| 78 | jNnsWPo1wq4 | Return closure as function output \| Learn Rust part 53 | 53 | Rust | instructional | docs/research/playlists/web3-blockchain.json#jNnsWPo1wq4 |
| 79 | K9iGagZ8css | Box \| Learn Rust part 54 | 54 | Rust | instructional | docs/research/playlists/web3-blockchain.json#K9iGagZ8css |
| 80 | _7O1qYMdGGA | Rc \| Learn Rust part 55 | 55 | Rust | instructional | docs/research/playlists/web3-blockchain.json#_7O1qYMdGGA |
| 81 | CnRuVUTgy7E | RefCell \| Learn Rust part 56 | 56 | Rust | instructional | docs/research/playlists/web3-blockchain.json#CnRuVUTgy7E |
| 82 | GBuO_OXvY8c | Weak reference \| Learn Rust part 57 | 57 | Rust | instructional | docs/research/playlists/web3-blockchain.json#GBuO_OXvY8c |
| 83 | X5Nq1-hyxBc | Thread \| Learn Rust part 58 | 58 | Rust | instructional | docs/research/playlists/web3-blockchain.json#X5Nq1-hyxBc |
| 84 | H-TZ2pL_41s | Scoped thread \| Learn Rust part 59 | 59 | Rust | instructional | docs/research/playlists/web3-blockchain.json#H-TZ2pL_41s |
| 85 | 2Zp-CaDoy6E | Channel \| Learn Rust part 60 | 60 | Rust | instructional | docs/research/playlists/web3-blockchain.json#2Zp-CaDoy6E |
| 86 | 9POBiWPesfA | Mutex \| Learn Rust part 61 | 61 | Rust | instructional | docs/research/playlists/web3-blockchain.json#9POBiWPesfA |
| 87 | qXCsNHpV4Q8 | Arc \| Learn Rust part 62 | 62 | Rust | instructional | docs/research/playlists/web3-blockchain.json#qXCsNHpV4Q8 |
| 88 | 6w2PwzsGoZk | Async / Await \| Learn Rust part 63 | 63 | Rust | instructional | docs/research/playlists/web3-blockchain.json#6w2PwzsGoZk |
| 89 | k8uteFnZY_Y | Async or native thread? \| Learn Rust part 64 | 64 | Rust | instructional | docs/research/playlists/web3-blockchain.json#k8uteFnZY_Y |
| 90 | QbIYmnkrTwk | Damn Vulnerable DEFI Unstoppable + Setup Walkthrough - Solidity Smart Contract Hacking CTF Solutions | none-detected-by-rule | Damn Vulnerable DeFi; Solidity; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#QbIYmnkrTwk |
| 91 | -giCZpv9Da0 | Damn Vulnerable DEFI Naive Receiver Walkthrough - Solidity Smart Contract Hacking CTF Solutions | none-detected-by-rule | Damn Vulnerable DeFi; Solidity; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#-giCZpv9Da0 |
| 92 | dDMwguBDiwA | Damn Vulnerable DEFI Truster Exercise 3 Walkthrough and Solutions | 3 | Damn Vulnerable DeFi; Rust; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#dDMwguBDiwA |
| 93 | CYGQAnd-Qx4 | Damn Vulnerable DEFI Side Entrance Exercise 4 Walkthrough and Solutions | 4 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#CYGQAnd-Qx4 |
| 94 | TnEQGnrJJpE | Damn Vulnerable DEFI The Rewarder Exercise 5 Walkthrough Solutions Explained Smart Contract Hacking | 5 | Damn Vulnerable DeFi; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#TnEQGnrJJpE |
| 95 | M_9vhiduvuo | Damn Vulnerable DEFI Selfie Exercise 6 Solutions Explained Smart Contracts Hacking | 6 | Damn Vulnerable DeFi; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#M_9vhiduvuo |
| 96 | 04G8lpdEQR4 | Damn Vulnerable DEFI Compromised Exercise 7 Solutions Explained Smart Contract Hacking | 7 | Damn Vulnerable DeFi; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#04G8lpdEQR4 |
| 97 | BzdzgoSYA-Y | Web3 and Smart Contracts Security and Auditing: Interview with @Krum Krasimirov Pashov \| JohnnyTime | 3 | JohnnyTime; Pashov; Web3 | industry-discourse | docs/research/playlists/web3-blockchain.json#BzdzgoSYA-Y |
| 98 | H_EDTd34JIE | Smart Contract Security Contest Auditing Methodology | none-detected-by-rule | none-detected-by-rule | industry-discourse+methodology | docs/research/playlists/web3-blockchain.json#H_EDTd34JIE |
| 99 | dB9NohVK04Q | How to become a Smart Contract Hacker | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#dB9NohVK04Q |
| 100 | uV6naPoReUA | FTX Collapse Influence on the Web3 Security Industry | 3 | Web3; FTX | industry-discourse | docs/research/playlists/web3-blockchain.json#uV6naPoReUA |
| 101 | kftK1wcjyBw | Code4rena VS Sherlock - The Auditing Contest Industry Battle! | 4 | Code4rena; Code4Rena; Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#kftK1wcjyBw |
| 102 | Yaz4jluuHdk | Security Auditing Contests as a Full Time Job | Full | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#Yaz4jluuHdk |
| 103 | sspJ0hjvtZ4 | Opportunities in Web3 Security and Hacking | 3 | Web3 | career-economics | docs/research/playlists/web3-blockchain.json#sspJ0hjvtZ4 |
| 104 | O02EP0hoG1A | Advantages of Smart Contract Auditing Contests | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#O02EP0hoG1A |
| 105 | mcHFgb3LLn8 | Getting Started with Smart Contract Auditing and Hacking A chat with @krum | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#mcHFgb3LLn8 |
| 106 | _uc2PKNVZHU | Web3 Developers Know NOTHING about Security | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#_uc2PKNVZHU |
| 107 | Q26FK82EdsI | What are Code4Rena and Sherlock? Smart Contract Auditing Contests Explained | 4 | Code4rena; Code4Rena; Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#Q26FK82EdsI |
| 108 | 6uHCjckzY04 | Code4rena for Beginners - How to start with Auditing Contests | 4 | Code4rena; Code4Rena | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#6uHCjckzY04 |
| 109 | xmsXAthug6Y | Smart Contract Hacking Course - All-In-One Practical Security Course | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#xmsXAthug6Y |
| 110 | 76mR6I7-sOU | What is Spearbit DAO Smart Contract Auditing DAO Explained | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#76mR6I7-sOU |
| 111 | 4BVZ8PBhSoM | Smart Contract Hacking Course - Special Announcment | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#4BVZ8PBhSoM |
| 112 | 2i_oul68FZY | Cairo Smart Contract Auditing Methodology by Gershon from Ginger Security | none-detected-by-rule | none-detected-by-rule | methodology | docs/research/playlists/web3-blockchain.json#2i_oul68FZY |
| 113 | YZY8R2QWLaw | Smart Contract Auditor: LEARN how to Stay Ahead of the Game! | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#YZY8R2QWLaw |
| 114 | RrZDO7WgZyo | Beginner Auditor: Master This Tool to Become a Successful Smart Contract Auditor | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#RrZDO7WgZyo |
| 115 | 5BYg79J4fC0 | Smart Contracts Hacking: ReEntrancy Attack in Solidity Explained with EASY Examples | none-detected-by-rule | Solidity | career-economics | docs/research/playlists/web3-blockchain.json#5BYg79J4fC0 |
| 116 | rpnFJMYb_Cc | Do THIS to become a Smart Contract Auditor in 2024 - Complete Roadmap! | 2024; Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#rpnFJMYb_Cc |
| 117 | Bpt2Yn9AlIU | Smart Contract Auditors Secret Tool Revealed | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#Bpt2Yn9AlIU |
| 118 | RRZt1j0rRnA | Blockchain Security Academy - Sherlock USSD Smart Contract Auditing Contest | none-detected-by-rule | Sherlock; Blockchain | industry-discourse | docs/research/playlists/web3-blockchain.json#RRZt1j0rRnA |
| 119 | MnVIwDLJ37U | SPOT this CRITICAL Finding in Code4Rena and Sherlock | 4 | Code4rena; Code4Rena; Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#MnVIwDLJ37U |
| 120 | zQnHQ3B7AII | Watch This BEFORE Reporting These Vulnerabilities in Code4Rena and Sherlock | 4 | Code4rena; Code4Rena; Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#zQnHQ3B7AII |
| 121 | DfRtl_gYCm4 | Can YOU Find This High-Severity Smart Contract Vulnerability? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#DfRtl_gYCm4 |
| 122 | OesSJoNS6tY | Get Started With THESE Auditing Contests in Sherlock and Code4Rena | 4 | Code4rena; Code4Rena; Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#OesSJoNS6tY |
| 123 | djh5rD5uscA | A Quick TIP on How to Report Vulnerabilities in Code4Rena and Sherlock | 4 | Code4rena; Code4Rena; Sherlock | instructional | docs/research/playlists/web3-blockchain.json#djh5rD5uscA |
| 124 | Mdmx365X7jg | Be Aware From This Critical Bug When Interacting with Uniswap Smart Contracts | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#Mdmx365X7jg |
| 125 | CNwLCySyd4o | DEFI Rugs: Sneaky Admin Backdoor That Allows Him To Steal All The Funds of The Protocol | none-detected-by-rule | DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#CNwLCySyd4o |
| 126 | Zf1tWIQ2vh8 | 2 Hours Web3 Smart Contract Security Interview with Dravee | 2; 3 | Web3 | industry-discourse | docs/research/playlists/web3-blockchain.json#Zf1tWIQ2vh8 |
| 127 | fmEUsM8qj8w | Is Web2 Security Experience Needed for Web3 Security? | 2; 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#fmEUsM8qj8w |
| 128 | LLiC8So_egA | Supercharge Your Smart Contract Audits with This Game-Changing Tool! | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#LLiC8So_egA |
| 129 | f_IxgeW-nVg | He made $XX,XXX in 6 Months in Code4Rena | 6; 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#f_IxgeW-nVg |
| 130 | 6mg028zYpqk | Becoming a Security Researcher at Spearbit \| Dravee's Journey | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#6mg028zYpqk |
| 131 | 6icKwPkbeQE | Mastering Web3 Security: Expert Tips for Beginner Smart Contract Auditors | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#6icKwPkbeQE |
| 132 | 4E2iIiKaEOk | Web3 Security Early days: $1,000 for Gas Optimization and Low-Severity Findings | 3; $1,000 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#4E2iIiKaEOk |
| 133 | mfZB4m7rcM8 | How To Stay Focused as a Smart Contract Auditor | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#mfZB4m7rcM8 |
| 134 | t6x8m0y6Nj0 | 1 Hour Interview With The Youngest Smart Contract Auditor | 1 | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#t6x8m0y6Nj0 |
| 135 | 1LHBKtu4b5c | Web3 Bug Bounties Alpha Tips \| Finding Success Beyond Traditional Platforms | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#1LHBKtu4b5c |
| 136 | pty2LNcep8I | How to Deal with the FOMO in Web3 Security | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#pty2LNcep8I |
| 137 | yCj4H6BVJoc | STOP Reading Audit Reports from Code4rena and Sherlock - Do THIS Instead | 4 | Code4rena; Code4Rena; Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#yCj4H6BVJoc |
| 138 | tjdE3vzp4BA | Getting a Full-Time Web3 Security Researcher Job at Certora | 3; Full | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#tjdE3vzp4BA |
| 139 | GvNEJSFalZs | Smart Contract Developer! Prevent ReEntrancy Attacks ONCE and for ALL | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#GvNEJSFalZs |
| 140 | blq2t1fpQPU | Spearbit Audit Behind the Scenes | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#blq2t1fpQPU |
| 141 | YNZ-3l4S4M0 | How To Find Smart Contract Vulnerabilities Automatically: Slither Complete Tutorial | Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#YNZ-3l4S4M0 |
| 142 | jhgdhZrnWU4 | Code4rena Gas Optimization Report Automation | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#jhgdhZrnWU4 |
| 143 | M2ReTgYJVH8 | A Day of a Certora Web3 Security Researcher That Works in | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#M2ReTgYJVH8 |
| 144 | fyKadW-iLsQ | How to Hack Smart Contracts: Complete Beginners Guide | Complete | none-detected-by-rule | superlative-claim+instructional+career-economics | docs/research/playlists/web3-blockchain.json#fyKadW-iLsQ |
| 145 | MWm-2ww9POc | Code4rena Scout Role Explained | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#MWm-2ww9POc |
| 146 | _iBEUsr9WW0 | Learning to Code at a Young Age | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#_iBEUsr9WW0 |
| 147 | zE3w_Lok4tE | The Guy who Helped 100proof, Pashov and Andy in Smart Contract Auditing | 100 | Pashov | descriptive-only | docs/research/playlists/web3-blockchain.json#zE3w_Lok4tE |
| 148 | oPkRCkBDwws | Automating the Smart Contract Auditing Process | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#oPkRCkBDwws |
| 149 | NY8opLvxGWo | Consulting IT Companies at the Age of 15 | 15 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#NY8opLvxGWo |
| 150 | wZ3YerTXyDY | Tips to Land Your First Job in Web3 Security | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#wZ3YerTXyDY |
| 151 | 4JmqHnkSlFI | Exclusive 2.5 Hours NEW Interview with Pashov, the Most Booked Solo Smart Contract Auditor | 2.5; Exclusive; NEW; Most | Pashov | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#4JmqHnkSlFI |
| 152 | XVQLSeGTJ_M | Code4Rena NEW Bot Races Explained - Everything You Need To Know | 4; NEW | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#XVQLSeGTJ_M |
| 153 | A7fReDJVBgs | Talking with an Auditor who Completed the Smart Contract Hacking Course | none-detected-by-rule | none-detected-by-rule | superlative-claim+instructional+career-economics | docs/research/playlists/web3-blockchain.json#A7fReDJVBgs |
| 154 | ssqjWX96Smc | Damn Vulnerable DeFi V3 2024 - How to Get Started - Complete Guide | 3; 2024; Complete | Damn Vulnerable DeFi; DeFi | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#ssqjWX96Smc |
| 155 | 8ON0Vpo7zls | What is Certora and Formal Verification - Simply Explained | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#8ON0Vpo7zls |
| 156 | ElkDaAuLOcA | Can you Become a Smart Contract Auditor Without Writing Solidity Code | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#ElkDaAuLOcA |
| 157 | RpgtOmQeMHs | Adopting the Attacker Mindset in Smart Contract Hacking | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#RpgtOmQeMHs |
| 158 | yaiUnKsidn0 | Tips on How to Start with DEFI and Smart Contract Auditing | none-detected-by-rule | DeFi | instructional | docs/research/playlists/web3-blockchain.json#yaiUnKsidn0 |
| 159 | Jhn1nTlEuUQ | From Traditional to Blockchain Cybersecurity | none-detected-by-rule | Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#Jhn1nTlEuUQ |
| 160 | 4Gb4xtCHMsY | He Made 5k in Code4rena While Doing the Smart Contract Hacking Course | 5; 4 | Code4rena; Code4Rena | instructional+career-economics | docs/research/playlists/web3-blockchain.json#4Gb4xtCHMsY |
| 161 | gCz-Cr-nNiA | 3 Beginner Tips for Smart Contract Auditing Contests | 3 | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#gCz-Cr-nNiA |
| 162 | JPyhfk5Bkgw | Blockchain Security Academy Community: Smart Contract Auditing Contest | none-detected-by-rule | Blockchain | industry-discourse | docs/research/playlists/web3-blockchain.json#JPyhfk5Bkgw |
| 163 | riUI9CnUkJg | Becoming a Smart Contract Auditor Intern in Ginger Security | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#riUI9CnUkJg |
| 164 | CfR1CcO8lEI | Why You Should Solve Damn Vulnerable DeFi V3 - Whats NEW | 3; NEW | Damn Vulnerable DeFi; DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#CfR1CcO8lEI |
| 165 | P-A0gra4p-I | 4 Tips to Land Your First Job as a Smart Contract Auditor | 4 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#P-A0gra4p-I |
| 166 | auSH4nRL3pU | How to Stay Safe as a Beginner in Web3 | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#auSH4nRL3pU |
| 167 | IIBK7pw5-Y8 | Web3 Security Job Market is Set to Expand | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#IIBK7pw5-Y8 |
| 168 | uqmE6ZHFzTQ | Working from Home, Traveling the World as an Auditor | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#uqmE6ZHFzTQ |
| 169 | SssTj52WYNM | Damn Vulnerable DeFi V3 - Unstoppable Solution - Walkthrough Tutorial | 3 | Damn Vulnerable DeFi; DeFi | instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#SssTj52WYNM |
| 170 | dRqJHcNpK3g | Pashov's Review & Contribution to the Smart Contract Hacking Course | none-detected-by-rule | Pashov | instructional+career-economics | docs/research/playlists/web3-blockchain.json#dRqJHcNpK3g |
| 171 | 2tFlcH5k-jk | Damn Vulnerable DeFi V3 Naive Receiver Solution - Complete Walkthrough | 3; Complete | Damn Vulnerable DeFi; DeFi | superlative-claim+lab-walkthrough | docs/research/playlists/web3-blockchain.json#2tFlcH5k-jk |
| 172 | HuycYh8Ka_Q | Mistakes Starting as an Auditor: What Would Pashov Do Differently | none-detected-by-rule | Pashov | descriptive-only | docs/research/playlists/web3-blockchain.json#HuycYh8Ka_Q |
| 173 | jnpAaxabj3M | Critical Vulnerabilities When Using Chainlink's VRF | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#jnpAaxabj3M |
| 174 | wDM6O-L2o1Q | How to Scale Your Security Audit Business | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#wDM6O-L2o1Q |
| 175 | peU1zuq6pXw | He Audited a Project with $20,000,000 of Total Value Locked | $20,000,000 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#peU1zuq6pXw |
| 176 | CMRaTqjLUfc | Damn Vulnerable DeFi V3 Truster Solution - Complete Walkthrough | 3; Complete | Damn Vulnerable DeFi; Rust; DeFi | superlative-claim+lab-walkthrough | docs/research/playlists/web3-blockchain.json#CMRaTqjLUfc |
| 177 | RAbSvx_WkXo | How To Price a Solo Smart Contract Audit /w Pashov | none-detected-by-rule | Pashov | instructional | docs/research/playlists/web3-blockchain.json#RAbSvx_WkXo |
| 178 | C-GRDhA9B9U | CodeHawks Contests LIVE Deepdive | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#C-GRDhA9B9U |
| 179 | IVVnI_mYZj0 | Converting USDC (Crypto) to USD (Fiat) Using Circle | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#IVVnI_mYZj0 |
| 180 | W73F610FAkw | Bot Races Influence on the Web3 Security Space | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#W73F610FAkw |
| 181 | my98tDMqSso | What is Cantina? The New Spearbit Platform Explained | New | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#my98tDMqSso |
| 182 | HRrDgOUodFg | The Ultimate Smart Contract Auditor Tool - AuditWizard Complete Tutorial | Ultimate; Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#HRrDgOUodFg |
| 183 | C2BeHKd8Lwc | Learning Web3 Security: Where to Start Now? | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#C2BeHKd8Lwc |
| 184 | X7XA9ogDdpo | $390M Stolen in DeFi and Web3 in ONE Month 🚨 | $390M; 3 | Web3; DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#X7XA9ogDdpo |
| 185 | _FYbWZF0pWo | Tips for Improving Client Experience in Smart Contract Auditing | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#_FYbWZF0pWo |
| 186 | QmCEbtYnlhE | How a Solo Private Smart Contract Audit is Done | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#QmCEbtYnlhE |
| 187 | IOsc7roT5L8 | Should Companies Publish Audit Reports? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#IOsc7roT5L8 |
| 188 | dDgMc6gwk0U | Why he Stopped Invesing in Crypto as a Smart Contract Auditor | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#dDgMc6gwk0U |
| 189 | Yfdp7fMFcRw | Foundry Tests TIP - Impersonate Accounts in Tests (vm.StartPrank) | none-detected-by-rule | Foundry | descriptive-only | docs/research/playlists/web3-blockchain.json#Yfdp7fMFcRw |
| 190 | ylPd6kRuGVs | Learn This Easy Medium Severity Findings In Audit Contests | none-detected-by-rule | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#ylPd6kRuGVs |
| 191 | nRdPZj5zF_8 | Smart Contract Hacking Course - FULL Overview and a Sneak Peek | FULL | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#nRdPZj5zF_8 |
| 192 | qM5OOwq0Y_4 | Quick Smart Contract Auditing Tip - Check Tests Coverage | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#qM5OOwq0Y_4 |
| 193 | aauHaF_EC1k | Solidity Gas Optimization Suggestion You can EASILY SUBMIT In Auditing Contest | none-detected-by-rule | Solidity | industry-discourse | docs/research/playlists/web3-blockchain.json#aauHaF_EC1k |
| 194 | NQ2sCeAwmkU | CodeHawks NEW Auditing Marketplace and Escrow Feature Explained | NEW | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#NQ2sCeAwmkU |
| 195 | 5jXzc2hS6g8 | Watch THIS Before Submitting a ChatGPT Issue in Audit Contest | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#5jXzc2hS6g8 |
| 196 | upUsq4eJ2-E | Damn Vulnerable DeFi V3 (New) -  Side Entrance Solution (Challenge 4  Walkthrough) | 3; 4; New | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#upUsq4eJ2-E |
| 197 | CFWweCOPZyo | Codehawks Escrow Auditing Contest: Valid Medium Issue Explained | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#CFWweCOPZyo |
| 198 | Ild-N0ADrkI | Decimal Precision Loss High Severity Auditing Contest Vulnerability Explained | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#Ild-N0ADrkI |
| 199 | mPvCpPVbX5A | OpenZeppelin Space: Blockchain Security Across the Development Lifecycle | none-detected-by-rule | OpenZeppelin; Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#mPvCpPVbX5A |
| 200 | zT5uNbGPaJ4 | Damn Vulnerable DeFi V3 Challenge 5 Solution: The Rewarder Walkthrough | 3; 5 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#zT5uNbGPaJ4 |
| 201 | _2RHyMMLR9A | Damn Vulnerable DeFi V3 Challenge 6 Solution: Selfie Walkthrough Guide | 3; 6 | Damn Vulnerable DeFi; DeFi | instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#_2RHyMMLR9A |
| 202 | W2UMx6nK0VE | Codehawks Sparkn Audit Contest Deep Dive - 1.5 Hours Walkthrough | 1.5 | none-detected-by-rule | lab-walkthrough+industry-discourse | docs/research/playlists/web3-blockchain.json#W2UMx6nK0VE |
| 203 | q3iHn74lw6k | BEWARE! The Most Common Scams in Crypto | Most | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#q3iHn74lw6k |
| 204 | 9g8G4MOK2VI | To Buy or Not to Buy: How to Choose the Best Learning Resource | Best | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#9g8G4MOK2VI |
| 205 | AwpIieRynmY | Getting More Traditional Cybersecurity Researchers to Transition to Web3 | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#AwpIieRynmY |
| 206 | KLV8TQPdzzE | Web3 vs Web2: What's the Difference | 3; 2 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#KLV8TQPdzzE |
| 207 | VHddcEVh5Ck | How to Start Auditing for Real | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#VHddcEVh5Ck |
| 208 | g-CI8NweGu4 | SCH Course Community Unique Opportunities: Job Offers, Internships and More | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#g-CI8NweGu4 |
| 209 | F4kqItXHDb0 | Damn Vulnerable DeFi V3 Challenge 9 Solution - Puppet V2 Walkthrough | 3; 9; 2 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#F4kqItXHDb0 |
| 210 | 7pf3COTx708 | Damn Vulnerable DeFi V3 Challenge 8 Solution: Puppet NEW walkthrough | 3; 8; NEW | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#7pf3COTx708 |
| 211 | ecYTmC6tUXI | Damn Vulnerable DeFi V3 Challenge 7 Solution - Compromised Walkthrough | 3; 7 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#ecYTmC6tUXI |
| 212 | 5OEhj8ZvwOw | Exclusive 2 Hours Interview with Hari - Co-Founder of Spearbit and Cantina \| Web3 Security Insights | 2; 3; Exclusive | Web3 | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#5OEhj8ZvwOw |
| 213 | ev2gsYlhXTE | Medium Severity Smart Contract Vulnerability from the SparkN Audit Contest Simply Explained | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#ev2gsYlhXTE |
| 214 | ceJ4EEQp_tM | Smart Contracts DOS Attack with ERC777 Tokens Explained | 777 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#ceJ4EEQp_tM |
| 215 | 03kH6sPzoVg | Solidity Smart Contract Unbounded Loops DOS Attack Vulnerability Explained with REAL Example | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#03kH6sPzoVg |
| 216 | qMeVj_Nuugc | Smart Contract Hacking Course Auditor Certificate: What's Inside? | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#qMeVj_Nuugc |
| 217 | udB5MS2GoKg | How do you Start Auditing for a Web3 Company | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#udB5MS2GoKg |
| 218 | iZAPQUF1s4M | Damn Vulnerable DeFi V3 Backdoor Solution: Challenge 11 Walkthrough | 3; 11 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#iZAPQUF1s4M |
| 219 | TgtRCjFACDk | Damn Vulnerable DeFi V3 Free Rider Walkthrough: Challenge 10 Solution | 3; 10 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#TgtRCjFACDk |
| 220 | 4NasnjZF1Ts | OpenZeppelin New Defender 2.0 Code Module: First Look and Complete Tutorial | 2.0; New; Complete | OpenZeppelin | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#4NasnjZF1Ts |
| 221 | Ht2lVEtuMdc | Codehawks First Contests Results  How Much $$$ I Got | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#Ht2lVEtuMdc |
| 222 | mLwTPrYy9mQ | The Most Interesting Web3 Security Interview with Peter Kacherginsky (Coinbase 0x, Blockthreat) | 3; 0; Most | Web3; Coinbase | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#mLwTPrYy9mQ |
| 223 | 6am7r6qEeEo | Special Announcement: New Smart Contract Hacking Course! 🔥 | New | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#6am7r6qEeEo |
| 224 | Fz3-Y45FT5Q | Mathematics Student Shifted to Blockchain: Spearbit Co-founder Edition | none-detected-by-rule | Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#Fz3-Y45FT5Q |
| 225 | GXKNQdohTJU | How Does Spearbit Get the Best Researchers Out There? | Best | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#GXKNQdohTJU |
| 226 | EnIO4skozE8 | Ethereum Foundation's Language Design Team | none-detected-by-rule | Ethereum | descriptive-only | docs/research/playlists/web3-blockchain.json#EnIO4skozE8 |
| 227 | c1R18ami2t4 | Smart Contract Auditing Company CTO Interview - Vahe - Hexens Co Founder | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#c1R18ami2t4 |
| 228 | WYZwnUEqeeY | The best Smart Contract Auditing Firm? | best | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#WYZwnUEqeeY |
| 229 | tnU5zvQ6KDE | Solidity Gas Optimization issues: It’s Often About Tradeoffs | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#tnU5zvQ6KDE |
| 230 | o-y51iqbwjU | Solidity Compiler Security: Uncovering Bugs and Quick Fixes | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#o-y51iqbwjU |
| 231 | kHRYmgA8KXs | How Spearbit DAO Started: Told by Co-Founder Hari | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#kHRYmgA8KXs |
| 232 | 6MMXlFa38UU | Boosting Blockchain Trust: Coinbase's Unit 0x Mission Explained | 0 | Rust; Coinbase; Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#6MMXlFa38UU |
| 233 | AFsrB3Pq6Fw | Safeguarding Crypto Against Hacks | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#AFsrB3Pq6Fw |
| 234 | 7C38nK13p3Q | How to Audit Smart Contracts in 2024 & My Auditing Methodology | 2024 | none-detected-by-rule | instructional+methodology | docs/research/playlists/web3-blockchain.json#7C38nK13p3Q |
| 235 | Yjmi6kB4P-Q | Unaudited Podcast - Ep 1: Smart Contract Auditor Lifestyle /w Owen Trum and Daniel | 1 | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#Yjmi6kB4P-Q |
| 236 | g5Obbl0cAwk | MiloTruck Interview - 2 Hours of PURE Smart Contract Auditing ALPHA | 2 | MiloTruck | industry-discourse | docs/research/playlists/web3-blockchain.json#g5Obbl0cAwk |
| 237 | EFrVKSWeMtk | How to Securely Deploy Upgradable Smart Contracts Using Openzeppelin Defender and Safe 🔐 | none-detected-by-rule | OpenZeppelin | instructional | docs/research/playlists/web3-blockchain.json#EFrVKSWeMtk |
| 238 | mQQFgWbSXyg | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 1: Fallback Solution | 2025; 1 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#mQQFgWbSXyg |
| 239 | hbLuyGCSCkQ | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 2: Fallout Solution | 2025; 2 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#hbLuyGCSCkQ |
| 240 | Av7NwWb2t2M | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 4: Telephone Solution | 2025; 4 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#Av7NwWb2t2M |
| 241 | kTeYaR-B4Bg | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 5: Token Solution | 2025; 5 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#kTeYaR-B4Bg |
| 242 | UWy-CcnulCA | Master Web3 Security: The Ultimate Guide to Solving Ethernaut with Foundry | 3; Ultimate | Web3; Foundry | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#UWy-CcnulCA |
| 243 | 02uda3XpQfg | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 3: Coin Flip Solution | 2025; 3 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#02uda3XpQfg |
| 244 | uuMcXhBGv7g | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 6: Delegation Solution | 2025; 6 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#uuMcXhBGv7g |
| 245 | hfCHaTR12SM | 🟪 Sherlock 🟪 Founder Jack Sanford 2 Hours Interview 🕵️‍♂️ | 2 | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#hfCHaTR12SM |
| 246 | sCV9w1aNurQ | A Roadmap to Building a Top-Tier Web3 Security Auditing Firm | 3; Top | Web3 | instructional | docs/research/playlists/web3-blockchain.json#sCV9w1aNurQ |
| 247 | fEKXBGTn5Zw | Decoding Web3 Security: Insights on Monitoring, Exploits, and Future Trends | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#fEKXBGTn5Zw |
| 248 | 0aQrz-xvycc | Spearbit Co-Founder's Hands-On Approach Across the Stack | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#0aQrz-xvycc |
| 249 | 7yQifpNKiD8 | Tracing the Tracks of Crypto Criminals in DeFi | none-detected-by-rule | DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#7yQifpNKiD8 |
| 250 | m4jxsMp29aY | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 7: Force Solution | 2025; 7 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#m4jxsMp29aY |
| 251 | Z9XvQ4Gh9L0 | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 8: Vault Solution | 2025; 8 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#Z9XvQ4Gh9L0 |
| 252 | 1Soh7MQ5J94 | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 9: King Solution | 2025; 9 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#1Soh7MQ5J94 |
| 253 | e0scQF7EtBM | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 10: ReEntrancy Solution | 2025; 10 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#e0scQF7EtBM |
| 254 | 9JsX4dqHa_M | From Code4Rena to Private Smart Contract Audits | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#9JsX4dqHa_M |
| 255 | oEs3M2dzkXc | Code4Rena Bot to Find Bugs Automatically: Easy $$$? | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#oEs3M2dzkXc |
| 256 | 9Ek89j7SX9k | Future of AI, Tools, and Fuzzing in Smart Contract Auditing | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#9Ek89j7SX9k |
| 257 | evsP2MCProU | 3 Auditing Contests (Code4Rena) Tips From MiloTruck | 3; 4 | Code4rena; Code4Rena; MiloTruck | industry-discourse | docs/research/playlists/web3-blockchain.json#evsP2MCProU |
| 258 | fdB548QscXs | This Is How We Can Eliminate Smart Contract Vulnerabilities? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#fdB548QscXs |
| 259 | XTyGvGLinqE | MiloTruck's First Smart Contract Auditing Contests in Ccode4rena | 4 | Code4rena; Code4Rena; MiloTruck | industry-discourse | docs/research/playlists/web3-blockchain.json#XTyGvGLinqE |
| 260 | GISGpnX-VU0 | Preventing Scams and Phishing Attacks in Web3 | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#GISGpnX-VU0 |
| 261 | zR1P2MYo4GU | Develop and Launch Secure Web3 Protocol with OpenZeppelin Defender 2.0 (Uniswap V2 Fork Example) | 3; 2.0; 2 | Web3; OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#zR1P2MYo4GU |
| 262 | XB8X02lcVY4 | Smart Contract Programmer Exclusive Interview with JohnnyTime | Exclusive | JohnnyTime; Smart Contract Programmer | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#XB8X02lcVY4 |
| 263 | 5cxLza1zBpI | How to Start Auditing: Tips from Sherlock Co-Fournder Himself | none-detected-by-rule | Sherlock | instructional | docs/research/playlists/web3-blockchain.json#5cxLza1zBpI |
| 264 | DfLR60kHQVg | How Sherlock Was Built: a Crypto Startup's Story | none-detected-by-rule | Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#DfLR60kHQVg |
| 265 | RDEGer0HNHk | Smart Contract Hacking Course For Free - Special Holiday Gift | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#RDEGer0HNHk |
| 266 | W_blWH5xH5Y | How to Start with Code4Rena by MiloTruck | 4 | Code4rena; Code4Rena; MiloTruck | instructional | docs/research/playlists/web3-blockchain.json#W_blWH5xH5Y |
| 267 | 3e0qBViRZq0 | Sherlock's Judging Contests: The Perfect Judge Named | none-detected-by-rule | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#3e0qBViRZq0 |
| 268 | EgXHRI4Dxs0 | Ajna Protocol Bug Bounty & Smart Contract Audits Explained | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#EgXHRI4Dxs0 |
| 269 | FzjNeLpaqGg | How Does Sherlock's Smart Contract Coverage Work? | none-detected-by-rule | Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#FzjNeLpaqGg |
| 270 | EUZ5idn462E | Code4Rena Bot that Finds Bugs Automatically | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#EUZ5idn462E |
| 271 | CCryK-TgZH0 | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 11: Elevator Solution | 2025; 11 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#CCryK-TgZH0 |
| 272 | 7POpw3wcOrE | PoCs in Smart Contract Auditing Contests - Yes or No? | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#7POpw3wcOrE |
| 273 | x1fByAFncus | Sherlock.xyz Wasn't Always an Audit Contest Platform | none-detected-by-rule | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#x1fByAFncus |
| 274 | 1LqoGq6pHQU | Auditing Contests (Code4Rena) VS Bug Bounties (Immunefi) | 4 | Code4rena; Code4Rena | industry-discourse | docs/research/playlists/web3-blockchain.json#1LqoGq6pHQU |
| 275 | U_kYUVQ9JSg | What's on the Roadmap, Sherlock.xyz? | none-detected-by-rule | Sherlock | instructional | docs/research/playlists/web3-blockchain.json#U_kYUVQ9JSg |
| 276 | q5oi59rznR8 | How to Get Better in Smart Contract Auditing by MiloTruck | none-detected-by-rule | MiloTruck | instructional | docs/research/playlists/web3-blockchain.json#q5oi59rznR8 |
| 277 | a6J5wmfVxho | How to Become a Lead Senior Watson | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#a6J5wmfVxho |
| 278 | oYQHCLN64eQ | Code4Rena Contest Livestream with Smart Contract Programmer - Ethereum Credit Guild (2 Hours) | 4; 2 | Code4rena; Code4Rena; Ethereum; Smart Contract Programmer | industry-discourse | docs/research/playlists/web3-blockchain.json#oYQHCLN64eQ |
| 279 | FneNdlfXesk | How to Pick The Right Audit Contest And Bug Bounty Programs | none-detected-by-rule | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#FneNdlfXesk |
| 280 | mR8DvtfyvI8 | The Best Auditing Contest Judge (Sherlock) Shares His Secrets (1 Hour 0xNevi Interview) | 1; 0; Best | Sherlock | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#mR8DvtfyvI8 |
| 281 | J03-rNzKbXU | Block Smart Contract and Web3 Hacks in Real-Time using BlockSec's Phalcon Block | 3 | Web3 | career-economics | docs/research/playlists/web3-blockchain.json#J03-rNzKbXU |
| 282 | Exxos6iGn_Q | From Construction Worker to Smart Contract Programmer | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#Exxos6iGn_Q |
| 283 | 9qdu-JCusco | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 12: Privacy Solution | 2025; 12 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#9qdu-JCusco |
| 284 | mtXl4rMkf4c | The Role of Lead Judge in Sherlock | none-detected-by-rule | Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#mtXl4rMkf4c |
| 285 | IYeGt4NPEEA | How Smart Contract Programmer's and JohnnyTime's YouTube Channels Started | none-detected-by-rule | JohnnyTime; Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#IYeGt4NPEEA |
| 286 | GgwUpSZRiiU | MiloTruck's Smart Contract Auditing Methodology | none-detected-by-rule | MiloTruck | methodology | docs/research/playlists/web3-blockchain.json#GgwUpSZRiiU |
| 287 | 0gd7ss9VSec | Monitoring and Incident Response in Web3 using OpenZeppelin Defender 2.0 | 3; 2.0 | Web3; OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#0gd7ss9VSec |
| 288 | m_DXfjTulLI | Monitoring Smart Contracts Activities Using OpenZeppelin Defender | none-detected-by-rule | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#m_DXfjTulLI |
| 289 | 9A2Fd_GnGtg | How Smart Contract Programmer Got Into Bitcoin & Crypto | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#9A2Fd_GnGtg |
| 290 | 2e6mbiSL5RE | Deploying Uniswap V2 Fork Using OpenZeppelin Defender 2.0 | 2; 2.0 | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#2e6mbiSL5RE |
| 291 | XWgRHoOmt3k | 1.5 Hours Interview with Code4rena OG Warden and Lookout SorryNotSorry | 1.5; 4 | Code4rena; Code4Rena | industry-discourse | docs/research/playlists/web3-blockchain.json#XWgRHoOmt3k |
| 292 | qMHmkNwrI4Q | A Begind-the-Scenes Look at the Production of the Smart Contract Programmer YouTube Channel | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#qMHmkNwrI4Q |
| 293 | MyXaFPhJ1Hk | How to Write a Top-Notch Auditing Contest Findings Submission | Top | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#MyXaFPhJ1Hk |
| 294 | f2numPMZFSI | Getting Started with Immunefi eBTC (BadgerDao) $200,000 Boost | $200,000 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#f2numPMZFSI |
| 295 | 5A2DSM-fjdA | All About the Judging Contest Submissions | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#5A2DSM-fjdA |
| 296 | Hniy80igma4 | Mistakes in Judging Contests: Fails & Tips from a Sherlock Judge | none-detected-by-rule | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#Hniy80igma4 |
| 297 | yds7LgMfTfE | Web3 & Crypto Takeaways While Creating a YouTube Channel | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#yds7LgMfTfE |
| 298 | TIdhigKkZtM | Smart Contract Programmer DO THIS Before Paying For an Audit | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#TIdhigKkZtM |
| 299 | iY3ZCcRlKfQ | Immunefi $30,000 Arbitration Protocol Boost - How to Start and Earn Rewards | $30,000 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#iY3ZCcRlKfQ |
| 300 | ernvhJHN9AE | Boost Your Productivity: Smart Tips for Auditing Smart Contracts | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#ernvhJHN9AE |
| 301 | X9YdVgRaHUA | Lead Judge's Pay Revealed | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#X9YdVgRaHUA |
| 302 | 1o9jAQx9FJk | Smart Contracts Auditing vs Judging Contests | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#1o9jAQx9FJk |
| 303 | 9JLJwzY__M4 | How Do You Stop Fearing & Start Investing in Bitcoin? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#9JLJwzY__M4 |
| 304 | z5G4Pnt4Htk | How are Judges in the Assessed in the Contests? | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#z5G4Pnt4Htk |
| 305 | 98PA9cNxckQ | Approach Your Smart Contract Audits Easily With These 3 Phases | 3 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#98PA9cNxckQ |
| 306 | CZOS1n6aSCA | Auditing Contest Teamwork Tips: How We Tackled a Complex Lending System | none-detected-by-rule | none-detected-by-rule | industry-discourse+methodology | docs/research/playlists/web3-blockchain.json#CZOS1n6aSCA |
| 307 | eaL1LE9KG80 | Understanding Immunefi's New Arbitration Protocol in Less Than 2 Minutes | 2; New | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#eaL1LE9KG80 |
| 308 | FEXteAdaqVQ | Immunefi Boosts in 2 Minutes: Your Quick Guide to Time-Bounded Auditing Competitions | 2 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#FEXteAdaqVQ |
| 309 | SrOqrQUkVrE | Immunefi Vaults Explained in 3 Minutes: Boosting Web3 Security & Transparency | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#SrOqrQUkVrE |
| 310 | omWpeh8ZKmU | Rebasing Tokens and Peg Stability Manager in Ethereum Credit Guild Protocol Explained | none-detected-by-rule | Ethereum | descriptive-only | docs/research/playlists/web3-blockchain.json#omWpeh8ZKmU |
| 311 | dCDoT_inmJI | The Importance of Diagrams in Smart Contract Auditing: Useful Tips for Excalidraw | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#dCDoT_inmJI |
| 312 | AeCn4t55QQA | Understanding Lending Liquidations with Dutch Auctions in Web3: Ethereum Credit Guild | 3 | Ethereum; Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#AeCn4t55QQA |
| 313 | IjoB0wVuENA | Hats Finance Complete Tutorial - Decentralized Audit Competitions & Bug Bounties | Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#IjoB0wVuENA |
| 314 | RleUrzgO5Bk | It's Time to STOP Using OpenZeppelin Defender (V1) | 1 | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#RleUrzgO5Bk |
| 315 | CZFA5M8RGEA | This Web3 Security Tool Transform a $1,000 to a $1,000,000 Bounty \| Glider by Hexens Tutorial | 3; $1,000; $1,000,000 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#CZFA5M8RGEA |
| 316 | 5GM0jIBlfZg | The Most Important Web3 Security Podcast (Hats Finance CEO) | 3; Most | Web3 | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#5GM0jIBlfZg |
| 317 | r45H_uh7uYU | A Revolutionary Bug Bounty Platform: Zero-Knowledge Proofs in Web3 | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#r45H_uh7uYU |
| 318 | C_orWHTGTbo | Smart Contract Auditors vs AI: Who's Here to Stay | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#C_orWHTGTbo |
| 319 | JWnRYVebIGs | Reproducing & Blocking Sonne Finance $20,000,000 Hack! | $20,000,000 | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#JWnRYVebIGs |
| 320 | DlSXQj_dy10 | OpenZeppelin's Contracts Library 5.1 Deepdive with the Team | 5.1 | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#DlSXQj_dy10 |
| 321 | OmNE0CGig8Y | How to Make Money in Web3 Without a Job | 3 | Web3 | instructional+career-economics | docs/research/playlists/web3-blockchain.json#OmNE0CGig8Y |
| 322 | 3sXnseyizxw | Pentesting is Dying: What's Next? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#3sXnseyizxw |
| 323 | wJcb6vQ8I-A | How The Multi-Billon $$$ AI Agent Platform Almost GOT HACKED (Virtuals Vulnerability) | none-detected-by-rule | none-detected-by-rule | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#wJcb6vQ8I-A |
| 324 | IXt-jGaEpW0 | $9.4M Polter Finance Exploit - Full Technical Breakdown | $9.4M; Full | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#IXt-jGaEpW0 |
| 325 | Uv16B0V0WMA | Smart Contract Auditing Beginners' Roadmap: How To Audit in 2025 | 2025 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#Uv16B0V0WMA |
| 326 | GoGlbL4_HLc | Damn Vulnerable DeFi v4 - Truster (3) Challenge Walkthrough | 4; 3 | Damn Vulnerable DeFi; Rust; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#GoGlbL4_HLc |
| 327 | nJP4pw6TDTM | He Found His First Vulnerability Right After Completing the Smart Contract Hacking Course | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#nJP4pw6TDTM |
| 328 | T7_CgKcY3l4 | Could AI Tools Prevent This $44,000,000 DeFi Hack? | $44,000,000 | DeFi | career-economics | docs/research/playlists/web3-blockchain.json#T7_CgKcY3l4 |
| 329 | BQ7yfyzphkk | The Rewarder Solution - Damn Vulnerable DeFi v4 (Foundry) | 4 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#BQ7yfyzphkk |
| 330 | 0b_x_QdG764 | Selfie Solution – Damn Vulnerable DeFi V4 Challenge 6 (Foundry Walkthrough) | 4; 6 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#0b_x_QdG764 |
| 331 | Y4zG8dmWe7M | Complete Audit Competitions Guide & Strategies: Cantina, Code4rena, Sherlock & More | 4; Complete | Code4rena; Code4Rena; Sherlock | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#Y4zG8dmWe7M |
| 332 | 5wpuCo_-RPw | Compromised Oracle Attack! Damn Vulnerable DeFi v4 Challenge 7 Solution | 4; 7 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#5wpuCo_-RPw |
| 333 | etKUT_GUGJ0 | Best Courses to Learn Smart Contract Auditing in 2025 | 2025; Best | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#etKUT_GUGJ0 |
| 334 | zi3Mr0ufpy8 | Puppet V2 (Challenge 9) Solution: Damn Vulnerable DeFi V4 (Foundry) Solutions Walkthroughs | 2; 9; 4 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#zi3Mr0ufpy8 |
| 335 | rpVcP4FjcHY | Puppet Solution (Challenge 8): Damn Vulnerable DeFi V4 (Foundry) Solutions Walkthroughs | 8; 4 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#rpVcP4FjcHY |
| 336 | cxFH9U1NTrM | Damn Vulnerable DeFi V4 (Foundry) Free Rider Solution (Challenge 8) - Solutions Walkthroughs | 4; 8 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#cxFH9U1NTrM |
| 337 | QzmNM40eeKs | Bug Bounty Hunters in Web3: How to Start and How Much You Can Make | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#QzmNM40eeKs |
| 338 | mPMp75bphHA | Learn Smart Contract Auditing for Free: Best CTFs Compared | Best | none-detected-by-rule | superlative-claim+instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#mPMp75bphHA |
| 339 | kRlZx6OfI3s | Flash Loan Attacks: How Hackers Steal Millions | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#kRlZx6OfI3s |
| 340 | 7pHBl-qmCDU | Top 3 Smart Contract Auditor Certifications to Boost Your Career in Web3 Security | 3; Top | Web3 | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#7pHBl-qmCDU |
| 341 | 54pmqeqH8T0 | How Much Do Top Smart Contract Auditors Really Make? | Top | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#54pmqeqH8T0 |
| 342 | oujkHzAH4_Q | 3 Reasons Smart Contract Auditing Is the Smartest Career Move Right Now | 3 | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#oujkHzAH4_Q |
| 343 | MjYpUkyz9Cw | Smart Contract Auditing & Web3 Security Lifestyle | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#MjYpUkyz9Cw |
| 344 | SxmbQe44pWM | Why Cairo & Starknet Are the Future of Smart Contract Security | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#SxmbQe44pWM |
| 345 | LLJQOYMGYu4 | 4 Best Ways to Make Money in Smart Contract Security | 4; Best | none-detected-by-rule | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#LLJQOYMGYu4 |
| 346 | sbR2XkcvOiI | From Zero to $10K+ in Smart Contract Security – Here’s How They Did It | $10K | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#sbR2XkcvOiI |
| 347 | H-131Tcj8DU | The ULTIMATE 3-Step Smart Contract Auditing Guide: How To Get Started | 3; ULTIMATE | none-detected-by-rule | superlative-claim+instructional+methodology | docs/research/playlists/web3-blockchain.json#H-131Tcj8DU |
| 348 | tvaZ2k80Ixs | 3 Secret Strategies Top Auditors Use to Win Every Audit Contest | 3; Top | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#tvaZ2k80Ixs |
| 349 | vIJYy9jXQOs | THE BEST Path To Become a Smart Contract Auditor | BEST | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#vIJYy9jXQOs |
| 350 | gfjqP7h8G0Q | The One Skill AI CANNOT Beat! | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#gfjqP7h8G0Q |
| 351 | QbIYmnkrTwk | Damn Vulnerable DEFI Unstoppable + Setup Walkthrough - Solidity Smart Contract Hacking CTF Solutions | none-detected-by-rule | Damn Vulnerable DeFi; Solidity; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#QbIYmnkrTwk |
| 352 | -giCZpv9Da0 | Damn Vulnerable DEFI Naive Receiver Walkthrough - Solidity Smart Contract Hacking CTF Solutions | none-detected-by-rule | Damn Vulnerable DeFi; Solidity; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#-giCZpv9Da0 |
| 353 | dDMwguBDiwA | Damn Vulnerable DEFI Truster Exercise 3 Walkthrough and Solutions | 3 | Damn Vulnerable DeFi; Rust; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#dDMwguBDiwA |
| 354 | CYGQAnd-Qx4 | Damn Vulnerable DEFI Side Entrance Exercise 4 Walkthrough and Solutions | 4 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#CYGQAnd-Qx4 |
| 355 | TnEQGnrJJpE | Damn Vulnerable DEFI The Rewarder Exercise 5 Walkthrough Solutions Explained Smart Contract Hacking | 5 | Damn Vulnerable DeFi; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#TnEQGnrJJpE |
| 356 | M_9vhiduvuo | Damn Vulnerable DEFI Selfie Exercise 6 Solutions Explained Smart Contracts Hacking | 6 | Damn Vulnerable DeFi; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#M_9vhiduvuo |
| 357 | 04G8lpdEQR4 | Damn Vulnerable DEFI Compromised Exercise 7 Solutions Explained Smart Contract Hacking | 7 | Damn Vulnerable DeFi; DeFi | lab-walkthrough+career-economics | docs/research/playlists/web3-blockchain.json#04G8lpdEQR4 |
| 358 | BzdzgoSYA-Y | Web3 and Smart Contracts Security and Auditing: Interview with @Krum Krasimirov Pashov \| JohnnyTime | 3 | JohnnyTime; Pashov; Web3 | industry-discourse | docs/research/playlists/web3-blockchain.json#BzdzgoSYA-Y |
| 359 | H_EDTd34JIE | Smart Contract Security Contest Auditing Methodology | none-detected-by-rule | none-detected-by-rule | industry-discourse+methodology | docs/research/playlists/web3-blockchain.json#H_EDTd34JIE |
| 360 | dB9NohVK04Q | How to become a Smart Contract Hacker | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#dB9NohVK04Q |
| 361 | uV6naPoReUA | FTX Collapse Influence on the Web3 Security Industry | 3 | Web3; FTX | industry-discourse | docs/research/playlists/web3-blockchain.json#uV6naPoReUA |
| 362 | kftK1wcjyBw | Code4rena VS Sherlock - The Auditing Contest Industry Battle! | 4 | Code4rena; Code4Rena; Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#kftK1wcjyBw |
| 363 | sspJ0hjvtZ4 | Opportunities in Web3 Security and Hacking | 3 | Web3 | career-economics | docs/research/playlists/web3-blockchain.json#sspJ0hjvtZ4 |
| 364 | mcHFgb3LLn8 | Getting Started with Smart Contract Auditing and Hacking A chat with @krum | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#mcHFgb3LLn8 |
| 365 | _uc2PKNVZHU | Web3 Developers Know NOTHING about Security | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#_uc2PKNVZHU |
| 366 | Q26FK82EdsI | What are Code4Rena and Sherlock? Smart Contract Auditing Contests Explained | 4 | Code4rena; Code4Rena; Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#Q26FK82EdsI |
| 367 | 6uHCjckzY04 | Code4rena for Beginners - How to start with Auditing Contests | 4 | Code4rena; Code4Rena | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#6uHCjckzY04 |
| 368 | xmsXAthug6Y | Smart Contract Hacking Course - All-In-One Practical Security Course | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#xmsXAthug6Y |
| 369 | 76mR6I7-sOU | What is Spearbit DAO Smart Contract Auditing DAO Explained | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#76mR6I7-sOU |
| 370 | 4BVZ8PBhSoM | Smart Contract Hacking Course - Special Announcment | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#4BVZ8PBhSoM |
| 371 | 2i_oul68FZY | Cairo Smart Contract Auditing Methodology by Gershon from Ginger Security | none-detected-by-rule | none-detected-by-rule | methodology | docs/research/playlists/web3-blockchain.json#2i_oul68FZY |
| 372 | eUkMnNclzr4 | Starkswap Cairo Smart Contracts Security | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#eUkMnNclzr4 |
| 373 | YZY8R2QWLaw | Smart Contract Auditor: LEARN how to Stay Ahead of the Game! | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#YZY8R2QWLaw |
| 374 | RrZDO7WgZyo | Beginner Auditor: Master This Tool to Become a Successful Smart Contract Auditor | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#RrZDO7WgZyo |
| 375 | 5BYg79J4fC0 | Smart Contracts Hacking: ReEntrancy Attack in Solidity Explained with EASY Examples | none-detected-by-rule | Solidity | career-economics | docs/research/playlists/web3-blockchain.json#5BYg79J4fC0 |
| 376 | rpnFJMYb_Cc | Do THIS to become a Smart Contract Auditor in 2024 - Complete Roadmap! | 2024; Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#rpnFJMYb_Cc |
| 377 | Bpt2Yn9AlIU | Smart Contract Auditors Secret Tool Revealed | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#Bpt2Yn9AlIU |
| 378 | RRZt1j0rRnA | Blockchain Security Academy - Sherlock USSD Smart Contract Auditing Contest | none-detected-by-rule | Sherlock; Blockchain | industry-discourse | docs/research/playlists/web3-blockchain.json#RRZt1j0rRnA |
| 379 | MnVIwDLJ37U | SPOT this CRITICAL Finding in Code4Rena and Sherlock | 4 | Code4rena; Code4Rena; Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#MnVIwDLJ37U |
| 380 | zQnHQ3B7AII | Watch This BEFORE Reporting These Vulnerabilities in Code4Rena and Sherlock | 4 | Code4rena; Code4Rena; Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#zQnHQ3B7AII |
| 381 | DfRtl_gYCm4 | Can YOU Find This High-Severity Smart Contract Vulnerability? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#DfRtl_gYCm4 |
| 382 | OesSJoNS6tY | Get Started With THESE Auditing Contests in Sherlock and Code4Rena | 4 | Code4rena; Code4Rena; Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#OesSJoNS6tY |
| 383 | djh5rD5uscA | A Quick TIP on How to Report Vulnerabilities in Code4Rena and Sherlock | 4 | Code4rena; Code4Rena; Sherlock | instructional | docs/research/playlists/web3-blockchain.json#djh5rD5uscA |
| 384 | Mdmx365X7jg | Be Aware From This Critical Bug When Interacting with Uniswap Smart Contracts | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#Mdmx365X7jg |
| 385 | CNwLCySyd4o | DEFI Rugs: Sneaky Admin Backdoor That Allows Him To Steal All The Funds of The Protocol | none-detected-by-rule | DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#CNwLCySyd4o |
| 386 | Zf1tWIQ2vh8 | 2 Hours Web3 Smart Contract Security Interview with Dravee | 2; 3 | Web3 | industry-discourse | docs/research/playlists/web3-blockchain.json#Zf1tWIQ2vh8 |
| 387 | fmEUsM8qj8w | Is Web2 Security Experience Needed for Web3 Security? | 2; 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#fmEUsM8qj8w |
| 388 | LLiC8So_egA | Supercharge Your Smart Contract Audits with This Game-Changing Tool! | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#LLiC8So_egA |
| 389 | f_IxgeW-nVg | He made $XX,XXX in 6 Months in Code4Rena | 6; 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#f_IxgeW-nVg |
| 390 | 6mg028zYpqk | Becoming a Security Researcher at Spearbit \| Dravee's Journey | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#6mg028zYpqk |
| 391 | 6icKwPkbeQE | Mastering Web3 Security: Expert Tips for Beginner Smart Contract Auditors | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#6icKwPkbeQE |
| 392 | 4E2iIiKaEOk | Web3 Security Early days: $1,000 for Gas Optimization and Low-Severity Findings | 3; $1,000 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#4E2iIiKaEOk |
| 393 | mfZB4m7rcM8 | How To Stay Focused as a Smart Contract Auditor | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#mfZB4m7rcM8 |
| 394 | t6x8m0y6Nj0 | 1 Hour Interview With The Youngest Smart Contract Auditor | 1 | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#t6x8m0y6Nj0 |
| 395 | 1LHBKtu4b5c | Web3 Bug Bounties Alpha Tips \| Finding Success Beyond Traditional Platforms | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#1LHBKtu4b5c |
| 396 | pty2LNcep8I | How to Deal with the FOMO in Web3 Security | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#pty2LNcep8I |
| 397 | yCj4H6BVJoc | STOP Reading Audit Reports from Code4rena and Sherlock - Do THIS Instead | 4 | Code4rena; Code4Rena; Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#yCj4H6BVJoc |
| 398 | tjdE3vzp4BA | Getting a Full-Time Web3 Security Researcher Job at Certora | 3; Full | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#tjdE3vzp4BA |
| 399 | GvNEJSFalZs | Smart Contract Developer! Prevent ReEntrancy Attacks ONCE and for ALL | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#GvNEJSFalZs |
| 400 | blq2t1fpQPU | Spearbit Audit Behind the Scenes | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#blq2t1fpQPU |
| 401 | YNZ-3l4S4M0 | How To Find Smart Contract Vulnerabilities Automatically: Slither Complete Tutorial | Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#YNZ-3l4S4M0 |
| 402 | jhgdhZrnWU4 | Code4rena Gas Optimization Report Automation | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#jhgdhZrnWU4 |
| 403 | XWEq8no2Dys | 🚨 Breaking News: Fantom Multichain Bridge Hacked! $130M Stolen! Take Action Now! | $130M | none-detected-by-rule | industry-discourse+career-economics | docs/research/playlists/web3-blockchain.json#XWEq8no2Dys |
| 404 | M2ReTgYJVH8 | A Day of a Certora Web3 Security Researcher That Works in | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#M2ReTgYJVH8 |
| 405 | fyKadW-iLsQ | How to Hack Smart Contracts: Complete Beginners Guide | Complete | none-detected-by-rule | superlative-claim+instructional+career-economics | docs/research/playlists/web3-blockchain.json#fyKadW-iLsQ |
| 406 | MWm-2ww9POc | Code4rena Scout Role Explained | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#MWm-2ww9POc |
| 407 | _iBEUsr9WW0 | Learning to Code at a Young Age | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#_iBEUsr9WW0 |
| 408 | zE3w_Lok4tE | The Guy who Helped 100proof, Pashov and Andy in Smart Contract Auditing | 100 | Pashov | descriptive-only | docs/research/playlists/web3-blockchain.json#zE3w_Lok4tE |
| 409 | oPkRCkBDwws | Automating the Smart Contract Auditing Process | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#oPkRCkBDwws |
| 410 | NY8opLvxGWo | Consulting IT Companies at the Age of 15 | 15 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#NY8opLvxGWo |
| 411 | wZ3YerTXyDY | Tips to Land Your First Job in Web3 Security | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#wZ3YerTXyDY |
| 412 | 4JmqHnkSlFI | Exclusive 2.5 Hours NEW Interview with Pashov, the Most Booked Solo Smart Contract Auditor | 2.5; Exclusive; NEW; Most | Pashov | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#4JmqHnkSlFI |
| 413 | XVQLSeGTJ_M | Code4Rena NEW Bot Races Explained - Everything You Need To Know | 4; NEW | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#XVQLSeGTJ_M |
| 414 | A7fReDJVBgs | Talking with an Auditor who Completed the Smart Contract Hacking Course | none-detected-by-rule | none-detected-by-rule | superlative-claim+instructional+career-economics | docs/research/playlists/web3-blockchain.json#A7fReDJVBgs |
| 415 | ssqjWX96Smc | Damn Vulnerable DeFi V3 2024 - How to Get Started - Complete Guide | 3; 2024; Complete | Damn Vulnerable DeFi; DeFi | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#ssqjWX96Smc |
| 416 | 8ON0Vpo7zls | What is Certora and Formal Verification - Simply Explained | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#8ON0Vpo7zls |
| 417 | ElkDaAuLOcA | Can you Become a Smart Contract Auditor Without Writing Solidity Code | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#ElkDaAuLOcA |
| 418 | RpgtOmQeMHs | Adopting the Attacker Mindset in Smart Contract Hacking | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#RpgtOmQeMHs |
| 419 | yaiUnKsidn0 | Tips on How to Start with DEFI and Smart Contract Auditing | none-detected-by-rule | DeFi | instructional | docs/research/playlists/web3-blockchain.json#yaiUnKsidn0 |
| 420 | Jhn1nTlEuUQ | From Traditional to Blockchain Cybersecurity | none-detected-by-rule | Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#Jhn1nTlEuUQ |
| 421 | 4Gb4xtCHMsY | He Made 5k in Code4rena While Doing the Smart Contract Hacking Course | 5; 4 | Code4rena; Code4Rena | instructional+career-economics | docs/research/playlists/web3-blockchain.json#4Gb4xtCHMsY |
| 422 | gCz-Cr-nNiA | 3 Beginner Tips for Smart Contract Auditing Contests | 3 | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#gCz-Cr-nNiA |
| 423 | JPyhfk5Bkgw | Blockchain Security Academy Community: Smart Contract Auditing Contest | none-detected-by-rule | Blockchain | industry-discourse | docs/research/playlists/web3-blockchain.json#JPyhfk5Bkgw |
| 424 | riUI9CnUkJg | Becoming a Smart Contract Auditor Intern in Ginger Security | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#riUI9CnUkJg |
| 425 | CfR1CcO8lEI | Why You Should Solve Damn Vulnerable DeFi V3 - Whats NEW | 3; NEW | Damn Vulnerable DeFi; DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#CfR1CcO8lEI |
| 426 | P-A0gra4p-I | 4 Tips to Land Your First Job as a Smart Contract Auditor | 4 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#P-A0gra4p-I |
| 427 | auSH4nRL3pU | How to Stay Safe as a Beginner in Web3 | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#auSH4nRL3pU |
| 428 | IIBK7pw5-Y8 | Web3 Security Job Market is Set to Expand | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#IIBK7pw5-Y8 |
| 429 | uqmE6ZHFzTQ | Working from Home, Traveling the World as an Auditor | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#uqmE6ZHFzTQ |
| 430 | SssTj52WYNM | Damn Vulnerable DeFi V3 - Unstoppable Solution - Walkthrough Tutorial | 3 | Damn Vulnerable DeFi; DeFi | instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#SssTj52WYNM |
| 431 | dRqJHcNpK3g | Pashov's Review & Contribution to the Smart Contract Hacking Course | none-detected-by-rule | Pashov | instructional+career-economics | docs/research/playlists/web3-blockchain.json#dRqJHcNpK3g |
| 432 | 2tFlcH5k-jk | Damn Vulnerable DeFi V3 Naive Receiver Solution - Complete Walkthrough | 3; Complete | Damn Vulnerable DeFi; DeFi | superlative-claim+lab-walkthrough | docs/research/playlists/web3-blockchain.json#2tFlcH5k-jk |
| 433 | HuycYh8Ka_Q | Mistakes Starting as an Auditor: What Would Pashov Do Differently | none-detected-by-rule | Pashov | descriptive-only | docs/research/playlists/web3-blockchain.json#HuycYh8Ka_Q |
| 434 | jnpAaxabj3M | Critical Vulnerabilities When Using Chainlink's VRF | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#jnpAaxabj3M |
| 435 | wDM6O-L2o1Q | How to Scale Your Security Audit Business | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#wDM6O-L2o1Q |
| 436 | peU1zuq6pXw | He Audited a Project with $20,000,000 of Total Value Locked | $20,000,000 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#peU1zuq6pXw |
| 437 | CMRaTqjLUfc | Damn Vulnerable DeFi V3 Truster Solution - Complete Walkthrough | 3; Complete | Damn Vulnerable DeFi; Rust; DeFi | superlative-claim+lab-walkthrough | docs/research/playlists/web3-blockchain.json#CMRaTqjLUfc |
| 438 | RAbSvx_WkXo | How To Price a Solo Smart Contract Audit /w Pashov | none-detected-by-rule | Pashov | instructional | docs/research/playlists/web3-blockchain.json#RAbSvx_WkXo |
| 439 | C-GRDhA9B9U | CodeHawks Contests LIVE Deepdive | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#C-GRDhA9B9U |
| 440 | IVVnI_mYZj0 | Converting USDC (Crypto) to USD (Fiat) Using Circle | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#IVVnI_mYZj0 |
| 441 | W73F610FAkw | Bot Races Influence on the Web3 Security Space | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#W73F610FAkw |
| 442 | my98tDMqSso | What is Cantina? The New Spearbit Platform Explained | New | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#my98tDMqSso |
| 443 | HRrDgOUodFg | The Ultimate Smart Contract Auditor Tool - AuditWizard Complete Tutorial | Ultimate; Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#HRrDgOUodFg |
| 444 | C2BeHKd8Lwc | Learning Web3 Security: Where to Start Now? | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#C2BeHKd8Lwc |
| 445 | X7XA9ogDdpo | $390M Stolen in DeFi and Web3 in ONE Month 🚨 | $390M; 3 | Web3; DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#X7XA9ogDdpo |
| 446 | _FYbWZF0pWo | Tips for Improving Client Experience in Smart Contract Auditing | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#_FYbWZF0pWo |
| 447 | QmCEbtYnlhE | How a Solo Private Smart Contract Audit is Done | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#QmCEbtYnlhE |
| 448 | IOsc7roT5L8 | Should Companies Publish Audit Reports? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#IOsc7roT5L8 |
| 449 | dDgMc6gwk0U | Why he Stopped Invesing in Crypto as a Smart Contract Auditor | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#dDgMc6gwk0U |
| 450 | Yfdp7fMFcRw | Foundry Tests TIP - Impersonate Accounts in Tests (vm.StartPrank) | none-detected-by-rule | Foundry | descriptive-only | docs/research/playlists/web3-blockchain.json#Yfdp7fMFcRw |
| 451 | ylPd6kRuGVs | Learn This Easy Medium Severity Findings In Audit Contests | none-detected-by-rule | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#ylPd6kRuGVs |
| 452 | nRdPZj5zF_8 | Smart Contract Hacking Course - FULL Overview and a Sneak Peek | FULL | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#nRdPZj5zF_8 |
| 453 | qM5OOwq0Y_4 | Quick Smart Contract Auditing Tip - Check Tests Coverage | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#qM5OOwq0Y_4 |
| 454 | aauHaF_EC1k | Solidity Gas Optimization Suggestion You can EASILY SUBMIT In Auditing Contest | none-detected-by-rule | Solidity | industry-discourse | docs/research/playlists/web3-blockchain.json#aauHaF_EC1k |
| 455 | upUsq4eJ2-E | Damn Vulnerable DeFi V3 (New) -  Side Entrance Solution (Challenge 4  Walkthrough) | 3; 4; New | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#upUsq4eJ2-E |
| 456 | CFWweCOPZyo | Codehawks Escrow Auditing Contest: Valid Medium Issue Explained | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#CFWweCOPZyo |
| 457 | Ild-N0ADrkI | Decimal Precision Loss High Severity Auditing Contest Vulnerability Explained | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#Ild-N0ADrkI |
| 458 | mPvCpPVbX5A | OpenZeppelin Space: Blockchain Security Across the Development Lifecycle | none-detected-by-rule | OpenZeppelin; Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#mPvCpPVbX5A |
| 459 | zT5uNbGPaJ4 | Damn Vulnerable DeFi V3 Challenge 5 Solution: The Rewarder Walkthrough | 3; 5 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#zT5uNbGPaJ4 |
| 460 | _2RHyMMLR9A | Damn Vulnerable DeFi V3 Challenge 6 Solution: Selfie Walkthrough Guide | 3; 6 | Damn Vulnerable DeFi; DeFi | instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#_2RHyMMLR9A |
| 461 | W2UMx6nK0VE | Codehawks Sparkn Audit Contest Deep Dive - 1.5 Hours Walkthrough | 1.5 | none-detected-by-rule | lab-walkthrough+industry-discourse | docs/research/playlists/web3-blockchain.json#W2UMx6nK0VE |
| 462 | q3iHn74lw6k | BEWARE! The Most Common Scams in Crypto | Most | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#q3iHn74lw6k |
| 463 | 9g8G4MOK2VI | To Buy or Not to Buy: How to Choose the Best Learning Resource | Best | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#9g8G4MOK2VI |
| 464 | AwpIieRynmY | Getting More Traditional Cybersecurity Researchers to Transition to Web3 | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#AwpIieRynmY |
| 465 | KLV8TQPdzzE | Web3 vs Web2: What's the Difference | 3; 2 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#KLV8TQPdzzE |
| 466 | VHddcEVh5Ck | How to Start Auditing for Real | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#VHddcEVh5Ck |
| 467 | g-CI8NweGu4 | SCH Course Community Unique Opportunities: Job Offers, Internships and More | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#g-CI8NweGu4 |
| 468 | F4kqItXHDb0 | Damn Vulnerable DeFi V3 Challenge 9 Solution - Puppet V2 Walkthrough | 3; 9; 2 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#F4kqItXHDb0 |
| 469 | 7pf3COTx708 | Damn Vulnerable DeFi V3 Challenge 8 Solution: Puppet NEW walkthrough | 3; 8; NEW | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#7pf3COTx708 |
| 470 | ecYTmC6tUXI | Damn Vulnerable DeFi V3 Challenge 7 Solution - Compromised Walkthrough | 3; 7 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#ecYTmC6tUXI |
| 471 | 5OEhj8ZvwOw | Exclusive 2 Hours Interview with Hari - Co-Founder of Spearbit and Cantina \| Web3 Security Insights | 2; 3; Exclusive | Web3 | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#5OEhj8ZvwOw |
| 472 | ev2gsYlhXTE | Medium Severity Smart Contract Vulnerability from the SparkN Audit Contest Simply Explained | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#ev2gsYlhXTE |
| 473 | ceJ4EEQp_tM | Smart Contracts DOS Attack with ERC777 Tokens Explained | 777 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#ceJ4EEQp_tM |
| 474 | 03kH6sPzoVg | Solidity Smart Contract Unbounded Loops DOS Attack Vulnerability Explained with REAL Example | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#03kH6sPzoVg |
| 475 | qMeVj_Nuugc | Smart Contract Hacking Course Auditor Certificate: What's Inside? | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#qMeVj_Nuugc |
| 476 | udB5MS2GoKg | How do you Start Auditing for a Web3 Company | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#udB5MS2GoKg |
| 477 | iZAPQUF1s4M | Damn Vulnerable DeFi V3 Backdoor Solution: Challenge 11 Walkthrough | 3; 11 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#iZAPQUF1s4M |
| 478 | TgtRCjFACDk | Damn Vulnerable DeFi V3 Free Rider Walkthrough: Challenge 10 Solution | 3; 10 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#TgtRCjFACDk |
| 479 | 4NasnjZF1Ts | OpenZeppelin New Defender 2.0 Code Module: First Look and Complete Tutorial | 2.0; New; Complete | OpenZeppelin | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#4NasnjZF1Ts |
| 480 | Ht2lVEtuMdc | Codehawks First Contests Results  How Much $$$ I Got | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#Ht2lVEtuMdc |
| 481 | mLwTPrYy9mQ | The Most Interesting Web3 Security Interview with Peter Kacherginsky (Coinbase 0x, Blockthreat) | 3; 0; Most | Web3; Coinbase | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#mLwTPrYy9mQ |
| 482 | 6am7r6qEeEo | Special Announcement: New Smart Contract Hacking Course! 🔥 | New | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#6am7r6qEeEo |
| 483 | Fz3-Y45FT5Q | Mathematics Student Shifted to Blockchain: Spearbit Co-founder Edition | none-detected-by-rule | Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#Fz3-Y45FT5Q |
| 484 | GXKNQdohTJU | How Does Spearbit Get the Best Researchers Out There? | Best | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#GXKNQdohTJU |
| 485 | EnIO4skozE8 | Ethereum Foundation's Language Design Team | none-detected-by-rule | Ethereum | descriptive-only | docs/research/playlists/web3-blockchain.json#EnIO4skozE8 |
| 486 | c1R18ami2t4 | Smart Contract Auditing Company CTO Interview - Vahe - Hexens Co Founder | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#c1R18ami2t4 |
| 487 | WYZwnUEqeeY | The best Smart Contract Auditing Firm? | best | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#WYZwnUEqeeY |
| 488 | tnU5zvQ6KDE | Solidity Gas Optimization issues: It’s Often About Tradeoffs | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#tnU5zvQ6KDE |
| 489 | o-y51iqbwjU | Solidity Compiler Security: Uncovering Bugs and Quick Fixes | none-detected-by-rule | Solidity | descriptive-only | docs/research/playlists/web3-blockchain.json#o-y51iqbwjU |
| 490 | kHRYmgA8KXs | How Spearbit DAO Started: Told by Co-Founder Hari | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#kHRYmgA8KXs |
| 491 | 6MMXlFa38UU | Boosting Blockchain Trust: Coinbase's Unit 0x Mission Explained | 0 | Rust; Coinbase; Blockchain | descriptive-only | docs/research/playlists/web3-blockchain.json#6MMXlFa38UU |
| 492 | AFsrB3Pq6Fw | Safeguarding Crypto Against Hacks | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#AFsrB3Pq6Fw |
| 493 | 7C38nK13p3Q | How to Audit Smart Contracts in 2024 & My Auditing Methodology | 2024 | none-detected-by-rule | instructional+methodology | docs/research/playlists/web3-blockchain.json#7C38nK13p3Q |
| 494 | Yjmi6kB4P-Q | Unaudited Podcast - Ep 1: Smart Contract Auditor Lifestyle /w Owen Trum and Daniel | 1 | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#Yjmi6kB4P-Q |
| 495 | g5Obbl0cAwk | MiloTruck Interview - 2 Hours of PURE Smart Contract Auditing ALPHA | 2 | MiloTruck | industry-discourse | docs/research/playlists/web3-blockchain.json#g5Obbl0cAwk |
| 496 | EFrVKSWeMtk | How to Securely Deploy Upgradable Smart Contracts Using Openzeppelin Defender and Safe 🔐 | none-detected-by-rule | OpenZeppelin | instructional | docs/research/playlists/web3-blockchain.json#EFrVKSWeMtk |
| 497 | mQQFgWbSXyg | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 1: Fallback Solution | 2025; 1 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#mQQFgWbSXyg |
| 498 | hbLuyGCSCkQ | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 2: Fallout Solution | 2025; 2 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#hbLuyGCSCkQ |
| 499 | Av7NwWb2t2M | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 4: Telephone Solution | 2025; 4 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#Av7NwWb2t2M |
| 500 | kTeYaR-B4Bg | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 5: Token Solution | 2025; 5 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#kTeYaR-B4Bg |
| 501 | UWy-CcnulCA | Master Web3 Security: The Ultimate Guide to Solving Ethernaut with Foundry | 3; Ultimate | Web3; Foundry | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#UWy-CcnulCA |
| 502 | 02uda3XpQfg | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 3: Coin Flip Solution | 2025; 3 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#02uda3XpQfg |
| 503 | uuMcXhBGv7g | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 6: Delegation Solution | 2025; 6 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#uuMcXhBGv7g |
| 504 | hfCHaTR12SM | 🟪 Sherlock 🟪 Founder Jack Sanford 2 Hours Interview 🕵️‍♂️ | 2 | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#hfCHaTR12SM |
| 505 | sCV9w1aNurQ | A Roadmap to Building a Top-Tier Web3 Security Auditing Firm | 3; Top | Web3 | instructional | docs/research/playlists/web3-blockchain.json#sCV9w1aNurQ |
| 506 | fEKXBGTn5Zw | Decoding Web3 Security: Insights on Monitoring, Exploits, and Future Trends | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#fEKXBGTn5Zw |
| 507 | 0aQrz-xvycc | Spearbit Co-Founder's Hands-On Approach Across the Stack | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#0aQrz-xvycc |
| 508 | 7yQifpNKiD8 | Tracing the Tracks of Crypto Criminals in DeFi | none-detected-by-rule | DeFi | descriptive-only | docs/research/playlists/web3-blockchain.json#7yQifpNKiD8 |
| 509 | m4jxsMp29aY | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 7: Force Solution | 2025; 7 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#m4jxsMp29aY |
| 510 | Z9XvQ4Gh9L0 | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 8: Vault Solution | 2025; 8 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#Z9XvQ4Gh9L0 |
| 511 | 1Soh7MQ5J94 | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 9: King Solution | 2025; 9 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#1Soh7MQ5J94 |
| 512 | e0scQF7EtBM | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 10: ReEntrancy Solution | 2025; 10 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#e0scQF7EtBM |
| 513 | 9JsX4dqHa_M | From Code4Rena to Private Smart Contract Audits | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#9JsX4dqHa_M |
| 514 | oEs3M2dzkXc | Code4Rena Bot to Find Bugs Automatically: Easy $$$? | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#oEs3M2dzkXc |
| 515 | 9Ek89j7SX9k | Future of AI, Tools, and Fuzzing in Smart Contract Auditing | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#9Ek89j7SX9k |
| 516 | evsP2MCProU | 3 Auditing Contests (Code4Rena) Tips From MiloTruck | 3; 4 | Code4rena; Code4Rena; MiloTruck | industry-discourse | docs/research/playlists/web3-blockchain.json#evsP2MCProU |
| 517 | fdB548QscXs | This Is How We Can Eliminate Smart Contract Vulnerabilities? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#fdB548QscXs |
| 518 | XTyGvGLinqE | MiloTruck's First Smart Contract Auditing Contests in Ccode4rena | 4 | Code4rena; Code4Rena; MiloTruck | industry-discourse | docs/research/playlists/web3-blockchain.json#XTyGvGLinqE |
| 519 | GISGpnX-VU0 | Preventing Scams and Phishing Attacks in Web3 | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#GISGpnX-VU0 |
| 520 | zR1P2MYo4GU | Develop and Launch Secure Web3 Protocol with OpenZeppelin Defender 2.0 (Uniswap V2 Fork Example) | 3; 2.0; 2 | Web3; OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#zR1P2MYo4GU |
| 521 | XB8X02lcVY4 | Smart Contract Programmer Exclusive Interview with JohnnyTime | Exclusive | JohnnyTime; Smart Contract Programmer | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#XB8X02lcVY4 |
| 522 | 5cxLza1zBpI | How to Start Auditing: Tips from Sherlock Co-Fournder Himself | none-detected-by-rule | Sherlock | instructional | docs/research/playlists/web3-blockchain.json#5cxLza1zBpI |
| 523 | DfLR60kHQVg | How Sherlock Was Built: a Crypto Startup's Story | none-detected-by-rule | Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#DfLR60kHQVg |
| 524 | RDEGer0HNHk | Smart Contract Hacking Course For Free - Special Holiday Gift | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#RDEGer0HNHk |
| 525 | W_blWH5xH5Y | How to Start with Code4Rena by MiloTruck | 4 | Code4rena; Code4Rena; MiloTruck | instructional | docs/research/playlists/web3-blockchain.json#W_blWH5xH5Y |
| 526 | 3e0qBViRZq0 | Sherlock's Judging Contests: The Perfect Judge Named | none-detected-by-rule | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#3e0qBViRZq0 |
| 527 | EgXHRI4Dxs0 | Ajna Protocol Bug Bounty & Smart Contract Audits Explained | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#EgXHRI4Dxs0 |
| 528 | FzjNeLpaqGg | How Does Sherlock's Smart Contract Coverage Work? | none-detected-by-rule | Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#FzjNeLpaqGg |
| 529 | EUZ5idn462E | Code4Rena Bot that Finds Bugs Automatically | 4 | Code4rena; Code4Rena | descriptive-only | docs/research/playlists/web3-blockchain.json#EUZ5idn462E |
| 530 | CCryK-TgZH0 | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 11: Elevator Solution | 2025; 11 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#CCryK-TgZH0 |
| 531 | 7POpw3wcOrE | PoCs in Smart Contract Auditing Contests - Yes or No? | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#7POpw3wcOrE |
| 532 | x1fByAFncus | Sherlock.xyz Wasn't Always an Audit Contest Platform | none-detected-by-rule | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#x1fByAFncus |
| 533 | 1LqoGq6pHQU | Auditing Contests (Code4Rena) VS Bug Bounties (Immunefi) | 4 | Code4rena; Code4Rena | industry-discourse | docs/research/playlists/web3-blockchain.json#1LqoGq6pHQU |
| 534 | U_kYUVQ9JSg | What's on the Roadmap, Sherlock.xyz? | none-detected-by-rule | Sherlock | instructional | docs/research/playlists/web3-blockchain.json#U_kYUVQ9JSg |
| 535 | q5oi59rznR8 | How to Get Better in Smart Contract Auditing by MiloTruck | none-detected-by-rule | MiloTruck | instructional | docs/research/playlists/web3-blockchain.json#q5oi59rznR8 |
| 536 | a6J5wmfVxho | How to Become a Lead Senior Watson | none-detected-by-rule | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#a6J5wmfVxho |
| 537 | oYQHCLN64eQ | Code4Rena Contest Livestream with Smart Contract Programmer - Ethereum Credit Guild (2 Hours) | 4; 2 | Code4rena; Code4Rena; Ethereum; Smart Contract Programmer | industry-discourse | docs/research/playlists/web3-blockchain.json#oYQHCLN64eQ |
| 538 | FneNdlfXesk | How to Pick The Right Audit Contest And Bug Bounty Programs | none-detected-by-rule | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#FneNdlfXesk |
| 539 | mR8DvtfyvI8 | The Best Auditing Contest Judge (Sherlock) Shares His Secrets (1 Hour 0xNevi Interview) | 1; 0; Best | Sherlock | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#mR8DvtfyvI8 |
| 540 | J03-rNzKbXU | Block Smart Contract and Web3 Hacks in Real-Time using BlockSec's Phalcon Block | 3 | Web3 | career-economics | docs/research/playlists/web3-blockchain.json#J03-rNzKbXU |
| 541 | Exxos6iGn_Q | From Construction Worker to Smart Contract Programmer | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#Exxos6iGn_Q |
| 542 | 9qdu-JCusco | Ethernaut CTF Walkthrough with Foundry 2025 \| Level 12: Privacy Solution | 2025; 12 | Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#9qdu-JCusco |
| 543 | mtXl4rMkf4c | The Role of Lead Judge in Sherlock | none-detected-by-rule | Sherlock | descriptive-only | docs/research/playlists/web3-blockchain.json#mtXl4rMkf4c |
| 544 | IYeGt4NPEEA | How Smart Contract Programmer's and JohnnyTime's YouTube Channels Started | none-detected-by-rule | JohnnyTime; Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#IYeGt4NPEEA |
| 545 | GgwUpSZRiiU | MiloTruck's Smart Contract Auditing Methodology | none-detected-by-rule | MiloTruck | methodology | docs/research/playlists/web3-blockchain.json#GgwUpSZRiiU |
| 546 | 0gd7ss9VSec | Monitoring and Incident Response in Web3 using OpenZeppelin Defender 2.0 | 3; 2.0 | Web3; OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#0gd7ss9VSec |
| 547 | m_DXfjTulLI | Monitoring Smart Contracts Activities Using OpenZeppelin Defender | none-detected-by-rule | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#m_DXfjTulLI |
| 548 | 9A2Fd_GnGtg | How Smart Contract Programmer Got Into Bitcoin & Crypto | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#9A2Fd_GnGtg |
| 549 | 2e6mbiSL5RE | Deploying Uniswap V2 Fork Using OpenZeppelin Defender 2.0 | 2; 2.0 | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#2e6mbiSL5RE |
| 550 | XWgRHoOmt3k | 1.5 Hours Interview with Code4rena OG Warden and Lookout SorryNotSorry | 1.5; 4 | Code4rena; Code4Rena | industry-discourse | docs/research/playlists/web3-blockchain.json#XWgRHoOmt3k |
| 551 | qMHmkNwrI4Q | A Begind-the-Scenes Look at the Production of the Smart Contract Programmer YouTube Channel | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#qMHmkNwrI4Q |
| 552 | MyXaFPhJ1Hk | How to Write a Top-Notch Auditing Contest Findings Submission | Top | none-detected-by-rule | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#MyXaFPhJ1Hk |
| 553 | f2numPMZFSI | Getting Started with Immunefi eBTC (BadgerDao) $200,000 Boost | $200,000 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#f2numPMZFSI |
| 554 | 5A2DSM-fjdA | All About the Judging Contest Submissions | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#5A2DSM-fjdA |
| 555 | Hniy80igma4 | Mistakes in Judging Contests: Fails & Tips from a Sherlock Judge | none-detected-by-rule | Sherlock | industry-discourse | docs/research/playlists/web3-blockchain.json#Hniy80igma4 |
| 556 | yds7LgMfTfE | Web3 & Crypto Takeaways While Creating a YouTube Channel | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#yds7LgMfTfE |
| 557 | TIdhigKkZtM | Smart Contract Programmer DO THIS Before Paying For an Audit | none-detected-by-rule | Smart Contract Programmer | descriptive-only | docs/research/playlists/web3-blockchain.json#TIdhigKkZtM |
| 558 | iY3ZCcRlKfQ | Immunefi $30,000 Arbitration Protocol Boost - How to Start and Earn Rewards | $30,000 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#iY3ZCcRlKfQ |
| 559 | ernvhJHN9AE | Boost Your Productivity: Smart Tips for Auditing Smart Contracts | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#ernvhJHN9AE |
| 560 | X9YdVgRaHUA | Lead Judge's Pay Revealed | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#X9YdVgRaHUA |
| 561 | 1o9jAQx9FJk | Smart Contracts Auditing vs Judging Contests | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#1o9jAQx9FJk |
| 562 | 9JLJwzY__M4 | How Do You Stop Fearing & Start Investing in Bitcoin? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#9JLJwzY__M4 |
| 563 | z5G4Pnt4Htk | How are Judges in the Assessed in the Contests? | none-detected-by-rule | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#z5G4Pnt4Htk |
| 564 | 98PA9cNxckQ | Approach Your Smart Contract Audits Easily With These 3 Phases | 3 | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#98PA9cNxckQ |
| 565 | CZOS1n6aSCA | Auditing Contest Teamwork Tips: How We Tackled a Complex Lending System | none-detected-by-rule | none-detected-by-rule | industry-discourse+methodology | docs/research/playlists/web3-blockchain.json#CZOS1n6aSCA |
| 566 | eaL1LE9KG80 | Understanding Immunefi's New Arbitration Protocol in Less Than 2 Minutes | 2; New | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#eaL1LE9KG80 |
| 567 | FEXteAdaqVQ | Immunefi Boosts in 2 Minutes: Your Quick Guide to Time-Bounded Auditing Competitions | 2 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#FEXteAdaqVQ |
| 568 | SrOqrQUkVrE | Immunefi Vaults Explained in 3 Minutes: Boosting Web3 Security & Transparency | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#SrOqrQUkVrE |
| 569 | omWpeh8ZKmU | Rebasing Tokens and Peg Stability Manager in Ethereum Credit Guild Protocol Explained | none-detected-by-rule | Ethereum | descriptive-only | docs/research/playlists/web3-blockchain.json#omWpeh8ZKmU |
| 570 | dCDoT_inmJI | The Importance of Diagrams in Smart Contract Auditing: Useful Tips for Excalidraw | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#dCDoT_inmJI |
| 571 | AeCn4t55QQA | Understanding Lending Liquidations with Dutch Auctions in Web3: Ethereum Credit Guild | 3 | Ethereum; Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#AeCn4t55QQA |
| 572 | IjoB0wVuENA | Hats Finance Complete Tutorial - Decentralized Audit Competitions & Bug Bounties | Complete | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#IjoB0wVuENA |
| 573 | RleUrzgO5Bk | It's Time to STOP Using OpenZeppelin Defender (V1) | 1 | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#RleUrzgO5Bk |
| 574 | CZFA5M8RGEA | This Web3 Security Tool Transform a $1,000 to a $1,000,000 Bounty \| Glider by Hexens Tutorial | 3; $1,000; $1,000,000 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#CZFA5M8RGEA |
| 575 | 5GM0jIBlfZg | The Most Important Web3 Security Podcast (Hats Finance CEO) | 3; Most | Web3 | superlative-claim+industry-discourse | docs/research/playlists/web3-blockchain.json#5GM0jIBlfZg |
| 576 | r45H_uh7uYU | A Revolutionary Bug Bounty Platform: Zero-Knowledge Proofs in Web3 | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#r45H_uh7uYU |
| 577 | C_orWHTGTbo | Smart Contract Auditors vs AI: Who's Here to Stay | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#C_orWHTGTbo |
| 578 | JWnRYVebIGs | Reproducing & Blocking Sonne Finance $20,000,000 Hack! | $20,000,000 | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#JWnRYVebIGs |
| 579 | DlSXQj_dy10 | OpenZeppelin's Contracts Library 5.1 Deepdive with the Team | 5.1 | OpenZeppelin | descriptive-only | docs/research/playlists/web3-blockchain.json#DlSXQj_dy10 |
| 580 | OmNE0CGig8Y | How to Make Money in Web3 Without a Job | 3 | Web3 | instructional+career-economics | docs/research/playlists/web3-blockchain.json#OmNE0CGig8Y |
| 581 | 3sXnseyizxw | Pentesting is Dying: What's Next? | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#3sXnseyizxw |
| 582 | wJcb6vQ8I-A | How The Multi-Billon $$$ AI Agent Platform Almost GOT HACKED (Virtuals Vulnerability) | none-detected-by-rule | none-detected-by-rule | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#wJcb6vQ8I-A |
| 583 | IXt-jGaEpW0 | $9.4M Polter Finance Exploit - Full Technical Breakdown | $9.4M; Full | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#IXt-jGaEpW0 |
| 584 | Uv16B0V0WMA | Smart Contract Auditing Beginners' Roadmap: How To Audit in 2025 | 2025 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#Uv16B0V0WMA |
| 585 | GoGlbL4_HLc | Damn Vulnerable DeFi v4 - Truster (3) Challenge Walkthrough | 4; 3 | Damn Vulnerable DeFi; Rust; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#GoGlbL4_HLc |
| 586 | nJP4pw6TDTM | He Found His First Vulnerability Right After Completing the Smart Contract Hacking Course | none-detected-by-rule | none-detected-by-rule | instructional+career-economics | docs/research/playlists/web3-blockchain.json#nJP4pw6TDTM |
| 587 | T7_CgKcY3l4 | Could AI Tools Prevent This $44,000,000 DeFi Hack? | $44,000,000 | DeFi | career-economics | docs/research/playlists/web3-blockchain.json#T7_CgKcY3l4 |
| 588 | BQ7yfyzphkk | The Rewarder Solution - Damn Vulnerable DeFi v4 (Foundry) | 4 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#BQ7yfyzphkk |
| 589 | 0b_x_QdG764 | Selfie Solution – Damn Vulnerable DeFi V4 Challenge 6 (Foundry Walkthrough) | 4; 6 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#0b_x_QdG764 |
| 590 | Y4zG8dmWe7M | Complete Audit Competitions Guide & Strategies: Cantina, Code4rena, Sherlock & More | 4; Complete | Code4rena; Code4Rena; Sherlock | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#Y4zG8dmWe7M |
| 591 | 5wpuCo_-RPw | Compromised Oracle Attack! Damn Vulnerable DeFi v4 Challenge 7 Solution | 4; 7 | Damn Vulnerable DeFi; DeFi | lab-walkthrough | docs/research/playlists/web3-blockchain.json#5wpuCo_-RPw |
| 592 | etKUT_GUGJ0 | Best Courses to Learn Smart Contract Auditing in 2025 | 2025; Best | none-detected-by-rule | superlative-claim+instructional | docs/research/playlists/web3-blockchain.json#etKUT_GUGJ0 |
| 593 | zi3Mr0ufpy8 | Puppet V2 (Challenge 9) Solution: Damn Vulnerable DeFi V4 (Foundry) Solutions Walkthroughs | 2; 9; 4 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#zi3Mr0ufpy8 |
| 594 | rpVcP4FjcHY | Puppet Solution (Challenge 8): Damn Vulnerable DeFi V4 (Foundry) Solutions Walkthroughs | 8; 4 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#rpVcP4FjcHY |
| 595 | cxFH9U1NTrM | Damn Vulnerable DeFi V4 (Foundry) Free Rider Solution (Challenge 8) - Solutions Walkthroughs | 4; 8 | Damn Vulnerable DeFi; DeFi; Foundry | lab-walkthrough | docs/research/playlists/web3-blockchain.json#cxFH9U1NTrM |
| 596 | QzmNM40eeKs | Bug Bounty Hunters in Web3: How to Start and How Much You Can Make | 3 | Web3 | instructional | docs/research/playlists/web3-blockchain.json#QzmNM40eeKs |
| 597 | mPMp75bphHA | Learn Smart Contract Auditing for Free: Best CTFs Compared | Best | none-detected-by-rule | superlative-claim+instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#mPMp75bphHA |
| 598 | kRlZx6OfI3s | Flash Loan Attacks: How Hackers Steal Millions | none-detected-by-rule | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#kRlZx6OfI3s |
| 599 | 7pHBl-qmCDU | Top 3 Smart Contract Auditor Certifications to Boost Your Career in Web3 Security | 3; Top | Web3 | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#7pHBl-qmCDU |
| 600 | 54pmqeqH8T0 | How Much Do Top Smart Contract Auditors Really Make? | Top | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#54pmqeqH8T0 |
| 601 | oujkHzAH4_Q | 3 Reasons Smart Contract Auditing Is the Smartest Career Move Right Now | 3 | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#oujkHzAH4_Q |
| 602 | MjYpUkyz9Cw | Smart Contract Auditing & Web3 Security Lifestyle | 3 | Web3 | descriptive-only | docs/research/playlists/web3-blockchain.json#MjYpUkyz9Cw |
| 603 | SxmbQe44pWM | Why Cairo & Starknet Are the Future of Smart Contract Security | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#SxmbQe44pWM |
| 604 | LLJQOYMGYu4 | 4 Best Ways to Make Money in Smart Contract Security | 4; Best | none-detected-by-rule | superlative-claim+career-economics | docs/research/playlists/web3-blockchain.json#LLJQOYMGYu4 |
| 605 | sbR2XkcvOiI | From Zero to $10K+ in Smart Contract Security – Here’s How They Did It | $10K | none-detected-by-rule | career-economics | docs/research/playlists/web3-blockchain.json#sbR2XkcvOiI |
| 606 | H-131Tcj8DU | The ULTIMATE 3-Step Smart Contract Auditing Guide: How To Get Started | 3; ULTIMATE | none-detected-by-rule | superlative-claim+instructional+methodology | docs/research/playlists/web3-blockchain.json#H-131Tcj8DU |
| 607 | tvaZ2k80Ixs | 3 Secret Strategies Top Auditors Use to Win Every Audit Contest | 3; Top | none-detected-by-rule | industry-discourse | docs/research/playlists/web3-blockchain.json#tvaZ2k80Ixs |
| 608 | vIJYy9jXQOs | THE BEST Path To Become a Smart Contract Auditor | BEST | none-detected-by-rule | superlative-claim | docs/research/playlists/web3-blockchain.json#vIJYy9jXQOs |
| 609 | gfjqP7h8G0Q | The One Skill AI CANNOT Beat! | none-detected-by-rule | none-detected-by-rule | descriptive-only | docs/research/playlists/web3-blockchain.json#gfjqP7h8G0Q |
| 610 | k8dy0HvbTic | Session 1A - Introduction & Goals \| Course \| Forta | 1 | Forta | instructional | docs/research/playlists/web3-blockchain.json#k8dy0HvbTic |
| 611 | A0pXrwPIDwM | Session 1B - Motivation of Blockchain \| Course \| Forta | 1 | Forta; Blockchain | instructional | docs/research/playlists/web3-blockchain.json#A0pXrwPIDwM |
| 612 | FbrNou3fxwU | Session 2A - Blockchain history \| Course \| Forta | 2 | Forta; Blockchain | instructional | docs/research/playlists/web3-blockchain.json#FbrNou3fxwU |
| 613 | lZ2ZVEyvj4c | Session 2B - Ethereum & Blockchain use cases \| Course \| Forta | 2 | Forta; Ethereum; Blockchain | instructional | docs/research/playlists/web3-blockchain.json#lZ2ZVEyvj4c |
| 614 | DG3DN_Q3_nQ | Session 3 - Cryptography \| Course \| Forta | 3 | Forta | instructional | docs/research/playlists/web3-blockchain.json#DG3DN_Q3_nQ |
| 615 | EYUdJ8jrhr8 | Session 4A - Cryptography \| Course \| Forta | 4 | Forta | instructional | docs/research/playlists/web3-blockchain.json#EYUdJ8jrhr8 |
| 616 | JaYc_SufuUI | Session 4B - Cryptography \| Course \| Forta | 4 | Forta | instructional | docs/research/playlists/web3-blockchain.json#JaYc_SufuUI |
| 617 | z5y-WVZmjig | Session 5 - Ethereum Scratching the surface \| Course \| Forta | 5 | Forta; Ethereum | instructional | docs/research/playlists/web3-blockchain.json#z5y-WVZmjig |
| 618 | Fbv_dv4i8lg | Session 6 - Blockchain Explorer & Devcon notes \| Course \| Forta | 6 | Forta; Blockchain | instructional | docs/research/playlists/web3-blockchain.json#Fbv_dv4i8lg |
| 619 | VQ7DriFE-l4 | Session 7 - Practical lesson Web 3 APIs | 7; 3 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#VQ7DriFE-l4 |
| 620 | yzbDGVva2Dc | Session 8A - Smart contracts \| Course \| Forta | 8 | Forta | instructional | docs/research/playlists/web3-blockchain.json#yzbDGVva2Dc |
| 621 | mlmOcGi6hsc | Session 8B - Smart contract deployment part 2 \| Course \| Forta | 8; 2 | Forta | instructional | docs/research/playlists/web3-blockchain.json#mlmOcGi6hsc |
| 622 | lSzqM3i3kw4 | Session 9 - Storage slots, deployment with Remix & Tenderly | 9 | none-detected-by-rule | instructional | docs/research/playlists/web3-blockchain.json#lSzqM3i3kw4 |
| 623 | QVINWzg9qC4 | Session 10 - Smart contract security \| Course \| Forta | 10 | Forta | instructional | docs/research/playlists/web3-blockchain.json#QVINWzg9qC4 |
| 624 | dNLULKbj_OU | Session 11A - Guest Lecture with Elizabeth Dinella Guest \| Course \| Forta | 11 | Forta | instructional | docs/research/playlists/web3-blockchain.json#dNLULKbj_OU |
| 625 | O3Hc1_Io3b0 | Session 11B - Blockchain Security Introduction \| Course \| Forta | 11 | Forta; Blockchain | instructional | docs/research/playlists/web3-blockchain.json#O3Hc1_Io3b0 |
| 626 | 9jZ95re5GuQ | Session 12 - Comprehensive security strategies in Web3 \| Course \| Forta | 12; 3 | Forta; Web3 | instructional | docs/research/playlists/web3-blockchain.json#9jZ95re5GuQ |
| 627 | OKA7WIelhIw | Session 13 - Threat Modelling Excercise \| Course \| Forta | 13 | Forta | instructional | docs/research/playlists/web3-blockchain.json#OKA7WIelhIw |
| 628 | OVE-rkWq9BU | Session 14 - Ethernaut Challenge walkthrough \| Course \| Forta | 14 | Forta | instructional+lab-walkthrough | docs/research/playlists/web3-blockchain.json#OVE-rkWq9BU |
| 629 | KRHzF7JkHwg | Session 15 - Where is the industry going \| Course \| Forta | 15 | Forta | instructional+industry-discourse | docs/research/playlists/web3-blockchain.json#KRHzF7JkHwg |
## Four evidentiary buckets

### Evidence (Seen)
- 629 `title` fields copied verbatim from the packet (`SEEN`).

### Recovered Graph (Synthesised)
- Rule-extracted claims/entities/framing are reproducible from `_build/generate.js`; superlative and numeric tokens are flagged, not endorsed (`INFERRED`).

### Limitations
- A title is a marketing artefact; it cannot establish course quality, correctness or video contents (`LIMITATION`).

### Unknowns
- Spoken clarification, on-screen code and corrections made in the video are `UNKNOWN`; resolution: Run an authenticated caption/frame extraction on a machine with yt-dlp and the required credentials, then open the video frame or transcript; no such capability is available in this sandbox.

## Strategic filter

- **ADOPT** — title tokens as search/routing features only.
- **ADAPT** — superlative claims ("BEST", "ULTIMATE", "$10K+") into verification targets for RND-19.
- **AVOID** — promoting title claims to `SEEN` findings about security behaviour.


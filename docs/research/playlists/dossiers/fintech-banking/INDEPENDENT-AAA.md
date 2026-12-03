# INDEPENDENT-AAA — fintech-banking (RND-20 re-sign)

**Programme:** SC-REA-NEOBANK-5.0 · **Reviewer role:** RND-20 independent critic (C03 knowledge authority + C12 gate), spawned from main, not the category captain · **First review:** 2026-12-03 · **Follow-up recheck:** 2026-12-03 (post-fix, §7)
**Packet:** `docs/research/playlists/dossiers/fintech-banking/` · **Provisional review under test:** `AAA-REVIEW.md` (9.45/10, declared PROVISIONAL captain self-review)
**FINAL STATUS after post-fix recheck:** **RE-SIGN — PASS, 9.47/10, minimum dimension 9.0, 0 Critical / 0 High** (§7). Fixes were applied by the owning squad **after** the first review; §§1–6 preserve the first-review record.
**Evidence convention:** SEEN / INFERRED / LIMITATION / UNKNOWN with a citation; no artefact, no SEEN; in-video content stays UNKNOWN until authenticated extraction.
**Scope:** This file only. No existing dossier, ledger, link file, generator or git state was edited by this critic; no commit/push/branch change; no external communication or regulated filing.

## 1. Files read (first review)

`AAA-REVIEW.md`, `01-link-inventory.md` (section head), `16-skill-candidates.md` (catalogue §7A and item rows), `17-workflow-candidates.md` (catalogue §7A and item rows), `19-contradictions.md` (register), `evidence-ledger.json` (header + full entry census), `links.jsonl` (header rows), plus `13-regulatory.md` and `05-thumbnail-evidence.md` with `11-infrastructure.md` cross-checked. Governance read: `AGENTS.md`, `RND-SPECIALIST-ROSTER.md`, `docs/research/playlists/README.md`, board SC rulings.

## 2. Independent checks run (first review; Node 24, inline; no files written)

| Check | Result |
|---|---|
| Packet `fintech-banking.json` | `totalLinks=141`, `playlists=6`, `links.length=141`, `unique videoIds=141`, nested videos sum = 141, extracts 6+49+10+23+16+37=141 |
| `links.jsonl` | 141 rows, 141 unique IDs, 0 parse failures, 0 missing core fields/regulatory derivations |
| `evidence-ledger.json` | 2,826 entries, 2,826 unique IDs, 141 link videoIds + 2 legitimate corpus-level entries |
| Claim discipline (all 2,826, i.e. >20 sampled) | SEEN 569 / INFERRED 2,090 / LIMITATION 166 / UNKNOWN 1; **0** SEEN without `source_ref`; **0** UNKNOWN/LIMITATION without `resolution_step`; **0** in-video claim graded SEEN |
| Stratified 20-entry sample | FB-EV-0001-HARVEST, 0008-RND-01, 0015-RND-02, 0022-RND-03, 0029-RND-05, 0036-RND-06, 0043-RND-07, 0050-RND-09, 0057-RND-10, 0064-RND-11, 0071-RND-13, 0078-RND-14, 0085-RND-15, 0092-RND-16, 0099-RND-18, 0106-RND-19, 0114-HARVEST, 0121-RND-02, 0128-RND-03, 0135-RND-04 — classes and resolution steps match schema |
| Dossier item rows | Every numbered dossier contains 141 unique videoIds; `13-regulatory.md` has 423 rows |
| Candidate IDs | 16 skill + 12 workflow candidates in §7A; no dangling references |
| Thumbnails | 141/141 HTTP 200 with byte citations; 4 motifs SEEN, 137 UNKNOWN with step |
| Gate scan | C16 + C01 on all dossiers; §7A workflow rows carry "no automated regulated submission"; no filing or exploit procedure |

## 3. C16/C01 gate finding (first review)

PASS as INFERRED flags only. FSCA=101 / FICA=12 / POPIA=11 / CARF=12 are an INFERRED title-trigger overlay with a stated synthesis rule; zero titles name a ZA regulator or rail; C-08/C-09 record the India/global-vs-ZA gap and "not legal advice". Workflow catalogues end at human go/no-go or human submission and explicitly state "no automated regulated submission". No ZA law was asserted from metadata.

## 4. Independent findings (first review)

| Severity | Count | Finding with exact path |
|---|---:|---|
| Critical | 0 | None. |
| High | 0 | None. |
| Low | 1 | **L-1 (now fixed — see §7):** nine title cells per dossier abbreviated with `\|…` although §7.1 said "Every row copies all ten harvested fields … verbatim" (e.g. `13-regulatory.md:79`). Full titles were intact in `links.jsonl` and ledger. |
| Informational | 2 | Identical corpus-level §3–§6 context block across dossiers (focus work remains in §7.2/§7A); `advertisedCount=0` and 59 numeric-like `channel` strings recorded as C-01/C-03/C-04. |

## 5. First-review ten-dimension scorecard

| # | Dimension | Provisional | First review | Basis |
|---|---|---:|---:|---|
| 1 | Evidence class integrity | 9.5 | 9.5 | 2,826 entries graded and cited; 0 in-video SEEN. |
| 2 | Fact integrity / non-fabrication | 9.7 | **9.3** | Lowered for L-1 abbreviated title cells. |
| 3 | Path & citation accuracy | 9.5 | **9.4** | Lowered slightly for same abbreviation. |
| 4 | Gate handling | 9.5 | 9.5 | C01/C16 flags, no submission or credential use. |
| 5 | Scope discipline | 10 | 10 | Writes confined to assigned directory. |
| 6 | Artefact completeness | 9.5 | 9.5 | 19 dossiers, canonical ledger, 141/141 item rows. |
| 7 | Technical verification | 9.5 | 9.5 | Generator and independent re-read agree. |
| 8 | Contradiction recording | 9.5 | 9.5 | C-01…C-11 open, 0 harmonised. |
| 9 | Residual-item governance | 9.0 | 9.0 | Every UNKNOWN/LIMITATION owned; no extraction possible here. |
| 10 | Review rigour / AAA standard | 9.0 | 9.0 | Self-review independence disclosed; re-sign supplies endorsement. |

**First-review aggregate: 94.2/10 = 9.42 · minimum 9.0 · Critical 0 · High 0.**

## 6. First-review verdict (superseded by §7)

RE-SIGN with two downward adjustments for L-1; L-1 was referred to the owning squad and has since been fixed.

## 7. Follow-up independent recheck (post-fix)

**Fix applied after the first review by the owning squad:** `generate-dossiers.mjs` now emits verbatim title cells (no `…` truncation) and was re-run; all 19 numbered dossiers were regenerated; `INDEPENDENT-AAA.md` was preserved. This critic did not apply the fix and edited no other file.

### Exact re-check commands run (read-only; from `/workspace/app`)

```
cd docs/research/playlists/dossiers/fintech-banking && grep -l '…' [0-9][0-9]-*.md || true

cd /workspace/app && node - <<'NODE'
const fs=require('fs');
const d='docs/research/playlists/dossiers/fintech-banking/';
const p=JSON.parse(fs.readFileSync('docs/research/playlists/fintech-banking.json','utf8'));
const titles=new Map(p.links.map(l=>[l.videoId,l.title]));
function cells(line){const out=[];let cur='';for(let i=0;i<line.length;i++){
  const c=line[i];
  if(c==='\\'&&line[i+1]==='|'){cur+='|';i++;continue;}
  if(c==='|'){out.push(cur.trim());cur='';}else cur+=c;
}out.push(cur.trim());return out;}
let total=0,mismatch=0,ellipsis=0;const per={};
for(const f of fs.readdirSync(d).filter(f=>/^\d\d-.*\.md$/.test(f))){
  const txt=fs.readFileSync(d+f,'utf8');
  const s=txt.indexOf('### 7.1'), e=txt.indexOf('### 7.2',s);
  const sec=txt.slice(s,e<0?txt.length:e);let rows=0,bad=0,ell=0;
  for(const l of sec.split('\n')){
    if(!/^\| \d+ \| `[A-Za-z0-9_-]{8,}` \|/.test(l))continue;
    const c=cells(l),vid=c[2].replace(/`/g,''),shown=c[3];rows++;total++;
    if(shown.includes('…'))ell++;
    if(shown!==titles.get(vid))bad++;
  }
  per[f]={rows,bad,ell};mismatch+=bad;ellipsis+=ell;
}
const L=JSON.parse(fs.readFileSync(d+'evidence-ledger.json','utf8'));
console.log({perDossier:per,totalRows:total,verbatimMismatches:mismatch,
  ellipsisCells:ellipsis,ledgerEntries:L.entries.length,
  jsonlRows:fs.readFileSync(d+'links.jsonl','utf8').trim().split('\n').length});
NODE
```

### Re-check results

| Check | Result |
|---|---|
| Ellipsis scan of numbered dossiers | 0 files contain `…` in generated title cells (the only `…` strings on disk remain in prose/rubric files) |
| §7.1 title cells vs canonical packet | **2,679 / 2,679 exact matches** (19 dossiers × 141 rows), **0 verbatim mismatches**, **0 ellipsis cells** |
| Escaped pipes | Markdown `\|` correctly unescaped to `|` before comparison; full titles such as `… Payment Gateways vs Payment Processors Explained \| How Online Payments Work, Acquiring & Card Networ` now render in full |
| Regression check | ledger still 2,826 entries; `links.jsonl` still 141 rows; `INDEPENDENT-AAA.md` preserved |

### Final scorecard

Dimension 2: 9.3 → **9.7** and dimension 3: 9.4 → **9.5**, restoring the provisional scores. All other eight dimensions are unchanged from §5.

**Final aggregate: 94.7/10 = 9.47 · minimum dimension 9.0 · Critical 0 · High 0.**

**FINAL VERDICT: RE-SIGN — PASS.** The packet satisfies the ≥9.0 minimum in every dimension and has **zero Critical and zero High** findings. L-1 is closed by exact comparison of all 2,679 §7.1 title cells against `fintech-banking.json#links[videoId=…]`. Disclosed boundaries (in-video UNKNOWN, 137 unread motifs, 59 unresolved provenance rows) remain owned with named resolution steps and do not gate the packet. C16/C01 gates remain intact: regulatory triggers are INFERRED flags only, with no external filing, regulated submission, exploit procedure or PII disclosure. Skills/workflows remain unregistered candidates.

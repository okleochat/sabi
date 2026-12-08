# Sabi Politics — 6 December 2026 evening full-platform maintenance

**Research cutoff:** 6 December 2026, 20:50 WAT  
**Branch:** `research/full-platform-2026-12-03`  
**Scope:** repository inventory, selected data/model/UI audits, fresh public-source review, focused user-facing corrections.  
**Disposition:** research and limited voter-education/poll-metadata updates only. No fact-check verdicts, candidate legal statuses, numeric performance scores, private queue records or production Firestore records were changed.

## Executive summary

The live INEC press-release index published a new notice on 6 December 2026: PVC collection moves to Registration Areas (wards) nationwide for one week, Monday 7–Sunday 13 December, 9:00 a.m.–3:00 p.m. daily. From 14–31 December, collection returns to INEC LGA offices and FCT Area Council offices, excluding public holidays. The previous Sabi voter guide still prominently described the 28 November mock accreditation, which had passed. This is a time-sensitive user-facing staleness defect.

**Implemented:** replaced the expired mock-accreditation panel on `/voter-guide` with the current PVC collection instructions; added a dated structured notice and FAQ; linked directly to the INEC notice. This is consumed by the page, not an unused seed file.

The polling catalogue is still dated 15 November 2026. Sabi's review cutoff and the visible review date on `/polls` were stale at 30 November. These have been updated to 6 December. The descriptive poll-average reference date was also moved from 29 November to 6 December. No new national probability-sample candidate-vote-intention poll naming INEC's final candidate field was found in the sources checked; no average is generated because the eligibility threshold is not met.

## Fresh official developments

### PVC collection notice — 6 December 2026

INEC states:
- Ward/Registration Area collection: 7–13 December 2026, 9:00 a.m.–3:00 p.m. daily.
- Thereafter: LGA offices nationwide and FCT Area Council offices, 14–31 December 2026, excluding public holidays.

Primary source: https://www.inecnigeria.org/press/devolution-of-permanent-voter-card-pvc-collection-to-registration-areas-wards-na  
Index entry: https://www.inecnigeria.org/press  
Accessed: 6 December 2026.

This is an official administrative instruction. It is not a new registration period or a change to election day.

### Election calendar and candidate list

INEC's online calendar continues to list:
- Presidential/National Assembly: 16 January 2027.
- Governorship/State House of Assembly in participating states/constituencies: 6 February 2027.

Source: https://www.inecnigeria.org/elections/calendar/ (checked 6 December 2026).

INEC's press index still links the 31 October 2026 updated final lists for presidential, senatorial, House of Representatives, governorship and State House of Assembly candidates. No later candidate-list notice was visible in the index during this pass. This is a source-index check, not a court-by-court reconciliation of every candidate.

Presidential list: https://inecnigeria.org/documents/uploads/2026/10/b5af9099-864c-4d5e-924d-e1a2c771c529-final-list-presidential.pdf  
INEC list landing page: https://www.inecnigeria.org/press/updated-list-of-candidates-for-2027-presidential-election

### Revised 2026 appropriation

The Federal Ministry of Information's 2 December release reports National Assembly passage of a revised ₦66.459tn appropriation and an additional ₦150.9bn provision for INEC. It reports ₦4.969tn statutory transfers, ₦20.288tn debt service, ₦15.728tn recurrent non-debt and ₦25.473tn capital expenditure. The ministry release describes legislative passage; it does not establish presidential assent, gazettal, cash release or actual INEC expenditure.

Primary government release: https://fmino.gov.ng/senate-approves-%E2%82%A666-46trn-revised-2026-budget-strengthens-funding-for-2027-elections-critical-national-priorities/ (2 December 2026).  
Independent cross-checks: https://www.channelstv.com/2026/12/02/senate-passes-revised-2026-budget-of-%E2%82%A666-46trn-cuts-%E2%82%A61-86trn-from-original/ ; https://www.reuters.com/world/africa/nigerian-lawmakers-approve-extra-110-million-2027-election-cut-spending-revised-2026-12-02/ (2 December 2026).

No budget dataset or performance score was changed: enacted text, assent, warrants, releases, MDA schedules and project-level implementation were not reconciled.

## Polling-source review

### OpenPolls Africa catalogue

The catalogue page itself says last updated 15 November 2026. It continues to state that it has not found a published national random-sample presidential vote-intention poll naming INEC's final candidates. Sabi rechecked this catalogue on 6 December and refreshed its own review date, without pretending the catalogue itself was updated.

Source: https://openpolls.africa/polls (page states 15 November 2026 as last updated; accessed 6 December 2026).

### Afrobarometer Round 11 release metadata conflict

The 11 November 2026 release prints June–July 2024 as fieldwork, despite describing Round 11, 2026 charts and 2027-election questions. OpenPolls preserves the printed date and flags the contradiction. Afrobarometer's 27 November release separately describes Round 11 fieldwork in July–August 2026. The two releases cannot be reconciled from the summary pages alone. Sabi must not silently overwrite the November 11 fieldwork date.

Sources:
- https://www.afrobarometer.org/articles/nigerians-doubt-electoral-fairness-ahead-of-2027-polls-expect-widespread-abuses-latest-afrobarometer-survey-shows/ (11 November 2026)
- https://www.afrobarometer.org/articles/run-up-to-nigerias-elections-marked-by-political-detachment-distrust-of-electoral-commission-afrobarometer-survey-shows/ (27 November 2026)
- https://openpolls.africa/polls (accessed 6 December 2026)

### Yiaga NVIS 3.0

OpenPolls' current catalogue records 2,470 respondents, September 2026 fieldwork, 2,066 telephone interviews and 404 rural face-to-face interviews; it describes the rural component as convenience-selected and the ±2.1-point margin as a nominal guide for the combined sample. The catalogue reports 84% likely/very likely to vote and 47% very likely (a subset), and 34% confident in INEC. It also records 44% intending to vote but not settled on a choice and 29% undecided on a presidential candidate, with denominator distinctions. These are turnout/attitude measures, not candidate vote shares.

Source: https://openpolls.africa/polls (accessed 6 December 2026); Yiaga source: https://nvis.yiaga.org/ and https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions.

### CAPPA and other exploratory surveys

No new CAPPA poll record was ingested in this pass. A prior CAPPA source is a voluntary/non-probability survey and must remain separate from representative candidate vote intention. It was not re-opened and revalidated in this run. This is an explicit no-claim, not a claim of fresh verification.

## Repository inventory and code/data quality observations

GitHub's recursive `main` tree returned 90 tracked files. The inventory includes Next.js pages for candidates, elections, fact-checks, Sabi Check, polls, integrity/impact, issues, live, news, parties, voter guide and studio; API routes; data payloads; score engines; research standards; and two package roots. The current branch also contains the previous desk notes.

Selected deep inspections:
- Poll registry, poll page, methodology and review cutoff.
- Approved fact-checks, research updates, claim fingerprint utility and claim submission/duplicate API.
- Candidate seed JSON, candidate media, politician roster/media and public-record score engine/methodology.
- Public-record indicators, data loader, public API route.
- Voter guide page/data and election/current-affairs content modules.
- Package manifests and GitHub build workflow.

### Claims / Sabi Check

The repository has exact-claim SHA-256 fingerprints after Unicode/punctuation/URL normalization. The API also computes token similarity for published fact-check records (threshold 0.55). Queue lookup uses the fingerprint index, exact fingerprint/normalized text and a limited 300-most-recent-claims exact-text fallback. It does not provide an archive-wide semantic duplicate search of every private queued record. No private Firestore export or authorized read-only queue dump was supplied, so the private queue and fingerprint index were not inspected. No new verdict or public fact-check was created.

Potential quality limitation: the public duplicate endpoint's semantic suggestions are based on published fact-checks; the private queue path is exact-match oriented. A full export-backed duplicate audit remains required.

### Polls

The polling registry separates party preference, candidate vote intention, candidate favourability, turnout confidence, election confidence, government approval and other issue measures. Its average filter requires candidate-vote-intention category, final-ballot match, probability sample, published methodology, national scope and explicit eligibility, and requires at least three pollsters. No current qualifying set exists; no average is produced.

The existing Afrobarometer record correctly flags the 2024/2026 fieldwork conflict and marks it ineligible for candidate averages. Yiaga's hybrid sampling and page/report discrepancies remain caveated. No poll values were altered.

### Candidate and officeholder dossiers

The repository contains 18 INEC presidential candidate records and a provisional roster of 38 public officeholders (President, 36 governors and FCT Minister). The presidential candidate JSON is source-captured from INEC's 31 October list. The officeholder roster uses a secondary roster source and is explicitly marked provisional; it is not a complete primary-source verification of current office or legal status.

No candidate/party/ticket/running-mate record was changed in this pass. The current INEC press index was checked, but all 36 governor candidate lists, all legislative lists and each live court docket were not individually reconciled.

### Portrait coverage and rights

Code inventory found 6 presidential-candidate portrait mappings for 18 presidential candidate records, leaving 12 without a portrait mapping in `candidate-media.ts`. It found 21 politician portrait mappings against 38 officeholder seeds, leaving 17 without a mapping. The Integrity & Impact directory visibly renders a placeholder when a portrait is absent.

The existing portrait entries generally include URL, alt text, credit, license label, source URL and license URL. This code inspection did not verify each image visually, test each URL, verify each Commons file's current license revision or establish that the depicted person is correctly identified. No portrait was added or removed. No unlicensed image was introduced.

### Scores and indicators

The score engine was reviewed:
- Integrity score weights are clamped to 1–5; only approved and verifiable commitments enter the denominator; unapproved or not-verifiable commitments are excluded rather than scored zero.
- The 60% commitment-catalogue threshold labels the score provisional versus ready.
- Impact score requires at least three approved, assessable dimensions and at least 60% of planned weight coverage.
- Indicator-change helper compares a change with comparator change relative to a materiality threshold and clamps the result to 1–100.

The public-record methodology distinguishes state peer-percentile snapshots from national benchmark indices, excludes missing categories rather than assigning zero, and warns that jurisdictional outcomes are not causal attribution. The numerical inputs and resulting scores for every officeholder were not independently recalculated in this pass. No score was changed.

### Other modules, integration and code risks

The recursive tree inventory found no separate state-budget/procurement ingestion module beyond the public-record data and editorial content currently tracked. This is not proof that no data exists in Firestore.

The voter guide and polls changes are connected directly to their pages:
- `src/data/voter-guide.ts` is imported by `src/app/voter-guide/page.tsx`.
- `src/data/polling-data.ts` is imported by `src/app/polls/page.tsx`.

Code-level risk identified but not changed: `getCandidates()`, `seedArticles()` and `seedFactchecks()` in `src/lib/data.ts` can write missing seed records to Firestore while serving read paths. The public API route calls these loaders. This should be reviewed separately with a deliberate migration/idempotency design; this pass did not execute the application or trigger those paths. No production Firestore reads or writes were performed.

The GitHub Actions workflow installs dependencies and runs builds from both repository root and `src`. It also has `contents: write` and a step that commits/pushes lockfile changes. This is a code-review observation; workflow behavior for the current commit must be confirmed from actual Actions runs.

## Domain-by-domain coverage matrix

| Domain | Coverage this run | Changes | Limitation / unresolved request |
|---|---|---|---|
| 1. Claims, verdicts, evidence, responses, impact, duplicates | Partial code + source review | No verdicts | Full published archive and private queue export required for exact/related dedupe |
| 2. Polls and methodology | Partial source + registry review | Research cutoff and UI date updated | Full poll-by-poll source revalidation and missing primary reports outstanding |
| 3. Candidate/officeholder dossiers | Partial | None | 18 presidential records and 38 officeholder seeds inventoried; all legal statuses not rechecked |
| 4. Portrait identity/rights | Inventory only | None | 6/18 candidate mappings; 21/38 officeholder mappings; visual/license checks outstanding |
| 5. Indicators and scores | Method/formula code reviewed | None | All per-person inputs, periods and scores not recomputed |
| 6. INEC/election/legal/BVAS/IReV | Targeted official check | PVC notice added to voter guide | Candidate lists/dockets and technical performance not exhaustively checked |
| 7. Current affairs/laws/courts/security | Limited targeted check | None | No nationwide/state-by-state current-affairs sweep |
| 8. Budgets, finance, projects, procurement, promises | Targeted federal budget source check | None | Assent, releases, state budgets, contracts and delivery evidence outstanding |
| 9. Other modules/pages/UI/data wiring | Full file-tree inventory; selected modules deep-read | Voter guide and polls page refreshed | Not every page/component/payload was individually inspected; no runtime test |

## Changed files

1. `src/data/voter-guide.ts` — adds dated INEC PVC collection notice and FAQ.
2. `src/app/voter-guide/page.tsx` — replaces expired 28 November mock-accreditation panel with 7–13 December ward collection instructions and LGA/FCT follow-up period.
3. `src/data/polling-data.ts` — moves review cutoff and descriptive recency reference to 6 December; clarifies the OpenPolls catalogue itself remains last updated 15 November.
4. `src/app/polls/page.tsx` — updates visible “research checked” date and no-average explanation to 6 December.
5. This report.

## Validation

- GitHub recursive tree inventory: completed; 90 tracked files returned on `main`.
- Source inspection: selected files listed above; no private Firestore records accessed.
- Change strategy: narrow string replacements against known file contents; no broad refactors.
- TypeScript/build: not executed in a local runtime during this pass.
- GitHub Actions: must be checked for the resulting PR head SHA; do not infer success from commit creation.
- Visual/browser test: not run.
- Data wiring: statically confirmed by direct imports from the affected pages.
- Production Firestore, merge and deployment: untouched.

## Editorial disposition

Research-only. The PVC notice and poll review date are low-risk factual maintenance updates with direct primary sources and explicit source dates. No public claim verdict, candidate recognition, portrait, score or performance ranking is changed. The PR remains draft and unmerged pending build validation and human editorial review.

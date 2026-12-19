# Sabi Politics — 19 December 2026 evening full-platform maintenance

**Research cutoff:** 19 December 2026, 20:53 WAT  
**Repository:** okleochat/sabi  
**Branch:** `maintenance/full-platform-2026-12-08-evening`  
**PR:** #24, open draft; no merge, main write, production Firestore write or deployment.

## Executive summary

This was a targeted evidence-led maintenance pass, not a completed exhaustive audit. Three election/legal developments were added to the Sabi Live timeline and the polling desk research cutoff was advanced without changing any poll result or catalogue source-vintage date.

### 1. Election-related violence: inconsistent monitoring totals retained separately

The Nation (17 Dec 2026) reports INEC Chairman Joash Amupitan cited 209 election-related incidents recorded between 19 August and 7 December 2026, including 59 political-violence/thuggery cases and 19 reported deaths, drawing on the National Peace Committee's Election Security Information Hub:
https://thenationonlineng.net/2027-inec-identifies-59-cases-of-election-related-violence-19-deaths-since-aug-17/

The Guardian (18 Dec 2026) separately reports the National Peace Committee tally as 241 election-related incidents and 23 deaths:
https://guardian.ng/politics/voter-register-violence-raise-fresh-concerns-over-2027-polls-credibility/

The two totals are not reconciled. Their scopes, categories and/or reporting cut-offs may differ; Sabi must not add, average or silently select between them. These are attributed monitoring figures, not a complete national incident register and not findings about responsibility in individual incidents.

### 2. Anambra Central APC nomination litigation

Voice of Nigeria (19 Dec 2026) reports that a Federal High Court judgment delivered 18 December nullified Uche Ekwunife's APC nomination for Anambra Central and directed a fresh primary within 14 days, after the court reportedly found no fresh primary had followed the withdrawal of the initial nominee. Ekwunife's campaign says she intends to appeal and alleges she was not personally served. The campaign also says it is obtaining the Certified True Copy:
https://von.gov.ng/ekwunife-campaign-council-explore-appeal-after-court-ruling/

Editorial treatment: reported court outcome and attributed campaign response. The certified judgment and evidence of any appeal filing were not obtained. The plaintiff was not declared the party nominee. The candidate dossier is not treated as finally settled and no replacement candidate is inferred.

### 3. Buruku Federal Constituency APC primary

Independent (19 Dec 2026) reports that the Federal High Court in Abuja set aside the APC primary of 16 May and ordered a fresh exercise across all 13 wards within 10 days. The report says the court found the exercise inconclusive after disruptions in two wards and rejected the plaintiff's request to be declared the winner:
https://independent.ng/benue-court-orders-apc-to-conduct-fresh-primary-in-buruku-federal-constituency-within-10-days/

The certified judgment, appeal status and any subsequent primary/INEC filing remain outstanding. No candidate substitution was made in Sabi's official candidate dossier.

## Actual UI-connected changes

- `src/app/live/page.tsx`: adds the three dated items above and advances visible desk-check date to 19 Dec 2026. The entries are displayed in the existing Sabi Live timeline.
- `src/app/polls/page.tsx`: advances the Sabi desk research reference date to 19 Dec 2026; does not change poll observations.
- `src/data/polling-data.ts`: advances Sabi's research cutoff to 19 Dec 2026 and preserves the catalogue publisher's original 15 Nov 2026 last-updated date. No new poll is added and no average is recomputed.

No unsupported poll, candidate average, win probability, fact-check verdict or officeholder score was created.

## Domain-by-domain coverage matrix

| Domain | Coverage this pass | Change | Remaining limitation |
|---|---|---|---|
| Sabi Check claims, leads, verdicts, evidence/counter-evidence, responses, impact classification, duplicates | Not exhaustively re-audited | No new verdict | Private queue/export and full public archive deduplication not available in this pass |
| Polls and categories | Targeted registry/page review | Research cutoff only | No full poll-by-poll questionnaire, sponsor, sample, fieldwork and category revalidation |
| Poll methodology and calculations | Existing schema/code spot-checked | No values changed | No independent recalculation/regression suite executed |
| Candidate dossiers, party/ticket/manifesto/running mates | Targeted legal developments | Two litigation leads surfaced in Live | No official dossier mutation pending certified judgments and appeal/INEC status |
| Officeholder dossiers | Not exhaustive | None | Full federal/state officeholder roster not rechecked |
| Candidate portraits | Not exhaustively checked | None | Identity, image URL, credit and current license not revalidated for every candidate |
| Officeholder portraits | Source file inspected in prior pass; not full visual audit today | None | Every image/URL/license not visually and technically tested |
| Public indicators and scores | Existing score code spot-checked in prior pass | None | No complete formula/input/tenure/benchmark recomputation |
| Election timetable/INEC/registration/BVAS/IReV/results | Targeted election/legal source review | Violence and litigation entries added | Certified register, BVAS/IReV operational evidence and results data remain outstanding |
| Current affairs, policy, laws, courts, security | Targeted review | Three Live entries | Not a full national/state policy, law, court and security sweep |
| Federal/state budgets, debt, procurement, projects, manifesto delivery | No new financial data added | No score change | No fresh all-state budget, procurement or physical-delivery audit |
| Other modules/routes, stale URLs, duplicate/orphan records, data-to-UI | Existing PR scope and key UI modules inspected | Live/Polling UI-connected changes | Not every route, API, payload, URL and orphan record audited |
| Private Firestore | Not accessed | None | No authorised read-only connection or export available |

## Sources and evidence classifications

- The Nation, 17 Dec 2026 — INEC chair's attributed electoral-violence figures.
- The Guardian, 18 Dec 2026 — separately attributed National Peace Committee figures.
- Voice of Nigeria, 19 Dec 2026 — reported Anambra Central judgment and campaign response.
- Independent, 19 Dec 2026 — reported Buruku judgment.

The legal reports are not substitutes for certified judgments. Allegations and campaign statements are attributed and are not treated as findings of guilt.

## Validation and PR

The previous PR head `856458b169925f3be59ee3bf727b99f890ada1fa` had GitHub Actions run #362 completed successfully. That run validates the previous head only, not the new commits in this pass. A fresh latest-head run must be checked after these changes.

PR #24 remains open and draft. No merge, main-branch write, production Firestore write or deployment was performed.

# Sabi Politics — 4 December 2026 evening follow-up

Research cutoff: 4 December 2026. This is an evidence note, not a full application/data migration. No production Firestore access was available.

## Executive changes since the 3 December desk

### 1. INEC official candidate-list baseline
INEC's press archive continues to list the updated presidential candidate list dated 31 October 2026. The linked official PDF is the controlling source for the candidate/ticket baseline checked in this run:
https://inecnigeria.org/documents/uploads/2026/10/b5af9099-864c-4d5e-924d-e1a2c771c529-final-list-presidential.pdf

The PDF lists, among others:
- APC: Bola Ahmed Tinubu / Kashim Shettima
- ADC: Abubakar Atiku / Chibuike Rotimi Amaechi
- APM: Oluseyi Abiodun Makinde / Musa Lawal Daura
- NDC: Peter Gregory Obi / Musa Mohammed Rabiu Kwankwaso
- PDP: Sandy Ojang Onor / Umaru Babangida
- SDP: Adewole Ebenezer Adebayo / Usman Muhammed Bugaje

Important: this is a transcription of the published INEC list, not independent confirmation that every party's internal nomination process is free of litigation. The PDF also contains a party-A row marked "COURT ORDER" with blank candidate names. Do not silently convert that row to a named ticket. Cross-check candidate entries against any later INEC correction, court order or statutory notice before updating production dossiers.

INEC press archive (checked 4 Dec; latest listed relevant candidate-list update 31 Oct):
https://inecnigeria.org/press

### 2. Poll-source discovery: Harmattan Election Barometer
Harmattan Intelligence's research archive advertises a November 2026 report, "Before the Count: Presidential Candidate Viability", described as face-to-face interviews with 1,000 registered voters in 12 states (two per geopolitical zone), fieldwork September–November 2026. Its landing page displays:
- 98% hit hard by food prices
- 82% will vote on cost of living or safety
- 68% say wrong direction
- 55% not confident in INEC

The archive states its general approach includes stratified random sampling, random LGAs, quotas, mixed telephone/face-to-face collection and weighting by state, setting, sex and age. These general claims do not establish that every detail applies identically to this particular wave. The full report link was present but could not be retrieved in this run. No candidate vote-intention figures or candidate preference results are visible in the accessible landing-page text.

Editorial disposition: record as a poll/report lead, not a verified vote-intention poll. Request and inspect the full report for exact questionnaire, sponsor/commissioner, sample allocation by state, dates, mode split, response rate, weights, design effect, margins of error, candidate question and tables before ingestion. Do not infer candidate support from the title "Candidate Viability".

Sources:
https://www.harmattanintelligence.com/research
https://www.harmattanintelligence.com/reports/Before%20the%20Count.pdf (link surfaced; retrieval failed)

### 3. Revised 2026 appropriation — status remains passage, not execution
The Federal Ministry of Information's 2 December release reports National Assembly/Senate passage of a revised ₦66.459tn appropriation, with ₦150.9bn additional provision for INEC. Reported allocations: statutory transfers ₦4.969tn; debt service ₦20.288tn; recurrent non-debt ₦15.728tn; capital ₦25.473tn. Channels, TheCable and Nairametrics independently report the passage and headline figures.

This is not proof of presidential assent, gazettal, warrant, cash release or expenditure. Keep the original ₦68.323tn appropriation, executive's ₦65.176tn proposal and reported ₦66.459tn legislative passage as distinct versions/stages. No performance score or actual-spend indicator should be changed from this announcement alone.

Sources:
https://fmino.gov.ng/senate-approves-%E2%82%A666-46trn-revised-2026-budget-strengthens-funding-for-2027-elections-critical-national-priorities/
https://www.channelstv.com/2026/12/02/senate-passes-revised-2026-budget-of-%E2%82%A666-46trn-cuts-%E2%82%A61-86trn-from-original/
https://www.thecable.ng/nassembly-passes-n66-46trn-revised-2026-budget-raises-inec-funding-by-n150-9bn/
https://nairametrics.com/2026/12/02/senate-passes-revised-2026-budget-of-n66-46-trillion-adds-n150-9-billion-for-inec/

### 4. Election calendar
INEC's live calendar lists presidential/National Assembly elections for 16 January 2027 and participating governorship/State Assembly elections for 6 February 2027. No change identified in this check.
https://www.inecnigeria.org/elections/calendar/

### 5. Poll interpretation and prediction guardrail
A current public poll directory describes the 2027 presidential vote-intention evidence as lacking a probability-sample poll and identifies the visible vote-intention figures as opt-in/online exercises. Treat that directory as a secondary inventory, not the final authority; independently inspect each original poll. No candidate win probabilities, rankings, forecasts or averages were generated.

Potential source inventory:
https://elect.us.org/ng/elections
https://openpolls.africa/polls

## New/changed research records proposed (not published)

| Record | Canonical subject | Impact on subject | Truth/legal status | Disposition |
|---|---|---|---|---|
| INEC October 31 presidential final list | Each named candidate and party; INEC as issuer | Neutral administrative listing; do not infer positive/negative candidate impact | Official list verified as published; later changes not ruled out | Refresh candidate/ticket baseline only after repository duplicate and later-notice check |
| Harmattan November Election Barometer | Harmattan Intelligence; Nigerian electorate for aggregate issue indicators | Mixed/neutral; no candidate-level impact inferable from visible landing page | Report existence and displayed aggregate indicators verified; methodology/results incomplete | Private poll-source queue; request complete PDF |
| Revised appropriation | Federal Government; INEC | Mixed for federal fiscal framework; positive provision impact for INEC | Passage reported by official ministry and multiple outlets; assent/release/execution unverified | Budget/legal-status lead only |

## Domain-by-domain coverage matrix

| Domain | Status this run | What was checked / changed | What remains inaccessible or incomplete |
|---|---|---|---|
| Sabi Check claims, verdicts, evidence, responses, impact labels, duplicates | Partial / no production changes | Prior 3 Dec Obi-video lead retained as a lead; no new verdict | Public archive and all claim payloads not supplied; no exhaustive duplicate scan |
| Polls and categories | Partial / new source lead | Harmattan November report landing page and general methodology reviewed; no vote-intention figure inferred | Full PDF inaccessible; no complete archive, raw questionnaire or poll database |
| Candidate/officeholder dossiers and tickets | Targeted / source baseline checked | INEC 31 Oct presidential list inspected; listed tickets transcribed into this note | All 2027 legislative/state lists, court changes and every officeholder dossier not exhaustively checked |
| Portrait/photo identity, credit, license, URL | Not checked | No image entry changed | Repository image inventory and licensing metadata unavailable |
| Indicators, scores, formulas, tenure | Not checked | No score changed | Source tree, inputs, formula registry and underlying datasets not audited |
| Election/INEC/BVAS/IReV/legal/registration/results | Partial | INEC candidate list, press archive and election calendar checked | BVAS/IReV technical claims not independently tested; full statutory notices and results data not exhaustively reviewed |
| Current affairs, policy, laws, courts, security | Partial | Targeted sources from prior desk retained; no new court judgment authenticated here | No comprehensive national/state issue sweep |
| Federal/state budgets, debt, procurement, projects, delivery | Partial | Revised federal passage cross-checked | Assented Act/gazette, warrants/releases, state budgets, procurement and project execution not audited |
| Other modules/pages/UI integration | Not checked | No code/data integration changed | Complete repository tree and private Firestore unavailable |

## Validation and publication controls

- Research note only; no public fact-check verdict, poll result, candidate recognition change, portrait or numeric score published.
- No private Firestore read/write.
- No claim archive/poll payload was available for exhaustive deduplication.
- No UI-connected data changes made.
- Build, typecheck, tests, image/link scan and UI validation not run.
- No main-branch push, merge or deployment.
- Human editorial approval remains required before publication.

## Unresolved requests / blockers
1. Obtain the full Harmattan report and poll questionnaire/technical appendix.
2. Confirm any post-31 October INEC candidate-list corrections and retrieve all statutory lists.
3. Obtain the assented/gazetted revised appropriation and INEC release/expenditure records.
4. Supply authorized read-only Firestore export or access if database-level audit is required.
5. Ensure repository tree/source access for full portraits, score formulas, claim archive, page/data wiring and automated validation.

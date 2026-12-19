# Sabi Politics — 14 December 2026 evening maintenance audit

**Cutoff:** 14 December 2026, 20:26 WAT  
**Branch:** `maintenance/full-platform-2026-12-08-evening`  
**PR:** https://github.com/okleochat/sabi/pull/24  
**Scope:** Full-domain recheck requested. This report distinguishes the domains actually rechecked today from domains still incomplete; it does not certify an exhaustive audit where repository-wide records or private data were not available.

## Executive findings

1. INEC's press index now lists a 13 December notice displaying invalidated voter records for multiple registrations, keystroke errors and persons confirmed dead. The index gives no nationwide total in the surfaced notice; none is inferred. Source: https://www.inecnigeria.org/press (checked 14 Dec 2026).
2. INEC's published PVC arrangement says ward collection ran 7–13 December and collection returns to LGA offices nationwide and FCT Area Council offices 14–31 December, excluding public holidays. The Sabi Live entry now distinguishes the ended ward period from the resumed LGA/Area Council period. Source: https://www.inecnigeria.org/press/devolution-of-permanent-voter-card-pvc-collection-to-registration-areas-wards-na (INEC notice, 6 Dec 2026; rechecked 14 Dec).
3. INEC's press index lists the 8 December downloadable-PVC notice. Eligibility is limited to people who personally applied through the CVR Portal for transfer, information update or replacement; it is not a universal download service. Source: https://www.inecnigeria.org/press/get-your-downloadable-pvc (8 Dec 2026).
4. PUNCH reported on 14 December that INEC's Information and Voter Education Committee chairman Mohammed Haruna said the final certified Register of Voters remained scheduled for 15 December and that copies would be provided to political parties. This is an attributed assurance, not proof of publication. Source: https://punchng.com/inec-to-release-voter-register-tuesday/ (14 Dec 2026). Premium Times' 14 December election-watch report also describes the scheduled publication and related stakeholder requests: https://www.premiumtimesng.com/news/headlines/932385-2027-politics-watch-%E2%82%A68-5-billion-in-campaign-pledges-disputed-nominations-voters-register-due-tuesday.html.
5. INEC's live candidate-update index still surfaces five consolidated candidate-list publications dated 31 October 2026; no later Lagos West replacement list was surfaced in the index checked today. Abimbola Salu-Hundeyin therefore remains recorded only as the reported APC party selection from the 10 December primary, not as an INEC-confirmed candidate. Sources: https://www.inecnigeria.org/elections/2027-general-elections-update (checked 14 Dec); https://punchng.com/ex-lagos-ssg-salu-hundeyin-wins-apc-senate-ticket-to-replace-adebule/ (11 Dec).
6. INEC's current election calendar lists 16 January 2027 for Presidential/National Assembly and 6 February 2027 for Governorship/State Assembly elections. Source: https://www.inecnigeria.org/elections/calendar (checked 14 Dec).
7. The current INEC press index also retains the 10 December accredited observer list and 13 December invalidated-record display. Accreditation and publication do not prove deployment, coverage, completeness or operational independence.

## Repository change

Updated `src/app/live/page.tsx` on the feature branch:
- Added INEC's 13 December invalidated-record display, with the stated categories and no invented aggregate.
- Added the 14 December resumption of PVC collection at LGA/FCT Area Council offices.
- Added the reported 15 December final-register deadline, explicitly labelled as an attributed assurance pending actual publication.
- Clarified the 8 December downloadable-PVC eligibility.
- Preserved the distinction between party primary outcome and INEC candidate recognition.
- Updated the visible Sabi Live desk-check date to 14 December 2026.

Commit: `e94b0a2f98609e2bb401700224a8f3a503f1ea5a`.

The existing official election calendar dates remain as INEC currently lists them. The application does not infer a changed election date from older or conflicting PDF extracts.

## Domain-by-domain coverage matrix

| Domain | 14 Dec disposition | What was checked / changed | Outstanding / not certified |
|---|---|---|---|
| Sabi Check claims, leads, verdicts, evidence chains, responses, impact labels, duplicates | Not exhaustively checked | No new verdict or claim inserted | Full archive and similarity dedup; counter-evidence/response status; private queue |
| Poll categories and records | Prior records spot-checked only | No new qualifying national probability vote-intention poll added | Every record's questionnaire, sample, sponsor, fieldwork and arithmetic need systematic audit; no fresh full poll-by-poll source audit |
| Poll calculations and average | Code reviewed in prior pass; not recalculated today | Existing exclusion rules preserved; no unsupported average | Independent formula tests and candidate-field reconciliation |
| Politician/officeholder/candidate dossiers | Partial | INEC candidate index rechecked; Lagos West status not promoted beyond reported party outcome | All persons, party/ticket, manifesto, running mates, legal cases and tenure records |
| Candidate portraits | Not checked exhaustively | No photo entry changed | Identity/source/credit/license/URL audit for every candidate |
| Officeholder portraits | Not checked exhaustively | No photo entry changed | Same for every officeholder |
| Public indicators and score inputs | Not recalculated | No score changes | Formula, source vintage, benchmark, tenure alignment and missingness audit |
| Integrity/impact/performance scores | Not recalculated | No scores fabricated | Reproducible person-by-person input and formula audit |
| INEC timetable and voter services | Updated | PVC ward/LGA transition, downloadable-PVC eligibility, invalidated-record notice, final-register scheduled date | Verify actual 15 Dec publication and any subsequent correction |
| Candidate/party/legal status | Partial | 31 Oct INEC list rechecked; Lagos West remains party selection vs INEC publication distinction | Subsequent official replacement notice and legal filings |
| BVAS/IReV/results | Not exhaustively checked | No new operational claim made | Mock-accreditation metadata, system tests, deployment and result-transmission records |
| Current affairs and policy explainers | Targeted | Election administration developments only | Comprehensive national/state policy and major-development sweep |
| Laws and court proceedings | Not exhaustively checked | No new legal verdict | Gazette/instrument, commencement, case docket and certified judgment checks |
| Security developments | Not exhaustively checked | No new security claim added | State-by-state incident and primary agency/independent corroboration |
| Federal budget, debt and public finance | Not re-audited today | Prior DMO/CBN/MoF evidence retained as dated vintages | New releases, audited accounts and actual cash expenditure |
| State budgets and finance | Not re-audited today | No new state score or claim | All-state appropriation, releases, debt and outturn |
| Projects, procurement, promises, service delivery | Not checked exhaustively | No completion claims added | Contract, payment, milestone, site verification and outcome evidence |
| Other modules and routes | Not exhaustively checked | Only Sabi Live changed | Route inventory, stale links, orphan records and UI data-wiring |
| UI consumption | Verified by code path for Sabi Live | New entries reside in the `events` array rendered on `/live` | Full app-wide integration/browser test |
| Private Firestore | Inaccessible | No private records claimed as checked | Authorised read-only connector or explicit export unavailable |

## No-change decisions

- No new Sabi Check verdict was published.
- No new poll was added and no national candidate average or forecast was calculated.
- No candidate's official legal status was changed on the strength of a party-primary report.
- No politician/officeholder score or portrait was altered.
- No debt, budget-execution or project-delivery performance score was inferred from headline aggregate figures.

These are editorial non-actions, not claims that every record in those categories was fully audited.

## Validation and PR

- Feature-branch file update committed successfully: `e94b0a2f98609e2bb401700224a8f3a503f1ea5a`.
- Sabi Live UI connection: verified in source; events are rendered directly from the updated array.
- Build/typecheck/browser validation: not yet verified for this commit.
- No main-branch push, merge, production Firestore write or deployment.
- PR #24 remains open and draft pending updated description/comment and CI check.

## Explicit blockers

1. No authorised private Firestore read or export.
2. No repository-wide candidate/officeholder portrait register audit completed.
3. No complete person-by-person score formula and tenure recalculation completed.
4. No exhaustive Sabi Check public archive and private queue duplicate audit completed.
5. No full state procurement/project/service-delivery evidence audit completed.
6. The 15 December voter-register publication is still future-dated at this report cutoff and must be verified after release.

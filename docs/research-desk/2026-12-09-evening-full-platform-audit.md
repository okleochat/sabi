# Sabi Politics — 9 December 2026 evening maintenance report

Research cutoff: 9 December 2026, 20:15 WAT.

## Executive summary

This pass compared the open 8 December maintenance PR (#24) with its current head, checked its associated GitHub Actions run, rechecked the public election/polling/fiscal sources, and added a clearly limited SBM Wave 3 survey record to the actual Polling Desk UI. The existing PR #24 remains open and draft; no merge, deployment, production Firestore write or main-branch push was performed.

## Important corrections and discoveries

### 1. New SBM Voter Sentiment Tracker — Wave 3

Nairametrics published a report on 9 December 2026 describing SBM Intelligence's Wave 3, titled *Turnout, Mood and the Shape of the 2027 Ballot*. The report describes 1,135 registered voters interviewed across 14 states, with fieldwork 21–29 November and final responses reportedly entered early on 30 November.

Reported candidate-vote responses:
- Peter Obi: 49.1%
- Atiku Abubakar: 21.8%
- Bola Tinubu: 17.3%
- Other candidates: 5.7%
- Unsure: 2.4%
- Would not vote: 1.9%

The six reported categories sum to 98.2%, leaving 1.8 percentage points unexplained. No residual was imputed and no values were rescaled.

The same account says the sample is unweighted, not adjusted for state, age, gender or education, and not benchmarked against INEC registration data or historical turnout. SBM cautions that public-place recruitment may favour people willing to stop and discuss politics and that the results are not a national projection. Therefore this is catalogued as a non-probability candidate-vote-intention snapshot, not a national estimate. It is excluded from the estimator and from any ranking, forecast or probability calculation.

The original Wave 3 report/questionnaire was not retrievable. Exact wording, response options, response rate, state allocations, full recruitment protocol and external sponsor remain unverified. The accessible account does not specify interview mode and paraphrases the question as asking who respondents would vote for if the election were held tomorrow; this is not represented as verbatim questionnaire wording.

Sources:
- Nairametrics, 9 Dec 2026: https://nairametrics.com/2026/12/09/peter-obi-gets-49-1-vote-intention-atiku-and-tinubu-trail-in-sbm-survey/
- SBM research archive: https://www.sbmintel.com/

### 2. INEC downloadable PVC notice

INEC's press archive lists an 8 December 2026 notice, “Get Your Downloadable PVC”. It says voters who previously applied for transfer, information update or replacement through the CVR Portal can download their PVC; those who did not apply themselves should visit the nearest INEC office for printing. The existing Sabi Live timeline had not yet recorded this notice.

Source: https://www.inecnigeria.org/press/get-your-downloadable-pvc

INEC's 6 December ward-collection notice remains in force for 7–13 December, 9:00 a.m.–3:00 p.m.; LGA/FCT collection is scheduled for 14–31 December, excluding public holidays.
Source: https://www.inecnigeria.org/press/devolution-of-permanent-voter-card-pvc-collection-to-registration-areas-wards-na

### 3. Candidate list and timetable

INEC's 2027 General Elections Update page still shows five official candidate-list publications, all dated 31 October 2026. No later consolidated list was visible in the source checked. This does not resolve individual court cases or subsequent party substitution processes.
Source: https://www.inecnigeria.org/elections/2027-general-elections-update

INEC's calendar still lists presidential/National Assembly elections on 16 January 2027 and governorship/State Assembly elections on 6 February 2027.
Source: https://www.inecnigeria.org/elections/calendar/

### 4. Fiscal records

The Federal Ministry of Information's 2 December statement still describes Senate passage of the revised ₦66.459tn 2026 appropriation bill. It is not evidence of presidential assent, cash release or actual expenditure. The Ministry of Finance/Budget Office download catalogue still exposes the 2026 Appropriation Act Details publication dated 10 August 2026; no final revised Act or implementation evidence was established in this pass.
Sources:
- https://fmino.gov.ng/senate-approves-%E2%82%A666-46trn-revised-2026-budget-strengthens-funding-for-2027-elections-critical-national-priorities/
- https://finance.gov.ng/downloads?collection=budget

### 5. Poll catalogue and older survey records

OpenPolls Africa remains a discovery index, not an authority; its own catalogue records and timestamps must be preserved separately from Sabi's review date.
Source: https://openpolls.africa/polls

Yiaga NVIS 3.0 remains a distinct mixed-mode survey of 2,470 respondents across the 36 states and FCT, with published details of 2,066 telephone and 404 rural face-to-face interviews. Its turnout intention, election confidence and other measures must not be treated as candidate vote share.
Sources:
- https://nvis.yiaga.org/
- https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions

Afrobarometer's November fieldwork-date discrepancy remains unresolved; no silent correction was made. CAPPA and Harmattan remain separately classified sources. The Harmattan full November report and questionnaire were not retrieved. No poll average was calculated.

## Repository changes

- Added `src/data/polling-addenda-2026-12-09.ts` with the SBM Wave 3 record.
- Updated `src/app/polls/page.tsx` to render the addendum alongside existing poll records. The existing national-average function still consumes only the original eligibility-filtered dataset; Wave 3 is explicitly ineligible and cannot enter the average. Its descriptive `asOf` reference is set to 9 December rather than the previous hard-coded 6 December date.
- Updated `src/app/live/page.tsx` with INEC's 8 December downloadable-PVC notice and a 9 December desk-check label.
- Added this report at `docs/research-desk/2026-12-09-evening-full-platform-audit.md`.

## Domain coverage matrix

| Domain | Status | Specific result / limitation |
|---|---|---|
| Sabi Check claims, verdicts, evidence and duplicates | Partial / not changed | Public archive not exhaustively compared; private Firestore claim queue unavailable. No new Sabi verdict. |
| Polls and methodology | Changed / partial | SBM Wave 3 added as a non-probability snapshot; full report/questionnaire unavailable; 1.8pp response remainder unresolved. Older CAPPA, Afrobarometer, Yiaga and Harmattan distinctions retained. |
| Candidate and officeholder dossiers | Source recheck only | INEC's official index still shows five candidate-list publications dated 31 Oct; no comprehensive all-person dossier audit. |
| Portraits and usage metadata | Not completed | Previously recorded mappings (6/18 presidential candidates, 21/38 officeholders) are not revalidated in this pass; visual identity, URL availability and license rights remain outstanding. |
| Integrity/impact indicators and scores | Not completed | No complete formula/input/tenure recalculation; no scores changed. |
| Election administration | Targeted check | INEC 8 Dec downloadable-PVC notice added; 6 Dec ward collection notice rechecked; calendar rechecked. BVAS/IReV operational evidence not comprehensively audited. |
| Current affairs, policy, courts, security | Partial | Election/PVC and poll sources only; not a national current-affairs sweep. |
| Federal/state budgets, debt, projects, procurement | Partial | Revised federal bill status and official budget download catalogue rechecked; Lagos proposal remains a proposal. No state-wide execution/procurement audit. |
| Other modules, stale links, orphans and UI | Partial | Polling Desk and Sabi Live source wiring updated. All other routes/modules and orphan records not exhaustively inspected. |
| Private Firestore | Inaccessible | No authorised read-only source or explicit export available. No private records described as checked. |

## Validation

- PR #24 head: 83700a406c276a840f49d31a8be11eea7edcdebc.
- GitHub Actions run #337 for the 8 December PR head completed successfully.
- The new 9 December commits have not yet been built or tested.
- The new poll record is imported into the Polling Desk; the national estimator remains unchanged and excludes it.
- Live timeline entry is directly rendered by the page component.
- Browser/visual tests not run.
- Full candidate-photo, score, claim-archive and state public-finance audits remain incomplete.

No direct main push, merge, production Firestore write or deployment was performed.

## Editorial decisions

1. Publish the SBM record only with its non-probability and non-national limitations prominent.
2. Do not turn its figures into a national projection or prediction.
3. Preserve the unexplained 1.8 percentage-point gap; request the original report/table.
4. Do not alter candidate status absent a newer INEC publication or primary court/party documents.
5. Keep unverified claim leads private pending source triangulation and editorial approval.

## Unresolved requests

- Original SBM Wave 3 PDF, questionnaire and detailed tables.
- Exact sponsor/commissioning disclosure and recruitment/response-rate details.
- Full Harmattan November report.
- Afrobarometer clarification of the 11 November fieldwork-date conflict.
- Authorised read-only Firestore export for private claim-queue duplicate detection.
- Complete image inventory and documented licenses/credits.
- Score-input exports and reproducible per-officeholder recalculation.
- Latest revised federal appropriation Act, assent and implementation/release records.

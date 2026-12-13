# Sabi Politics — 13 December 2026 evening maintenance pass

**Research cutoff:** 13 December 2026, 20:12 WAT  
**Repository:** https://github.com/okleochat/sabi  
**Branch:** `maintenance/full-platform-2026-12-08-evening`  
**PR:** #24; kept open, draft and unmerged.

## Executive summary

This is a targeted second-pass update against the 12 December desk report, not a certification that every record or private dataset has been exhaustively audited. The material new operational change today is that 13 December is the final scheduled day of INEC's ward-level PVC collection window. The Live page now distinguishes the published schedule from actual collection coverage. The polling review cutoff was advanced to 13 December; no poll figures or averages were added.

## 1. Election administration / PVC collection

INEC's 6 December notice says PVC collection at Registration Area (ward) level runs 7–13 December 2026, 9:00 a.m.–3:00 p.m. daily. From 14–31 December, collection returns to LGA offices and FCT Area Council offices, excluding public holidays. Thus 13 December is the final scheduled ward-collection day; the published timetable does not prove that every ward had sufficient cards, staff or successful collection.

Primary source: https://www.inecnigeria.org/press/devolution-of-permanent-voter-card-pvc-collection-to-registration-areas-wards-na  
INEC press index, checked 13 Dec 2026: https://www.inecnigeria.org/press

The Live timeline entry was changed from a prospective schedule to a dated final-day status, preserving the caveat about actual coverage. No claim is made that collection was completed nationwide.

## 2. Polls and public opinion — source recheck

No new qualifying national probability-sample presidential vote-intention survey was verified in the current source review. No candidate vote average, win probability or forecast was generated.

Newly rechecked source leads:

- **Afrobarometer**, news release dated 11 Nov 2026, reports 64% likely to vote in 2027 (48% very likely), 37% expecting elections to be largely free and fair, and 48% expecting them to be neither free nor fair. It also reports perceptions of likely electoral abuses. These are public-opinion measures, not candidate vote intention. The release page does not itself expose the full questionnaire and complete sampling details in the search result; use the downloadable country report/methodology before importing additional variables.
  - https://www.afrobarometer.org/articles/nigerians-doubt-electoral-fairness-ahead-of-2027-polls-expect-widespread-abuses-latest-afrobarometer-survey-shows/
  - https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf
- **Yiaga Africa NVIS 3.0**: its current site hero says 84% likely/very likely and 2,470 respondents across 36 states + FCT; the same site body text says 73% likely/very likely. OpenPolls' record describes 84% and provides fieldwork/mode/sample details. This visible 84-versus-73 inconsistency must be reconciled against the downloadable full report and release vintage before changing Sabi's stored poll values. Do not silently choose one.
  - https://nvis.yiaga.org/
  - https://openpolls.africa/polls
- **Harmattan Intelligence**, research archive currently describes a November 2026 Election Barometer survey of 1,000 registered voters in 12 states, face-to-face, fieldwork September–November 2026. The archive shows headline issue/confidence statistics but full report, exact questionnaire, sampling/weighting, sponsor and fieldwork breakdown need retrieval before adding a structured poll record.
  - https://www.harmattanintelligence.com/research
- **SBM Wave 3**: existing original-PDF record retained unchanged. The 1,135 analytical respondents, unweighted design, six published categories totalling 98.2%, and margin-of-error tension remain flagged. No redistribution or national-average inclusion.

## 3. INEC candidate and timetable status

INEC's 2027 candidate update page still lists five official candidate publications dated 31 October 2026. INEC's press index now shows 10 December observer accreditation and the PVC notices, but no later Lagos West replacement candidate publication was found in this index review. The reported APC selection of Abimbola Salu-Hundeyin therefore remains a party outcome, not a verified INEC candidate-list amendment.

- Candidate index: https://www.inecnigeria.org/elections/2027-general-elections-update
- Press index: https://www.inecnigeria.org/press
- Election calendar: https://www.inecnigeria.org/elections/calendar/

## 4. Macro/public finance

The Federal Ministry of Finance dashboard and DMO June 2026 debt-stock publication were rechecked as in the 12 December report. The dashboard displays distinct vintages (Q3 GDP, October inflation, early-December reserves/FX and Q2 public debt). DMO's exact June 30 debt stock remains ₦166.78848019tn. No new audited expenditure, state-by-state budget execution, procurement or project-completion dataset was verified today.

- https://finance.gov.ng/index
- https://dmo.gov.ng/total-public-debts/6080-nigeria-s-total-public-debt-as-at-june-30-2026/file
- https://www.finance.gov.ng/Nigeria%20Economic%20Update_HMFCME_7%20Dec%202026.pdf

## 5. Actual repository changes

Committed to the existing feature branch:
- `src/app/live/page.tsx`: PVC entry now says 13 December is the final scheduled ward-collection day, gives the 14–31 December LGA/FCT transition, and explicitly avoids asserting actual nationwide coverage; visible desk-check date advanced to 13 December.
- `src/data/polling-data.ts`: polling research cutoff advanced to 13 December; catalogue publisher's own last-updated date remains unchanged.
- `src/app/polls/page.tsx`: visible review/as-of labels advanced to 13 December.

All three files are imported by their intended Live/Polling Desk pages. No candidate dossier, portrait, score, private claim, Firestore record or production data was changed.

## 6. Domain-by-domain coverage matrix

| Domain | Coverage today | Changes / no-change finding | Unresolved |
|---|---|---|---|
| Sabi Check claims, leads, fact-checks, verdicts, evidence chains, responses, impact, duplicates | Not exhaustively checked | No new verdict or claim added | Public archive fingerprint/similarity pass and private queue unavailable |
| Polls/categories/methods/samples/fieldwork/questions/sponsors/calculations | Targeted source recheck | Cutoff advanced; no poll values or averages changed | Yiaga 84%/73% inconsistency; Harmattan full report/questionnaire; Afrobarometer complete methods; full all-poll audit |
| Candidate dossiers/party/tickets/manifestos/legal status/running mates | Targeted INEC index check | No official Lagos West candidate field changed | Subsequent INEC substitution notice and full candidate-by-candidate reconciliation |
| Officeholder dossiers | Not exhaustively checked | No dossier changed | Full federal/state roster and source reconciliation |
| Candidate portraits | Not audited | No image changed | Identity, origin, credit, license/permission and URL for every entry |
| Officeholder portraits | Not audited | No image changed | Same |
| Integrity/performance/impact indicators and formulas | Not recalculated | No score changed | Inputs, formula versions, periods, tenure alignment, benchmarks and missing-data audit |
| INEC/election/legal/registration/BVAS/IReV/results | Targeted | PVC schedule status updated; candidate index and calendar checked | Collection coverage, mock-accreditation technical report, BVAS/IReV incident logs and result datasets |
| Current affairs/policy/laws/courts/security | Targeted source scan | No additional item met publication threshold | Full national/state docket and security scan |
| Federal/state budgets/debt/projects/procurement/service delivery | Targeted source recheck | No financial score changed | State execution, MDA warrants/releases/payments, procurement and project completion evidence |
| Other pages/modules/URLs/orphans/UI wiring | Three files inspected and updated | Live and Polls connected paths updated | No exhaustive route inventory, stale-link crawl or all-module data-flow test |
| Private Firestore | Not accessible | No claim of private-data review | Authorised read-only export/connector required |

No unchanged category is certified as fully audited merely because no update was made.

## 7. Validation and PR

Commits created:
- Live page: `cf1b22f950eb6d9feb0b63edf750cc2fab9ce044`
- Polling data: `2bd042d304a1dbe83326e79ff2fb8a1d84fe191f`
- Polling page: `cd443d2b9d83e97006be72b43ab4055d16708c99`

PR #24 remains open and draft; no merge, main-branch write, production Firestore write or deployment was performed. The latest-head GitHub Actions run and typecheck/build result were not yet established at report time. No browser or full end-to-end test was run.

PR: https://github.com/okleochat/sabi/pull/24

## Blockers / next evidence requests

1. Authorised read-only Firestore export for private claims, responses and moderation history.
2. Full candidate/officeholder register and image-rights register.
3. Score input exports and reproducible formula/tenure recomputation.
4. Yiaga NVIS 3.0 full report to reconcile the displayed 84% versus 73%.
5. Harmattan full questionnaire, methods, sponsor and state/fieldwork breakdown.
6. Afrobarometer full country dataset/questionnaire and sampling documentation.
7. INEC PVC collection completion/exception data; updated Lagos West candidate publication; BVAS/IReV technical reports.
8. All-state budget execution, procurement awards, payment and project-completion evidence.
9. Full application route inventory, latest-head CI, typecheck, tests and browser validation.

**Editorial disposition:** The only confirmed application content correction today is the PVC collection timeline. The survey-source discrepancies are recorded as research leads rather than guessed into production data. PR #24 remains draft and unmerged; this is a focused maintenance pass, not a complete full-platform certification.

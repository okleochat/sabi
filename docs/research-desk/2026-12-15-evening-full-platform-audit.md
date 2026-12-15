# Sabi Politics — 15 December 2026 evening full-platform audit

Cutoff: 15 Dec 2026, 20:04 WAT. PR #24: https://github.com/okleochat/sabi/pull/24

## Material finding: final voter register totals conflict

INEC's press index checked on 15 December still lists the 13 December invalidated-record notice (multiple registrations, keystroke errors and confirmed deaths), but the accessible index does not expose a final-register release or certified-register download: https://www.inecnigeria.org/press

Premium Times (15 Dec) reports INEC Chairman Joash Amupitan presented the final register to party leaders and said 4,026,443 invalid registrations were removed: https://www.premiumtimesng.com/news/top-news/932621-inec-removes-4m-invalid-voters-total-now-100m-voters.html

Channels Television (15 Dec) reports 100,679,324 voters and 2,749,391 removals from 103,428,715. Its displayed age-band values sum to 101,650,210, exceeding its stated total by 970,886: https://www.channelstv.com/2026/12/15/inec-presents-final-100-68-million-voter-register-to-political-parties-in-abuja-ahead-of-2027-polls/

The reports disagree on removals by 1,277,052. This equals a previously reported ABIS exclusion figure, but that numerical coincidence is not proof of an explanation. Sabi now records the presentation as media-reported, flags the discrepancy and withholds a definitive total pending the certified INEC register or primary statement. Earlier CVR-stage figures (including 1,608,660 invalid CVR records and 873 deceased records) must not be conflated with this final-register exercise: https://www.premiumtimesng.com/news/top-news/929412-inec-deletes-2-4-million-invalid-voter-data-amupitan.html

## Repository changes

Updated src/app/live/page.tsx: replaced the future-dated 15 December milestone with a media-reported presentation entry; disclosed both conflicting removal totals; flagged the 970,886 age-band arithmetic discrepancy; stated that the official index checked today does not expose the certified register; advanced the visible desk-check date. The event is rendered from the existing events array on /live.

## Coverage matrix

| Domain | Result | Outstanding |
|---|---|---|
| Sabi Check claims, verdicts, evidence chains, duplicates | Not exhaustive; no new verdict | Full public archive/repository payload dedup; private queue |
| Poll categories, questionnaires, samples, sponsors | Partial source/code review; no new poll | Full record-by-record methodology and fieldwork audit |
| Poll calculations | Existing eligibility gates reviewed; not recalculated | Independent unit tests and candidate-field comparison |
| Politician/officeholder/candidate dossiers | Partial; INEC index checked | Full roster, tickets, manifestos, running mates, legal status and tenure |
| Candidate portraits | Not exhaustive; no changes | Identity, source, credit, license and URL |
| Officeholder portraits | Not exhaustive; no changes | Same complete rights register |
| Public indicators and score inputs | Not recalculated | Formulas, vintages, benchmarks, periods and missingness |
| Integrity/impact/performance scores | No scores changed | Person-by-person evidence and tenure recalculation |
| INEC timetable and voter registration | Updated | Certified register and primary breakdown |
| Candidate/party/legal status | Partial | Lagos West replacement and subsequent candidate notices |
| BVAS/IReV/results | Not exhaustive | Deployment, mock-test, transmission and audit records |
| Current affairs/policy | Targeted only | Full national/state review |
| Laws/court proceedings | Not exhaustive | Gazette, commencement, dockets and certified judgments |
| Security | Not exhaustive | State-by-state primary/independent corroboration |
| Federal budget/debt/public finance | Not re-audited | Current releases, audited accounts and cash execution |
| State budgets/finance | Not re-audited | All-state appropriation, releases, debt and outturn |
| Procurement/projects/manifesto delivery | Not exhaustive | Contract, payment, milestone, site and outcome evidence |
| Other modules/routes | Not exhaustive | Route inventory, stale URLs, orphan records and UI wiring |
| UI consumption | Source path verified | Latest-commit build and browser test |
| Private Firestore | Inaccessible | Authorised read-only source or explicit export |

## No-change decisions

No new Sabi Check verdict, candidate-vote poll, polling average, win probability or forecast was added. No candidate official status, portrait or performance score was changed. No financial or project-delivery score was inferred. These editorial non-actions do not certify underlying records.

## Validation and blockers

The Live event is connected to the existing rendered events array. Build/typecheck/browser validation for this new commit has not yet been run. No main-branch write, merge, production Firestore write or deployment occurred. PR #24 remains open and unmerged.

Blockers: certified INEC register and primary breakdown not surfaced; conflicting media totals and age-band arithmetic failure; no authorised Firestore export; no exhaustive claim dedup; no complete portrait rights audit; no full score/tenure recalculation; no exhaustive state procurement/project audit; latest-commit build/typecheck/browser verification outstanding.

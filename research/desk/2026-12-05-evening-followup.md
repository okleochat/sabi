# Sabi Politics — 5 December 2026 evening maintenance follow-up

Research cutoff: 5 December 2026. Research/evidence update only; not a full application-data migration. No private Firestore access was available.

## Material polling-source corrections

### Afrobarometer 11 November fieldwork-date conflict
The 11 November 2026 Afrobarometer release on expected 2027 election abuses reports a nationally representative random stratified sample of 1,600 adults, but its methodology paragraph says interviews occurred in June–July 2024. This conflicts with the release date, its 2026 chart labels, its 2027-election framing and its statement that Round 11 began in May 2026. The same release reports 64% likely to vote, 37% expecting a largely free/fair election, 48% expecting an election not free/fair or with major problems, and 89% saying vote-buying is likely.

A separate 27 November Afrobarometer release, matched by a NOIPolls page, explicitly describes Round 11 fieldwork in July–August 2026 with 1,600 adults and a stated ±2.5 percentage-point margin of error. It reports 66% not feeling close to a party, 64% somewhat/very likely to vote, 88% feeling free to choose whom to vote for, and 19% trusting INEC somewhat/a lot.

Do not silently overwrite the 11 November date. Flag it for pollster clarification. Keep the 27 November Round 11 source as a separate record unless Afrobarometer confirms the relationship. Distinguish turnout intention, party affinity, institutional trust, electoral fairness and vote-choice considerations.

Sources: https://www.afrobarometer.org/articles/nigerians-doubt-electoral-fairness-ahead-of-2027-polls-expect-widespread-abuses-latest-afrobarometer-survey-shows/ ; https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf ; https://www.afrobarometer.org/articles/run-up-to-nigerias-elections-marked-by-political-detachment-distrust-of-electoral-commission-afrobarometer-survey-shows/ ; https://www.noi-polls.com/post/run-up-to-nigeria-s-elections-marked-by-political-detachment-distrust-of-electoral-commission-afr

### Yiaga NVIS 3.0 turnout conflict
Yiaga's September 2026 NVIS 3.0 page describes 2,470 respondents across all 36 states and the FCT, using telephone and rural face-to-face interviews. Its headline says 84% are likely/very likely to vote, while a later section on the same page says 74%. OpenPolls also lists 74%, but this secondary source does not resolve the primary discrepancy. Inspect the downloadable report, question wording, denominator and weighted table before choosing a figure. Neither figure is ingested as definitive.

Sources: https://nvis.yiaga.org/ ; https://openpolls.africa/polls

## INEC mock accreditation: observer evidence against attributed readiness claims
The Nigeria Civil Society Situation Room interim statement dated 28 November reports under-one-minute BVAS accreditation at several observed units, but also low participation at many locations, uneven voter notification, missing materials at some sites, delayed deployment in some locations, EC8A capture/upload delays exceeding 30 minutes at FCT PU 018 Garki Ward 01, a missing mock-party entry that produced an incorrect electronic total, at least 30 minutes to capture a results sheet at FCT PU 020 Wuse Ward 04, and a vetting/approval stage that prevented real-time public viewing of uploaded IReV results.

These are attributed observer findings at specific locations, not a national failure rate or proof that the general election system will fail. Retain INEC's own statements as attributed official claims and add this statement as counter-evidence. Request INEC's full exercise report, denominators, upload and approval timestamps, logs and formal response.

Sources: https://situationroomng.org/situation-rooms-interim-statement-on-inec-nationwide-mock-accreditation-and-results-upload-exercise/ ; https://eusdgn.org/wp-content/uploads/2026/12/Pre-Election-Assessment-of-the-2027-General-Election_Final_Report.pdf ; https://inecnigeria.org/press/inec-sets-28th-november-2026-for-nationwide-mock-accreditation-exercise

## Election baseline recheck
INEC's 31 October presidential candidate list remains the official dated baseline located in this pass; it includes a party-A row marked COURT ORDER with blank candidate names. Do not assume the list rules out later court orders or corrections. The INEC calendar still lists Presidential/National Assembly elections for 16 January 2027 and participating Governorship/State Assembly elections for 6 February 2027.

Sources: https://www.inecnigeria.org/documents/uploads/2026/10/b5af9099-864c-4d5e-924d-e1a2c771c529-final-list-presidential.pdf ; https://test-web.inecnigeria.org/elections/2027-general-elections-update ; https://www.inecnigeria.org/elections/calendar/

## Domain coverage matrix

| Domain | This pass | Limits |
|---|---|---|
| Sabi Check claims/evidence/verdicts/impact/duplicates | Targeted lead review; mock observer evidence added to private research note | Full public archive and repository payload deduplication unavailable; no new verdict |
| Polls/categories/methodology | Afrobarometer date conflict and Yiaga 84/74 conflict identified | Full poll inventory, raw tables and all questionnaires not available; no definitive figure substituted |
| Candidate/officeholder dossiers/tickets/legal status | INEC presidential list and calendar rechecked | All governors, ministers, legislators, manifestos and subsequent court changes not exhaustively audited |
| Portraits and image rights | Not checked | Complete image inventory, identity, credit, licence and URL metadata unavailable |
| Scores/indicators/formulas/tenure | Not checked | Formula registry, inputs and underlying evidence unavailable; no score changed |
| INEC/BVAS/IReV/registration/results | Situation Room observer statement and INEC notice checked | Full INEC mock report, logs and technical tests unavailable |
| Current affairs/laws/courts/security | Targeted election administration and observer assessment | Not a comprehensive national/state docket or security sweep |
| Budgets/debt/procurement/projects/delivery | No new financial record changed | Assented revised budget, warrants, releases, state budgets and project data not audited |
| Other modules/pages/URLs/data wiring | Not checked | Complete source tree, asset inventory and app data bindings unavailable |

## Validation and editorial controls
- PR #23 and previous desk notes inspected. GitHub code search returned no indexed matches for selected Sabi content queries; this does not prove the files are absent.
- package.json confirms Next.js 16.4.6, React 19.2.0, Firebase 13.4.0, TypeScript 5.8.3 and Node 24.x.
- No complete repository tree, complete claims/polls/photos/scores payload inventory or authorized private Firestore export was available.
- No build, typecheck, test, broken-link/image scan or UI integration validation was run.
- No public verdict, poll result, candidate recognition, portrait, score, production Firestore, main branch, merge or deployment was changed.

## Unresolved requests
1. Ask Afrobarometer/NOIPolls to clarify the 11 November 2026 release's printed June–July 2024 fieldwork date and its relationship to the 27 November Round 11 July–August 2026 release.
2. Inspect Yiaga NVIS 3.0 downloadable report and questionnaire; reconcile 84% headline and 74% body.
3. Obtain INEC's full mock exercise report, deployment denominator, technical logs and response to Situation Room observations.
4. Obtain the complete repository tree and app data payloads for archive deduplication, full candidate/officeholder and portrait audit, score formula audit and UI integration validation.
5. Obtain an authorized read-only Firestore export only if database-level verification is required.

Editorial disposition: keep findings private pending source clarification and human editorial approval. Poll-source inconsistencies are metadata/data-quality issues, not grounds to label the underlying claims false.
# Sabi Politics — 18 December 2026 evening full-platform maintenance

**Research cutoff:** 18 December 2026, 20:25 WAT  
**Repository:** okleochat/sabi  
**Branch:** `maintenance/full-platform-2026-12-08-evening`  
**PR:** #24, open draft; no merge, main write, production Firestore write or deployment.

## Executive summary

This pass found two material election developments and updated the application pages that display them:

1. The Supreme Court affirmed the Nigeria Democratic Congress (NDC)'s registration in a split 3–2 decision, dismissing the Peace Movement Party appeal as incompetent and leaving the Court of Appeal judgment restoring registration in force.
2. INEC National Commissioner Mohammed Haruna told The PUNCH that 54 permanent and ad hoc personnel across 10 states had been suspended and referred to police investigation over alleged voter-registration irregularities. This is an attributed official statement about allegations and administrative action, not a finding of guilt.

The NDC's registration status is now supported by multiple reports of the Supreme Court decision. This does not by itself change or replace the separate INEC candidate-list record; the dossier should continue to identify Peter Obi as the candidate captured in INEC's 31 October presidential list, while recording the party-registration litigation as resolved. No new candidate nomination or running-mate change is inferred.

## 1. New/changed election and legal records

### NDC registration

On 18 December 2026, the Supreme Court dismissed the Peace Movement Party appeal and affirmed the 18 September 2026 Court of Appeal majority judgment, which had overturned the Federal High Court, Lokoja decision that had set aside the NDC's registration. Reports describe a 3–2 split. The majority held that the appeal raised mixed questions of law and fact and required prior leave; two justices dissented.

Sources:
- Channels Television, 18 Dec 2026: https://www.channelstv.com/2026/12/18/supreme-court-dismisses-appeal-challenging-ndcs-registration/
- Premium Times, 18 Dec 2026: https://www.premiumtimesng.com/news/headlines/933399-supreme-court-affirms-ndcs-registration-as-political-party.html
- The Nation, 18 Dec 2026: https://thenationonlineng.net/updated-supreme-court-dismisses-appeal-against-ndcs-registration-for-being-incompetent/

Editorial classification: court outcome as reported by multiple independent newsrooms. The certified Supreme Court judgment/order was not obtained in this pass. The legal status of party registration is distinguished from nomination eligibility, INEC candidate-list publication, and any separate ticket dispute.

### 54 INEC personnel

The PUNCH reported on 18 Dec 2026 that INEC National Commissioner Mohammed Haruna said 54 permanent and ad hoc personnel across 10 states had been suspended and their cases referred to police for criminal investigation. The report says disciplinary procedures are ongoing and officials are to be given opportunities to respond.

Sources:
- The PUNCH, 18 Dec 2026: https://punchng.com/inec-bars-54-officials-from-2027-polls/?amp=
- Vanguard, 18 Dec 2026: https://www.vanguardngr.com/2026/12/why-inec-banned-54-officials-from-2027-elections/amp/
- Premium Times, 9 Nov 2026 (earlier identification of 54 persons): https://www.premiumtimesng.com/news/top-news/924021-inec-removes-1-6-million-names-from-voters-register-fingers-54-officials.html

Editorial classification: attributed official statement/allegations and reported administrative suspension/referral. No names, individual culpability, criminal verdict or conviction is inferred. The earlier November reporting about 54 identified persons and the December suspension report appear related; they are treated as one evolving issue, not counted as two separate groups.

## 2. Voter register: unresolved numerical reconciliation

The 15–16 December reporting convergence remains: 100,679,324 final registered voters and 4,026,443 invalid records removed. However, the reported components 2,416,910 historical invalid records and 1,608,660 recent CVR invalid records sum to 4,025,570, leaving an unexplained difference of 873. A separate Channels report's age-band totals exceed its stated national total by 970,886.

Sources:
- INEC press index: https://www.inecnigeria.org/press
- Premium Times, 15 Dec: https://www.premiumtimesng.com/news/top-news/932621-inec-removes-4m-invalid-voters-total-now-100m-voters.html
- Vanguard, 16 Dec: https://www.vanguardngr.com/2026/12/inec-presents-100-6m-voter-register-warns-audit-could-jeopardise-2027-polls/amp/

No corrected arithmetic is inferred. The certified INEC register and statistical tables remain outstanding.

## 3. Polling Desk

No new qualifying national probability-sample presidential vote-intention poll was verified in this pass. The research cutoff and page as-of reference were advanced to 18 December; source catalogue vintage remains separately labelled. No candidate averages, forecasts or poll figures were added or changed.

The Yiaga NVIS 3.0 84%/73% discrepancy and the Harmattan full-report access gap remain unresolved. The full poll-by-poll questionnaire, sponsor, fieldwork and sample audit remains incomplete.

## 4. Candidate/party dossiers

- NDC's party-registration litigation status is updated in the NDC candidate background source list with the 18 December Supreme Court reporting.
- The candidate record itself remains sourced to INEC's 31 October 2026 presidential list. No candidate name, ticket, running mate or INEC acceptance status is altered solely because party registration litigation ended.
- No other candidate, officeholder or party-ticket record was changed.

## 5. Portraits and media

Candidate and officeholder media registries were inspected. Their type requires URL, alt text, credit, licence, source URL and licence URL fields. This pass did not visually verify every image, confirm identity for every person, test all image URLs or check the current licence page for every portrait. No portrait was added or replaced. Full person-by-person visual and rights audit remains incomplete.

## 6. Scores and indicators

The score engine and methodology were inspected. Integrity uses approved, assessable commitment weights; unverified commitments are excluded from the score denominator and catalogue coverage is separately exposed. Impact requires at least three approved assessable dimensions and at least 60% of planned dimension weight. Overall score methodology excludes unscored categories rather than converting missing data to zero.

No score or indicator was recalculated or changed in this pass. Full per-person input, tenure, baseline, benchmark, source-vintage and output audit remains outstanding. No causal attribution is inferred from aggregate fiscal or electoral figures.

## 7. Other modules and data integrity

The repository tree and selected routes/data modules were inspected: Live, Polls, Sabi Check, candidate dossier/media, politician media, public records, score engine and methodology. This is not a full inspection of every route, API, seed payload, source URL, duplicate/orphan record or UI data path. No private Firestore read/export was available; private records and queues are not claimed as checked.

## 8. Changed files and UI consumption

- `src/app/live/page.tsx`: added 18 December Supreme Court/NDC registration development and attributed INEC 54-personnel suspension/investigation report.
- `src/app/polls/page.tsx`: advanced Sabi research cutoff/as-of date to 18 December; no survey result or average changed.
- `src/data/polling-data.ts`: advanced Sabi research cutoff while preserving the catalogue publisher's own last-updated vintage.
- `src/data/candidate-media.ts`: added Supreme Court decision sources to the NDC candidate background record; no portrait metadata changed.
- This audit report.

Live and Polling changes are in the existing imported page/data modules; NDC source context is in the candidate media/background module consumed by candidate profiles. No update was left only in an unused seed file.

## 9. Domain coverage matrix

| Domain | Status | Specific outcome / limitation |
|---|---|---|
| Sabi Check claims, verdicts, evidence, responses, impact labels | Partial | No new verdict; private archive not accessible |
| Claim duplicate detection | Incomplete | No full public/private payload fingerprint pass |
| Poll categories and records | Targeted | Cutoff advanced; no new qualifying poll |
| Poll sample, sponsor, question, fieldwork and calculations | Incomplete | No full record-by-record revalidation or numerical test |
| Candidate dossiers, party/ticket, running mates | Targeted | NDC party-registration litigation status updated; no candidate/ticket change |
| Officeholder dossiers | Incomplete | No complete roster revalidation |
| Candidate portraits | Incomplete | Schema inspected; not all images visually/rights checked |
| Officeholder portraits | Incomplete | Schema inspected; not all images visually/rights checked |
| Integrity/impact/performance scores | Code inspected, not recalculated | Full input/tenure/benchmark audit outstanding |
| Election/INEC/legal/registration | Updated | NDC Supreme Court outcome; 54 personnel administrative action reported with allegation caveat |
| BVAS/IReV/results | Incomplete | No new operational dataset validated |
| Current affairs/policy/laws/courts/security | Targeted | Two election/legal items; no exhaustive national/state sweep |
| Federal/state budgets/debt | Not materially changed | Previous budget/FAAC items retained; no fresh execution audit |
| Projects/procurement/manifesto/service delivery | Incomplete | Contract and outcome verification outstanding |
| Other modules/routes/URLs/orphans | Partial | Repository tree and selected paths inspected, not every route/payload |
| Data-to-UI | Changed paths verified in source | Live, Polls and candidate background module connected |
| Private Firestore | Inaccessible | No authorised read-only source/export |

## 10. Validation and PR

Before changes, GitHub reported PR #24 open, draft, unmerged and mergeable; head `b07b665fc8d8e174a11978e6447c71e7bc7f0cd9`. A successful PR workflow run #361 was returned for that previous head. It does not validate the new commits.

This report does not claim local build, typecheck or browser testing. A workflow run on the new head must be checked after commits. No merge, main write, production Firestore write or deployment.

## Outstanding requests/blockers

1. Certified Supreme Court judgment/order for the NDC case.
2. Certified INEC final voter-register tables resolving the 873-record discrepancy and the age-band arithmetic.
3. INEC primary disciplinary notice or fuller statement on the 54 personnel and process status; no individual guilt assumptions.
4. Full Yiaga NVIS report/clarification and Harmattan full survey report.
5. Complete portrait identity/credit/licence/URL validation.
6. Reproducible full score recalculation and tenure evidence audit.
7. Full Sabi Check archive export for deduplication.
8. All-state procurement, project delivery and budget execution records.
9. Authorised read-only Firestore export for private queues and production-backed records.
10. Successful latest-head build/typecheck and browser validation.

**Disposition:** focused, evidence-led updates only. PR remains unmerged; production remains untouched.

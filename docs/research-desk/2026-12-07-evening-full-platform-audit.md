# Sabi Politics — 7 December 2026 evening maintenance

Research cutoff: 7 December 2026, 20:13 WAT. Repository branch: `research/full-platform-2026-12-03`. This is a scoped maintenance update, not a completed exhaustive audit.

## Executive summary

This pass re-opened PR #23, inspected its actual current head and recursive Git tree (95 tracked blobs at head `278756f`), and reviewed the principal polling, candidate, portrait, claim, score, tenure, public-record, API, and page modules. A material stale-data defect was found in Sabi Live: the 28 November mock accreditation item was still labelled “UPCOMING”, and the page still said its last desk check was 26 November. Sabi Live has now been updated with dated, attributed 6–7 December developments and a clearer distinction between official notices, reported official statements and unresolved agency matters.

No new public fact-check verdict, candidate legal-status change, poll result, performance score, or portrait was approved. No private Firestore collection was accessed.

## 1. New developments and evidence

### 1.1 INEC readiness statements — reported official remarks, not independently audited facts

Premium Times, 7 December 2026, reports that INEC Chairman Joash Amupitan told the Nigeria Asks: 2027 citizens' town hall that:
- INEC received the funding it required for the elections on Friday 4 December;
- nine of 14 milestones in its revised timetable had been completed;
- more than 60 court cases were pending;
- 95% of non-sensitive election materials had been distributed to states;
- deployment was expected by 15 December, potentially extending to 20 December;
- approximately 1.4 million ad hoc workers were planned.

These remain attributed statements. The article does not supply the revised milestone register, funding release warrants, distribution inventory or a case-by-case docket list. Do not turn them into an independently verified readiness score.

Source (Premium Times, 7 Dec 2026): https://www.premiumtimesng.com/news/top-news/930670-2027-politics-watch-from-over-60-pending-court-cases-to-2363-voter-cards-found-in-lagos.html

### 1.2 NDLEA recovery of 2,363 PVCs — agency statement; provenance unresolved

NDLEA's official statement dated 6 December says 2,363 PVCs were recovered during a search at Bogije, Ibeju-Lekki, Lagos, on 3 December. It does not establish the cards' authenticity, registered owners, chain of custody or how they came to be at the address. No connection to the separately reported theft of voter cards in Bauchi is established.

Do not infer vote manipulation, organised political wrongdoing or guilt from the recovery alone. The correct research lead is to seek INEC reconciliation of card serials/status, NDLEA case documentation, ownership/collection records and any court filings.

Primary source (NDLEA, 6 Dec 2026): https://www.ndlea.gov.ng/blog/ndlea-intercepts-meth-concealed-in-fufu-arrests-ghanaian-others-over-cocaine-skunk

Corroborating report (Premium Times, 7 Dec 2026): https://www.premiumtimesng.com/news/top-news/930670-2027-politics-watch-from-over-60-pending-court-cases-to-2363-voter-cards-found-in-lagos.html

### 1.3 SDP presidential nomination dispute — legal status unresolved

Premium Times' 7 December roundup says the Federal High Court's 1 December ruling ordered INEC to process the nomination in a 25 May letter submitted by the Shehu Gabam-led faction, naming Abimbola Akeem Atanda. It also reports that Adewole Adebayo denied being disqualified and continues campaigning, while rival factions dispute party authority and the effect of earlier court decisions.

Do not replace the INEC baseline candidate entry or mark either claimant finally recognised without the certified 1 December judgment, the cited 16 September Supreme Court decision, notices of appeal/stay and INEC's subsequent written action.

Source (Premium Times, 7 Dec 2026): https://www.premiumtimesng.com/news/top-news/930670-2027-politics-watch-from-over-60-pending-court-cases-to-2363-voter-cards-found-in-lagos.html

### 1.4 NDC manifesto — attributed party explanation

Premium Times reported on 6 December that NDC spokesperson Osa Director said the manifesto was ready but the party was withholding public release because it feared competitors would appropriate its proposals. This is an attributed party explanation, not independent confirmation that a final manifesto document exists or that all proposals are settled. Sabi should not score or compare the ticket against an unpublished manifesto.

Source (Premium Times, 6 Dec 2026): https://www.premiumtimesng.com/news/top-news/930544-2027-real-reason-we-wont-release-peter-obis-manifesto-yet-ndc.html

### 1.5 HURIWA survey — private poll-source lead only

The Guardian reported on 4 December that HURIWA described a three-day survey of 19,500 respondents across the six geopolitical zones, reporting 96% distrust in INEC and 80% fear of electoral violence. The accessible report does not establish a probability sampling frame, recruitment method, questionnaire, fieldwork dates, response rate, weighting or sponsor details. It is not admitted as a national representative poll and must not be blended with CAPPA, Afrobarometer, Yiaga or vote-intention measures.

Source (Guardian, 4 Dec 2026): https://guardian.ng/politics/2027-polls-96-distrust-inec-80-fear-violence-says-huriwa-survey/

### 1.6 Election timetable and PVC collection

INEC's press index still lists the 6 December PVC collection notice: ward collection 7–13 December, 9:00 a.m.–3:00 p.m.; LGA and FCT Area Council collection 14–31 December, excluding public holidays. INEC's calendar continues to list 16 January 2027 for presidential/National Assembly and 6 February 2027 for governorship/State Assembly elections.

INEC press index: https://www.inecnigeria.org/press
INEC calendar: https://inecnigeria.org/elections/calendar/

## 2. Repository audit and code observations

The current PR branch contains 95 tracked blobs at the inspected head. Key inspected areas included:
- poll schema, records and poll page;
- presidential candidate source JSON, candidate and party pages;
- candidate and officeholder media maps;
- claim spotlight, research seeds, approved fact-check seeds and claim API;
- score engine, score methodology, public records and tenure evidence;
- election, voter-guide, Sabi Live, newsroom, parties and integrity-impact pages;
- Firestore data access and public API routes.

### Confirmed data-quality observations

1. **Sabi Live stale timeline:** the 28 November mock accreditation entry remained labelled as upcoming; last desk check was 26 November. Corrected in this pass.
2. **Candidate/officeholder portraits:** the previous 6/18 presidential and 21/38 officeholder map counts remain the last recorded mapping inventory. They are not visual identity/license verification. This pass did not inspect every image byte, redirect, source page or current license.
3. **Polling:** the existing poll records continue to separate party preference, candidate favourability, turnout confidence, election confidence and candidate vote intention. No newly surfaced source in this pass met the entry standard for a national probability-sample final-ballot candidate vote-intention estimate. The HURIWA report remains an unverified-methodology lead.
4. **Claims:** claim fingerprinting, similarity logic and starter research payloads were inspected. The public/repository payload can be reviewed, but the private Firestore claim queue, fingerprint index and reader submissions were not accessible. Archive-wide private duplicate detection is not complete.
5. **Scores:** score engine and public-record methodology were inspected. No complete recalculation was run across all officeholders, and no score was changed. Source vintage, tenure and evidence coverage still require record-by-record validation.
6. **Firestore read-path concern:** `src/lib/data.ts` contains read functions that can seed missing candidate/article/fact-check documents. This was previously identified and remains unchanged. Do not execute production read routes as if they were side-effect-free until this is reviewed.
7. **Candidate legal status:** INEC's 31 October list remains the official captured baseline visible in the repository. Later litigation, including SDP disputes, requires a separate status layer and certified court documents; no candidate record was changed here.
8. **Other content domains:** state budgets, procurement, projects, security coverage, all 36 governors' dossiers, all National Assembly candidates, all public pages and every external link were not exhaustively re-verified in this pass.

## 3. User-facing implementation

Updated `src/app/live/page.tsx` on the existing feature branch:
- corrected the 28 November mock-accreditation entry from upcoming to held/completed;
- added the 6 December PVC collection notice;
- added NDLEA's 2,363-PVC recovery with provenance caveats;
- added the 7 December INEC readiness remarks with explicit attribution and limitations;
- changed the visible last desk check to 7 December 2026;
- clarified that agency statements and reported official remarks are not independent audits.

These updates are directly rendered by the Sabi Live page; they are not unused seed data.

## 4. Domain-by-domain coverage matrix

| Domain | Status this pass | Changed? | Limitations / outstanding |
|---|---|---:|---|
| Sabi Check claims, verdicts, evidence and impact | Repository modules inspected; new PVC and election-recruitment leads considered | No verdict | Private queue unavailable; no complete exact/semantic dedupe |
| Polls and categories | Poll schema/data/page reviewed; HURIWA source checked as a lead | No poll admitted | HURIWA methodology and full report unavailable; no complete archive-wide audit |
| Candidate/officeholder dossiers | Candidate JSON, presidential and governor roster modules inspected | No dossier status change | Not every candidate or officeholder source refreshed |
| Party/ticket/manifesto/legal status | INEC list and SDP dispute reviewed | Research only | Certified judgment, appeals and INEC follow-up needed |
| Portraits and image rights | Media maps inspected | No image changes | Mapping presence is not visual identity, URL or license validation |
| Scores and indicators | Score engine, methodology, public-record and tenure modules inspected | No score changes | No all-record recalculation or input audit |
| INEC/election/BVAS/IReV/results | Official INEC press index/calendar and fresh reporting checked | Sabi Live updated | Revised milestone evidence and BVAS/IReV technical logs unavailable |
| Current affairs, law, courts, security | Targeted 7 Dec election/court/security developments reviewed | Sabi Live updated | Not a comprehensive national/state news sweep |
| Budgets/public finance/projects/procurement | Prior budget records retained; no new appropriation execution evidence verified | No | State-level budgets, warrants, procurement and delivery not audited |
| Other modules/pages/UI | 95-file tree; selected pages and modules inspected | Sabi Live updated | No complete page-by-page link, orphan-record or browser audit |
| Data connected to UI | Sabi Live import/render path checked | Yes | No deployed/browser confirmation |

## 5. Validation and PR

- Updated file: `src/app/live/page.tsx`.
- Evidence report: this file.
- Existing PR: https://github.com/okleochat/sabi/pull/23
- Feature branch: `research/full-platform-2026-12-03`.
- No direct push to `main`, merge, deployment or production Firestore write/read.
- Prior head `278756f` has a GitHub Actions “Sabi build validation” pull-request run #335 with conclusion `success`. The workflow builds both repository root and `src`; this is a successful prior-head build, not validation of the new commit. Recheck Actions on the new head before claiming build success.
- The workflow grants `contents: write` and may commit/push lockfiles when changed. Review that automation's branch-write behavior separately; this run did not invoke it manually.

## 6. Unresolved requests and blockers

- Certified SDP judgment, appeals/stay and INEC action.
- Revised INEC milestone schedule, funding release evidence and election-material distribution inventory.
- INEC/NDLEA reconciliation of recovered PVC serials, owners and status; no presumption of wrongdoing.
- Full HURIWA methodology/report and pollster/sponsor response.
- Complete private Firestore export/read-only access for claims, published records and candidate data.
- Full candidate/officeholder portrait inventory and image-rights verification.
- Reproducible score-input and tenure audit.
- State budgets, procurement and public-project primary records.
- Successful workflow/build validation for the new head and browser checks.

Editorial disposition: research leads remain private. No public Sabi fact-check verdict, poll result, candidate legal status, portrait replacement, score or forecast was created in this pass.

## 7. Additional candidate-status development — Idiat Adebule / Lagos West

A further review of current candidate-status reporting identified a material change after INEC's 31 October candidate list:

- The State House published an official condolence statement on 28 November confirming the death of Senator Idiat Oluranti Adebule, incumbent Lagos West senator and former Lagos Deputy Governor.
- INEC's 31 October Lagos senatorial candidate list names Adebule as the APC Lagos West candidate; that dated list is now stale for this nomination.
- Section 33 of the Electoral Act 2026 (text reproduced in the PLAC-hosted Act) provides that where a nominated candidate dies, the party must hold another primary and submit a replacement within 14 days. Multiple reports calculate 12 December 2026 as the APC deadline following the reported 28 November death.
- The new candidate has not been confirmed in the INEC press index checked on 7 December. Do not insert a speculative successor or treat the original list as a live valid ticket without a replacement-status annotation.
- The vacancy in the current 10th Senate is legally distinct from selecting the APC's candidate for the 11th National Assembly. Do not conflate the current-seat vacancy process with the 2027 nomination.

Primary/official source: State House condolence statement, 28 Nov 2026 — https://statehouse.gov.ng/president-tinubu-mourns-former-lagos-deputy-governor-sen-idiat-adebule/

Official historical candidate-list source: INEC Lagos senatorial list, 31 Oct 2026 — https://www.inecnigeria.org/documents/uploads/2026/10/9b209609-1e9e-428c-ae67-26b2b7973cec-final-list-lagos-senatorial-districts.pdf

Statutory text: Electoral Act 2026, section 33 — https://placng.org/i/wp-content/uploads/2026/12/Electoral-Act-2026-Including-INEC-Regulations-and-Guidelines-for-the-Conduct-of-Elections-2026.pdf

Independent reporting on the 12 Dec deadline: TheCable — https://www.thecable.ng/lagos-west-the-14-day-deadline-the-political-heavyweights-and-race-to-succeed-adebule/ ; Punch — https://punchng.com/adebules-death-how-senate-seat-2027-ticket-will-be-filled/

This is why the 31 October list must remain a historical source snapshot, not a live guarantee of each nominee's current status. Sabi Live now includes the dated death notice and the statutory replacement-process caveat. The underlying candidate dataset was not edited in this pass because its all-state candidate schema and the subsequent INEC replacement notice were not verified; the legal-status change remains explicitly pending confirmation.

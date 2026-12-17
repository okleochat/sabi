# Sabi Politics — 17 December 2026 evening maintenance

**Research cutoff:** 17 December 2026, 20:42 WAT  
**Repository:** okleochat/sabi  
**Feature branch:** maintenance/full-platform-2026-12-08-evening  
**PR:** #24 (open, draft; no merge or production deployment)

## Executive summary

This was a targeted source and repository reconciliation, not a completed exhaustive audit. One new public-finance record was added to the UI: the December FAAC distribution of November 2026 federation revenue. The voter-register story was rechecked against an INEC-attributed public broadcaster report and independent outlets. The primary certified register document and its detailed tables were not fetched directly.

## 1. Election register: correction and unresolved arithmetic

INEC's press index, checked 17 December, continues to display the 13 December notice of invalidated records, but the accessible index does not itself expose the certified final register or its detailed statistical tables:
https://www.inecnigeria.org/press

Radio Nigeria's 15 December report attributes to INEC Chairman Joash Amupitan a final register of **100,679,324** and **4,026,443** invalid registrations removed. It gives the initial register as 103,428,715, and says the removal comprised 2,416,910 historic records (2011–2023) and 1,608,660 recent CVR records:
https://radionigeria.frcn.gov.ng/news/inec-releases-final-voters-register-puts-eligible-voters-at-100-7-million

The two component figures sum to **4,025,570**, which is **873 fewer** than the stated total removed. The final male/female counts in the same report (48,576,523 + 52,102,801) do sum to 100,679,324. The 873 difference is preserved as a source-level arithmetic query; it is not silently allocated to a category.

Punch independently reports 100,679,324 and 4,026,443:
https://punchng.com/2027-inec-presents-verified-register-of-100-6-million-voters-to-parties/

BusinessDay also reports the same totals:
https://businessday.ng/politics/article/inec-certifies-100-68m-voters-for-2027-polls-removes-4-03m-records/

Channels' previously noted conflicting removal figure and age-band arithmetic remain a source-quality discrepancy. The newly found Radio Nigeria report provides a plausible attributed breakdown, but does not eliminate the 873 component mismatch. Sabi's existing timeline wording is retained as attributed reporting pending direct inspection of the certified register and tables.

## 2. New public-finance record: November FAAC allocation

The Federal Ministry of Information and National Orientation published on **16 December 2026** that the December FAAC meeting distributed **₦2.321tn** to the three tiers from **₦3.629tn** gross November federation revenue. Its communiqué figures:
- Federal Government: ₦806.489bn
- States: ₦740.855bn
- Local governments: ₦521.974bn
- 13% derivation: ₦251.824bn
- VAT available: ₦717.494bn, down ₦94.952bn from the preceding month.

Primary government release:
https://fmino.gov.ng/fg-states-lgcs-share-n2-321-trillion-from-a-gross-total-of-n3-629-trillion-for-november-2026/

The allocations are official reported distributions, not proof of the date each tier received cash, how it was spent, or service-delivery outcomes. No officeholder score was inferred.

## 3. Federal appropriation status rechecked

The State House release of 16 December confirms assent to the revised 2026 Appropriation (Repeal and Enactment) Bill, authorising ₦66.45tn for the fiscal year ending 31 March 2027. Its component allocations are ₦4.9tn statutory transfers, ₦20.2tn debt service, ₦15.7tn recurrent non-debt and ₦25.4tn capital:
https://statehouse.gov.ng/president-tinubu-assents-to-appropriation-repeal-and-enactment-bill-2026/

A separate 17 December Guardian report notes falling FAAC proceeds:
https://guardian.ng/news/tinubu-signs-n66-45-trillion-amended-budget-as-faac-revenue-slips/

Appropriation, federation allocation, actual federal cash release, actual expenditure and completed project delivery remain distinct measures. No expenditure or delivery claim is inferred from the budget.

## 4. Other domains rechecked and dispositions

- **INEC timetable and press index:** rechecked. INEC's index still exposes the 13 December invalidated-record notice and 10 December observer list. The official election timetable PDF remains linked at https://www.inecnigeria.org/wp-content/uploads/2027-GENERAL-ELECTION-TIMETABLE.pdf. No timetable change established in this pass.
- **Poll catalogue and poll registry:** repository records and catalogue date were inspected. No new qualifying national probability-sample candidate vote-intention poll was verified today. No poll values or average changed. The OpenPolls catalogue source-vintage date remains 15 November 2026; Sabi's separate review cutoff is 17 December. Existing SBM, Yiaga and Afrobarometer caveats are not re-certified by this targeted check.
- **Candidate and officeholder dossiers, party/ticket/legal status:** no dossier changed. No comprehensive current docket/INEC candidate-list reconciliation was performed.
- **Portraits:** candidate-media and politician-media inventory files are present in the repository tree, but this pass did not visually inspect every asset, validate every identity, fetch every URL, or establish each credit/licence. No portrait is certified.
- **Scores and indicators:** score-engine/methodology files exist in the repository. No all-record recomputation, formula test suite, tenure alignment audit or source-vintage audit was run. No score changed.
- **Sabi Check:** claim discovery, research-update and fact-check payload files exist in the repository. No exhaustive claim-by-claim evidence refresh, public-archive deduplication or private queue review was completed. No new verdict was published.
- **Current affairs, courts, security, laws:** targeted election and fiscal-source review only; no exhaustive national/state current-affairs or certified-court-record sweep.
- **Budgets, debt, procurement, projects and manifesto delivery:** federal revised appropriation and FAAC release checked; state-wide budgets, debt stocks, contract awards, payments, project completion and promise-to-outcome evidence were not exhaustively rechecked.
- **Other UI routes/modules:** recursive repository tree was inspected and includes Live, Polls, Sabi Check, candidates, parties, news, issue briefs, voter guide, integrity/impact and studio routes. This pass did not test every route or trace every data-loading path. The existing read-path/Firestore seeding risk noted in prior desk reports remains unverified.
- **Private Firestore:** no authorised read-only connection or explicit export was available. No private records are represented as checked.

## 5. Code changes consumed by UI

- `src/app/live/page.tsx`: added the 16 December FAAC distribution entry with source link and explicit distinction between allocation and spending; advanced visible desk-check date to 17 December.
- `src/data/polling-data.ts`: advanced Sabi research cutoff to 17 December while preserving the OpenPolls catalogue's own 15 November source-vintage date.
- `src/app/polls/page.tsx`: advanced visible polling desk-check date and descriptive as-of date to 17 December. Existing no-average eligibility gates remain unchanged.

These are direct imports in the existing Live/Polling pages, not orphan seed-only additions.

## 6. Domain coverage matrix

| Domain | Checked this pass | Changed | Explicit limitation |
|---|---|---|---|
| Sabi Check claims, verdicts, evidence, responses, impact labels, deduplication | Repository inventory only | No | No full archive or private queue export; no claim-level re-verification |
| Polls/categories/methodology/sponsor/sample/question/fieldwork | Registry and catalogue spot-check | Review date only | No exhaustive survey-by-survey revalidation; no new qualifying poll |
| Poll calculations/averages | Eligibility code inspected | No | No automated numerical test run; no new average |
| Candidate/officeholder dossiers, tickets, running mates, manifestos | Repository tree and targeted INEC index | No | Full roster and legal-docket reconciliation not done |
| Candidate and officeholder portraits | Inventory files located | No | No exhaustive visual identity, URL, credit or licence verification |
| Indicators, scores, formulas, tenure, benchmarks | Relevant code files located | No | No full input/output recomputation or formula test |
| INEC/election/register/BVAS/IReV/results | INEC press index and timetable; register reports triangulated | Live register wording unchanged | Certified register/tables not directly retrieved; BVAS/IReV not audited |
| Current affairs/policy/laws/courts/security | Targeted election/fiscal leads | No new claim/verdict | Not a full national or state sweep |
| Federal/state budgets, debt, public finance | State House appropriation and FAAC release; Guardian cross-check | FAAC Live entry | No all-state budget/debt, cash-release or expenditure audit |
| Projects/procurement/manifesto delivery | Not exhaustively checked | No | Contract, payment, completion and outcome evidence outstanding |
| Other routes/modules and data-to-UI | Recursive tree; changed Live/Polls imports checked | Live/Polls updates | No every-route/browser/API/data-loader test |
| Private Firestore | Not accessible | No | Authorised read-only export required |

## 7. Validation and PR

The prior PR head was read from GitHub as `c5f535a32cd5faa17afd0c8a453a9e5b9fab5a7d`, despite earlier desk messages describing later SHAs. The PR metadata returned that head and showed PR #24 open, draft, unmerged and mergeable at the time of retrieval. This report does not treat earlier unverified SHA/count statements as facts.

The Live page, polling registry and polling page were updated on the existing feature branch. A research report was added. GitHub Actions must be checked against the final report commit; successful older runs do not validate this head. No browser test or production deployment was performed.

No main-branch write, merge, production Firestore write or deployment was made.

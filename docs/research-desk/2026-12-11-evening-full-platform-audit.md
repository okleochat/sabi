# Sabi Politics — 11 December 2026 evening maintenance report

Research cutoff: 11 December 2026, 20:08 WAT.

## Executive summary

This pass checked the actual open PR #24, read the current feature-branch Sabi Live page and SBM polling addendum, rechecked the current INEC candidate index/calendar, and inspected primary-source material published or updated since the previous desk report.

The most consequential correction is to the SBM Wave 3 record: the original PDF is available and materially improves the methodology description. The earlier addendum incorrectly said interview mode was not stated and did not include the report's own sample-profile warnings. The UI-connected addendum has now been corrected. No new public timeline item was added because no additional 11 December election development met the evidence threshold in this pass.

No main-branch write, merge, production Firestore write or deployment was performed.

## 1. Polling: original SBM Wave 3 methodology correction

Original report (9 December 2026):
https://www.sbmintel.com/wp-content/uploads/2026/12/202612_VST-Wave-3.pdf

The original report states:
- 1,144 responses were collected across 14 states between 21 and 29 November; the final responses were entered early on 30 November.
- Nine respondents said they were not registered and were excluded, leaving 1,135 registered-voter responses.
- All interviews were face to face. In Rivers and Cross River, poor mobile-data coverage meant responses were recorded on paper and entered later.
- The report repeatedly calls the 1,135 analytical sample unweighted, says it was not adjusted to match the electorate by state, age, gender, education or another parameter, and says it was not benchmarked against INEC registration data or historical turnout.
- The profile is skewed: 58.9% male, 82.3% urban, and 48.8% with a university degree or postgraduate qualification (73.5% including OND/polytechnic/NCE). The report itself flags that these skews may affect findings.
- The report gives a design-adjusted national margin of error of ±2.9 points at 95% confidence, assuming maximum variance. This is difficult to reconcile with the repeated statement that the sample is unweighted and not population-adjusted. The inconsistency is preserved as an unresolved methodological issue; the margin is not presented as a conventional probability-sample guarantee.
- The national presidential table gives Obi 49.1%, Atiku 21.8%, Tinubu 17.3%, other 5.7%, unsure 2.4%, and no vote 1.9%. These total 98.2%, leaving 1.8 percentage points unexplained. No normalisation or imputation is performed.
- The report explicitly says the data describe the interviewed respondents, not the Nigerian electorate, and are not a forecast.

The earlier addendum's statements that interview mode and the original report were unavailable are superseded. The exact question wording is still not reproduced in the accessible report table; no verbatim question is invented. The report says SBM undertakes commissioned research but does not name an external commissioning client; no external sponsor is inferred.

**Repository change:** updated `src/data/polling-addenda-2026-12-09.ts`. The record remains `probabilitySample:false`, `nationalScope:false`, and `eligibleForCandidateAverage:false`; the Polling Desk imports and renders the addendum. This correction does not alter any candidate average or forecast.

## 2. Election and candidate-status recheck

- INEC's 2027 General Elections Update page still displays five official candidate-list publications dated 31 October 2026: presidential, senatorial, House of Representatives, governorship and State Houses of Assembly. No later consolidated list was visible on the page checked: https://www.inecnigeria.org/elections/2027-general-elections-update
- INEC's calendar currently lists presidential/National Assembly elections for 16 January 2027 and governorship/State Assembly elections for 6 February 2027: https://www.inecnigeria.org/elections/calendar/
- INEC's press page still surfaces the 23 November mock-accreditation polling-unit notice and 17 November mock-accreditation announcement: https://www.inecnigeria.org/press
- These page-level checks do not establish that every individual candidate's litigation, substitution, party ticket or running-mate status is unchanged. The Adebule/Lagos West matter remains a specific unresolved candidate record pending primary outcome and subsequent INEC publication.
- No BVAS/IReV results dataset or comprehensive polling-unit operational dataset was independently audited in this pass.

## 3. Public finance and debt: primary source vintage checked

### DMO public debt, 30 June 2026

The Debt Management Office's published portfolio records total public debt of **₦166.78848019 trillion** at 30 June 2026:
- External: ₦75.19804627tn (45.09%)
- Domestic: ₦91.59043392tn (54.91%)
- FGN component: ₦152.77350960tn (sum of the published FGN external and domestic amounts)
- States and FCT: ₦14.01497059tn (sum of the published subnational external and domestic amounts)

Source: https://dmo.gov.ng/total-public-debts/6080-nigeria-s-total-public-debt-as-at-june-30-2026/file

The CBN Q2 2026 Economic Report independently repeats ₦166.79tn and 31.78% of GDP at end-June 2026: https://www.cbn.gov.ng/Out/2026/RSD/Second%20Quarter%202026%20Economic%20Report.pdf

These are June-vintage stocks, not December debt or a current debt-service measure. The DMO table's conversion uses the CBN official exchange rate of ₦1,379.1842/US$ at 30 June 2026.

### Federal Ministry of Finance economic update, 7 December 2026

The Ministry's presentation reports:
- Jan–Oct statutory revenue ₦26.14tn against a ₦46.87tn target (44% below target, using the Ministry's stated figures).
- Revised 2026 budget framework of ₦66.46tn, down from ₦68.32tn.
- A stated ₦20.29tn debt-service provision (30.5% of the revised budget).
- 2026 MDA capital releases capped at 30%, with 70% rolled into 2027 to 31 March 2027.
- Q3 2026 real GDP growth of 4.99%, attributed to NBS GDP reports.

Source: https://www.finance.gov.ng/Nigeria%20Economic%20Update_HMFCME_7%20Dec%202026.pdf

These are Ministry-published figures and presentation claims. The revenue gap calculation is approximately 44.2%: (46.87−26.14)/46.87. The reported 30.5% debt-service share is a budget-framework ratio, not actual cash debt service as a share of collected revenue. Capital release/rollover claims require Budget Office/MDA warrant and payment records for independent execution verification. No governor, minister or government performance score was recalculated from these aggregates.

## 4. Current affairs and legal material

The 10 December Amnesty International report and Reuters account on election-related violence remain material and are retained in Sabi Live with attribution and the distinction between human-rights findings, allegations and judicial determinations:
- Amnesty Nigeria, 10 December: https://www.amnesty.org.ng/2026/12/10/2027-elections-authorities-failing-to-take-measures-to-prevent-gross-violations/
- Reuters, 10 December: https://www.reuters.com/world/africa/nigeria-failing-stem-election-related-violence-ahead-2027-vote-amnesty-says-2026-12-10/

No fresh 11 December development was sufficiently verified to warrant another Sabi Live timeline item. The previously added state-police constitutional amendment remains a reported development; the signed instrument, commencement and implementation framework were not independently obtained in this pass. It must not be described as operational state policing.

## 5. Repository and PR

Repository: https://github.com/okleochat/sabi
Existing PR #24: https://github.com/okleochat/sabi/pull/24
Feature branch: `maintenance/full-platform-2026-12-08-evening`

Updated file:
- `src/data/polling-addenda-2026-12-09.ts` — corrected original-report methodology, sample profile, face-to-face mode, sample-size flow and margin-of-error caveat. The existing UI import remains the consumer.

This pass did not modify Sabi Live, candidate dossiers, portraits, claim verdicts, score inputs or production data.

## 6. Domain-by-domain coverage matrix

| Domain | Status | Findings / changes / no-change scope |
|---|---|---|
| Sabi Check claims, evidence chains, verdicts, impact labels, duplicates | Not exhaustively checked | No new verdict. Private claim queue unavailable; public archive and all payloads were not exhaustively enumerated. |
| Poll categories and methodologies | Checked selectively; changed | Original SBM PDF checked; connected poll addendum corrected. Harmattan, Yiaga and Afrobarometer records were not all re-audited in depth this pass. |
| Candidate dossiers, tickets, manifestos, legal status, running mates | Partial | INEC list index checked; no full individual dossier/manifesto/ticket reconciliation. Lagos West/Adebule successor still unresolved. |
| Officeholder dossiers | Not exhaustive | No all-officeholder roster audit. |
| Candidate/officeholder portraits and rights | Not checked exhaustively | No complete identity, source, credit, license and URL audit. |
| Integrity/impact indicators and formulas | Not recalculated | No full input, benchmark, tenure, category, period or missing-data audit. Missing values remain unavailable, not zero. |
| INEC timetable/candidates/election law | Checked selectively | Current INEC candidate index, press index and calendar checked. No later consolidated candidate list visible on the index. |
| BVAS/IReV/results/registration | Incomplete | No full operational data, results or voter-register reconciliation. |
| Current affairs, policy, laws, courts, security | Partial | Prior Amnesty/Reuters item rechecked; state-police implementation instrument remains outstanding. No comprehensive national court/security sweep. |
| Federal/state budgets, debt, public projects | Updated research | DMO June debt and Finance Ministry 7 Dec update checked. No all-state budget, procurement or project audit. |
| Procurement/service delivery/manifesto outcomes | Not exhaustively checked | No contract-by-contract or promise-to-outcome reconciliation. |
| Other modules/pages and data-to-UI | Partial | Poll addendum path and existing import confirmed; no all-routes UI/data-wiring audit. |
| Private Firestore | Inaccessible | No authorised read-only source or explicit export available. No claim of private-record review. |

## 7. Validation and blockers

- GitHub accepted the polling addendum update on the existing feature branch.
- The change is consumed by the Polling Desk through the existing addendum import; the candidate estimator exclusion flags are unchanged.
- A new commit was created by GitHub for this file update. The exact PR head and corresponding workflow status must be re-read after the write.
- No successful latest-head build/typecheck/test result is claimed until a run associated with the new commit is observed.
- Browser/visual testing was not run.
- No main-branch push, merge, production Firestore write or deployment.

### Outstanding data requests
1. Authorised read-only Firestore export for exhaustive Sabi Check duplicate detection.
2. Complete candidate/officeholder inventory and source/rights metadata for every portrait.
3. Score-input export and reproducible tenure-aligned recalculation.
4. Signed constitutional amendment and implementation/commencement instruments for state police.
5. Case-by-case candidate litigation/substitution outcomes and next INEC consolidated list.
6. Budget Office/OAGF/MDA releases, payment and project-completion data; all-state procurement and budget execution datasets.
7. Full route inventory and latest-head CI/browser validation.

## Editorial decision

The SBM methodology correction is material and has been committed to the connected Polling Desk. Its reported vote-intention figures remain unweighted respondent shares and must not be treated as a national estimate. Public-finance research has been strengthened with the DMO's June debt vintage and the Ministry of Finance's 7 December update, but those figures have not been converted into performance scores.

PR #24 remains open and unmerged. Full-platform maintenance remains incomplete for the reasons itemised above.

# Sabi Politics — 16 December 2026 evening full-platform maintenance report

Cutoff: 16 Dec 2026, 20:48 WAT. PR #24: https://github.com/okleochat/sabi/pull/24

## Verified developments

### Final voter register — reporting now converges, primary document still outstanding
Premium Times (15 Dec) and The Guardian (16 Dec) both report 100,679,324 registered voters and 4,026,443 invalid entries removed:
- https://www.premiumtimesng.com/news/top-news/932621-inec-removes-4m-invalid-voters-total-now-100m-voters.html
- https://guardian.ng/news/election-timetable-inec-rejects-independent-audit-of-100-7m-voters-register/
Channels TV reported 2,749,391 removals and age-band values exceeding its stated total by 970,886:
- https://www.channelstv.com/2026/12/15/inec-presents-final-100-68-million-voter-register-to-political-parties-in-abuja-ahead-of-2027-polls/
Sabi now reports the convergent figures as attributed media reporting and retains the Channels discrepancy. The certified INEC register and primary statistical tables were not retrieved; Sabi does not claim independent verification.

### Revised federal appropriation enacted
The State House primary release dated 16 Dec confirms assent to the Appropriation (Repeal and Enactment) Bill, 2026. Total authorisation ₦66.45tn: statutory transfers ₦4.9tn; debt service ₦20.2tn; recurrent non-debt ₦15.7tn; capital ₦25.4tn. Fiscal year ends 31 March 2027.
Primary: https://statehouse.gov.ng/president-tinubu-assents-to-appropriation-repeal-and-enactment-bill-2026/
Triangulation: https://www.premiumtimesng.com/news/headlines/932960-tinubu-signs-n66-45trn-amended-2026-budget.html and https://www.channelstv.com/2026/12/16/tinubu-signs-amended-2026-appropriation-bill/
Appropriation is authority to spend, not proof of cash releases, expenditure or project completion.

### Ekiti 2027 appropriation enacted
Ekiti State Government confirms Governor Biodun Oyebanji signed the ₦490.7bn 2027 budget on 16 Dec. Government figures: ₦215.06bn capital and ₦275.68bn recurrent. Detailed public breakdown was promised subsequently. No execution or service-delivery outcome is inferred.
Primary: https://www.ekitistate.gov.ng/archives/34150
Independent report: https://www.premiumtimesng.com/regional/ssouth-west/932972-oyebanji-signs-ekiti-n490-7bn-2027-budget-targets-consolidation-of-development-gains.html

### Election logistics MoU
Radio Nigeria Lagos (16 Dec) reports an INEC MoU with NURTW, NARTO and MWUN, with warnings against sabotage, political interference and misconduct. Galaxy TV provides complementary detail. The agreement is a planning measure, not proof of deployment readiness.
- https://radionigerialagos.gov.ng/2027-elections-inec-warns-transport-unions-against-sabotage-political-interference/
- https://www.galaxytvonline.com/news/politics/inec-nurtw-narto-others-sign-election-logistics-deal

### Unresolved legal/political leads
NAN and Guardian report competing claims about an SDP presidential-ticket judgment and party recognition. No candidate dossier is changed pending the certified judgment, suit number, parties, exact orders, appeal/stay status and INEC response:
- https://nannews.ng/nomination-3/
- https://guardian.ng/news/sdp-ticket-dispute-hakeem-demands-inec-recognition-as-party-backs-adebayo/
A report of an ex-INEC official conviction appeared 16 Dec. No Sabi Check verdict or institutional guilt inference is made without the certified judgment and case record:
- https://thesun.ng/court-convicts-ex-inec-official-over-%E2%82%A6163-92m-money-laundering/

## Application changes
- src/app/live/page.tsx: reconciled the voter-register timeline with the convergent reporting and retained the Channels discrepancy; added the 16 Dec federal appropriation, Ekiti budget and INEC logistics MoU. Budget authority is distinguished from execution; logistics agreement from operational readiness. Events render on /live.
- src/app/polls/page.tsx: visible research cutoff advanced to 16 Dec.
- src/data/polling-data.ts: Sabi research cutoff advanced to 16 Dec; OpenPolls catalogue lastUpdated remains 15 Nov 2026. No poll values or eligibility flags changed.

## Domain coverage matrix

| Domain | Disposition | Limitation |
|---|---|---|
| Sabi Check claims/verdicts/evidence/duplicates | Not exhaustive; no verdict changed | Public archive and repository payload dedup incomplete; private queue inaccessible |
| Poll categories/questions/samples/sponsors/fieldwork | Research cutoff advanced; caveats retained | No full record-by-record questionnaire revalidation today |
| Poll calculations/averages | No figures recalculated | Independent tests and final-ballot comparison outstanding; no new qualifying poll |
| Candidate dossiers/parties/tickets/manifestos/running mates/legal status | SDP litigation lead logged only in this report | Certified judgment and complete roster review outstanding; no candidate record changed |
| Officeholder dossiers | Ekiti budget enactment sourced | Full federal/state roster and tenure review outstanding |
| Candidate portraits and rights | Not exhaustively checked; no image changed | Identity, provenance, credit, licence/permission and URL register unavailable |
| Officeholder portraits and rights | Not exhaustively checked; no image changed | Same |
| Indicators/benchmarks/source vintages | No indicator recalculated | Formula, period, benchmark and missingness audit outstanding |
| Integrity/impact/performance scores | No score changed | Person-by-person tenure and evidence recalculation outstanding |
| INEC timetable/final register | Updated attributed figures and discrepancy note | Certified register and primary breakdown not retrieved |
| BVAS/IReV/results | Not exhaustively checked | Technical, deployment, cybersecurity, transmission and audit records outstanding |
| Current affairs/policy/security | Targeted 16 Dec sweep; three developments added | Full state-by-state review incomplete |
| Laws/court proceedings | Targeted leads identified | Certified judgments and docket status not retrieved |
| Federal budget/debt/public finance | Revised appropriation enactment added | Releases, cash execution, audited accounts and project outputs not established |
| State budgets/finance | Ekiti 2027 enactment added | All-state appropriation, debt, releases and outturn not audited |
| Procurement/projects/manifesto delivery | No project score changed | Contracts, payments, site verification and outcomes outstanding |
| Other modules/routes/URLs/orphans | Not exhaustive | Full route inventory and data-to-UI trace incomplete |
| UI integration | Existing /live and /polls paths changed | Latest build, browser and all-route checks pending |
| Private Firestore | Inaccessible | No authorised read-only connector or explicit export |

## No-change decisions
No new poll, candidate-vote average, win probability, Sabi Check verdict, portrait change or integrity/impact score. No budget-to-performance score inferred. These are editorial non-actions, not certifications of existing records.

## Validation and blockers
Updated paths are existing /live events and /polls data/cutoff code. Workflow lookup for prior head 316b22e returned no push run. Latest-head workflow/build/typecheck/browser checks must be confirmed after commits. No main write, merge, production Firestore write or production deployment. PR #24 remains draft/open.

Blockers: certified INEC register not retrieved; SDP certified judgment absent; private Firestore export absent; exhaustive claim dedup, portraits/rights, score recalculation, state procurement and full route audit incomplete.
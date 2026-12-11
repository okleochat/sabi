# Sabi Politics — 10 December 2026 evening maintenance report

Research cutoff: 10 December 2026, 20:40 WAT.

## Executive summary

This pass checked the current open PR and its actual branch contents, rechecked fresh election/security/polling sources, and updated Sabi Live with two 10 December developments. PR #24 remains open and draft. No merge, main-branch write, production Firestore write or deployment was performed.

## New developments admitted to the public timeline

### Election-related violence and intimidation

Reuters published an account on 10 December of Amnesty International's warning that Nigerian authorities have not adequately stemmed election-related violence and intimidation ahead of the 2027 polls. Amnesty's report describes attacks, threats and weak investigations. This is an attributed human-rights assessment, not a judicial finding and not proof of responsibility by any named person. Reuters says police indicated alleged offences would be investigated; the Presidency and ruling party had not immediately commented at publication.

Source: https://www.reuters.com/world/africa/nigeria-failing-stem-election-related-violence-ahead-2027-vote-amnesty-says-2026-12-10/

### INEC's assurance of impartiality and conclusive elections

The Nation reported on 10 December that INEC Chairman Joash Amupitan said the Commission had no preferred candidate and intended to deliver credible, inclusive and conclusive polls. This is an attributed institutional assurance, not independent evidence of performance.

Source: https://thenationonlineng.net/no-room-for-inconclusive-elections-says-inec-chair/

### State police constitutional amendment

Premium Times reported on 9 December that President Bola Tinubu signed the constitutional amendment enabling states to establish police services. The constitutional change must not be confused with operational commencement: implementation legislation, institutional safeguards, funding and state-level processes remain distinct. The signed instrument and commencement details were not independently obtained in this pass.

Source: https://www.premiumtimesng.com/news/headlines/931294-2027-politics-watch-14-days-to-draft-a-policing-bill-two-subsidy-pledges-fresh-calls-to-audit-inec.html

## Polling source recheck: SBM Wave 3 original PDF located

The original SBM Wave 3 PDF is now discoverable:
https://www.sbmintel.com/wp-content/uploads/2026/12/202612_VST-Wave-3.pdf

Its page 21 labels the presidential-race table as 1,135 unweighted responses and explicitly says the figures are not a forecast. The national row gives Obi 49.1, Atiku 21.8, Tinubu 17.3, other 5.7, unsure 2.4 and no vote 1.9. These total 98.2%, so the unexplained 1.8 percentage-point residual remains; it must not be normalised or imputed. The table also exposes geographic and demographic subgroups, but subgroup estimates should not be presented as population-representative without the sampling/recruitment detail and weighting evidence.

The prior 9 December secondary-source-only description should be upgraded to note that the original report PDF is now available. The sample remains explicitly unweighted and not a national estimate; no candidate average, prediction or probability is warranted.

Source: https://www.sbmintel.com/wp-content/uploads/2026/12/202612_VST-Wave-3.pdf

## Other source checks

- INEC's candidate-update index still lists five official list publications dated 31 October 2026; no later consolidated candidate list was visible in the page checked: https://www.inecnigeria.org/elections/2027-general-elections-update
- INEC's calendar lists 16 January 2027 for presidential/National Assembly elections and 6 February 2027 for governorship/State Assembly elections: https://www.inecnigeria.org/elections/calendar/
- Harmattan's current research archive now presents the November 2026 *Before the Count* survey as a face-to-face survey of 1,000 registered voters in 12 states, two per geopolitical zone, with September–November fieldwork. It calls this a snapshot of sampled states, not a national estimate or forecast. The full downloadable report/questionnaire was not independently parsed in this run: https://www.harmattanintelligence.com/research
- Afrobarometer's 11 November release still has a material fieldwork-vintage conflict: publication in November 2026 but Nigeria sample/methodology text tied to Round 10 fieldwork in June–July 2024. Preserve as unresolved rather than treating it as fresh 2026 fieldwork: https://www.afrobarometer.org/articles/nigerians-doubt-electoral-fairness-ahead-of-2027-polls-expect-widespread-abuses-latest-afrobarometer-survey-shows/
- Yiaga NVIS 3.0 remains a distinct September 2026 mixed-mode survey, not candidate vote intention: https://nvis.yiaga.org/
- No new representative national candidate-vote poll meeting Sabi's inclusion criteria was established in this pass.

## Repository changes

- Updated `src/app/live/page.tsx`: added the 9 December state-police amendment report and 10 December Amnesty/Reuters election-violence report and INEC impartiality assurance. The wording distinguishes official statements, reported claims and human-rights assessments; it does not assign criminal guilt or treat an assurance as an audited outcome. Updated desk-check date to 10 December.
- Added this report at `docs/research-desk/2026-12-10-evening-full-platform-audit.md`.
- The SBM Wave 3 original PDF is now linked in the research report; the existing 9 December polling addendum remains in the UI. No unsupported change to the candidate estimator was made.

## Domain coverage matrix

| Domain | Status | Specific result / limitation |
|---|---|---|
| Sabi Check claims, verdicts, evidence and duplicates | Partial / not changed | Public claim records were not exhaustively enumerated; private Firestore queue unavailable. No new verdict. |
| Polls and methodology | Source recheck | SBM original PDF located and table checked; 98.2% total remains unexplained. Harmattan archive rechecked; full report not parsed. No average or forecast. |
| Candidate dossiers and tickets | Partial | INEC index rechecked; individual court/substitution outcomes not exhaustively checked. |
| Officeholder dossiers | Incomplete | No complete roster reconciliation. |
| Portraits and image rights | Incomplete | No every-person identity, source, credit, license and URL audit performed. |
| Integrity/impact scores | Incomplete | No full formula, source-input, benchmark, reporting-period or tenure recalculation. |
| Election administration | Targeted | INEC candidate index, election calendar and current statements checked; BVAS/IReV operational data not fully audited. |
| Current affairs, laws, courts, security | Targeted | Added Amnesty/Reuters violence assessment, INEC assurance and state-police amendment report. No full national policy/court/security sweep. |
| Federal/state budgets, debt, projects, procurement | Incomplete | Earlier budget references remain; no comprehensive new execution, debt, procurement or project-delivery audit. |
| Other modules and user-facing pages | Partial | Sabi Live changed; other routes/modules not exhaustively enumerated or visually tested. |
| UI data connection | Verified for change | New items are directly rendered from the Sabi Live events array. |
| Private Firestore | Inaccessible | No authorised read-only source or explicit export available. No private records described as checked. |

## Validation and PR

- Repository: https://github.com/okleochat/sabi
- Existing PR: #24, open and draft: https://github.com/okleochat/sabi/pull/24
- Feature branch: `maintenance/full-platform-2026-12-08-evening`
- Previous head reported in PR discussion: `e593ead5d0581d85820f5fa27e129e1a56140dc9`
- This pass updates the existing PR branch; exact new head is the commit returned by GitHub after the file writes.
- Build, typecheck, tests and browser visual checks for the new head remain pending until a corresponding workflow run is observed. Prior CI success does not validate these changes.
- No direct main push, merge, production Firestore write or deployment.

## Unresolved requests

- Full authorised Firestore export for Sabi Check duplicate detection.
- Complete candidate/officeholder portrait inventory and documented image rights.
- Reproducible score input export and per-officeholder tenure-aligned recalculation.
- Full Harmattan report and questionnaire.
- Clarification of Afrobarometer's Round 10 / November 2026 publication conflict.
- Signed constitutional amendment text and implementation/commencement documentation for state police.
- INEC source documents and case-by-case status updates for candidate litigation/substitutions.
- Federal revised appropriation assent, release and implementation records; state budget execution and procurement datasets.
- Latest-head build/typecheck and browser tests.

# Sabi full-platform research and data audit — 30 November 2026

**Run:** Immediate execution of the Sabi Daily Research Desk after the scheduled 08:00 Africa/Lagos run had passed  
**Repository:** `okleochat/sabi`  
**Base:** `main` after merge of PR #15 (`2b0b0ea5dec99b57075e8a8cb4897522d56a8ab7`)  
**Audit branch:** `audit/full-platform-2026-11-30`  
**Scope:** Full-platform content and data sweep, not a news-only roundup

## Executive summary

This run inspected the principal content and data modules for Sabi Check, polling, candidate and officeholder dossiers, candidate/officeholder portraits, public-record indicators and score methodology, election administration, current affairs, project and fiscal claims, and the route code that connects newsroom seeds to the Firebase-backed editor workflow.

Three data changes were made:
1. Refreshed the President's national macro record with the latest CBN figures: October core inflation (10.78%), composite PMI (53.2), the 23% Monetary Policy Rate retained at the 23–24 November MPC meeting, and gross external reserves of US$54.02bn as at 17 November. Headline and food inflation source attribution now points first to the NBS October CPI catalogue, with the CBN communiqué retained as corroboration.
2. Added a source-linked Sabi Check research seed for the photograph circulated as showing an INEC official outside Chatham House. Reuters identified the man as Tunde Doherty, chair of APC UK's branch, and rated the photo claim miscaptioned. The seed remains `researching`, with no Sabi verdict or public fact-check publication.
3. Added a current-affairs explainer on the same Reuters correction, explicitly distinguishing the specific photograph identification from the separate question of INEC's broader impartiality.

No new qualifying national candidate-vote-intention poll was identified in the checked catalogue/source scan. Existing polling measures remain separate; non-probability online polls and simulated election outputs must not be treated as representative candidate-support polls.

## Domain coverage matrix

| Domain | Checked in this run | Changed in this run | Findings / status |
|---|---|---|---|
| Sabi Check claims and published fact-checks | Yes — reviewed the public/code catalogue, research updates, claim discovery module, starter claim seeds and Studio API route | Yes — one Reuters/Chatham House image-miscaption research seed | Research lead only. No verdict assigned and no public fact-check published. Exact/related duplicate check covered the accessible code catalogue; private Firestore records were not accessible. |
| Polls and public opinion | Yes — reviewed polling schema/catalogue and the research cut-off/source notes; rechecked the OpenPolls index | No | Sabi polling cut-off is 30 Nov 2026; catalogue source was last updated 15 Nov. No newly qualifying national candidate-vote-intention poll was found in this scan. Government approval, turnout intention, election confidence, party affinity, candidate favourability and candidate vote intention remain separate measures. |
| Presidential candidate records and dossiers | Yes — checked the official candidate JSON, candidate dossier evidence and candidate profile rendering | No roster change; prior PR #15 already refreshed dossier entries | INEC's official page still exposes the final presidential list; the site has 18 named tickets. Dossier evidence is not a complete biography/manifesto/legal-status audit of every ticket; continuing work remains required. |
| Governors and other officeholders | Yes — checked the 36-state roster, politician portrait map, officeholder evidence module and integrity-impact profile rendering | No new officeholder dossier in this focused run | The roster contains 36 governors. Dossier coverage, legal-status monitoring and full-term project evidence still need expansion across all officeholders, ministers, legislators and party leaders. |
| Candidate and politician portraits | Yes — compared the official 18-ticket roster and 36-governor roster with the image maps used by the profile routes | No new portrait files added | Candidate portraits: 6/18 mapped; 12 missing. Governor portraits: 20/36 mapped; 16 missing. The maps contain photographer/source/license fields for existing images. Missing portraits are not filled with unverified, misidentified or unlicensed images. |
| Public-performance, integrity and impact data | Yes — reviewed `public-records.ts`, score methodology and profile route | Yes — updated national macro indicators and summary | President: 6/8 categories currently scored provisionally. Governors' available state snapshot method covers cost-of-living/household welfare, economy/jobs, public finance, security, infrastructure and health; education and integrity/commitment delivery remain unscored. The current governor welfare proxy is food insecurity, not a complete cost-of-living series. Snapshot indices are not causal, full-tenure scores. |
| National macroeconomic indicators | Yes — checked public-record indicators against CBN Monetary Policy Communiqué No. 165 and NBS October CPI catalogue | Yes | Added October core inflation 10.78%, PMI 53.2, retained MPR 23%, and Nov 17 reserves US$54.02bn (10.26 months import cover). Updated headline and food CPI primary-source attribution to NBS. |
| INEC, electoral administration and election records | Yes — checked official INEC press index and presidential candidate page/list | No roster change | The INEC press index still showed 23 Nov as its latest release and the updated presidential candidate list dated 31 Oct. Eighteen named presidential candidates remain on the accessible final list; the separate Accord court-order row has no named candidate. The election calendar and mock-exercise records need another check at the next run. |
| Current affairs and explainers | Yes — reviewed current-affairs content module and PR #15 additions | Yes — added Reuters/Chatham House image-correction explainer | Article states what was corrected and avoids treating one miscaptioned photograph as proof of broad institutional impartiality. |
| Budgets, projects, public finance and promises | Partial — checked current public-finance/project articles and claim seeds, plus available state budget/fiscal indicators | No new project record in this run | The NRS collections and Kano Rogo project claims in the merged desk update remain attributed and not independently audited. Project-level contracts, payments, completion certificates, site verification and complete budget execution records remain gaps. |
| Platform-wide data integrity and data-to-UI wiring | Partial — checked key profile routes, current-affairs module, polling module, key data modules and Studio API | Yes — new Reuters explainer/seed and macro indicators are connected to their consuming modules | The checked candidate and integrity-impact pages consume their respective portrait maps; the Studio API seeds claim records only when an authenticated editor opens the newsroom route and only when the document ID is absent. A full repository tree and every route/module were not enumerable through the connected GitHub interface in this run; this is not a claim that every file was inspected. |

## Important image gaps

- Candidate map currently covers `apc`, `adc`, `ndc`, `aac`, `apm` and `sdp` only. The 12 uncovered INEC tickets are AA, ADP, APP, BP, DLA, LP, NDP, NRM, PRP, PDP, YPP and ZLP.
- The governor portrait map covers 20 of 36 states. Missing governor IDs: `alex-otti`, `ahmadu-umar-fintiri`, `umo-eno`, `bala-mohammed`, `bassey-otu`, `monday-okpebholo`, `biodun-oyebanji`, `hope-uzodimma`, `abba-yusuf`, `dikko-radda`, `ahmed-ododo`, `abdullahi-sule`, `ademola-adeleke`, `ahmad-aliyu`, `agbu-kefas` and `dauda-lawal`.
- Do not use a photo merely because it appears in image search or a news article. Add a portrait only when identity is clear and source, credit and reuse terms are documented. Rights for official-government or newspaper photographs need confirmation.

## Methodology and data gaps retained

- The governor cost-of-living/household-welfare proxy uses NDHS food-insecurity measures; it is not a full inflation, transport, healthy-diet cost or real-income series.
- The President's current cost-of-living score is a provisional benchmark snapshot using headline and food inflation; it is not a full affordability or real-income measure.
- Governor security scores use an ACLED/EUAA 2024–25 two-year state snapshot and population denominator. They are not a full-tenure series, a complete death register or civilian-only fatality measure.
- Education/learning is not scored for governors because the comparable tenure-linked learning outcomes are not yet sufficient. Integrity/governance/pledge delivery is not scored from allegations or agency-wide enforcement totals.
- National benchmark scores and state peer-percentile scores are different index families and must not be numerically compared.
- Missing evidence is unavailable, not zero. Do not create scores merely to make the coverage count look complete.

## Private systems and inspection limits

- The connected GitHub repository files and public web sources were inspected. The complete repository tree and every app route could not be exhaustively listed through the available GitHub interface in this run.
- Private Firebase/Firestore collections were not read. The Studio API code shows that editorial seeds are inserted only when an authenticated editor opens the Studio GET route; this run did not call that authenticated route, write Firestore records or verify the contents of the live `claims` or `factchecks` collections.
- A read-only Firestore export or authorized read integration is required to deduplicate against all live queue records and inspect any reader-submitted claims. The code-seed duplicate review does not establish that private queue duplicates are absent.
- No production deployment was performed or verified.

## Sources checked

- CBN, Monetary Policy Communiqué No. 165 (24 Nov 2026): https://www.cbn.gov.ng/Out/2026/CCD/MPC%20Communique%20No%20165%20of%20November%202026.pdf
- NBS, October 2026 CPI report catalogue (16 Nov 2026): https://microdata.nigerianstat.gov.ng/index.php/catalog/154/related-materials
- Reuters Fact Check, “Nigerian ruling party official misidentified as electoral staff” (30 Nov 2026): https://www.reuters.com/fact-check/nigerian-ruling-party-official-misidentified-electoral-staff-2026-11-30/
- Cheta Nwanze eyewitness account (14 Nov 2026): https://chxta1.substack.com/p/what-i-saw-at-chatham-house-vs-what
- INEC updated final presidential candidate list: https://www.inecnigeria.org/press/updated-list-of-candidates-for-2027-presidential-election
- INEC press releases index: https://www.inecnigeria.org/press
- OpenPolls Africa Nigeria poll catalogue: https://openpolls.africa/polls

## Validation and publication controls

- The merged PR #15 build validation passed on its head commit before merge.
- This audit branch's new changes require their own build validation; do not treat PR #15's earlier green check as validation of these new commits.
- Keep new claim lead in research status pending human Sabi editorial review. Do not auto-publish a fact-check.
- Do not merge this follow-up PR or deploy production without separate user authorization.

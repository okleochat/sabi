# Sabi polling desk and estimator methodology

Version: 1.0.0
Research cut-off: 30 November 2026
Election: Nigeria's 2027 presidential election

## Purpose

Sabi's polling desk records public opinion surveys with enough methodological detail for readers to judge what each survey can and cannot tell them. It reports dated measurements, not electoral outcomes. It does not issue candidate endorsements, candidate ratings, a predicted winner or an individual's probability of winning.

The poll tracker keeps these question types separate: presidential candidate vote intention; political-party preference; party affinity/identification; candidate favourability; government approval; turnout intention; election confidence/integrity expectations; and candidate-choice criteria. These questions are related but measure different things. They are not interchangeable and must not be averaged together.

## Current published evidence

The OpenPolls Africa catalogue checked for this release says that, as of 15 November 2026, it had not found a published survey of the 2027 presidential race that both names INEC's final candidate list and describes a random sample of voters. It identifies two SBM Voter Sentiment Tracker waves as party-preference surveys using non-random or undisclosed sampling, not candidate vote shares.

### SBM Voter Sentiment Tracker — Wave 1
- Fieldwork: third week of May 2026; published 11 June 2026.
- Sample: 829; eligible voters approached in public places across eight states and the FCT.
- Mode: face-to-face in markets, schools, viewing centres and hotels.
- Published party preference: NDC 57.4%, APC 11.3%, ADC 10.3%, undecided 11.3%; the remaining 9.7% is not disaggregated in the free summary.
- Limitation: non-probability public-place interviews; no published margin of error; party preference is not named-candidate vote intention; fieldwork predates the final INEC presidential list.

### SBM Voter Sentiment Tracker — Wave 2
- Fieldwork: September 2026; published 21 September 2026.
- Sample: 1,103 respondents in 12 states and the FCT.
- Published party preference: NDC 42.2%, APC 25.5%; the remaining 32.3% is not broken down.
- Limitation: the published summary does not state sampling method, mode or margin of error. The question remains party preference rather than candidate vote intention. It is not pooled with Wave 1.

### SBM candidate favourability (separate from party preference)

The original SBM reports also publish candidate net-favourability measurements. Sabi displays these separately from the party-preference figures above:
- Wave 1, May 2026: Bola Ahmed Tinubu -58.5; Peter Obi +58.3.
- Wave 2, September 2026: Bola Ahmed Tinubu -3.3; Peter Obi +52.8; Rabiu Kwankwaso +1.6; Rotimi Amaechi -27.7.

These are net-favourability scores reported by SBM, not vote shares, candidate vote-intention percentages, or probabilities of winning. Sabi does not rank candidates from them or combine them with party-preference figures. The survey's non-probability/undisclosed sampling limitations continue to apply.

Original reports:
- Wave 1: https://vst.sbmintel.com/2026/06/11/the-sbm-voter-sentiment-tracker-how-nigeria-may-vote/
- Wave 2: https://www.sbmintel.com/2026/09/the-sbm-voter-sentiment-tracker-a-narrower-race/

### Yiaga Africa — National Voting Intentions Survey, Round 3 (NVIS 3.0)
- Fieldwork: September 2026; published 7 October 2026.
- Sample: 2,470 Nigerian adults across all 36 states and the FCT.
- Mode: 2,066 telephone interviews and 404 rural face-to-face interviews.
- Published results include 84% likely/very likely to vote, 47% very likely (within the 84%), 34% confident in INEC, 29% undecided on a presidential candidate, and 44% saying they intend to vote but have not settled on a choice (a separate question).
- Limitation: the 404 rural face-to-face interviews were not randomly selected. The published ±2.1-point margin of error is described as a nominal guide for the combined sample. No national party or candidate vote shares are published.

### Afrobarometer Nigeria Round 10 data — published in 2026, not a new 2026 poll
- News release published 11 November 2026; Nigeria sample 1,600 adult citizens; official Round 10 technical form gives fieldwork as 19 June–17 July 2024.
- The official Nigeria Round 10 summary confirms a nationally representative, random, clustered, stratified, multi-stage area probability sample; face-to-face household interviews; and weighting for individual selection probabilities. The release's Round 11 framing is inconsistent with the 2024 Nigeria fieldwork and no separate 2026 Nigeria Round 11 technical form or microdata was located.
- The release reports 37% expecting the 2027 election to be largely free/fair, 48% expecting it not to be free/fair or to have major problems, 64% likely to vote (48% very likely), 33% feeling close to a political party, and 92% of likely voters saying candidate policies will guide their choice.
- The release/technical form gives a ±2.5-point margin at 95% confidence, but a note on page 4 of the Round 10 summary separately says ±2.0 points. Sabi preserves this internal discrepancy.
- Limitation: these are historical 2024 attitudes published in 2026, not current November 2026 opinion, party preference or candidate vote intention. Party affinity, turnout intention, election confidence and candidate-choice criteria are stored as separate measures.

## 30 November 2026 desk update

No newly published national candidate-vote-intention survey with a verifiable final INEC candidate field and documented probability sample was located in this review. The candidate-support average remains withheld.

The Afrobarometer Nigeria Round 10 record already in this catalogue remains a historical public-mood survey, not a new November 2026 vote-intention poll. Its 2026 release framing and the technical form's June–July 2024 fieldwork dates remain inconsistent; the Round 10 technical form supports the 2024 fieldwork period. The release's reported election-confidence, turnout-intention, party-affinity and candidate-choice-criteria measures remain separate and are not converted into candidate support.

## Entry rules for the national candidate-support average

A survey is eligible only when all of the following are true:
1. It asks respondents which presidential candidate they would vote for and identifies the actual final INEC candidate field.
2. It covers Nigeria nationally and targets eligible voters using a documented probability sample.
3. It publishes fieldwork dates, sample size, population, exact question, sampling frame/design, mode, weighting, sponsor and an accessible release or methodology.
4. It identifies any effective sample size, design effect or published margin of error that allows uncertainty to be assessed.
5. Fieldwork is recent enough to describe the current campaign period; publication date alone does not make old fieldwork current.

Opt-in online polls, open web votes, campaign-run surveys, public-place convenience samples, self-selected panels without documented probability selection and synthetic/modelled ballots are shown separately and excluded from the national average.

## Descriptive average formula

The average is a descriptive summary of qualified poll measurements only. It is not an election forecast.
- Retain the latest qualifying wave from each independent pollster to reduce repeated counting of overlapping releases.
- Use effective sample size where the pollster publishes it; where only a defensible design effect is provided, calculate effective n from it.
- Weight for the current window: square root of effective sample size multiplied by a 30-day half-life recency factor.
- Calculate each candidate's weighted average from candidate shares reported in qualifying polls.
- Do not rescale candidate shares to exclude undecided respondents unless the pollster published that exact method; show undecided and other categories separately.
- Do not calculate a pooled figure until at least three independent pollsters meet all eligibility rules.
- Do not report false precision or a combined margin of error without a defensible treatment of survey design, sample overlap and between-poll differences.

If no poll meets the rules, the interface says that no national candidate-support average is being published and explains why. It may still display non-comparable survey findings individually.

## Daily refresh

The Sabi Daily Research Desk runs on its existing 8 a.m. Africa/Lagos schedule. Its instructions now include a polling sweep every run: new source discovery, methodology audit, poll-entry preparation, and a no-material-update report when no new qualifying evidence exists. Substantive source/data changes should be proposed in a GitHub pull request, not silently merged or deployed.

## Source catalogue and primary references

- OpenPolls Africa, Nigeria 2027 opinion-poll catalogue (last updated 15 November 2026): https://openpolls.africa/polls
- Afrobarometer, 11 November 2026 news release: https://www.afrobarometer.org/articles/nigerians-doubt-electoral-fairness-ahead-of-2027-polls-expect-widespread-abuses-latest-afrobarometer-survey-shows/
- INEC, updated final presidential candidate list (31 October 2026): https://www.inecnigeria.org/press/updated-list-of-candidates-for-2027-presidential-election
- INEC candidate PDF: https://inecnigeria.org/documents/uploads/2026/10/b5af9099-864c-4d5e-924d-e1a2c771c529-final-list-presidential.pdf

Editorial rule: if a source changes its numbers, sample description or methodology, preserve the earlier version and record the correction date. Do not quietly overwrite a result.

## 29 November 2026 desk refresh

No new national presidential candidate-vote-intention poll meeting Sabi's publication rules was located in this scan. No candidate-support average is published.

The latest relevant new-to-this-review source was NOIPolls' October 2026 government-approval tracker, published 13 November 2026. It reports 41% approval, 54% disapproval and 5% neutral/undecided. This is a government-performance measure, not candidate vote intention. The public release does not disclose the wave's exact field dates, sample size, respondent-selection method, mode, weighting, sponsor or margin of error. Sabi already stores the result as a separate government-approval record with those omissions stated; it is not eligible for any candidate-support average.

The Yiaga Africa NVIS 3.0 record remains September 2026 fieldwork, published 7 October. Its 84% likely/very-likely-to-vote finding, 47% very-likely subgroup, 34% detailed-story confidence-in-INEC result and conflicting 29% page callout remain separately labelled and caveated. It is not a candidate vote-intention poll.

The OpenPolls catalogue was last updated 15 November 2026. The current scan found no newer qualified national candidate-vote-intention release. Do not treat the Oxford–Metro open online poll, party-preference trackers, candidate favourability, government approval or turnout-intention surveys as interchangeable with a representative named-candidate vote-intention poll.

Sources checked 29 November 2026:
- NOIPolls, “Governance approval rating plateaus at 41% for 2nd straight month,” published 13 November 2026: https://www.noi-polls.com/post/governance-approval-rating-plateaus-at-41-for-2nd-straight-month
- Yiaga Africa, NVIS 3.0 report page, published 7 October 2026: https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions
- OpenPolls Africa, Nigeria 2027 opinion-poll catalogue, last updated 15 November 2026: https://openpolls.africa/polls


### Excluded: NEIS 28 November 2026 technology simulation

Do not include the Nigeria Election Intelligence System (NEIS) “2027 Public Mock Election Night Simulation” in the poll catalogue, candidate-support average, party-preference tracker or favourability tracker. NEIS said the exercise was a dynamically changing stress test of its own infrastructure and was not an endorsement of any candidate or party. Its website states that NEIS is independent of INEC and that INEC declares official results. INEC's spokesperson, as quoted by PUNCH on 29 November, said neis.ng was not affiliated with or authorised by INEC, that the official mock did not feature real parties or candidates, and that candidate-linked figures attributed to INEC were false and misleading. INEC's official 17 November release describes its 28 November exercise as a mock accreditation and electronic-result-transmission test.

The NEIS figures are simulated platform outputs, not votes cast, a probability sample, a representative opinion poll, candidate vote intention, an official result or a basis for candidate rankings or win probabilities. Do not copy the simulation's candidate leaderboard into Sabi's polling data. The original INEC Sunday statement was not located directly in the Commission's press-release archive in this run; preserve the attribution to INEC spokesperson Adedayo Oketola as reported by PUNCH and retrieve the original statement before publishing a fact-check.

Sources:
- INEC, 28 November mock accreditation announcement: https://inecnigeria.org/press/inec-sets-28th-november-2026-for-nationwide-mock-accreditation-exercise
- PUNCH, INEC disowns neis.ng, 29 November: https://punchng.com/inec-disowns-website-warns-against-fake-mock-election-results/
- NEIS official website and independence disclaimer: https://neis.ng/
- Pen Agency News, NEIS simulation and its stated purpose: https://www.penagencynews.com/obi-leads-neis-mock-presidential-election-simulation/


### 29 November 2026 — post-run source check

No additional nationally representative candidate vote-intention survey was identified in this scan. The OpenPolls Nigeria 2027 catalogue still showed 15 November 2026 as its last update. The latest NOIPolls item located (13 November) is a governance-approval measure, not candidate vote intention; Yiaga's NVIS 3.0 report (7 October) is a separate national voting-intention/turnout study and must retain its own question wording, population and fieldwork dates. Do not combine party preference, candidate vote intention, presidential approval/favourability or turnout intention into one series.

The 28 November NEIS technology simulation remains excluded. PUNCH and Tribune reported on 29 November that INEC spokesperson Adedayo Oketola disowned neis.ng and said INEC's official mock used pseudonyms rather than real candidates or parties. The original Sunday INEC statement was not retrieved directly from an official INEC channel; retain the media attribution and do not upgrade it to a directly verified primary statement until the original is obtained. NEIS's own website states that it is independent of INEC. Its changing leaderboard is not a poll, vote count, official result, candidate preference measure or basis for rankings or win probabilities.

Sources:
- OpenPolls Africa, Nigeria 2027 opinion-poll catalogue (last updated 15 November 2026): https://openpolls.africa/polls
- NOIPolls, governance approval rating, 13 November 2026: https://www.noi-polls.com/post/governance-approval-rating-plateaus-at-41-for-2nd-straight-month
- Yiaga Africa, NVIS 3.0 report, 7 October 2026: https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions
- PUNCH, INEC disowns neis.ng, 29 November 2026: https://punchng.com/inec-disowns-website-warns-against-fake-mock-election-results/
- Tribune Online, INEC disowns neis.ng, 29 November 2026: https://tribuneonlineng.com/inec-disowns-neis-ng-warns-against-fake-mock-election-results/amp/
- NEIS official website and independence disclaimer: https://neis.ng/

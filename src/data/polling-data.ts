export type PollCategory = "party-preference" | "party-affinity" | "candidate-vote-intention" | "candidate-favourability" | "turnout-confidence" | "election-confidence" | "government-approval" | "economic-perception" | "election-risk-perception" | "issue-priorities" | "candidate-choice-stability" | "candidate-choice-criteria" | "political-freedom" | "electoral-inducement-attitude" | "institutional-trust" | "election-information-environment";
export type PollResult = {label:string; value:number; unit:"percent"; note?:string};
export type CandidateSentimentResult = {candidate:string; measure:"net-favourability"; value:number; unit:"points"; note?:string};
export type PollRecord = {
  id:string;
  title:string;
  pollster:string;
  category:PollCategory;
  fieldwork:string;
  publishedAt:string;
  sampleSize:number|null;
  population:string;
  geography:string;
  mode:string;
  samplingMethod:string;
  marginOfError:string;
  sponsor:string;
  question?:string;
  results:PollResult[];
  candidateSentiment?:CandidateSentimentResult[];
  sourceUrl:string;
  methodologyUrl?:string;
  limitations:string[];
  finalBallotMatched:boolean;
  probabilitySample:boolean;
  methodologyPublished:boolean;
  nationalScope:boolean;
  eligibleForCandidateAverage:boolean;
};

export const pollingResearchCutoff = "2026-12-02";
export const pollingCatalogueSource = {
  publisher:"OpenPolls Africa",
  title:"Nigeria 2027 opinion-poll catalogue",
  lastUpdated:"2026-11-15",
  url:"https://openpolls.africa/polls",
  note:"Sabi uses this as a discovery and cross-check index, not as a polling authority. It was last updated 15 November 2026; no newer qualifying national candidate-vote-intention poll was located by the 2 December review. CAPPA and Afrobarometer public-mood releases are listed separately and are not eligible for a candidate-vote average.",
};

export const polls:PollRecord[] = [
  {
    id:"sbm-voter-sentiment-wave-1",
    title:"SBM Voter Sentiment Tracker — Wave 1",
    pollster:"SBM Intelligence",
    category:"party-preference",
    fieldwork:"Third week of May 2026",
    publishedAt:"2026-06-11",
    sampleSize:829,
    population:"Eligible voters approached in public places",
    geography:"8 states and the FCT; all six geopolitical zones represented",
    mode:"Face-to-face",
    samplingMethod:"Interviews in markets, schools, viewing centres and hotels; no probability sampling method is described in the published summary.",
    marginOfError:"Not published",
    sponsor:"Not stated in the catalogue entry",
    results:[
      {label:"NDC",value:57.4,unit:"percent"},
      {label:"APC",value:11.3,unit:"percent"},
      {label:"ADC",value:10.3,unit:"percent"},
      {label:"Undecided",value:11.3,unit:"percent"},
      {label:"Other / unreported categories",value:9.7,unit:"percent",note:"The pollster's free summary does not disaggregate this remainder."},
    ],
    sourceUrl:"https://vst.sbmintel.com/2026/06/11/the-sbm-voter-sentiment-tracker-how-nigeria-may-vote/",
    limitations:[
      "This record contains party-preference figures only. Candidate net favourability is stored in separate records; neither measure is candidate vote intention.",
      "The sample is not designed to represent all eligible voters because respondents were approached in public places.",
      "No margin of error is published.",
      "The fieldwork predates the final INEC presidential candidate list.",
    ],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false,
  },
  {
    id:"sbm-voter-sentiment-wave-2",
    title:"SBM Voter Sentiment Tracker — Wave 2",
    pollster:"SBM Intelligence",
    category:"party-preference",
    fieldwork:"September 2026",
    publishedAt:"2026-09-21",
    sampleSize:1103,
    population:"Survey respondents in 12 states and the FCT",
    geography:"12 states and the FCT; all six geopolitical zones represented",
    mode:"Not stated",
    samplingMethod:"Sampling method not stated in the published summary.",
    marginOfError:"Not published",
    sponsor:"Not stated in the catalogue entry",
    results:[
      {label:"NDC",value:42.2,unit:"percent"},
      {label:"APC",value:25.5,unit:"percent"},
      {label:"Other / unreported categories",value:32.3,unit:"percent",note:"The free summary publishes only the two leading party shares; the remainder is not broken down."},
    ],
    sourceUrl:"https://www.sbmintel.com/2026/09/the-sbm-voter-sentiment-tracker-a-narrower-race/",
    limitations:[
      "This record contains party-preference figures only. Candidate net favourability is stored in separate records; neither measure is candidate vote intention.",
      "The sampling method, mode and margin of error are not stated in the published summary.",
      "The free summary reports only the two leading parties; the remaining 32.3% is not disaggregated.",
      "It predates the final INEC presidential candidate list.",
    ],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:false,
    eligibleForCandidateAverage:false,
  },
  {
    id:"sbm-candidate-favourability-wave-1",
    title:"SBM Voter Sentiment Tracker — Wave 1: candidate net favourability",
    pollster:"SBM Intelligence",
    category:"candidate-favourability",
    fieldwork:"Third week of May 2026",
    publishedAt:"2026-06-11",
    sampleSize:829,
    population:"Same respondents as SBM Wave 1; eligible voters approached in public places",
    geography:"8 states and the FCT; all six geopolitical zones represented",
    mode:"Face-to-face",
    samplingMethod:"Same non-probability public-place interview sample described for Wave 1; no probability sampling frame is published.",
    marginOfError:"Not published",
    sponsor:"Not stated in the catalogue entry",
    question:"Net favourability is the share with favourable views minus the share with unfavourable views; the free summary does not reproduce the exact question wording or response scale.",
    results:[],
    candidateSentiment:[
      {candidate:"Bola Ahmed Tinubu",measure:"net-favourability",value:-58.5,unit:"points",note:"Net favourability points; not vote share or vote intention."},
      {candidate:"Peter Obi",measure:"net-favourability",value:58.3,unit:"points",note:"Net favourability points; not vote share or vote intention."}
    ],
    sourceUrl:"https://vst.sbmintel.com/2026/06/11/the-sbm-voter-sentiment-tracker-how-nigeria-may-vote/",
    limitations:[
      "This is a candidate-attitude measure, not candidate vote intention, party preference or vote share.",
      "The sample is not designed to represent all eligible voters because respondents were approached in public places.",
      "No margin of error is published.",
      "The fieldwork predates the final INEC presidential candidate list."
    ],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"sbm-candidate-favourability-wave-2",
    title:"SBM Voter Sentiment Tracker — Wave 2: candidate net favourability",
    pollster:"SBM Intelligence",
    category:"candidate-favourability",
    fieldwork:"September 2026",
    publishedAt:"2026-09-21",
    sampleSize:1103,
    population:"Same respondents as SBM Wave 2; survey respondents in 12 states and the FCT",
    geography:"12 states and the FCT; all six geopolitical zones represented",
    mode:"Not stated",
    samplingMethod:"Same as Wave 2; the published summary does not state the sampling method.",
    marginOfError:"Not published",
    sponsor:"Not stated in the catalogue entry",
    question:"Net favourability is the share with favourable views minus the share with unfavourable views; the free summary does not reproduce the exact question wording or response scale.",
    results:[],
    candidateSentiment:[
      {candidate:"Bola Ahmed Tinubu",measure:"net-favourability",value:-3.3,unit:"points",note:"Net favourability points; not vote share or vote intention."},
      {candidate:"Peter Obi",measure:"net-favourability",value:52.8,unit:"points",note:"Net favourability points; not vote share or vote intention."},
      {candidate:"Rabiu Kwankwaso",measure:"net-favourability",value:1.6,unit:"points",note:"Net favourability points; not vote share or vote intention."},
      {candidate:"Rotimi Amaechi",measure:"net-favourability",value:-27.7,unit:"points",note:"Net favourability points; not vote share or vote intention."}
    ],
    sourceUrl:"https://www.sbmintel.com/2026/09/the-sbm-voter-sentiment-tracker-a-narrower-race/",
    limitations:[
      "This is a candidate-attitude measure, not candidate vote intention, party preference or vote share.",
      "The sampling method, mode and margin of error are not stated in the published summary.",
      "The fieldwork predates the final INEC presidential candidate list."
    ],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"yiaga-nvis-round-3-turnout",
    title:"NVIS 3.0 — turnout intention",
    pollster:"Yiaga Africa; fieldwork by Insights & Strategy Consulting with Africa Polling Institute",
    fieldwork:"September 2026",
    publishedAt:"2026-10-07",
    sampleSize:2470,
    population:"Nigerians aged 18 and above",
    geography:"All 36 states and the FCT",
    mode:"2,066 telephone interviews and 404 face-to-face rural interviews",
    samplingMethod:"Telephone sample stratified by zone and state in proportion to NPC 2024 adult projections; random dialling and validated contact lists. Rural face-to-face interviews used one convenience-selected site per zone; weighted by sex within geopolitical zone.",
    marginOfError:"±2.1 percentage points at 95% confidence is described by the report as a nominal guide for the combined sample; the rural component was not randomly selected.",
    sponsor:"Commissioned by Yiaga Africa with support from the European Union (EU-SDGN II)",
    sourceUrl:"https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions",
    methodologyUrl:"https://nvis.yiaga.org/",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"turnout-confidence",
    question:"The survey asks how likely respondents are to vote in the 2027 general election.",
    results:[
  {
    "label": "Likely or very likely to vote",
    "value": 84,
    "unit": "percent",
    "note": "Detailed story and contemporaneous reporting; not candidate vote intention."
  },
  {
    "label": "Very likely to vote",
    "value": 47,
    "unit": "percent",
    "note": "A subset of the 84% likely/very likely."
  }
],
    limitations:[
  "The survey combines a stratified telephone sample with a rural face-to-face convenience component; the combined ±2.1-point margin is a nominal guide, not a conventional probability-sample margin for every subgroup.",
  "Yiaga's landing page is internally inconsistent: the main interactive story and contemporaneous release report 84% likely/very likely to vote, 61% fearing violence could deter them, and 34% confident in INEC; the page's Big Picture callouts instead show 71%, 52%, and 29%. Sabi retains the detailed-story figures and flags the discrepancy.",
  "This is not a candidate vote-share survey and must not be used to infer support for any named candidate.",
  "The 71% Big Picture callout conflicts with the 84% detailed-story and press-release figure; obtain the downloadable report and clarification from Yiaga before treating the headline as settled."
]
  },
  {
    id:"yiaga-nvis-round-3-election-risk",
    title:"NVIS 3.0 — election-security deterrents",
    pollster:"Yiaga Africa; fieldwork by Insights & Strategy Consulting with Africa Polling Institute",
    fieldwork:"September 2026",
    publishedAt:"2026-10-07",
    sampleSize:2470,
    population:"Nigerians aged 18 and above",
    geography:"All 36 states and the FCT",
    mode:"2,066 telephone interviews and 404 face-to-face rural interviews",
    samplingMethod:"Telephone sample stratified by zone and state in proportion to NPC 2024 adult projections; random dialling and validated contact lists. Rural face-to-face interviews used one convenience-selected site per zone; weighted by sex within geopolitical zone.",
    marginOfError:"±2.1 percentage points at 95% confidence is described by the report as a nominal guide for the combined sample; the rural component was not randomly selected.",
    sponsor:"Commissioned by Yiaga Africa with support from the European Union (EU-SDGN II)",
    sourceUrl:"https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions",
    methodologyUrl:"https://nvis.yiaga.org/",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"election-risk-perception",
    question:"The report summarises perceived barriers to voting; exact questionnaire wording is not reproduced in the public summary.",
    results:[
  {
    "label": "Fear of violence could prevent voting",
    "value": 61,
    "unit": "percent"
  },
  {
    "label": "Fear of violence could prevent voting in the North-East",
    "value": 78,
    "unit": "percent",
    "note": "Regional subgroup; sample size and uncertainty should be checked in the full report."
  },
  {
    "label": "Improved security would make respondents more likely to vote",
    "value": 83,
    "unit": "percent"
  }
],
    limitations:[
  "The survey combines a stratified telephone sample with a rural face-to-face convenience component; the combined ±2.1-point margin is a nominal guide, not a conventional probability-sample margin for every subgroup.",
  "Yiaga's landing page is internally inconsistent: the main interactive story and contemporaneous release report 84% likely/very likely to vote, 61% fearing violence could deter them, and 34% confident in INEC; the page's Big Picture callouts instead show 71%, 52%, and 29%. Sabi retains the detailed-story figures and flags the discrepancy.",
  "This is not a candidate vote-share survey and must not be used to infer support for any named candidate.",
  "The Big Picture callout shows 52% for fear of violence, while the detailed story and contemporaneous reports state 61%; do not combine the two figures."
]
  },
  {
    id:"yiaga-nvis-round-3-election-confidence",
    title:"NVIS 3.0 — institutional and technology confidence",
    pollster:"Yiaga Africa; fieldwork by Insights & Strategy Consulting with Africa Polling Institute",
    fieldwork:"September 2026",
    publishedAt:"2026-10-07",
    sampleSize:2470,
    population:"Nigerians aged 18 and above",
    geography:"All 36 states and the FCT",
    mode:"2,066 telephone interviews and 404 face-to-face rural interviews",
    samplingMethod:"Telephone sample stratified by zone and state in proportion to NPC 2024 adult projections; random dialling and validated contact lists. Rural face-to-face interviews used one convenience-selected site per zone; weighted by sex within geopolitical zone.",
    marginOfError:"±2.1 percentage points at 95% confidence is described by the report as a nominal guide for the combined sample; the rural component was not randomly selected.",
    sponsor:"Commissioned by Yiaga Africa with support from the European Union (EU-SDGN II)",
    sourceUrl:"https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions",
    methodologyUrl:"https://nvis.yiaga.org/",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"election-confidence",
    question:"The report summarises confidence in INEC, BVAS/IReV and the judiciary; full questionnaire wording is not reproduced in the public summary.",
    results:[
  {
    "label": "Confident INEC will conduct credible elections",
    "value": 34,
    "unit": "percent",
    "note": "The Big Picture callout shows a conflicting 29%; detailed story and contemporaneous reports state 34%."
  },
  {
    "label": "Not confident INEC will conduct credible elections",
    "value": 39,
    "unit": "percent"
  },
  {
    "label": "Trust BVAS accreditation and IReV result transmission",
    "value": 49,
    "unit": "percent"
  },
  {
    "label": "Have little or no confidence in the judiciary to resolve election disputes fairly",
    "value": 63,
    "unit": "percent"
  },
  {
    "label": "South-South respondents with little or no confidence in the judiciary",
    "value": 81,
    "unit": "percent",
    "note": "Regional subgroup; consult the full report for denominator and uncertainty."
  }
],
    limitations:[
  "The survey combines a stratified telephone sample with a rural face-to-face convenience component; the combined ±2.1-point margin is a nominal guide, not a conventional probability-sample margin for every subgroup.",
  "Yiaga's landing page is internally inconsistent: the main interactive story and contemporaneous release report 84% likely/very likely to vote, 61% fearing violence could deter them, and 34% confident in INEC; the page's Big Picture callouts instead show 71%, 52%, and 29%. Sabi retains the detailed-story figures and flags the discrepancy.",
  "This is not a candidate vote-share survey and must not be used to infer support for any named candidate.",
  "The 29% Big Picture INEC-confidence callout conflicts with the 34% detailed finding. Regional subgroup values must not be treated as precise state-level estimates."
]
  },
  {
    id:"yiaga-nvis-round-3-government-approval",
    title:"NVIS 3.0 — presidential performance approval",
    pollster:"Yiaga Africa; fieldwork by Insights & Strategy Consulting with Africa Polling Institute",
    fieldwork:"September 2026",
    publishedAt:"2026-10-07",
    sampleSize:2470,
    population:"Nigerians aged 18 and above",
    geography:"All 36 states and the FCT",
    mode:"2,066 telephone interviews and 404 face-to-face rural interviews",
    samplingMethod:"Telephone sample stratified by zone and state in proportion to NPC 2024 adult projections; random dialling and validated contact lists. Rural face-to-face interviews used one convenience-selected site per zone; weighted by sex within geopolitical zone.",
    marginOfError:"±2.1 percentage points at 95% confidence is described by the report as a nominal guide for the combined sample; the rural component was not randomly selected.",
    sponsor:"Commissioned by Yiaga Africa with support from the European Union (EU-SDGN II)",
    sourceUrl:"https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions",
    methodologyUrl:"https://nvis.yiaga.org/",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"government-approval",
    question:"The public report summarises respondents' assessment of the President's performance; exact question wording is not reproduced in the summary.",
    results:[
  {
    "label": "Disapprove of the President's performance",
    "value": 54,
    "unit": "percent",
    "note": "Government-performance approval, not candidate favourability."
  }
],
    limitations:[
  "The survey combines a stratified telephone sample with a rural face-to-face convenience component; the combined ±2.1-point margin is a nominal guide, not a conventional probability-sample margin for every subgroup.",
  "Yiaga's landing page is internally inconsistent: the main interactive story and contemporaneous release report 84% likely/very likely to vote, 61% fearing violence could deter them, and 34% confident in INEC; the page's Big Picture callouts instead show 71%, 52%, and 29%. Sabi retains the detailed-story figures and flags the discrepancy.",
  "This is not a candidate vote-share survey and must not be used to infer support for any named candidate.",
  "This is an approval measure of the incumbent's performance, not a measure of support for any 2027 candidate."
]
  },
  {
    id:"yiaga-nvis-round-3-economic-perception",
    title:"NVIS 3.0 — economic perception",
    pollster:"Yiaga Africa; fieldwork by Insights & Strategy Consulting with Africa Polling Institute",
    fieldwork:"September 2026",
    publishedAt:"2026-10-07",
    sampleSize:2470,
    population:"Nigerians aged 18 and above",
    geography:"All 36 states and the FCT",
    mode:"2,066 telephone interviews and 404 face-to-face rural interviews",
    samplingMethod:"Telephone sample stratified by zone and state in proportion to NPC 2024 adult projections; random dialling and validated contact lists. Rural face-to-face interviews used one convenience-selected site per zone; weighted by sex within geopolitical zone.",
    marginOfError:"±2.1 percentage points at 95% confidence is described by the report as a nominal guide for the combined sample; the rural component was not randomly selected.",
    sponsor:"Commissioned by Yiaga Africa with support from the European Union (EU-SDGN II)",
    sourceUrl:"https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions",
    methodologyUrl:"https://nvis.yiaga.org/",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"economic-perception",
    question:"The public report summarises respondents' rating of the economy; exact question wording is not reproduced in the summary.",
    results:[
  {
    "label": "Rate the economy poor or very poor",
    "value": 71,
    "unit": "percent"
  }
],
    limitations:[
  "The survey combines a stratified telephone sample with a rural face-to-face convenience component; the combined ±2.1-point margin is a nominal guide, not a conventional probability-sample margin for every subgroup.",
  "Yiaga's landing page is internally inconsistent: the main interactive story and contemporaneous release report 84% likely/very likely to vote, 61% fearing violence could deter them, and 34% confident in INEC; the page's Big Picture callouts instead show 71%, 52%, and 29%. Sabi retains the detailed-story figures and flags the discrepancy.",
  "This is not a candidate vote-share survey and must not be used to infer support for any named candidate.",
  "This is a perception measure, not an official inflation, GDP, poverty or employment statistic."
]
  },
  {
    id:"yiaga-nvis-round-3-issue-priorities",
    title:"NVIS 3.0 — voter motivations and issue priorities",
    pollster:"Yiaga Africa; fieldwork by Insights & Strategy Consulting with Africa Polling Institute",
    fieldwork:"September 2026",
    publishedAt:"2026-10-07",
    sampleSize:2470,
    population:"Nigerians aged 18 and above",
    geography:"All 36 states and the FCT",
    mode:"2,066 telephone interviews and 404 face-to-face rural interviews",
    samplingMethod:"Telephone sample stratified by zone and state in proportion to NPC 2024 adult projections; random dialling and validated contact lists. Rural face-to-face interviews used one convenience-selected site per zone; weighted by sex within geopolitical zone.",
    marginOfError:"±2.1 percentage points at 95% confidence is described by the report as a nominal guide for the combined sample; the rural component was not randomly selected.",
    sponsor:"Commissioned by Yiaga Africa with support from the European Union (EU-SDGN II)",
    sourceUrl:"https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions",
    methodologyUrl:"https://nvis.yiaga.org/",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"issue-priorities",
    question:"The report summarises leading motivations and policy priorities for voting in 2027; full question wording is not reproduced in the public summary.",
    results:[
  {
    "label": "Desire for change in national leadership",
    "value": 49,
    "unit": "percent"
  },
  {
    "label": "Economy and jobs identified as a leading issue",
    "value": 38,
    "unit": "percent"
  },
  {
    "label": "Security identified as a leading issue",
    "value": 36,
    "unit": "percent"
  }
],
    limitations:[
  "The survey combines a stratified telephone sample with a rural face-to-face convenience component; the combined ±2.1-point margin is a nominal guide, not a conventional probability-sample margin for every subgroup.",
  "Yiaga's landing page is internally inconsistent: the main interactive story and contemporaneous release report 84% likely/very likely to vote, 61% fearing violence could deter them, and 34% confident in INEC; the page's Big Picture callouts instead show 71%, 52%, and 29%. Sabi retains the detailed-story figures and flags the discrepancy.",
  "This is not a candidate vote-share survey and must not be used to infer support for any named candidate.",
  "These are stated motivations and issue priorities, not candidate preference or vote share."
]
  },
  {
    id:"yiaga-nvis-round-3-choice-stability",
    title:"NVIS 3.0 — candidate-choice stability",
    pollster:"Yiaga Africa; fieldwork by Insights & Strategy Consulting with Africa Polling Institute",
    fieldwork:"September 2026",
    publishedAt:"2026-10-07",
    sampleSize:2470,
    population:"Nigerians aged 18 and above",
    geography:"All 36 states and the FCT",
    mode:"2,066 telephone interviews and 404 face-to-face rural interviews",
    samplingMethod:"Telephone sample stratified by zone and state in proportion to NPC 2024 adult projections; random dialling and validated contact lists. Rural face-to-face interviews used one convenience-selected site per zone; weighted by sex within geopolitical zone.",
    marginOfError:"±2.1 percentage points at 95% confidence is described by the report as a nominal guide for the combined sample; the rural component was not randomly selected.",
    sponsor:"Commissioned by Yiaga Africa with support from the European Union (EU-SDGN II)",
    sourceUrl:"https://yiaga.org/resources/willing-but-wary-report-of-the-national-voting-intentions",
    methodologyUrl:"https://nvis.yiaga.org/",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"candidate-choice-stability",
    question:"The report's composite indicator: likely to vote and very certain of candidate choice.",
    results:[
  {
    "label": "Likely to vote and very certain of candidate choice",
    "value": 41,
    "unit": "percent",
    "note": "Choice certainty is not candidate vote share."
  }
],
    limitations:[
  "The survey combines a stratified telephone sample with a rural face-to-face convenience component; the combined ±2.1-point margin is a nominal guide, not a conventional probability-sample margin for every subgroup.",
  "Yiaga's landing page is internally inconsistent: the main interactive story and contemporaneous release report 84% likely/very likely to vote, 61% fearing violence could deter them, and 34% confident in INEC; the page's Big Picture callouts instead show 71%, 52%, and 29%. Sabi retains the detailed-story figures and flags the discrepancy.",
  "This is not a candidate vote-share survey and must not be used to infer support for any named candidate.",
  "The OpenPolls catalogue also lists 29% undecided and 44% not settled on a choice, but the original wording and denominators were not located in the primary summary; those secondary-only figures are not included."
]
  },
  {
    id:"afrobarometer-nigeria-2024-turnout",
    title:"Afrobarometer Nigeria release — turnout intention (fieldwork date unresolved)",
    pollster:"Afrobarometer; Nigeria network led by NOIPolls",
    fieldwork:"June–July 2024 (as printed in the 11 November 2026 release; this matches the official Round 10 Nigeria fieldwork summary and conflicts with the release's Round 11/2026 framing)",
    publishedAt:"2026-11-11",
    sampleSize:1600,
    population:"Adult Nigerians",
    geography:"Nigeria; described by the release as nationally representative",
    mode:"Not stated in the 11 November 2026 release. The official Round 10 summary describes face-to-face household interviews, but that mode cannot be assumed for the later release's figures.",
    samplingMethod:"The release describes a nationally representative, random, stratified probability sample of 1,600 adults. However, the printed June–July 2024 fieldwork period matches the official Round 10 Nigeria summary, while the release describes Round 11 as launched in May 2026. No separate Round 11 Nigeria technical information form or microdata was located.",
    marginOfError:"±2.5 percentage points at 95% confidence, as stated in the release; applicability to the release's figures cannot be independently confirmed until fieldwork and sample documentation are clarified.",
    sponsor:"Afrobarometer; Nigeria network led by NOIPolls. No specific sponsor for this wave is identified in the release.",
    sourceUrl:"https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    methodologyUrl:"https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"turnout-confidence",
    question:"“Thinking about the forthcoming elections in 2027, how likely is it that you will vote for a candidate in the presidential election?”",
    results:[
  {
    "label": "Likely to vote in 2027",
    "value": 64,
    "unit": "percent",
    "note": "Turnout intention, not candidate vote intention."
  },
  {
    "label": "Very likely to vote",
    "value": 48,
    "unit": "percent",
    "note": "Subset of those likely to vote."
  }
],
    limitations:[
  "The 11 November 2026 release describes a Round 11 survey and says Round 11 launched in May 2026, but its methodology paragraph prints June–July 2024 as fieldwork. Afrobarometer's official Round 10 Nigeria summary confirms June–July 2024 was Round 10 fieldwork. This may be a date error or source-attribution problem; Sabi does not treat the figures as confirmed 2026 opinion.",
  "The 2026 release does not provide a separate Round 11 Nigeria technical information form or microdata in the material located. The Round 10 face-to-face mode cannot be carried over by assumption.",
  "These results are not candidate vote shares, and the release's fieldwork chronology must be clarified before any current-poll interpretation.",
  "The reported ±2.5-point margin is reproduced as printed; its applicability cannot be confirmed until the fieldwork and sample documentation are clarified."
]
  },
  {
    id:"afrobarometer-nigeria-2024-election-confidence",
    title:"Afrobarometer Nigeria release — expected election fairness (fieldwork date unresolved)",
    pollster:"Afrobarometer; Nigeria network led by NOIPolls",
    fieldwork:"June–July 2024 (as printed in the 11 November 2026 release; this matches the official Round 10 Nigeria fieldwork summary and conflicts with the release's Round 11/2026 framing)",
    publishedAt:"2026-11-11",
    sampleSize:1600,
    population:"Adult Nigerians",
    geography:"Nigeria; described by the release as nationally representative",
    mode:"Not stated in the 11 November 2026 release. The official Round 10 summary describes face-to-face household interviews, but that mode cannot be assumed for the later release's figures.",
    samplingMethod:"The release describes a nationally representative, random, stratified probability sample of 1,600 adults. However, the printed June–July 2024 fieldwork period matches the official Round 10 Nigeria summary, while the release describes Round 11 as launched in May 2026. No separate Round 11 Nigeria technical information form or microdata was located.",
    marginOfError:"±2.5 percentage points at 95% confidence, as stated in the release; applicability to the release's figures cannot be independently confirmed until fieldwork and sample documentation are clarified.",
    sponsor:"Afrobarometer; Nigeria network led by NOIPolls. No specific sponsor for this wave is identified in the release.",
    sourceUrl:"https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    methodologyUrl:"https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"election-confidence",
    question:"“How free and fair do you expect the 2027 presidential and legislative elections to be?”",
    results:[
  {
    "label": "Expect the 2027 election to be largely free and fair",
    "value": 37,
    "unit": "percent"
  },
  {
    "label": "Expect the 2027 election not to be free and fair or to have major problems",
    "value": 48,
    "unit": "percent"
  }
],
    limitations:[
  "The 11 November 2026 release describes a Round 11 survey and says Round 11 launched in May 2026, but its methodology paragraph prints June–July 2024 as fieldwork. Afrobarometer's official Round 10 Nigeria summary confirms June–July 2024 was Round 10 fieldwork. This may be a date error or source-attribution problem; Sabi does not treat the figures as confirmed 2026 opinion.",
  "The 2026 release does not provide a separate Round 11 Nigeria technical information form or microdata in the material located. The Round 10 face-to-face mode cannot be carried over by assumption.",
  "These results are not candidate vote shares, and the release's fieldwork chronology must be clarified before any current-poll interpretation.",
  "These are expectations about a future election, not observed evidence of the 2027 election's conduct."
]
  },
  {
    id:"afrobarometer-nigeria-2024-choice-criteria",
    title:"Afrobarometer Nigeria release — candidate choice criteria (fieldwork date unresolved)",
    pollster:"Afrobarometer; Nigeria network led by NOIPolls",
    fieldwork:"June–July 2024 (as printed in the 11 November 2026 release; this matches the official Round 10 Nigeria fieldwork summary and conflicts with the release's Round 11/2026 framing)",
    publishedAt:"2026-11-11",
    sampleSize:1600,
    population:"Adult Nigerians",
    geography:"Nigeria; described by the release as nationally representative",
    mode:"Not stated in the 11 November 2026 release. The official Round 10 summary describes face-to-face household interviews, but that mode cannot be assumed for the later release's figures.",
    samplingMethod:"The release describes a nationally representative, random, stratified probability sample of 1,600 adults. However, the printed June–July 2024 fieldwork period matches the official Round 10 Nigeria summary, while the release describes Round 11 as launched in May 2026. No separate Round 11 Nigeria technical information form or microdata was located.",
    marginOfError:"±2.5 percentage points at 95% confidence, as stated in the release; applicability to the release's figures cannot be independently confirmed until fieldwork and sample documentation are clarified.",
    sponsor:"Afrobarometer; Nigeria network led by NOIPolls. No specific sponsor for this wave is identified in the release.",
    sourceUrl:"https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    methodologyUrl:"https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:true,
    eligibleForCandidateAverage:false,
    category:"candidate-choice-criteria",
    question:"The release summarises whether voters say candidate policy positions influence their choice; exact questionnaire wording is not reproduced in the news release.",
    results:[
  {
    "label": "Say candidate policy positions influence their vote",
    "value": 92,
    "unit": "percent",
    "note": "Attitude/criterion, not a vote for a named candidate."
  }
],
    limitations:[
  "The 11 November 2026 release describes a Round 11 survey and says Round 11 launched in May 2026, but its methodology paragraph prints June–July 2024 as fieldwork. Afrobarometer's official Round 10 Nigeria summary confirms June–July 2024 was Round 10 fieldwork. This may be a date error or source-attribution problem; Sabi does not treat the figures as confirmed 2026 opinion.",
  "The 2026 release does not provide a separate Round 11 Nigeria technical information form or microdata in the material located. The Round 10 face-to-face mode cannot be carried over by assumption.",
  "These results are not candidate vote shares, and the release's fieldwork chronology must be clarified before any current-poll interpretation.",
  "This is a reported criterion for choosing a candidate, not party preference, candidate favourability or candidate vote intention."
]
  },
  {
    "id": "afrobarometer-nigeria-2024-election-risk",
    "title": "Afrobarometer Nigeria Round 10 — perceived 2027 election risks (published 11 Nov 2026)",
    "pollster": "Afrobarometer; Nigeria national partner NOIPolls",
    "fieldwork": "19 June–17 July 2024 (Nigeria Round 10; exact dates in official technical information form)",
    "publishedAt": "2026-11-11",
    "sampleSize": 1600,
    "population": "Nigerian citizens aged 18 and above",
    "geography": "Nigeria; nationally representative sample",
    "mode": "Face-to-face household interviews in English, Hausa, Igbo, Pidgin and Yoruba (Round 10 Nigeria summary)",
    "samplingMethod": "Nationally representative, random, clustered, stratified, multi-stage area probability sample; stratified by geopolitical region and urban/rural location; primary sampling units selected probability-proportionate-to-size; eight households per PSU; respondents selected randomly; weighted for individual selection probabilities.",
    "marginOfError": "±2.5 percentage points at 95% confidence in the technical information form; page 4 of the same Round 10 summary separately says ±2.0 points.",
    "sponsor": "Afrobarometer; NOIPolls as Nigeria national partner; CDD-Ghana provided technical backstopping. No wave-specific funder is identified in the news release.",
    "sourceUrl": "https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    "methodologyUrl": "https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    "finalBallotMatched": false,
    "probabilitySample": true,
    "methodologyPublished": true,
    "nationalScope": true,
    "eligibleForCandidateAverage": false,
    "category": "election-risk-perception",
    "question": "Thinking about the upcoming 2027 presidential and legislative elections, how likely do you think the following will occur: political parties and candidates will ignore electoral laws; political parties or candidates will engage in vote buying; supporters of political parties or candidates will engage in violence; some valid votes will not be counted; an incorrect result will be announced after the counting of ballots?",
    "results": [
      {
        "label": "Say vote-buying is likely",
        "value": 89,
        "unit": "percent"
      },
      {
        "label": "Expect valid votes may not be counted",
        "value": 79,
        "unit": "percent"
      },
      {
        "label": "Expect political violence",
        "value": 79,
        "unit": "percent"
      },
      {
        "label": "Expect parties/candidates to disregard electoral laws",
        "value": 78,
        "unit": "percent"
      },
      {
        "label": "Expect incorrect results to be announced",
        "value": 78,
        "unit": "percent"
      }
    ],
    "limitations": [
      "The news release was published on 11 November 2026 and uses 2026 chart labels, but its Nigeria methodology paragraph prints June–July 2024. The official Nigeria Round 10 technical information form identifies 19 June–17 July 2024 as Round 10 fieldwork. Treat these as historical 2024 observations published in 2026, not a new November 2026 survey.",
      "The release also mentions Round 11 surveys launched in May 2026, creating a Round 11/2024 fieldwork framing conflict. The Nigeria sample details match Round 10; no separate 2026 Nigeria Round 11 technical form or microdata was located.",
      "The release and Round 10 technical information form state ±2.5 percentage points at 95% confidence, while a note on page 4 of the Round 10 summary separately says ±2.0 points. Preserve this internal margin-of-error discrepancy.",
      "These results measure attitudes, expectations or voting intentions, not candidate vote shares, actual turnout or counts of electoral offences.",
      "These are respondents' expectations, not evidence that any named candidate or party intends to commit an offence."
    ]
  },
  {
    "id": "afrobarometer-nigeria-2024-turnout-intention",
    "title": "Afrobarometer Nigeria Round 10 — stated likelihood of voting in 2027",
    "pollster": "Afrobarometer; Nigeria national partner NOIPolls",
    "fieldwork": "19 June–17 July 2024 (Nigeria Round 10; exact dates in official technical information form)",
    "publishedAt": "2026-11-11",
    "sampleSize": 1600,
    "population": "Nigerian citizens aged 18 and above",
    "geography": "Nigeria; nationally representative sample",
    "mode": "Face-to-face household interviews in English, Hausa, Igbo, Pidgin and Yoruba (Round 10 Nigeria summary)",
    "samplingMethod": "Nationally representative, random, clustered, stratified, multi-stage area probability sample; stratified by geopolitical region and urban/rural location; primary sampling units selected probability-proportionate-to-size; eight households per PSU; respondents selected randomly; weighted for individual selection probabilities.",
    "marginOfError": "±2.5 percentage points at 95% confidence in the technical information form; page 4 of the same Round 10 summary separately says ±2.0 points.",
    "sponsor": "Afrobarometer; NOIPolls as Nigeria national partner; CDD-Ghana provided technical backstopping. No wave-specific funder is identified in the news release.",
    "sourceUrl": "https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    "methodologyUrl": "https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    "finalBallotMatched": false,
    "probabilitySample": true,
    "methodologyPublished": true,
    "nationalScope": true,
    "eligibleForCandidateAverage": false,
    "category": "turnout-confidence",
    "question": "Thinking about the forthcoming elections in 2027, how likely is it that you will vote for a candidate in the presidential election?",
    "results": [
      {
        "label": "Likely or very likely to vote",
        "value": 64,
        "unit": "percent"
      },
      {
        "label": "Very likely to vote",
        "value": 48,
        "unit": "percent"
      },
      {
        "label": "Somewhat likely to vote",
        "value": 16,
        "unit": "percent"
      },
      {
        "label": "Not very likely or not at all likely",
        "value": 32,
        "unit": "percent"
      }
    ],
    "limitations": [
      "The news release was published on 11 November 2026 and uses 2026 chart labels, but its Nigeria methodology paragraph prints June–July 2024. The official Nigeria Round 10 technical information form identifies 19 June–17 July 2024 as Round 10 fieldwork. Treat these as historical 2024 observations published in 2026, not a new November 2026 survey.",
      "The release also mentions Round 11 surveys launched in May 2026, creating a Round 11/2024 fieldwork framing conflict. The Nigeria sample details match Round 10; no separate 2026 Nigeria Round 11 technical form or microdata was located.",
      "The release and Round 10 technical information form state ±2.5 percentage points at 95% confidence, while a note on page 4 of the Round 10 summary separately says ±2.0 points. Preserve this internal margin-of-error discrepancy.",
      "These results measure attitudes, expectations or voting intentions, not candidate vote shares, actual turnout or counts of electoral offences.",
      "The displayed response categories total 96%; the remaining 4% is not separately described in the chart text. This is stated intention, not validated turnout."
    ]
  },
  {
    "id": "afrobarometer-nigeria-2024-party-affinity",
    "title": "Afrobarometer Nigeria Round 10 — closeness to a political party",
    "pollster": "Afrobarometer; Nigeria national partner NOIPolls",
    "fieldwork": "19 June–17 July 2024 (Nigeria Round 10; exact dates in official technical information form)",
    "publishedAt": "2026-11-11",
    "sampleSize": 1600,
    "population": "Nigerian citizens aged 18 and above",
    "geography": "Nigeria; nationally representative sample",
    "mode": "Face-to-face household interviews in English, Hausa, Igbo, Pidgin and Yoruba (Round 10 Nigeria summary)",
    "samplingMethod": "Nationally representative, random, clustered, stratified, multi-stage area probability sample; stratified by geopolitical region and urban/rural location; primary sampling units selected probability-proportionate-to-size; eight households per PSU; respondents selected randomly; weighted for individual selection probabilities.",
    "marginOfError": "±2.5 percentage points at 95% confidence in the technical information form; page 4 of the same Round 10 summary separately says ±2.0 points.",
    "sponsor": "Afrobarometer; NOIPolls as Nigeria national partner; CDD-Ghana provided technical backstopping. No wave-specific funder is identified in the news release.",
    "sourceUrl": "https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    "methodologyUrl": "https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    "finalBallotMatched": false,
    "probabilitySample": true,
    "methodologyPublished": true,
    "nationalScope": true,
    "eligibleForCandidateAverage": false,
    "category": "party-affinity",
    "question": "Do you feel close to any particular political party?",
    "results": [
      {
        "label": "Feel close to a political party",
        "value": 33,
        "unit": "percent"
      },
      {
        "label": "Do not feel close to any political party",
        "value": 66,
        "unit": "percent"
      },
      {
        "label": "Don't know or refused",
        "value": 1,
        "unit": "percent"
      }
    ],
    "limitations": [
      "The news release was published on 11 November 2026 and uses 2026 chart labels, but its Nigeria methodology paragraph prints June–July 2024. The official Nigeria Round 10 technical information form identifies 19 June–17 July 2024 as Round 10 fieldwork. Treat these as historical 2024 observations published in 2026, not a new November 2026 survey.",
      "The release also mentions Round 11 surveys launched in May 2026, creating a Round 11/2024 fieldwork framing conflict. The Nigeria sample details match Round 10; no separate 2026 Nigeria Round 11 technical form or microdata was located.",
      "The release and Round 10 technical information form state ±2.5 percentage points at 95% confidence, while a note on page 4 of the Round 10 summary separately says ±2.0 points. Preserve this internal margin-of-error discrepancy.",
      "These results measure attitudes, expectations or voting intentions, not candidate vote shares, actual turnout or counts of electoral offences.",
      "Party affinity is not a question asking which party a respondent would vote for. Do not classify these figures as party preference or candidate vote intention."
    ]
  },
  {
    "id": "afrobarometer-nigeria-2024-election-confidence",
    "title": "Afrobarometer Nigeria Round 10 — expected freedom and fairness of 2027 elections",
    "pollster": "Afrobarometer; Nigeria national partner NOIPolls",
    "fieldwork": "19 June–17 July 2024 (Nigeria Round 10; exact dates in official technical information form)",
    "publishedAt": "2026-11-11",
    "sampleSize": 1600,
    "population": "Nigerian citizens aged 18 and above",
    "geography": "Nigeria; nationally representative sample",
    "mode": "Face-to-face household interviews in English, Hausa, Igbo, Pidgin and Yoruba (Round 10 Nigeria summary)",
    "samplingMethod": "Nationally representative, random, clustered, stratified, multi-stage area probability sample; stratified by geopolitical region and urban/rural location; primary sampling units selected probability-proportionate-to-size; eight households per PSU; respondents selected randomly; weighted for individual selection probabilities.",
    "marginOfError": "±2.5 percentage points at 95% confidence in the technical information form; page 4 of the same Round 10 summary separately says ±2.0 points.",
    "sponsor": "Afrobarometer; NOIPolls as Nigeria national partner; CDD-Ghana provided technical backstopping. No wave-specific funder is identified in the news release.",
    "sourceUrl": "https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    "methodologyUrl": "https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    "finalBallotMatched": false,
    "probabilitySample": true,
    "methodologyPublished": true,
    "nationalScope": true,
    "eligibleForCandidateAverage": false,
    "category": "election-confidence",
    "question": "How free and fair do you expect the 2027 presidential and legislative elections to be?",
    "results": [
      {
        "label": "Expect elections to be completely free/fair or free/fair with minor problems",
        "value": 37,
        "unit": "percent"
      },
      {
        "label": "Expect elections not to be free/fair or to have major problems",
        "value": 48,
        "unit": "percent"
      },
      {
        "label": "Don't know, refused or do not understand",
        "value": 15,
        "unit": "percent"
      }
    ],
    "limitations": [
      "The news release was published on 11 November 2026 and uses 2026 chart labels, but its Nigeria methodology paragraph prints June–July 2024. The official Nigeria Round 10 technical information form identifies 19 June–17 July 2024 as Round 10 fieldwork. Treat these as historical 2024 observations published in 2026, not a new November 2026 survey.",
      "The release also mentions Round 11 surveys launched in May 2026, creating a Round 11/2024 fieldwork framing conflict. The Nigeria sample details match Round 10; no separate 2026 Nigeria Round 11 technical form or microdata was located.",
      "The release and Round 10 technical information form state ±2.5 percentage points at 95% confidence, while a note on page 4 of the Round 10 summary separately says ±2.0 points. Preserve this internal margin-of-error discrepancy.",
      "These results measure attitudes, expectations or voting intentions, not candidate vote shares, actual turnout or counts of electoral offences.",
      "These are expectations, not an audit of election administration or an assessment of any individual candidate."
    ]
  },
  {
    "id": "afrobarometer-nigeria-2024-candidate-choice-criteria",
    "title": "Afrobarometer Nigeria Round 10 — stated candidate-choice criteria among likely voters",
    "pollster": "Afrobarometer; Nigeria national partner NOIPolls",
    "fieldwork": "19 June–17 July 2024 (Nigeria Round 10; exact dates in official technical information form)",
    "publishedAt": "2026-11-11",
    "sampleSize": 1600,
    "population": "Nigerian citizens aged 18 and above",
    "geography": "Nigeria; nationally representative sample",
    "mode": "Face-to-face household interviews in English, Hausa, Igbo, Pidgin and Yoruba (Round 10 Nigeria summary)",
    "samplingMethod": "Nationally representative, random, clustered, stratified, multi-stage area probability sample; stratified by geopolitical region and urban/rural location; primary sampling units selected probability-proportionate-to-size; eight households per PSU; respondents selected randomly; weighted for individual selection probabilities.",
    "marginOfError": "±2.5 percentage points at 95% confidence in the technical information form; page 4 of the same Round 10 summary separately says ±2.0 points.",
    "sponsor": "Afrobarometer; NOIPolls as Nigeria national partner; CDD-Ghana provided technical backstopping. No wave-specific funder is identified in the news release.",
    "sourceUrl": "https://www.afrobarometer.org/wp-content/uploads/2026/11/News-release-Nigerians-doubt-quality-of-upcoming-election-Afrobarometer-bh-11nov26.pdf",
    "methodologyUrl": "https://www.afrobarometer.org/wp-content/uploads/2025/08/R10-Summary-of-results-Nigeria-Afrobarometer-bh-7aug25.pdf",
    "finalBallotMatched": false,
    "probabilitySample": true,
    "methodologyPublished": true,
    "nationalScope": true,
    "eligibleForCandidateAverage": false,
    "category": "candidate-choice-criteria",
    "question": "Potential voters were asked whether they would vote for a presidential candidate based on policy agreement, religion, state, ethnicity or gifts/money/help.",
    "results": [
      {
        "label": "Agree they would vote for a candidate whose policies they agree with",
        "value": 92,
        "unit": "percent"
      },
      {
        "label": "Agree they would vote for a candidate of their religion",
        "value": 33,
        "unit": "percent"
      },
      {
        "label": "Agree they would vote for a candidate from their state",
        "value": 32,
        "unit": "percent"
      },
      {
        "label": "Agree they would vote for a candidate of their ethnic group",
        "value": 31,
        "unit": "percent"
      },
      {
        "label": "Agree they would vote for a candidate who gives gifts, money or help",
        "value": 19,
        "unit": "percent"
      }
    ],
    "limitations": [
      "The news release was published on 11 November 2026 and uses 2026 chart labels, but its Nigeria methodology paragraph prints June–July 2024. The official Nigeria Round 10 technical information form identifies 19 June–17 July 2024 as Round 10 fieldwork. Treat these as historical 2024 observations published in 2026, not a new November 2026 survey.",
      "The release also mentions Round 11 surveys launched in May 2026, creating a Round 11/2024 fieldwork framing conflict. The Nigeria sample details match Round 10; no separate 2026 Nigeria Round 11 technical form or microdata was located.",
      "The release and Round 10 technical information form state ±2.5 percentage points at 95% confidence, while a note on page 4 of the Round 10 summary separately says ±2.0 points. Preserve this internal margin-of-error discrepancy.",
      "These results measure attitudes, expectations or voting intentions, not candidate vote shares, actual turnout or counts of electoral offences.",
      "These questions were asked only of respondents who said they were likely to vote; they are not party preference or candidate vote-intention shares."
    ]
  },
  {
  "id": "noi-polls-october-2026-government-approval",
  "title": "NOIPolls October 2026 federal-government performance approval",
  "pollster": "NOIPolls",
  "category": "government-approval",
  "fieldwork": "October 2026 (exact field dates not disclosed)",
  "publishedAt": "2026-11-13",
  "sampleSize": null,
  "population": "Nigerians; the October release does not specify age or voter eligibility.",
  "geography": "Described as a national governance tracker; exact state coverage not disclosed in the release.",
  "mode": "Not stated for this wave.",
  "samplingMethod": "Wave-specific sample design, respondent selection, weighting and response rate are not disclosed in the October release. General NOIPolls methodology cannot be assumed to describe this particular monthly wave.",
  "marginOfError": "Not published for the October 2026 wave.",
  "sponsor": "Not stated.",
  "sourceUrl": "https://www.noi-polls.com/post/governance-approval-rating-plateaus-at-41-for-2nd-straight-month",
  "results": [
    {
      "label": "Approve of federal-government performance",
      "value": 41,
      "unit": "percent",
      "note": "18% strongly approve and 23% somewhat approve."
    },
    {
      "label": "Disapprove of federal-government performance",
      "value": 54,
      "unit": "percent",
      "note": "33% strongly disapprove and 21% somewhat disapprove."
    },
    {
      "label": "Neutral or undecided",
      "value": 5,
      "unit": "percent"
    }
  ],
  "limitations": [
    "This is a government-performance approval measure, not President Tinubu's personal favourability, candidate vote intention or party preference.",
    "The official release does not disclose the October wave's sample size, exact field dates, response rate, weighting, mode or margin of error. Do not classify it as a verified probability sample or average it with candidate polls until wave-level methodology is supplied."
  ],
  "finalBallotMatched": false,
  "probabilitySample": false,
  "methodologyPublished": false,
  "nationalScope": true,
  "eligibleForCandidateAverage": false
},
  {
 id:"oxford-metro-national-trust-poll-2026-09",
 title:"Oxford-Metro Analytics National Trust Poll",
 pollster:"Oxford-Metro Analytics",
 category:"candidate-vote-intention",
 publishedAt:"2026-09-08",
 fieldwork:"Closed 7 September 2026; start date not stated in the release located",
 sampleSize:69110,
 population:"Voluntary online participants; not a probability sample of Nigeria's eligible voters",
 geography:"State and FCT results reported; 56 diaspora responses were excluded from regional tallies; Lagos and the FCT accounted for 54.44% of responses",
 mode:"Open online participation",
 samplingMethod:"Self-selected online participation; results unweighted; no probability sampling frame or weighting reported",
 marginOfError:"Not applicable; non-probability self-selected responses",
 sponsor:"Not stated in the release; the results were distributed in a Newsfile press release",
 question:"The release reports candidate response totals but does not reproduce the exact vote-intention question wording.",
 results:[
  {label:"Bola Ahmed Tinubu",value:35.41,unit:"percent"},
  {label:"Peter Obi",value:33.86,unit:"percent"},
  {label:"Atiku Abubakar",value:26.67,unit:"percent"},
  {label:"Other candidates / remaining options",value:4.06,unit:"percent"}
 ],
 limitations:[
  "This was an opt-in, self-selected online exercise, not a probability sample of the electorate.",
  "The figures are unweighted and cannot be generalised to Nigerian voters; no conventional margin of error applies.",
  "Lagos and the FCT contributed 54.44% of all responses, creating strong geographic concentration.",
  "The final dataset included 56 diaspora responses; the release says these were excluded from domestic regional tallies.",
  "The exact question wording, recruitment frame and full questionnaire were not published in the release located.",
  "The fieldwork ended before INEC's final candidate list; the candidate field is not matched to the final ballot.",
  "Not eligible for a national candidate-vote average, winner prediction or probability estimate."
 ],
 probabilitySample:false,
 methodologyPublished:false,
 nationalScope:true,
 finalBallotMatched:false,
 eligibleForCandidateAverage:false,
 sourceUrl:"https://www.newsfilecorp.com/release/313361",
 methodologyUrl:"https://openpolls.africa/polls"
},
  {
 id:"tinubu-must-go-movement-online-ticket-poll-2026-09",
 title:"Tinubu Must Go movement online ticket poll",
 pollster:"Tinubu Must Go movement",
 category:"candidate-vote-intention",
 publishedAt:"2026-09-26",
 fieldwork:"24–25 September 2026; 24-hour online exercise",
 sampleSize:109799,
 population:"People who voluntarily participated online; no eligible-voter sampling frame was published",
 geography:"Online; geographic distribution was not published in the reports located",
 mode:"Opt-in online poll",
 samplingMethod:"Self-selected online exercise organised by a movement publicly opposing the incumbent administration; no probability sampling or weighting reported",
 marginOfError:"Not applicable; non-probability self-selected responses",
 sponsor:"Tinubu Must Go movement; no independent sponsor identified",
 question:"Press reports describe a choice among leading opposition presidential tickets; the exact wording was not published, and whether Tinubu was offered as an option is not stated.",
 results:[
  {label:"Atiku Abubakar / Rotimi Amaechi ticket",value:73.6,unit:"percent"},
  {label:"Peter Obi / Rabiu Kwankwaso ticket",value:22.3,unit:"percent"},
  {label:"Other candidates / options",value:4.1,unit:"percent"}
 ],
 limitations:[
  "This was a movement-run, self-selected online exercise, not a probability sample of Nigerian voters.",
  "The organiser publicly opposed the incumbent; its position in the political contest must be disclosed.",
  "The published reports describe a choice among leading opposition tickets. Whether Bola Tinubu was an option is not stated.",
  "No full questionnaire, recruitment frame, geographic distribution, weighting or independent methodology report was located.",
  "No conventional margin of error applies.",
  "The ticket field was not matched to INEC's final candidate list.",
  "Not eligible for a national candidate-vote average, winner prediction or probability estimate."
 ],
 probabilitySample:false,
 methodologyPublished:false,
 nationalScope:false,
 finalBallotMatched:false,
 eligibleForCandidateAverage:false,
 sourceUrl:"https://www.vanguardngr.com/2026/09/tinubu-must-go-poll-puts-atiku-ahead-of-obi-others-for-2027/",
 methodologyUrl:"https://openpolls.africa/polls"
}
,

  {
    id:"cappa-2027-turnout-intention-2026-11-30",
    title:"CAPPA — intention to vote in the 2027 general election",
    pollster:"Corporate Accountability and Public Participation Africa (CAPPA)",
    category:"turnout-confidence",
    fieldwork:"25 August–25 September 2026",
    publishedAt:"2026-11-30",
    sampleSize:287,
    population:"287 voluntary survey respondents; the report says young and working-age, educated and urban respondents formed the majority.",
    geography:"29 states and the Federal Capital Territory",
    mode:"Online questionnaire administered through Google Forms",
    samplingMethod:"Voluntary questionnaire circulated through platforms, networks and personal contacts. Self-selected convenience sample; no probability selection or weighting is reported.",
    marginOfError:"Not applicable; no probability-sample margin of error is reported.",
    sponsor:"CAPPA; no external funding sponsor is identified in the report.",
    question:"The report summarises respondents' stated intention to vote in 2027; the exact questionnaire wording is not reproduced in the executive summary.",
    results:[
      {label:"Definitely or probably intend to vote",value:76.0,unit:"percent",note:"218 of 287 respondents; not a national turnout forecast."},
      {label:"Definitely intend to vote",value:57.8,unit:"percent",note:"166 of 287 respondents."},
      {label:"Probably intend to vote",value:18.1,unit:"percent",note:"52 of 287 respondents."}
    ],
    sourceUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    methodologyUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    limitations:["Small voluntary online convenience sample, not a probability sample.","The report explicitly says the findings cannot be generalised to the entire Nigerian electorate.","No weighting or margin of error is reported.","Turnout intention is not actual turnout and is not a candidate vote-intention measure."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"cappa-2027-election-confidence-2026-11-30",
    title:"CAPPA — confidence in the credibility of the 2027 elections",
    pollster:"Corporate Accountability and Public Participation Africa (CAPPA)",
    category:"election-confidence",
    fieldwork:"25 August–25 September 2026",
    publishedAt:"2026-11-30",
    sampleSize:287,
    population:"287 voluntary survey respondents; the report says young and working-age, educated and urban respondents formed the majority.",
    geography:"29 states and the Federal Capital Territory",
    mode:"Online questionnaire administered through Google Forms",
    samplingMethod:"Voluntary questionnaire circulated through platforms, networks and personal contacts. Self-selected convenience sample; no probability selection or weighting is reported.",
    marginOfError:"Not applicable; no probability-sample margin of error is reported.",
    sponsor:"CAPPA; no external funding sponsor is identified in the report.",
    question:"The report asks about confidence in the credibility of the 2027 elections; the exact questionnaire wording is not reproduced in the executive summary.",
    results:[
      {label:"Very or somewhat confident",value:36.9,unit:"percent",note:"106 of 287 respondents."},
      {label:"No or little confidence",value:32.1,unit:"percent",note:"92 of 287 respondents: 72 had no confidence at all and 20 had little confidence."},
      {label:"Neutral",value:20.9,unit:"percent",note:"60 respondents."},
      {label:"Unsure",value:8.0,unit:"percent",note:"23 respondents."},
      {label:"No answer",value:2.1,unit:"percent",note:"6 respondents."}
    ],
    sourceUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    methodologyUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    limitations:["Small voluntary online convenience sample, not a probability sample.","The report explicitly says the findings cannot be generalised to the entire Nigerian electorate.","No weighting or margin of error is reported.","Election-confidence is distinct from party preference, candidate vote intention and turnout intention."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"cappa-2027-electoral-violence-concern-2026-11-30",
    title:"CAPPA — concern about electoral violence and intimidation",
    pollster:"Corporate Accountability and Public Participation Africa (CAPPA)",
    category:"election-risk-perception",
    fieldwork:"25 August–25 September 2026",
    publishedAt:"2026-11-30",
    sampleSize:287,
    population:"287 voluntary survey respondents; the report says young and working-age, educated and urban respondents formed the majority.",
    geography:"29 states and the Federal Capital Territory",
    mode:"Online questionnaire administered through Google Forms",
    samplingMethod:"Voluntary questionnaire circulated through platforms, networks and personal contacts. Self-selected convenience sample; no probability selection or weighting is reported.",
    marginOfError:"Not applicable; no probability-sample margin of error is reported.",
    sponsor:"CAPPA; no external funding sponsor is identified in the report.",
    question:"The report summarises respondents' concern about safety during the elections and experience of violence or intimidation in 2023; exact item wording is not reproduced in the executive summary.",
    results:[
      {label:"Concerned about electoral violence or intimidation",value:87.8,unit:"percent"},
      {label:"Very concerned",value:74.6,unit:"percent"},
      {label:"Witnessed or directly experienced violence or intimidation in 2023",value:23.0,unit:"percent",note:"Retrospective self-report, not an independently counted incident total."}
    ],
    sourceUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    methodologyUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    limitations:["Small voluntary online convenience sample, not a probability sample.","The report explicitly says the findings cannot be generalised to the entire Nigerian electorate.","Perceived concern and retrospective experience are not measured crime or incident rates.","No weighting or margin of error is reported."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"cappa-2027-vote-buying-perception-2026-11-30",
    title:"CAPPA — perceived prevalence of vote-buying",
    pollster:"Corporate Accountability and Public Participation Africa (CAPPA)",
    category:"election-risk-perception",
    fieldwork:"25 August–25 September 2026",
    publishedAt:"2026-11-30",
    sampleSize:287,
    population:"287 voluntary survey respondents; the report says young and working-age, educated and urban respondents formed the majority.",
    geography:"29 states and the Federal Capital Territory",
    mode:"Online questionnaire administered through Google Forms",
    samplingMethod:"Voluntary questionnaire circulated through platforms, networks and personal contacts. Self-selected convenience sample; no probability selection or weighting is reported.",
    marginOfError:"Not applicable; no probability-sample margin of error is reported.",
    sponsor:"CAPPA; no external funding sponsor is identified in the report.",
    question:"The report asks how common respondents consider vote-buying in their communities; exact questionnaire wording is not reproduced in the executive summary.",
    results:[
      {label:"Very or somewhat common",value:79.4,unit:"percent",note:"228 of 287 respondents; this is a perception measure, not an observed vote-buying rate."},
      {label:"Very common",value:58.9,unit:"percent",note:"169 respondents."},
      {label:"Somewhat common",value:20.6,unit:"percent",note:"59 respondents."}
    ],
    sourceUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    methodologyUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    limitations:["Small voluntary online convenience sample, not a probability sample.","The report explicitly says the findings cannot be generalised to the entire Nigerian electorate.","This is respondents' perception of how common vote-buying is, not a count of actual incidents or proven offences.","No weighting or margin of error is reported."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"cappa-2027-issue-priorities-2026-11-30",
    title:"CAPPA — issues respondents say will influence their 2027 choices",
    pollster:"Corporate Accountability and Public Participation Africa (CAPPA)",
    category:"issue-priorities",
    fieldwork:"25 August–25 September 2026",
    publishedAt:"2026-11-30",
    sampleSize:287,
    population:"287 voluntary survey respondents; the report says young and working-age, educated and urban respondents formed the majority.",
    geography:"29 states and the Federal Capital Territory",
    mode:"Online questionnaire administered through Google Forms",
    samplingMethod:"Voluntary questionnaire circulated through platforms, networks and personal contacts. Self-selected convenience sample; no probability selection or weighting is reported.",
    marginOfError:"Not applicable; no probability-sample margin of error is reported.",
    sponsor:"CAPPA; no external funding sponsor is identified in the report.",
    question:"The report asks which issues are likely to influence respondents' electoral choices in 2027; multiple responses were allowed.",
    results:[
      {label:"Personal security",value:64.5,unit:"percent"},
      {label:"Cost of living",value:57.5,unit:"percent"},
      {label:"Systemic corruption",value:42.2,unit:"percent"}
    ],
    sourceUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    methodologyUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    limitations:["Small voluntary online convenience sample, not a probability sample.","The report explicitly says the findings cannot be generalised to the entire Nigerian electorate.","Multiple responses were allowed; percentages do not sum to 100%.","No weighting or margin of error is reported."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"cappa-2027-election-information-environment-2026-11-30",
    title:"CAPPA — sources of election information",
    pollster:"Corporate Accountability and Public Participation Africa (CAPPA)",
    category:"election-information-environment",
    fieldwork:"25 August–25 September 2026",
    publishedAt:"2026-11-30",
    sampleSize:287,
    population:"287 voluntary survey respondents; the report says young and working-age, educated and urban respondents formed the majority.",
    geography:"29 states and the Federal Capital Territory",
    mode:"Online questionnaire administered through Google Forms",
    samplingMethod:"Voluntary questionnaire circulated through platforms, networks and personal contacts. Self-selected convenience sample; no probability selection or weighting is reported.",
    marginOfError:"Not applicable; no probability-sample margin of error is reported.",
    sponsor:"CAPPA; no external funding sponsor is identified in the report.",
    question:"The report summarises sources from which respondents obtain electoral news; multiple responses were allowed.",
    results:[
      {label:"At least one social-media or messaging platform",value:60.6,unit:"percent"},
      {label:"Online news platforms",value:61.7,unit:"percent"},
      {label:"Television",value:51.2,unit:"percent"},
      {label:"INEC official channels",value:22.3,unit:"percent",note:"The report identifies a smaller reach for direct institutional communication."}
    ],
    sourceUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    methodologyUrl:"https://cappaafrica.org/wp-content/uploads/2026/11/Our-Fears-Our-Expectation-bookdraft-2nd-edit.pdf",
    limitations:["Small voluntary online convenience sample, not a probability sample.","The report explicitly says the findings cannot be generalised to the entire Nigerian electorate.","Multiple responses were allowed; percentages do not sum to 100%.","No weighting or margin of error is reported."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:true,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"afrobarometer-nigeria-party-affinity-2026-11-27",
    title:"Afrobarometer — party identification / affinity (technical details incomplete)",
    pollster:"Afrobarometer; Nigeria fieldwork partner not identified in the release",
    category:"party-affinity",
    fieldwork:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    publishedAt:"2026-11-27",
    sampleSize:null,
    population:"Nigerians; eligible age and population definition are not stated in the release.",
    geography:"Nigeria; geographic coverage and sampling strata are not stated in the release.",
    mode:"Not stated in the 27 November 2026 release.",
    samplingMethod:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    marginOfError:"Not stated; cannot be calculated from the available release.",
    sponsor:"Afrobarometer; specific funding sponsor not stated in the release.",
    question:"The release reports whether respondents feel close to a political party; exact questionnaire wording is not reproduced.",
    results:[
      {label:"Do not feel close to any political party",value:66,unit:"percent"},
      {label:"Identify with a political party",value:33,unit:"percent"}
    ],
    sourceUrl:"https://www.afrobarometer.org/articles/run-up-to-nigerias-elections-marked-by-political-detachment-distrust-of-electoral-commission-afrobarometer-survey-shows/",
    methodologyUrl:"https://www.afrobarometer.org/countries/nigeria/",
    limitations:["The release does not state Nigeria fieldwork dates, sample size, mode, sampling design, weighting, margin of error or exact questionnaire wording.","No Nigeria-specific technical information form or downloadable data file was located for this release.","Do not assume the sample size or the June–July 2024 fieldwork line in a separate 11 November release applies to this 27 November release.","This is party affinity, not party preference or candidate vote intention; it is not eligible for any candidate-vote average."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"afrobarometer-nigeria-political-freedom-2026-11-27",
    title:"Afrobarometer — perceived political freedoms (technical details incomplete)",
    pollster:"Afrobarometer; Nigeria fieldwork partner not identified in the release",
    category:"political-freedom",
    fieldwork:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    publishedAt:"2026-11-27",
    sampleSize:null,
    population:"Nigerians; eligible age and population definition are not stated in the release.",
    geography:"Nigeria; geographic coverage and sampling strata are not stated in the release.",
    mode:"Not stated in the 27 November 2026 release.",
    samplingMethod:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    marginOfError:"Not stated; cannot be calculated from the available release.",
    sponsor:"Afrobarometer; specific funding sponsor not stated in the release.",
    question:"The release summarises perceived freedom to choose whom to vote for, join political organisations and express opinions; exact wording is not reproduced.",
    results:[
      {label:"Feel free to choose whom to vote for without pressure",value:88,unit:"percent"},
      {label:"Feel completely free to choose whom to vote for",value:69,unit:"percent"},
      {label:"Feel free to join any political organisation",value:80,unit:"percent"},
      {label:"Feel free to say what they think",value:56,unit:"percent"}
    ],
    sourceUrl:"https://www.afrobarometer.org/articles/run-up-to-nigerias-elections-marked-by-political-detachment-distrust-of-electoral-commission-afrobarometer-survey-shows/",
    methodologyUrl:"https://www.afrobarometer.org/countries/nigeria/",
    limitations:["The release does not state Nigeria fieldwork dates, sample size, mode, sampling design, weighting, margin of error or exact questionnaire wording.","No Nigeria-specific technical information form or downloadable data file was located for this release.","These are perceived freedoms, not a measure of actual coercion or a candidate preference.","Not eligible for any candidate-vote average."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"afrobarometer-nigeria-electoral-inducement-2026-11-27",
    title:"Afrobarometer — stated response to an offer of money or gifts for votes",
    pollster:"Afrobarometer; Nigeria fieldwork partner not identified in the release",
    category:"electoral-inducement-attitude",
    fieldwork:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    publishedAt:"2026-11-27",
    sampleSize:null,
    population:"Respondents who said they were somewhat or very likely to vote in the upcoming presidential election; the underlying base count is not stated in the release.",
    geography:"Nigeria; geographic coverage and sampling strata are not stated in the release.",
    mode:"Not stated in the 27 November 2026 release.",
    samplingMethod:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    marginOfError:"Not stated; cannot be calculated from the available release.",
    sponsor:"Afrobarometer; specific funding sponsor not stated in the release.",
    question:"The release paraphrases a hypothetical offer of money or a gift in exchange for a vote; exact questionnaire wording is not reproduced.",
    results:[
      {label:"Would accept the inducement but vote for preferred candidate",value:52,unit:"percent",note:"Denominator is respondents who said they were somewhat or very likely to vote, not the full sample."},
      {label:"Would reject the inducement outright",value:39,unit:"percent",note:"Denominator is respondents who said they were somewhat or very likely to vote."}
    ],
    sourceUrl:"https://www.afrobarometer.org/articles/run-up-to-nigerias-elections-marked-by-political-detachment-distrust-of-electoral-commission-afrobarometer-survey-shows/",
    methodologyUrl:"https://www.afrobarometer.org/countries/nigeria/",
    limitations:["The release does not state Nigeria fieldwork dates, sample size, mode, sampling design, weighting, margin of error or exact questionnaire wording.","The denominator is the 64% who said they were somewhat or very likely to vote; it is not the full sample.","This is a hypothetical stated attitude, not observed vote-buying behaviour or proof of an offence.","Not eligible for any candidate-vote average."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:false,
    eligibleForCandidateAverage:false
  },
  {
    id:"afrobarometer-nigeria-inec-trust-2026-11-27",
    title:"Afrobarometer — trust in INEC (technical details incomplete)",
    pollster:"Afrobarometer; Nigeria fieldwork partner not identified in the release",
    category:"institutional-trust",
    fieldwork:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    publishedAt:"2026-11-27",
    sampleSize:null,
    population:"Nigerians; eligible age and population definition are not stated in the release.",
    geography:"Nigeria; geographic coverage and sampling strata are not stated in the release.",
    mode:"Not stated in the 27 November 2026 release.",
    samplingMethod:"Not stated in the 27 November 2026 release; no Nigeria-specific technical information form was located.",
    marginOfError:"Not stated; cannot be calculated from the available release.",
    sponsor:"Afrobarometer; specific funding sponsor not stated in the release.",
    question:"The release summarises trust in the Independent National Electoral Commission; exact questionnaire wording and response categories are not reproduced.",
    results:[
      {label:"Trust INEC",value:20,unit:"percent",note:"Approximate interpretation of the release's wording 'one in five'; not a full response distribution."}
    ],
    sourceUrl:"https://www.afrobarometer.org/articles/run-up-to-nigerias-elections-marked-by-political-detachment-distrust-of-electoral-commission-afrobarometer-survey-shows/",
    methodologyUrl:"https://www.afrobarometer.org/countries/nigeria/",
    limitations:["The release does not state Nigeria fieldwork dates, sample size, mode, sampling design, weighting, margin of error or exact questionnaire wording.","The 20% value is a rounded rendering of 'one in five' in the release.","Institutional trust is not the same as confidence in the credibility of the 2027 election.","Not eligible for any candidate-vote average."],
    finalBallotMatched:false,
    probabilitySample:false,
    methodologyPublished:false,
    nationalScope:false,
    eligibleForCandidateAverage:false
  }
];

export type CandidateVotePoll = PollRecord & {
  category:"candidate-vote-intention";
  eligibleForCandidateAverage:true;
  pollsterId:string;
  effectiveSampleSize:number;
  fieldworkEndDate:string;
  candidateShares:Record<string,number>;
};

export type PollingAverage = {
  asOf:string;
  pollCount:number;
  pollsters:string[];
  candidateShares:Record<string,number>;
  method:string;
  note:string;
};

/**
 * Descriptive aggregation of comparable, published candidate-support polls.
 * It does not estimate who will win, calculate electoral probabilities, or
 * turn approval/party preference/online votes into candidate vote intention.
 */
export function calculatePollingAverage(
  sourcePolls:PollRecord[] = polls,
  asOf = new Date("2026-11-29T00:00:00Z"),
):PollingAverage|null {
  const eligible=sourcePolls.filter((poll):poll is CandidateVotePoll =>
    poll.category==="candidate-vote-intention" &&
    poll.eligibleForCandidateAverage &&
    poll.finalBallotMatched &&
    poll.probabilitySample &&
    poll.methodologyPublished &&
    poll.nationalScope
  );
  const latestByPollster=new Map<string,CandidateVotePoll>();
  for(const poll of eligible){
    const previous=latestByPollster.get(poll.pollsterId);
    if(!previous||poll.fieldwork>previous.fieldwork)latestByPollster.set(poll.pollsterId,poll);
  }
  const comparable=[...latestByPollster.values()];
  const pollsters=[...new Set(comparable.map(p=>p.pollsterId))];
  if(comparable.length<3||pollsters.length<3)return null;

  const totals:Record<string,number>={};
  const weights:Record<string,number>={};
  for(const poll of comparable){
    const fieldworkEnd=new Date(poll.fieldworkEndDate+"T00:00:00Z");
    const ageDays=Math.max(0,(asOf.getTime()-fieldworkEnd.getTime())/86400000);
    const weight=Math.sqrt(poll.effectiveSampleSize)*Math.pow(0.5,ageDays/30);
    for(const [candidate,share] of Object.entries(poll.candidateShares)){
      totals[candidate]=(totals[candidate]||0)+share*weight;
      weights[candidate]=(weights[candidate]||0)+weight;
    }
  }
  const candidateShares:Record<string,number>={};
  for(const candidate of Object.keys(totals)){
    if(weights[candidate])candidateShares[candidate]=Math.round(totals[candidate]/weights[candidate]*10)/10;
  }
  return {
    asOf:asOf.toISOString().slice(0,10),
    pollCount:comparable.length,
    pollsters,
    candidateShares,
    method:"Latest qualifying national probability-sample poll per independent pollster; weight = square root of effective sample size × 30-day half-life recency factor.",
    note:"This is a descriptive weighted average of reported survey support only. It is not a forecast, win probability, electoral-college model or prediction of the result.",
  };
}

export const pollingEstimatorRules = [
  "Only candidate-vote-intention surveys naming the published INEC final candidate field can enter the national average.",
  "The survey must target Nigerian eligible voters nationally using a documented probability sample. Convenience, opt-in, campaign-run and self-selected online polls are excluded from the average but may be displayed separately with their limitations.",
  "The poll must publish fieldwork dates, sample size, questionnaire or exact vote-intention question, sampling design, mode, weighting and a source that can be checked.",
  "Use the latest qualifying wave per independent pollster to avoid repeatedly counting one organisation's overlapping samples.",
  "Descriptive weight = square root of effective sample size multiplied by a 30-day half-life recency factor. Any design effect or published effective sample size must be used where available.",
  "Publish an average only when at least three independent pollsters have qualifying polls in the comparison window. Otherwise display the polls separately and state why the average is withheld.",
  "Do not pool candidate vote intention with party preference, government approval, turnout intention, social-media polls, mock ballots or election-confidence surveys.",
  "Do not translate the average into a candidate's chance of winning, a forecasted winner, a state-by-state projection or a numerical electoral probability.",
  "Every displayed poll keeps its published date, fieldwork period, sample, population, geography, pollster, sponsor, method, margin of error and limitations.",
];

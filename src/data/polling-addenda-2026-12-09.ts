import type {PollRecord} from "@/data/polling-data";

/**
 * 9 December 2026 desk addendum; source re-audited 11 December.
 * SBM's original Wave 3 PDF supersedes the earlier secondary-source-only
 * description. This is an unweighted respondent snapshot, not a national
 * estimate or forecast, and is excluded from the national candidate average.
 */
export const additionalPolls:PollRecord[]=[
 {
  id:"sbm-voter-sentiment-wave-3",
  title:"SBM Voter Sentiment Tracker — Wave 3: Turnout, Mood and the Shape of the 2027 Ballot",
  pollster:"SBM Intelligence / SB Morgen",
  category:"candidate-vote-intention",
  fieldwork:"21–29 November 2026; report says final responses were entered early 30 November",
  publishedAt:"2026-12-09",
  sampleSize:1135,
  population:"Registered voters who agreed to be interviewed; 1,144 total responses collected, with 9 unregistered respondents excluded from analysis",
  geography:"14 states across the six geopolitical zones. The report lists 11 state samples of approximately 100–112 plus four single-response entries from Kaduna, Delta and Ogun. It is not a nationally representative electorate estimate.",
  mode:"Face-to-face interviews. In Rivers and Cross River, poor mobile-data coverage led teams to record responses on paper and enter them later.",
  samplingMethod:"The report explicitly describes the analytical sample as unweighted and says it was not adjusted to match population distributions by state, age, gender, education or another parameter, nor benchmarked against INEC registration data or historical turnout. The report also acknowledges a sample skew: 58.9% male, 82.3% urban, and 48.8% with a university degree or postgraduate qualification (73.5% including OND/polytechnic/NCE). Recruitment/selection detail should be interpreted alongside these limitations.",
  marginOfError:"The report states a design-adjusted national margin of error of ±2.9 percentage points at 95% confidence, assuming maximum variance. This is methodologically difficult to reconcile with its repeated statement that the sample is unweighted and not population-adjusted; do not present ±2.9 as a conventional probability-sample guarantee.",
  sponsor:"SBM Intelligence says it is an independent research organisation and that it undertakes commissioned polling, but the Wave 3 report does not identify an external commissioning client. Do not infer a sponsor.",
  question:"Section D is titled 'The Presidential Race' and reports a vote-intention table. The report's exact questionnaire item wording is not reproduced in the accessible table; do not quote the earlier secondary-source paraphrase as verbatim wording.",
  results:[
   {label:"Peter Obi",value:49.1,unit:"percent",note:"Unweighted share of the 1,135 registered-voter respondents; not a national estimate."},
   {label:"Atiku Abubakar",value:21.8,unit:"percent",note:"Unweighted respondent share; not a national estimate."},
   {label:"Bola Tinubu",value:17.3,unit:"percent",note:"Unweighted respondent share; not a national estimate."},
   {label:"Other candidates",value:5.7,unit:"percent",note:"Aggregate category; individual candidates are not itemised in the national row."},
   {label:"Unsure",value:2.4,unit:"percent",note:"As printed in the original report."},
   {label:"No vote",value:1.9,unit:"percent",note:"As printed in the original report."}
  ],
  sourceUrl:"https://www.sbmintel.com/wp-content/uploads/2026/12/202612_VST-Wave-3.pdf",
  methodologyUrl:"https://www.sbmintel.com/2026/12/the-sbm-voter-sentiment-tracker-turnout-mood-and-the-shape-of-the-2027-ballot/",
  limitations:[
   "Original PDF now checked. It reports 1,144 responses collected; nine respondents said they were not registered and were excluded, leaving 1,135 registered-voter responses.",
   "All interviews were face to face. In Rivers and Cross River, poor mobile-data coverage led to paper recording followed by later data entry.",
   "The report repeatedly states that the sample is unweighted and not adjusted to match the electorate by state, age, gender, education or another parameter, and is not benchmarked against INEC registration data or historical turnout.",
   "The sample profile is skewed: 58.9% male and 82.3% urban; 48.8% hold a university degree or postgraduate qualification (73.5% including OND/polytechnic/NCE). The report itself flags that these skews may affect findings.",
   "The report gives a design-adjusted national margin of error of ±2.9 points at 95% confidence, while also describing the data as unweighted and not population-adjusted. This internal methodological tension is unresolved; do not present the margin as a conventional probability-sample guarantee.",
   "The six printed presidential vote-intention categories sum to 98.2%, leaving 1.8 percentage points unexplained. Do not normalise, redistribute or invent a missing category.",
   "The report itself says it is not a forecast and that the sample does not describe the Nigerian electorate. It is excluded from Sabi's national candidate average and must not be converted into a national ranking or win probability.",
   "Subgroup findings have wider margins and should not be treated as definitive; the report gives especially wide uncertainty for small subgroups."
  ],
  finalBallotMatched:true,
  probabilitySample:false,
  methodologyPublished:true,
  nationalScope:false,
  eligibleForCandidateAverage:false
 }
];

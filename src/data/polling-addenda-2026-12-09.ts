import type {PollRecord} from "@/data/polling-data";

/**
 * 9 December 2026 desk addendum.
 * This is a source-attributed, non-probability candidate-vote-intention snapshot.
 * It is displayed separately and cannot enter the national polling average.
 */
export const additionalPolls:PollRecord[]=[
 {
  id:"sbm-voter-sentiment-wave-3",
  title:"SBM Voter Sentiment Tracker — Wave 3: Turnout, Mood and the Shape of the 2027 Ballot",
  pollster:"SBM Intelligence",
  category:"candidate-vote-intention",
  fieldwork:"21–29 November 2026; final responses reportedly entered early 30 November",
  publishedAt:"2026-12-09",
  sampleSize:1135,
  population:"Registered voters who agreed to be interviewed",
  geography:"14 states; the six geopolitical zones are represented in the published regional breakdown. The accessible report does not establish a nationally representative sample.",
  mode:"Not stated in the accessible secondary account; original report not retrieved",
  samplingMethod:"Unweighted sample. SBM says it was not adjusted by state, age, gender or education and was not benchmarked against INEC registration data or historical turnout. Recruitment in markets and public places may favour people willing to stop and discuss politics.",
  marginOfError:"Not applicable as a conventional probability-sample margin of error; sampling is unweighted/non-probability as described in the accessible account.",
  sponsor:"SBM Intelligence (publisher/pollster); external commissioning sponsor not stated in the accessible account.",
  question:"The published secondary account paraphrases the item as asking who respondents would vote for if the election were held tomorrow. Exact questionnaire wording and response options were not accessible.",
  results:[
   {label:"Peter Obi",value:49.1,unit:"percent",note:"Share reported by Nairametrics on 9 December 2026; denominator and full tabulation await the original SBM report."},
   {label:"Atiku Abubakar",value:21.8,unit:"percent",note:"As reported; not a national estimate."},
   {label:"Bola Tinubu",value:17.3,unit:"percent",note:"As reported; not a national estimate."},
   {label:"Other candidates",value:5.7,unit:"percent",note:"Aggregate category; individual candidates not itemised in the accessible account."},
   {label:"Unsure",value:2.4,unit:"percent",note:"As reported in the candidate-vote passage."},
   {label:"Would not vote",value:1.9,unit:"percent",note:"As reported."}
  ],
  sourceUrl:"https://nairametrics.com/2026/12/09/peter-obi-gets-49-1-vote-intention-atiku-and-tinubu-trail-in-sbm-survey/",
  methodologyUrl:"https://www.sbmintel.com/",
  limitations:[
   "The accessible 9 December account says the 1,135-person sample is unweighted and is not adjusted to the population by state, age, gender or education.",
   "The sample was not benchmarked against INEC registration data or historical turnout.",
   "SBM cautions that respondents who agreed to be interviewed may differ from the wider electorate; public-place recruitment can favour people willing to stop and discuss politics.",
   "The original Wave 3 report and questionnaire were not retrievable during this desk run. Exact question wording, state-level sample allocation, response rate, detailed recruitment protocol and external sponsor therefore remain unverified.",
   "The six published candidate-response categories sum to 98.2%, leaving 1.8 percentage points unexplained in the accessible account. Do not normalise, redistribute or infer the missing category.",
   "This is a respondent snapshot, not a national estimate, poll average, forecast, candidate ranking or win probability."
  ],
  finalBallotMatched:true,
  probabilitySample:false,
  methodologyPublished:false,
  nationalScope:false,
  eligibleForCandidateAverage:false
 }
];

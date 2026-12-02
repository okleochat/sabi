import type {Metadata} from "next";
import Link from "next/link";
import ShareCard from "@/app/components/ShareCard";
import {calculatePollingAverage,polls,pollingCatalogueSource,pollingResearchCutoff,pollingEstimatorRules} from "@/data/polling-data";

export const metadata:Metadata={title:"2027 Polling Desk — surveys, methods & public mood"};
export const dynamic="force-static";

const categoryLabel:Record<string,string>={
 "party-preference":"PARTY PREFERENCE",
 "party-affinity":"PARTY AFFINITY / IDENTIFICATION",
 "candidate-vote-intention":"CANDIDATE VOTE INTENTION",
 "turnout-confidence":"TURNOUT INTENTION",
 "election-confidence":"ELECTION CONFIDENCE",
 "government-approval":"GOVERNMENT APPROVAL",
 "candidate-favourability":"CANDIDATE NET FAVOURABILITY",
 "candidate-choice-stability":"CANDIDATE CHOICE STABILITY",
 "economic-perception":"ECONOMIC PERCEPTION",
 "election-risk-perception":"ELECTION-RISK PERCEPTION",
 "issue-priorities":"VOTER ISSUE PRIORITIES",
 "candidate-choice-criteria":"CANDIDATE CHOICE CRITERIA",
 "political-freedom":"PERCEIVED POLITICAL FREEDOMS",
 "electoral-inducement-attitude":"ELECTORAL INDUCEMENT ATTITUDES",
 "institutional-trust":"INSTITUTIONAL TRUST",
 "election-information-environment":"ELECTION INFORMATION SOURCES",
};

export default function PollingDeskPage(){
 const average=calculatePollingAverage();
 const partyPolls=polls.filter(p=>p.category==="party-preference");
 const candidateVoteSnapshots=polls.filter(p=>p.category==="candidate-vote-intention");
 const publicMood=polls.filter(p=>p.category!=="party-preference"&&p.category!=="candidate-vote-intention");
 return <div className="page-shell">
  <section className="page-intro">
   <div className="eyebrow"><span/>SABI POLLING DESK / NIGERIA 2027</div>
   <h1>WHAT PEOPLE<br/>ARE SAYING.<br/><em>WHAT THE POLLS</em><br/>CAN PROVE.</h1>
   <p>Independent poll monitoring with the dates, samples, questions and methods left in the open. A survey is evidence about the people it interviewed; it is not an election result.</p>
   <div className="hero-buttons" style={{marginTop:22}}>
    <Link className="btn black" href="#published-polls">EXPLORE THE POLLS ↘</Link>
    <a className="underlink" href="https://inecnigeria.org/press/updated-list-of-candidates-for-2027-presidential-election" target="_blank" rel="noreferrer">OFFICIAL INEC CANDIDATE LIST ↗</a>
   </div>
  </section>
  <section className="page-section">
   <ShareCard kind="SABI POLLING DESK" kicker="NIGERIA / 2027" title="Polls, with the methods attached." summary="Track what has actually been measured, who was interviewed, how they were selected and what the survey can legitimately tell us." details={[{label:"Published survey records",value:String(polls.length)},{label:"Candidate vote averages",value:average?"Available":"Withheld"},{label:"Research checked",value:"30 Nov 2026"}]} path="/polls"/>
   <div className="poll-status-panel">
    <div>
     <div className="eyebrow">NATIONAL CANDIDATE VOTE-INTENTION ESTIMATE</div>
     <div className="poll-status-value">{average?"POLLING AVERAGE AVAILABLE":"NOT YET CALCULATED"}</div>
     <p>{average?average.note:"As of 2 December 2026, no published survey meets Sabi's entry rules for a final-ballot, national probability-sample average. Two self-selected online ticket exercises are shown separately as context only; neither meets the sampling, question-transparency and final-ballot requirements. Party preference, candidate favourability, turnout intention, government approval, economic perception and election-confidence measures remain separate; none is converted into candidate vote intention."}</p>
    </div>
    <div className="poll-status-meta">
     <div className="eyebrow">WHEN THE AVERAGE CAN APPEAR</div>
     <strong>3 independent qualifying pollsters</strong>
     <span>Final INEC candidate field · national probability sample · full methods · recent fieldwork</span>
    </div>
   </div>
   {average?<section className="poll-average-section">
    <div className="eyebrow">DESCRIPTIVE SUPPORT AVERAGE / NOT A FORECAST</div>
    <h2>REPORTED SURVEY SUPPORT.</h2>
    <p className="notice">{average.method}. This measurement does not estimate who will win.</p>
    <div className="poll-average-grid">{Object.entries(average.candidateShares).map(([name,value])=><div className="poll-average-row" key={name}><strong>{name}</strong><span>{value.toFixed(1)}%</span></div>)}</div>
    <div className="source-note">Based on {average.pollCount} independent pollsters. Updated {average.asOf}. {average.note}</div>
   </section>:null}
  </section>
  <section id="published-polls" className="profile-research">
   <div className="eyebrow"><span/>PUBLISHED POLL RECORDS / {partyPolls.length} PARTY-PREFERENCE WAVES</div>
   <h2>PARTY PREFERENCE<br/>IS NOT A BALLOT.</h2>
   <p className="notice">The two SBM waves below ask about party preference, not a vote between the final named presidential candidates. Their samples and published methods differ; Sabi displays them separately and does not average them or convert party shares into candidate support.</p>
   <div className="poll-record-grid">
    {partyPolls.map(poll=><article className="poll-record-card" key={poll.id}>
     <div className="eyebrow">{categoryLabel[poll.category]} / {poll.pollster}</div>
     <h3>{poll.title}</h3>
     <div className="poll-metadata-grid">
      <div><span>FIELDWORK</span><strong>{poll.fieldwork}</strong></div>
      <div><span>PUBLISHED</span><strong>{poll.publishedAt}</strong></div>
      <div><span>SAMPLE</span><strong>{poll.sampleSize?.toLocaleString("en-NG")||"Not published"}</strong></div>
      <div><span>GEOGRAPHY</span><strong>{poll.geography}</strong></div>
      <div><span>MODE</span><strong>{poll.mode}</strong></div>
      <div><span>SPONSOR</span><strong>{poll.sponsor}</strong></div>
      <div><span>QUESTION</span><strong>{poll.question||"Not published in the source located"}</strong></div>
      <div><span>MARGIN OF ERROR</span><strong>{poll.marginOfError}</strong></div>
     </div>
     <div className="poll-results-list">
      {poll.results.map(result=><div className="poll-result" key={result.label}>
       <div className="poll-result-head"><strong>{result.label}</strong><b>{result.value.toFixed(1)}%</b></div>
       <div className="poll-track"><span style={{width:Math.min(100,Math.max(0,result.value))+"%"}}/></div>
       {result.note?<small>{result.note}</small>:null}
      </div>)}
     </div>
     {poll.candidateSentiment?.length?<div className="poll-sentiment-panel">
      <div className="eyebrow">CANDIDATE NET FAVOURABILITY / NOT VOTE SHARE</div>
      {poll.candidateSentiment.map(item=><div className="poll-sentiment-row" key={item.candidate}>
       <strong>{item.candidate}</strong><b>{item.value>0?"+":""}{item.value.toFixed(1)} points</b>
       {item.note?<small>{item.note}</small>:null}
      </div>)}
      <p className="notice">Net favourability is a separate survey measure; it does not mean the same percentage would vote for the person.</p>
     </div>:null}
     <p className="poll-method"><b>Who was asked:</b> {poll.population}</p>
     <p className="poll-method"><b>Sampling:</b> {poll.samplingMethod}</p>
     <div className="poll-limitations"><strong>LIMITATIONS</strong><ul>{poll.limitations.map(x=><li key={x}>{x}</li>)}</ul></div>
     <div className="poll-source-links"><a href={poll.sourceUrl} target="_blank" rel="noreferrer">OPEN POLL RECORD ↗</a>{poll.methodologyUrl?<a href={poll.methodologyUrl} target="_blank" rel="noreferrer">METHODOLOGY / SOURCE ↗</a>:null}</div>
     <div className="poll-ineligible">NOT INCLUDED IN THE NATIONAL CANDIDATE-SUPPORT AVERAGE</div>
    </article>)}
   </div>
  </section>
  {candidateVoteSnapshots.length>0?<section className="profile-research">
   <div className="eyebrow"><span/>NON-PROBABILITY CANDIDATE-VOTE SNAPSHOTS / {candidateVoteSnapshots.length}</div>
   <h2>RESPONSE COUNTS<br/>ARE NOT A NATIONAL POLL.</h2>
   <p className="notice">These online exercises are shown because they circulated publicly. Participation was self-selected and/or organised by a movement with a position in the contest. They are not representative surveys and are excluded from every candidate average, ranking and forecast.</p>
   <div className="poll-record-grid">{candidateVoteSnapshots.map(poll=><article className="content-card poll-record" key={poll.id}>
    <div className="eyebrow">CANDIDATE VOTE INTENTION / NOT REPRESENTATIVE</div>
    <h3>{poll.pollster}</h3>
    <p>{poll.fieldwork} · Published {poll.publishedAt}</p>
    <div className="poll-meta-grid">
     <div><span>RESPONSES</span><strong>{poll.sampleSize?.toLocaleString("en-NG")||"Not published"}</strong></div>
     <div><span>POPULATION</span><strong>{poll.population}</strong></div>
     <div><span>GEOGRAPHY</span><strong>{poll.geography}</strong></div>
     <div><span>MODE</span><strong>{poll.mode}</strong></div>
     <div><span>SPONSOR</span><strong>{poll.sponsor}</strong></div>
     <div><span>QUESTION WORDING</span><strong>{poll.question||"Not published in the source located"}</strong></div>
     <div><span>SAMPLING</span><strong>{poll.samplingMethod}</strong></div>
     <div><span>MARGIN OF ERROR</span><strong>{poll.marginOfError}</strong></div>
    </div>
    <div className="poll-results"><h4>REPORTED RESULTS — PARTICIPANTS ONLY</h4>{poll.results.map(result=><div className="poll-result" key={result.label}><span>{result.label}</span><strong>{result.value}{result.unit==="percent"?"%":""}</strong></div>)}</div>
    <div className="poll-limitations"><h4>WHY THIS IS NOT A NATIONAL ESTIMATE</h4><ul>{poll.limitations.map(item=><li key={item}>{item}</li>)}</ul></div>
    <div className="poll-source-links"><a href={poll.sourceUrl} target="_blank" rel="noreferrer">OPEN REPORTED RESULTS ↗</a>{poll.methodologyUrl?<a href={poll.methodologyUrl} target="_blank" rel="noreferrer">METHODOLOGY CROSS-CHECK ↗</a>:null}</div>
   </article>)}</div>
  </section>:null}
  <section className="profile-research">
   <div className="eyebrow"><span/>PUBLIC OPINION / SEPARATE MEASURES</div>
   <h2>TURNOUT, TRUST<br/>AND PUBLIC MOOD.</h2>
   <p className="notice">Turnout intention, candidate favourability, government approval, economic perception, issue priorities and election confidence are separate measures. None is a candidate vote share or a forecast.</p>
   <div className="poll-record-grid">
    {publicMood.map(poll=><article className="poll-record-card" key={poll.id}>
     <div className="eyebrow">{categoryLabel[poll.category]} / {poll.pollster}</div><h3>{poll.title}</h3>
     <div className="poll-metadata-grid">
      <div><span>FIELDWORK</span><strong>{poll.fieldwork}</strong></div><div><span>PUBLISHED</span><strong>{poll.publishedAt}</strong></div>
      <div><span>SAMPLE</span><strong>{poll.sampleSize?.toLocaleString("en-NG")||"Not published"}</strong></div><div><span>GEOGRAPHY</span><strong>{poll.geography}</strong></div>
      <div><span>MODE</span><strong>{poll.mode}</strong></div><div><span>SPONSOR</span><strong>{poll.sponsor}</strong></div><div><span>QUESTION</span><strong>{poll.question||"Not published in the source located"}</strong></div><div><span>MARGIN OF ERROR</span><strong>{poll.marginOfError}</strong></div>
     </div>
     {poll.results.length>0?<div className="poll-results-list">{poll.results.map(result=><div className="poll-result" key={result.label}>
      <div className="poll-result-head"><strong>{result.label}</strong><b>{result.value.toFixed(1)}%</b></div><div className="poll-track"><span style={{width:Math.min(100,Math.max(0,result.value))+"%"}}/></div>{result.note?<small>{result.note}</small>:null}
     </div>)}</div>:null}
     {poll.candidateSentiment?.length?<div className="poll-sentiment-panel"><strong>CANDIDATE NET FAVOURABILITY — NOT VOTE SHARE</strong>{poll.candidateSentiment.map(item=><div className="poll-result" key={item.candidate}><div className="poll-result-head"><span>{item.candidate}</span><b>{item.value>0?"+":""}{item.value.toFixed(1)} points</b></div>{item.note?<small>{item.note}</small>:null}</div>)}</div>:null}
     <p className="poll-method"><b>Who was asked:</b> {poll.population}</p><p className="poll-method"><b>Sampling:</b> {poll.samplingMethod}</p>
     <div className="poll-limitations"><strong>LIMITATIONS</strong><ul>{poll.limitations.map(x=><li key={x}>{x}</li>)}</ul></div>
     <div className="poll-source-links"><a href={poll.sourceUrl} target="_blank" rel="noreferrer">OPEN PRIMARY RELEASE ↗</a>{poll.methodologyUrl?<a href={poll.methodologyUrl} target="_blank" rel="noreferrer">METHODOLOGY / CROSS-CHECK ↗</a>:null}</div>
     <div className="poll-ineligible">NOT A CANDIDATE VOTE-INTENTION POLL</div>
    </article>)}
   </div>
  </section>
  <section className="profile-research">
   <div className="eyebrow"><span/>THE INDEPENDENT ESTIMATOR / VERSION 1.0</div>
   <h2>NO GUESSWORK.<br/>NO MADE-UP ODDS.</h2>
   <p className="notice">Sabi's estimator is a transparent aggregation of eligible polling measurements. It is not an election forecast and will not publish a candidate's probability of winning.</p>
   <div className="poll-rules-list">{pollingEstimatorRules.map((rule,i)=><div key={rule}><b>{String(i+1).padStart(2,"0")}</b><p>{rule}</p></div>)}</div>
   <div className="source-note">Polling catalogue checked {pollingResearchCutoff}. Discovery cross-check: {pollingCatalogueSource.publisher}, last updated {pollingCatalogueSource.lastUpdated}. <a href={pollingCatalogueSource.url} target="_blank" rel="noreferrer">OPEN POLL CATALOGUE ↗</a>. Sabi preserves contradictory methodology details instead of silently resolving them.</div>
  </section>
  <section className="page-section"><div className="eyebrow"><span/>SEND A POLL OR CORRECTION</div><h2>GOT A POLL?<br/>SHOW US THE METHOD.</h2><p>Send the original release, questionnaire, fieldwork dates and sample design to the Sabi newsroom. We will list it only when its scope and limitations can be checked.</p><Link className="btn black" href="/sabi-check">SUBMIT A CLAIM OR SOURCE ↗</Link></section>
 </div>;
}

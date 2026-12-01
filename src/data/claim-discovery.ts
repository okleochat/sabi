import { claimResearchUpdates, publishedSpotlightMeta, type ClaimResearchUpdate } from "./claim-research-updates";

export type ClaimSpotlight = {
  id: string;
  title: string;
  claim: string;
  summary: string;
  topic: string;
  topicKey: string;
  subject: string;
  speaker: string;
  speakerRole: string;
  subjectKey: string;
  relatedSubjectKeys?: string[];
  impact: "positive" | "negative" | "mixed" | "neutral" | "unclear";
  impactNote: string;
  sourcePublisher: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceDate: string;
  reportedAt: string;
  priority: number;
  featured: boolean;
  priorityReason: string;
  claimType: "public-statement" | "campaign-promise" | "election-information" | "statistics" | "policy";
  context: string;
  researchUpdate?: ClaimResearchUpdate & { publishedSlug?: string; assessmentType?: string };
  supportingSources?: Array<{ publisher: string; title: string; url: string }>;
};

// Editorially selected claims and live public debates with traceable coverage.
// "Trending" is an editorial radar, not a measured X engagement ranking.
const claimSpotlightRecords: ClaimSpotlight[] = [
  {
    id: "inec-voter-register-cleanup",
    title: "INEC removed 1.6 million invalid voter records. Does that settle the register concerns?",
    claim: "INEC said it removed 1,608,660 confirmed invalid registrations and 873 separate records belonging to verified deceased persons after reviewing the preliminary voters' register.",
    summary: "The commission also said 54 officials across 10 states had been identified for disciplinary action. The key questions are what the clean-up covered, how the reported irregularities were adjudicated, and what remains in the final register.",
    topic: "Elections & INEC",
    topicKey: "elections",
    subject: "INEC",
    speaker: "Mahmood Yakubu",
    speakerRole: "INEC Chairman",
    subjectKey: "inec",
    impact: "mixed",
    impactNote: "The register-cleaning action is positive for integrity, but the arithmetic discrepancy and unresolved register-quality questions keep the effect mixed.",
    sourcePublisher: "TheCable",
    sourceTitle: "INEC removes 1.6m invalid voter registrations, identifies 54 officials for disciplinary action",
    sourceUrl: "https://www.thecable.ng/inec-removes-1-6m-invalid-voter-registrations-identifies-54-officials-for-disciplinary-action/",
    sourceDate: "9 Nov 2026",
    reportedAt: "2026-11-09",
    priority: 5,
    featured: true,
    priorityReason: "The credibility of the voter register affects every party and every voter.",
    claimType: "election-information",
    context: "INEC attributed the removals to biometric screening and complaints raised during the public display of the preliminary register. The figures do not, by themselves, prove that every concern about the register has been resolved.",
    supportingSources: [
      { publisher: "Premium Times", title: "INEC removes 1.6 million names from voters' register, fingers 54 officials", url: "https://www.premiumtimesng.com/news/top-news/924021-inec-removes-1-6-million-names-from-voters-register-fingers-54-officials.html" },
      { publisher: "Punch", title: "2027: INEC deletes 1.6m voter records, probes 54 officials", url: "https://punchng.com/2027-inec-deletes-1-6m-voter-records-probes-54-officials/" }
    ]
  },
  {
    id: "serap-inec-voter-register-lawsuit",
    title: "SERAP has sued over suspected AI-generated photos in the voters' register. What is actually alleged?",
    claim: "SERAP said it filed a suit asking the Federal High Court to compel the Nigeria Data Protection Commission to investigate suspected AI-generated photographs and other alleged irregularities in INEC's preliminary voters' register.",
    summary: "The filing is evidence that a legal challenge was brought; it is not proof that the alleged manipulation occurred or that INEC deliberately altered the register. The court proceedings and any independent examination are the next evidence to follow.",
    topic: "Elections & INEC",
    topicKey: "elections",
    subject: "INEC / SERAP / NDPC",
    speaker: "Socio-Economic Rights and Accountability Project (SERAP)",
    speakerRole: "Civil society organisation; individual legal representative not specified in the source",
    subjectKey: "inec",
    relatedSubjectKeys: ["serap","ndpc"],
    impact: "negative",
    impactNote: "The lawsuit raises adverse questions about INEC's register controls; the allegations are not a finding of manipulation.",
    sourcePublisher: "Punch",
    sourceTitle: "SERAP sues NDPC, INEC over AI manipulation of voters' register",
    sourceUrl: "https://punchng.com/serap-sues-ndpc-inec-over-ai-manipulation-of-voters-register/",
    sourceDate: "22 Nov 2026",
    reportedAt: "2026-11-22",
    priority: 5,
    featured: true,
    priorityReason: "The allegations concern voter data, privacy and confidence in the electoral register.",
    claimType: "election-information",
    context: "The suit asks for an independent investigation into suspected irregularities. The allegations remain allegations unless established by evidence or a court finding.",
    supportingSources: [
      { publisher: "The Guardian", title: "SERAP sues INEC and NDPC over alleged manipulation of voters’ register", url: "https://guardian.ng/news/serap-sues-ndpc-inec-over-alleged-manipulation-of-voters-register/" },
      { publisher: "Channels Television", title: "SERAP asks Tinubu to order probe into suspected AI-generated voter photos", url: "https://www.channelstv.com/2026/11/01/serap-asks-tinubu-to-order-probe-into-suspected-ai-generated-voter-photos/" }
    ]
  },
  {
    id: "peace-accord-109-breaches",
    title: "The National Peace Committee recorded 109 Peace Accord breaches. What did it count?",
    claim: "A National Peace Committee monitoring report recorded 109 breaches of the National Peace Accord across 26 states and the Federal Capital Territory between 19 August and 27 October 2026.",
    summary: "The reported breaches included political violence and thuggery, as well as misinformation and disinformation. The underlying incident list and classification matter: a breach count is not the same thing as a count of confirmed crimes or election results being manipulated.",
    topic: "Election safety",
    topicKey: "security",
    subject: "National Peace Committee",
    speaker: "National Peace Committee",
    speakerRole: "Independent election-monitoring committee; report authorship attributed to the committee",
    subjectKey: "national-peace-committee",
    impact: "neutral",
    impactNote: "This reports the committee's monitoring tally; it is not an adverse finding against the committee itself.",
    sourcePublisher: "The Punch",
    sourceTitle: "2027: Abdulsalami panel flags 109 breaches, warns of election violence",
    sourceUrl: "https://punchng.com/2027-abdulsalami-panel-flags-109-breaches-warns-of-election-violence/",
    sourceDate: "11 Nov 2026",
    reportedAt: "2026-11-11",
    priority: 5,
    featured: true,
    priorityReason: "Political violence and intimidation can directly restrict civic participation.",
    claimType: "statistics",
    context: "The report attributed 33 incidents to political violence and thuggery and 29 to misinformation and disinformation. Kaduna, Edo and Enugu were identified as flashpoints. Sabi should obtain and inspect the underlying monitoring report before drawing wider conclusions."
  },
  {
    id: "fashola-11m-electricity-access",
    title: "Fashola says 11 million Nigerians gained electricity access during his four years as power minister.",
    claim: "Babatunde Fashola said more than 11 million Nigerians were connected to electricity supply for the first time during his 2015–2019 tenure overseeing the power sector.",
    summary: "This is an attributed figure from a recent interview. To assess it properly, we need to establish what 'connected' means, which programme and dataset were counted, and whether the figure represents people, households or new connections.",
    topic: "Power & infrastructure",
    topicKey: "power",
    subject: "Babatunde Fashola",
    speaker: "Babatunde Fashola",
    speakerRole: "Former Minister of Power",
    subjectKey: "babatunde-fashola",
    impact: "positive",
    impactNote: "The statement credits Fashola with expanded access; the exact 11-million figure remains unsubstantiated.",
    sourcePublisher: "ARISE News",
    sourceTitle: "Fashola: I’m proud of connecting over 11 million Nigerians to electricity in four years",
    sourceUrl: "https://www.arise.tv/fashola-im-proud-of-connecting-over-11-million-nigerians-to-electricity-in-four-years/",
    sourceDate: "27 Nov 2026",
    reportedAt: "2026-11-27",
    priority: 4,
    featured: true,
    priorityReason: "The number is being used in a live debate about electricity-sector performance and access.",
    claimType: "statistics",
    context: "Fashola described the figure in an ARISE News interview. It is currently presented here as his attributed claim, not as an independently verified count of new household connections or reliable electricity supply."
  },
  {
    id: "tinubu-adequate-or-24-hour-electricity",
    title: "Did Tinubu promise 24-hour electricity—or electricity and an end to estimated billing?",
    claim: "A recording of Tinubu's 2023 campaign remarks includes a promise that Nigerians would have electricity and would no longer pay estimated bills; Fashola argued in November 2026 that the wording did not promise 24-hour electricity.",
    summary: "The original recording, the complete surrounding remarks and the different interpretations should be compared. Whether the administration has delivered on electricity access, reliability and metering is a separate performance question.",
    topic: "Power & infrastructure",
    topicKey: "power",
    subject: "Bola Ahmed Tinubu / Babatunde Fashola",
    speaker: "Bola Ahmed Tinubu",
    speakerRole: "President of Nigeria; 2023 campaign statement",
    subjectKey: "bola-ahmed-tinubu",
    relatedSubjectKeys: ["babatunde-fashola"],
    impact: "mixed",
    impactNote: "The exchange clarifies the campaign promise while keeping scrutiny on the administration's electricity performance.",
    sourcePublisher: "Channels Television",
    sourceTitle: "I guarantee you improvement in electricity, Tinubu tells Nigerians at Oyo presidential campaign rally",
    sourceUrl: "https://www.channelstv.com/2026/11/21/i-guarantee-you-improvement-in-electricity-tinubu-tells-nigerians-at-oyo-presidential-campaign-rally/",
    sourceDate: "21 Nov 2026",
    reportedAt: "2026-11-21",
    priority: 4,
    featured: true,
    priorityReason: "It separates the exact wording of a campaign promise from the question of whether power supply improved.",
    claimType: "public-statement",
    context: "Punch reported Fashola's response that the campaign clip included a qualification about providing adequate reasons for non-delivery, and that he did not hear a specific 24-hour commitment.",
    supportingSources: [
      { publisher: "Punch", title: "Tinubu never promised 24-hour electricity, says Fashola", url: "https://punchng.com/tinubu-never-promised-24-hour-electricity-says-fashola/" },
      { publisher: "Channels Television", title: "Makinde slams Fashola for defending Tinubu’s 'failed' electricity promise", url: "https://www.channelstv.com/2026/11/21/makinde-slams-fashola-for-defending-tinubus-failed-electricity-promise/" }
    ]
  },
  {
    id: "obi-kwankwaso-10000mw-pledge",
    title: "Obi and Kwankwaso pledge 10,000 MW across generation, transmission and distribution.",
    claim: "Peter Obi said a government led by him and Rabiu Kwankwaso would generate, transmit and distribute at least 10,000 megawatts of electricity during their tenure if elected.",
    summary: "The pledge is specific enough to track, but the three stages are not interchangeable. A meaningful assessment needs a baseline, delivery timetable, transmission and distribution capacity, financing and a definition of whether the target is installed, available or actually delivered power.",
    topic: "Power & infrastructure",
    topicKey: "power",
    subject: "Peter Obi / Rabiu Kwankwaso",
    speaker: "Peter Obi",
    speakerRole: "NDC presidential candidate",
    subjectKey: "peter-obi",
    relatedSubjectKeys: ["rabiu-kwankwaso"],
    impact: "positive",
    impactNote: "The pledge presents an ambitious power plan; feasibility and delivery are not yet assessable.",
    sourcePublisher: "BusinessDay",
    sourceTitle: "Obi, Kwankwaso pledge 10,000MW as Nigeria’s power deficit persists",
    sourceUrl: "https://businessday.ng/news/article/obi-kwankwaso-pledge-10000mw-as-nigerias-power-deficit-persists/",
    sourceDate: "21 Nov 2026",
    reportedAt: "2026-11-21",
    priority: 4,
    featured: true,
    priorityReason: "The number is measurable, and the pledge covers the full electricity value chain.",
    claimType: "campaign-promise",
    context: "The reported statement was made at a town hall in Onitsha. The approximately 4,000 MW baseline quoted alongside the pledge also needs a date and a clear measure before it is used for comparison.",
    supportingSources: [
      { publisher: "Punch", title: "Obi, Kwankwaso pledge 10,000MW power supply", url: "https://punchng.com/obi-kwankwaso-pledge-10000mw-power-supply/" }
    ]
  },
  {
    id: "obi-health-school-infrastructure-pledge",
    title: "Obi pledges 10,000 primary healthcare centres and 40,000 classroom blocks.",
    claim: "Peter Obi said that if elected president, his administration would build 10,000 primary healthcare centres and 40,000 primary school blocks nationwide.",
    summary: "These are campaign commitments, not completed projects. They can be tracked against a costed plan, ward-by-ward locations, staffing, equipment, construction standards, funding and delivery milestones.",
    topic: "Health & education",
    topicKey: "services",
    subject: "Peter Obi",
    speaker: "Peter Obi",
    speakerRole: "NDC presidential candidate",
    subjectKey: "peter-obi",
    impact: "positive",
    impactNote: "The pledge presents a large service-delivery programme; funding and implementation are not yet assessable.",
    sourcePublisher: "TheCable",
    sourceTitle: "Obi says he’ll build 10,000 PHCs, 40,000 classroom blocks nationwide if elected president",
    sourceUrl: "https://www.thecable.ng/obi-promises-construction-of-10000-phcs-40000-classroom-blocks-nationwide-if-elected-president/",
    sourceDate: "20 Nov 2026",
    reportedAt: "2026-11-20",
    priority: 3,
    featured: false,
    priorityReason: "The numerical pledges can be assessed against budgets, project locations and measurable delivery.",
    claimType: "campaign-promise",
    context: "The report says Obi outlined the pledges at a town hall in Anambra. His stated aim was a functional primary healthcare centre in every ward and additional classrooms; the full implementation plan and costing should be obtained."
  },
  {
    id: "opposition-unity-pact-talks",
    title: "What does the opposition's draft unity framework actually propose?",
    claim: "A draft Framework for Opposition Unity reported by Vanguard proposes staged cooperation, from continued dialogue and joint vote protection to shared resources, a common reform programme and eventually unified candidates.",
    summary: "Vanguard says it obtained the draft and describes seven levels plus an eighth final tier. ADC, SDP and NDC representatives confirmed participation or attendance; the Adebayo campaign says a common candidate is desirable but late and a formal merger is off the table for him. No signed adoption or consensus ticket was confirmed by the morning review.",
    topic: "Parties & alliances",
    topicKey: "parties",
    subject: "Coalition for Democracy / opposition parties",
    speaker: "Coalition for Democracy summit conveners",
    speakerRole: "Opposition party and faction representatives; no single spokesperson identified in the communiqué coverage",
    subjectKey: "coalition-for-democracy",
    relatedSubjectKeys: ["atiku-abubakar","peter-obi","seyi-makinde","adewole-adebayo","donald-duke"],
    impact: "mixed",
    impactNote: "Coordination may strengthen opposition organisation, but no common candidate or binding selection mechanism had been announced.",
    sourcePublisher: "Vanguard",
    sourceTitle: "2027: Opposition unveils seven-step plan to produce consensus candidate",
    sourceUrl: "https://www.vanguardngr.com/2026/11/2027-opposition-unveils-seven-step-plan-to-produce-consensus-candidate/",
    sourceDate: "30 Nov 2026",
    reportedAt: "2026-11-30",
    priority: 5,
    featured: true,
    priorityReason: "The proposal could affect the opposition's electoral strategy, but a draft, an adopted pact and a final ticket are different things.",
    claimType: "public-statement",
    context: "The original draft was not retrieved by Sabi. Vanguard's headline says seven steps, but its article describes a seventh level for one presidential candidate and an eighth tier for unified candidates for every seat. ADC, SDP and NDC representatives confirmed participation or attendance. Mark Adebayo, media adviser to the Adebayo-Bugaje campaign, said a common candidate was desirable but late and a formal merger was off the table for Adewole Adebayo, while an alliance remained possible. The separate run-off account relies on unnamed sources. The summit was scheduled for later on 30 November; the outcome remains pending at the research cut-off.",
    supportingSources: [
      { publisher: "The Sun", title: "Atiku, Obi, others expected at November 30 Opposition Summit", url: "https://thesun.ng/atiku-obi-others-expected-at-november-30-opposition-summit/" },
      { publisher: "Premium Times", title: "PT State of the Race: Atiku–Makinde talks face ballot deadlines, ADC crisis", url: "https://www.premiumtimesng.com/features-and-interviews/925593-pt-state-of-the-race-atiku-makinde-talks-face-ballot-deadlines-adc-crisis.html" }
    ]
  },
  {
    id: "atiku-withdrawal-after-supporters-endorse-obi",
    title: "Did Atiku withdraw from the 2027 race after a former support coalition endorsed Obi?",
    claim: "A former Atiku support coalition endorsed Peter Obi's NDC ticket, leading to claims that Atiku had withdrawn from the 2027 presidential race.",
    summary: "Atiku publicly denied withdrawing and said a support group could not make that decision on his behalf. The endorsement by a group and a candidate's formal withdrawal are different events; Atiku's separate ADC nomination litigation is also a distinct issue.",
    topic: "Candidates & parties",
    topicKey: "candidates",
    subject: "Atiku Abubakar / Peter Obi",
    speaker: "Coalition of Atiku Support Groups Initiative",
    speakerRole: "Political support group; not Atiku Abubakar",
    subjectKey: "atiku-abubakar",
    relatedSubjectKeys: ["peter-obi"],
    impact: "negative",
    impactNote: "The endorsement could affect Atiku's political position, but it does not amount to his personal withdrawal.",
    sourcePublisher: "Premium Times",
    sourceTitle: "2027: Atiku denies quitting race after support group backs Obi for president",
    sourceUrl: "https://www.premiumtimesng.com/news/top-news/927255-2027-atiku-denies-quitting-race-after-support-group-backs-obi-for-president.html",
    sourceDate: "22 Nov 2026",
    reportedAt: "2026-11-22",
    priority: 4,
    featured: true,
    priorityReason: "The claim confuses a support group's endorsement with the legal status of a presidential candidate.",
    claimType: "election-information",
    context: "Premium Times reports Atiku's denial, the group's endorsement and a separate legal dispute concerning the ADC leadership and nomination. Sabi should keep those issues separate."
  },
  {
    id: "atiku-nysc-certificate-amendment-case",
    title: "The court rejected Atiku's request to amend the NYSC certificate suit. What did it actually decide?",
    claim: "A Federal High Court dismissed an application by Atiku Abubakar and the ADC to amend their suit challenging Tinubu's eligibility over an alleged NYSC certificate forgery.",
    summary: "The reported ruling concerned the proposed amendment to the case. It should not be described as a court finding that the certificate was forged, or as a final determination of every issue in the substantive suit.",
    topic: "Courts & eligibility",
    topicKey: "courts",
    subject: "Atiku Abubakar / ADC / Bola Ahmed Tinubu",
    speaker: "Justice Inyang Ekwo",
    speakerRole: "Judge, Federal High Court",
    subjectKey: "atiku-abubakar",
    relatedSubjectKeys: ["adc","bola-ahmed-tinubu"],
    impact: "mixed",
    impactNote: "The procedural ruling is adverse to the plaintiffs' amendment request but does not decide the substantive certificate allegation.",
    sourcePublisher: "TheCable",
    sourceTitle: "Court dismisses bid by Atiku, ADC to amend suit against Tinubu over 'forged NYSC certificate'",
    sourceUrl: "https://www.thecable.ng/court-dismisses-atiku-adc-bid-to-amend-suit-against-tinubu-over-forged-nysc-certificate/",
    sourceDate: "20 Nov 2026",
    reportedAt: "2026-11-20",
    priority: 4,
    featured: false,
    priorityReason: "The scope of a court ruling is often distorted when a procedural decision is presented as a finding on the underlying allegation.",
    claimType: "election-information",
    context: "TheCable reported that the judge rejected proposed amendments as introducing new facts after the defendants had responded. This card is about the scope of that ruling, not the truth of the underlying allegation."
  },
  {
    id: "nwifuru-amasiri-voter-threat-2026-11-27",
    title: "Did Ebonyi governor Francis Nwifuru threaten Amasiri voters over their APC choice?",
    claim: "Nwifuru was reported as saying: “If you don’t vote for APC, I will deal with you people. I will definitely win, and when I do, I will deal with you in the worst way possible.”",
    summary: "The reported English rendering comes from a video of a 27 November campaign rally. Amnesty International called for an investigation; the original unedited recording, independent translation and an official response remain outstanding.",
    topic: "Election security",
    topicKey: "security",
    subject: "Francis Nwifuru",
    speaker: "Francis Nwifuru",
    speakerRole: "Governor of Ebonyi State",
    subjectKey: "francis-nwifuru",
    impact: "negative",
    impactNote: "The reported threat creates reputational and governance scrutiny; context and response remain under review.",
    sourcePublisher: "P.M. News",
    sourceTitle: "Vote for me or face persecution – Ebonyi state governor tells residents",
    sourceUrl: "https://pmnewsnigeria.com/2026/11/28/vote-for-me-or-face-persecution-ebonyi-state-governor-tells-residents/",
    sourceDate: "28 Nov 2026",
    reportedAt: "2026-11-28",
    priority: 5,
    featured: true,
    priorityReason: "A sitting governor's reported campaign remarks about voters' choices raise a high-priority public-safety and electoral-rights question.",
    claimType: "public-statement",
    context: "The governor spoke in a local dialect and media outlets supplied English renderings. This is a reported statement, not a legal finding. The governor and APC response, full event recording and independent transcript are still needed.",
    supportingSources: [
      { publisher: "Daily Post", title: "2027: 'I'll deal with you if you don’t vote APC’ – Nwifuru threatens Ebonyi community", url: "https://dailypost.ng/2026/11/28/2027-ill-deal-with-you-if-you-dont-vote-apc-nwifuru-threatens-ebonyi-community-video/" },
      { publisher: "The Whistler", title: "Amnesty condemns Ebonyi governor over fresh threats against Amasiri residents", url: "https://thewhistler.ng/amnesty-condemns-ebonyi-governor-over-fresh-threats-against-amasiri-residents/" }
    ]
  },
  {
    id: "henry-franklin-voter-threat-2026-11-28",
    title: "Did Henry Franklin threaten non-APC voters in Delta—and is the video authentic?",
    claim: "A video attributed to Henry Ufuoma Franklin warned non-APC voters to keep away from polling units, saying: “This is a straight warning: if you know you are not going to vote for my principals from top to bottom, Tinubu, Senator Okowa, Governor Sheriff, keep away from the election.”",
    summary: "Franklin later denied responsibility and claimed the footage was AI-generated and his accounts hacked. TheCable reported no apparent signs of AI manipulation, but its checks are not conclusive forensic authentication.",
    topic: "Election security",
    topicKey: "security",
    subject: "Henry Ufuoma Franklin (Henryland)",
    speaker: "Henry Ufuoma Franklin",
    speakerRole: "Political actor identified in the reporting; precise formal role not independently established",
    subjectKey: "henry-ufuoma-franklin",
    impact: "negative",
    impactNote: "The reported threat creates reputational scrutiny; it is not a finding of criminal guilt.",
    sourcePublisher: "TheCable",
    sourceTitle: "Outrage as Delta youth leader threatens to kill voters who fail to vote for APC",
    sourceUrl: "https://www.thecable.ng/outrage-as-delta-youth-leader-threatens-to-kill-voters-who-fail-to-vote-for-apc/",
    sourceDate: "28 Nov 2026",
    reportedAt: "2026-11-28",
    priority: 5,
    featured: true,
    priorityReason: "The claim directly concerns voters' ability to attend polling units safely; the speaker disputes the video's authenticity.",
    claimType: "public-statement",
    context: "TheCable described language and vehicle-interior comparisons; these do not substitute for an independent examination of the original file and platform metadata. No link to the separate Uduere killings has been established.",
    supportingSources: [
      { publisher: "PUNCH", title: "2027: Amnesty demands action over Delta youth leader’s threat to kill non-APC voters", url: "https://punchng.com/2027-amnesty-demands-action-over-delta-youth-leaders-threat-to-kill-non-apc-voters/" },
      { publisher: "Vanguard", title: "‘I’ll make you widows, widowers, orphans’: Delta youth leader says video is AI", url: "https://www.vanguardngr.com/2026/11/ill-make-you-widows-widowers-orphans-delta-youth-leader-says-video-is-ai/" }
    ]
  },
  {
    id: "nrs-2026-collections-target",
    title: "NRS says it collected ₦38.87tn by 25 November—does the total reconcile?",
    claim: "The Nigeria Revenue Service said collections reached ₦38.87tn between January and 25 November 2026, equal to 95.5 per cent of its ₦40.71tn annual target.",
    summary: "The reported percentages and category totals reconcile arithmetically. The underlying collection schedule and audited receipts have not been independently verified.",
    topic: "Public finance",
    topicKey: "economy",
    subject: "Nigeria Revenue Service",
    speaker: "Nigeria Revenue Service",
    speakerRole: "Federal revenue agency; no individual speaker identified in the source",
    subjectKey: "nigeria-revenue-service",
    impact: "positive",
    impactNote: "The figure is presented as an institutional collection achievement; reconciliation with cash receipts, refunds and remittances remains necessary.",
    sourcePublisher: "PUNCH",
    sourceTitle: "NRS collects N38.87tn, hits 95.5% of 2026 revenue target",
    sourceUrl: "https://punchng.com/nrs-collects-n38-87tn-hits-95-5-of-2026-revenue-target/",
    sourceDate: "30 Nov 2026",
    reportedAt: "2026-11-30",
    priority: 4,
    featured: false,
    priorityReason: "A large public-revenue performance claim should be checked against collection schedules, targets and audited records.",
    claimType: "statistics",
    context: "The agency-reported breakdown is ₦21.34tn non-oil tax, ₦7.08tn oil tax and ₦10.45tn non-tax revenue. The last category means the total is not tax alone. Arithmetic consistency does not independently verify cash collection.",
    supportingSources: [
      { publisher: "Vanguard", title: "NRS collects N38.87tn, hits 95.5% of 2026 target", url: "https://www.vanguardngr.com/2026/11/nrs-collects-n38-87tn-hits-95-5-of-2026-target/amp/" },
      { publisher: "Nigeria Revenue Service", title: "Revenue Performance Dashboard", url: "https://www.nrs.gov.ng/transparency/revenue-performance-dashboard" }
    ]
  },
  {
    id: "abba-yusuf-rogo-projects-2026-11-29",
    title: "What is included in Kano's ₦30bn Rogo project claim?",
    claim: "Kano State Government said projects worth more than ₦30bn were inaugurated, inspected or launched during Abba Kabir Yusuf's 29 November visit to Rogo LGA.",
    summary: "PUNCH describes a mixture of completed works, an ongoing bridge and a foundation-laying. A Rogo–Bari–Falgore–Mahangi road approval for ₦13.35bn was already announced by the state in January 2025.",
    topic: "Governance & public projects",
    topicKey: "governance",
    subject: "Abba Kabir Yusuf",
    speaker: "Abba Kabir Yusuf",
    speakerRole: "Governor of Kano State",
    subjectKey: "abba-kabir-yusuf",
    impact: "positive",
    impactNote: "The announced projects frame the governor's delivery record positively; completion and expenditure remain to be verified.",
    sourcePublisher: "PUNCH",
    sourceTitle: "2027: Yusuf kicks off re-election campaign with N30bn projects",
    sourceUrl: "https://punchng.com/2027-yusuf-kicks-off-re-election-campaign-with-n30bn-projects/",
    sourceDate: "30 Nov 2026",
    reportedAt: "2026-11-30",
    priority: 3,
    featured: false,
    priorityReason: "The project total needs an itemised register and clear distinction between completed, ongoing and newly launched works.",
    claimType: "statistics",
    context: "The reported ₦30bn package is not itemised. Contract identifiers are needed to match the 2026 report to the 2025 official road approvals and the earlier five-kilometre road status.",
    supportingSources: [
      { publisher: "Kano State Government", title: "Governor Yusuf Approves N13.3bn Rogo-Mahangi Reconstruction to Ease Farm Produce Movement", url: "https://kanostate.gov.ng/governor-yusuf-approves-n13-3bn-rogo-mahangi-reconstruction-to-ease-farm-produce-movement/" }
    ]
  },
  {
    id: "adewole-adebayo-opposition-alliance-position-2026-11-30",
    title: "What is Adewole Adebayo’s campaign position on an opposition alliance?",
    claim: "Mark Adebayo, media adviser to the Adebayo-Bugaje campaign, said a single opposition candidate was desirable but the effort was late; he said a formal merger was off the table for Adewole Adebayo while an electoral alliance remained possible.",
    summary: "This is a campaign spokesperson’s reported position, not a direct statement from Adebayo or a signed coalition commitment. The SDP nomination dispute remains a separate, unresolved court matter.",
    topic: "Candidates",
    topicKey: "candidates",
    subject: "Adewole Adebayo",
    speaker: "Adewole Adebayo",
    speakerRole: "SDP presidential candidate",
    subjectKey: "adewole-adebayo",
    impact: "neutral",
    impactNote: "This is a strategic political position, not a measurable claim about delivery.",
    sourcePublisher: "Vanguard",
    sourceTitle: "2027: Opposition unveils seven-step plan to produce consensus candidate",
    sourceUrl: "https://www.vanguardngr.com/2026/11/2027-opposition-unveils-seven-step-plan-to-produce-consensus-candidate/",
    sourceDate: "30 Nov 2026",
    reportedAt: "2026-11-30",
    priority: 3,
    featured: false,
    priorityReason: "A presidential campaign's position helps distinguish alliance, merger and candidate-withdrawal claims ahead of the opposition summit.",
    claimType: "public-statement",
    context: "Vanguard quoted Mark Adebayo, Chief Media and Communications Adviser to the Adebayo-Bugaje Presidential Campaign. The statement does not establish a formal SDP resolution, a signed pact or a candidate withdrawal. Adebayo's nomination dispute in court remains separate.",
    supportingSources: [
      { publisher: "The Sun", title: "Atiku, Obi, others expected at November 30 Opposition Summit", url: "https://thesun.ng/atiku-obi-others-expected-november-30-opposition-summit/" },
      { publisher: "BusinessDay", title: "Opposition coalition to adopt 3 key documents at Monday summit", url: "https://businessday.ng/politics/article/opposition-coalition-to-adopt-3-key-documents-at-monday-summit/" }
    ]
  }
];

export const claimSpotlights: ClaimSpotlight[] = claimSpotlightRecords.map(item => ({
  ...item,
  researchUpdate: claimResearchUpdates[item.id] ? {...claimResearchUpdates[item.id], ...publishedSpotlightMeta[item.id]} : undefined
}));

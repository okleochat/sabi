export type ManifestoResearchStatus =
 | "document-located"
 | "launch-reported-document-not-located"
 | "no-document-found-in-tracker"
 | "tracker-entry-conflicted"
 | "not-stated-in-source-snapshot";

export type CandidateDossierDispute = { title:string; publisher:string; url:string; position:string; publishedAt:string };

export type CandidateDossierUpdate = {
  id:string;
  date:string;
  speaker:string;
  wording:string;
  context:string;
  impact:"positive"|"negative"|"mixed"|"neutral"|"unclear";
  status:string;
  publisher:string;
  title:string;
  url:string;
  supportingSources?:Array<{publisher:string;title:string;url:string}>;
};

export type CandidateDossierEvidence = {
  reviewedRecords?:number;
  documentedCampaignEvents?:number;
  financeRecords?:number;
  activityStatus:"records-listed"|"tracking-scheduled";
  manifestoStatus:ManifestoResearchStatus;
  manifestoNote:string;
  notableCommitments?:string[];
  disputes?:CandidateDossierDispute[];
  disputeStatusNote?:string;
  recentDevelopments?:CandidateDossierUpdate[];
  checkedAt:string;
  sourceUrl:string;
  manifestoSourceUrl:string;
};

/**
 * Third-party public-record discovery snapshot from OpenPolls Africa's Nigeria
 * 2027 campaign tracker and manifesto catalogue, reviewed 27 Nov 2026.
 *
 * These counts measure records located by that tracker, not total campaign
 * activity, candidate popularity, support or performance. A low/no count is
 * not evidence that a campaign is inactive. Finance records are not campaign
 * spending totals. A missing manifesto in a catalogue is not proof none exists.
 */
const tracker = "https://openpolls.africa/2027";
const manifestos = "https://openpolls.africa/manifestos";
const checkedAt = "2026-11-29";

export const candidateDossierEvidence:Record<string,CandidateDossierEvidence> = {
  adp:{
    reviewedRecords:3,documentedCampaignEvents:1,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"launch-reported-document-not-located",
    manifestoNote:"OpenPolls records a September 2026 campaign statement saying manifesto work was continuing; a full original document was not located in the catalogue snapshot.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  adc:{
    reviewedRecords:16,documentedCampaignEvents:6,financeRecords:2,activityStatus:"records-listed",
    manifestoStatus:"launch-reported-document-not-located",
    manifestoNote:"OpenPolls records the Atiku Economic Recovery Plan 2027 as announced in a campaign statement, but says it did not locate a complete online document in the checked snapshot.",
    disputes:[
      {title:"Federal High Court judgment on ADC leadership and nomination process",publisher:"PUNCH / Reuters",url:"https://punchng.com/breaking-court-sacks-mark-led-adc-nwc-nullifies-atikus-candidacy/",position:"The 5 November judgment set aside the David Mark-led leadership process and actions taken under it. PUNCH reported that the court invalidated decisions under that leadership, including the primary process; Reuters described the ruling as voiding Atiku's nomination. ADC's lawyer later argued that the judgment did not expressly name Atiku. The certified judgment has not been independently reviewed in this dossier.",publishedAt:"2026-11-05"},
      {title:"ADC files 17-ground appeal and seeks interim protection",publisher:"TheCable",url:"https://www.thecable.ng/adc-files-appeal-against-lifus-judgment-seeks-to-stop-inec-from-altering-party-records/",position:"TheCable reported that ADC filed a 17-ground appeal and asked the Court of Appeal to restrain INEC from altering party records. Filing an appeal does not by itself stay execution.",publishedAt:"2026-11-18"},
      {title:"INEC source cites a subsisting appeal and stay of execution",publisher:"Arise News",url:"https://www.arise.tv/adc-crisis-inec-explains-why-atiku-remains-presidential-candidate-on-website-questions-bala-gombes-chairmanship-claim/",position:"On 19 November, an unnamed senior INEC source told Arise News that a Notice of Appeal and Stay of Execution were subsisting and explained why Atiku remained listed. The report did not reproduce the stay order, identify its scope or provide a formal INEC decision; the source said the Commission would state its position in due course.",publishedAt:"2026-11-19"},
      {title:"INEC's 31 October final presidential list",publisher:"Independent National Electoral Commission",url:"https://inecnigeria.org/documents/uploads/2026/10/b5af9099-864c-4d5e-924d-e1a2c771c529-final-list-presidential.pdf",position:"The list names Atiku Abubakar and Rotimi Amaechi for ADC. It predates the 5 November judgment; the continued presence of the PDF on INEC's website is not a post-judgment determination of the nomination's legal status.",publishedAt:"2026-10-31"}
    ],
    disputeStatusNote:"The 5 November Federal High Court judgment set aside the David Mark-led ADC leadership process and actions taken under it. Reuters described the ruling as voiding Atiku's nomination; ADC's lawyer argued that Atiku was not expressly named in the operative orders. ADC filed an appeal and sought interim restraint. On 19 November, Arise News quoted an unnamed senior INEC source saying a Notice of Appeal and Stay of Execution were subsisting, but the report did not publish the order or identify its scope. INEC's 31 October candidate list still names Atiku and Rotimi Amaechi, but it predates the judgment and cannot settle the later dispute. The earlier note saying no stay had been located is corrected: a media report of a stay exists, but the order itself has not been independently verified. Obtain the certified judgment, notice of appeal, stay order, Court of Appeal docket and formal INEC decision. No final appellate merits judgment was located by 28 November.",
    recentDevelopments:[
      {
        "id": "atiku-kogi-road-promise-2026-11-24",
        "date": "2026-11-24",
        "speaker": "Atiku Abubakar",
        "wording": "The Kabba to Egbe road cannot remain an endless promise. We will complete it and make travel and trade easier for the communities along its route.",
        "context": "Kogi campaign rally. This is a future pledge; no route scope, funding, responsible authority or deadline was published.",
        "impact": "positive",
        "status": "Campaign pledge; feasibility and delivery not assessed",
        "publisher": "THISDAY",
        "title": "Atiku to Kogi: You Will Be Seen and Heard Under My Administration",
        "url": "https://www.thisdaylive.com/2026/11/25/atiku-to-kogi-you-will-be-seen-and-heard-under-my-administration-if-you-elect-me/"
      },
      {
        "id": "shettima-atiku-six-state-claim-2026-11-28",
        "date": "2026-11-28",
        "speaker": "Vice-President Kashim Shettima",
        "wording": "My brother Atiku Abubakar, he has so far visited six states in the Federation. He has not visited one state in Southern Nigeria. He has concentrated purely in the North.",
        "context": "Enugu APC rally. Five states are documented in reports located; a sixth is not identified. No Southern-state visit was found by 28 November, but the full official itinerary is unavailable.",
        "impact": "negative",
        "status": "Attributed itinerary claim; six-state total unconfirmed, Southern-state absence provisionally supported",
        "publisher": "Vanguard",
        "title": "Atiku, Obi relying on regional support to win election, Shettima says",
        "url": "https://www.vanguardngr.com/2026/11/atiku-obi-relying-on-regional-support-to-win-election-shettima-says/"
      },
      {
        "id": "shettima-atiku-motive-allegation-2026-11-28",
        "date": "2026-11-28",
        "speaker": "Vice-President Kashim Shettima",
        "wording": "Atiku Abubakar was not in the 2027 contest to win, but was in it principally to make money and foment mischief after losing the election.",
        "context": "Enugu APC rally. This is an accusation about private motive; the report supplies no evidence of intent.",
        "impact": "negative",
        "status": "Attributed political allegation; no evidence offered, no truth verdict",
        "publisher": "PUNCH",
        "title": "2027: Atiku, Obi not contesting to win, says Shettima",
        "url": "https://punchng.com/2027-atiku-obi-not-contesting-to-win-says-shettima/"
      },
      {id:"opposition-summit-atiku-2026-11-29",date:"2026-11-29",speaker:"Salihu Moh Lukman, Head of the Coalition Secretariat, in an interview with The Nation",wording:"Lukman said the coalition expected all invited delegates: “Very, very, very, very, very. All of them. All of them.” He also said formal step-down declarations were not part of the scheduled proceedings.",context:"The Nation named Atiku Abubakar among five presidential flagbearers expected at the 30 November Abuja summit and said participating party and presidential-campaign representatives would sign three cooperation instruments. Lukman said: “Why don’t you wait? We can’t determine what they are going to talk about there? We don’t dictate to them.” This is a reported programme clarification, not proof of a final common ticket or candidate withdrawal. Attendance and signatures remain pending.",impact:"neutral",status:"Summit programme reported; candidate attendance and signatures pending 30 November; no formal step-down agenda reported",publisher:"The Nation",title:"Opposition Summit: Lukman keeps mum on consensus candidate",url:"https://thenationonlineng.net/opposition-summit-lukman-keeps-mum-on-consensus-candidate/",supportingSources:[{publisher:"BusinessDay",title:"Opposition coalition to adopt 3 key documents at Monday summit",url:"https://businessday.ng/politics/article/opposition-coalition-to-adopt-3-key-documents-at-monday-summit/"}]}
,
      {
        "id": "wike-atiku-33-year-ambition-2026-11-26",
        "date": "2026-11-26",
        "speaker": "Nyesom Wike, FCT Minister",
        "wording": "Atiku is 80 years old today. Atiku started running for president at the age of 47. Thirty-three years ago, he started running for president. From the age of 47 to 80 years, one man has been running for president every four years.",
        "context": "Wike made the remarks at a Rainbow Coalition town hall in Okrika, Rivers State. He listed Atiku's presidential bids/attempts from 1993 through 2027. The 1993 episode was an SDP primary, not a general-election candidacy. The 2003 episode was a disputed ambition to succeed Obasanjo: contemporaneous reporting shows Obasanjo won the PDP nomination and presented Atiku as running mate; Atiku said he resisted pressure to contest, while Tony Anenih later said he blocked Atiku's bid. The 'every four years' phrasing is therefore misleading across the full 33 years. This is a verified political criticism, not a Sabi verdict.",
        "impact": "negative",
        "status": "Attributed political criticism verified; age 80 and 1993 primary supported; 2003 episode disputed and not a completed candidacy; no truth verdict",
        "publisher": "Voice of Nigeria",
        "title": "FCT Minister Challenges Atiku, Amaechi Over Their Records in Government",
        "url": "https://von.gov.ng/fct-minister-challenges-atiku-amaechi-over-their-records-in-government/",
        "supportingSources": [
          {
            "publisher": "TheCable",
            "title": "REWIND: In 1993, Atiku supported Muslim-Muslim ticket when he wanted to be Abiola’s running mate",
            "url": "https://www.thecable.ng/rewind-in-1993-atiku-supported-muslim-muslim-ticket-when-he-wanted-to-be-abiolas-running-mate/"
          }
,
          {
            "publisher": "State House",
            "title": "President Tinubu Felicitates ADC Presidential Candidate Atiku Abubakar at 80",
            "url": "https://statehouse.gov.ng/president-tinubu-felicitates-adc-presidential-candidate-atiku-abubakar-at-80/"
          },
          {
            "publisher": "The New Humanitarian",
            "title": "Obasanjo wins party nomination for second term",
            "url": "https://www.thenewhumanitarian.org/news/2003/01/06/obasanjo-wins-party-nomination-second-term"
          },
          {
            "publisher": "Arise News",
            "title": "Former VP Atiku Says He Didn’t Run Against His Principal Obasanjo in 2003 ‘to Sustain Zoning Policy’",
            "url": "https://www.arise.tv/former-vp-atiku-says-he-didnt-run-against-his-principal-obasanjo-in-2003-to-sustain-zoning-policy/"
          },
          {
            "publisher": "PUNCH",
            "title": "I shunned governors’ request to stop OBJ’s second term bid — Atiku",
            "url": "https://punchng.com/i-shunned-governors-request-to-stop-objs-second-term-bid-atiku/"
          },
          {
            "publisher": "TheCable",
            "title": "Anenih: In 2003, Atiku thought he alone was qualified to be president",
            "url": "https://www.thecable.ng/anenih-in-2003-atiku-thought-he-alone-was-qualified-to-be-president/"
          }
        ]
      },
      {
        "id": "wike-atiku-101-privatisation-claim-2026-11-26",
        "date": "2026-11-26",
        "speaker": "Nyesom Wike, FCT Minister",
        "wording": "He was vice-president under Obasanjo. He was in charge of every company under privatisation. Ask me about Ajaokuta and the others; which one today can you say is standing? He sold all the companies, 101 companies.",
        "context": "Okrika Rainbow Coalition town hall. Wike criticised Atiku's role in the National Council on Privatisation. Oxford Analytica's 2002 EC/DFID study documents Atiku as NCP chair but describes BPE as the operational agency and says the BPE Director-General and colleagues performed most active work. The 101-company count and division of responsibility remain under review; this is not an established finding.",
        "impact": "negative",
        "status": "Attributed allegation verified; Atiku's NCP chairmanship documented, BPE's operational role distinguished; transaction count unresolved",
        "publisher": "Voice of Nigeria",
        "title": "FCT Minister Challenges Atiku, Amaechi Over Their Records in Government",
        "url": "https://von.gov.ng/fct-minister-challenges-atiku-amaechi-over-their-records-in-government/",
        "supportingSources": [
          {
            "publisher": "Bureau of Public Enterprises",
            "title": "FG Generates N1tn from Sale of Public Assets",
            "url": "https://www.bpe.gov.ng/fg-generates-n1tn-from-sale-of-public-assets/"
          },
          {
            "publisher": "Vanguard",
            "title": "BPE privatises 149 firms",
            "url": "https://www.vanguardngr.com/2010/05/bpe-privatises-149-firms/"
          }
,
          {
            "publisher": "Oxford Analytica for EC/DFID",
            "title": "Exploration of the Impact of Privatisation: Overview and Case Studies",
            "url": "https://assets.publishing.service.gov.uk/media/57a08d2240f0b64974001686/PrivatisationImpactFinalReport.pdf"
          }
        ]
      },
      {
        "id": "wike-amaechi-project-spending-allegations-2026-11-26",
        "date": "2026-11-26",
        "speaker": "Nyesom Wike, FCT Minister",
        "wording": "Wike alleged that Amaechi's administration spent $10 million on mosquito control and fumigation, $39 million on the proposed 1,000-bed Justice Adolphus Karibi-Whyte Specialist Hospital without laying a foundation, and ₦68 billion on the Rivers State monorail.",
        "context": "Okrika Rainbow Coalition town hall. These are allegations by a political opponent; no contract, payment, audit or completion record was presented in the report. Similar figures were repeated at later events and remain in Sabi's private research queue.",
        "impact": "negative",
        "status": "Attributed allegations verified as statements; underlying spending and project delivery unverified",
        "publisher": "Voice of Nigeria",
        "title": "FCT Minister Challenges Atiku, Amaechi Over Their Records in Government",
        "url": "https://von.gov.ng/fct-minister-challenges-atiku-amaechi-over-their-records-in-government/",
        "supportingSources": [
          {
            "publisher": "PUNCH",
            "title": "Wike urges INEC to sanction Amaechi over Tinubu remarks",
            "url": "https://punchng.com/wike-urges-inec-to-sanction-amaechi-over-tinubu-supporters-remarks/"
          },
          {
            "publisher": "Channels Television",
            "title": "Alliance with Tinubu has benefited Rivers, must continue beyond 2027 — Wike",
            "url": "https://www.channelstv.com/2026/11/23/alliance-with-tinubu-has-benefited-rivers-must-continue-beyond-2027-wike/"
          }
        ]
      }
    ],
    checkedAt: "2026-11-29",sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  sdp:{
    reviewedRecords:12,documentedCampaignEvents:6,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"document-located",
    manifestoNote:"A 138-page 2027–2031 manifesto titled Farewell to Poverty and Insecurity is published on Adewole Adebayo's candidate campaign website and describes twelve presidential missions. This is campaign-authored material. The OpenPolls catalogue summary has a conflicting description, so Sabi links the original candidate document and preserves the discrepancy.",
    disputes:[
      {title:"INEC updated final presidential candidate list",publisher:"Independent National Electoral Commission",url:"https://inecnigeria.org/documents/uploads/2026/10/b5af9099-864c-4d5e-924d-e1a2c771c529-final-list-presidential.pdf",position:"INEC's 31 October 2026 final list names Adewole Adebayo under the SDP.",publishedAt:"2026-10-31"},
      {title:"SDP statement disputing Adebayo's nomination",publisher:"Social Democratic Party — Media Directorate",url:"https://www.sdpnigeria.org/news/sdp-adewole-adebayo-was-long-expelled-from-the-party-and-was-never-its-presidential-candidate",position:"The SDP's statement says Adebayo had been expelled and was not validly nominated; this is the party's stated position, not a court finding.",publishedAt:"2026-11"},
      {title:"Federal High Court reserves judgment in SDP suit against INEC",publisher:"TheCable",url:"https://www.thecable.ng/court-reserves-judgment-in-suit-challenging-inecs-publication-of-adewole-adebayo-as-sdp-presidential-candidate/",position:"The report says the SDP and its National Organising Secretary challenged INEC's publication of Adebayo's name and sought recognition of Abimbola Akeem Atanda; the court reserved judgment on 27 October 2026.",publishedAt:"2026-10-27"},
    ],
    disputeStatusNote:"The court reserved judgment on 27 October 2026. The SDP's statement is a party position, while INEC's published list is an official administrative record; no final court judgment was located in this review.",
    recentDevelopments:[
      {id:"opposition-summit-adebayo-2026-11-29",date:"2026-11-29",speaker:"Salihu Moh Lukman, Head of the Coalition Secretariat, in an interview with The Nation",wording:"Lukman said the coalition expected all invited delegates: “Very, very, very, very, very. All of them. All of them.” He also said formal step-down declarations were not part of the scheduled proceedings.",context:"The Nation named Prince Adewole Adebayo among five presidential flagbearers expected at the 30 November Abuja summit and said participating party and presidential-campaign representatives would sign three cooperation instruments. Lukman said: “Why don’t you wait? We can’t determine what they are going to talk about there? We don’t dictate to them.” This is a reported programme clarification, not proof of a final common ticket or candidate withdrawal. Attendance and signatures remain pending.",impact:"neutral",status:"Summit programme reported; candidate attendance and signatures pending 30 November; no formal step-down agenda reported",publisher:"The Nation",title:"Opposition Summit: Lukman keeps mum on consensus candidate",url:"https://thenationonlineng.net/opposition-summit-lukman-keeps-mum-on-consensus-candidate/",supportingSources:[{publisher:"BusinessDay",title:"Opposition coalition to adopt 3 key documents at Monday summit",url:"https://businessday.ng/politics/article/opposition-coalition-to-adopt-3-key-documents-at-monday-summit/"}]},
      {id:"adewole-adebayo-opposition-alliance-position-2026-11-30",date:"2026-11-30",speaker:"Mark Adebayo, Chief Media and Communications Adviser to the Adebayo-Bugaje Presidential Campaign, speaking to Vanguard",wording:"The campaign described a single opposition presidential candidate as desirable but late; it said a formal merger was off the table for Adewole Adebayo while an electoral alliance remained possible.",context:"This is an attributed campaign-adviser position, not a direct statement by Adebayo, a formal SDP resolution or a signed coalition agreement. The separate SDP nomination dispute and court case remain unresolved.",impact:"mixed",status:"Attributed campaign position; alliance terms and any formal party decision remain unverified",publisher:"Vanguard",title:"2027: Opposition unveils seven-step plan to produce consensus candidate",url:"https://www.vanguardngr.com/2026/11/2027-opposition-unveils-seven-step-plan-to-produce-consensus-candidate/",supportingSources:[{publisher:"The Sun",title:"Atiku, Obi, others expected at November 30 Opposition Summit",url:"https://thesun.ng/atiku-obi-others-expected-november-30-opposition-summit/"},{publisher:"BusinessDay",title:"Opposition coalition to adopt 3 key documents at Monday summit",url:"https://businessday.ng/politics/article/opposition-coalition-to-adopt-3-key-documents-at-monday-summit/"}]}
    ],
    checkedAt:"2026-11-30",sourceUrl:tracker,manifestoSourceUrl:"https://www.adewoleadebayo.com/manifesto",
  },
  dla:{
    reviewedRecords:4,documentedCampaignEvents:3,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is an unverified research gap, not a claim that no manifesto exists.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  bp:{
    activityStatus:"tracking-scheduled",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls tracker marked monitoring as scheduled and did not show a reviewed activity record or a definitive manifesto status in its summary.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  ypp:{
    reviewedRecords:3,documentedCampaignEvents:3,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is not proof that no manifesto exists.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  prp:{
    reviewedRecords:8,documentedCampaignEvents:5,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is not proof that no manifesto exists.",
    recentDevelopments:[
      {id:"opposition-summit-duke-2026-11-29",date:"2026-11-29",speaker:"Salihu Moh Lukman, Head of the Coalition Secretariat, in an interview with The Nation",wording:"Lukman said the coalition expected all invited delegates: “Very, very, very, very, very. All of them. All of them.” He also said formal step-down declarations were not part of the scheduled proceedings.",context:"The Nation named Donald Duke among five presidential flagbearers expected at the 30 November Abuja summit and said participating party and presidential-campaign representatives would sign three cooperation instruments. Lukman said: “Why don’t you wait? We can’t determine what they are going to talk about there? We don’t dictate to them.” This is a reported programme clarification, not proof of a final common ticket or candidate withdrawal. Attendance and signatures remain pending.",impact:"neutral",status:"Summit programme reported; candidate attendance and signatures pending 30 November; no formal step-down agenda reported",publisher:"The Nation",title:"Opposition Summit: Lukman keeps mum on consensus candidate",url:"https://thenationonlineng.net/opposition-summit-lukman-keeps-mum-on-consensus-candidate/",supportingSources:[{publisher:"BusinessDay",title:"Opposition coalition to adopt 3 key documents at Monday summit",url:"https://businessday.ng/politics/article/opposition-coalition-to-adopt-3-key-documents-at-monday-summit/"}]}
    ],
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  apm:{
    reviewedRecords:15,documentedCampaignEvents:6,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is not proof that no manifesto exists.",
    recentDevelopments:[
      {id:"makinde-collaboration-2026-11-13",date:"2026-11-13",speaker:"Seyi Makinde, Oyo governor and APM presidential candidate, in an Arise Television interview",wording:"I've had engagement with former Vice-President Atiku Abubakar. I've had engagement with H.E. Peter Obi.",context:"Makinde said discussions could produce rivalry or collaboration depending on political circumstances. This confirms engagement and openness, not a completed pact, merger or common ticket.",impact:"neutral",status:"Attributed statement; negotiations not concluded",publisher:"TheCable",title:"Makinde: I'm open to collaboration with Atiku, Obi",url:"https://www.thecable.ng/makinde-im-open-to-collaboration-with-atiku-obi-tinubu-broke-agreement-with-me/",supportingSources:[{publisher:"PUNCH",title:"2027: APC unfazed as Atiku, Obi, Makinde meet Monday",url:"https://punchng.com/2027-apc-unfazed-as-atiku-obi-makinde-meet-monday/"}]},
      {id:"makinde-campaign-denial-2026-11-27",date:"2026-11-27",speaker:"Richard Nnanna Ihediwa, Director of Strategic Communications, Makinde Diaspora and Political Contact Organisation",wording:"Engr. Makinde is fully in the 2027 Presidential race with his RESET Nigeria Agenda on the platform of the APM.",context:"The campaign organisation rejected social-media reports that Makinde would step down for Atiku and seek the SGF position. This is a campaign denial; it does not rule out continued opposition discussions, and no signed withdrawal or formal agreement was located.",impact:"neutral",status:"Campaign response; underlying social-media allegation unverified",publisher:"TheCable",title:"Makinde denies stepping down for Atiku, says campaign organisation",url:"https://www.thecable.ng/makinde-denies-stepping-down-for-atiku-says-campaign-organisation/"},
      {id:"opposition-summit-makinde-2026-11-29",date:"2026-11-29",speaker:"Salihu Moh Lukman, Head of the Coalition Secretariat, in an interview with The Nation",wording:"Lukman said the coalition expected all invited delegates: “Very, very, very, very, very. All of them. All of them.” He also said formal step-down declarations were not part of the scheduled proceedings.",context:"The Nation named Seyi Makinde among five presidential flagbearers expected at the 30 November Abuja summit and said participating party and presidential-campaign representatives would sign three cooperation instruments. Lukman said: “Why don’t you wait? We can’t determine what they are going to talk about there? We don’t dictate to them.” This is a reported programme clarification, not proof of a final common ticket or candidate withdrawal. Attendance and signatures remain pending.",impact:"neutral",status:"Summit programme reported; candidate attendance and signatures pending 30 November; no formal step-down agenda reported",publisher:"The Nation",title:"Opposition Summit: Lukman keeps mum on consensus candidate",url:"https://thenationonlineng.net/opposition-summit-lukman-keeps-mum-on-consensus-candidate/",supportingSources:[{publisher:"BusinessDay",title:"Opposition coalition to adopt 3 key documents at Monday summit",url:"https://businessday.ng/politics/article/opposition-coalition-to-adopt-3-key-documents-at-monday-summit/"}]}
    ],
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  zlp:{
    reviewedRecords:3,documentedCampaignEvents:2,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"no-document-found-in-tracker",
    manifestoNote:"OpenPolls records campaign agenda points from speeches but says it did not find a standalone manifesto document in the checked snapshot.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  ndc:{
    reviewedRecords:13,documentedCampaignEvents:6,financeRecords:2,activityStatus:"records-listed",
    manifestoStatus:"launch-reported-document-not-located",
    manifestoNote:"OpenPolls reports a manifesto launch and a party download page, but says the document link returned no document when checked. Obi's 20 November Onitsha town-hall commitments are recorded separately as campaign pledges; they do not substitute for a full costed manifesto.",
    notableCommitments:[
      "Generate, transmit and distribute at least 10,000 MW of electricity during the proposed tenure.",
      "Establish 10,000 primary healthcare centres and construct 40,000 primary school blocks nationwide."
    ],
    recentDevelopments:[
      {id:"obi-10000mw-pledge-2026-11-20",date:"2026-11-20",speaker:"Peter Obi",wording:"Generate, transmit and distribute at least 10,000 MW of electricity during its tenure.",context:"Onitsha town-hall pledge. This is a campaign target; it requires a generation, transmission, distribution, financing and delivery plan and is not evidence of current supply.",impact:"positive",status:"Campaign pledge; feasibility and delivery not assessed",publisher:"TheCable / PUNCH",title:"Obi pledges 10,000MW power supply if elected",url:"https://www.thecable.ng/obi-pledges-10000mw-power-supply-if-elected/"},
      {id:"obi-10000-phcs-40000-classroom-blocks-2026-11-20",date:"2026-11-20",speaker:"Peter Obi",wording:"Establish 10,000 primary healthcare centres and construct 40,000 primary school blocks nationwide if elected.",context:"Onitsha town-hall pledge. No costed implementation plan, site schedule, staffing plan or procurement programme was located in the reports reviewed.",impact:"positive",status:"Campaign pledge; feasibility and delivery not assessed",publisher:"PUNCH / TheCable",title:"Obi promises 10,000 PHCs, 40,000 classroom blocks",url:"https://www.thecable.ng/obi-promises-construction-of-10000-phcs-40000-classroom-blocks-nationwide-if-elected-president/"},

      {id:"ok-movement-withdrawal-2026-11-27",date:"2026-11-27",speaker:"John Ozyl Ughulu, National Director-General of the OK Movement",wording:"Following this development, the National Leadership of the OK Movement has resolved to officially discontinue all campaign, mobilisation and operational support for the NDC Party, effective immediately.",context:"Ughulu said the group had been informed that Obi and NDC had ended their relationship with it. He claimed ward, local-government and state structures were withdrawn; membership, leadership authority and scale have not been independently verified.",impact:"unclear",status:"Group statement; organisational authority disputed",publisher:"PUNCH / The Sun",title:"OK Movement faction withdraws support for Obi, NDC",url:"https://punchng.com/ok-movement-faction-withdraws-support-for-obi-ndc/",supportingSources:[{publisher:"The Sun",title:"2027: OK Movement announces withdrawal of support for Obi, Kwankwaso, NDC",url:"https://thesun.ng/2027-ok-movement-announces-withdrawal-of-support-for-obi-kwankwaso-ndc/"}]},
      {id:"ndc-rebuttal-ok-movement-2026-11-27",date:"2026-11-27",speaker:"Osa Director, NDC National Publicity Secretary",wording:"There are several rogue elements masquerading as members of the OK Movement. The real OK Movement leadership and members are still supporting Peter Obi and the NDC.",context:"The NDC rejected Ughulu's authority to speak for the movement. Peter Obi's spokesman Idris Zekeri separately said the campaign did not recognise Ughulu's group and identified the Obidient and Kwankwasiyya movements as recognised support organisations.",impact:"neutral",status:"Party rebuttal; competing organisational claims unresolved",publisher:"PUNCH",title:"OK Movement faction withdraws support for Obi, NDC",url:"https://punchng.com/ok-movement-faction-withdraws-support-for-obi-ndc/"},
      {"id":"shettima-obi-17-state-claim-2026-11-28","date":"2026-11-28","speaker":"Vice-President Kashim Shettima","wording":"My friend, Peter Gregory Obi, he has visited 17 states of the federation so far. He has visited all the states of the South-East. He has visited all the states of the South-South except Rivers. He has visited one state in Northern Nigeria, Kaduna, and he went only to Lagos in the South-West.","context":"Enugu APC rally. Public activity lists reviewed document multiple states but not a complete official itinerary; the 17-state count remains unverified.","impact":"negative","status":"Attributed itinerary claim; complete campaign register needed","publisher":"NewsCentral TV / Vanguard","title":"Shettima: Obi Visited 17 States, Atiku Only Six","url":"https://newscentraltv.com/my-father-atiku-has-not-visited-one-southern-state-shettima/"},
      {"id":"shettima-obi-motive-allegation-2026-11-28","date":"2026-11-28","speaker":"Vice-President Kashim Shettima","wording":"Peter Obi was not in the 2027 contest to win, but was in it principally to make money and foment mischief after losing the election.","context":"Enugu APC rally. This is an allegation about private motive; the reports provide no supporting evidence.","impact":"negative","status":"Attributed political allegation; no evidence offered, no truth verdict","publisher":"PUNCH","title":"2027: Atiku, Obi not contesting to win, says Shettima","url":"https://punchng.com/2027-atiku-obi-not-contesting-to-win-says-shettima/"},
      {"id":"neis-simulation-not-inec-result-2026-11-29","date":"2026-11-29","speaker":"INEC spokesperson Adedayo Oketola, responding to the separate NEIS simulation","wording":"INEC said neis.ng was not affiliated with or authorised by the Commission; its official mock did not feature real political parties or candidates, and the candidate-linked figures were false and misleading.","context":"The viral leaderboard came from NEIS's own dynamically changing technology simulation, not INEC's mock. NEIS itself says it is independent of INEC. This is not a poll, vote-intention measure, actual vote count or evidence of candidate support.","impact":"neutral","status":"INEC disavowal reported by PUNCH; original Sunday statement still required; NEIS simulation excluded from polling records","publisher":"PUNCH / INEC / NEIS","title":"INEC disowns neis.ng, warns against fake mock election results","url":"https://punchng.com/inec-disowns-website-warns-against-fake-mock-election-results/"},
      {id:"opposition-summit-obi-2026-11-29",date:"2026-11-29",speaker:"Salihu Moh Lukman, Head of the Coalition Secretariat, in an interview with The Nation",wording:"Lukman said the coalition expected all invited delegates: “Very, very, very, very, very. All of them. All of them.” He also said formal step-down declarations were not part of the scheduled proceedings.",context:"The Nation named Peter Obi among five presidential flagbearers expected at the 30 November Abuja summit and said participating party and presidential-campaign representatives would sign three cooperation instruments. Lukman said: “Why don’t you wait? We can’t determine what they are going to talk about there? We don’t dictate to them.” This is a reported programme clarification, not proof of a final common ticket or candidate withdrawal. Attendance and signatures remain pending.",impact:"neutral",status:"Summit programme reported; candidate attendance and signatures pending 30 November; no formal step-down agenda reported",publisher:"The Nation",title:"Opposition Summit: Lukman keeps mum on consensus candidate",url:"https://thenationonlineng.net/opposition-summit-lukman-keeps-mum-on-consensus-candidate/",supportingSources:[{publisher:"BusinessDay",title:"Opposition coalition to adopt 3 key documents at Monday summit",url:"https://businessday.ng/politics/article/opposition-coalition-to-adopt-3-key-documents-at-monday-summit/"}]}
    ],
    checkedAt:"2026-11-29",sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  nrm:{
    reviewedRecords:3,documentedCampaignEvents:2,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"launch-reported-document-not-located",
    manifestoNote:"OpenPolls reports that a campaign agenda was unveiled at the campaign council inauguration but a standalone manifesto document was not located in the checked snapshot.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  lp:{
    reviewedRecords:7,documentedCampaignEvents:5,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"no-document-found-in-tracker",
    manifestoNote:"OpenPolls records a 'Nigerians First' vision described in speeches but says a standalone manifesto document was not located in the checked snapshot.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  ndp:{
    reviewedRecords:1,documentedCampaignEvents:1,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"document-located",
    manifestoNote:"The OpenPolls manifesto index identifies an NDP 2027 manifesto and extracts time-bound commitments on industrial clusters/SME support, export support and port trade facilitation, tax administration/procurement reform, and agricultural/SME credit.",
    notableCommitments:[
      "Launch industrial clusters and SME support programmes in the first year (manifesto page 9)",
      "Launch export-support programmes and improve trade facilitation at key ports in the first year (manifesto page 12)",
      "Begin tax-administration reforms, expenditure reviews and procurement strengthening in the first year (manifesto page 15)",
      "Expand special credit facilities for agriculture and SMEs in the first year (manifesto page 17)",
    ],
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  pdp:{
    reviewedRecords:4,documentedCampaignEvents:2,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is not proof that no manifesto exists.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  aa:{
    reviewedRecords:6,documentedCampaignEvents:2,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is not proof that no manifesto exists.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  aac:{
    reviewedRecords:6,documentedCampaignEvents:5,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is not proof that no manifesto exists.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
  apc:{
    reviewedRecords:20,documentedCampaignEvents:6,financeRecords:1,activityStatus:"records-listed",
    manifestoStatus:"document-located",
    manifestoNote:"APC's official website hosts the 2027 presidential manifesto From Reforms to Prosperity — Agenda 2027–2031. The document is campaign-authored; its targets are promises, not delivery evidence. OpenPolls' catalogue snapshot, last updated 15 November 2026, did not reflect the party-hosted PDF, so this is a source correction rather than a claim that the manifesto was newly published today.",
    notableCommitments:[
      "Sustain average grid generation of at least 7,500 MW and reach 10,000 MW peak by 2031; reduce ATC&C losses to no more than 16%.",
      "Install seven million additional electricity meters, with a stated pace of at least two million annually.",
      "Target annual economic growth of 6% by 2031 and inflation of no more than 8% by end-2031.",
      "Add 20,000 teachers and halve the number of out-of-school children.",
      "Expand health-insurance coverage to 40% of Nigerians and target functional primary healthcare centres in at least 90% of facilities.",
      "Work towards 200,000 additional homes and one million export-linked jobs by 2030."
    ],
    recentDevelopments:[
      {id:"apc-2027-manifesto-document-located-2026-10",date:"2026-10",speaker:"All Progressives Congress",wording:"From Reforms to Prosperity — Agenda 2027–2031.",context:"The official APC-hosted presidential manifesto PDF is now located. Its targets are campaign commitments and must not be described as completed outcomes.",impact:"positive",status:"Campaign document located; pledges not delivery evidence",publisher:"All Progressives Congress",title:"APC Manifesto 2027 — From Reforms to Prosperity",url:"https://www.apc.com.ng/apc-2027-manifesto.pdf"},
      {id:"tinubu-northeast-economic-turnaround-2026-11-25",date:"2026-11-25",speaker:"President Bola Ahmed Tinubu",wording:"The North East has witnessed a turnaround in its economy over the last three years, with growing investments in education, health care, and infrastructure.",context:"Maiduguri address; broad regional performance claim requiring independent economic and service-delivery indicators across the six North-East states.",impact:"positive",status:"Research lead; not independently assessed",publisher:"State House",title:"In Maiduguri, President Tinubu assures citizens of sustained peace and security",url:"https://statehouse.gov.ng/in-maiduguri-president-tinubu-assures-citizens-of-sustained-peace-security-orders-army-to-increase-onslaught-on-fleeing-terrorists/"},
      {id:"tinubu-askira-uba-rescue-promise-2026-11-25",date:"2026-11-25",speaker:"President Bola Ahmed Tinubu",wording:"We will rescue them, we will rescue them, insha'Allah.",context:"Maiduguri address referring to the schoolchildren abducted in Askira Uba. No official rescue confirmation was located by 28 November 2026; treat this as a live promise, not a completed outcome.",impact:"positive",status:"Time-sensitive promise; outcome unconfirmed at 28 November",publisher:"Federal Ministry of Information",title:"Tinubu receives triumphant welcome in Maiduguri, pledges rescue of abducted pupils and sustained security",url:"https://fmino.gov.ng/tinubu-receives-triumphant-welcome-in-maiduguri-vows-to-rescue-abducted-lassa-mussa-schoolchildren/"},
      {
        "id": "tinubu-eastern-gas-pipeline-2026-11-28",
        "date": "2026-11-28",
        "speaker": "President Bola Ahmed Tinubu",
        "wording": "The Eastern gas pipeline will work.",
        "context": "Enugu APC campaign rally. A 400-kilometre South-East gas distribution network had a separate investment agreement reported in October, but the State House release does not confirm that it is the same project or identify a new approval, financing close or construction start.",
        "impact": "positive",
        "status": "Campaign pledge; project identity and delivery status not reconciled",
        "publisher": "The State House",
        "title": "Tinubu pledges investment in youth, power, agriculture, supports Eastern gas pipeline, rail line",
        "url": "https://statehouse.gov.ng/tinubu-pledges-investment-in-youth-power-agriculture-supports-eastern-gas-pipeline-rail-line/",
        "supportingSources": [
          {
            "publisher": "THISDAY",
            "title": "FG to begin execution of South-East's 400km gas pipeline project",
            "url": "https://www.thisdaylive.com/2026/10/29/fg-to-begin-execution-of-south-easts-400km-gas-pipeline-project/"
          },
          {
            "publisher": "TheCable",
            "title": "Tinubu approves Eastern gas pipeline, rail line",
            "url": "https://www.thecable.ng/tinubu-approves-eastern-gas-pipeline-rail-line/"
          }
        ]
      },
      {
        "id": "tinubu-eastern-rail-line-2026-11-28",
        "date": "2026-11-28",
        "speaker": "President Bola Ahmed Tinubu, as reported by the State House",
        "wording": "The Eastern Nigerian rail line is also under construction.",
        "context": "Enugu APC campaign rally. The release does not identify the route segment, contract, contractor, budget or milestone. NRC's public route page confirms the Eastern narrow-gauge network; its last located section-by-section progress reports are from 2025.",
        "impact": "positive",
        "status": "Officially attributed status claim; current construction evidence incomplete",
        "publisher": "The State House",
        "title": "Tinubu pledges investment in youth, power, agriculture, supports Eastern gas pipeline, rail line",
        "url": "https://statehouse.gov.ng/tinubu-pledges-investment-in-youth-power-agriculture-supports-eastern-gas-pipeline-rail-line/",
        "supportingSources": [
          {
            "publisher": "Nigerian Railway Corporation",
            "title": "Eastern District — routes and stations",
            "url": "https://nrc.gov.ng/eastern-district/"
          },
          {
            "publisher": "BusinessDay",
            "title": "Eastern rail line may be ready before 2027 — NRC MD",
            "url": "https://businessday.ng/news/article/eastern-rail-line-may-be-ready-before-2027-nrc-md/"
          }
        ]
      },
      {
        "id": "tinubu-farmer-interest-free-loans-2026-11-28",
        "date": "2026-11-28",
        "speaker": "President Bola Ahmed Tinubu",
        "wording": "To our farmers, they will receive money; interest-free loans. We will relieve them of the burden of famine.",
        "context": "Enugu APC campaign rally. The statement did not name a scheme, delivery agency, eligibility rules or funding source.",
        "impact": "positive",
        "status": "Campaign promise; programme terms and funding not located",
        "publisher": "The State House",
        "title": "Tinubu pledges investment in youth, power, agriculture, supports Eastern gas pipeline, rail line",
        "url": "https://statehouse.gov.ng/tinubu-pledges-investment-in-youth-power-agriculture-supports-eastern-gas-pipeline-rail-line/"
      },
      {
        "id": "tinubu-bioenergy-investment-expectation-2026-11-28",
        "date": "2026-11-28",
        "speaker": "President Bola Ahmed Tinubu",
        "wording": "I expect the Commission to translate Nigeria's membership of the Partnership into investments, new industries and more affordable energy for Nigerians.",
        "context": "Statement following Nigeria's admission as a Partner Country of the Global Bioenergy Partnership on 5 November 2026. FAO confirms the membership change; the domestic investment and affordability outcomes remain to be demonstrated.",
        "impact": "positive",
        "status": "Policy expectation; implementation targets and delivery not yet evidenced",
        "publisher": "The State House",
        "title": "President Tinubu welcomes Nigeria's admission into Global Bioenergy Partnership, tasks Energy Commission on local biofuel production",
        "url": "https://statehouse.gov.ng/president-tinubu-welcomes-nigerias-admission-into-global-bioenergy-partnership-tasks-energy-commission-on-local-biofuel-production/",
        "supportingSources": [
          {
            "publisher": "FAO",
            "title": "FAO hosts GBEP members to reflect on past work and plan future projects",
            "url": "https://www.fao.org/in-action/global-bioenergy-partnership/news-and-events/news/news-detail/twenty-years-of-working-together-for-sustainable-bioenergy--fao-hosts-gbep-members-to-reflect-on-past-work-and-plan-future-projects/en"
          }
        ]
      },
      {"id":"tinubu-opposition-parties-rhetoric-2026-11-28","date":"2026-11-28","speaker":"President Bola Ahmed Tinubu","wording":"The other parties, they don't exist, they don't have plans, they don't know the road.","context":"Enugu APC rally. The remark is political rhetoric; a literal reading conflicts with INEC's multi-party candidate list, but the intended meaning may be political irrelevance.","impact":"negative","status":"Attributed campaign rhetoric; intended meaning ambiguous","publisher":"PUNCH","title":"Opposition parties no longer exist – Tinubu","url":"https://punchng.com/opposition-parties-no-longer-exist-tinubu/"},
      {"id":"uzodimma-regional-endorsement-2026-11-28","date":"2026-11-28","speaker":"Hope Uzodimma, Governor of Imo State","wording":"We have resolved that the entire South-East and indeed Ndigbo will vote massively for President Bola Ahmed Tinubu.","context":"Uzodimma said he was speaking on behalf of South-East governors. A signed resolution or individual confirmation from all five governors was not located; Otti had previously said Uzodimma could not speak for everyone and left before the rally.","impact":"positive","status":"Regional endorsement asserted; scope and authority unresolved, not a voter-intention measure","publisher":"PUNCH / Enugu State Government","title":"Opposition parties no longer exist – Tinubu","url":"https://punchng.com/opposition-parties-no-longer-exist-tinubu/"},
      {"id":"akpabio-southeast-eight-year-assurance-2026-11-28","date":"2026-11-28","speaker":"Senate President Godswill Akpabio","wording":"When it is the turn of Ndigbo, Nigeria will support the South-East for eight years.","context":"Enugu APC rally. A political assurance about a hypothetical future presidency; no constitutional guarantee or binding party agreement was identified.","impact":"positive","status":"Attributed political assurance; not a legally enforceable guarantee","publisher":"Enugu State Government","title":"Gov Mbah Leads 'Enugu Declaration' as S'East Backs Tinubu's Re-election","url":"https://enugustate.gov.ng/2026/11/28/gov-mbah-leads-enugu-declaration-as-seast-backs-tinubus-re-election/"},
      {"id":"tinubu-all-southeast-heavyweights-2026-11-28","date":"2026-11-28","speaker":"President Bola Ahmed Tinubu","wording":"Tinubu said all the political heavyweights in the South-East were on his side and supporting the APC.","context":"PUNCH reported that he named Orji Kalu, Arthur Eze, Anyim Pius Anyim and Deputy Speaker Benjamin Kalu. The phrase 'all political heavyweights' is undefined; attendance at the airport or rally is not proof of endorsement.","impact":"positive","status":"Attributed statement; scope unverified and no exhaustive list supplied","publisher":"PUNCH","title":"Opposition parties no longer exist – Tinubu","url":"https://punchng.com/opposition-parties-no-longer-exist-tinubu/"},
      {"id":"kalu-tinubu-southeast-performance-claim-2026-11-28","date":"2026-11-28","speaker":"Benjamin Kalu, Deputy Speaker of the House of Representatives","wording":"Kalu said Tinubu had done much for the South-East, citing infrastructure projects and the establishment of the South East Development Commission.","context":"PUNCH paraphrased Kalu's remarks at the Enugu rally. Verify the SEDC's legal establishment separately from its funding and delivered projects; this is not evidence of regional voter preference.","impact":"positive","status":"Reported paraphrase; infrastructure and SEDC delivery require separate evidence","publisher":"PUNCH","title":"Opposition parties no longer exist – Tinubu","url":"https://punchng.com/opposition-parties-no-longer-exist-tinubu/"}
,
      {
        "id": "ahoada-monarchs-endorsement-2026-11-29",
        "date": "2026-11-29",
        "speaker": "HRM King Eze Oluwarikpo Felix, Eze Upata III, Paramount Ruler of Upata Kingdom",
        "wording": "We want to make it clear to you today, Your Excellency, that Ahoada East will not play a minority role. We are stating it emphatically clear, given what you have done for our people and what Mr President has done for this great country, we have no option but to support what you have asked us to do.",
        "context": "The Paramount Ruler of Upata Kingdom pledged support for the political arrangement presented by Wike at the Ahoada East Rainbow Coalition town hall on 29 November. The statement supports Tinubu's re-election and the coalition's proposed political arrangement. It is an endorsement by one traditional ruler, not a representative poll or evidence of the preference of every Ahoada East resident.",
        "impact": "positive",
        "status": "Public endorsement verified as an attributed statement; not a voter-preference measure",
        "publisher": "Independent",
        "title": "2027: Wike Challenges Amaechi To Account For Eight Years As Rivers Governor, Defends Tinubu’s Reforms",
        "url": "https://independent.ng/2027-wike-challenges-amaechi-to-account-for-eight-years-as-rivers-governor-defends-tinubus-reforms/",
        "supportingSources": [
          {
            "publisher": "Independent",
            "title": "2027: Wike Challenges Amaechi To Account For Eight Years As Rivers Governor, Defends Tinubu’s Reforms",
            "url": "https://independent.ng/2027-wike-challenges-amaechi-to-account-for-eight-years-as-rivers-governor-defends-tinubus-reforms/"
          }
        ]
      }
,
      {
        "id": "ahoada-east-chair-endorsement-2026-11-29",
        "date": "2026-11-29",
        "speaker": "Solomon Abuba Ochoma, Chairman of Ahoada East Local Government Area",
        "wording": "He declared the area’s readiness to support Tinubu, Kingsley Chinda, the APC governorship candidate, and other candidates endorsed under the Rainbow Coalition.",
        "context": "Ochoma made the statement at the Ahoada East town hall after Wike's palace visit. This is a public mobilisation/endorsement statement by the LGA chairman; it is not a representative poll or a measurement of residents' vote intention.",
        "impact": "positive",
        "status": "Attributed endorsement statement verified; not a voter-preference measure",
        "publisher": "Independent",
        "title": "2027: Wike Challenges Amaechi To Account For Eight Years As Rivers Governor, Defends Tinubu’s Reforms",
        "url": "https://independent.ng/2027-wike-challenges-amaechi-to-account-for-eight-years-as-rivers-governor-defends-tinubus-reforms/",
        "supportingSources": [
          {
            "publisher": "Independent",
            "title": "2027: Wike Challenges Amaechi To Account For Eight Years As Rivers Governor, Defends Tinubu’s Reforms",
            "url": "https://independent.ng/2027-wike-challenges-amaechi-to-account-for-eight-years-as-rivers-governor-defends-tinubus-reforms/"
          }
        ]
      }
    ],
    checkedAt: "2026-11-29",sourceUrl:tracker,manifestoSourceUrl:"https://www.apc.com.ng/apc-2027-manifesto.pdf",
  },
  app:{
    reviewedRecords:2,documentedCampaignEvents:0,financeRecords:0,activityStatus:"records-listed",
    manifestoStatus:"not-stated-in-source-snapshot",
    manifestoNote:"The checked OpenPolls manifesto summary does not provide a clear document status for this ticket. This is not proof that no manifesto exists.",
    checkedAt,sourceUrl:tracker,manifestoSourceUrl:manifestos,
  },
};

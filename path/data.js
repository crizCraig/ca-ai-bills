// Editorial copy, public references and scenario assumptions. The roster is generated separately.
window.AB1 = {
  name: "AB 1",
  shortTitle: "The ASSURE Act",
  session: "California Legislature • 2027–28 session",
  updated: "December 18, 2026",
  ui: {
    back: "← All bills", top: "Back to top ↑", updated: "Updated", menu: "Menu", reading: "Reading progress",
    light: "Light", dark: "Dark", contact: "Contact", vacant: "Vacant", of: "of", needed: "needed",
    all: "All", legislator: "Legislator", why: "Why they matter", outreach: "Outreach", inspect: "View in vote counter",
    past: { sb1047: "2024 votes", sb53: "2025 votes" },
    preset: "Starting scenario", color: "Color dots by", lookup: "Jump to a member", district: "Select a district",
    seatTitle: "District and legislator", count: "Your count", ayes: "yes votes", short: "short",
    spare: "to spare", met: "Exactly enough", copyFallback: "Use your device’s Copy command.",
    passage: "Votes", safety: "Safety gain", confidence: "Confidence", clear: "Clear",
    openCounter: "Open the vote counter", edit: "Edit vote count",
    meets: "Enough votes across the whole range", possible: "Could reach enough votes", from: "From"
  },
  sections: [
    ["swing", "Swing votes", "Who to reach first", "people"],
    ["amend", "Proposed changes", "Which changes would help?", "sliders"],
    ["route", "Path to law", "How AB 1 becomes law", "route"],
    ["count", "Vote counter", "Count the votes", "dots"],
    ["sources", "Sources & method", "Sources and how we built this", "book"]
  ],
  hero: {
    title: "How to pass",
    lead: "AB 1 (the ASSURE Act) would place independent safety evaluators inside the largest AI labs and give California emergency power to stop unsafe AI work.",
    democrats: "Democrats",
    rule: "AB 1’s urgency clause requires two-thirds of all seats, even with vacancies. The Assembly votes first.",
    citation: "[[iv|California Constitution, Article IV §8(d)]]",
    vacancy: "Senate District 11 becomes vacant on [[departure|Jan 3, 2027]]."
  },
  // Official final floor votes from scripts/build_members.py, ROLLS["sb53"]["official"].
  houses: {
    A: { name: "Assembly", rows: [10, 13, 16, 19, 22], roster: "assembly", sb53: { aye: 59, no: 7, nv: 14 } },
    S: { name: "Senate", rows: [10, 13, 17], roster: "senate", sb53: { aye: 29, no: 8, nv: 3 } }
  },
  party: { D: "Democrat", R: "Republican" },
  records: { aye: "Yes (Aye)", no: "No", nv: "Didn’t vote", absent: "Not in office then" },
  bills: { sb1047: "SB 1047", sb53: "SB 53" },
  // The district pages are linked from the chamber directories.
  offices: {
    A: "https://www.assembly.ca.gov/assemblymembers/{district}",
    S: "https://sd{district}.senate.ca.gov/"
  },
  // Authorship as introduced Dec 7, 2026. Seat IDs match the roster, which lists Steve Padilla as Stephen.
  authors: [
    { id: "AD16", label: "Assemblymember Rebecca Bauer-Kahan", role: "Lead author of AB 1" },
    { id: "SD18", label: "Senator Steve Padilla", role: "Top coauthor of AB 1" },
    { id: "AD29", label: "Assemblymember Robert Rivas", role: "Coauthor of AB 1 and Assembly Speaker (leader of the Assembly)" },
    { id: "SD13", label: "Senator Josh Becker", role: "Author of a related bill on advanced (frontier) AI" }, // SB 27
    { id: "SD05", label: "Senator Jerry McNerney", role: "Author of two related bills on advanced (frontier) AI" } // SB 11 and SB 13
  ],
  swing: {
    decisionTitle: "Who decides whether it moves",
    decisions: [
      ["Governor-elect", "[[panel|Xavier Becerra]]", "He supports giving California power to shut down unsafe AI systems. Once he takes office on [[inauguration|Jan 4, 2027]], he decides whether to sign AB 1 into law or veto (reject) it."],
      ["Senate leader (President pro Tempore)", "[[limon|Monique Limón]]", "As Senate leader, she appoints committee chairs, and she chairs the [[rules|Rules Committee]], which decides which Senate committees hear AB 1. That lets her keep its path short. She voted for SB 1047 and SB 53."],
      ["Assembly Speaker", "[[author|Robert Rivas]]", "He coauthored AB 1 and can help bring it to an Assembly vote."],
      ["Committee chairs", "Not yet named", "The [[apro|Assembly]] and [[sapro|Senate]] Appropriations committees decide whether costly bills reach the floor."]
    ],
    summary: "Among current members, {notYes} didn’t vote yes on SB 53 and {new} weren’t in office for SB 53 or SB 1047.",
    base: "SB 53 yes voters are AB 1’s likely base.",
    tier: "Group", show: "Show all", less: "Show fewer",
    tiers: {
      notYes: ["Didn't vote yes on SB 53", "In the Assembly, AB 1 needs 54 of 80 seats, so not voting counts the same as a no. In the Senate, it needs 27 of 40."],
      new: ["Never voted on a bill like AB 1", "These members weren’t in office for either SB 1047 or SB 53. Ask where they stand on AB 1."],
      confirm: ["Likely yes: confirm", "These members voted yes on SB 53, but none voted yes on SB 1047. Ask whether they also support AB 1’s emergency powers."]
    },
    empty: "No members in this chamber match this group.",
    authorsTitle: "Already carrying the bills",
    explain: "How we ranked them",
    method: [
      "We start with the [[sb53|final vote on SB 53 (2025)]]. We assume its yes voters are the most likely to back AB 1. Since AB 1 needs **two-thirds of all seats** in each chamber, a non-vote has the same effect on passage as a no. The roll call doesn’t tell us why someone didn’t vote.",
      "**Group 1** starts with Democrats who didn’t vote on SB 53, then Democrats who voted no. Republicans follow in the same order. We sort each set by district number.",
      "**Group 2** includes only members who weren’t in office for [[sb1047|SB 1047 (2024)]] or SB 53. **Group 3** includes members who voted yes on SB 53 but didn’t vote yes on SB 1047. Both groups list the Assembly first, then the Senate, in district order.",
      "Why confirm support? SB 53 focused on public reporting, safety incidents and whistleblower protections. [[sb1047Text|SB 1047]] would have required safety testing and a way to shut down dangerous models. AB 1 would give the state emergency powers and put independent evaluators inside large labs.",
      "The bills also draw the line for catastrophic risk differently. [[sb53Text|SB 53]] set the threshold for deaths or serious injuries at more than 50 people in a single qualifying incident. [[bill|AB 1]] would cover a foreseeable, material risk that a frontier model materially contributes to even one death or serious injury in a critical safety incident.",
      "We include votes cast in a former chamber. We list the five authors and coauthors separately and leave members who voted yes on both bills off the outreach list."
    ],
    why: {
      new: "Wasn’t in office for SB 53 or SB 1047.",
      nv: "Didn’t vote on",
      no: "Voted no on",
      aye: "Voted yes on"
    },
    ring: "On the outreach list"
  },
  counter: {
    intro: "Test different ways AB 1 could reach the votes it needs. Each dot is one legislative seat. Every yes vote here is just an assumption—we don’t have a confirmed vote count yet.",
    presets: {
      projected: ["SB 53 + half its no votes", "Start with current members’ SB 53 votes. In each chamber, switch half the no votes to yes, rounding down and starting with the lowest district number. The other no votes stay no. Members who didn’t vote or weren’t in office stay undecided."],
      swing: ["Strict count", "Start with the five authors and coauthors listed above. Among other members, count only Democrats who voted aye on SB 1047, even if they missed SB 53. An SB 53 aye alone leaves a member undecided."],
      sb1047: ["SB 1047", "Reuse each current member’s final SB 1047 vote. Leave non-voters and members who weren’t in office undecided."],
      sb53: ["SB 53", "Reuse each current member’s final SB 53 vote. Leave non-voters and members who weren’t in office undecided."],
      dems: ["All Democrats yes", "Counts every Democrat as a yes vote and leaves Republicans undecided."],
      party: ["Along party lines", "Counts all Democrats as yes votes and all Republicans as no votes."],
      blank: ["Start blank", "Starts with every filled seat marked undecided."]
    },
    votes: { aye: "Yes (Aye)", und: "Undecided", no: "No" },
    custom: "Your custom count. Pick a starting scenario to reset both houses.",
    vacancy: "Count Senate District 11 as vacant starting [[departure|Jan 3, 2027]]",
    help: "Drag a dot into a row—or tap it—to see that lawmaker’s past votes and change how you count them. Outlined dots are lawmakers on the outreach list.",
    keyboard: "Press Tab to reach the Assembly or Senate, then move with the arrow keys. Press **A** for yes (aye), **U** for undecided, or **N** for no. Press Enter to select a lawmaker.",
    past: "Aye and no are votes. “Not voting” is a roll-call entry. “Not in office” means the member wasn’t in the Legislature then. The counter leaves both groups undecided in the roll-call presets.",
    copy: "Copy link to your count",
    copied: "Link copied with your vote count and selected changes.",
    fallback: "Select and copy this link",
    roster: "Full list of seats and past votes",
    color: { party: "Party", sb1047: "SB 1047", sb53: "SB 53" }
  },

  // Each band is a what-if range across an entire chamber. No individual is assigned a likelihood.
  passage: {
    modest: { label: "Modest gain", A: [0, 4], S: [0, 2] },
    small:  { label: "Small gain", A: [0, 2], S: [0, 1] },
    flat:   { label: "No clear change", A: [0, 0], S: [0, 0] },
    cost:   { label: "Small loss", A: [-2, 0], S: [-1, 0] }
  },
  safety: ["Unchanged", "Small", "Medium", "High"],
  package: {
    groups: { safety: "Improve safety", passage: "Help it pass" },
    now: "AB 1 today",
    change: "With this change",
    safety: "Safety",
    heading: "Your selected changes",
    caption: "Estimated yes votes from", counterLink: "your vote counter",
    meter: "Safety boost if added to the law",
    low: "Low confidence in this vote estimate",
    note: "The same people may respond to several changes. We use the strongest gain and loss at each end of the range to avoid counting votes twice.",
    detail: "How these estimates work",
    method: [
      "We rate each proposed change against AB 1 as introduced. For passage, we weigh implementation costs and whether the change addresses a public objection. For safety, we ask what harm it could prevent and whether evaluators or the state could act in time.",
      "We treat a small vote shift as **0–2 Assembly votes and 0–1 Senate vote** (either a gain or a loss). A modest gain is **0–4 Assembly votes and 0–2 Senate votes**. A neutral change leaves your starting count unchanged. These are rough judgment calls—wider for the larger Assembly—not polling results.",
      "It’s unclear how lawmakers would respond to a pause across all covered labs or a public release requirement. For each proposal, we leave both chambers’ vote counts unchanged and have low confidence in that estimate.",
      "For both the low and high ends of the estimate, we add only your single biggest gain and single biggest loss to your vote count, keeping the total between 0 and the number of filled seats. We never flip individual lawmakers. The safety meter shows your single strongest safety boost rather than stacking overlapping ones.",
      "Confidence describes our assessment of the change and its practical effects. The vote ranges are uncertain throughout. Source links document the starting provisions and public debate. The proposed edits and ratings are our judgments."
    ]
  },
  amendments: [
    {
      id: "evaluators", title: "Have evaluators ready from day one",
      now: "the state's evaluators (independent auditors placed inside the big labs) have to come from a new state auditor registry. That registry may not exist yet when AB 1 takes effect.",
      change: "qualified evaluators can start right away and keep working while the registry gets set up.",
      whySafety: "otherwise there could be months with no evaluators checking anything.",
      whyVotes: "it's a technical fix that no one is likely to fight over.",
      passage: "flat", safety: [2, 3], confidence: "High",
      basis: "[[bill|AB 1 §22757.12.7]] · [[registry|State auditor list]]"
    },
    {
      id: "pause", title: "Pause all covered AI labs in an emergency",
      now: "in an emergency, California can order a lab to stop work on a model. Its competitors can keep going.",
      change: "let California pause frontier AI training and internal AI research and development at all covered labs at once when they share an immediate danger.",
      whySafety: "if every large lab AB 1 covers pauses together (that includes the major US labs), none of them can race ahead while the others stop. It takes away the reason to rush.",
      whyVotes: "unclear. The debate has changed a lot since SB 1047.",
      safeguardTitle: "How the pause would work",
      safeguards: [
        "California’s Office of Emergency Services could issue one order covering every lab under AB 1’s evaluator rules—meaning companies (and their affiliates) that spent over $100 million on frontier AI research and development in the past 12 months, or expect to cross that line by the end of training.",
        "First, the Governor must declare a state of emergency. Then the emergency office must explain in writing that the danger is immediate, affects all covered labs, and cannot be handled with narrower orders.",
        "Only frontier model training and internal AI research and development would pause. Customer services keep running unless the findings cover them. Safety monitoring, security and evaluation continue.",
        "The order expires after 14 days unless the office renews it with updated written findings. It ends earlier if the findings no longer hold, the emergency ends or a court orders it lifted.",
        "Every company gets a hearing before an independent judge within 7 days and a written decision within 5 days after the hearing. It can ask a court to step in immediately."
      ],
      passage: "flat", safety: [3, 3], confidence: "Low",
      basis: "[[bill|AB 1 §§22757.11, 22757.12.7 and 22757.13.7]] · [[shutdown|SB 1047 debate]] · [[court|Court review]]"
    },
    {
      id: "publicfirst", title: "Public first: release a model before it builds the next one",
      tag: "Idea from Dwarkesh Patel",
      now: "AB 1 doesn’t require a lab to release a model publicly before using it to build the next, more capable model.",
      change: "a large AI developer must make a frontier model available to the public for a set period before using it to build its successor. Dwarkesh Patel proposed at least 90 days.",
      whySafety: "if a model is too dangerous to release, it’s even more dangerous to let it build its own successor. Releasing it first helps the public, governments and other labs keep up with what’s happening inside the leading labs. A public release date sets a bright line anyone can check, so the requirement could take effect as soon as AB 1 does, without waiting for new rules.",
      whyVotes: "the effect is unclear. Some critics prefer a voluntary commitment. Others say a law can’t cleanly separate building the next model from safety work.",
      passage: "flat", voteLabel: "Unclear", safety: [2, 3], confidence: "Low",
      basis: "[[bill|AB 1 §22757.12(a)(13)]] · [[publicFirst|Dwarkesh Patel’s essay]] · [[releaseDebate|Debate in Many Futures]]"
    },
    {
      id: "drills", title: "Test the off switch",
      now: "before a lab uses or releases a frontier model in a way that could affect others, it must have a plan to stop the model quickly.",
      change: "large labs must run short, scheduled shutdown drills while an independent evaluator watches.",
      whySafety: "a drill gives the lab a chance to find and fix a problem with its shutdown plan before a real emergency.",
      whyVotes: "even a short drill takes staff time and can interrupt the lab’s work.",
      passage: "cost", safety: [2, 3], confidence: "Medium",
      basis: "[[bill|AB 1 §22757.12.3]] · [[panel|Expert panel]]"
    },
    {
      id: "ratings", title: "Let labs publicly grade their competitors’ evaluators",
      tag: "Our proposal",
      now: "the state assigns independent evaluators to each large AI developer. Only the state formally reviews how well the evaluators do their jobs.",
      change: "each large developer in the program could send the state grades for its competitors’ evaluators.",
      whySafety: "labs know the technical work and have a reason to flag an evaluator who goes easy on a rival. That makes it easier to spot weak evaluators or ones too close to the labs they oversee. Public grades let journalists, researchers and the public see which evaluators are tough and which go easy.",
      whyVotes: "giving industry a voice in the program could reassure lawmakers who worry that regulators won’t understand the technology.",
      safeguardTitle: "How the ratings would work",
      safeguards: [
        "Labs must explain each score for rigor and qualifications using only the evaluators’ published reports and methods. Rivals’ confidential information stays private.",
        "The state publishes every rating, score and reason, redacting only genuine trade secrets or security-sensitive details.",
        "It weighs grades alongside other evidence when reviewing, retraining or replacing evaluators. The state alone decides, so a low grade can’t force out a strict evaluator."
      ],
      passage: "small", safety: [1, 2], confidence: "Low",
      basis: "[[bill|AB 1 §22757.12.7]]"
    },
    {
      id: "logs", title: "Make activity records hard to alter in secret",
      now: "labs must keep records detailed enough to retrace what a model did, including which outside tools it used.",
      change: "labs must store their logs so anyone checking them can spot edits. They must compare the logs with independent records of computer use and keep sensitive information private.",
      whySafety: "investigators could spot edits to a record. They could still miss activity the lab never recorded.",
      whyVotes: "labs may worry that comparing records will expose confidential information.",
      passage: "cost", safety: [1, 2], confidence: "Medium",
      basis: "[[bill|AB 1 §22757.12.3]] · [[control|Guidelight Control]]"
    },
    {
      id: "dates", title: "Give labs an immediate reporting calendar",
      now: "the bill sets fixed dates for some reports. For example, the first deadline for large labs to report on safety spending is February 1, 2028.",
      change: "base the first deadlines on the day AB 1 takes effect. Give evaluators a full reporting period to review.",
      whySafety: "a full period of records makes reports easier to compare. Changing a deadline does little on its own to prevent harm.",
      whyVotes: "lawmakers may be more willing to back a deadline if labs have time to gather the records they need.",
      passage: "modest", safety: [0, 1], confidence: "High",
      basis: "[[bill|AB 1 §§22757.12 and 22757.12.7]]"
    },
    {
      id: "size", title: "Scale reporting costs to lab size",
      now: "only large labs have to publish a transparency report when they release a frontier model.",
      change: "smaller labs would publish a short, basic report. Large labs would give more detail.",
      whySafety: "the rules for checking risks and getting independent evaluations stay in place.",
      whyVotes: "a simpler report could reassure lawmakers who worry that only big labs can afford the paperwork.",
      passage: "small", safety: [0, 0], confidence: "Low",
      basis: "[[bill|AB 1 §§22757.11 and 22757.12]] · [[cost|Concern about costs]]"
    }
  ],
  route: {
    intro: "If AB 1 passes in the regular session with its urgency clause (fast-track rule), it takes effect as soon as the Governor signs it. Opponents couldn’t put it on hold with a ballot referendum. The June 2027 state budget could fund oversight.",
    precedent: "On Aug 31, 2020, both houses passed [[ab3088|AB 3088]] as an urgency bill, three days after the Senate added COVID-19 housing relief.",
    steps: [
      ["Committee review", "Committees could consider amendments in January 2027. Hearings can begin on **Jan 7, 2027**, 31 days after AB 1 was introduced on Dec 7, 2026. [[bulk|Legislative records]]"],
      ["Full Assembly vote", "The full Assembly could vote by the end of January 2027. The Assembly takes two separate votes—one on the urgency clause and one on the bill itself—and each needs **54 of 80 votes**. [[iv|California Constitution, Article IV §8(d)]]"],
      ["Full Senate vote", "If the Assembly passes AB 1, the full Senate could vote in spring 2027. Like the Assembly, the Senate votes separately on the urgency clause and the bill, and each needs **27 of 40 votes**. [[iv|California Constitution, Article IV §8(d)]]"],
      ["Governor’s decision", "The Governor decides whether to sign AB 1 into law or veto it. Because of the urgency clause, it takes effect the moment the Governor signs it. [[iv|California Constitution, Article IV §§8, 10]]"]
    ],
    options: [
      {
        title: "Regular session with urgency (fast-track)", label: "Recommended",
        votes: "Assembly 54 of 80 · Senate 27 of 40",
        detail: "The full Assembly could vote by the end of January 2027 and the Senate in spring 2027. That would give Assembly committees only a few weeks to review changes.",
        when: "AB 1 takes effect as soon as the Governor signs it. No referendum.",
        sources: "[[iv|California Constitution, Article IV §8]] · [[ii|Article II §9]]"
      },
      {
        title: "Special session", label: "Governor’s call",
        votes: "54 / 27 (with urgency) or 41 / 21 (majority)",
        detail: "Only the Governor can call a special session and pick its topics. Lawmakers would have to reintroduce the bill under those topics, and any simple-majority version would need to be rewritten to qualify.",
        when: "Takes effect right away with an urgency clause. Without one, it starts 91 days after the special session ends—and opponents can challenge it with a referendum.",
        sources: "[[iv|California Constitution, Article IV §§3, 8]]"
      },
      {
        title: "Regular session with a simple majority", label: "Fallback",
        votes: "41 Assembly · 21 Senate",
        detail: "Amend AB 1 to qualify for a majority vote without urgency. If passed by Sep 10, 2027 and enacted, it would normally start Jan 1, 2028. Passage in 2028 generally means a Jan 1, 2029 start.",
        when: "Starts much later—and a ballot referendum could put it on hold even longer.",
        sources: "[[iv|California Constitution, Article IV §8]] · [[calendar|Legislative calendar]]"
      }
    ],
    limit: "Jan 31, 2028 is the latest the Assembly could act under the Legislature’s rules. [[iv|California Constitution, Article IV §10(c)]]",
    title: "Why avoiding a ballot referendum matters",
    referendum: "Without urgency, opponents could ask voters to reject AB 1. Once officials report enough signatures in the initial count, the law goes on hold. If verification falls short, the hold ends. If the petition qualifies, the law stays on hold until voters decide. For a 2027 law, that could mean waiting until November 2028.",
    sources: "[[ii|California Constitution, Article II §9]] · [[sos|Secretary of State’s guide to referendums]]"
  },
  method: {
    title: "How we built the vote count and outreach list",
    notes: [
      "AB 1 needs **54 of 80** votes in the Assembly and **27 of 40** in the Senate.",
      "We use the final [[sb53|SB 53 floor votes]] in 2025. On Sep 12, the Assembly recorded {sb53A}. On Sep 13, the Senate recorded {sb53S}.",
      "The counter matches current members to the final roll calls, even if they changed chambers. The SB 53 preset keeps their yes and no votes and leaves everyone else undecided.",
      "[[sb1047|SB 1047]] received 48 Assembly ayes on Aug 28, 2024 and 30 Senate ayes on Aug 29. The strict count includes [[bill|AB 1’s author and coauthors]], [[becker|Josh Becker]] and [[mcnerney|Jerry McNerney]], who introduced related frontier-AI bills, plus other Democrats who backed SB 1047.",
      "We treat SB 53 yes voters as AB 1’s likely base. For outreach, we start with current members who didn’t vote or voted no on SB 53, then members who weren’t in office for either bill. We suggest confirming support from members who voted yes on SB 53 alone. We list the five authors and coauthors separately.",
      "The counter defaults to the expected [[departure|SD 11 vacancy]] from Jan 3, 2027. Vacant seats have no vote and still count toward full membership. The directory uses the [[assembly|Assembly]] and [[senate|Senate]] rosters as of Dec 18, 2026."
    ],
    caveatTitle: "Why we might be wrong",
    caveats: [
      "The earlier measures needed only a majority, covered different risks and came before a different Legislature. A non-vote doesn’t explain itself. An aye on another measure is no commitment on AB 1.",
      "Members without a record, cross-party support and changing vacancies could reshape the coalition. Committee assignments and the final text may change who matters most.",
      "We don’t have lawmaker-by-lawmaker evidence for how each proposed change will shift votes, and lawmakers may react differently when changes are combined. Real-world safety gains will also depend on funding, enforcement, and how labs follow the rules."
    ],
    disclosure: "We used AI to help draft this guide. The rankings, proposed amendments, vote ranges and safety judgments are our own analysis.",
    sourceTitle: "Check the records",
    mapTitle: "District maps",
    mapMethod: "We generated these maps on {date}. If one county makes up at least 80% of a district’s area (including water), we name only that county. Otherwise, we list the two largest counties in the district—and add more if needed to cover over half its area.",
    groups: [
      ["AB 1 and its authors", ["bill", "author", "bulk"]],
      ["Legislative leaders and committee assignments", ["inauguration", "limon", "rulesMembers", "rules", "referrals"]],
      ["Current lawmakers and past AI bills", ["assembly", "senate", "departure", "sb1047", "sb53", "sb1047Text", "sb53Text", "shutdown"]],
      ["How bills pass and key dates", ["iv", "ii", "sos", "calendar", "ab3088", "apro", "sapro"]],
      ["Safety rules and how they’d work", ["registry", "court", "panel", "publicFirst", "releaseDebate", "control", "cost"]]
    ]
  },
  refs: {
    bill: ["Full text of AB 1 as introduced", "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280AB1"],
    author: ["Bauer-Kahan’s announcement", "https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform"],
    becker: ["Becker’s announcement", "https://sd13.senate.ca.gov/news/press-release/december-7-2026/senator-becker-introduces-first-its-kind-legislation-to-ensure"],
    mcnerney: ["McNerney’s announcement", "https://sd05.senate.ca.gov/news/mcnerney-introduce-bills-pause-self-improving-ai-strengthen-human-oversight-ai-development"],
    bulk: ["Official California Legislature records", "https://downloads.leginfo.legislature.ca.gov/"],
    assembly: ["California Assembly member list", "https://www.assembly.ca.gov/assemblymembers"],
    senate: ["California Senate member list", "https://www.senate.ca.gov/senators"],
    inauguration: ["Becerra takes office", "https://www.kalw.org/bay-area-news/2026-12-02/newsom-raises-possibility-of-calling-special-legislative-session-for-wildfire-liability-and-ai"],
    limon: ["Senate President pro Tempore", "https://sd21.senate.ca.gov/news/2025/november/senate-president-pro-tempore-monique-limon-has-taken-oath-office-leader"],
    rulesMembers: ["Senate Rules Committee members", "https://www.senate.ca.gov/senators/senate-leadership"],
    rules: ["Senate Rules Committee duties", "https://soir.senate.ca.gov/faq"],
    referrals: ["How bills are assigned to committees (glossary)", "https://www.senate.ca.gov/citizens-guide/glossary-terms"],
    departure: ["Senate District 11 vacancy", "https://sfstandard.com/2026/12/09/power-play-2027-elections-explained/"],
    sb1047: ["SB 1047 roll calls", "https://leginfo.legislature.ca.gov/faces/billVotesClient.xhtml?bill_id=202320240SB1047"],
    sb53: ["SB 53 roll calls", "https://leginfo.legislature.ca.gov/faces/billVotesClient.xhtml?bill_id=202520260SB53"],
    sb1047Text: ["Full text of SB 1047", "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202320240SB1047"],
    sb53Text: ["Full text of SB 53", "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53"],
    shutdown: ["Assembly analysis of SB 1047", "https://apcp.assembly.ca.gov/system/files/2024-06/sb-1047-wiener-apcp-analysis_0.pdf#page=17"],
    iv: ["California Constitution, Article IV", "https://ballotpedia.org/Article_IV,_California_Constitution"],
    ii: ["California Constitution, Article II", "https://ballotpedia.org/Article_II,_California_Constitution"],
    sos: ["Secretary of State’s guide to referendums", "https://www.sos.ca.gov/elections/ballot-measures/referendum"],
    calendar: ["Senate legislative deadlines", "https://www.senate.ca.gov/legislative-deadlines"],
    ab3088: ["AB 3088 urgency votes (2020)", "https://leginfo.legislature.ca.gov/faces/billVotesClient.xhtml?bill_id=201920200AB3088"],
    apro: ["Assembly Appropriations Committee", "https://apro.assembly.ca.gov/"],
    sapro: ["Senate Appropriations Committee", "https://sapro.senate.ca.gov/members"],
    registry: ["Executive Order N-9-26", "https://www.gov.ca.gov/wp-content/uploads/2026/09/1-ATTESTED_N-9-26-AI-EO-9.18.26.pdf"],
    court: ["California Government Code §11460.80 (court review)", "https://codes.findlaw.com/ca/government-code/gov-sect-11460-80/"],
    panel: ["KQED / CalMatters on shutdowns", "https://www.kqed.org/news/12110744/newsom-touts-an-ai-kill-switch-to-halt-dangerous-openai-anthropic-releases"],
    publicFirst: ["Dwarkesh Patel, “Anthropic & OpenAI should release their secret internal models”", "https://www.dwarkesh.com/p/no-internal-external-gap"],
    releaseDebate: ["Many Futures on the public release debate", "https://manyfutures.substack.com/p/weekly-notes-on-ai-policy-and-safety"],
    control: ["Guidelight Control", "https://guidelight.ai/control"],
    cost: ["Tim Sweeney on costs", "https://x.com/TimSweeneyEpic/status/2130652361605427430"]
  }
};

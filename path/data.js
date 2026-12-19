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
    preset: "Starting scenario", color: "Color dots by", lookup: "Find a legislator", district: "Select a district",
    seatTitle: "District and legislator", count: "Your count", ayes: "yes votes", votes: "votes", short: "short",
    spare: "to spare", met: "Enough votes", copyFallback: "Use your device’s Copy command.",
    passage: "Vote impact", safety: "Safety gain", confidence: "Confidence", clear: "Clear",
    edit: "Edit vote count", write: "Write a message", meets: "Enough votes across the whole range", possible: "Could reach enough votes",
    from: "From", recipient: "Recipient", choose: "Choose a legislator", role: "I’m writing as",
    position: "My position on AB 1", idea: "Requested change", draft: "Edit your message"
  },
  sections: [
    ["swing", "Swing votes", "Who to contact first", "people"],
    ["count", "Vote counter", "Count the votes", "dots"],
    ["amend", "Proposed changes", "Which changes would help?", "sliders"],
    ["route", "Path to law", "How AB 1 becomes law", "route"],
    ["act", "Take action", "Take action", "pen"],
    ["sources", "Sources & method", "Sources and how we built this", "book"]
  ],
  hero: {
    title: "How to pass",
    lead: "AB 1 (the ASSURE Act) would place independent safety evaluators inside the largest AI labs and give California emergency power to stop unsafe AI work. Committee hearings can start Jan 7, 2027. On the fastest path, the **Assembly could vote by the end of January 2027** and the **Senate in spring 2027**.",
    rule: "AB 1’s urgency clause requires two-thirds of all seats, even with vacancies. The Assembly votes first.",
    departure: "Senate District 11 vacant starting Jan 3, 2027",
    citation: "[[iv|California Constitution, Article IV §8(d)]]",
    vacancy: "Senate District 11 becomes vacant on [[departure|Jan 3, 2027]]."
  },
  houses: {
    A: { name: "Assembly", target: 54, seats: 80, rows: [10, 13, 16, 19, 22], roster: "assembly" },
    S: { name: "Senate", target: 27, seats: 40, rows: [10, 13, 17], roster: "senate" }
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
    decisionTitle: "Key leaders who control AB 1’s path",
    decisions: [
      ["Governor-elect", "[[panel|Xavier Becerra]]", "He supports giving California power to shut down unsafe AI systems. Once he takes office on [[inauguration|Jan 4, 2027]], he decides whether to sign AB 1 into law or veto (reject) it."],
      ["Senate leader (President pro Tempore)", "[[limon|Monique Limón]]", "As Senate leader, she appoints committee chairs, and she chairs the [[rules|Rules Committee]], which decides which Senate committees hear AB 1. That lets her keep its path short. She voted for SB 1047 and SB 53."],
      ["Assembly Speaker", "[[author|Robert Rivas]]", "He coauthored AB 1 and can help bring it to an Assembly vote."],
      ["Committee chairs", "Not yet named", "The [[apro|Assembly]] and [[sapro|Senate]] Appropriations committees decide whether costly bills reach the floor."]
    ],
    disclaimer: "The strict count includes the five authors and coauthors plus Democrats who backed SB 1047.",
    vacancy: "Senate District 11 vacant",
    gapNote: "In both the Assembly and the Senate, there are more undecided lawmakers on our outreach list than votes still needed to pass AB 1.",
    likely: "likely yes votes", need: "need", outreachList: "Outreach list", undecided: "undecided", confirm: "to confirm",
    tier: "Group", show: "Show all", less: "Show fewer",
    tiers: {
      first: ["Never voted on a bill like AB 1", "Democrats with no SB 1047 record, in district order by chamber."],
      republicans: ["Republicans who voted for SB 53", "They backed transparency rules. Ask if they would also support independent evaluators and emergency orders."],
      hesitation: ["Mixed or hesitant records", "Start with Democrats who voted no or didn’t vote on SB 1047, then confirm support from those who backed it but missed SB 53."]
    },
    work: "We’re working on identifying receptive members.",
    empty: "No Republicans now in the Senate voted for SB 53.",
    authorsTitle: "Already carrying the bills",
    explain: "How we ranked them",
    method: [
      "We look first at how lawmakers voted on [[sb1047Text|SB 1047 (2024)]], a major AI safety bill that would have required safety testing and a way to shut down dangerous models. It got [[sb1047|48 yes votes in the Assembly]]. AB 1 needs **54** and goes further by placing state-assigned evaluators inside large labs. [[sb53|SB 53 (2025)]] focused on public reporting, safety incidents, and whistleblower protections—so a yes vote on SB 53 alone doesn’t tell us whether a lawmaker supports emergency shutdowns.",
      "The bills also draw the line for catastrophic risk differently. [[sb53Text|SB 53]] set the threshold for deaths or serious injuries at more than 50 people in a single qualifying incident. [[bill|AB 1]] would cover a foreseeable, material risk that a frontier model materially contributes to even one death or serious injury in a critical safety incident.",
      "We list Democrats who weren’t in office for SB 1047 first, then Republicans who voted for SB 53. In Group 3, Democrats who voted no on SB 1047 come before those who didn’t vote. At the end are Democrats who voted yes on SB 1047 but didn’t vote on SB 53—we count them as likely yes votes, but still want to confirm their support. Inside each group, we list the Assembly first and then the Senate, in district order.",
      "The records show final floor votes, even in a former chamber. “Not voting” gives no reason. “Not in office” means the member wasn’t in the Legislature then. We list the five authors and coauthors separately. Positions can change. [[becker|Josh Becker]] voted no on SB 1047 and now carries SB 27."
    ],
    why: {
      transparency: "Backed SB 53’s transparency rules. Wasn’t in office for SB 1047.",
      new: "New lawmaker. Wasn’t in office for SB 1047 or SB 53.",
      republican: "Voted for SB 53’s transparency rules. Ask if they support emergency shutdown powers.",
      split: "Backed SB 53 after voting no on SB 1047. Ask what changed.",
      no: "Voted no on SB 1047, so they may be harder to persuade.",
      both: "Didn’t vote on SB 1047 or SB 53. Ask where they stand on AB 1.",
      earlier: "Voted yes on SB 53 after not voting on SB 1047.",
      confirm: "Probably supportive based on SB 1047. Confirm their vote."
    },
    try: "Try the strict count",
    ring: "On the outreach list"
  },
  counter: {
    intro: "Test different ways AB 1 could reach the votes it needs. Each dot is one legislative seat. Every yes vote here is just an assumption—we don’t have a confirmed vote count yet.",
    presets: {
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
    help: "Drag a dot into a row—or tap it—to see that lawmaker’s past votes and change how you count them. Outlined dots are lawmakers on the outreach list, including likely yes votes we still want to confirm.",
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
    cost:   { label: "Small loss", A: [-2, 0], S: [-1, 0] },
    major:  { label: "Moderate to large loss", A: [-8, -4], S: [-4, -2] }
  },
  safety: ["Unchanged", "Small", "Medium", "High"],
  package: {
    intro: "We recommend keeping AB 1’s two core protections: independent lab evaluators and emergency stop orders. Use the toggles below to test changes that strengthen safety or answer concerns about fairness and cost.",
    instructions: "Turn changes on or off to see how they might shift votes in the Assembly and Senate. If a change appears in both groups, it’s only counted once.",
    groups: { safety: "Improve safety", passage: "Help it pass" },
    now: "What AB 1 does now",
    change: "The change",
    heading: "Your selected changes",
    caption: "Estimated ayes against the urgency thresholds",
    meter: "Safety boost if added to the law",
    low: "Low confidence in this vote estimate",
    note: "The same people may respond to several changes. We use the strongest gain and loss at each end of the range to avoid counting votes twice.",
    detail: "How these estimates work",
    method: [
      "We rate each proposed change against AB 1 as introduced. For passage, we weigh implementation costs and whether the change addresses a public objection. For safety, we ask what harm it could prevent and whether evaluators or the state could act in time.",
      "We treat a small vote shift as **0–2 Assembly votes and 0–1 Senate vote** (either a gain or a loss). A modest gain is **0–4 Assembly votes and 0–2 Senate votes**. A neutral change leaves your starting count unchanged. These are rough judgment calls—wider for the larger Assembly—not polling results.",
      "For pausing all large AI labs together in an emergency, we estimate a **moderate to large loss of 4–8 Assembly votes and 2–4 Senate votes**. We have low confidence in how big that drop would be.",
      "For both the low and high ends of the estimate, we add only your single biggest gain and single biggest loss to your vote count, keeping the total between 0 and the number of filled seats. We never flip individual lawmakers. The safety meter shows your single strongest safety boost rather than stacking overlapping ones.",
      "Confidence describes our assessment of the change and its practical effects. The vote ranges are uncertain throughout. Source links document the starting provisions and public debate. The proposed edits and ratings are our judgments."
    ]
  },
  amendments: [
    {
      id: "review", title: "Set a deadline after an emergency order",
      now: "in an emergency, the state can order an AI company to stop immediately. The company can ask for a hearing, but the bill sets no deadline for the state's final decision after that hearing. The company could be left in limbo.",
      change: "the state must issue its final written decision within a set number of days. It can still act immediately, and the company can still go to court quickly.",
      whyVotes: ["Why it might help passage", "it answers the \"this is unfair to companies\" objection. That's worth maybe a couple of votes."],
      whySafety: ["Why it helps safety a little", "an order with a clear, fair process is harder for a company to get thrown out in court."],
      passage: "small", safety: [1, 2], confidence: "Medium",
      ask: "Set a clear deadline for a written decision after an emergency hearing, while keeping California’s power to act immediately and a company’s right to prompt court review.",
      basis: "[[bill|AB 1 §22757.13.7]] · [[court|Court review]]"
    },
    {
      id: "evaluators", title: "Have evaluators ready from day one",
      now: "the state's evaluators (independent auditors placed inside the big labs) have to come from a new state auditor registry. That registry may not exist yet when AB 1 takes effect.",
      change: "qualified evaluators can start right away and keep working while the registry gets set up.",
      whyVotes: ["Why it doesn't change votes", "it's a technical fix that no one is likely to fight over."],
      whySafety: ["Why it helps safety a lot", "otherwise there could be months with no evaluators checking anything."],
      passage: "flat", safety: [2, 3], confidence: "High",
      ask: "Let qualified independent evaluators start work on day one and continue their assignments without interruption while California’s auditor list comes online.",
      basis: "[[bill|AB 1 §22757.12.7]] · [[registry|State auditor list]]"
    },
    {
      id: "pause", title: "Pause all large AI labs in an emergency",
      now: "in an emergency, California can order a lab to stop work on a model. If the state stops just the lab that reported the danger, its competitors can keep going.",
      change: "let California pause frontier AI training and internal AI research and development at all covered labs at once when they share an immediate danger.",
      whyVotes: ["Why it could cost votes", "shutdown rules for individual labs were a major fight over SB 1047. An order covering all large labs could draw even more opposition."],
      whySafety: ["Why it helps safety", "labs have less reason to keep quiet about a danger if reporting it won’t give their competitors a head start."],
      safeguards: [
        "California’s Office of Emergency Services could issue one order covering every lab under AB 1’s evaluator rules—meaning companies (and their affiliates) that spent over $100 million on frontier AI research and development in the past 12 months, or expect to cross that line by the end of training.",
        "First, the Governor must declare a state of emergency. Then the emergency office must explain in writing that the danger is immediate, affects all covered labs, and cannot be handled with narrower orders.",
        "Only frontier model training and internal AI research and development would pause. Customer services keep running unless the findings cover them. Safety monitoring, security and evaluation continue.",
        "The order expires after 14 days unless the office renews it with updated written findings. It ends earlier if the findings no longer hold, the emergency ends or a court orders it lifted.",
        "Every company gets a hearing before an independent judge within 7 days and a written decision within 5 days after that hearing, and can ask a court to step in immediately."
      ],
      passage: "major", safety: [3, 3], confidence: "Low",
      ask: "A lab that reports a danger shouldn’t lose ground to its competitors. Let California pause frontier training and internal AI research and development at all labs under AB 1’s evaluator rules at once. Require the Governor to proclaim a state of emergency and the state to find in writing that every lab shares an immediate danger that narrower orders cannot address. Keep monitoring and evaluation running, and preserve customer services unless the findings cover them. Require updated findings to renew after 14 days, an independent judge to hear each lab within 7 days and a written decision within 5 days after the hearing.",
      basis: "[[bill|AB 1 §§22757.11, 22757.12.7 and 22757.13.7]] · [[shutdown|SB 1047 debate]] · [[court|Court review]]"
    },
    {
      id: "drills", title: "Test the off switch",
      now: "before a lab uses or releases a frontier model in a way that could affect others, it must have a plan to stop the model quickly.",
      change: "large labs must run short, scheduled shutdown drills while an independent evaluator watches.",
      whyVotes: ["Why it could cost votes", "even a short drill takes staff time and can interrupt the lab’s work."],
      whySafety: ["Why it helps safety", "a drill gives the lab a chance to find and fix a problem with its shutdown plan before a real emergency."],
      passage: "cost", safety: [2, 3], confidence: "Medium",
      ask: "Require short, scheduled shutdown drills with independent evaluators watching so large labs can prove their emergency off switches work.",
      basis: "[[bill|AB 1 §22757.12.3]] · [[panel|Expert panel]]"
    },
    {
      id: "research", title: "Check models before internal AI research",
      now: "people must oversee models used in research. The separate risk check applies when a model’s use could foreseeably affect others, so some work inside a lab may fall outside that rule.",
      change: "before a lab first uses a model to build another AI system, it must check the risks and plan how to contain them. At large labs, an independent evaluator must also check the model.",
      whyVotes: ["Why it could cost votes", "even once per model, the extra review could slow down research."],
      whySafety: ["Why it helps safety", "the check could reveal that researchers are losing control of a model before they use it to build the next one."],
      passage: "cost", safety: [2, 3], confidence: "Medium",
      ask: "Require a one-time risk check and containment plan before a lab uses a model to build another AI system, with an independent evaluation at large labs.",
      basis: "[[bill|AB 1 §§22757.12.3 and 22757.12.7]]"
    },
    {
      id: "logs", title: "Make activity records hard to alter in secret",
      now: "labs must keep records detailed enough to retrace what a model did, including which outside tools it used.",
      change: "labs must store their logs so anyone checking them can spot edits. They must compare the logs with independent records of computer use and keep sensitive information private.",
      whyVotes: ["Why it could cost votes", "labs may worry that comparing records will expose confidential information."],
      whySafety: ["Why it helps safety a little", "investigators could spot edits to a record. They could still miss activity the lab never recorded."],
      passage: "cost", safety: [1, 2], confidence: "Medium",
      ask: "Protect sensitive information while making model activity logs tamper-evident and checking them against independent records.",
      basis: "[[bill|AB 1 §22757.12.3]] · [[control|Guidelight Control]]"
    },
    {
      id: "tests", title: "Isolate self-improvement tests",
      now: "the bill’s definition of catastrophic risk makes an exception for tests designed to see if a model can substantially improve itself without human oversight.",
      change: "labs must write a test plan, run the test in isolation and name someone who can stop it.",
      whyVotes: ["Why it won’t change votes", "the rule covers only this specific kind of test, so it’s unlikely to sway lawmakers."],
      whySafety: ["Why it helps safety", "isolation limits what the model can reach if something goes wrong during a test."],
      passage: "flat", safety: [1, 2], confidence: "Medium",
      ask: "Require tests of AI self-improvement to run in an isolated environment with a written plan and one named person who can stop the test.",
      basis: "[[bill|AB 1 §§22757.11 and 22757.12.3]]"
    },
    {
      id: "dates", title: "Give labs a clear reporting calendar",
      now: "the bill sets fixed dates for some reports. For example, the first deadline for large labs to report on safety spending is February 1, 2028.",
      change: "base the first deadlines on the day AB 1 takes effect. Give evaluators a full reporting period to review.",
      whyVotes: ["Why it might help passage", "lawmakers may be more willing to back a deadline if labs have time to gather the records they need."],
      whySafety: ["Why the safety effect is small", "a full period of records makes reports easier to compare. Changing a deadline does little on its own to prevent harm."],
      passage: "modest", safety: [0, 1], confidence: "High",
      ask: "Set the first reporting deadlines based on the date AB 1 takes effect, and give evaluators a full reporting period to review.",
      basis: "[[bill|AB 1 §§22757.12 and 22757.12.7]]"
    },
    {
      id: "size", title: "Scale reporting costs to lab size",
      now: "only large labs have to publish a transparency report when they release a frontier model.",
      change: "smaller labs would publish a short, basic report. Large labs would give more detail.",
      whyVotes: ["Why it might help passage", "a simpler report could reassure lawmakers who worry that only big labs can afford the paperwork."],
      whySafety: ["Why safety stays the same", "the rules for checking risks and getting independent evaluations stay in place."],
      passage: "small", safety: [0, 0], confidence: "Low",
      ask: "Keep basic reporting simple for smaller AI developers and scale detailed reporting to lab size, while keeping AB 1’s risk checks and independent evaluations intact.",
      basis: "[[bill|AB 1 §§22757.11 and 22757.12]] · [[cost|Concern about costs]]"
    }
  ],
  route: {
    intro: "**The full Assembly could vote by the end of January 2027.** If AB 1 passes in the regular session with its urgency clause (fast-track rule), it takes effect as soon as the Governor signs it. Opponents couldn’t put it on hold with a ballot referendum. The June 2027 state budget could fund oversight.",
    steps: [
      ["Committee review", "Committees could consider amendments in January 2027. Hearings can begin on **Jan 7, 2027**, 31 days after AB 1 was introduced on Dec 7, 2026. [[bulk|Legislative records]]"],
      ["Full Assembly vote", "The full Assembly could vote **by the end of January 2027**. The Assembly takes two separate votes—one on the urgency clause and one on the bill itself—and each needs **54 of 80 votes**. [[iv|California Constitution, Article IV §8(d)]]"],
      ["Full Senate vote", "If the Assembly passes AB 1, the full Senate could vote in **spring 2027**. Like the Assembly, the Senate votes separately on the urgency clause and the bill, and each needs **27 of 40 votes**. [[iv|California Constitution, Article IV §8(d)]]"],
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
  action: {
    intro: "Ask your California Assemblymember and State Senator where they stand on AB 1, and share one change that would make the bill stronger.",
    find: "Enter your address on the Legislature’s site to find both districts. Choose a member below to get their official page.",
    findLink: "Find my legislators",
    title: "Write to a legislator",
    roles: {
      voter: ["California voter", "I live in [city or neighborhood] and I’m writing about AB 1."],
      lab: ["AI lab staff", "I work on [area of AI] and I’m writing about how AB 1 would work in practice."],
      advocate: ["Advocate", "I’m writing about AB 1 because [community concern]."],
      staff: ["Legislative staff", "I’m writing to suggest language for AB 1 and to ask about the next hearing."]
    },
    positions: {
      support: ["Support", "Please support AB 1 with its urgency clause, independent safety evaluations and emergency orders."],
      amend: ["Support if amended", "My support for AB 1 depends on the changes legislators make to the bill."],
      ask: ["Ask where they stand", "Where do you stand on AB 1 and passing it as an urgency bill? Please consider this change."]
    },
    salutation: { A: "Dear Assemblymember {name},", S: "Dear Senator {name},", unknown: "Dear [legislator’s name]," },
    selected: "My suggested changes",
    prompt: "What would you need to see to vote yes? I’d appreciate a reply.",
    signature: "Thank you,\n[Your name]\n[City, ZIP]",
    open: "Open official page",
    note: "Fill in the bracketed text and add a personal note. Once you edit the message, changing options above won’t overwrite your draft unless you click the replace button. This page never sends messages for you.",
    replace: "Overwrite my edits with new choices",
    copy: "Copy message",
    copied: "Message copied.",
    letter: "Submit an official position letter",
    portal: "Individuals can register once and submit a letter to the committee hearing AB 1. State your position and the change you want. If you work at a lab, describe how you’d test the change in practice.",
    portalLink: "Position Letter Portal"
  },
  method: {
    title: "How we built the vote count and outreach list",
    notes: [
      "We match the current roster to the Legislature’s final floor roll calls. [[sb1047|SB 1047]] received 48 Assembly ayes on Aug 28, 2024 and 30 Senate ayes on Aug 29. [[sb53|SB 53]] received 59 Assembly ayes on Sep 12, 2025 and 29 Senate ayes on Sep 13. A member who changed chambers keeps the record from the chamber where they voted.",
      "The strict count includes [[bill|AB 1’s author and coauthors]], [[becker|Josh Becker]] and [[mcnerney|Jerry McNerney]], who introduced related frontier-AI bills, plus other Democrats who backed SB 1047. We keep the authors off the outreach list. The list starts with Democrats without an SB 1047 record, followed by Republicans who backed SB 53 and Democrats with a no or non-vote on SB 1047. We include SB 1047 supporters who missed SB 53 for confirmation only.",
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
      ["How bills pass and key dates", ["iv", "ii", "sos", "calendar", "apro", "sapro"]],
      ["Safety rules and how they’d work", ["registry", "court", "panel", "control", "cost"]]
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
    apro: ["Assembly Appropriations Committee", "https://apro.assembly.ca.gov/"],
    sapro: ["Senate Appropriations Committee", "https://sapro.senate.ca.gov/members"],
    registry: ["Executive Order N-9-26", "https://www.gov.ca.gov/wp-content/uploads/2026/09/1-ATTESTED_N-9-26-AI-EO-9.18.26.pdf"],
    court: ["California Government Code §11460.80 (court review)", "https://codes.findlaw.com/ca/government-code/gov-sect-11460-80/"],
    panel: ["KQED / CalMatters on shutdowns", "https://www.kqed.org/news/12110744/newsom-touts-an-ai-kill-switch-to-halt-dangerous-openai-anthropic-releases"],
    control: ["Guidelight Control", "https://guidelight.ai/control"],
    cost: ["Tim Sweeney on costs", "https://x.com/TimSweeneyEpic/status/2130652361605427430"],
    find: ["Find your representative", "https://findyourrep.legislature.ca.gov/"],
    portal: ["Position Letter Portal", "https://calegislation.lc.ca.gov/Advocates/"]
  }
};

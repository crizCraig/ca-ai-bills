// Editorial copy, public references and scenario assumptions. The roster is generated separately.
window.AB1 = {
  name: "AB 1",
  shortTitle: "The ASSURE Act",
  session: "California • 2027–28 session",
  updated: "December 18, 2026",
  ui: {
    back: "← All bills", top: "Back to top ↑", updated: "Updated", menu: "Menu", reading: "Reading progress",
    light: "Light", dark: "Dark", contact: "Contact", vacant: "Vacant", of: "of", needed: "needed",
    all: "All", legislator: "Legislator", why: "Why they matter", outreach: "Outreach", inspect: "View in vote counter",
    past: { sb1047: "2024 votes", sb53: "2025 votes" },
    preset: "Preset", color: "Color dots by", lookup: "Go to member", district: "Select a district",
    seatTitle: "District and member", count: "Your count", ayes: "ayes", votes: "votes", short: "short",
    spare: "to spare", met: "Target met", copyFallback: "Use your device’s Copy command.",
    passage: "Passage", safety: "Safety gain", confidence: "Confidence", clear: "Clear",
    edit: "Edit vote count", write: "Write a message", meets: "Target met throughout", possible: "Could meet target",
    from: "From", recipient: "Recipient", choose: "Choose a member", role: "I’m writing as",
    position: "Position on AB 1", idea: "Requested change", draft: "Edit your message"
  },
  sections: [
    ["swing", "Swing votes", "Who to reach first", "people"],
    ["count", "Vote counter", "Count the votes", "dots"],
    ["amend", "Amendments", "Which changes would help?", "sliders"],
    ["route", "Path to law", "The path to law", "route"],
    ["act", "Take action", "Take action", "pen"],
    ["sources", "Sources & method", "Sources and method", "book"]
  ],
  hero: {
    title: "How to pass",
    lead: "We’re aiming for an **Assembly floor vote by the end of January 2027** and a **Senate vote in spring 2027**. AB 1 would put independent evaluators inside the largest AI labs and give California the power to stop unsafe work. We want to keep both protections.",
    rule: "AB 1’s urgency clause requires two-thirds of all seats, even with vacancies. The Assembly votes first.",
    departure: "SD 11 vacant from Jan 3, 2027",
    citation: "[[iv|Cal. Const. art. IV §8(d)]]",
    vacancy: "Senate District 11 becomes vacant on [[departure|Jan 3, 2027]]."
  },
  houses: {
    A: { name: "Assembly", target: 54, seats: 80, rows: [10, 13, 16, 19, 22], roster: "assembly" },
    S: { name: "Senate", target: 27, seats: 40, rows: [10, 13, 17], roster: "senate" }
  },
  party: { D: "Democrat", R: "Republican" },
  records: { aye: "Aye", no: "No", nv: "Not voting", absent: "Not in office" },
  bills: { sb1047: "SB 1047", sb53: "SB 53" },
  // The district pages are linked from the chamber directories.
  offices: {
    A: "https://www.assembly.ca.gov/assemblymembers/{district}",
    S: "https://sd{district}.senate.ca.gov/"
  },
  // Authorship as introduced Dec 7, 2026. Seat IDs match the roster, which lists Steve Padilla as Stephen.
  authors: [
    { id: "AD16", label: "Asm. Rebecca Bauer-Kahan", role: "AB 1 lead author" },
    { id: "SD18", label: "Sen. Steve Padilla", role: "AB 1 principal coauthor" },
    { id: "AD29", label: "Asm. Robert Rivas", role: "AB 1 coauthor and Assembly Speaker" },
    { id: "SD13", label: "Sen. Josh Becker", role: "Author of a related frontier-AI bill" }, // SB 27
    { id: "SD05", label: "Sen. Jerry McNerney", role: "Author of two related frontier-AI bills" } // SB 11 and SB 13
  ],
  swing: {
    decisionTitle: "Who decides whether it moves",
    decisions: [
      ["Governor-elect", "[[panel|Xavier Becerra]]", "He backs shutdown powers and can sign or veto AB 1 once he takes office on [[inauguration|Jan 4, 2027]]."],
      ["Senate President pro Tempore", "[[limon|Monique Limón]]", "She chairs the [[rules|Rules Committee]], which handles referrals. She backed SB 1047 and SB 53."],
      ["Assembly Speaker", "[[author|Robert Rivas]]", "He coauthored AB 1 and can help bring it to an Assembly vote."],
      ["Committee chairs", "Not yet named", "The [[apro|Assembly]] and [[sapro|Senate]] Appropriations committees decide whether costly bills reach the floor."]
    ],
    disclaimer: "The strict count includes the five authors and coauthors plus Democrats who backed SB 1047.",
    vacancy: "SD 11 vacant",
    gapNote: "In both chambers, the undecided members on this list outnumber the votes needed to close the gap.",
    likely: "likely ayes", need: "need", onList: "on this list", undecided: "undecided", confirm: "to confirm",
    tier: "Tier", show: "Show all", less: "Show fewer",
    tiers: {
      first: ["Never voted on a bill like AB 1", "Democrats with no SB 1047 record, in district order by chamber."],
      republicans: ["Republicans who voted for SB 53", "They backed transparency rules. Ask if they would also support independent evaluators and emergency orders."],
      hesitation: ["Recorded hesitation", "Start with Democrats who voted no or didn’t vote on SB 1047, then confirm support from those who backed it but missed SB 53."]
    },
    work: "We’re working on identifying the members most open to persuasion.",
    empty: "No Republicans now in the Senate voted for SB 53.",
    authorsTitle: "Already carrying the bills",
    explain: "How we ranked them",
    method: [
      "We give the most weight to [[sb1047Text|SB 1047 (2024)]] because it would have required safety testing and the ability to shut down a model. It won [[sb1047|48 Assembly ayes]]. AB 1 needs **54** and goes further by putting state-assigned evaluators inside large labs. [[sb53|SB 53 (2025)]] focused on transparency, incident reporting and whistleblowers. An aye on that bill alone tells us little about support for a shutdown.",
      "The bills also draw the line for catastrophic risk differently. [[sb53Text|SB 53]] set the threshold for deaths or serious injuries at more than 50 people in a single qualifying incident. [[bill|AB 1]] would cover a foreseeable, material risk that a frontier model materially contributes to even one death or serious injury in a critical safety incident.",
      "We list Democrats without an SB 1047 record first, then Republicans who backed SB 53. In Tier 3, a recorded no comes before a non-vote. Last come Democrats who backed SB 1047 but missed SB 53. We count them as likely ayes and want to confirm their support. Within each group we start with the Assembly, then the Senate, in district order.",
      "The records show final floor votes, even in a former chamber. “Not voting” gives no reason. “Not in office” means the member wasn’t in the Legislature then. We list the five authors and coauthors separately. Positions can change. [[becker|Josh Becker]] voted no on SB 1047 and now carries SB 27."
    ],
    why: {
      transparency: "Backed SB 53’s transparency rules. Wasn’t in office for SB 1047.",
      new: "New member. No vote on either bill.",
      republican: "Voted for transparency. Ask about shutdown powers.",
      split: "Backed SB 53 after voting no on SB 1047. Ask what changed.",
      no: "A recorded no on SB 1047 makes this a harder conversation.",
      both: "Recorded as not voting on both bills. Ask where they stand.",
      earlier: "Backed SB 53 after a non-vote on SB 1047.",
      confirm: "Probably supportive based on SB 1047. Confirm their vote."
    },
    try: "Try the strict count",
    ring: "On the outreach list"
  },
  counter: {
    intro: "Build a possible coalition for AB 1. Each dot is one seat. Ayes in this exercise are assumptions. We have no confirmed count.",
    presets: {
      swing: ["Strict count", "Start with the five authors and coauthors listed above. Among other members, count only Democrats who voted aye on SB 1047, even if they missed SB 53. An SB 53 aye alone leaves a member undecided."],
      sb1047: ["SB 1047", "Reuse each current member’s final SB 1047 vote. Leave non-voters and members who weren’t in office undecided."],
      sb53: ["SB 53", "Reuse each current member’s final SB 53 vote. Leave non-voters and members who weren’t in office undecided."],
      dems: ["Democrats aye", "Count every Democrat as an aye and leave Republicans undecided."],
      party: ["Party line", "Count Democrats as ayes and Republicans as noes."],
      blank: ["Start blank", "Start with every occupied seat undecided."]
    },
    votes: { aye: "Aye", und: "Undecided", no: "No" },
    custom: "Your custom count. Choose a preset to replace the votes in both chambers.",
    vacancy: "Count SD 11 as vacant from [[departure|Jan 3, 2027]]",
    help: "Drag a dot to a row or tap to see both votes and set your own. Rings mark everyone on the outreach list, including likely ayes to confirm.",
    keyboard: "Tab to a chamber. Move with the arrow keys. Press **A** for aye, **U** for undecided or **N** for no. Enter selects a member.",
    past: "Aye and no are votes. “Not voting” is a roll-call entry. “Not in office” means the member wasn’t in the Legislature then. The counter leaves both groups undecided in the roll-call presets.",
    copy: "Copy link to count",
    copied: "Link copied with your votes and amendments.",
    fallback: "Select and copy this link",
    roster: "All seats and recorded votes",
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
    intro: "Our recommendation is to keep independent review and emergency orders. Try changes that strengthen those protections or address concerns about fairness and cost.",
    instructions: "Switch changes on to see our estimates for each chamber. Changes in both groups count once.",
    groups: { safety: "Improve safety", passage: "Help passage" },
    heading: "Your amendments",
    caption: "Estimated ayes against the urgency thresholds",
    meter: "Safety gain if enacted",
    low: "Low confidence in the vote effect",
    note: "The same people may respond to several changes. We use the strongest gain and loss at each end of the range to avoid counting votes twice.",
    detail: "How these estimates work",
    method: [
      "We rate each proposed change against AB 1 as introduced. For passage, we weigh implementation costs and whether the change addresses a public objection. For safety, we ask what harm it could prevent and whether evaluators or the state could act in time.",
      "We translate a small effect into **0–2 Assembly votes and 0–1 Senate vote**, in either the indicated positive or negative direction. A modest gain is **0–4 and 0–2**. A neutral change leaves the starting count alone. These are illustrative ranges we chose, with a wider range for the larger chamber. There is no polling behind them.",
      "For the emergency pause across large labs we model a **moderate to large loss of 4–8 Assembly votes and 2–4 Senate votes**. We have low confidence in the size of that loss.",
      "At each end of the range, apply the strongest gain and the strongest loss to the ayes in the counter. Keep the result between zero and the number of occupied seats. We never move named members. Safety shows the strongest selected benefit, without adding overlapping benefits.",
      "Confidence describes our assessment of the change and its practical effects. The vote ranges are uncertain throughout. Source links document the starting provisions and public debate. The proposed edits and ratings are our judgments."
    ]
  },
  amendments: [
    {
      id: "review", title: "Set a deadline after an emergency order",
      change: "Require a written decision by a fixed deadline after a hearing. Keep the state’s power to act immediately and the company’s right to prompt court review.",
      passage: "small", safety: [1, 2], confidence: "Medium",
      why: "A clear deadline may ease fairness concerns while letting California act fast and explain which safeguards must stay in place.",
      ask: "Set a deadline for a written decision after an emergency hearing while preserving immediate state action and court review.",
      basis: "[[bill|AB 1 §22757.13.7]] · [[court|Court review]]"
    },
    {
      id: "evaluators", title: "Have evaluators ready from day one",
      change: "Let qualified independent evaluators start work immediately and continue their assignments as California’s auditor registry comes online.",
      passage: "flat", safety: [2, 3], confidence: "High",
      why: "A staffed program can examine high-risk models before release. We see little reason for this staffing change alone to shift votes.",
      ask: "Make sure qualified independent evaluators can begin work on day one and continue without interruption.",
      basis: "[[bill|AB 1 §22757.12.7]] · [[registry|Auditor registry]]"
    },
    {
      id: "pause", title: "Pause all large AI labs in an emergency",
      change: "If the state can stop only one lab at a time, the lab that reports a problem is the easiest to stop. Its competitors can keep going. Pausing every covered lab together removes that penalty for honesty and stops a race to the bottom.",
      safeguards: [
        "California’s Office of Emergency Services could issue a single order to every lab covered by AB 1’s evaluator rules. A developer qualifies if it and its affiliates spent over $100 million on frontier AI research and development in the past 12 months or expect to cross that threshold by the end of training.",
        "The Governor must first proclaim a state of emergency. The office must find in writing that the danger is immediate, all covered companies share it and narrower orders would fall short.",
        "Only frontier model training and internal AI research and development would pause. Customer services keep running unless the findings cover them. Safety monitoring, security and evaluation continue.",
        "The order expires after 14 days unless the office renews it with updated written findings. It ends earlier if the findings no longer hold, the emergency ends or a court orders it lifted.",
        "Each company gets a hearing before an independent judge within 7 days and a written decision within 5 days after the hearing. Companies can seek immediate court review."
      ],
      passage: "major", safety: [3, 3], confidence: "Low",
      why: "Shutdown requirements for individual labs were a central fight over SB 1047. We expect an order covering all large labs to cost more votes.",
      ask: "A lab that reports a danger shouldn’t lose ground to its competitors. Let California pause frontier training and internal AI research and development at all labs under AB 1’s evaluator rules at once. Require the Governor to proclaim a state of emergency and the state to find in writing that every lab shares an immediate danger that narrower orders cannot address. Keep monitoring and evaluation running, and preserve customer services unless the findings cover them. Require updated findings to renew after 14 days, an independent judge to hear each lab within 7 days and a written decision within 5 days after the hearing.",
      basis: "[[bill|AB 1 §§22757.11, 22757.12.7 and 22757.13.7]] · [[shutdown|SB 1047 debate]] · [[court|Court review]]"
    },
    {
      id: "drills", title: "Test the off switch",
      change: "Have large developers run brief, scheduled shutdown drills with an evaluator watching. Test the suspension procedure AB 1 already requires.",
      passage: "cost", safety: [2, 3], confidence: "Medium",
      why: "A rehearsal can uncover a failed shutdown before an emergency. Even a short drill takes staff time and may disrupt operations.",
      ask: "Require brief shutdown drills observed by independent evaluators so labs can show that their emergency procedures work.",
      basis: "[[bill|AB 1 §22757.12.3]] · [[panel|Expert panel]]"
    },
    {
      id: "research", title: "Check models before internal AI research",
      change: "Before using a model to develop another AI system, require a risk assessment and a containment plan. At large labs, include an independent evaluation. Do this once per model.",
      passage: "cost", safety: [2, 3], confidence: "Medium",
      why: "An early check could catch a loss of control inside a lab. The extra review may slow research teams down.",
      ask: "Require a risk assessment and containment plan before a model is used for internal AI research, with independent evaluation at large labs.",
      basis: "[[bill|AB 1 §§22757.12.3 and 22757.12.7]]"
    },
    {
      id: "logs", title: "Make activity records hard to alter in secret",
      change: "Keep tamper-evident logs, check them against independent computing records and protect sensitive information.",
      passage: "cost", safety: [1, 2], confidence: "Medium",
      why: "Investigators could detect changes to recorded activity. Missing activity would still be hard to spot, and labs may worry about confidential data.",
      ask: "Protect sensitive information while making model activity logs tamper-evident and checking them against independent records.",
      basis: "[[bill|AB 1 §22757.12.3]] · [[control|Guidelight Control]]"
    },
    {
      id: "tests", title: "Isolate self-improvement tests",
      change: "Require a test plan, an isolated environment and a named person who can stop a test of a model’s ability to improve itself.",
      passage: "flat", safety: [1, 2], confidence: "Medium",
      why: "Isolation limits what a model can reach during a risky test. The narrow scope makes a large political effect unlikely.",
      ask: "Require isolated self-improvement tests with a written plan and a named person who can stop the test.",
      basis: "[[bill|AB 1 §§22757.11 and 22757.12.3]]"
    },
    {
      id: "dates", title: "Give labs a clear reporting calendar",
      change: "Set first reporting deadlines relative to the date AB 1 takes effect. Give evaluators a complete reporting period to review.",
      passage: "modest", safety: [0, 1], confidence: "High",
      why: "Predictable dates could make compliance easier to plan. A full period of records helps reviewers compare reports, with little direct effect on risk.",
      ask: "Tie the first reporting deadlines to the effective date and provide a full reporting period for review.",
      basis: "[[bill|AB 1 §§22757.12 and 22757.12.7]]"
    },
    {
      id: "size", title: "Scale reporting costs to lab size",
      change: "Keep basic reporting simple for smaller developers and ask large labs for more detail. Preserve AB 1’s risk checks and independent evaluation requirements.",
      passage: "small", safety: [0, 0], confidence: "Low",
      why: "This could address concerns about pricing out smaller competitors. We assume no direct safety gain because the core checks stay the same.",
      ask: "Scale reporting costs to developer size while keeping risk assessments and independent evaluation intact.",
      basis: "[[bill|AB 1 §§22757.11 and 22757.12]] · [[cost|Concern about costs]]"
    }
  ],
  route: {
    intro: "**Our target is an Assembly floor vote by the end of January 2027.** We recommend keeping the urgency clause in the regular session so AB 1 can take effect immediately and avoid a referendum. We’d also fund state oversight in the June 2027 budget.",
    steps: [
      ["Committee review", "We want committees to hear amendments in January 2027. Hearings can begin on **Jan 7, 2027**, 31 days after AB 1 was introduced on Dec 7, 2026. [[bulk|Legislative records]]"],
      ["Assembly floor vote", "We’re aiming for a vote **by the end of January 2027**. The Assembly votes separately on the urgency clause and the bill. Each needs **54 of 80 votes**. [[iv|Article IV §8(d)]]"],
      ["Senate floor vote", "Our next target is a Senate vote in **spring 2027**. The urgency clause and the bill each need **27 of 40 votes** in separate roll calls. [[iv|Article IV §8(d)]]"],
      ["Governor’s decision", "The Governor can sign or veto AB 1. As an urgency bill, it takes effect as soon as the Governor signs it. [[iv|Article IV §§8, 10]]"]
    ],
    options: [
      {
        title: "Regular session with urgency", label: "Recommended",
        votes: "Assembly 54 of 80 · Senate 27 of 40",
        detail: "We’re aiming for an Assembly floor vote by the end of January 2027, then a Senate vote in spring 2027. That leaves just a few weeks for committees to hear amendments.",
        when: "AB 1 takes effect as soon as the Governor signs it. No referendum.",
        sources: "[[iv|Article IV §8]] · [[ii|Article II §9]]"
      },
      {
        title: "Special session", label: "Governor’s call",
        votes: "54 / 27 or 41 / 21",
        detail: "Only the Governor can call one. Legislators would introduce the text again, within the subjects the Governor names. A majority version must be amended to qualify.",
        when: "Immediate with urgency. Otherwise, 91 days after adjournment, subject to referendum.",
        sources: "[[iv|Article IV §§3, 8]]"
      },
      {
        title: "Regular session by majority", label: "Fallback",
        votes: "41 Assembly · 21 Senate",
        detail: "Amend AB 1 to qualify for a majority vote without urgency. If passed by Sep 10, 2027 and enacted, it would normally start Jan 1, 2028. Passage in 2028 generally means a Jan 1, 2029 start.",
        when: "Later start. A referendum could delay it further.",
        sources: "[[iv|Article IV §8]] · [[calendar|Calendar]]"
      }
    ],
    limit: "Jan 31, 2028 is the latest the Assembly could act under the Legislature’s rules. We’re not planning around it. [[iv|Article IV §10(c)]]",
    title: "Why a referendum matters",
    referendum: "Without urgency, opponents could ask voters to reject AB 1. Once officials report enough signatures in the initial count, the law goes on hold. If verification falls short, the hold ends. If the petition qualifies, the law stays on hold until voters decide. For a 2027 law, that could mean waiting until November 2028.",
    sources: "[[ii|Article II §9]] · [[sos|Secretary of State’s guide to referendums]]"
  },
  action: {
    intro: "Ask your legislators where they stand on AB 1 and name one change that would make it work better.",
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
      amend: ["Support if amended", "My support for AB 1 depends on the language legislators adopt."],
      ask: ["Ask for a position", "Where do you stand on AB 1 and its urgency clause? Please consider this change."]
    },
    salutation: { A: "Dear Assemblymember {name},", S: "Dear Senator {name},", unknown: "Dear [legislator’s name]," },
    selected: "My selected amendments",
    prompt: "What would you need to see to vote yes? I’d appreciate a reply.",
    signature: "Thank you,\n[Your name]\n[City, ZIP]",
    open: "Open official page",
    note: "Replace the brackets and add a personal example. Once you edit, you can choose whether to replace your draft. This page never sends your message.",
    replace: "Replace edited draft with new choices",
    copy: "Copy message",
    copied: "Message copied.",
    letter: "File a position letter",
    portal: "Individuals can register once and submit a letter to the committee hearing AB 1. State your position and the change you want. If you work at a lab, describe how you’d test the change in practice.",
    portalLink: "Position Letter Portal"
  },
  method: {
    title: "What went into the list",
    notes: [
      "We match the current roster to the Legislature’s final floor roll calls. [[sb1047|SB 1047]] received 48 Assembly ayes on Aug 28, 2024 and 30 Senate ayes on Aug 29. [[sb53|SB 53]] received 59 Assembly ayes on Sep 12, 2025 and 29 Senate ayes on Sep 13. A member who changed chambers keeps the record from the chamber where they voted.",
      "The strict count includes [[bill|AB 1’s author and coauthors]], [[becker|Josh Becker]] and [[mcnerney|Jerry McNerney]], who introduced related frontier-AI bills, plus other Democrats who backed SB 1047. We keep the authors off the outreach list. The list starts with Democrats without an SB 1047 record, followed by Republicans who backed SB 53 and Democrats with a no or non-vote on SB 1047. We include SB 1047 supporters who missed SB 53 for confirmation only.",
      "The counter defaults to the expected [[departure|SD 11 vacancy]] from Jan 3, 2027. Vacant seats have no vote and still count toward full membership. The directory uses the [[assembly|Assembly]] and [[senate|Senate]] rosters as of Dec 18, 2026."
    ],
    caveatTitle: "Why we might be wrong",
    caveats: [
      "The earlier measures needed only a majority, covered different risks and came before a different Legislature. A non-vote doesn’t explain itself. An aye on another measure is no commitment on AB 1.",
      "Members without a record, cross-party support and changing vacancies could reshape the coalition. Committee assignments and the final text may change who matters most.",
      "We have no member-by-member evidence for the vote effects of these changes. Members may respond differently to a package. The safety benefits depend on funding, enforcement and how labs carry out the rules."
    ],
    disclosure: "We used AI to help draft this guide. The rankings, proposed amendments, vote ranges and safety judgments are our own analysis.",
    sourceTitle: "Check the records",
    mapTitle: "District maps",
    mapMethod: "We generated these maps on {date}. We name one county if it covers at least 80% of the district’s area, including water. Otherwise we list the top two counties by area and add more as needed to cover a majority.",
    groups: [
      ["AB 1 and its authors", ["bill", "author", "bulk"]],
      ["Leadership and referrals", ["inauguration", "limon", "rules", "referrals"]],
      ["Seats and prior bills", ["assembly", "senate", "departure", "sb1047", "sb53", "sb1047Text", "sb53Text", "shutdown"]],
      ["Procedure and timing", ["iv", "ii", "sos", "calendar", "apro", "sapro"]],
      ["Safety and implementation", ["registry", "court", "panel", "control", "cost"]]
    ]
  },
  refs: {
    bill: ["AB 1 as introduced", "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280AB1"],
    author: ["Bauer-Kahan’s announcement", "https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform"],
    becker: ["Becker’s announcement", "https://sd13.senate.ca.gov/news/press-release/december-7-2026/senator-becker-introduces-first-its-kind-legislation-to-ensure"],
    mcnerney: ["McNerney’s announcement", "https://sd05.senate.ca.gov/news/mcnerney-introduce-bills-pause-self-improving-ai-strengthen-human-oversight-ai-development"],
    bulk: ["Legislature bulk data", "https://downloads.leginfo.legislature.ca.gov/"],
    assembly: ["Assembly roster", "https://www.assembly.ca.gov/assemblymembers"],
    senate: ["Senate roster", "https://www.senate.ca.gov/senators"],
    inauguration: ["Becerra takes office", "https://www.kalw.org/bay-area-news/2026-12-02/newsom-raises-possibility-of-calling-special-legislative-session-for-wildfire-liability-and-ai"],
    limon: ["Senate President pro Tempore", "https://sd21.senate.ca.gov/news/2025/november/senate-president-pro-tempore-monique-limon-has-taken-oath-office-leader"],
    rules: ["Senate Rules Committee", "https://www.senate.ca.gov/senators/senate-leadership"],
    referrals: ["Bill referrals", "https://www.senate.ca.gov/citizens-guide/glossary-terms"],
    departure: ["SD 11 vacancy", "https://sfstandard.com/2026/12/09/power-play-2027-elections-explained/"],
    sb1047: ["SB 1047 roll calls", "https://leginfo.legislature.ca.gov/faces/billVotesClient.xhtml?bill_id=202320240SB1047"],
    sb53: ["SB 53 roll calls", "https://leginfo.legislature.ca.gov/faces/billVotesClient.xhtml?bill_id=202520260SB53"],
    sb1047Text: ["SB 1047 text", "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202320240SB1047"],
    sb53Text: ["SB 53 text", "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB53"],
    shutdown: ["Assembly analysis of SB 1047", "https://apcp.assembly.ca.gov/system/files/2024-06/sb-1047-wiener-apcp-analysis_0.pdf#page=17"],
    iv: ["California Constitution, art. IV", "https://ballotpedia.org/Article_IV,_California_Constitution"],
    ii: ["California Constitution, art. II", "https://ballotpedia.org/Article_II,_California_Constitution"],
    sos: ["Referendums", "https://www.sos.ca.gov/elections/ballot-measures/referendum"],
    calendar: ["Senate calendar", "https://www.senate.ca.gov/legislative-deadlines"],
    apro: ["Assembly Appropriations", "https://apro.assembly.ca.gov/"],
    sapro: ["Senate Appropriations", "https://sapro.senate.ca.gov/members"],
    registry: ["Executive Order N-9-26", "https://www.gov.ca.gov/wp-content/uploads/2026/09/1-ATTESTED_N-9-26-AI-EO-9.18.26.pdf"],
    court: ["Gov. Code §11460.80", "https://codes.findlaw.com/ca/government-code/gov-sect-11460-80/"],
    panel: ["KQED / CalMatters on shutdowns", "https://www.kqed.org/news/12110744/newsom-touts-an-ai-kill-switch-to-halt-dangerous-openai-anthropic-releases"],
    control: ["Guidelight Control", "https://guidelight.ai/control"],
    cost: ["Tim Sweeney on costs", "https://x.com/TimSweeneyEpic/status/2130652361605427430"],
    find: ["Find your representative", "https://findyourrep.legislature.ca.gov/"],
    portal: ["Position Letter Portal", "https://calegislation.lc.ca.gov/Advocates/"]
  }
};

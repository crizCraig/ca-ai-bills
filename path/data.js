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
    disclaimer: "We rank by past votes and list authors separately.",
    authorsTitle: "Already carrying the bills",
    explain: "How we ranked them",
    method: [
      "Start in the **Assembly**, where AB 1 gets its first floor vote. Then look to the **Senate**. Democrats hold enough seats to pass AB 1 in each chamber. We set aside the authors and coauthors listed below, then rank Democrats who voted no or were recorded as not voting on either of two earlier AI measures.",
      "Within each chamber we put a recorded no first, then two non-votes, then a non-vote on the more recent measure, then one on the earlier measure. Ties go in district order. The two columns show **final floor votes**, including votes in a member’s former chamber.",
      "[[sb1047|SB 1047 (2024)]] covered safety testing and shutdown duties. [[sb53|SB 53 (2025)]] covered transparency, incident reporting and whistleblowers. A non-vote gives no reason. We keep people who weren’t in office for either vote in a separate list below."
    ],
    why: {
      AD73: "Only Assembly Democrat here with a recorded no.",
      AD60: "Only Democrat on the list with two non-votes.",
      SD34: "Cast both votes while in the Assembly.",
      SD31: "A Senate aye after an Assembly non-vote.",
      SD33: "Only Senate Democrat listed as not voting on SB 53.",
      recent: "Backed testing in 2024. Didn’t vote on reporting in 2025.",
      earlier: "Backed reporting in 2025 after a 2024 non-vote.",
      new: "Neither roll call covers this member."
    },
    extraTitle: "Who else would it take?",
    math: "With no Republican ayes, Democrats can spare **14 votes in the Assembly** and **five in the Senate**, falling to **four** when [[departure|SD 11 becomes vacant on Jan 3, 2027]]. No single named vote is mathematically required.",
    additional: "Even if every Democrat with a record on either measure voted aye, the coalition would still need the votes below from Democrats who weren’t in office for either vote, or equivalent support across party lines.",
    committee: "**Committee leadership pending.** The [[apro|Assembly]] and [[sapro|Senate]] Appropriations committees decide whether costly measures reach a floor vote. Their 2027–28 assignments aren’t set yet.",
    try: "Try the swing list in the counter",
    extraCounts: {
      A: "Assembly · {needed} of {seats} needed",
      S: "Senate · {needed} of {seats} needed while SD 11 is vacant"
    }
  },
  counter: {
    intro: "Build a possible coalition for AB 1. Each dot is one seat. Ayes in this exercise are assumptions. We have no confirmed count.",
    presets: {
      swing: ["Swing list", "Assume all five authors and coauthors listed above vote aye on AB 1, including the two who wrote related bills. Also count Democrats with at least one prior aye unless either roll call shows “No” or “Not voting”. Leave everyone else undecided."],
      sb1047: ["SB 1047", "Reuse each current member’s final SB 1047 vote. Leave non-voters and members who weren’t in office undecided."],
      sb53: ["SB 53", "Reuse each current member’s final SB 53 vote. Leave non-voters and members who weren’t in office undecided."],
      dems: ["Democrats aye", "Count every Democrat as an aye and leave Republicans undecided."],
      party: ["Party line", "Count Democrats as ayes and Republicans as noes."],
      blank: ["Start blank", "Start with every occupied seat undecided."]
    },
    votes: { aye: "Aye", und: "Undecided", no: "No" },
    custom: "Your custom count. Choose a preset to replace the votes in both chambers.",
    vacancy: "Count SD 11 as vacant from [[departure|Jan 3, 2027]]",
    help: "Drag a dot to a row or tap to see both votes and set your own. A ring marks the swing list.",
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
    cost:   { label: "Small loss", A: [-2, 0], S: [-1, 0] }
  },
  safety: ["Unchanged", "Small", "Medium", "High"],
  package: {
    intro: "Our recommendation is to keep independent review and emergency orders. Try changes that strengthen those protections or address concerns about fairness and cost.",
    instructions: "Switch changes on to see our estimates for each chamber. Changes in both groups count once.",
    groups: { safety: "Improve safety", passage: "Help passage" },
    heading: "Your amendments",
    caption: "Estimated ayes against the urgency thresholds",
    meter: "Safety gain if enacted",
    note: "Our estimates assume the same people may respond to several changes. We use the strongest effect in each direction, without adding votes.",
    detail: "How these estimates work",
    method: [
      "We rate each proposed change against AB 1 as introduced. For passage, we weigh implementation costs and whether the change addresses a public objection. For safety, we ask what harm it could prevent and whether evaluators or the state could act in time.",
      "We translate a small effect into **0–2 Assembly votes and 0–1 Senate vote**, in either the indicated positive or negative direction. A modest gain is **0–4 and 0–2**. A neutral change leaves the starting count alone. These are illustrative ranges we chose, with a wider range for the larger chamber. There is no polling behind them.",
      "For a combination, take the largest possible gain and largest possible loss separately, bounded by zero and occupied seats. Apply that range to the ayes in the counter. We never move named members. Safety shows the strongest selected benefit band, without adding overlapping benefits.",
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
      "We exclude [[bill|AB 1’s author and coauthors]] from the swing list. We also exclude [[becker|Josh Becker]] and [[mcnerney|Jerry McNerney]], who introduced related frontier-AI bills on Dec 7, 2026. We rank the remaining Democrats with a no or non-vote by chamber, voting record and district. Members without either record appear separately.",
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
      ["Seats and roll calls", ["assembly", "senate", "departure", "sb1047", "sb53"]],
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
    departure: ["SD 11 vacancy", "https://sfstandard.com/2026/12/09/power-play-2027-elections-explained/"],
    sb1047: ["SB 1047 roll calls", "https://leginfo.legislature.ca.gov/faces/billVotesClient.xhtml?bill_id=202320240SB1047"],
    sb53: ["SB 53 roll calls", "https://leginfo.legislature.ca.gov/faces/billVotesClient.xhtml?bill_id=202520260SB53"],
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

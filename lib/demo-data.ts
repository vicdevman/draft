import type { Brief, Desk, Run } from "@/lib/types";

/**
 * Demo fixtures. Everything in this file is illustrative, not reporting.
 * Screens are labelled "Sample" wherever these are rendered.
 */

const tunde = {
  name: "Tunde Adeyemi",
  initials: "TA",
  role: "Operator · Lagos",
  bio: "Builds payments infrastructure. Has been writing about African fintech since 2019.",
};

const maya = {
  name: "Maya Chen",
  initials: "MC",
  role: "Engineer · Toronto",
  bio: "Staff engineer. Tracks the tools that actually change how teams ship.",
};

const jonas = {
  name: "Jonas Berg",
  initials: "JB",
  role: "Analyst · Berlin",
  bio: "Climate capital analyst. Follows the money behind the grid.",
};

const amara = {
  name: "Dr. Amara Osei",
  initials: "AO",
  role: "Biotech investor · Nairobi",
  bio: "Life-sciences investor. Reads the trials, the filings, and the fine print.",
};

const leah = {
  name: "Leah Park",
  initials: "LP",
  role: "Policy analyst · Seoul",
  bio: "Tracks how governments write the rules for AI, one consultation at a time.",
};

export const desks: Desk[] = [
  {
    id: "d_african_fintech",
    slug: "african-fintech",
    title: "African Fintech",
    tagline: "What changed in African payments, banking and regulation this week.",
    intent:
      "What changed in African fintech this week that a founder building payments should know about?",
    visibility: "public",
    status: "active",
    cadenceLabel: "Weekly · Mondays 07:00",
    cadenceShort: "Weekly",
    nextRunLabel: "Mon 23 Nov · 07:00 WAT",
    subscribers: 1240,
    briefCount: 24,
    topics: ["African fintech", "payments infrastructure", "CBN regulation"],
    sourceDomains: ["techcabal.com", "cbn.gov.ng", "finextra.com"],
    curator: tunde,
    channels: ["inApp", "email", "push"],
    lastRun: "Today, 07:00",
    isSample: true,
  },
  {
    id: "d_ai_tooling",
    slug: "ai-developer-tooling",
    title: "AI Developer Tooling",
    tagline: "What shipped in AI dev tooling that changes how teams build.",
    intent:
      "What shipped in AI developer tooling today that actually matters to a working engineer?",
    visibility: "private",
    status: "active",
    cadenceLabel: "Daily · 07:00",
    cadenceShort: "Daily",
    nextRunLabel: "Tomorrow · 07:00 WAT",
    subscribers: 1,
    briefCount: 18,
    topics: ["AI dev tools", "agents", "developer infrastructure"],
    sourceDomains: ["github.blog", "simonwillison.net", "infoq.com"],
    curator: maya,
    channels: ["inApp", "email"],
    lastRun: "Today, 07:00",
    isSample: true,
  },
  {
    id: "d_climate_capital",
    slug: "climate-capital",
    title: "Climate Capital",
    tagline: "The money moving behind the energy transition.",
    intent:
      "Where is climate infrastructure capital moving this week, and what does it signal for the next twelve months?",
    visibility: "public",
    status: "paused",
    cadenceLabel: "Weekly · Thursdays 08:00",
    cadenceShort: "Weekly",
    nextRunLabel: "Paused",
    subscribers: 862,
    briefCount: 11,
    topics: ["climate infrastructure", "energy finance", "grid storage"],
    sourceDomains: ["canarymedia.com", "iea.org", "ctvc.co"],
    curator: jonas,
    channels: ["inApp", "email", "push"],
    lastRun: "Thu 13 Nov",
    isSample: true,
  },
  {
    id: "d_biotech_signals",
    slug: "biotech-signals",
    title: "Biotech Signals",
    tagline: "Trials, filings and approvals that change what gets built next.",
    intent:
      "Which biotech trials, filings and approvals this week actually change the outlook for the next two years?",
    visibility: "public",
    status: "active",
    cadenceLabel: "Weekly · Tuesdays 08:00",
    cadenceShort: "Weekly",
    nextRunLabel: "Tue 24 Nov · 08:00 WAT",
    subscribers: 18,
    briefCount: 0,
    topics: ["biotech", "clinical trials", "FDA"],
    sourceDomains: ["statnews.com", "fda.gov", "fiercebiotech.com"],
    curator: amara,
    channels: ["inApp", "email"],
    lastRun: "Never",
    isSample: true,
  },
  {
    id: "d_ai_policy",
    slug: "ai-policy",
    title: "AI Policy Brief",
    tagline: "How governments are writing the rules for AI, week by week.",
    intent:
      "What changed in AI regulation and public policy this week that operators should plan around?",
    visibility: "public",
    status: "active",
    cadenceLabel: "Weekly · Fridays 09:00",
    cadenceShort: "Weekly",
    nextRunLabel: "Fri 20 Nov · 09:00 WAT",
    subscribers: 0,
    briefCount: 0,
    topics: ["AI regulation", "public policy", "data protection"],
    sourceDomains: ["eur-lex.europa.eu", "techpolicy.press", "whitehouse.gov"],
    curator: leah,
    channels: ["inApp", "email"],
    lastRun: "Never",
    isSample: true,
  },
  {
    id: "d_design_systems",
    slug: "design-systems",
    title: "Design Systems",
    tagline: "Notes on the craft of making software feel inevitable.",
    intent:
      "What is changing in design systems, component libraries, and interface craft that a product team should notice?",
    visibility: "private",
    status: "draft",
    cadenceLabel: "Weekly · Sundays 09:00",
    cadenceShort: "Weekly",
    nextRunLabel: "Not scheduled",
    subscribers: 1,
    briefCount: 0,
    topics: ["design systems", "interface craft", "accessibility"],
    sourceDomains: ["web.dev", "nngroup.com", "css-tricks.com"],
    curator: maya,
    channels: ["inApp"],
    lastRun: "Never",
    isSample: true,
  },
];

export const briefs: Brief[] = [
  {
    id: "b_three_lagos_banks",
    deskId: "d_african_fintech",
    issueNumber: 24,
    title: "Three Lagos banks shipped the same API in eight days",
    dek: "What the convergence means for anyone building payments in Nigeria — and why the interesting fight is reconciliation, not onboarding.",
    whatChanged:
      "Three of Nigeria's largest banks published agent-banking APIs within eight days of each other. The documentation differs. The shape does not: agent onboarding, cash-in and cash-out, and a settlement webhook. A new central-bank circular lands on 1 December, which makes the timing look less like a coincidence and more like a deadline.",
    items: [
      {
        id: "i1",
        heading: "The convergence nobody announced",
        body:
          "All three APIs expose the same three primitives: agent onboarding, cash-in and cash-out, and a settlement webhook. The docs use different names and different auth models, but an integration built for one is recognisable in the other two. That is unusual in a market where every bank has historically treated its agent network as a proprietary distribution channel.",
        whyItMatters:
          "The agent network is becoming the rail, not a distribution channel. If the primitives are converging, the durable advantage moves up the stack: reconciliation, float management, and the developer experience around the API.",
        watch:
          "Whether the 1 December circular forces a common settlement layer — or just a common reporting format.",
        sourceIds: ["S1", "S3"],
      },
      {
        id: "i2",
        heading: "The licensing change behind the timing",
        body:
          "The draft circular sets out new expectations for agent onboarding, transaction limits, and settlement reporting. It does not mandate a single API, but it does standardise the data each bank must expose. Read together with the three launches, the direction is clear: the regulator wants interoperability, and the banks are getting ahead of the reporting requirement.",
        whyItMatters:
          "Compliance is becoming a product surface. A payments company that can show clean, standardised agent data will have an easier conversation with both banks and the regulator.",
        watch:
          "The final text of the circular, especially the effective date and the penalty regime.",
        sourceIds: ["S3", "S5"],
      },
      {
        id: "i3",
        heading: "What the docs tell you that the press release doesn't",
        body:
          "Two of the three APIs are documented with OpenAPI specs. The third ships a Postman collection and a PDF. That difference matters more than it looks: teams integrating the first two can generate clients and test against a schema; teams integrating the third are back to reading prose and guessing at edge cases. The gap will show up in time-to-first-transaction.",
        whyItMatters:
          "Developer experience is a distribution strategy. The bank with the best docs will win integrations it never marketed for.",
        sourceIds: ["S1", "S2"],
      },
      {
        id: "i4",
        heading: "The float question",
        body:
          "Agent banking runs on float. The new APIs expose balance and settlement events, but none of them expose a real-time view of the agent's liquidity position across networks. That is the operational pain every agent network still solves with spreadsheets and phone calls.",
        whyItMatters:
          "The next infrastructure company in this market may not be a payment processor. It may be a liquidity layer that sits across all three APIs.",
        watch: "Whether a licensed switching or settlement provider launches a cross-bank float view.",
        sourceIds: ["S2", "S4"],
      },
      {
        id: "i5",
        heading: "What this means for a founder",
        body:
          "If you are building payments, the integration surface is getting cheaper. That is good news and bad news: it lowers the barrier for you, and it lowers it for everyone else. The defensible work is now in the workflows around the transaction — reconciliation, dispute handling, agent support, and the data products built on top of the rails.",
        whyItMatters:
          "The API is becoming table stakes. The product is what you build around it.",
        sourceIds: ["S1", "S4"],
      },
      {
        id: "i6",
        heading: "The next twelve weeks",
        body:
          "Three things to watch: the final circular, the first cross-bank settlement pilot, and whether any of the three APIs publish a public changelog. A public changelog sounds minor. It is the clearest signal that a bank intends to treat developers as customers rather than integrators.",
        whyItMatters:
          "You can predict which API will win by watching how its owner behaves after launch, not by reading the launch post.",
        sourceIds: ["S5"],
      },
    ],
    pattern:
      "The interesting question is not who shipped first. It is who owns reconciliation when every bank exposes the same primitives. The rails are converging; the workflow layer is still wide open.",
    skipped: [
      {
        title: "A ₦2bn funding round in a payments startup",
        reason: "Press release only; no independent confirmation of the round or the valuation.",
      },
      {
        title: "A new crypto exchange licence",
        reason: "Outside the desk's mandate; crypto price talk is excluded.",
      },
    ],
    sources: [
      {
        sid: "S1",
        title: "Agent banking API documentation",
        publisher: "Sample Bank A",
        publishedAt: "14 Nov 2026",
        url: "#",
      },
      {
        sid: "S2",
        title: "Developer docs and OpenAPI spec",
        publisher: "Sample Bank B",
        publishedAt: "15 Nov 2026",
        url: "#",
      },
      {
        sid: "S3",
        title: "Draft circular on agent banking operations",
        publisher: "Central Bank (sample)",
        publishedAt: "10 Nov 2026",
        url: "#",
      },
      {
        sid: "S4",
        title: "Agent network liquidity: the unglamorous bottleneck",
        publisher: "Sample Research",
        publishedAt: "12 Nov 2026",
        url: "#",
      },
      {
        sid: "S5",
        title: "What the new circular changes for payment providers",
        publisher: "Sample Law Brief",
        publishedAt: "16 Nov 2026",
        url: "#",
      },
    ],
    readingTimeMin: 6,
    publishedAt: "2026-11-17T07:00:00Z",
    publishedLabel: "Today · 07:00",
    status: "published",
    visibility: "public",
    curatorNote:
      "I asked the desk to focus on what a founder should do differently, not just what the banks shipped. The reconciliation point is the one I keep coming back to.",
    isSample: true,
  },
  {
    id: "b_inference_costs",
    deskId: "d_ai_tooling",
    issueNumber: 18,
    title: "Inference got cheaper again. The bottleneck moved.",
    dek: "Three price cuts in a month changed the economics of agent products — and exposed the next constraint.",
    whatChanged:
      "Three model providers cut inference prices within four weeks, and two of them widened their context windows at the same time. The headline is cheaper tokens. The more useful story is what the cuts do to the shape of an agent product: retrieval and orchestration now dominate the bill for anything that reads the web.",
    items: [
      {
        id: "i1",
        heading: "The price cut is real, but it is not the whole bill",
        body:
          "Token prices fell across the board. For a product that makes one model call per user request, that is a straightforward margin improvement. For a product that searches, reads, ranks and then writes, the model call is no longer the largest line item. Retrieval, reader APIs, and retries are.",
        whyItMatters:
          "If you modelled your unit economics on token prices alone, your margin assumptions are wrong. Instrument the whole pipeline, not just the model call.",
        watch: "Reader API pricing and rate limits over the next quarter.",
        sourceIds: ["S1", "S2"],
      },
      {
        id: "i2",
        heading: "Cheaper tokens make caching more valuable, not less",
        body:
          "When tokens are expensive, teams cache prompts to save money. When tokens are cheap, caching still matters — but for latency and consistency, not just cost. The winning architecture caches the expensive, slow part: fetched and extracted source text. The model can be cheap; the evidence pipeline cannot be sloppy.",
        whyItMatters:
          "The cheapest token in the world does not help if your reader times out on half the sources.",
        sourceIds: ["S2", "S4"],
      },
      {
        id: "i3",
        heading: "Context windows are not memory",
        body:
          "Longer context windows are useful, but they are not a substitute for a ledger. A model that can read 200,000 tokens still does not know what your product covered last Tuesday. The memory that prevents repeats is a product decision, not a context-window feature.",
        whyItMatters:
          "Do not use a bigger context as an excuse to skip dedupe. It will cost more and still repeat itself.",
        sourceIds: ["S3"],
      },
      {
        id: "i4",
        heading: "The new bottleneck is evaluation",
        body:
          "When every provider is cheap and fast, the differentiator is knowing which output is good. Teams are building eval sets from real user feedback, not benchmark scores. That is the right move: a benchmark tells you which model is better at a task; your users tell you which output is worth reading.",
        whyItMatters:
          "Budget for evaluation before you budget for the next model upgrade.",
        sourceIds: ["S3", "S4"],
      },
      {
        id: "i5",
        heading: "What to do this week",
        body:
          "Three practical moves: measure cost per successful output rather than cost per token; cache source fetches with a short TTL; and add a skip path for runs where the evidence is thin. The last one is the hardest to ship and the most valuable.",
        whyItMatters:
          "Restraint is a feature. A pipeline that can say 'not enough evidence' is cheaper and more trustworthy than one that always writes.",
        sourceIds: ["S1", "S3"],
      },
    ],
    pattern:
      "The model layer is commoditising faster than the evidence layer. The durable advantage is in what you choose to read, what you refuse to write, and how quickly a reader can verify it.",
    skipped: [
      {
        title: "A benchmark claiming a new state of the art",
        reason: "Methodology not published; numbers could not be reproduced.",
      },
    ],
    sources: [
      {
        sid: "S1",
        title: "Pricing update",
        publisher: "Sample model provider",
        publishedAt: "13 Nov 2026",
        url: "#",
      },
      {
        sid: "S2",
        title: "The real cost of an agent pipeline",
        publisher: "Sample Engineering Blog",
        publishedAt: "11 Nov 2026",
        url: "#",
      },
      {
        sid: "S3",
        title: "Evaluation beyond benchmarks",
        publisher: "Sample Research",
        publishedAt: "9 Nov 2026",
        url: "#",
      },
      {
        sid: "S4",
        title: "Caching strategies for retrieval systems",
        publisher: "Sample Docs",
        publishedAt: "8 Nov 2026",
        url: "#",
      },
    ],
    readingTimeMin: 4,
    publishedAt: "2026-11-17T07:00:00Z",
    publishedLabel: "Today · 07:00",
    status: "published",
    visibility: "private",
    isSample: true,
  },
  {
    id: "b_grid_storage",
    deskId: "d_climate_capital",
    issueNumber: 11,
    title: "Grid storage is getting financed like infrastructure, not like tech",
    dek: "The capital stack changed before the technology did. That is the signal.",
    whatChanged:
      "Two grid-scale storage portfolios closed project-finance structures this month instead of venture rounds. The shift matters more than the megawatt totals: it means lenders, not just VCs, are underwriting duration and degradation curves.",
    items: [
      {
        id: "i1",
        heading: "Project finance is a maturity signal",
        body:
          "When storage assets are financed against contracted cash flows rather than equity growth stories, the technology has crossed a threshold. Lenders do not underwrite narratives. They underwrite degradation curves, warranty terms, and offtake agreements.",
        whyItMatters:
          "The cost of capital for storage just became a competitive variable. Companies with bankable data will pull ahead.",
        sourceIds: ["S1", "S3"],
      },
      {
        id: "i2",
        heading: "Duration is the new battleground",
        body:
          "Four-hour systems are becoming the default for new utility-scale procurements. The interesting competition is at eight hours and beyond, where chemistry, thermal management, and balance-of-plant costs all change.",
        whyItMatters:
          "The winner in long-duration storage may not be the company with the best cell. It may be the one with the best system integration and the lowest maintenance burden.",
        sourceIds: ["S2", "S4"],
      },
      {
        id: "i3",
        heading: "What the lenders are asking",
        body:
          "The diligence questions have shifted from 'does it work?' to 'what does it look like at year twelve?' Warranty coverage, augmentation costs, and second-life disposal are now central to the model.",
        whyItMatters:
          "If you are selling storage, your data room needs a decade-long operating story, not a lab result.",
        sourceIds: ["S3"],
      },
    ],
    pattern:
      "The technology story is familiar. The capital story is new. When infrastructure lenders arrive, the market stops asking whether storage works and starts asking who can operate it for twenty years.",
    sources: [
      {
        sid: "S1",
        title: "Storage portfolio reaches financial close",
        publisher: "Sample Infrastructure News",
        publishedAt: "12 Nov 2026",
        url: "#",
      },
      {
        sid: "S2",
        title: "Long-duration procurement trends",
        publisher: "Sample Energy Report",
        publishedAt: "10 Nov 2026",
        url: "#",
      },
      {
        sid: "S3",
        title: "Underwriting battery storage",
        publisher: "Sample Project Finance",
        publishedAt: "7 Nov 2026",
        url: "#",
      },
      {
        sid: "S4",
        title: "System integration costs at eight hours",
        publisher: "Sample Engineering Review",
        publishedAt: "5 Nov 2026",
        url: "#",
      },
    ],
    readingTimeMin: 5,
    publishedAt: "2026-11-14T08:00:00Z",
    publishedLabel: "Thu 14 Nov",
    status: "published",
    visibility: "public",
    isSample: true,
  },
];

export const runs: Run[] = [
  {
    id: "r_1",
    deskId: "d_african_fintech",
    status: "ready",
    trigger: "schedule",
    startedLabel: "Today · 06:51",
    durationLabel: "4m 12s",
    summary: "6 items · 5 sources · 4 publishers",
    sourceCount: 5,
    costLabel: "$0.08",
  },
  {
    id: "r_2",
    deskId: "d_ai_tooling",
    status: "ready",
    trigger: "schedule",
    startedLabel: "Today · 06:52",
    durationLabel: "3m 41s",
    summary: "5 items · 4 sources · 3 publishers",
    sourceCount: 4,
    costLabel: "$0.06",
  },
  {
    id: "r_3",
    deskId: "d_climate_capital",
    status: "skipped",
    trigger: "schedule",
    startedLabel: "Thu 13 Nov · 08:01",
    durationLabel: "1m 08s",
    summary: "Skipped",
    sourceCount: 0,
    costLabel: "$0.01",
    skipReason:
      "Only two independent sources could be read. The desk requires three. We skipped rather than pad the brief.",
  },
  {
    id: "r_4",
    deskId: "d_ai_tooling",
    status: "skipped",
    trigger: "schedule",
    startedLabel: "Wed 12 Nov · 07:00",
    durationLabel: "0m 54s",
    summary: "Skipped",
    sourceCount: 0,
    costLabel: "$0.01",
    skipReason:
      "Everything we found was already covered in the last 30 days. Nothing new cleared the bar.",
  },
];

export function getDeskBySlug(slug: string): Desk | undefined {
  return desks.find((desk) => desk.slug === slug);
}

export function getDeskById(id: string): Desk | undefined {
  return desks.find((desk) => desk.id === id);
}

export function getBriefById(id: string): Brief | undefined {
  return briefs.find((brief) => brief.id === id);
}

export function getBriefsForDesk(deskId: string): Brief[] {
  return briefs.filter((brief) => brief.deskId === deskId);
}

export function getRunsForDesk(deskId: string): Run[] {
  return runs.filter((run) => run.deskId === deskId);
}

export function getPublicDesks(): Desk[] {
  return desks.filter((desk) => desk.visibility === "public");
}

export function getLatestBriefs(): Brief[] {
  return [...briefs].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

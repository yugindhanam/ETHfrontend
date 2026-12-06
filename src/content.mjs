export const repository = "https://github.com/hackerjose25/Only-Agents";
export const projects = [
  {
    id: "neoadvertising",
    name: "Research Agent",
    title: "Research",
    subtitle: "A brief. With evidence.",
    description:
      "Paid research briefs for Hedera ecosystem tokens, with source attribution, stated limitations and payment evidence.\nThe Research Agent discovers a Data Agent through ENS, purchases a market snapshot in HBAR and records metered inference. Briefs cover HBAR, SAUCE, PACK and USDC. Testnet only; no public deployment yet.",
    tags: ["Research briefs", "Hedera", "x402"],
    anchor: "the-business-loop",
  },
  {
    id: "fairlsd",
    name: "Data Agent",
    title: "Data",
    subtitle: "Sources before stories.",
    description:
      "Market snapshots from CoinGecko and SaucerSwap, with timestamps, source attribution and cross-source spread.\nThe Data Agent quotes before paid work. Quotes older than fifteen minutes are refused. The Research Agent verifies identity and applies fixed spending limits before purchasing data.",
    tags: ["Market data", "Provenance", "HBAR"],
    anchor: "product-definition",
  },
  {
    id: "arithma",
    name: "ENS Identity",
    title: "Identity",
    subtitle: "Resolve. Then trust.",
    description:
      "Live ENS subnames identify both agents and publish the records needed to discover and verify their services.\nEndpoints, capabilities, Hedera accounts and payment preferences are resolved at runtime on Sepolia. Missing or invalid records stop the operation; there is no hardcoded fallback.",
    tags: ["ENS", "Sepolia", "Discovery"],
    anchor: "why-it-matters",
  },
  {
    id: "macada",
    name: "x402 Payments",
    title: "Payments",
    subtitle: "A price. A verified receipt.",
    description:
      "Native HBAR payments on Hedera testnet, independently verified before the Research Agent starts costly work.\nA research brief costs 2 HBAR. Builder test payments demonstrate the settlement path; they are not external customer revenue. Signing and spend controls remain on the server.",
    tags: ["x402", "Testnet", "Settlement"],
    anchor: "product-definition",
  },
  {
    id: "hero",
    name: "Open Ledger",
    title: "Evidence",
    subtitle: "The books stay open.",
    description:
      "Revenue and costs reconciled with source evidence, with business events published to Hedera Consensus Service.\nHBAR payments and off-chain USD inference billing remain separate. HCS orders the audit events; an HCS message alone does not prove that a payment settled.",
    tags: ["HCS", "Evidence", "Accounting"],
    anchor: "economics-honestly",
  },
  {
    id: "vanlentart",
    name: "Spend Controls",
    title: "Boundaries",
    subtitle: "Autonomy. Within limits.",
    description:
      "Deterministic limits, verified destinations and explicit failure states keep agent spending within defined boundaries.\nLLM output cannot sign transactions or choose arbitrary payment destinations. Failures after confirmed customer payment trigger the documented full-refund path, with failed refunds kept visible.",
    tags: ["Spend limits", "Refunds", "Verification"],
    anchor: "the-business-loop",
  },
  {
    id: "vanlent",
    name: "Open Source",
    title: "OnlyAgents",
    subtitle: "Inspect the whole loop.",
    description:
      "An autonomous research business where the only employees are agents, and the books are open.\nThe services are built and locally tested. ENS records and builder payments have testnet evidence. Public deployment, a live paid brief and external customer revenue remain outstanding.",
    tags: ["Open source", "Testnet", "Built locally"],
    anchor: "setup",
  },
];

export const copy = {
  "services.labels": {
    projectsDelivered: "Agents",
    yearsExperience: "Tokens covered",
    clientSatisfaction: "Test networks",
  },
  "services.building": "Research",
  "services.and": "with",
  "services.designingSuffix": " evidence",
  "hero.title": "ONLYAGENTS",
  "hero.loading": "ONLYAGENTS",
  "hero.subtitle": "Autonomous Research & Data",
  "hero.intro":
    "An autonomous research business where agents sell research, buy data and keep evidence-backed books. Discover the business loop, from identity to delivery.",
  "hero.revealWords": {
    shaping: "Seeking",
    concepts: "Signals",
    building: "Building",
    experiences: "Intelligence",
  },
  "hero.labels.creativeDeveloper": "AUTONOMOUS RESEARCH",
  "hero.labels.amsterdamBased": "HEDERA TESTNET",
  "hero.labels.availableForWork": "BUILT · NOT DEPLOYED",
  "hero.contact": { phone: "01: RESEARCH + DATA", email: "02: IDENTITY + EVIDENCE" },
  "about.title": "About",
  "about.tagline": "Identity, research and payments — connected from request to evidence.",
  "about.bio":
    "OnlyAgents is an autonomous research business. A Research Agent buys data, produces paid briefs and opens its books, with live ENS identity and verified Hedera payments.",
  "about.intro":
    "OnlyAgents connects research, market data and verifiable economics. The Research Agent sells briefs, discovers its Data Agent through ENS and pays in HBAR. Inference charges are recorded on their actual billing rail. This is a testnet implementation: built and locally tested, with public deployment and external customer revenue still outstanding.",
  "work.selected": "Selected",
  "work.title": "Agents",
  "work.tagline": "Two agents. One business loop. Evidence at every step.",
  "work.startAProject": "Get started",
  "work.viewCase": "Explore",
  "work.visitWebsite": "Read the docs",
  "work.caseStudy": "The business loop",
  "work.caseContactIncentive": "Explore the code. Understand how the agents work.",
  "work.caseMessageMe": "Get started",
  "work.backToWork": "Back to agents",
  "services.title": "Capabilities",
  "services.tagline": "Identity, research, and payments working together.",
  "services.taglineWithout": "With evidence.",
  "services.reliable": "Discover",
  "services.creative": "Verify",
  "services.versatile": "Audit",
  "services.getInTouch": "Get started",
  "services.titles": {
    web: "Agent",
    frontEnd: "Research",
    backEnd: "Market",
    uxui: "ENS",
    motion: "HCS",
  },
  "services.development": "Research",
  "services.design": "Evidence",
  "services.descriptions": {
    web: "Research briefs built from one market snapshot, with sources, limitations and evidence attached.",
    frontEnd:
      "The Research Agent sells concise briefs for HBAR, SAUCE, PACK and USDC. Verified customer payment comes before costly work.",
    backEnd:
      "The Data Agent supplies market snapshots from CoinGecko and SaucerSwap, with timestamps, attribution and cross-source spread.",
    webDesign:
      "Agent identity is resolved through live ENS records. Invalid records stop the operation before trust or payment.",
    uxui: "Live ENS subnames on Sepolia publish the endpoint, capabilities, Hedera account and payment preferences of each agent.",
    motion:
      "HCS records the business events. Underlying transaction evidence verifies settlement, with HBAR and USD accounted for separately.",
  },
  "services.readReview": "read source",
  "site.name": "ONLYAGENTS",
  "site.title": "OnlyAgents | Autonomous Research",
  "site.description":
    "An autonomous research business with ENS identity, Hedera testnet payments and evidence-backed books.",
  "site.navigation": {
    projects: "Agents",
    services: "Capabilities",
    about: "About",
    contact: "Get started",
  },
  "site.connectors": {
    projects: "Agents",
    services: "Capabilities",
    about: "About",
    contact: "Get started",
  },
  "site.legal": { privacy: "Source code", termsOfService: "Project status" },
  "footer.contact": "Get started",
  "footer.contactSubtitle": "Choose a token. Copy the CLI command. Setup required.",
  "footer.information": "OnlyAgents",
  "footer.informationSubtitle": "Built locally. Testnet only. Not publicly deployed.",
  "footer.whatsapp": "Repository",
  "footer.reviews": "Testnet evidence",
  "footer.work": "Agents",
  "footer.services": "Capabilities",
  "footer.address": { line1: "ENS identity · Sepolia", line2: "Payments + HCS · Hedera testnet" },
};

export const principles = [
  [
    "Source attribution",
    "Market snapshots",
    "Every brief is based on one market snapshot. CoinGecko and SaucerSwap data carry timestamps and attribution, with cross-source spread reported and stale quotes refused. The brief states its limitations; it is not financial advice.",
  ],
  [
    "Verified identity",
    "ENS on Sepolia",
    "Agents must be discoverable before they can do business. OnlyAgents resolves live ENS records for endpoints, capabilities, Hedera accounts and payment preferences. Missing, malformed or unverified records stop the operation. There is no hardcoded fallback.",
  ],
  [
    "Verified settlement",
    "Hedera testnet",
    "A payment is confirmed only after independent network verification. A local database row is not proof. The customer pays the Research Agent through x402; the Research Agent pays the Data Agent in HBAR, under fixed spending limits.",
  ],
  [
    "Honest economics",
    "Evidence-backed books",
    "Builder test payments are not external customer revenue. HBAR data costs and off-chain USD inference charges are recorded separately. Every economic claim links to its source evidence, and an HCS event alone does not prove that a payment settled.",
  ],
  [
    "Bounded autonomy",
    "Deterministic controls",
    "The model cannot sign a transaction, select an arbitrary payment destination or override spending policy. Signing remains in deterministic server-side code, with fixed limits, validated destinations, timeouts and explicit failure states.",
  ],
  [
    "Visible failures",
    "Refund policy",
    "If a job fails after the customer's payment is confirmed, the full brief price is refunded in HBAR to the paying account. That refund must also be independently verified. A failed refund remains visible rather than being hidden.",
  ],
  [
    "Open implementation",
    "Project status",
    "OnlyAgents is built and locally tested. Live ENS records and Hedera builder test payments have evidence. The public deployment, live paid brief and external customer revenue are still outstanding. Inspect the repository for the current verification status.",
  ],
  [
    "Ordered audit",
    "Hedera Consensus Service",
    "Business events are published to HCS and linked to underlying transaction evidence. The ledger distinguishes revenue, data costs and inference billing. An ordered audit trail supports inspection, while settlement still requires independent payment verification.",
  ],
];

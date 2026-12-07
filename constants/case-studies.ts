export type MetaItem = { label: string; value: string; href?: string };
export type Stat = { value: string; label: string };
export type Feature = { lead?: string; body: string };
export type Card = { title: string; body: string };
export type Step = { title: string; body: string };
export type Action = { label: string; href: string };

export type Block =
  | { type: "paragraphs"; text: string[] }
  | { type: "features"; items: Feature[] }
  | { type: "cards"; items: Card[] }
  | { type: "stats"; items: Stat[] }
  | { type: "steps"; items: Step[] }
  | {
      type: "beforeAfter";
      before: { title: string; items: string[] };
      after: { title: string; items: string[] };
    }
  | { type: "quote"; quote: string; attribution: string }
  | { type: "tags"; items: string[] }
  | { type: "callout"; text: string[] }
  | { type: "cta"; title: string; body: string; actions: Action[] };

export type Section = {
  /** Small label above the title, e.g. "02 / The challenge". */
  label?: string;
  title?: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  kicker?: string;
  title: string;
  lede: string;
  /** Text on the home page and /case-studies cards. */
  cardText: string;
  /** Optional pills on the card. */
  cardTags?: string[];
  liveUrl?: string;
  /** Optional screenshot path in public/, 1200:630. Used on the cards, the case study page and as the
   *  Open Graph image. Without it the card shows a styled title tile. */
  cover?: string;
  /** Alt text for the cover. */
  coverAlt?: string;
  /** Short note shown under the header. */
  notice?: string;
  meta: MetaItem[];
  /** Blocks shown directly under the header, before the first section. */
  intro?: Block[];
  sections: Section[];
  disclaimer?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "milotrack",
    metaTitle: "MiloTrack case study",
    metaDescription:
      "A multi-tenant SaaS that turns a driver's trip into clean, audit-ready Medicaid billing. Built and run end to end as the sole developer.",
    eyebrow: "Case Study",
    title: "MiloTrack",
    cardText:
      "Ride logging and billing software for medical transport. Drivers log rides from their phone, coordinators review trips, and billing exports per-rider mileage. I'm the sole developer.",
    cardTags: ["Next.js", "TypeScript", "Supabase", "Postgres RLS", "Tailwind"],
    liveUrl: "https://getmilotrack.com",
    cover: "/case-studies/milotrack.jpg",
    coverAlt:
      "MiloTrack home page with the ride review table on desktop and the trip logger on a phone",
    lede: "A multi-tenant SaaS that turns a driver's trip into clean, audit-ready Medicaid billing. Built and run end to end as the sole developer.",
    meta: [
      { label: "Role", value: "Sole Developer" },
      { label: "Company", value: "Pvragon LLC" },
      { label: "Domain", value: "NEMT & DD transport" },
      { label: "Live", value: "getmilotrack.com", href: "https://getmilotrack.com" },
    ],
    sections: [
      {
        title: "Overview",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "MiloTrack serves agencies that drive their own clients, people with developmental disabilities and adult day program riders, several to a vehicle, and bill Medicaid per mile per rider. Before MiloTrack these trips were tracked by hand and the billing claims assembled manually, which is slow and easy to get wrong. MiloTrack captures the ride once and produces the billing from it.",
            ],
          },
        ],
      },
      {
        title: "My role",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "Sole developer. I own the architecture, the full codebase, deployment, and production support, from the database schema to the screen the driver taps before starting a ride. I also handle live incidents and ship new billing capabilities as the product reaches new states.",
            ],
          },
        ],
      },
      {
        title: "What I built",
        blocks: [
          {
            type: "features",
            items: [
              { body: "Multi-tenant platform with four access levels: Driver, Coordinator, Billing, and Admin." },
              { body: "Ride logging with odometer capture, rider embarking, and facility pickup and dropoff." },
              { body: "A Medicaid billing engine that allocates shared trip miles across every rider in the vehicle." },
              { body: "Audit-ready billing exports mapped to state Medicaid codes." },
              { body: "Secure authentication with a hardened self-serve signup flow." },
              { body: "Usage analytics and a conversion funnel for the go-to-market team." },
            ],
          },
        ],
      },
      {
        title: "Technical highlights",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "Strict tenant isolation",
                body: "Postgres with Row-Level Security so no organization can ever read or bill against another's data, enforced at the database rather than in application code.",
              },
              {
                title: "Shared-mile billing math",
                body: "One trip carries several riders across different legs. The engine attributes miles per rider and supports configurable methods, split evenly or full miles each, to match each state's Medicaid rules.",
              },
              {
                title: "Hardened authentication",
                body: "Supabase Auth with signup guards that block duplicate-organization creation, bot protection via Cloudflare Turnstile, and correct identity linking between auth and application users.",
              },
              {
                title: "Production reliability",
                body: "Diagnosed and resolved live billing and login incidents directly against the database, with careful, reversible fixes on real customer data.",
              },
            ],
          },
        ],
      },
      {
        title: "Stack",
        blocks: [
          {
            type: "tags",
            items: [
              "Next.js 16 (App Router)",
              "React 19",
              "TypeScript",
              "Supabase",
              "Postgres + RLS",
              "Tailwind CSS",
              "shadcn/ui",
              "Vercel",
            ],
          },
        ],
      },
      {
        title: "Outcome",
        blocks: [
          {
            type: "callout",
            text: [
              "MiloTrack is live in production and used by real transport providers to log rides and generate Medicaid billing. I continue to ship features and support customers as the product expands into new states and billing models.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "refio",
    metaTitle: "Refio case study",
    metaDescription:
      "Automated reference checks for hiring teams. Saifullah Khan works on Refio as the sole developer, from email flows to candidate reports.",
    eyebrow: "Case Study",
    title: "Refio",
    lede: "Automated reference checks for hiring teams. I work on it as the sole developer, from email flows to candidate reports.",
    cardText:
      "Automated reference checks for hiring teams. I work on it as the sole developer, from email flows to candidate reports.",
    liveUrl: "https://refio.so",
    cover: "/case-studies/refio.jpg",
    coverAlt:
      "Refio home page with the hero, an illustrated candidate list and the chat widget",
    meta: [
      { label: "Role", value: "Sole Developer" },
      { label: "Company", value: "Pvragon LLC" },
      { label: "Domain", value: "HR tech" },
      { label: "Live", value: "refio.so", href: "https://refio.so" },
    ],
    sections: [
      {
        title: "Overview",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "Refio replaces reference calls with structured surveys. A hiring team submits a candidate, references answer online, and the team gets a report it can compare across candidates.",
            ],
          },
        ],
      },
      {
        title: "My role",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "I work on Refio as the sole developer at Pvragon, shipping features and fixes to a live product.",
            ],
          },
        ],
      },
      {
        title: "What I built",
        blocks: [
          {
            type: "features",
            items: [
              { body: "Automated email flows with Resend, and rebuilt templates for all 8 candidate-facing emails." },
              { body: "Redesigned PDF reference reports." },
              { body: "Reference quality controls, including a work-email check that each workspace can turn on or off." },
              { body: "A voucher and credit redemption system." },
              { body: "Supabase row level security fixes." },
            ],
          },
        ],
      },
      {
        title: "Stack",
        blocks: [
          {
            type: "tags",
            items: ["TypeScript", "Supabase", "Postgres + RLS", "React Email", "Resend"],
          },
        ],
      },
    ],
  },
  {
    slug: "kastro",
    metaTitle: "Kastro case study",
    metaDescription:
      "An AI marketing agent that drafts social posts in a brand's voice and takes them through review and scheduling. Built by Saifullah Khan as the sole developer.",
    eyebrow: "Case Study",
    title: "Kastro",
    lede: "An AI marketing agent that drafts social posts in a brand's voice and takes them through review and scheduling. Built as the sole developer.",
    cardText:
      "An AI marketing agent that drafts social posts in a brand's voice and takes them through review and scheduling. Built as the sole developer.",
    liveUrl: "https://kastro-web.vercel.app",
    cover: "/case-studies/kastro.jpg",
    coverAlt:
      "Kastro home page with a scheduled post preview, an engagement chart and connected social accounts",
    meta: [
      { label: "Role", value: "Sole Developer" },
      { label: "Company", value: "Pvragon LLC" },
      { label: "Domain", value: "AI marketing" },
      { label: "Live", value: "kastro-web.vercel.app", href: "https://kastro-web.vercel.app" },
    ],
    sections: [
      {
        title: "Overview",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "Kastro learns a brand's voice and audience, drafts posts for each platform, and puts them in a queue where a person can edit, approve or reject them before they are scheduled.",
            ],
          },
        ],
      },
      {
        title: "My role",
        blocks: [
          {
            type: "paragraphs",
            text: ["Sole developer, from the data model to the AI pipeline and the interface."],
          },
        ],
      },
      {
        title: "What I built",
        blocks: [
          {
            type: "features",
            items: [
              { body: "Content generation for X, LinkedIn, Facebook and Instagram, using Claude." },
              { body: "A review queue to edit, approve or reject drafts." },
              { body: "A rewriting step that makes drafts sound less machine-written." },
              { body: "A short-form video pipeline." },
              { body: "A ClickUp social calendar integration." },
              { body: "OAuth connections for social accounts." },
            ],
          },
        ],
      },
      {
        title: "Stack",
        blocks: [
          {
            type: "tags",
            items: ["Next.js", "TypeScript", "Supabase", "Turborepo", "Claude API", "Tailwind CSS", "Vercel"],
          },
        ],
      },
    ],
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);

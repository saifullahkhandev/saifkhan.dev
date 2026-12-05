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
  /** "real" = a shipped product; "sample" = illustrative concept piece with fictional figures. */
  kind: "real" | "sample";
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  kicker?: string;
  title: string;
  lede: string;
  /** Short note shown under the header, e.g. to flag a sample piece early. */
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
    kind: "real",
    metaTitle: "MiloTrack case study - Saifullah Khan",
    metaDescription:
      "A multi-tenant SaaS that turns a driver's trip into clean, audit-ready Medicaid billing. Built and run end to end as the sole developer.",
    eyebrow: "Case Study",
    title: "MiloTrack",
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
    kind: "sample",
    metaTitle: "Refio sample case study - Saifullah Khan",
    metaDescription:
      "Illustrative sample case study: a small staffing agency replaces phone-call reference checks with structured, async surveys.",
    eyebrow: "Illustrative sample · portfolio piece",
    kicker: "Customer Story",
    title: "How Harbor Lane Recruiting cut reference checks from 9 days to 3",
    lede: "A small staffing agency replaced phone-call reference checks with structured, async surveys, and started comparing candidates on real data instead of gut feel.",
    meta: [
      { label: "Company", value: "Harbor Lane Recruiting" },
      { label: "Industry", value: "Staffing & recruiting" },
      { label: "Team size", value: "9" },
      { label: "Using Refio", value: "Since 2026" },
    ],
    intro: [
      {
        type: "stats",
        items: [
          { value: "3 days", label: "Average reference turnaround, down from 9" },
          { value: "81%", label: "Referee survey completion rate" },
          { value: "~4 hrs", label: "Recruiter time saved each week" },
          { value: "128", label: "References collected in first 60 days" },
        ],
      },
    ],
    sections: [
      {
        title: "The challenge",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "Harbor Lane placed candidates across a dozen roles a month, and every placement needed references. The process was entirely manual: recruiters chased referees by phone, asked slightly different questions each time, and wrote freeform notes.",
              "The result was slow and inconsistent. References took over a week to close, answers couldn't be compared across candidates, and there was no clean record to hand a client.",
            ],
          },
        ],
      },
      {
        title: "The solution",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "The team moved reference checks onto Refio. They built their own survey forms for different roles, assigned the right form to each job, and let candidates submit their referees directly.",
            ],
          },
          {
            type: "steps",
            items: [
              { title: "Build the form", body: "Custom questions per role, ratings and open text, reused every time." },
              { title: "Send async", body: "Referees get a link by email and fill it in on their own time." },
              { title: "Compare", body: "Responses roll up into scored, side-by-side candidate views." },
            ],
          },
        ],
      },
      {
        title: "Before & after",
        blocks: [
          {
            type: "beforeAfter",
            before: {
              title: "Before Refio",
              items: [
                "Reference checks by phone",
                "Different questions each call",
                "Freeform, unscored notes",
                "9+ days to close",
              ],
            },
            after: {
              title: "With Refio",
              items: [
                "Structured async surveys",
                "Consistent questions per role",
                "Scored, comparable results",
                "3 days to close",
              ],
            },
          },
        ],
      },
      {
        blocks: [
          {
            type: "quote",
            quote:
              "We used to dread reference week. Now it runs itself in the background and we actually trust the scores we hand our clients.",
            attribution: "Riya Malik, Head of Talent, Harbor Lane Recruiting",
          },
        ],
      },
      {
        title: "The results",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "Within two months, reference turnaround dropped from nine days to three, referees completed 81% of surveys without a chase, and recruiters got back roughly four hours a week. For the first time, every candidate for a role was scored on the same questions, so hiring decisions rested on data, not whoever happened to pick up the phone.",
            ],
          },
        ],
      },
    ],
    disclaimer:
      "Refio — structured, data-driven reference checking. This is an illustrative sample case study created as a design and portfolio piece. Harbor Lane Recruiting, Riya Malik, and all figures shown are fictional and for layout demonstration only, not a real customer or real results.",
  },
  {
    slug: "kastro",
    kind: "sample",
    metaTitle: "Kastro sample case study - Saifullah Khan",
    metaDescription:
      "Illustrative sample case study: an AI content engine running on-brand, multi-channel social for a SaaS with about an hour of human time a week.",
    eyebrow: "Customer Case Study",
    kicker: "01 / Refio — Reference-checking SaaS",
    title: "One operator. 812% more organic social reach in 90 days.",
    lede: "Refio had a strong product and almost no time to market it. Kastro took over the content engine, generating, scheduling and publishing on-brand posts across LinkedIn, X and Instagram, with a human in the loop for about an hour a week.",
    notice: "Illustrative sample: the figures below are demonstration data, not real client results.",
    meta: [
      { label: "Company", value: "Refio" },
      { label: "Industry", value: "HR Tech / SaaS" },
      { label: "Timeframe", value: "90 days" },
      { label: "Channels", value: "LinkedIn · X · Instagram" },
    ],
    intro: [
      {
        type: "stats",
        items: [
          { value: "+812%", label: "Growth in organic social sessions vs. the prior 90-day period" },
          { value: "~1 hr/wk", label: "Human time to run the entire multi-channel content program" },
          { value: "$0.42", label: "Average cost to generate one finished post, carousel or short video" },
        ],
      },
    ],
    sections: [
      {
        label: "02 / The challenge",
        title: "Great product, no bandwidth",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "Refio automates reference checks so hiring teams save hours per candidate. But marketing it fell on a founder already running the business. Social posting was sporadic: a good week, then three quiet ones. Momentum never compounded.",
              "The brand needed consistency across three platforms, each with its own format and voice, without hiring an agency or a full-time social manager, and without the content reading like it came off a template.",
            ],
          },
        ],
      },
      {
        label: "03 / What Kastro did",
        title: "A content engine that runs itself",
        blocks: [
          {
            type: "paragraphs",
            text: [
              "Kastro learned Refio's brand once, voice, audience, colors, the product's real value, then produced and shipped content on a steady cadence, adapting each piece to the channel it was going to.",
            ],
          },
          {
            type: "features",
            items: [
              { lead: "On-brand generation.", body: "Posts, carousels and short videos written in Refio's voice, humanized to avoid the usual AI tells." },
              { lead: "Channel-native formatting.", body: "Long-form thought leadership for LinkedIn, tight hooks for X, visual carousels for Instagram." },
              { lead: "Continuous-narration video.", body: "Talking-head and cinematic scenes stitched under one unbroken voiceover for Reels and Shorts." },
              { lead: "Automated publishing.", body: "Direct posting with scheduling, so content ships on time without a person pasting it in." },
              { lead: "Human-in-the-loop review.", body: "Every piece reviewable before it goes live, about an hour of oversight a week." },
            ],
          },
        ],
      },
      {
        label: "04 / The results",
        title: "90 days",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "1.2M", label: "Impressions across all channels" },
              { value: "+4,300", label: "New followers (combined)" },
              { value: "140", label: "Pieces of content published" },
              { value: "5.8%", label: "Avg. engagement rate (vs. 1.9% industry)" },
              { value: "68", label: "Qualified signups attributed to social" },
              { value: "87%", label: "Reduction in team time spent on content" },
              { value: "<10 min", label: "Idea to published, per post" },
              { value: "3", label: "Channels run in parallel, one operator" },
            ],
          },
          {
            type: "quote",
            quote:
              "We went from posting when we remembered to showing up every day across three platforms. The reach speaks for itself, and it costs us almost nothing in time.",
            attribution: "Founder, Refio",
          },
        ],
      },
      {
        label: "05 / How it works",
        title: "From brand to published, in four steps",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Set the brand once", body: "Voice, audience, colors, product positioning, captured in a brand profile Kastro draws from for every piece." },
              { title: "Generate on cadence", body: "Kastro drafts channel-ready posts, carousels and videos, humanized so they don't read as machine-made." },
              { title: "Review in one place", body: "A single queue to approve, tweak or regenerate, no email chains, no copy-paste between tools." },
              { title: "Publish automatically", body: "Scheduled and posted straight to each platform, on time, without a human in the pipeline." },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            type: "cta",
            title: "Put your social on autopilot, without sounding like it.",
            body: "Kastro gives one person the output of a full content team. On-brand, multi-channel, published for you.",
            actions: [
              { label: "Book a demo", href: "#" },
              { label: "See Kastro in action", href: "#" },
            ],
          },
        ],
      },
    ],
    disclaimer:
      "Illustrative case study. Figures shown are representative demonstration data, not a verified client report. Kastro · a Pvragon product.",
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);

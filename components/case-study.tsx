import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import type {
  Action,
  Block,
  Card,
  Feature,
  MetaItem,
  Section,
  Stat,
  Step,
} from "@/constants/case-studies";

// Shared surface for every card-like element: soft gray card, neutral-200 border, 12px radius.
const card =
  "rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800";

export function ReadingColumn({ children, className }: { children: React.ReactNode; className?: string }) {
  return <article className={cn("mx-auto w-full max-w-[780px] px-4 pb-16 md:px-6", className)}>{children}</article>;
}

export function BackLink({ href = "/case-studies", children = "All case studies" }: { href?: string; children?: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-secondary mb-8 inline-flex items-center gap-1 text-sm transition-colors hover:text-primary"
    >
      <span aria-hidden>&larr;</span> {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-secondary text-xs font-medium uppercase tracking-widest">{children}</p>;
}

export function CaseStudyHeader({
  eyebrow,
  kicker,
  title,
  lede,
}: {
  eyebrow: string;
  kicker?: string;
  title: string;
  lede: string;
}) {
  return (
    <header>
      <Eyebrow>{eyebrow}</Eyebrow>
      {kicker && <p className="text-primary mt-3 text-sm font-semibold tracking-tight">{kicker}</p>}
      <Heading className="mt-3 px-0 text-3xl leading-tight md:text-5xl">{title}</Heading>
      <SubHeading className="max-w-none px-0 text-base leading-7 md:text-lg md:leading-8">
        {lede}
      </SubHeading>
    </header>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-secondary mt-6 rounded-xl border border-dashed border-neutral-300 px-4 py-3 text-sm dark:border-neutral-700">
      {children}
    </p>
  );
}

export function MetaChips({ items }: { items: MetaItem[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item.label}
          className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs dark:border-neutral-700 dark:bg-neutral-800"
        >
          <span className="text-secondary">{item.label}: </span>
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline underline-offset-2"
            >
              {item.value}
            </a>
          ) : (
            <span className="text-primary font-semibold">{item.value}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function StatTiles({ items }: { items: Stat[] }) {
  const cols = items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 md:grid-cols-4";
  return (
    <div className={cn("grid grid-cols-2 gap-3", cols)}>
      {items.map((stat) => (
        <div key={stat.label} className={cn(card, "p-4")}>
          <p className="text-primary text-2xl font-bold tracking-tighter md:text-3xl">{stat.value}</p>
          <p className="text-secondary mt-1 text-xs leading-5">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

export function FeatureList({ items }: { items: Feature[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.body} className="flex gap-3 leading-7">
          <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
          <span className="text-secondary">
            {item.lead && <strong className="text-primary font-semibold">{item.lead} </strong>}
            {item.body}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function InfoCards({ items }: { items: Card[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className={cn(card, "p-5")}>
          <h3 className="text-primary font-semibold tracking-tight">{item.title}</h3>
          <p className="text-secondary mt-2 text-sm leading-6">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export function NumberedSteps({ items }: { items: Step[] }) {
  return (
    <ol className="space-y-3">
      {items.map((step, idx) => (
        <li key={step.title} className={cn(card, "flex gap-4 p-4")}>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900">
            {idx + 1}
          </span>
          <div>
            <h3 className="text-primary font-semibold tracking-tight">{step.title}</h3>
            <p className="text-secondary mt-1 text-sm leading-6">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function BeforeAfter({
  before,
  after,
}: {
  before: { title: string; items: string[] };
  after: { title: string; items: string[] };
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className={cn(card, "p-5")}>
        <h3 className="text-secondary text-sm font-semibold tracking-tight">{before.title}</h3>
        <ul className="text-secondary mt-3 space-y-2 text-sm">
          {before.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-neutral-800 bg-neutral-800 p-5 text-white shadow-aceternity dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900">
        <h3 className="text-sm font-semibold tracking-tight">{after.title}</h3>
        <ul className="mt-3 space-y-2 text-sm font-medium">
          {after.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function QuoteBlock({ quote, attribution }: { quote: string; attribution: string }) {
  return (
    <figure className="border-l-2 border-neutral-300 py-2 pl-5 dark:border-neutral-600">
      <blockquote className="text-primary text-xl font-semibold leading-snug tracking-tight md:text-2xl">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="text-secondary mt-4 text-sm">{attribution}</figcaption>
    </figure>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((tag) => (
        <li
          key={tag}
          className="text-secondary rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs dark:border-neutral-700 dark:bg-neutral-800"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function Callout({ text }: { text: string[] }) {
  return (
    <div className={cn(card, "border-l-4 border-l-neutral-800 p-5 dark:border-l-neutral-100")}>
      {text.map((p) => (
        <p key={p} className="text-primary leading-7">
          {p}
        </p>
      ))}
    </div>
  );
}

export function CtaBlock({ title, body, actions }: { title: string; body: string; actions: Action[] }) {
  return (
    <div className="rounded-xl bg-neutral-800 p-8 text-center text-white dark:bg-neutral-100 dark:text-neutral-900">
      <h2 className="text-2xl font-bold tracking-tighter md:text-3xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-neutral-300 dark:text-neutral-600">{body}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {actions.map((action, idx) => (
          <a
            key={action.label}
            href={action.href}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium transition-colors",
              idx === 0
                ? "bg-white text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-700"
                : "border border-neutral-600 text-white hover:bg-neutral-700 dark:border-neutral-300 dark:text-neutral-900 dark:hover:bg-neutral-200"
            )}
          >
            {action.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Disclaimer({ children }: { children: React.ReactNode }) {
  return (
    <aside className={cn(card, "text-secondary mt-16 p-4 text-xs leading-5")}>
      <span className="text-primary font-semibold">Note: </span>
      {children}
    </aside>
  );
}

export function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraphs":
      return (
        <div className="text-secondary space-y-4 leading-7">
          {block.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      );
    case "features":
      return <FeatureList items={block.items} />;
    case "cards":
      return <InfoCards items={block.items} />;
    case "stats":
      return <StatTiles items={block.items} />;
    case "steps":
      return <NumberedSteps items={block.items} />;
    case "beforeAfter":
      return <BeforeAfter before={block.before} after={block.after} />;
    case "quote":
      return <QuoteBlock quote={block.quote} attribution={block.attribution} />;
    case "tags":
      return <TagList items={block.items} />;
    case "callout":
      return <Callout text={block.text} />;
    case "cta":
      return <CtaBlock title={block.title} body={block.body} actions={block.actions} />;
  }
}

export function CaseStudySection({ section }: { section: Section }) {
  return (
    <section className="mt-14">
      {section.label && <Eyebrow>{section.label}</Eyebrow>}
      {section.title && (
        <Heading as="h2" className={cn("px-0 text-xl md:text-2xl", section.label && "mt-2")}>
          {section.title}
        </Heading>
      )}
      <div className={cn("space-y-6", (section.title || section.label) && "mt-5")}>
        {section.blocks.map((block, idx) => (
          <BlockRenderer key={idx} block={block} />
        ))}
      </div>
    </section>
  );
}

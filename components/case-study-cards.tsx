import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/constants/case-studies";
import { TagList } from "./case-study";

const caseStudyHref = (study: CaseStudy) => `/case-studies/${study.slug}`;

function Cover({ study, large = false }: { study: CaseStudy; large?: boolean }) {
  return (
    <Link
      href={caseStudyHref(study)}
      aria-label={`${study.title} case study`}
      className={cn(
        // Same 1200:630 ratio as the cover images, for both the large and the small card.
        "relative block aspect-[1200/630] w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800"
      )}
    >
      {study.cover ? (
        <Image
          src={study.cover}
          alt={study.coverAlt ?? `${study.title} screenshot`}
          fill
          sizes={large ? "(min-width: 896px) 832px, 100vw" : "(min-width: 768px) 400px, 100vw"}
          priority={large}
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <span
            className={cn(
              "font-bold tracking-tighter text-neutral-800 dark:text-neutral-100",
              large ? "text-4xl md:text-6xl" : "text-2xl"
            )}
          >
            {study.title}
          </span>
        </span>
      )}
    </Link>
  );
}

function CardLinks({ study }: { study: CaseStudy }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      <Link href={caseStudyHref(study)} className="text-primary underline underline-offset-4 hover:opacity-70">
        Read the case study
      </Link>
      {study.liveUrl && (
        <a
          href={study.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary underline underline-offset-4 hover:text-primary"
        >
          Visit site
        </a>
      )}
    </div>
  );
}

export function FeaturedCaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group py-4">
      <Cover study={study} large />
      <h3 className="text-primary mt-5 text-xl font-bold tracking-tight md:text-2xl">{study.title}</h3>
      <p className="text-secondary mt-2 max-w-2xl text-sm leading-6 md:text-base md:leading-7">{study.cardText}</p>
      {study.cardTags && study.cardTags.length > 0 && (
        <div className="mt-4">
          <TagList items={study.cardTags} />
        </div>
      )}
      <CardLinks study={study} />
    </article>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group py-4">
      <Cover study={study} />
      <h3 className="text-primary mt-4 font-bold tracking-tight">{study.title}</h3>
      <p className="text-secondary mt-2 text-sm leading-6">{study.cardText}</p>
      {study.cardTags && study.cardTags.length > 0 && (
        <div className="mt-3">
          <TagList items={study.cardTags} />
        </div>
      )}
      <CardLinks study={study} />
    </article>
  );
}

export function CaseStudyGrid({ studies }: { studies: CaseStudy[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {studies.map((study) => (
        <CaseStudyCard key={study.slug} study={study} />
      ))}
    </div>
  );
}

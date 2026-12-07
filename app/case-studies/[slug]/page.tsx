import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "@/components/container";
import Scales from "@/components/scales";
import {
  BackLink,
  BlockRenderer,
  CaseStudyHeader,
  CaseStudySection,
  Disclaimer,
  MetaChips,
  Notice,
  ReadingColumn,
} from "@/components/case-study";
import ContactBlock from "@/components/contact-block";
import { caseStudies, getCaseStudy } from "@/constants/case-studies";
import { pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: study.metaTitle,
    description: study.metaDescription,
    path: `/case-studies/${study.slug}`,
    // The cover screenshot is the Open Graph image. A study without one falls back
    // to the styled title tile drawn by ./og/route.tsx.
    images: [
      study.cover
        ? { url: study.cover, width: 2400, height: 1260, alt: study.coverAlt ?? study.title }
        : { url: `/case-studies/${study.slug}/og`, width: 1200, height: 630, alt: study.title },
    ],
  });
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="relative mx-auto min-h-screen w-full max-w-4xl bg-white px-4 pt-10 md:px-8 md:pt-20 md:pb-10 dark:bg-neutral-900">
        <Scales />
        <ReadingColumn>
          <BackLink href="/case-studies">All case studies</BackLink>
          <CaseStudyHeader eyebrow={study.eyebrow} kicker={study.kicker} title={study.title} lede={study.lede} />
          {study.notice && <Notice>{study.notice}</Notice>}
          <MetaChips items={study.meta} />

          {study.cover && (
            <Image
              src={study.cover}
              alt={study.coverAlt ?? `${study.title} screenshot`}
              width={2400}
              height={1260}
              priority
              sizes="(min-width: 832px) 732px, 100vw"
              className="mt-8 h-auto w-full rounded-xl border border-neutral-200 dark:border-neutral-700"
            />
          )}

          {study.intro && (
            <div className="mt-10 space-y-6">
              {study.intro.map((block, idx) => (
                <BlockRenderer key={idx} block={block} />
              ))}
            </div>
          )}

          {study.sections.map((section, idx) => (
            <CaseStudySection key={section.title ?? section.label ?? idx} section={section} />
          ))}

          {study.disclaimer && <Disclaimer>{study.disclaimer}</Disclaimer>}

          <ContactBlock className="mt-16" />
        </ReadingColumn>
      </Container>
    </div>
  );
}

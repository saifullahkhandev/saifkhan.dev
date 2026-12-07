import type { Metadata } from "next";
import Container from "@/components/container";
import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import Scales from "@/components/scales";
import { CaseStudyGrid, FeaturedCaseStudyCard } from "@/components/case-study-cards";
import ContactBlock from "@/components/contact-block";
import { caseStudies } from "@/constants/case-studies";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Case studies",
  description:
    "MiloTrack, Refio and Kastro: SaaS products Saifullah Khan builds as the sole developer at Pvragon LLC.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const [featured, ...rest] = caseStudies;

  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="relative mx-auto min-h-screen w-full max-w-4xl bg-white px-4 pt-10 md:px-8 md:pt-20 md:pb-10 dark:bg-neutral-900">
        <Scales />
        <Heading>Case studies</Heading>
        <SubHeading as="p">Products I build as the sole developer at Pvragon LLC.</SubHeading>

        <div className="mt-6 px-4">
          <FeaturedCaseStudyCard study={featured} />
          <div className="mt-6">
            <CaseStudyGrid studies={rest} />
          </div>
        </div>

        <ContactBlock className="mx-4 my-10" />
      </Container>
    </div>
  );
}

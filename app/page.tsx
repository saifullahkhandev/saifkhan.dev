import Container from "@/components/container";
import Projects from "@/components/projects";
import LandingBlogs from "@/components/landing-blogs";
import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import SectionHeading from "@/components/section-heading";
import { projects } from "@/constants/projects";
import { caseStudies } from "@/constants/case-studies";
import { EMAIL, RESUME_URL } from "@/constants/site";
import Scales from "@/components/scales";
import Works from "@/components/works";
import RoleBadge from "@/components/role-badge";
import UpworkBadge from "@/components/UpworkBadge";
import { ButtonLink } from "@/components/button-link";
import { CaseStudyGrid, FeaturedCaseStudyCard } from "@/components/case-study-cards";
import ContactBlock from "@/components/contact-block";

export default function Home() {
  const [featured, ...moreProducts] = caseStudies;

  return (
    <div className="min-h-screen flex items-start justify-start">
      <Container className="relative mx-auto h-full w-full max-w-4xl pt-10 bg-white dark:bg-neutral-900 min-h-screen px-4 md:px-8 md:pt-20 md:pb-10">
        {/* side grid lines */}
        <Scales />

        {/* 1. Hero */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:flex-wrap">
          <Heading>Saifullah Khan</Heading>
          <div className="mx-4 mb-2 sm:mx-3 sm:mb-0">
            <UpworkBadge />
          </div>
          <RoleBadge />
        </div>

        <p className="fade-up text-primary px-4 pt-6 text-xl font-bold tracking-tighter md:text-3xl">
          I build SaaS products end to end.
        </p>
        <SubHeading as="p">
          Senior full-stack engineer. I take products from database to deploy with Next.js, TypeScript, Supabase and the Claude API. Open to full-time remote roles.
        </SubHeading>
        <div className="flex flex-wrap items-center gap-3 px-4 pt-6">
          <ButtonLink href="/case-studies/milotrack">See MiloTrack</ButtonLink>
          {EMAIL && (
            <ButtonLink href={`mailto:${EMAIL}`} variant="secondary">
              Email me
            </ButtonLink>
          )}
          {RESUME_URL && (
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary ml-1 text-sm font-medium underline underline-offset-4 hover:text-primary"
            >
              Resume
            </a>
          )}
        </div>

        {/* 2. Featured work */}
        <section className="mt-10 px-4 py-6 shadow-section-inset">
          <SectionHeading>Featured work</SectionHeading>
          <FeaturedCaseStudyCard study={featured} />
        </section>

        {/* 3. More products */}
        <section className="px-4 py-6">
          <SectionHeading>More products</SectionHeading>
          <CaseStudyGrid studies={moreProducts} />
        </section>

        {/* 4. Experience */}
        <Works />

        {/* 5. Side projects */}
        <Projects projects={projects} />

        {/* 6. Writing and videos */}
        <LandingBlogs />

        {/* 7. Contact */}
        <ContactBlock className="mx-4 my-10" />
      </Container>
    </div>
  );
}

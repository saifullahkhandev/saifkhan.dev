import type { Metadata } from "next";
import Container from "@/components/container";

import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import Scales from "@/components/scales";
import SocialProfiles from "@/components/social-profiles";
import { ButtonLink } from "@/components/button-link";
import { EMAIL, UPWORK_URL } from "@/constants/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Saifullah Khan, a senior full-stack and AI engineer open to full-time remote roles.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="min-h-screen flex items-start justify-start">
      <Container className="relative pt-10 mx-auto h-full w-full max-w-4xl bg-white pt-10 dark:bg-neutral-900 min-h-screen px-4 md:px-8 md:pt-20 md:pb-10">
        <Scales/>
        <Heading>Contact Me</Heading>
        <SubHeading>
          Let's Build Something Together
<br /> Have a project in mind? Looking for a developer to join your team?
Or just want to say hi? I'm always open to new opportunities.
        </SubHeading>
        <div className="shadow-section-inset dark:shadow-section-inset-dark my-6 border-y border-neutral-100 px-4 py-12 dark:border-neutral-800">
          {EMAIL && (
            <>
              <a
                href={`mailto:${EMAIL}`}
                className="text-primary block break-all text-2xl font-bold tracking-tighter hover:opacity-80 md:text-4xl"
              >
                {EMAIL}
              </a>
              <div className="mt-6">
                <ButtonLink href={`mailto:${EMAIL}`}>Email me</ButtonLink>
              </div>
            </>
          )}
          <p className="text-secondary mt-6 text-sm">
            Prefer Upwork?{" "}
            <a
              href={UPWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium underline underline-offset-4"
            >
              Hire me on Upwork
            </a>
          </p>
        </div>
        <SocialProfiles />
      </Container>
    </div>
  );
}

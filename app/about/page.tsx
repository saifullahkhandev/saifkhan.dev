import type { Metadata } from "next";
import Container from "@/components/container";
import Timeline from "@/components/timeline";
import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import Scales from "@/components/scales";
import { pageMetadata } from "@/lib/metadata";
import { RESUME_URL } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Saifullah Khan is a senior full-stack and AI engineer based in Pakistan who owns products end to end: the data model, the interface, the deploy and the bugs after launch.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen flex items-start justify-start">
      <Container className="relative mx-auto h-full pt-10 w-full max-w-4xl bg-white pt-10 dark:bg-neutral-900 min-h-screen px-4 md:px-8 md:pt-20 md:pb-10">
        <Scales />
        <Heading>About me</Heading>
        <SubHeading as="p">
          I&apos;m a senior full-stack and AI engineer based in Pakistan. I like owning a product end to end:
          the data model, the interface, the deploy and the bugs after launch.
        </SubHeading>
        {RESUME_URL && (
          <p className="px-4 pt-4 text-sm">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary font-medium underline underline-offset-4 hover:text-primary"
            >
              Resume
            </a>
          </p>
        )}

        {/* travel pics here */}
        <div className="">

          
          <Timeline />
        </div>
      </Container>
    </div>
  );
}

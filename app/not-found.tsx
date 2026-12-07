import type { Metadata } from "next";
import Container from "@/components/container";
import Heading from "@/components/heading";
import SubHeading from "@/components/subheading";
import Scales from "@/components/scales";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-start justify-start">
      <Container className="relative mx-auto min-h-screen w-full max-w-4xl bg-white px-4 pt-10 md:px-8 md:pt-20 md:pb-10 dark:bg-neutral-900">
        <Scales />
        <div className="py-16 md:py-24">
          <p className="text-secondary px-4 text-xs font-medium uppercase tracking-widest">404</p>
          <Heading className="mt-3">Page not found</Heading>
          <SubHeading as="p">The page you are looking for does not exist or has moved.</SubHeading>
          <div className="flex flex-wrap gap-3 px-4 pt-8">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/case-studies" variant="secondary">
              See case studies
            </ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
}

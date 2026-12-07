import { cn } from "@/lib/utils";
import { IconCircleCheckFilled } from "@tabler/icons-react";
import React from "react";
import SectionHeading from "./section-heading";

type Data = {
  title: string;
  content: {
    title: string;
    description?: string | React.ReactNode;
  }[];
};

// Newest first.
const data: Data[] = [
  {
    title: "2026",
    content: [
      {
        title: "Pvragon LLC (Sole Developer)",
        description:
          "Build and run SaaS products end to end: MiloTrack for medical transport billing, Refio for reference checks, and Kastro for AI marketing.",
      },
    ],
  },
  {
    title: "2025",
    content: [
      {
        title: "Upwork (Freelance Developer)",
        description:
          "Started freelancing on Upwork in May 2025 and reached Top Rated Plus.",
      },
    ],
  },
  {
    title: "2023",
    content: [
      {
        title: "Turing (Full-Stack & AI Engineer)",
        description:
          "Joined Turing to work with global enterprise clients. Built full-stack applications, AI-powered features, and optimized backend systems at scale.",
      },
    ],
  },
  {
    title: "2022",
    content: [
      {
        title: "Online Coding Teacher",
        description:
          "Started teaching full-stack and mobile development online.",
      },
    ],
  },
  {
    title: "2020",
    content: [
      {
        title: "Freelancer.com",
        description:
          "Expanded freelance work internationally. Built web and mobile apps for clients across the US, UK, and Europe.",
      },
    ],
  },
  {
    title: "2018",
    content: [
      {
        title: "Fiverr (Design → Dev)",
        description:
          "Started career in design, then shifted fully into development. This is where the hunger to build things started.",
      },
    ],
  },
];

// Everything is visible by default. The `fade-up` class plays a short fade only
// for visitors who have not asked for reduced motion (see app/globals.css).
function Timeline() {
  return (
    <div className="shadow-section-inset dark:shadow-section-inset-dark my-6 border-y border-neutral-100 px-4 py-6 dark:border-neutral-800">
      <SectionHeading className="my-4">How I got here</SectionHeading>
      {data.map((year, index) => (
        <div
          key={year.title}
          className="fade-up mb-6"
          style={{ animationDelay: `${0.1 * index}s` }}
        >
          <h2 className="shadow-aceternity w-fit rounded-md px-2 py-0.5 font-bold text-black dark:text-neutral-100">
            {year.title}
          </h2>

          <div className="flex flex-col gap-4 mt-2">
            {year.content.map((item) => (
              <div key={item.title} className="pl-4">
                <Step>
                  <h3 className="text-neutral-600 font-medium dark:text-neutral-300">{item.title}</h3>
                </Step>
                {item.description && (
                  <p className="pt-1 pl-6 text-sm text-neutral-400">{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Timeline;

const Step = ({ className, children }: { className?: string; children: React.ReactNode }) => {
  return (
    <div className={cn("flex items-start gap-2", className)}>
      <IconCircleCheckFilled className="mt-1 h-4 w-4 text-neutral-500" />
      {children}
    </div>
  );
};

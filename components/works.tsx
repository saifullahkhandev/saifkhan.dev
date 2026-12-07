import React from "react";

import SectionHeading from "./section-heading";
import MotionDiv from "./motion-div";

type Role = {
  /** Omit when the entry heading already is the role. */
  title?: string;
  duration: string;
  description: string;
};

type Work = {
  /** Entry heading: a company name, or a role when there is no company. */
  heading: string;
  /** Optional logo. Entries without one show no image and no gap. */
  image?: string;
  roles: Role[];
};

// The Fiverr and Freelancer years live on the About timeline only.
const workedExperience: Work[] = [
  {
    heading: "Pvragon LLC",
    roles: [
      {
        title: "Sole Developer",
        duration: "Jan 2026 - Present",
        description:
          "Build and run SaaS products end to end: MiloTrack for medical transport billing, Refio for reference checks, and Kastro for AI marketing.",
      },
    ],
  },
  {
    heading: "Turing",
    image: "/turing.avif",
    roles: [
      {
        title: "Full-Stack and AI Engineer",
        duration: "Oct 2023 - Present",
        description:
          "Built scalable full-stack applications and AI-powered solutions for global clients. Optimized databases, improved performance, and ensured top-notch security while delivering user-friendly experiences.",
      },
      {
        title: "Full Stack, Devops & Mobile Engineer",
        duration: "Mar 2023 - Sep 2023",
        description:
          "Delivered end-to-end web solutions by integrating REST APIs, building interactive frontends, and architecting secure backends tailored to client needs.",
      },
    ],
  },
  {
    heading: "Upwork",
    image: "/upwork.webp",
    roles: [
      {
        title: "Full-Stack Developer",
        duration: "May 2025 - Present",
        description:
          "Freelance full-stack work for international clients. Top Rated Plus with a 100% job success score.",
      },
    ],
  },
  {
    heading: "Online Coding Teacher",
    roles: [
      {
        duration: "Feb 2022 - Present",
        description: "Teach full-stack, mobile and AI development online.",
      },
    ],
  },
];

function Works() {
  return (
    <div className="my-4 p-4 shadow-section-inset">
      <SectionHeading>Experience</SectionHeading>
      {workedExperience.map((work, idx) => (
        <MotionDiv
          key={work.heading}
          initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.3, delay: idx * 0.1, ease: "easeInOut" }}
        >
          <div className="pb-2 block mt-10">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-neutral-900 dark:text-neutral-100">{work.heading}</h3>
              {work.image && (
                <img src={work.image} alt="" className="w-[100px] hidden rounded-md md:block" />
              )}
            </div>
            <div className="mt-2 space-y-4">
              {work.roles.map((role) => (
                <div key={role.duration}>
                  <div className="flex flex-col gap-1 py-1 sm:flex-row sm:items-center sm:gap-2">
                    {role.title && (
                      <p className="text-sm text-neutral-800 dark:text-neutral-200">{role.title}</p>
                    )}
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">{role.duration}</p>
                  </div>
                  <p className="text-sm text-neutral-500">{role.description}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionDiv>
      ))}
    </div>
  );
}

export default Works;

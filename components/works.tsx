import React from "react";

import SectionHeading from "./section-heading";
import MotionDiv from "./motion-div";

type Role = {
  title: string;
  duration: string;
  description: string;
};

type Work = {
  company: string;
  image: string;
  roles: Role[];
};

// The Fiverr design years live on the About timeline only.
// TODO (yours): the Upwork and Freelancer dates here disagree with the About timeline.
const workedExperience: Work[] = [
  {
    company: "Turing",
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
    company: "Upwork",
    image: "/upwork.webp",
    roles: [
      {
        title: "Mobile & Full Stack Developer",
        duration: "Jan 2018 - Sep 2020",
        description:
          "Developed responsive web apps and cross-platform mobile apps for international clients. Transformed wireframes into polished products that boosted user engagement and business growth.",
      },
    ],
  },
  {
    company: "Freelancer",
    image: "/freelancers.png",
    roles: [
      {
        title: "Cross-Platform Mobile & Full Stack Developer",
        duration: "Jan 2018 - Sep 2020",
        description:
          "Delivered custom web and mobile applications for startups and entrepreneurs. Focused on performance, clean UI, and seamless user experiences while providing full-cycle development support.",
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
          key={work.company}
          initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.3, delay: idx * 0.1, ease: "easeInOut" }}
        >
          <div className="pb-2 block mt-10">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-neutral-900 dark:text-neutral-100">{work.company}</h3>
              <img src={work.image} alt="" className="w-[100px] hidden rounded-md md:block" />
            </div>
            <div className="mt-2 space-y-4">
              {work.roles.map((role) => (
                <div key={role.title}>
                  <div className="flex flex-col gap-1 py-1 sm:flex-row sm:items-center sm:gap-2">
                    <p className="text-sm text-neutral-800 dark:text-neutral-200">{role.title}</p>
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

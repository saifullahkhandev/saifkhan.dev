import React from "react";

import SectionHeading from "./section-heading";
import MotionDiv from "./motion-div";
import { Link } from "next-view-transitions";
import LanguageContainer from "./language-container";
import { languages } from "@/constants/language";

const workedExperience = [
  {
    company: "Turing",
    role: "Full Stack Developer AI Engineer",
    duration: "Oct 2023 - Present",
    image: "/turing.avif",
    description:
      "Built scalable full-stack applications and AI-powered solutions for global clients. Optimized databases, improved performance, and ensured top-notch security while delivering user-friendly experiences.",
    techStack: [languages.react, languages.typescript, languages.redux],
  },
  {
    company: "Turing",
    role: "Full Stack, Devops & Mobile Engineer",
    duration: "Mar 2023 - Sep 2023",
    image: "/turing.avif",
    description:
      "Delivered end-to-end web solutions by integrating REST APIs, building interactive frontends, and architecting secure backends tailored to client needs.",
    techStack: [languages.react, languages.typescript, languages.redux],
  },
  {
    company: "Upwork",
    role: "Mobile & Full Stack Developer",
    duration: "Jan 2018 - Sep 2020",
    image: "upwork.webp",
    description:
      "Developed responsive web apps and cross-platform mobile apps for international clients. Transformed wireframes into polished products that boosted user engagement and business growth.",
    techStack: [languages.react, languages.typescript, languages.redux],
  },
  {
    company: "Freelancer",
    role: "Cross-Platform Mobile & Full Stack Developer",
    duration: "Jan 2018 - Sep 2020",
    image: "/freelancers.png",
    description:
      "Delivered custom web and mobile applications for startups and entrepreneurs. Focused on performance, clean UI, and seamless user experiences while providing full-cycle development support.",
    techStack: [languages.react, languages.typescript, languages.redux],
  },
  {
    company: "Fiverr",
    role: "Graphic Designer & Video Editor",
    duration: "Mar 2016 - Nov 2018",
    image: "/fiverr.png",
    description:
      "Designed eye-catching graphics, brand visuals, and promotional videos that helped clients grow their online presence and engage audiences effectively.",
    techStack: [languages.react, languages.typescript, languages.redux],
  },
];


function Works() {
   

  return (
    <div className="my-4 p-4 shadow-section-inset">
      <SectionHeading delay={0.8}>Worked at reputed firms </SectionHeading>
      {workedExperience.map((work, idx) => (
        <MotionDiv
          key={work.description}
          initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.3, delay: idx * 0.1, ease: "easeInOut" }}
        >
          <div className="pb-2 block hover:opacity-80 transition mt-10">
            <div className="flex items-center justify-between transition-all ease-in-out transition-100">
              <h2 className="font-medium text-neutral-900 dark:text-neutral-100">
                {work.company}
              </h2>
              <img src={work.image} alt="" className="w-[100px] hidden rounded-md md:block " />
            </div>
            <div className="flex flex-col gap-2 py-2 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-800 dark:text-neutral-200">
                {work.role}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {work.duration}
              </p>
            </div>
            <p className="text-sm text-neutral-500">
              {work.description}
            </p>
            {/* <div className="mt-4 flex flex-wrap gap-2">
              {work.techStack.map((techKey) => {
                const tech = techKey;
                return (
                  <LanguageContainer
                    key={tech.name}
                    svg={<img src={tech.svg} className="w-5 h-5"/>}
                    title={tech.name}
                  />
                );
              })}
            </div> */}
          </div>
        </MotionDiv>
      ))}
    </div>
  );
}

export default Works;

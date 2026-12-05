"use client";
import { projects as defaultProjects, Project } from "@/constants/projects";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import SectionHeading from "./section-heading";
import { TechBadge } from "./tech-badge";

function Projects({projects = defaultProjects}: {projects: Project[]}) {
 
  

  return (
    <div className="my-4 p-4 shadow-section-inset">
      <SectionHeading delay={0.2}>
        I love building web apps and products that can impact millions of lives
      </SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
        {projects.map((project, idx) => (
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)", y:10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)",}}
            
            
            transition={{
              duration: 0.3,
              delay: idx * 0.1,
              ease: "easeInOut"
            }}
            key={project.title}
            className="py-4 group mb-4 hover:shadow-aceternity hover:rounded-md transition-all ease-in-out duration-300"
          >
           <Link href={project.href}>
                {project.image ? (
                  <Image
                  src={project.image}
                  alt={project.title}
                  width={300}
                  height={300}
                  className="rounded-xl  w-full object-cover group-hover:scale-105 transition-all duration-300"
                  // className="rounded-xl  w-full object-cover  transition duration-[1.02]"
                  />
                ) : (
                  <div className="flex aspect-[64/45] w-full items-center justify-center rounded-xl border border-neutral-200 bg-neutral-100 group-hover:scale-105 transition-all duration-300 dark:border-neutral-700 dark:bg-neutral-800">
                    <span className="text-2xl font-bold tracking-tighter text-neutral-800 dark:text-neutral-100">{project.title}</span>
                  </div>
                )}
                <h2 className="z-20 mt-2 font-medium group-hover:pl-4 transition-all duration-300 tracking-tight text-neutral-500 dark:text-neutral-200">{project.title}</h2>
                {project.sample && (
                  <span className="mt-2 inline-block rounded-full border border-dashed border-neutral-300 px-2 py-0.5 text-[11px] text-neutral-500 group-hover:ml-4 transition-all duration-300 dark:border-neutral-600 dark:text-neutral-400">
                    Illustrative sample
                  </span>
                )}
                <p className="mt-2 max-w-[14rem] group-hover:pl-4 transition-all duration-300  text-sm text-neutral-500 dark:text-neutral-400">{project.description}</p>
                {project.stack && project.stack.length > 0 && (
                  <div className="mt-3 flex max-w-[14rem] flex-wrap gap-1 pl-1">
                    {project.stack.map((tech) => (
                      <TechBadge key={tech} tech={tech} />
                    ))}
                  </div>
                )}
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
